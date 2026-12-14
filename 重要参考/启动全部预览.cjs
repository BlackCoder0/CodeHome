const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process');
const root=__dirname,items=JSON.parse(fs.readFileSync(path.join(root,'参考清单.json'),'utf8'));
const children=[];
for(const item of [{name:'参考库索引',root:'.',port:4350,entry:'index.html'},...items]){
 const child=spawn(process.execPath,[path.join(root,'工具/静态服务.cjs'),path.join(root,item.root),String(item.port),item.entry],{stdio:'inherit',windowsHide:true});
 children.push(child);child.on('error',e=>console.error(item.name+': '+e.message));
}
let stopping=false;function stop(){if(stopping)return;stopping=true;for(const c of children)c.kill();}
process.on('SIGINT',()=>{stop();process.exit(0);});process.on('SIGTERM',()=>{stop();process.exit(0);});process.on('exit',stop);
console.log('参考库索引：http://127.0.0.1:4350/ 。关闭本窗口停止这些预览。');
