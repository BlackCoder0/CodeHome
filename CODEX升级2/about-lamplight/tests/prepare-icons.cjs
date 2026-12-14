const fs=require('node:fs'),path=require('node:path');
const project=path.resolve(__dirname,'../../..');
const React=require(path.join(project,'node_modules/react')),{renderToStaticMarkup}=require(path.join(project,'node_modules/react-dom/server'));
const {FaGithub,FaEnvelope,FaSteam}=require(path.join(project,'node_modules/react-icons/fa')),{RiLinksLine}=require(path.join(project,'node_modules/react-icons/ri'));
for(const [name,Component]of Object.entries({github:FaGithub,email:FaEnvelope,steam:FaSteam,links:RiLinksLine})){fs.writeFileSync(path.resolve(__dirname,`../assets/icons/${name}.svg`),renderToStaticMarkup(React.createElement(Component,{xmlns:'http://www.w3.org/2000/svg'})));}
