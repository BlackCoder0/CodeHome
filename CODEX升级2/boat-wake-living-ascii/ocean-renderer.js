/* 手绘夜海、V 形开口与白色浮沫共享坐标，一次 GPU 绘制。 */
class OceanRenderer {
  constructor(canvas, texture, foamTexture, tileSize = 1024) {
    this.canvas = canvas;
    this.texture = texture;
    this.foamTexture = foamTexture;
    this.tileSize = tileSize;
    const mode = new URLSearchParams(location.search).get('renderer');
    this.gl = mode === '2d' ? null : canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
    if(this.gl && mode !== 'webgl') {
      const info=this.gl.getExtension('WEBGL_debug_renderer_info');
      const driver=info ? this.gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
      if(/SwiftShader|llvmpipe|Software Rasterizer/i.test(driver)) {
        // Software WebGL is slower here than clipping the same painted texture in 2D.
        const replacement=canvas.cloneNode(false);
        canvas.replaceWith(replacement);
        this.gl.getExtension('WEBGL_lose_context')?.loseContext();
        this.canvas=canvas=replacement;
        this.gl=null;
      }
    }
    if (!this.gl) {
      this.context = canvas.getContext('2d');
      if (!this.context) throw new Error('无法创建水面画布');
      return;
    }
    const gl = this.gl;
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      return shader;
    };
    const vertex = compile(gl.VERTEX_SHADER, `
      attribute vec2 position;
      varying vec2 uv;
      void main() { uv = position * .5 + .5; gl_Position = vec4(position, 0., 1.); }
    `);
    const fragment = compile(gl.FRAGMENT_SHADER, `
      precision highp float;
      varying vec2 uv;
      uniform sampler2D waterTexture, noiseMap;
      uniform vec2 size, stern, direction, start, tip;
      uniform float textureSize;
      uniform float time, opening, fading, boatLength, sternOffset, wakeSlope, boatBeam;
      float noise(vec2 p) {
        vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return texture2D(noiseMap,(i+f+.5)/128.).r;
      }
      void main() {
        vec2 p=vec2(uv.x,1.-uv.y)*size;
        vec2 normal=vec2(-direction.y,direction.x);
        vec2 delta=p-tip;
        float behind=max(0.,-dot(delta,direction));
        float across=dot(delta,normal), side=sign(across);
        float along=dot(p-start,direction);
        float taper=min(1.,behind/65.)*(1.-opening*.7);
        float wobble=(sin(along*.037-time*1.3+side)*4.+sin(along*.091+time*1.8)*1.8)*taper;
        float edge=max(0.,behind*wakeSlope+wobble);
        float distanceToEdge=(abs(across)-edge)/sqrt(1.+wakeSlope*wakeSlope);
        float active=smoothstep(0.,8.,behind);
        float seaAlpha=mix(1.,smoothstep(-1.2,1.2,distanceToEdge),active);
        if(seaAlpha<.001 && distanceToEdge < -32.) {
          gl_FragColor=vec4(0.); return;
        }
        vec2 q=p+vec2(sin(p.y*.012-time*.24)*9.,time*3.);
        vec2 waterUv=textureSize<1. ? (q+vec2(time*2.5,0.))/size : (q+vec2(time*2.5,0.))/textureSize;
        vec3 sea=texture2D(waterTexture,waterUv).rgb;
        vec2 center=stern+direction*boatLength*sternOffset;
        vec2 relative=p-center;
        float front=dot(relative,direction)/boatLength;
        float lateral=abs(dot(relative,normal))/boatLength;
        // Only the narrow wake and bow bands need the more expensive foam shading.
        if((abs(distanceToEdge)>44. || active<.001) && (abs(front)>.55 || lateral>.56)) {
          gl_FragColor=vec4(sea,seaAlpha); return;
        }

        // 非等距的泡沫团块：外层浮沫、断续浪脊、内侧细碎泡沫。
        float churn=noise(vec2(along*.065-time*.65,abs(across)*.14+time*.3));
        float grain=noise(p*.42+vec2(time*1.7,-time));
        float fringe=exp(-pow((distanceToEdge-5.-churn*8.)/8.,2.))*smoothstep(.28,.7,churn)*.72;
        float crest=exp(-pow((distanceToEdge-1.-churn*2.)/(2.6+churn*1.8),2.))*(.82+.18*grain);
        float spray=exp(-pow((distanceToEdge+3.)/5.5,2.))*smoothstep(.47,.77,grain)*.85;
        float foam=(fringe+crest+spray)*active*fading;
        float echo=exp(-pow((distanceToEdge-20.-churn*10.)/2.,2.))*.3;
        foam+=echo*active*(1.-opening)*smoothstep(.35,.8,churn)*fading;

        // 船首水纹保持在船身两侧，不改变船的中心轨迹。
        float bow=exp(-pow((lateral-(.5-front)*boatBeam)*boatLength/1.7,2.));
        bow*=smoothstep(-.45,-.2,front)*(1.-smoothstep(.43,.51,front));
        foam=max(foam,bow*.72*fading);
        foam=clamp(foam,0.,.97);
        float alpha=seaAlpha+foam*(1.-seaAlpha);
        vec3 color=(sea*seaAlpha*(1.-foam)+vec3(.94,.985,.975)*foam)/max(alpha,.001);
        gl_FragColor=vec4(color,alpha);
      }
    `);
    this.program = gl.createProgram();
    gl.attachShader(this.program, vertex); gl.attachShader(this.program, fragment);
    gl.linkProgram(this.program);
    if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(this.program));
    gl.deleteShader(vertex); gl.deleteShader(fragment);
    gl.useProgram(this.program);
    const setTexture = (unit, pixels, width, height) => {
      const item=gl.createTexture();
      gl.activeTexture(gl.TEXTURE0+unit); gl.bindTexture(gl.TEXTURE_2D,item);
      if(width) gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,width,height,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,pixels);
      else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);
      return item;
    };
    this.waterTexture=setTexture(0,texture);
    const noise=new Uint8Array(128*128); let seed=19;
    for(let i=0;i<noise.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;noise[i]=seed>>>24;}
    this.noiseTexture=setTexture(1,noise,128,128);
    gl.uniform1i(gl.getUniformLocation(this.program,'waterTexture'),0);
    gl.uniform1i(gl.getUniformLocation(this.program,'noiseMap'),1);
    this.buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
    const attributeLocation = gl.getAttribLocation(this.program, 'position');
    gl.enableVertexAttribArray(attributeLocation); gl.vertexAttribPointer(attributeLocation, 2, gl.FLOAT, false, 0, 0);
    this.uniforms = {};
    for (const name of ['size','stern','direction','start','tip','time','opening','fading','wakeSlope','boatLength','sternOffset','boatBeam','textureSize']) {
      this.uniforms[name] = gl.getUniformLocation(this.program, name);
    }
  }

  resize(g) {
    const ratio = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1300000 / (g.width * g.height)));
    this.ratio = ratio;
    this.canvas.width = Math.round(g.width * ratio);
    this.canvas.height = Math.round(g.height * ratio);
    if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    else this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  render(g, state, time) {
    const boat = WakeGeometry.pose(g, state.progress);
    const wake = WakeGeometry.front(g, state.progress, state.open);
    if (!this.gl) { this.drawFallback(g, state, time, boat); return; }
    const gl = this.gl, u = this.uniforms;
    gl.uniform2f(u.size, g.width, g.height);
    gl.uniform2f(u.stern, boat.stern.x, boat.stern.y);
    gl.uniform2f(u.tip, wake.tip.x, wake.tip.y);
    gl.uniform2f(u.direction, g.direction.x, g.direction.y);
    gl.uniform2f(u.start, g.start.x, g.start.y);
    gl.uniform1f(u.time, time); gl.uniform1f(u.opening, state.open);
    gl.uniform1f(u.fading, state.fade); gl.uniform1f(u.wakeSlope, wake.slope);
    gl.uniform1f(u.boatLength, g.length);
    gl.uniform1f(u.sternOffset, g.sternOffset);
    gl.uniform1f(u.boatBeam, g.beam);
    gl.uniform1f(u.textureSize, this.tileSize);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  drawFallback(g, state, time) {
    const ctx = this.context;
    ctx.clearRect(0, 0, g.width, g.height);
    const edges = WakeGeometry.boundaries(g, state.progress, state.open, time);
    for (const side of [-1, 1]) {
      const edge = side < 0 ? edges.left : edges.right;
      const points = [WakeGeometry.point(g, edges.rear, side * g.diagonal * 4), ...edge,
        WakeGeometry.point(g, edges.ahead, side * g.diagonal * 4)];
      ctx.save(); ctx.beginPath();
      points.forEach((p, i) => i ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y));
      ctx.closePath(); ctx.clip();
      if (this.tileSize < 1) {
        ctx.drawImage(this.texture,0,0,g.width,g.height);
      } else for(let y=-(time*3%this.tileSize);y<g.height;y+=this.tileSize) {
        for(let x=-(time*2.5%this.tileSize);x<g.width;x+=this.tileSize) {
          ctx.drawImage(this.texture,x,y,this.tileSize,this.tileSize);
        }
      }
      ctx.restore();
      if (state.progress > 0) {
        for (let i=0;i<edge.length-2;i++) {
          const s=edges.distances[i];
          const a=edge[i],b=edge[i+1];
          const length=Math.hypot(b.x-a.x,b.y-a.y);
          if(length<.01)continue;
          const source=((Math.floor(s/20)*73%8+8)%8)*128;
          const span=length*2+16;
          ctx.save(); ctx.translate(a.x,a.y); ctx.rotate(Math.atan2(b.y-a.y,b.x-a.x));
          ctx.scale(1,side); ctx.globalAlpha=state.fade*Math.min(1,(edges.wake.along-s)/20);
          ctx.drawImage(this.foamTexture,source,0,128,96,(length-span)/2+Math.sin(s*.17-time*.8)*1.2,-32,span,96);
          ctx.restore();
        }
      }
    }
  }
}
