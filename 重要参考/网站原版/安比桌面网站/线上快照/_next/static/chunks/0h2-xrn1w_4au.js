(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,95713,47340,e=>{"use strict";function t(e){return e.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm,"")}e.s(["stripShaderComments",0,t],47340);let r=RegExp("(?:layout\\s*\\(\\s*location\\s*=\\s*(\\d+)\\s*\\)\\s*)?\\bout\\s+(?:(?:highp|mediump|lowp)\\s+)?\\w+\\s+\\w+\\s*(?:\\[\\s*(\\d+)\\s*\\])?\\s*;","g");e.s(["extractFragmentOutputMaskFromGlProgram",0,function(e){let i;if(!e.includes("#version 300 es"))return e.includes("gl_FragData")?null:1;let s=t(e),n=0;for(;null!==(i=r.exec(s));){let e=void 0===i[1]?0:parseInt(i[1],10);n|=(1<<(void 0===i[2]?1:parseInt(i[2],10)))-1<<e}return(r.lastIndex=0,n)?n:/\bout\b/.test(s)?null:0}],95713)},77176,e=>{"use strict";let t;var r=e.i(65372);e.s(["getTestContext",0,function(){return(!t||t?.isContextLost())&&(t=r.DOMAdapter.get().createCanvas().getContext("webgl",{})),t}])},43771,88265,23897,83957,81943,12008,39952,e=>{"use strict";let t;var r,i,s=e.i(48718),n=e.i(95713),a=e.i(77176);let o=/\buniform\s+([iu]?sampler\w+)/g,u=/\bprecision\s+\w+\s+([iu]?sampler\w+)\s*;/g,l={sampler2D:"lowp",samplerCube:"lowp"},f={},d={},c={stripVersion:function(e,t){return t?e.replace("#version 300 es",""):e},ensurePrecision:function(e,t,r){let i=r?t.maxSupportedFragmentPrecision:t.maxSupportedVertexPrecision;if("precision"!==e.substring(0,9)){let s=r?t.requestedFragmentPrecision:t.requestedVertexPrecision;"highp"===s&&"highp"!==i&&(s="mediump"),e=`precision ${s} float;
${e}`}else"highp"!==i&&"precision highp"===e.substring(0,15)&&(e=e.replace("precision highp","precision mediump"));var s=e,n="highp"===t.maxSupportedFragmentPrecision?"highp":"mediump";let a=new Set,f="";for(let[,e]of s.matchAll(u))a.add(e);for(let[,e]of s.matchAll(o))a.has(e)||(a.add(e),f+=`precision ${l[e]??n} ${e};
`);return f+s},addProgramDefines:function(e,t,r){return t?e:r?(e=e.replace("out vec4 finalColor;",""),`

        #ifdef GL_ES // This checks if it is WebGL1
        #define in varying
        #define finalColor gl_FragColor
        #define texture texture2D
        #endif
        ${e}
        `):`

        #ifdef GL_ES // This checks if it is WebGL1
        #define in attribute
        #define out varying
        #endif
        ${e}
        `},setProgramName:function(e,{name:t="pixi-program"},r=!0){t=t.replace(/\s+/g,"-")+(r?"-fragment":"-vertex");let i=r?f:d;if(i[t]?(i[t]++,t+=`-${i[t]}`):i[t]=1,-1!==e.indexOf("#define SHADER_NAME"))return e;let s=`#define SHADER_NAME ${t}`;return`${s}
${e}`},insertVersion:function(e,t){return t?`#version 300 es
${e}`:e}},m=Object.create(null),p=class e{constructor(r){const i=-1!==(r={...e.defaultOptions,...r}).fragment.indexOf("#version 300 es"),n={stripVersion:i,ensurePrecision:{requestedFragmentPrecision:r.preferredFragmentPrecision,requestedVertexPrecision:r.preferredVertexPrecision,maxSupportedVertexPrecision:"highp",maxSupportedFragmentPrecision:function(){if(!t){t="mediump";let e=(0,a.getTestContext)();e&&e.getShaderPrecisionFormat&&(t=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision?"highp":"mediump")}return t}()},setProgramName:{name:r.name},addProgramDefines:i,insertVersion:i};let o=r.fragment,u=r.vertex;Object.keys(c).forEach(e=>{let t=n[e];o=c[e](o,t,!0),u=c[e](u,t,!1)}),this.fragment=o,this.vertex=u,this.transformFeedbackVaryings=r.transformFeedbackVaryings,this._key=(0,s.createIdFromString)(`${this.vertex}:${this.fragment}`,"gl-program")}get fragmentOutputMask(){return void 0===this._fragmentOutputMask&&(this._fragmentOutputMask=(0,n.extractFragmentOutputMaskFromGlProgram)(this.fragment)),this._fragmentOutputMask}destroy(){this.fragment=null,this.vertex=null,this._attributeData=null,this._uniformData=null,this._uniformBlockData=null,this.transformFeedbackVaryings=null,m[this._cacheKey]=null}static from(t){let r=`${t.vertex}:${t.fragment}`;return m[r]||(m[r]=new e(t),m[r]._cacheKey=r),m[r]}};p.defaultOptions={preferredVertexPrecision:"highp",preferredFragmentPrecision:"mediump"},e.s(["GlProgram",0,p],43771);let h={uint8x2:{size:2,stride:2,normalised:!1},uint8x4:{size:4,stride:4,normalised:!1},sint8x2:{size:2,stride:2,normalised:!1},sint8x4:{size:4,stride:4,normalised:!1},unorm8x2:{size:2,stride:2,normalised:!0},unorm8x4:{size:4,stride:4,normalised:!0},snorm8x2:{size:2,stride:2,normalised:!0},snorm8x4:{size:4,stride:4,normalised:!0},uint16x2:{size:2,stride:4,normalised:!1},uint16x4:{size:4,stride:8,normalised:!1},sint16x2:{size:2,stride:4,normalised:!1},sint16x4:{size:4,stride:8,normalised:!1},unorm16x2:{size:2,stride:4,normalised:!0},unorm16x4:{size:4,stride:8,normalised:!0},snorm16x2:{size:2,stride:4,normalised:!0},snorm16x4:{size:4,stride:8,normalised:!0},float16x2:{size:2,stride:4,normalised:!1},float16x4:{size:4,stride:8,normalised:!1},float32:{size:1,stride:4,normalised:!1},float32x2:{size:2,stride:8,normalised:!1},float32x3:{size:3,stride:12,normalised:!1},float32x4:{size:4,stride:16,normalised:!1},uint32:{size:1,stride:4,normalised:!1},uint32x2:{size:2,stride:8,normalised:!1},uint32x3:{size:3,stride:12,normalised:!1},uint32x4:{size:4,stride:16,normalised:!1},sint32:{size:1,stride:4,normalised:!1},sint32x2:{size:2,stride:8,normalised:!1},sint32x3:{size:3,stride:12,normalised:!1},sint32x4:{size:4,stride:16,normalised:!1}};function v(e){return h[e]??h.float32}e.s(["getAttributeInfoFromFormat",0,v],88265);var g=e.i(47340);let x={f32:"float32","vec2<f32>":"float32x2","vec3<f32>":"float32x3","vec4<f32>":"float32x4",vec2f:"float32x2",vec3f:"float32x3",vec4f:"float32x4",i32:"sint32","vec2<i32>":"sint32x2","vec3<i32>":"sint32x3","vec4<i32>":"sint32x4",vec2i:"sint32x2",vec3i:"sint32x3",vec4i:"sint32x4",u32:"uint32","vec2<u32>":"uint32x2","vec3<u32>":"uint32x3","vec4<u32>":"uint32x4",vec2u:"uint32x2",vec3u:"uint32x3",vec4u:"uint32x4",bool:"uint32","vec2<bool>":"uint32x2","vec3<bool>":"uint32x3","vec4<bool>":"uint32x4"},b=/@location\((\d+)\)\s+([a-zA-Z0-9_]+)\s*:\s*([a-zA-Z0-9_<>]+)(?:,|\s|\)|$)/g;function y(e,t){let r;for(;null!==(r=b.exec(e));){let e=x[r[3]]??"float32";t[r[2]]={location:parseInt(r[1],10),format:e,stride:v(e).stride,offset:0,instance:!1,start:0}}b.lastIndex=0}let _=/@location\(\s*(\d+)\s*\)/g;function E(e){let t,r=0;for(;null!==(t=_.exec(e));)r|=1<<parseInt(t[1],10);return _.lastIndex=0,r}function S(e){let t=/@group\((\d+)\)/,r=/@binding\((\d+)\)/,i=/var(<[^>]+>)? (\w+)/,s=/:\s*([\w<>]+)/,n=/(\w+)\s*:\s*([\w\<\>]+)/g,a=/struct\s+(\w+)/,o=e.match(/(^|[^/])@(group|binding)\(\d+\)[^;]+;/g)?.map(e=>{let n,a=e.match(i),o=a?.[1]??"";return"<uniform>"===o?n="uniform":o.startsWith("<storage")&&(n="storage"),{group:parseInt(e.match(t)[1],10),binding:parseInt(e.match(r)[1],10),name:a[2],accessMode:n,type:e.match(s)[1]}});if(!o)return{groups:[],structs:[]};let u=e.match(/struct\s+(\w+)\s*{([^}]+)}/g)?.map(e=>{let t=e.match(a)[1],r=e.match(n).reduce((e,t)=>{let[r,i]=t.split(":");return e[r.trim()]=i.trim(),e},{});return r?{name:t,members:r}:null}).filter(({name:e})=>o.some(t=>t.type===e||t.type.includes(`<${e}>`)))??[];return{groups:o,structs:u}}var M=((r=M||{})[r.VERTEX=1]="VERTEX",r[r.FRAGMENT=2]="FRAGMENT",r[r.COMPUTE=4]="COMPUTE",r);function T(e){return e.endsWith("<u32>")?"uint":e.endsWith("<i32>")?"sint":"float"}let w=Object.create(null);class R{constructor(e){this._layoutKey=0,this._attributeLocationsKey=0;const{fragment:t,vertex:r,layout:i,gpuLayout:s,name:n}=e;if(this.name=n,this.fragment=t,this.vertex=r,t.source===r.source){const e=S(t.source);this.structsAndGroups=e}else{const e=S(r.source),i=S(t.source);this.structsAndGroups=function(e,t){let r=new Set,i=new Set;return{structs:[...e.structs,...t.structs].filter(e=>!r.has(e.name)&&(r.add(e.name),!0)),groups:[...e.groups,...t.groups].filter(e=>{let t=`${e.name}-${e.binding}`;return!i.has(t)&&(i.add(t),!0)})}}(e,i)}this.layout=i??function({groups:e}){let t=[];for(let r=0;r<e.length;r++){let i=e[r];t[i.group]||(t[i.group]={}),t[i.group][i.name]=i.binding}return t}(this.structsAndGroups),this.gpuLayout=s??function({groups:e}){let t=[];for(let r=0;r<e.length;r++){let i=e[r];t[i.group]||(t[i.group]=[]),"uniform"===i.accessMode?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,buffer:{type:"uniform"}}):"storage"===i.accessMode?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,buffer:{type:"read-only-storage"}}):"sampler"===i.type?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,sampler:{type:"filtering"}}):"sampler_comparison"===i.type?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,sampler:{type:"comparison"}}):"texture_2d"===i.type||i.type.startsWith("texture_2d<")?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,texture:{sampleType:T(i.type),viewDimension:"2d",multisampled:!1}}):"texture_depth_2d"===i.type?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,texture:{sampleType:"depth",viewDimension:"2d",multisampled:!1}}):"texture_depth_2d_array"===i.type?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,texture:{sampleType:"depth",viewDimension:"2d-array",multisampled:!1}}):"texture_2d_array"===i.type||i.type.startsWith("texture_2d_array<")?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,texture:{sampleType:T(i.type),viewDimension:"2d-array",multisampled:!1}}):"texture_3d"===i.type||i.type.startsWith("texture_3d<")?t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,texture:{sampleType:T(i.type),viewDimension:"3d",multisampled:!1}}):("texture_cube"===i.type||i.type.startsWith("texture_cube<"))&&t[i.group].push({binding:i.binding,visibility:M.VERTEX|M.FRAGMENT,texture:{sampleType:T(i.type),viewDimension:"cube",multisampled:!1}})}for(let e=0;e<t.length;e++)t[e]||(t[e]=[]);return t}(this.structsAndGroups),this.autoAssignGlobalUniforms=this.layout[0]?.globalUniforms!==void 0,this.autoAssignLocalUniforms=this.layout[1]?.localUniforms!==void 0,this._generateProgramKey()}_generateProgramKey(){let{vertex:e,fragment:t}=this,r=e.source+t.source+e.entryPoint+t.entryPoint;this._layoutKey=(0,s.createIdFromString)(r,"program")}get attributeData(){return this._attributeData??(this._attributeData=function({source:e,entryPoint:t}){let r={},i=(0,g.stripShaderComments)(e),s=i.indexOf(`fn ${t}(`);if(-1===s)return r;let n=i.indexOf("->",s);if(-1===n)return r;let a=i.substring(s,n);if(y(a,r),0===Object.keys(r).length){let e=a.match(/\(\s*\w+\s*:\s*(\w+)/);if(e){let t=e[1],s=RegExp(`struct\\s+${t}\\s*\\{([^}]+)\\}`,"s"),n=i.match(s);n&&y(n[1],r)}}return r}(this.vertex)),this._attributeData}get fragmentOutputMask(){return void 0===this._fragmentOutputMask&&(this._fragmentOutputMask=function({source:e,entryPoint:t}){if(!t)return null;let r=(0,g.stripShaderComments)(e),i=RegExp(`fn\\s+${t}\\s*\\(`).exec(r);if(!i)return null;let s=1,n=i.index+i[0].length;for(;n<r.length&&s>0;){let e=r[n++];"("===e?s++:")"===e&&s--}let a=r.indexOf("{",n);if(-1===a)return null;let o=r.substring(n,a).trim();if(!o.startsWith("->"))return 0;let u=o.substring(2).trim();if(u.startsWith("@builtin"))return 0;if(u.startsWith("@location"))return E(u);if(!/^\w+$/.test(u))return null;let l=RegExp(`struct\\s+${u}\\s*\\{([^}]*)\\}`).exec(r);return l?E(l[1]):null}(this.fragment)),this._fragmentOutputMask}destroy(){this.gpuLayout=null,this.layout=null,this.structsAndGroups=null,this.fragment=null,this.vertex=null,w[this._cacheKey]=null}static from(e){let t=`${e.vertex.source}:${e.fragment.source}:${e.fragment.entryPoint}:${e.vertex.entryPoint}`;return w[t]||(w[t]=new R(e),w[t]._cacheKey=t),w[t]}}e.s(["GpuProgram",0,R],23897);var F=e.i(29723),G=e.i(6948),P=e.i(5229),A=e.i(37038),O=((i=O||{})[i.WEBGL=1]="WEBGL",i[i.WEBGPU=2]="WEBGPU",i[i.CANVAS=4]="CANVAS",i[i.BOTH=3]="BOTH",i);e.s(["RendererType",0,O],83957);class C{constructor(e){this.data={...e};const t=Object.keys(e).sort().map(t=>`${t}:${e[t]}`).join("|");this.id=(0,s.createIdFromString)(t,"shader-overrides")}static from(e){return e instanceof C?e:new C(e)}}e.s(["ShaderOverrides",0,C],81943);var I=e.i(11436);class U extends F.default{constructor(e){super(),this.uid=(0,G.uid)("shader"),this._uniformBindMap=Object.create(null),this._ownedBindGroups=[],this._destroyed=!1;let{gpuProgram:t,glProgram:r,groups:i,resources:s,compatibleRenderers:n,groupMap:a,overrides:o}=e;this._overrides=o?C.from(o):null,this.gpuProgram=t,this.glProgram=r,void 0===n&&(n=0,t&&(n|=O.WEBGPU),r&&(n|=O.WEBGL)),this.compatibleRenderers=n;const u={};if(a)for(const e in a)for(const t in a[e]){const r=a[e][t];u[r]={group:Number(e),binding:Number(t),name:r}}if(s||i||(s={}),s&&i)throw Error("[Shader] Cannot have both resources and groups");if(t||!i||a){if(t&&i&&!a){const e=t.structsAndGroups.groups;a={},e.forEach(e=>{a[e.group]=a[e.group]||{},a[e.group][e.binding]=e.name,u[e.name]=e})}else if(s){i={},a||(a={}),t&&t.structsAndGroups.groups.forEach(e=>{a[e.group]=a[e.group]||{},a[e.group][e.binding]=e.name,u[e.name]=e});let e=0;for(const n in s)!u[n]&&(t&&!r&&(0,P.warn)(`[Shader] the resource '${n}' matches no binding in the WGSL source \u2014 is the name correct?`),i[99]||(i[99]=new A.BindGroup,this._ownedBindGroups.push(i[99])),u[n]={group:99,binding:e,name:n},a[99]=a[99]||{},a[99][e]=n,e++);for(const e in s){let t=s[e];t.source||t._resourceType||(t=new I.UniformGroup(t));const r=u[e];r&&(i[r.group]||(i[r.group]=new A.BindGroup,this._ownedBindGroups.push(i[r.group])),i[r.group].setResource(t,r.binding))}}}else throw Error("[Shader] No group map or WebGPU shader provided - consider using resources instead.");this.groups=i,this._uniformBindMap=a,this.resources=this._buildResourceAccessor(i,u)}addResource(e,t,r){var i,s;(i=this._uniformBindMap)[t]||(i[t]={}),(s=this._uniformBindMap[t])[r]||(s[r]=e),this.groups[t]||(this.groups[t]=new A.BindGroup,this._ownedBindGroups.push(this.groups[t]))}_buildResourceAccessor(e,t){let r={};for(let i in t){let s=t[i];Object.defineProperty(r,s.name,{get(){let t=e[s.group];return t.getResource(t.layout?t.layout[s.name]:s.binding)},set(t){let r=e[s.group];r.setResource(t,r.layout?r.layout[s.name]:s.binding)}})}return r}destroy(e=!1){this._destroyed||(this._destroyed=!0,this.emit("destroy",this),e&&(this.gpuProgram?.destroy(),this.glProgram?.destroy()),this.gpuProgram=null,this.glProgram=null,this.removeAllListeners(),this._uniformBindMap=null,this._ownedBindGroups.forEach(e=>{e.destroy()}),this._ownedBindGroups=null,this.resources=null,this.groups=null,this._overrides=null)}static from(e){let t,r,{gpu:i,gl:s,...n}=e;return i&&(t=R.from(i)),s&&(r=p.from(s)),new U({gpuProgram:t,glProgram:r,...n})}}e.s(["Shader",0,U],12008);var z=e.i(6848);let B=class e extends U{constructor(t){super(t={...e.defaultOptions,...t}),this.enabled=!0,this._state=z.State.for2d(),this.blendMode=t.blendMode,this.padding=t.padding,"boolean"==typeof t.antialias?this.antialias=t.antialias?"on":"off":this.antialias=t.antialias,this.resolution=t.resolution,this.blendRequired=t.blendRequired,this.clipToViewport=t.clipToViewport,this.addResource("uTexture",0,1),t.blendRequired&&this.addResource("uBackTexture",0,3)}apply(e,t,r,i){e.applyFilter(this,t,r,i)}get blendMode(){return this._state.blendMode}set blendMode(e){this._state.blendMode=e}static from(t){let r,i,{gpu:s,gl:n,...a}=t;return s&&(r=R.from(s)),n&&(i=p.from(n)),new e({gpuProgram:r,glProgram:i,...a})}};B.defaultOptions={blendMode:"normal",resolution:1,padding:0,antialias:"off",blendRequired:!1,clipToViewport:!0},e.s(["Filter",0,B],39952)},91749,e=>{"use strict";var t=e.i(65372),r=e.i(58804),i=e.i(44203),s=e.i(5229),n=e.i(21360),a=e.i(91301);let o=new class{constructor(e){this._buckets=new Map,this._screens=new a.ScreenSizeRegistry,this._enableFullScreen=!1,this.canvasOptions=e||{}}get enableFullScreen(){return(0,i.deprecation)(i.v8_21_0,"CanvasPool.enableFullScreen is no longer used, the pool sizes canvases to the screens registered with setScreenSize."),this._enableFullScreen}set enableFullScreen(e){(0,i.deprecation)(i.v8_21_0,"CanvasPool.enableFullScreen is no longer used, the pool sizes canvases to the screens registered with setScreenSize."),this._enableFullScreen=e}_createCanvasAndContext(e,r){let i=t.DOMAdapter.get().createCanvas();i.width=e,i.height=r;let s=i.getContext("2d");return{canvas:i,context:s}}getOptimalCanvasAndContext(e,t,r=1){let{width:i,height:n}=this.getOptimalSize(e,t,r);(i>32767||n>32767)&&(0,s.warn)(`CanvasPool: ${i}x${n} is larger than the 32767px pool key limit, canvases of this size may be pooled together`);let a=(i<<17)+(n<<2),o=this._buckets.get(a);o||(o=[],this._buckets.set(a,o));let u=o.pop();return u||(u=this._createCanvasAndContext(i,n)),u}getOptimalSize(e,t,i=1){let s=Math.ceil(e*i-1e-6),n=Math.ceil(t*i-1e-6),a=(0,r.nextPow2)(s),o=this._screens.getFittingWidth(s),u=(0,r.nextPow2)(n),l=this._screens.getFittingHeight(n);return{width:void 0!==o?Math.min(o,a):a,height:void 0!==l?Math.min(l,u):u}}returnCanvasAndContext(e){let{width:t,height:r}=e.canvas,i=this._buckets.get((t<<17)+(r<<2));i&&(e.context.resetTransform(),e.context.clearRect(0,0,t,r),i.push(e))}setScreenSize(e,t,r){this._screens.set(e,t,r)&&this._pruneScreenCanvases()}removeScreen(e){this._screens.remove(e)&&this._pruneScreenCanvases()}clear(){this._buckets.clear()}_pruneScreenCanvases(){for(let[e]of this._buckets){let t=e>>>17,i=e>>>2&32767;((0,r.isPow2)(t)||this._screens.hasWidth(t))&&((0,r.isPow2)(i)||this._screens.hasHeight(i))||this._buckets.delete(e)}}};n.GlobalResourceRegistry.register(o),e.s(["CanvasPool",0,o])},44411,e=>{"use strict";var t=e.i(37038),r=e.i(67388);let i={};e.s(["getTextureBatchBindGroup",0,function(e,s,n){let a=0x811c9dc5;for(let t=0;t<s;t++)a^=e[t].uid,a=Math.imul(a,0x1000193)>>>0;return i[a]||function(e,s,n,a){let o={},u=0;for(let t=0;t<a;t++){let i=t<s?e[t]:r.Texture.EMPTY.source;o[u++]=i.source,o[u++]=i.style}let l=new t.BindGroup(o);return i[n]=l,l}(e,s,a,n)}])},67248,22821,e=>{"use strict";let t={name:"local-uniform-bit",vertex:{header:`

            struct LocalUniforms {
                uTransformMatrix:mat3x3<f32>,
                uColor:vec4<f32>,
                uRound:f32,
            }

            @group(1) @binding(0) var<uniform> localUniforms : LocalUniforms;
        `,main:`
            vColor *= localUniforms.uColor;
            modelMatrix *= localUniforms.uTransformMatrix;
        `,end:`
            if(localUniforms.uRound == 1)
            {
                vPosition = vec4(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
            }
        `}},r={...t,vertex:{...t.vertex,header:t.vertex.header.replace("group(1)","group(2)")}},i={name:"local-uniform-bit",vertex:{header:`

            uniform mat3 uTransformMatrix;
            uniform vec4 uColor;
            uniform float uRound;
        `,main:`
            vColor *= uColor;
            modelMatrix = uTransformMatrix;
        `,end:`
            if(uRound == 1.)
            {
                gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
            }
        `}};e.s(["localUniformBit",0,t,"localUniformBitGl",0,i,"localUniformBitGroup2",0,r],67248);let s={name:"texture-bit",vertex:{header:`

        struct TextureUniforms {
            uTextureMatrix:mat3x3<f32>,
        }

        @group(2) @binding(2) var<uniform> textureUniforms : TextureUniforms;
        `,main:`
            uv = (textureUniforms.uTextureMatrix * vec3(uv, 1.0)).xy;
        `},fragment:{header:`
            @group(2) @binding(0) var uTexture: texture_2d<f32>;
            @group(2) @binding(1) var uSampler: sampler;


        `,main:`
            outColor = textureSample(uTexture, uSampler, vUV);
        `}},n={name:"texture-bit",vertex:{header:`
            uniform mat3 uTextureMatrix;
        `,main:`
            uv = (uTextureMatrix * vec3(uv, 1.0)).xy;
        `},fragment:{header:`
        uniform sampler2D uTexture;


        `,main:`
            outColor = texture(uTexture, vUV);
        `}};e.s(["textureBit",0,s,"textureBitGl",0,n],22821)},11165,71786,63468,52798,551,e=>{"use strict";var t=e.i(2138),r=e.i(93060),i=e.i(56320);e.s(["UboSystem",0,class{constructor(e){this._syncFunctionHash=Object.create(null),this._adaptor=e,this._systemCheck()}_systemCheck(){if(!(0,t.unsafeEvalSupported)())throw Error("Current environment does not allow unsafe-eval, please use pixi.js/unsafe-eval module to enable support.")}ensureUniformGroup(e){let t=this.getUniformGroupData(e);e.buffer||(e.buffer=new r.Buffer({data:new Float32Array(t.layout.size/4),usage:i.BufferUsage.UNIFORM|i.BufferUsage.COPY_DST}))}getUniformGroupData(e){return this._syncFunctionHash[e._signature]||this._initUniformGroup(e)}_initUniformGroup(e){let t=e._signature,r=this._syncFunctionHash[t];if(!r){let i=Object.keys(e.uniformStructures).map(t=>e.uniformStructures[t]),s=this._adaptor.createUboElements(i),n=this._generateUboSync(s.uboElements);r=this._syncFunctionHash[t]={layout:s,syncFunction:n}}return this._syncFunctionHash[t]}_generateUboSync(e){return this._adaptor.generateUboSync(e)}syncUniformGroup(e,t,s){let n=this.getUniformGroupData(e);e.buffer||(e.buffer=new r.Buffer({data:new Float32Array(n.layout.size/4),usage:i.BufferUsage.UNIFORM|i.BufferUsage.COPY_DST}));let a=null;return t||(t=e.buffer.data,a=e.buffer.dataInt32),s||(s=0),n.syncFunction(e.uniforms,t,a,s),!0}updateUniformGroup(e){if(e.isStatic&&!e._dirtyId)return!1;e._dirtyId=0;let t=this.syncUniformGroup(e);return e.buffer.update(),t}destroy(){this._syncFunctionHash=null}}],11165);let s=[{type:"mat3x3<f32>",test:e=>void 0!==e.value.a,ubo:`
            var matrix = uv[name].toArray(true);
            data[offset] = matrix[0];
            data[offset + 1] = matrix[1];
            data[offset + 2] = matrix[2];
            data[offset + 4] = matrix[3];
            data[offset + 5] = matrix[4];
            data[offset + 6] = matrix[5];
            data[offset + 8] = matrix[6];
            data[offset + 9] = matrix[7];
            data[offset + 10] = matrix[8];
        `,uniform:`
            gl.uniformMatrix3fv(ud[name].location, false, uv[name].toArray(true));
        `},{type:"vec4<f32>",test:e=>"vec4<f32>"===e.type&&1===e.size&&void 0!==e.value.width,ubo:`
            v = uv[name];
            data[offset] = v.x;
            data[offset + 1] = v.y;
            data[offset + 2] = v.width;
            data[offset + 3] = v.height;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.width || cv[3] !== v.height) {
                cv[0] = v.x;
                cv[1] = v.y;
                cv[2] = v.width;
                cv[3] = v.height;
                gl.uniform4f(ud[name].location, v.x, v.y, v.width, v.height);
            }
        `},{type:"vec2<f32>",test:e=>"vec2<f32>"===e.type&&1===e.size&&void 0!==e.value.x,ubo:`
            v = uv[name];
            data[offset] = v.x;
            data[offset + 1] = v.y;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.x || cv[1] !== v.y) {
                cv[0] = v.x;
                cv[1] = v.y;
                gl.uniform2f(ud[name].location, v.x, v.y);
            }
        `},{type:"vec4<f32>",test:e=>"vec4<f32>"===e.type&&1===e.size&&void 0!==e.value.red,ubo:`
            v = uv[name];
            data[offset] = v.red;
            data[offset + 1] = v.green;
            data[offset + 2] = v.blue;
            data[offset + 3] = v.alpha;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.red || cv[1] !== v.green || cv[2] !== v.blue || cv[3] !== v.alpha) {
                cv[0] = v.red;
                cv[1] = v.green;
                cv[2] = v.blue;
                cv[3] = v.alpha;
                gl.uniform4f(ud[name].location, v.red, v.green, v.blue, v.alpha);
            }
        `},{type:"vec3<f32>",test:e=>"vec3<f32>"===e.type&&1===e.size&&void 0!==e.value.red,ubo:`
            v = uv[name];
            data[offset] = v.red;
            data[offset + 1] = v.green;
            data[offset + 2] = v.blue;
        `,uniform:`
            cv = ud[name].value;
            v = uv[name];
            if (cv[0] !== v.red || cv[1] !== v.green || cv[2] !== v.blue) {
                cv[0] = v.red;
                cv[1] = v.green;
                cv[2] = v.blue;
                gl.uniform3f(ud[name].location, v.red, v.green, v.blue);
            }
        `}];function n(e,t){return`
        for (let i = 0; i < ${e*t}; i++) {
            data[offset + (((i / ${e})|0) * 4) + (i % ${e})] = v[i];
        }
    `}e.s(["uniformParsers",0,s],71786),e.s(["compileBufferSync",0,function(e,t,r){let i=[`
        var v = null;
        var v2 = null;
        var t = 0;
        var index = 0;
        var name = null;
        var arrayOffset = null;
    `],n=0;for(let a=0;a<e.length;a++){let o=e[a],u=o.data.name,l=!1,f=0;for(let e=0;e<s.length;e++)if(s[e].test(o.data)){f=o.offset/4,i.push(`name = "${u}";`,`offset += ${f-n};`,s[e].ubo),l=!0;break}if(!l)if(o.data.size>1)f=o.offset/4,i.push(r(o,f-n));else{let e=t[o.data.type];f=o.offset/4,i.push(`
                    v = uv.${u};
                    offset += ${f-n};
                    ${e};
                `)}n=f}return Function("uv","data","dataInt32","offset",i.join("\n"))}],63468);let a={f32:`
        data[offset] = v;`,i32:`
        dataInt32[offset] = v;`,u32:`
        dataInt32[offset] = v;`,"vec2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];`,"vec3<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];`,"vec4<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 3] = v[3];`,"vec2<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];`,"vec3<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];`,"vec4<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];
        dataInt32[offset + 3] = v[3];`,"vec2<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];`,"vec3<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];`,"vec4<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];
        dataInt32[offset + 3] = v[3];`,"mat2x2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 4] = v[2];
        data[offset + 5] = v[3];`,"mat3x3<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];`,"mat4x4<f32>":`
        for (let i = 0; i < 16; i++) {
            data[offset + i] = v[i];
        }`,"mat3x2<f32>":n(3,2),"mat4x2<f32>":n(4,2),"mat2x3<f32>":n(2,3),"mat4x3<f32>":n(4,3),"mat2x4<f32>":n(2,4),"mat3x4<f32>":n(3,4)},o={...a,"mat2x2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 3] = v[3];
    `};e.s(["uboSyncFunctionsSTD40",0,a,"uboSyncFunctionsWGSL",0,o],52798);var u=e.i(29723),l=e.i(6948);class f extends u.default{constructor({buffer:e,offset:t,size:r,watch:i=!0}){super(),this.uid=(0,l.uid)("buffer"),this._resourceType="bufferResource",this._resourceId=(0,l.uid)("resource"),this._bufferResource=!0,this.destroyed=!1,this.buffer=e,this.offset=0|t,this.size=r,this.watch=i,i&&this.buffer.on("change",this.onBufferChange,this)}get _gcLastUsed(){return this.buffer?._gcLastUsed??-1}set _gcLastUsed(e){this.buffer&&(this.buffer._gcLastUsed=e)}onBufferChange(){this._resourceId=(0,l.uid)("resource"),this.emit("change",this)}destroy(e=!1){this.destroyed=!0,e&&this.buffer.destroy(),this.emit("change",this),this.watch&&this.buffer.off("change",this.onBufferChange,this),this.buffer=null,this.removeAllListeners()}}e.s(["BufferResource",0,f],551)},12860,5324,e=>{"use strict";var t=e.i(5229),r=e.i(88265);e.s(["ensureAttributes",0,function(e,i){for(let r in e.attributes){let s=e.attributes[r],n=i[r];n?(s.format??(s.format=n.format),s.offset??(s.offset=n.offset),s.instance??(s.instance=n.instance)):s.format||(0,t.warn)(`Attribute ${r} is not present in the shader, but is present in the geometry. Unable to infer attribute details.`)}!function(e){let{buffers:t,attributes:i}=e,s={},n={};for(let e in t){let r=t[e];s[r.uid]=0,n[r.uid]=0}for(let e in i){let t=i[e];s[t.buffer.uid]+=(0,r.getAttributeInfoFromFormat)(t.format).stride}for(let e in i){let t=i[e];t.stride??(t.stride=s[t.buffer.uid]),t.start??(t.start=n[t.buffer.uid]),n[t.buffer.uid]+=(0,r.getAttributeInfoFromFormat)(t.format).stride}}(e)}],12860);var i=e.i(70841);let s=[];s[i.STENCIL_MODES.NONE]=void 0,s[i.STENCIL_MODES.DISABLED]={stencilWriteMask:0,stencilReadMask:0},s[i.STENCIL_MODES.RENDERING_MASK_ADD]={stencilFront:{compare:"equal",passOp:"increment-clamp"},stencilBack:{compare:"equal",passOp:"increment-clamp"}},s[i.STENCIL_MODES.RENDERING_MASK_REMOVE]={stencilFront:{compare:"equal",passOp:"decrement-clamp"},stencilBack:{compare:"equal",passOp:"decrement-clamp"}},s[i.STENCIL_MODES.MASK_ACTIVE]={stencilWriteMask:0,stencilFront:{compare:"equal",passOp:"keep"},stencilBack:{compare:"equal",passOp:"keep"}},s[i.STENCIL_MODES.INVERSE_MASK_ACTIVE]={stencilWriteMask:0,stencilFront:{compare:"not-equal",passOp:"keep"},stencilBack:{compare:"not-equal",passOp:"keep"}},e.s(["GpuStencilModesToPixi",0,s],5324)},3481,e=>{"use strict";e.s(["getTexelRangeRects",0,function(e,t,r,i,s){if((e=Math.max(0,e))>=(t=Math.min(t,r*i)))return 0;let n=Math.floor(e/r),a=e-n*r,o=Math.floor(t/r),u=t-o*r;if(n===o)return s[0].set(a,n,u-a,1),1;let l=0,f=n;return a>0&&(s[l++].set(a,n,r-a,1),f++),o>f&&s[l++].set(0,f,r,o-f),u>0&&s[l++].set(0,o,u,1),l}])}]);