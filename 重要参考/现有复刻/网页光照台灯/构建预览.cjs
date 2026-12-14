const fs=require("node:fs"),path=require("node:path");
const esbuild=require(require.resolve("esbuild",{paths:[path.resolve(__dirname,"../../工具")]}));
const upstream=fs.existsSync(path.join(__dirname,"node_modules/three-html-render"))?__dirname:path.resolve(__dirname,"../../../CODEX升级2/HTML-Light-Demo");
esbuild.build({
 entryPoints:[path.join(__dirname,"预览入口.tsx")],bundle:true,format:"iife",platform:"browser",jsx:"automatic",
 outfile:path.join(__dirname,"本地预览/预览.js"),minify:true,
 define:{"process.env.NODE_ENV":'"production"',"process.env.NEXT_PUBLIC_BASE_PATH":'""'},
 plugins:[{name:"original-project-dependencies",setup(build){
  build.onResolve({filter:/^(three(?:\/|$)|three-html-render(?:\/|$)|react(?:\/|$)|react-dom(?:\/|$))/},args=>{
   if(args.pluginData?.originalResolved)return;
   return build.resolve(args.path,{resolveDir:upstream,kind:args.kind,pluginData:{originalResolved:true}});
  });
 }}]
}).then(()=>console.log("Built original HTML light canvas")).catch(e=>{console.error(e);process.exitCode=1;});

