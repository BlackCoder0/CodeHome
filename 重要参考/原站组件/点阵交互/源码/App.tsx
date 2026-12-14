import React,{useRef,useEffect} from "react";import {createRoot} from "react-dom/client";
class Particle {
  originalX: number;
  originalY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseColor: string;

  constructor(x: number, y: number, color: string) {
    this.originalX = x;
    this.originalY = y;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.baseColor = color;
  }

  update(mouseX: number, mouseY: number, isMobile: boolean = false) {
    const dx = this.x - mouseX;
    const dy = this.y - mouseY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const repulsionRadius = isMobile ? 60 : 100; // 移动端减小排斥范围
    const repulsionForce = 2.5; // 增强排斥力
    const friction = 0.08; // 减小摩擦力，让运动更流畅
    const returnSpeed = 0.01; // 增加回弹速度

    // 排斥效果
    if (distance < repulsionRadius) {
      const angle = Math.atan2(dy, dx);
      const ratio = (repulsionRadius - distance) / repulsionRadius;
      const force = ratio * ratio * repulsionForce;

      this.vx += Math.cos(angle) * force;
      this.vy += Math.sin(angle) * force;
    }

    // 返回原位
    const returnX = (this.originalX - this.x) * returnSpeed;
    const returnY = (this.originalY - this.y) * returnSpeed;
    this.vx += returnX;
    this.vy += returnY;

    // 摩擦力
    this.vx *= (1 - friction);
    this.vy *= (1 - friction);

    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.baseColor;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function MobileParticles(){
 const mobileCanvasRef=useRef<HTMLCanvasElement>(null),particlesRef=useRef<Particle[]>([]),mouseRef=useRef({x:-1000,y:-1000}),animationRef=useRef<number|undefined>(undefined);
   // 移动端点阵图
  useEffect(() => {
    const canvas = mobileCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
        generateParticles();
      }
    };

    const generateParticles = () => {
      particlesRef.current = [];
      const spacing = 4; // 减小间距使点阵更密集
      const offsetX = canvas.width * 0.02; // 减小偏移量使图案更大
      const offsetY = canvas.height * 0.02;
      const maxWidth = canvas.width * 0.98; // 增大可用区域
      const maxHeight = canvas.height * 0.96;
      const img = new window.Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (img.width === 0 || img.height === 0) return;
        const tempCanvas = document.createElement('canvas');
        const tempCtx = tempCanvas.getContext('2d');
        if (!tempCtx) return;
        const scale = Math.min(maxWidth / img.width, maxHeight / img.height) * 0.95; // 增大缩放比例
        tempCanvas.width = img.width * scale;
        tempCanvas.height = img.height * scale;
        tempCtx.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height);
        if (tempCanvas.width === 0 || tempCanvas.height === 0) return;
        const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
        const data = imageData.data;
        const imgOffsetX = offsetX + (maxWidth - tempCanvas.width) / 2;
        const imgOffsetY = offsetY + (maxHeight - tempCanvas.height) / 2;
        for (let y = 0; y < tempCanvas.height; y += spacing) {
          for (let x = 0; x < tempCanvas.width; x += spacing) {
            const index = (y * tempCanvas.width + x) * 4;
            const alpha = data[index + 3];
            if (alpha > 128) {
              const r = data[index];
              const g = data[index + 1];
              const b = data[index + 2];
              const brightness = (r + g + b) / 3;
              const whiteIntensity = Math.max(0.3, brightness / 255);
              const color = `rgba(255, 255, 255, ${whiteIntensity})`;
              particlesRef.current.push(new Particle(
                x + imgOffsetX,
                y + imgOffsetY,
                color
              ));
            }
          }
        }
      };
      img.onerror = () => {
        for (let y = 0; y < maxHeight; y += spacing) {
          for (let x = 0; x < maxWidth; x += spacing) {
            const centerX = maxWidth / 2;
            const centerY = maxHeight / 2;
            const relX = (x - centerX) / 120;
            const relY = (y - centerY) / 120;
            const heartEquation = Math.pow(relX * relX + relY * relY - 1, 3) - relX * relX * relY * relY * relY;
            if (heartEquation <= 0 && Math.sqrt(relX * relX + relY * relY) <= 1.8) {
              particlesRef.current.push(new Particle(
                x + offsetX,
                y + offsetY,
                'rgba(255, 255, 255, 0.8)'
              ));
            }
          }
        }
      };
      img.src = './assets/logo/白画透明.png';
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current.forEach(particle => {
        particle.update(mouseRef.current.x, mouseRef.current.y, true);
        particle.draw(ctx);
      });
      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();
    window.addEventListener('resize', resizeCanvas);
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);


 const move=(e:React.PointerEvent<HTMLCanvasElement>)=>{const c=mobileCanvasRef.current;if(!c)return;const b=c.getBoundingClientRect();mouseRef.current={x:(e.clientX-b.left)*c.width/b.width,y:(e.clientY-b.top)*c.height/b.height};};
 return <canvas ref={mobileCanvasRef} onPointerMove={move} onPointerDown={move} onPointerLeave={()=>{mouseRef.current={x:-1000,y:-1000};}} style={{width:"100%",height:"100%",display:"block",touchAction:"none",cursor:"crosshair"}}/>;
}
function DesktopParticles(){
 const desktopCanvasRef=useRef<HTMLCanvasElement>(null),particlesRef=useRef<Particle[]>([]),mouseRef=useRef({x:-1000,y:-1000}),animationRef=useRef<number|undefined>(undefined);
   // 桌面端点阵图
  useEffect(() => {
    const canvas = desktopCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
        generateParticles();
      }
    };

    const generateParticles = () => {
      particlesRef.current = [];
      const spacing = 6; // 减小间距使点阵更密集
      const offsetX = canvas.width * 0.05; // 减小偏移量使图案更大
      const offsetY = canvas.height * 0.25;
      const maxWidth = canvas.width * 1.0; // 增大可用区域
      const maxHeight = canvas.height * 1.0;

      // 从指定图片生成点阵图
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (img.width === 0 || img.height === 0) return;
        const tempCanvas = document.createElement('canvas');
        const tempCtx = tempCanvas.getContext('2d');
        if (!tempCtx) return;
        
        // 设置临时画布尺寸
        const scale = Math.min(maxWidth / img.width, maxHeight / img.height) * 0.8;
        tempCanvas.width = img.width * scale;
        tempCanvas.height = img.height * scale;
        
        // 绘制图片到临时画布
        tempCtx.drawImage(img, 0, 0, tempCanvas.width, tempCanvas.height);
        
        // 获取图片数据
        if (tempCanvas.width === 0 || tempCanvas.height === 0) return;
        const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
        const data = imageData.data;
        
        // 计算居中偏移
        const imgOffsetX = offsetX + (maxWidth - tempCanvas.width) / 2;
        const imgOffsetY = offsetY + (maxHeight - tempCanvas.height) / 2;
        
        // 根据图片像素生成粒子
        for (let y = 0; y < tempCanvas.height; y += spacing) {
          for (let x = 0; x < tempCanvas.width; x += spacing) {
            const index = (y * tempCanvas.width + x) * 4;
            const alpha = data[index + 3];
            
            // 只在非透明像素处创建粒子
            if (alpha > 128) {
              const r = data[index];
              const g = data[index + 1];
              const b = data[index + 2];
              
              // 将颜色转换为白色系
              const brightness = (r + g + b) / 3;
              const whiteIntensity = Math.max(0.3, brightness / 255);
              const color = `rgba(255, 255, 255, ${whiteIntensity})`;
              
              particlesRef.current.push(new Particle(
                x + imgOffsetX,
                y + imgOffsetY,
                color
              ));
            }
          }
        }
      };
      
      // 如果图片加载失败，使用默认心形图案
      img.onerror = () => {
        for (let y = 0; y < maxHeight; y += spacing) {
          for (let x = 0; x < maxWidth; x += spacing) {
            const centerX = maxWidth / 2;
            const centerY = maxHeight / 2;
            const relX = (x - centerX) / 120;
            const relY = (y - centerY) / 120;
            
            const heartEquation = Math.pow(relX * relX + relY * relY - 1, 3) - relX * relX * relY * relY * relY;
            
            if (heartEquation <= 0 && Math.sqrt(relX * relX + relY * relY) <= 1.8) {
              particlesRef.current.push(new Particle(
                x + offsetX,
                y + offsetY,
                'rgba(255, 255, 255, 0.8)'
              ));
            }
          }
        }
      };
      
      // 加载指定的logo图片
      img.src = './assets/logo/白画透明.png';
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach(particle => {
        particle.update(mouseRef.current.x, mouseRef.current.y, false);
        particle.draw(ctx);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);


 const move=(e:React.PointerEvent<HTMLCanvasElement>)=>{const c=desktopCanvasRef.current;if(!c)return;const b=c.getBoundingClientRect();mouseRef.current={x:(e.clientX-b.left)*c.width/b.width,y:(e.clientY-b.top)*c.height/b.height};};
 return <canvas ref={desktopCanvasRef} onPointerMove={move} onPointerDown={move} onPointerLeave={()=>{mouseRef.current={x:-1000,y:-1000};}} style={{width:"100%",height:"100%",display:"block",touchAction:"none",cursor:"crosshair"}}/>;
}

function App(){return <main style={{minHeight:"100vh",position:"relative",background:"linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)"}}><div className="hidden lg:block" style={{height:"100vh",maxWidth:"calc(100vw - 384px)"}}><DesktopParticles/></div><div className="lg:hidden" style={{height:320}}><MobileParticles/></div><div style={{position:"absolute",top:32,left:32,color:"white",pointerEvents:"none"}}><h1 style={{fontFamily:"Times New Roman,serif",fontSize:60,fontWeight:"bold",margin:0}}>CONTACT</h1><p style={{fontSize:18,opacity:.7}}>Interactive Particle System</p></div></main>;}createRoot(document.getElementById("root")!).render(<App/>);