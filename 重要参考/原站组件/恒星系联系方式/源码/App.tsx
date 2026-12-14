import React from "react";import {createRoot} from "react-dom/client";import PlanetSystem from "./PlanetSystem";
const friendLinks=[
    { name: '墨间黑沢', description: '"阵雨"的作者', url: 'https://space.bilibili.com/24271342', avatar: '/assets/friend/墨间黑沢.webp', subAvatar: undefined},
    { name: '时隐重工', description: '兴趣使然的未来主义建造者', url: 'https://shiyin.cafe/', avatar: '/assets/friend/shiyina.ico', subAvatar: undefined},
    { name: 'MuXiaoChen🍊', description: '柴米油盐酱醋茶，般般都在别人家', url: 'https://miraii.cn/', avatar: '/assets/friend/MuXiaoChen.webp', subAvatar: '/assets/friend/MuXiaoChen_siteshot.webp'},
    { name: 'RainMorime', description: '你我命运与此刻纠缠不休', url: 'https://www.rainmorime.com', avatar: '/assets/friend/RainMorime.jpg', subAvatar: undefined},
    { name: 'Roxy_Magicの咖啡馆', description: '昨日之书已合，今日之页当以“真本事”为墨', url: 'https://blog.roxymagic.top/', avatar: '/assets/friend/Roxy_Magicの咖啡馆.png', subAvatar: undefined},
  ];
function App(){return <main style={{minHeight:"100vh",background:"#000",color:"#fff"}}><div style={{height:780,position:"relative",overflow:"hidden"}}><div style={{position:"absolute",width:760,height:760,left:"50%",top:"50%",transform:"translate(-50%,-50%)"}}><div className="stellar-light" aria-hidden="true"/><PlanetSystem/></div></div><section id="contact" style={{maxWidth:760,margin:"auto",padding:24}}><h1>原站友链</h1>{friendLinks.map(f=><p key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer">{f.name} · {f.description}</a></p>)}</section></main>;}createRoot(document.getElementById("root")!).render(<App/>);
