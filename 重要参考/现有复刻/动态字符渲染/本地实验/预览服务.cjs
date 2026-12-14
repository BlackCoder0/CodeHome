const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.argv[2]||__dirname),port=Number(process.argv[3]||4300),entry=process.argv[4]||'index.html';
const configFile=path.join(root,'快照配置.json');
const snapshot=fs.existsSync(configFile)?JSON.parse(fs.readFileSync(configFile,'utf8')):null;
const pendingImages=new Map();
async function snapshotImage(url,res,method){
 const crypto=require('node:crypto'),{spawn}=require('node:child_process');
 const imageUrl=url.searchParams.get('url');
 if(!snapshot.imageUrls.includes(imageUrl)){res.writeHead(403).end('Unknown snapshot image');return;}
 const width=url.searchParams.get('w'),quality=url.searchParams.get('q');
 if(!/^\d+$/.test(width||'')||!/^([1-9]\d?|100)$/.test(quality||'')){res.writeHead(400).end();return;}
 const key=crypto.createHash('sha256').update(url.pathname+url.search).digest('hex');
 const cache=path.join(root,'图片缓存'),file=path.join(cache,key+'.image');
 try{
  if(!fs.existsSync(file)){
   if(!pendingImages.has(key)){
    fs.mkdirSync(cache,{recursive:true});
    pendingImages.set(key,new Promise((resolve,reject)=>{
     const temp=file+'.tmp';
     const child=spawn('curl.exe',['-L','--retry','2','--connect-timeout','10','--max-time','50','--fail','--silent','--show-error','-o',temp,snapshot.origin+url.pathname+url.search],{windowsHide:true,stdio:['ignore','ignore','pipe']});
     let error='';child.stderr.on('data',x=>error+=x);
     child.on('error',reject);
     child.on('close',code=>{if(code!==0){reject(new Error(error||'Image download failed'));return;}fs.rename(temp,file,e=>e?reject(e):resolve());});
    }).finally(()=>pendingImages.delete(key)));
   }
   await pendingImages.get(key);
  }
  const data=fs.readFileSync(file);
  const type=data[0]===255&&data[1]===216?'image/jpeg':data[0]===137?'image/png':data.toString('ascii',0,3)==='GIF'?'image/gif':'image/webp';
  res.writeHead(200,{'Content-Type':type,'Content-Length':data.length,'Cache-Control':'public, max-age=3600'});
  res.end(method==='HEAD'?undefined:data);
 }catch(error){console.error('Snapshot image:',error.message);res.writeHead(502).end('Original image unavailable');}
}
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.md':'text/plain; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.ico':'image/x-icon','.woff2':'font/woff2','.woff':'font/woff','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
 let p,url;try{url=new URL(req.url,'http://localhost');p=decodeURIComponent(url.pathname);}catch{res.writeHead(400).end();return;}
 if(snapshot&&p==='/_next/image'){snapshotImage(url,res,req.method);return;}
 const file=path.resolve(root,'.'+(p==='/'?'/'+entry:p));
 if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.stat(file,(err,s)=>{if(err||!s.isFile()){res.writeHead(404).end('Not found');return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Content-Length':s.size,'Cache-Control':'no-cache'});
 if(req.method==='HEAD'){res.end();return;}const stream=fs.createReadStream(file);stream.on('error',()=>res.destroy());stream.pipe(res);});
});
server.on('error',e=>{console.error(e.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log('Preview: http://127.0.0.1:'+port+'/ (Ctrl+C to stop)'));
