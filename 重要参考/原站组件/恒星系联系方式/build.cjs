const fs=require('node:fs'),path=require('node:path');const roots=[__dirname,path.resolve(__dirname,'../../工具')];
const esbuild=require(require.resolve('esbuild',{paths:roots})),postcss=require(require.resolve('postcss',{paths:roots})),tailwind=require(require.resolve('@tailwindcss/postcss',{paths:roots}));
(async()=>{
 const css=await postcss([tailwind({base:__dirname})]).process(fs.readFileSync(path.join(__dirname,'源码/style.css'),'utf8'),{from:path.join(__dirname,'源码/style.css'),to:path.join(__dirname,'预览.css')});
 fs.writeFileSync(path.join(__dirname,'预览.css'),css.css);
 await esbuild.build({entryPoints:[path.join(__dirname,'源码/App.tsx')],bundle:true,outfile:path.join(__dirname,'预览.js'),platform:'browser',format:'iife',jsx:'automatic',nodePaths:roots.map(r=>path.join(r,'node_modules')),define:{'process.env.NODE_ENV':'"production"'},minify:true});
 console.log('Built '+path.basename(__dirname));})().catch(e=>{console.error(e);process.exitCode=1;});
