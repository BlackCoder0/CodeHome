"use client";(()=>{var l1=Object.create;var Jd=Object.defineProperty;var c1=Object.getOwnPropertyDescriptor;var u1=Object.getOwnPropertyNames;var h1=Object.getPrototypeOf,f1=Object.prototype.hasOwnProperty;var d1=(e,t)=>()=>(e&&(t=e(e=0)),t);var qi=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),p1=(e,t)=>{for(var n in t)Jd(e,n,{get:t[n],enumerable:!0})},m1=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of u1(t))!f1.call(e,s)&&s!==n&&Jd(e,s,{get:()=>t[s],enumerable:!(i=c1(t,s))||i.enumerable});return e};var Nr=(e,t,n)=>(n=e!=null?l1(h1(e)):{},m1(t||!e||!e.__esModule?Jd(n,"default",{value:e,enumerable:!0}):n,e));var Sv=qi(Gt=>{"use strict";var jd=Symbol.for("react.transitional.element"),g1=Symbol.for("react.portal"),v1=Symbol.for("react.fragment"),_1=Symbol.for("react.strict_mode"),y1=Symbol.for("react.profiler"),x1=Symbol.for("react.consumer"),S1=Symbol.for("react.context"),M1=Symbol.for("react.forward_ref"),b1=Symbol.for("react.suspense"),E1=Symbol.for("react.memo"),mv=Symbol.for("react.lazy"),T1=Symbol.for("react.activity"),hv=Symbol.iterator;function A1(e){return e===null||typeof e!="object"?null:(e=hv&&e[hv]||e["@@iterator"],typeof e=="function"?e:null)}var gv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vv=Object.assign,_v={};function Or(e,t,n){this.props=e,this.context=t,this.refs=_v,this.updater=n||gv}Or.prototype.isReactComponent={};Or.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Or.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function yv(){}yv.prototype=Or.prototype;function $d(e,t,n){this.props=e,this.context=t,this.refs=_v,this.updater=n||gv}var tp=$d.prototype=new yv;tp.constructor=$d;vv(tp,Or.prototype);tp.isPureReactComponent=!0;var fv=Array.isArray;function Qd(){}var Ue={H:null,A:null,T:null,S:null},xv=Object.prototype.hasOwnProperty;function ep(e,t,n){var i=n.ref;return{$$typeof:jd,type:e,key:t,ref:i!==void 0?i:null,props:n}}function w1(e,t){return ep(e.type,t,e.props)}function np(e){return typeof e=="object"&&e!==null&&e.$$typeof===jd}function C1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var dv=/\/+/g;function Kd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?C1(""+e.key):t.toString(36)}function R1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Qd,Qd):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ir(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case jd:case g1:r=!0;break;case mv:return r=e._init,Ir(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Kd(e,0):i,fv(s)?(n="",r!=null&&(n=r.replace(dv,"$&/")+"/"),Ir(s,t,n,"",function(c){return c})):s!=null&&(np(s)&&(s=w1(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(dv,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(fv(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Kd(i,l),r+=Ir(i,t,n,a,s);else if(l=A1(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Kd(i,l++),r+=Ir(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Ir(R1(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function fu(e,t,n){if(e==null)return e;var i=[],s=0;return Ir(e,i,"","",function(a){return t.call(n,a,s++)}),i}function L1(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var pv=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},D1={map:fu,forEach:function(e,t,n){fu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fu(e,function(){t++}),t},toArray:function(e){return fu(e,function(t){return t})||[]},only:function(e){if(!np(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Gt.Activity=T1;Gt.Children=D1;Gt.Component=Or;Gt.Fragment=v1;Gt.Profiler=y1;Gt.PureComponent=$d;Gt.StrictMode=_1;Gt.Suspense=b1;Gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ue;Gt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ue.H.useMemoCache(e)}};Gt.cache=function(e){return function(){return e.apply(null,arguments)}};Gt.cacheSignal=function(){return null};Gt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=vv({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!xv.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return ep(e.type,s,i)};Gt.createContext=function(e){return e={$$typeof:S1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:x1,_context:e},e};Gt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)xv.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return ep(e,a,s)};Gt.createRef=function(){return{current:null}};Gt.forwardRef=function(e){return{$$typeof:M1,render:e}};Gt.isValidElement=np;Gt.lazy=function(e){return{$$typeof:mv,_payload:{_status:-1,_result:e},_init:L1}};Gt.memo=function(e,t){return{$$typeof:E1,type:e,compare:t===void 0?null:t}};Gt.startTransition=function(e){var t=Ue.T,n={};Ue.T=n;try{var i=e(),s=Ue.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Qd,pv)}catch(a){pv(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ue.T=t}};Gt.unstable_useCacheRefresh=function(){return Ue.H.useCacheRefresh()};Gt.use=function(e){return Ue.H.use(e)};Gt.useActionState=function(e,t,n){return Ue.H.useActionState(e,t,n)};Gt.useCallback=function(e,t){return Ue.H.useCallback(e,t)};Gt.useContext=function(e){return Ue.H.useContext(e)};Gt.useDebugValue=function(){};Gt.useDeferredValue=function(e,t){return Ue.H.useDeferredValue(e,t)};Gt.useEffect=function(e,t){return Ue.H.useEffect(e,t)};Gt.useEffectEvent=function(e){return Ue.H.useEffectEvent(e)};Gt.useId=function(){return Ue.H.useId()};Gt.useImperativeHandle=function(e,t,n){return Ue.H.useImperativeHandle(e,t,n)};Gt.useInsertionEffect=function(e,t){return Ue.H.useInsertionEffect(e,t)};Gt.useLayoutEffect=function(e,t){return Ue.H.useLayoutEffect(e,t)};Gt.useMemo=function(e,t){return Ue.H.useMemo(e,t)};Gt.useOptimistic=function(e,t){return Ue.H.useOptimistic(e,t)};Gt.useReducer=function(e,t,n){return Ue.H.useReducer(e,t,n)};Gt.useRef=function(e){return Ue.H.useRef(e)};Gt.useState=function(e){return Ue.H.useState(e)};Gt.useSyncExternalStore=function(e,t,n){return Ue.H.useSyncExternalStore(e,t,n)};Gt.useTransition=function(){return Ue.H.useTransition()};Gt.version="19.2.6"});var du=qi((kL,Mv)=>{"use strict";Mv.exports=Sv()});var Sy=qi(He=>{"use strict";function Em(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<gf(s,t))e[i]=t,e[n]=s,n=i;else break t}}function es(e){return e.length===0?null:e[0]}function _f(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>gf(o,n))l<s&&0>gf(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>gf(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function gf(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}He.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(fy=performance,He.unstable_now=function(){return fy.now()}):(Sm=Date,dy=Sm.now(),He.unstable_now=function(){return Sm.now()-dy});var fy,Sm,dy,bs=[],fa=[],pR=1,_i=null,Ln=3,Tm=!1,sc=!1,ac=!1,Am=!1,gy=typeof setTimeout=="function"?setTimeout:null,vy=typeof clearTimeout=="function"?clearTimeout:null,py=typeof setImmediate<"u"?setImmediate:null;function vf(e){for(var t=es(fa);t!==null;){if(t.callback===null)_f(fa);else if(t.startTime<=e)_f(fa),t.sortIndex=t.expirationTime,Em(bs,t);else break;t=es(fa)}}function wm(e){if(ac=!1,vf(e),!sc)if(es(bs)!==null)sc=!0,_o||(_o=!0,vo());else{var t=es(fa);t!==null&&Cm(wm,t.startTime-e)}}var _o=!1,rc=-1,_y=5,yy=-1;function xy(){return Am?!0:!(He.unstable_now()-yy<_y)}function Mm(){if(Am=!1,_o){var e=He.unstable_now();yy=e;var t=!0;try{t:{sc=!1,ac&&(ac=!1,vy(rc),rc=-1),Tm=!0;var n=Ln;try{e:{for(vf(e),_i=es(bs);_i!==null&&!(_i.expirationTime>e&&xy());){var i=_i.callback;if(typeof i=="function"){_i.callback=null,Ln=_i.priorityLevel;var s=i(_i.expirationTime<=e);if(e=He.unstable_now(),typeof s=="function"){_i.callback=s,vf(e),t=!0;break e}_i===es(bs)&&_f(bs),vf(e)}else _f(bs);_i=es(bs)}if(_i!==null)t=!0;else{var a=es(fa);a!==null&&Cm(wm,a.startTime-e),t=!1}}break t}finally{_i=null,Ln=n,Tm=!1}t=void 0}}finally{t?vo():_o=!1}}}var vo;typeof py=="function"?vo=function(){py(Mm)}:typeof MessageChannel<"u"?(bm=new MessageChannel,my=bm.port2,bm.port1.onmessage=Mm,vo=function(){my.postMessage(null)}):vo=function(){gy(Mm,0)};var bm,my;function Cm(e,t){rc=gy(function(){e(He.unstable_now())},t)}He.unstable_IdlePriority=5;He.unstable_ImmediatePriority=1;He.unstable_LowPriority=4;He.unstable_NormalPriority=3;He.unstable_Profiling=null;He.unstable_UserBlockingPriority=2;He.unstable_cancelCallback=function(e){e.callback=null};He.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_y=0<e?Math.floor(1e3/e):5};He.unstable_getCurrentPriorityLevel=function(){return Ln};He.unstable_next=function(e){switch(Ln){case 1:case 2:case 3:var t=3;break;default:t=Ln}var n=Ln;Ln=t;try{return e()}finally{Ln=n}};He.unstable_requestPaint=function(){Am=!0};He.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Ln;Ln=e;try{return t()}finally{Ln=n}};He.unstable_scheduleCallback=function(e,t,n){var i=He.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:pR++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Em(fa,e),es(bs)===null&&e===es(fa)&&(ac?(vy(rc),rc=-1):ac=!0,Cm(wm,n-i))):(e.sortIndex=s,Em(bs,e),sc||Tm||(sc=!0,_o||(_o=!0,vo()))),e};He.unstable_shouldYield=xy;He.unstable_wrapCallback=function(e){var t=Ln;return function(){var n=Ln;Ln=t;try{return e.apply(this,arguments)}finally{Ln=n}}}});var by=qi((gI,My)=>{"use strict";My.exports=Sy()});var Ty=qi(zn=>{"use strict";var mR=du();function Ey(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function da(){}var Bn={d:{f:da,r:function(){throw Error(Ey(522))},D:da,C:da,L:da,m:da,X:da,S:da,M:da},p:0,findDOMNode:null},gR=Symbol.for("react.portal");function vR(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:gR,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var oc=mR.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function yf(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Bn;zn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Ey(299));return vR(e,t,null,n)};zn.flushSync=function(e){var t=oc.T,n=Bn.p;try{if(oc.T=null,Bn.p=2,e)return e()}finally{oc.T=t,Bn.p=n,Bn.d.f()}};zn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Bn.d.C(e,t))};zn.prefetchDNS=function(e){typeof e=="string"&&Bn.d.D(e)};zn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=yf(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Bn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Bn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};zn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=yf(t.as,t.crossOrigin);Bn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Bn.d.M(e)};zn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=yf(n,t.crossOrigin);Bn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};zn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=yf(t.as,t.crossOrigin);Bn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Bn.d.m(e)};zn.requestFormReset=function(e){Bn.d.r(e)};zn.unstable_batchedUpdates=function(e,t){return e(t)};zn.useFormState=function(e,t,n){return oc.H.useFormState(e,t,n)};zn.useFormStatus=function(){return oc.H.useHostTransitionStatus()};zn.version="19.2.6"});var Cy=qi((_I,wy)=>{"use strict";function Ay(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ay)}catch(e){console.error(e)}}Ay(),wy.exports=Ty()});var Hb=qi(Wd=>{"use strict";var rn=by(),tS=du(),_R=Cy();function j(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function eS(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Yc(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function nS(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function iS(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ry(e){if(Yc(e)!==e)throw Error(j(188))}function yR(e){var t=e.alternate;if(!t){if(t=Yc(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Ry(s),e;if(a===i)return Ry(s),t;a=a.sibling}throw Error(j(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(j(189))}}if(n.alternate!==i)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function sS(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=sS(e),t!==null)return t;e=e.sibling}return null}var Pe=Object.assign,xR=Symbol.for("react.element"),xf=Symbol.for("react.transitional.element"),mc=Symbol.for("react.portal"),Eo=Symbol.for("react.fragment"),aS=Symbol.for("react.strict_mode"),lg=Symbol.for("react.profiler"),rS=Symbol.for("react.consumer"),Ds=Symbol.for("react.context"),i0=Symbol.for("react.forward_ref"),cg=Symbol.for("react.suspense"),ug=Symbol.for("react.suspense_list"),s0=Symbol.for("react.memo"),pa=Symbol.for("react.lazy"),hg=Symbol.for("react.activity"),SR=Symbol.for("react.memo_cache_sentinel"),Ly=Symbol.iterator;function lc(e){return e===null||typeof e!="object"?null:(e=Ly&&e[Ly]||e["@@iterator"],typeof e=="function"?e:null)}var MR=Symbol.for("react.client.reference");function fg(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===MR?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Eo:return"Fragment";case lg:return"Profiler";case aS:return"StrictMode";case cg:return"Suspense";case ug:return"SuspenseList";case hg:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case mc:return"Portal";case Ds:return e.displayName||"Context";case rS:return(e._context.displayName||"Context")+".Consumer";case i0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case s0:return t=e.displayName||null,t!==null?t:fg(e.type)||"Memo";case pa:t=e._payload,e=e._init;try{return fg(e(t))}catch{}}return null}var gc=Array.isArray,zt=tS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe=_R.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,cr={pending:!1,data:null,method:null,action:null},dg=[],To=-1;function rs(e){return{current:e}}function fn(e){0>To||(e.current=dg[To],dg[To]=null,To--)}function De(e,t){To++,dg[To]=e.current,e.current=t}var as=rs(null),Nc=rs(null),Ta=rs(null),$f=rs(null);function td(e,t){switch(De(Ta,t),De(Nc,e),De(as,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Bx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Bx(t),e=Ab(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}fn(as),De(as,e)}function ko(){fn(as),fn(Nc),fn(Ta)}function pg(e){e.memoizedState!==null&&De($f,e);var t=as.current,n=Ab(t,e.type);t!==n&&(De(Nc,e),De(as,n))}function ed(e){Nc.current===e&&(fn(as),fn(Nc)),$f.current===e&&(fn($f),Wc._currentValue=cr)}var Rm,Dy;function ar(e){if(Rm===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Rm=t&&t[1]||"",Dy=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Rm+e+Dy}var Lm=!1;function Dm(e,t){if(!e||Lm)return"";Lm=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(d){var u=d}Reflect.construct(e,[],p)}else{try{p.call()}catch(d){u=d}e.call(p.prototype)}}else{try{throw Error()}catch(d){u=d}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(d){if(d&&u&&typeof d.stack=="string")return[d.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=s);break}}}finally{Lm=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ar(n):""}function bR(e,t){switch(e.tag){case 26:case 27:case 5:return ar(e.type);case 16:return ar("Lazy");case 13:return e.child!==t&&t!==null?ar("Suspense Fallback"):ar("Suspense");case 19:return ar("SuspenseList");case 0:case 15:return Dm(e.type,!1);case 11:return Dm(e.type.render,!1);case 1:return Dm(e.type,!0);case 31:return ar("Activity");default:return""}}function Uy(e){try{var t="",n=null;do t+=bR(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var mg=Object.prototype.hasOwnProperty,a0=rn.unstable_scheduleCallback,Um=rn.unstable_cancelCallback,ER=rn.unstable_shouldYield,TR=rn.unstable_requestPaint,oi=rn.unstable_now,AR=rn.unstable_getCurrentPriorityLevel,oS=rn.unstable_ImmediatePriority,lS=rn.unstable_UserBlockingPriority,nd=rn.unstable_NormalPriority,wR=rn.unstable_LowPriority,cS=rn.unstable_IdlePriority,CR=rn.log,RR=rn.unstable_setDisableYieldValue,Zc=null,li=null;function xa(e){if(typeof CR=="function"&&RR(e),li&&typeof li.setStrictMode=="function")try{li.setStrictMode(Zc,e)}catch{}}var ci=Math.clz32?Math.clz32:UR,LR=Math.log,DR=Math.LN2;function UR(e){return e>>>=0,e===0?32:31-(LR(e)/DR|0)|0}var Sf=256,Mf=262144,bf=4194304;function rr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Cd(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=rr(i):(r&=o,r!==0?s=rr(r):n||(n=o&~e,n!==0&&(s=rr(n))))):(o=i&~a,o!==0?s=rr(o):r!==0?s=rr(r):n||(n=i&~e,n!==0&&(s=rr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Jc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function NR(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uS(){var e=bf;return bf<<=1,(bf&62914560)===0&&(bf=4194304),e}function Nm(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Kc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function IR(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-ci(n),p=1<<h;o[h]=0,l[h]=-1;var u=c[h];if(u!==null)for(c[h]=null,h=0;h<u.length;h++){var d=u[h];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&hS(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function hS(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ci(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function fS(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ci(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function dS(e,t){var n=t&-t;return n=(n&42)!==0?1:r0(n),(n&(e.suspendedLanes|t))!==0?0:n}function r0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function o0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function pS(){var e=fe.p;return e!==0?e:(e=window.event,e===void 0?32:Bb(e.type))}function Ny(e,t){var n=fe.p;try{return fe.p=e,t()}finally{fe.p=n}}var za=Math.random().toString(36).slice(2),xn="__reactFiber$"+za,Kn="__reactProps$"+za,tl="__reactContainer$"+za,gg="__reactEvents$"+za,OR="__reactListeners$"+za,PR="__reactHandles$"+za,Iy="__reactResources$"+za,Qc="__reactMarker$"+za;function l0(e){delete e[xn],delete e[Kn],delete e[gg],delete e[OR],delete e[PR]}function Ao(e){var t=e[xn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[tl]||n[xn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Gx(e);e!==null;){if(n=e[xn])return n;e=Gx(e)}return t}e=n,n=e.parentNode}return null}function el(e){if(e=e[xn]||e[tl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function vc(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(j(33))}function Po(e){var t=e[Iy];return t||(t=e[Iy]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function hn(e){e[Qc]=!0}var mS=new Set,gS={};function yr(e,t){Wo(e,t),Wo(e+"Capture",t)}function Wo(e,t){for(gS[e]=t,e=0;e<t.length;e++)mS.add(t[e])}var BR=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Oy={},Py={};function zR(e){return mg.call(Py,e)?!0:mg.call(Oy,e)?!1:BR.test(e)?Py[e]=!0:(Oy[e]=!0,!1)}function zf(e,t,n){if(zR(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Ef(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Es(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}function xi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function vS(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function FR(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function vg(e){if(!e._valueTracker){var t=vS(e)?"checked":"value";e._valueTracker=FR(e,t,""+e[t])}}function _S(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=vS(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function id(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var HR=/[\n"\\]/g;function bi(e){return e.replace(HR,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function _g(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+xi(t)):e.value!==""+xi(t)&&(e.value=""+xi(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?yg(e,r,xi(t)):n!=null?yg(e,r,xi(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+xi(o):e.removeAttribute("name")}function yS(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){vg(e);return}n=n!=null?""+xi(n):"",t=t!=null?""+xi(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),vg(e)}function yg(e,t,n){t==="number"&&id(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Bo(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+xi(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function xS(e,t,n){if(t!=null&&(t=""+xi(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+xi(n):""}function SS(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(j(92));if(gc(i)){if(1<i.length)throw Error(j(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=xi(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),vg(e)}function Xo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var VR=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function By(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||VR.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function MS(e,t,n){if(t!=null&&typeof t!="object")throw Error(j(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&By(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&By(e,a,t[a])}function c0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var GR=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),kR=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ff(e){return kR.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Us(){}var xg=null;function u0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wo=null,zo=null;function zy(e){var t=el(e);if(t&&(e=t.stateNode)){var n=e[Kn]||null;t:switch(e=t.stateNode,t.type){case"input":if(_g(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+bi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Kn]||null;if(!s)throw Error(j(90));_g(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&_S(i)}break t;case"textarea":xS(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Bo(e,!!n.multiple,t,!1)}}}var Im=!1;function bS(e,t,n){if(Im)return e(t,n);Im=!0;try{var i=e(t);return i}finally{if(Im=!1,(wo!==null||zo!==null)&&(Hd(),wo&&(t=wo,e=zo,zo=wo=null,zy(t),e)))for(t=0;t<e.length;t++)zy(e[t])}}function Ic(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Kn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var Bs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sg=!1;if(Bs)try{yo={},Object.defineProperty(yo,"passive",{get:function(){Sg=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Sg=!1}var yo,Sa=null,h0=null,Hf=null;function ES(){if(Hf)return Hf;var e,t=h0,n=t.length,i,s="value"in Sa?Sa.value:Sa.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Hf=s.slice(e,1<i?1-i:void 0)}function Vf(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Tf(){return!0}function Fy(){return!1}function Qn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Tf:Fy,this.isPropagationStopped=Fy,this}return Pe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Tf)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Tf)},persist:function(){},isPersistent:Tf}),t}var xr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rd=Qn(xr),jc=Pe({},xr,{view:0,detail:0}),WR=Qn(jc),Om,Pm,cc,Ld=Pe({},jc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:f0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cc&&(cc&&e.type==="mousemove"?(Om=e.screenX-cc.screenX,Pm=e.screenY-cc.screenY):Pm=Om=0,cc=e),Om)},movementY:function(e){return"movementY"in e?e.movementY:Pm}}),Hy=Qn(Ld),XR=Pe({},Ld,{dataTransfer:0}),qR=Qn(XR),YR=Pe({},jc,{relatedTarget:0}),Bm=Qn(YR),ZR=Pe({},xr,{animationName:0,elapsedTime:0,pseudoElement:0}),JR=Qn(ZR),KR=Pe({},xr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),QR=Qn(KR),jR=Pe({},xr,{data:0}),Vy=Qn(jR),$R={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},t2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},e2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function n2(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=e2[e])?!!t[e]:!1}function f0(){return n2}var i2=Pe({},jc,{key:function(e){if(e.key){var t=$R[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Vf(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?t2[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:f0,charCode:function(e){return e.type==="keypress"?Vf(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Vf(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),s2=Qn(i2),a2=Pe({},Ld,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gy=Qn(a2),r2=Pe({},jc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:f0}),o2=Qn(r2),l2=Pe({},xr,{propertyName:0,elapsedTime:0,pseudoElement:0}),c2=Qn(l2),u2=Pe({},Ld,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),h2=Qn(u2),f2=Pe({},xr,{newState:0,oldState:0}),d2=Qn(f2),p2=[9,13,27,32],d0=Bs&&"CompositionEvent"in window,xc=null;Bs&&"documentMode"in document&&(xc=document.documentMode);var m2=Bs&&"TextEvent"in window&&!xc,TS=Bs&&(!d0||xc&&8<xc&&11>=xc),ky=" ",Wy=!1;function AS(e,t){switch(e){case"keyup":return p2.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wS(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Co=!1;function g2(e,t){switch(e){case"compositionend":return wS(t);case"keypress":return t.which!==32?null:(Wy=!0,ky);case"textInput":return e=t.data,e===ky&&Wy?null:e;default:return null}}function v2(e,t){if(Co)return e==="compositionend"||!d0&&AS(e,t)?(e=ES(),Hf=h0=Sa=null,Co=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return TS&&t.locale!=="ko"?null:t.data;default:return null}}var _2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xy(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!_2[e.type]:t==="textarea"}function CS(e,t,n,i){wo?zo?zo.push(i):zo=[i]:wo=i,t=Sd(t,"onChange"),0<t.length&&(n=new Rd("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Sc=null,Oc=null;function y2(e){bb(e,0)}function Dd(e){var t=vc(e);if(_S(t))return e}function qy(e,t){if(e==="change")return t}var RS=!1;Bs&&(Bs?(wf="oninput"in document,wf||(zm=document.createElement("div"),zm.setAttribute("oninput","return;"),wf=typeof zm.oninput=="function"),Af=wf):Af=!1,RS=Af&&(!document.documentMode||9<document.documentMode));var Af,wf,zm;function Yy(){Sc&&(Sc.detachEvent("onpropertychange",LS),Oc=Sc=null)}function LS(e){if(e.propertyName==="value"&&Dd(Oc)){var t=[];CS(t,Oc,e,u0(e)),bS(y2,t)}}function x2(e,t,n){e==="focusin"?(Yy(),Sc=t,Oc=n,Sc.attachEvent("onpropertychange",LS)):e==="focusout"&&Yy()}function S2(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Dd(Oc)}function M2(e,t){if(e==="click")return Dd(t)}function b2(e,t){if(e==="input"||e==="change")return Dd(t)}function E2(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var hi=typeof Object.is=="function"?Object.is:E2;function Pc(e,t){if(hi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!mg.call(t,s)||!hi(e[s],t[s]))return!1}return!0}function Zy(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Jy(e,t){var n=Zy(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Zy(n)}}function DS(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?DS(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function US(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=id(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=id(e.document)}return t}function p0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var T2=Bs&&"documentMode"in document&&11>=document.documentMode,Ro=null,Mg=null,Mc=null,bg=!1;function Ky(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;bg||Ro==null||Ro!==id(i)||(i=Ro,"selectionStart"in i&&p0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Mc&&Pc(Mc,i)||(Mc=i,i=Sd(Mg,"onSelect"),0<i.length&&(t=new Rd("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Ro)))}function sr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Lo={animationend:sr("Animation","AnimationEnd"),animationiteration:sr("Animation","AnimationIteration"),animationstart:sr("Animation","AnimationStart"),transitionrun:sr("Transition","TransitionRun"),transitionstart:sr("Transition","TransitionStart"),transitioncancel:sr("Transition","TransitionCancel"),transitionend:sr("Transition","TransitionEnd")},Fm={},NS={};Bs&&(NS=document.createElement("div").style,"AnimationEvent"in window||(delete Lo.animationend.animation,delete Lo.animationiteration.animation,delete Lo.animationstart.animation),"TransitionEvent"in window||delete Lo.transitionend.transition);function Sr(e){if(Fm[e])return Fm[e];if(!Lo[e])return e;var t=Lo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in NS)return Fm[e]=t[n];return e}var IS=Sr("animationend"),OS=Sr("animationiteration"),PS=Sr("animationstart"),A2=Sr("transitionrun"),w2=Sr("transitionstart"),C2=Sr("transitioncancel"),BS=Sr("transitionend"),zS=new Map,Eg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Eg.push("scrollEnd");function ki(e,t){zS.set(e,t),yr(t,[e])}var sd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},yi=[],Do=0,m0=0;function Ud(){for(var e=Do,t=m0=Do=0;t<e;){var n=yi[t];yi[t++]=null;var i=yi[t];yi[t++]=null;var s=yi[t];yi[t++]=null;var a=yi[t];if(yi[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&FS(n,s,a)}}function Nd(e,t,n,i){yi[Do++]=e,yi[Do++]=t,yi[Do++]=n,yi[Do++]=i,m0|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function g0(e,t,n,i){return Nd(e,t,n,i),ad(e)}function Mr(e,t){return Nd(e,null,null,t),ad(e)}function FS(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ci(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function ad(e){if(50<Dc)throw Dc=0,Xg=null,Error(j(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Uo={};function R2(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(e,t,n,i){return new R2(e,t,n,i)}function v0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Is(e,t){var n=e.alternate;return n===null?(n=ai(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function HS(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Gf(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")v0(e)&&(r=1);else if(typeof e=="string")r=U3(e,n,as.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case hg:return e=ai(31,n,t,s),e.elementType=hg,e.lanes=a,e;case Eo:return ur(n.children,s,a,t);case aS:r=8,s|=24;break;case lg:return e=ai(12,n,t,s|2),e.elementType=lg,e.lanes=a,e;case cg:return e=ai(13,n,t,s),e.elementType=cg,e.lanes=a,e;case ug:return e=ai(19,n,t,s),e.elementType=ug,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ds:r=10;break t;case rS:r=9;break t;case i0:r=11;break t;case s0:r=14;break t;case pa:r=16,i=null;break t}r=29,n=Error(j(130,e===null?"null":typeof e,"")),i=null}return t=ai(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function ur(e,t,n,i){return e=ai(7,e,i,t),e.lanes=n,e}function Hm(e,t,n){return e=ai(6,e,null,t),e.lanes=n,e}function VS(e){var t=ai(18,null,null,0);return t.stateNode=e,t}function Vm(e,t,n){return t=ai(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qy=new WeakMap;function Ei(e,t){if(typeof e=="object"&&e!==null){var n=Qy.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Uy(t)},Qy.set(e,t),t)}return{value:e,source:t,stack:Uy(t)}}var No=[],Io=0,rd=null,Bc=0,Si=[],Mi=0,Ia=null,ns=1,is="";function Rs(e,t){No[Io++]=Bc,No[Io++]=rd,rd=e,Bc=t}function GS(e,t,n){Si[Mi++]=ns,Si[Mi++]=is,Si[Mi++]=Ia,Ia=e;var i=ns;e=is;var s=32-ci(i)-1;i&=~(1<<s),n+=1;var a=32-ci(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,ns=1<<32-ci(t)+s|n<<s|i,is=a+e}else ns=1<<a|n<<s|i,is=e}function _0(e){e.return!==null&&(Rs(e,1),GS(e,1,0))}function y0(e){for(;e===rd;)rd=No[--Io],No[Io]=null,Bc=No[--Io],No[Io]=null;for(;e===Ia;)Ia=Si[--Mi],Si[Mi]=null,is=Si[--Mi],Si[Mi]=null,ns=Si[--Mi],Si[Mi]=null}function kS(e,t){Si[Mi++]=ns,Si[Mi++]=is,Si[Mi++]=Ia,ns=t.id,is=t.overflow,Ia=e}var Sn=null,Oe=null,se=!1,Aa=null,Ti=!1,Tg=Error(j(519));function Oa(e){var t=Error(j(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zc(Ei(t,e)),Tg}function jy(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[xn]=e,t[Kn]=i,n){case"dialog":jt("cancel",t),jt("close",t);break;case"iframe":case"object":case"embed":jt("load",t);break;case"video":case"audio":for(n=0;n<Gc.length;n++)jt(Gc[n],t);break;case"source":jt("error",t);break;case"img":case"image":case"link":jt("error",t),jt("load",t);break;case"details":jt("toggle",t);break;case"input":jt("invalid",t),yS(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":jt("invalid",t);break;case"textarea":jt("invalid",t),SS(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||Tb(t.textContent,n)?(i.popover!=null&&(jt("beforetoggle",t),jt("toggle",t)),i.onScroll!=null&&jt("scroll",t),i.onScrollEnd!=null&&jt("scrollend",t),i.onClick!=null&&(t.onclick=Us),t=!0):t=!1,t||Oa(e,!0)}function $y(e){for(Sn=e.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:Sn=Sn.return}}function xo(e){if(e!==Sn)return!1;if(!se)return $y(e),se=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Kg(e.type,e.memoizedProps)),n=!n),n&&Oe&&Oa(e),$y(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));Oe=Vx(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));Oe=Vx(e)}else t===27?(t=Oe,Fa(e.type)?(e=t0,t0=null,Oe=e):Oe=t):Oe=Sn?wi(e.stateNode.nextSibling):null;return!0}function pr(){Oe=Sn=null,se=!1}function Gm(){var e=Aa;return e!==null&&(Zn===null?Zn=e:Zn.push.apply(Zn,e),Aa=null),e}function zc(e){Aa===null?Aa=[e]:Aa.push(e)}var Ag=rs(null),br=null,Ns=null;function ga(e,t,n){De(Ag,t._currentValue),t._currentValue=n}function Os(e){e._currentValue=Ag.current,fn(Ag)}function wg(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Cg(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),wg(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(j(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),wg(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function nl(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(j(387));if(r=r.memoizedProps,r!==null){var o=s.type;hi(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===$f.current){if(r=s.alternate,r===null)throw Error(j(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Wc):e=[Wc])}s=s.return}e!==null&&Cg(t,e,n,i),t.flags|=262144}function od(e){for(e=e.firstContext;e!==null;){if(!hi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function mr(e){br=e,Ns=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Mn(e){return WS(br,e)}function Cf(e,t){return br===null&&mr(e),WS(e,t)}function WS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ns===null){if(e===null)throw Error(j(308));Ns=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ns=Ns.next=t;return n}var L2=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},D2=rn.unstable_scheduleCallback,U2=rn.unstable_NormalPriority,$e={$$typeof:Ds,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function x0(){return{controller:new L2,data:new Map,refCount:0}}function $c(e){e.refCount--,e.refCount===0&&D2(U2,function(){e.controller.abort()})}var bc=null,Rg=0,qo=0,Fo=null;function N2(e,t){if(bc===null){var n=bc=[];Rg=0,qo=X0(),Fo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Rg++,t.then(tx,tx),t}function tx(){if(--Rg===0&&bc!==null){Fo!==null&&(Fo.status="fulfilled");var e=bc;bc=null,qo=0,Fo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function I2(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var ex=zt.S;zt.S=function(e,t){sb=oi(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&N2(e,t),ex!==null&&ex(e,t)};var hr=rs(null);function S0(){var e=hr.current;return e!==null?e:Ce.pooledCache}function kf(e,t){t===null?De(hr,hr.current):De(hr,t.pool)}function XS(){var e=S0();return e===null?null:{parent:$e._currentValue,pool:e}}var il=Error(j(460)),M0=Error(j(474)),Id=Error(j(542)),ld={then:function(){}};function nx(e){return e=e.status,e==="fulfilled"||e==="rejected"}function qS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Us,Us),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sx(e),e;default:if(typeof t.status=="string")t.then(Us,Us);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error(j(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sx(e),e}throw fr=t,il}}function or(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(fr=n,il):n}}var fr=null;function ix(){if(fr===null)throw Error(j(459));var e=fr;return fr=null,e}function sx(e){if(e===il||e===Id)throw Error(j(483))}var Ho=null,Fc=0;function Rf(e){var t=Fc;return Fc+=1,Ho===null&&(Ho=[]),qS(Ho,e,t)}function uc(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Lf(e,t){throw t.$$typeof===xR?Error(j(525)):(e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function YS(e){function t(f,m){if(e){var S=f.deletions;S===null?(f.deletions=[m],f.flags|=16):S.push(m)}}function n(f,m){if(!e)return null;for(;m!==null;)t(f,m),m=m.sibling;return null}function i(f){for(var m=new Map;f!==null;)f.key!==null?m.set(f.key,f):m.set(f.index,f),f=f.sibling;return m}function s(f,m){return f=Is(f,m),f.index=0,f.sibling=null,f}function a(f,m,S){return f.index=S,e?(S=f.alternate,S!==null?(S=S.index,S<m?(f.flags|=67108866,m):S):(f.flags|=67108866,m)):(f.flags|=1048576,m)}function r(f){return e&&f.alternate===null&&(f.flags|=67108866),f}function o(f,m,S,_){return m===null||m.tag!==6?(m=Hm(S,f.mode,_),m.return=f,m):(m=s(m,S),m.return=f,m)}function l(f,m,S,_){var E=S.type;return E===Eo?h(f,m,S.props.children,_,S.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===pa&&or(E)===m.type)?(m=s(m,S.props),uc(m,S),m.return=f,m):(m=Gf(S.type,S.key,S.props,null,f.mode,_),uc(m,S),m.return=f,m)}function c(f,m,S,_){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=Vm(S,f.mode,_),m.return=f,m):(m=s(m,S.children||[]),m.return=f,m)}function h(f,m,S,_,E){return m===null||m.tag!==7?(m=ur(S,f.mode,_,E),m.return=f,m):(m=s(m,S),m.return=f,m)}function p(f,m,S){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Hm(""+m,f.mode,S),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case xf:return S=Gf(m.type,m.key,m.props,null,f.mode,S),uc(S,m),S.return=f,S;case mc:return m=Vm(m,f.mode,S),m.return=f,m;case pa:return m=or(m),p(f,m,S)}if(gc(m)||lc(m))return m=ur(m,f.mode,S,null),m.return=f,m;if(typeof m.then=="function")return p(f,Rf(m),S);if(m.$$typeof===Ds)return p(f,Cf(f,m),S);Lf(f,m)}return null}function u(f,m,S,_){var E=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return E!==null?null:o(f,m,""+S,_);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case xf:return S.key===E?l(f,m,S,_):null;case mc:return S.key===E?c(f,m,S,_):null;case pa:return S=or(S),u(f,m,S,_)}if(gc(S)||lc(S))return E!==null?null:h(f,m,S,_,null);if(typeof S.then=="function")return u(f,m,Rf(S),_);if(S.$$typeof===Ds)return u(f,m,Cf(f,S),_);Lf(f,S)}return null}function d(f,m,S,_,E){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return f=f.get(S)||null,o(m,f,""+_,E);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case xf:return f=f.get(_.key===null?S:_.key)||null,l(m,f,_,E);case mc:return f=f.get(_.key===null?S:_.key)||null,c(m,f,_,E);case pa:return _=or(_),d(f,m,S,_,E)}if(gc(_)||lc(_))return f=f.get(S)||null,h(m,f,_,E,null);if(typeof _.then=="function")return d(f,m,S,Rf(_),E);if(_.$$typeof===Ds)return d(f,m,S,Cf(m,_),E);Lf(m,_)}return null}function v(f,m,S,_){for(var E=null,A=null,w=m,y=m=0,T=null;w!==null&&y<S.length;y++){w.index>y?(T=w,w=null):T=w.sibling;var R=u(f,w,S[y],_);if(R===null){w===null&&(w=T);break}e&&w&&R.alternate===null&&t(f,w),m=a(R,m,y),A===null?E=R:A.sibling=R,A=R,w=T}if(y===S.length)return n(f,w),se&&Rs(f,y),E;if(w===null){for(;y<S.length;y++)w=p(f,S[y],_),w!==null&&(m=a(w,m,y),A===null?E=w:A.sibling=w,A=w);return se&&Rs(f,y),E}for(w=i(w);y<S.length;y++)T=d(w,f,y,S[y],_),T!==null&&(e&&T.alternate!==null&&w.delete(T.key===null?y:T.key),m=a(T,m,y),A===null?E=T:A.sibling=T,A=T);return e&&w.forEach(function(L){return t(f,L)}),se&&Rs(f,y),E}function M(f,m,S,_){if(S==null)throw Error(j(151));for(var E=null,A=null,w=m,y=m=0,T=null,R=S.next();w!==null&&!R.done;y++,R=S.next()){w.index>y?(T=w,w=null):T=w.sibling;var L=u(f,w,R.value,_);if(L===null){w===null&&(w=T);break}e&&w&&L.alternate===null&&t(f,w),m=a(L,m,y),A===null?E=L:A.sibling=L,A=L,w=T}if(R.done)return n(f,w),se&&Rs(f,y),E;if(w===null){for(;!R.done;y++,R=S.next())R=p(f,R.value,_),R!==null&&(m=a(R,m,y),A===null?E=R:A.sibling=R,A=R);return se&&Rs(f,y),E}for(w=i(w);!R.done;y++,R=S.next())R=d(w,f,y,R.value,_),R!==null&&(e&&R.alternate!==null&&w.delete(R.key===null?y:R.key),m=a(R,m,y),A===null?E=R:A.sibling=R,A=R);return e&&w.forEach(function(O){return t(f,O)}),se&&Rs(f,y),E}function g(f,m,S,_){if(typeof S=="object"&&S!==null&&S.type===Eo&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case xf:t:{for(var E=S.key;m!==null;){if(m.key===E){if(E=S.type,E===Eo){if(m.tag===7){n(f,m.sibling),_=s(m,S.props.children),_.return=f,f=_;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===pa&&or(E)===m.type){n(f,m.sibling),_=s(m,S.props),uc(_,S),_.return=f,f=_;break t}n(f,m);break}else t(f,m);m=m.sibling}S.type===Eo?(_=ur(S.props.children,f.mode,_,S.key),_.return=f,f=_):(_=Gf(S.type,S.key,S.props,null,f.mode,_),uc(_,S),_.return=f,f=_)}return r(f);case mc:t:{for(E=S.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(f,m.sibling),_=s(m,S.children||[]),_.return=f,f=_;break t}else{n(f,m);break}else t(f,m);m=m.sibling}_=Vm(S,f.mode,_),_.return=f,f=_}return r(f);case pa:return S=or(S),g(f,m,S,_)}if(gc(S))return v(f,m,S,_);if(lc(S)){if(E=lc(S),typeof E!="function")throw Error(j(150));return S=E.call(S),M(f,m,S,_)}if(typeof S.then=="function")return g(f,m,Rf(S),_);if(S.$$typeof===Ds)return g(f,m,Cf(f,S),_);Lf(f,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,m!==null&&m.tag===6?(n(f,m.sibling),_=s(m,S),_.return=f,f=_):(n(f,m),_=Hm(S,f.mode,_),_.return=f,f=_),r(f)):n(f,m)}return function(f,m,S,_){try{Fc=0;var E=g(f,m,S,_);return Ho=null,E}catch(w){if(w===il||w===Id)throw w;var A=ai(29,w,null,f.mode);return A.lanes=_,A.return=f,A}}}var gr=YS(!0),ZS=YS(!1),ma=!1;function b0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lg(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function wa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ca(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(he&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=ad(e),FS(e,null,n),t}return Nd(e,i,t,n),ad(e)}function Ec(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,fS(e,n)}}function km(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Dg=!1;function Tc(){if(Dg){var e=Fo;if(e!==null)throw e}}function Ac(e,t,n,i){Dg=!1;var s=e.updateQueue;ma=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,h=c=l=null,o=a;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(ne&u)===u:(i&u)===u){u!==0&&u===qo&&(Dg=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,M=o;u=t;var g=n;switch(M.tag){case 1:if(v=M.payload,typeof v=="function"){p=v.call(g,p,u);break t}p=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=M.payload,u=typeof v=="function"?v.call(g,p,u):v,u==null)break t;p=Pe({},p,u);break t;case 2:ma=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=d,l=p):h=h.next=d,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);h===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,a===null&&(s.shared.lanes=0),Ba|=r,e.lanes=r,e.memoizedState=p}}function JS(e,t){if(typeof e!="function")throw Error(j(191,e));e.call(t)}function KS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)JS(n[e],t)}var Yo=rs(null),cd=rs(0);function ax(e,t){e=Vs,De(cd,e),De(Yo,t),Vs=e|t.baseLanes}function Ug(){De(cd,Vs),De(Yo,Yo.current)}function E0(){Vs=cd.current,fn(Yo),fn(cd)}var fi=rs(null),Ai=null;function va(e){var t=e.alternate;De(qe,qe.current&1),De(fi,e),Ai===null&&(t===null||Yo.current!==null||t.memoizedState!==null)&&(Ai=e)}function Ng(e){De(qe,qe.current),De(fi,e),Ai===null&&(Ai=e)}function QS(e){e.tag===22?(De(qe,qe.current),De(fi,e),Ai===null&&(Ai=e)):_a(e)}function _a(){De(qe,qe.current),De(fi,fi.current)}function si(e){fn(fi),Ai===e&&(Ai=null),fn(qe)}var qe=rs(0);function ud(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||jg(n)||$g(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var zs=0,Xt=null,Ee=null,Qe=null,hd=!1,Vo=!1,vr=!1,fd=0,Hc=0,Go=null,O2=0;function Ge(){throw Error(j(321))}function T0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!hi(e[n],t[n]))return!1;return!0}function A0(e,t,n,i,s,a){return zs=a,Xt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,zt.H=e===null||e.memoizedState===null?CM:B0,vr=!1,a=n(i,s),vr=!1,Vo&&(a=$S(t,n,i,s)),jS(e),a}function jS(e){zt.H=Vc;var t=Ee!==null&&Ee.next!==null;if(zs=0,Qe=Ee=Xt=null,hd=!1,Hc=0,Go=null,t)throw Error(j(300));e===null||tn||(e=e.dependencies,e!==null&&od(e)&&(tn=!0))}function $S(e,t,n,i){Xt=e;var s=0;do{if(Vo&&(Go=null),Hc=0,Vo=!1,25<=s)throw Error(j(301));if(s+=1,Qe=Ee=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}zt.H=RM,a=t(n,i)}while(Vo);return a}function P2(){var e=zt.H,t=e.useState()[0];return t=typeof t.then=="function"?tu(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(Xt.flags|=1024),t}function w0(){var e=fd!==0;return fd=0,e}function C0(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function R0(e){if(hd){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}hd=!1}zs=0,Qe=Ee=Xt=null,Vo=!1,Hc=fd=0,Go=null}function Fn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?Xt.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Ye(){if(Ee===null){var e=Xt.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=Qe===null?Xt.memoizedState:Qe.next;if(t!==null)Qe=t,Ee=e;else{if(e===null)throw Xt.alternate===null?Error(j(467)):Error(j(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},Qe===null?Xt.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function Od(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tu(e){var t=Hc;return Hc+=1,Go===null&&(Go=[]),e=qS(Go,e,t),t=Xt,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,zt.H=t===null||t.memoizedState===null?CM:B0),e}function Pd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return tu(e);if(e.$$typeof===Ds)return Mn(e)}throw Error(j(438,String(e)))}function L0(e){var t=null,n=Xt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Xt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Od(),Xt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=SR;return t.index++,n}function Fs(e,t){return typeof t=="function"?t(e):t}function Wf(e){var t=Ye();return D0(t,Ee,e)}function D0(e,t,n){var i=e.queue;if(i===null)throw Error(j(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,h=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ne&p)===p:(zs&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===qo&&(h=!0);else if((zs&u)===u){c=c.next,u===qo&&(h=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Xt.lanes|=u,Ba|=u;p=c.action,vr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Xt.lanes|=p,Ba|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!hi(a,e.memoizedState)&&(tn=!0,h&&(n=Fo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Wm(e){var t=Ye(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);hi(a,t.memoizedState)||(tn=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function tM(e,t,n){var i=Xt,s=Ye(),a=se;if(a){if(n===void 0)throw Error(j(407));n=n()}else n=t();var r=!hi((Ee||s).memoizedState,n);if(r&&(s.memoizedState=n,tn=!0),s=s.queue,U0(iM.bind(null,i,s,e),[e]),s.getSnapshot!==t||r||Qe!==null&&Qe.memoizedState.tag&1){if(i.flags|=2048,Zo(9,{destroy:void 0},nM.bind(null,i,s,n,t),null),Ce===null)throw Error(j(349));a||(zs&127)!==0||eM(i,t,n)}return n}function eM(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Xt.updateQueue,t===null?(t=Od(),Xt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function nM(e,t,n,i){t.value=n,t.getSnapshot=i,sM(t)&&aM(e)}function iM(e,t,n){return n(function(){sM(t)&&aM(e)})}function sM(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!hi(e,n)}catch{return!0}}function aM(e){var t=Mr(e,2);t!==null&&Jn(t,e,2)}function Ig(e){var t=Fn();if(typeof e=="function"){var n=e;if(e=n(),vr){xa(!0);try{n()}finally{xa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:e},t}function rM(e,t,n,i){return e.baseState=n,D0(e,Ee,typeof i=="function"?i:Fs)}function B2(e,t,n,i,s){if(zd(e))throw Error(j(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};zt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,oM(t,a)):(a.next=n.next,t.pending=n.next=a)}}function oM(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=zt.T,r={};zt.T=r;try{var o=n(s,i),l=zt.S;l!==null&&l(r,o),rx(e,t,o)}catch(c){Og(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),zt.T=a}}else try{a=n(s,i),rx(e,t,a)}catch(c){Og(e,t,c)}}function rx(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){ox(e,t,i)},function(i){return Og(e,t,i)}):ox(e,t,n)}function ox(e,t,n){t.status="fulfilled",t.value=n,lM(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,oM(e,n)))}function Og(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,lM(t),t=t.next;while(t!==i)}e.action=null}function lM(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function cM(e,t){return t}function lx(e,t){if(se){var n=Ce.formState;if(n!==null){t:{var i=Xt;if(se){if(Oe){e:{for(var s=Oe,a=Ti;s.nodeType!==8;){if(!a){s=null;break e}if(s=wi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Oe=wi(s.nextSibling),i=s.data==="F!";break t}}Oa(i)}i=!1}i&&(t=n[0])}}return n=Fn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cM,lastRenderedState:t},n.queue=i,n=TM.bind(null,Xt,i),i.dispatch=n,i=Ig(!1),a=P0.bind(null,Xt,!1,i.queue),i=Fn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=B2.bind(null,Xt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function cx(e){var t=Ye();return uM(t,Ee,e)}function uM(e,t,n){if(t=D0(e,t,cM)[0],e=Wf(Fs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=tu(t)}catch(r){throw r===il?Id:r}else i=t;t=Ye();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Xt.flags|=2048,Zo(9,{destroy:void 0},z2.bind(null,s,n),null)),[i,a,e]}function z2(e,t){e.action=t}function ux(e){var t=Ye(),n=Ee;if(n!==null)return uM(t,n,e);Ye(),t=t.memoizedState,n=Ye();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Zo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Xt.updateQueue,t===null&&(t=Od(),Xt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function hM(){return Ye().memoizedState}function Xf(e,t,n,i){var s=Fn();Xt.flags|=e,s.memoizedState=Zo(1|t,{destroy:void 0},n,i===void 0?null:i)}function Bd(e,t,n,i){var s=Ye();i=i===void 0?null:i;var a=s.memoizedState.inst;Ee!==null&&i!==null&&T0(i,Ee.memoizedState.deps)?s.memoizedState=Zo(t,a,n,i):(Xt.flags|=e,s.memoizedState=Zo(1|t,a,n,i))}function hx(e,t){Xf(8390656,8,e,t)}function U0(e,t){Bd(2048,8,e,t)}function F2(e){Xt.flags|=4;var t=Xt.updateQueue;if(t===null)t=Od(),Xt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function fM(e){var t=Ye().memoizedState;return F2({ref:t,nextImpl:e}),function(){if((he&2)!==0)throw Error(j(440));return t.impl.apply(void 0,arguments)}}function dM(e,t){return Bd(4,2,e,t)}function pM(e,t){return Bd(4,4,e,t)}function mM(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gM(e,t,n){n=n!=null?n.concat([e]):null,Bd(4,4,mM.bind(null,t,e),n)}function N0(){}function vM(e,t){var n=Ye();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&T0(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function _M(e,t){var n=Ye();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&T0(t,i[1]))return i[0];if(i=e(),vr){xa(!0);try{e()}finally{xa(!1)}}return n.memoizedState=[i,t],i}function I0(e,t,n){return n===void 0||(zs&1073741824)!==0&&(ne&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=rb(),Xt.lanes|=e,Ba|=e,n)}function yM(e,t,n,i){return hi(n,t)?n:Yo.current!==null?(e=I0(e,n,i),hi(e,t)||(tn=!0),e):(zs&42)===0||(zs&1073741824)!==0&&(ne&261930)===0?(tn=!0,e.memoizedState=n):(e=rb(),Xt.lanes|=e,Ba|=e,t)}function xM(e,t,n,i,s){var a=fe.p;fe.p=a!==0&&8>a?a:8;var r=zt.T,o={};zt.T=o,P0(e,!1,t,n);try{var l=s(),c=zt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=I2(l,i);wc(e,t,h,ui(e))}else wc(e,t,i,ui(e))}catch(p){wc(e,t,{then:function(){},status:"rejected",reason:p},ui())}finally{fe.p=a,r!==null&&o.types!==null&&(r.types=o.types),zt.T=r}}function H2(){}function Pg(e,t,n,i){if(e.tag!==5)throw Error(j(476));var s=SM(e).queue;xM(e,s,t,cr,n===null?H2:function(){return MM(e),n(i)})}function SM(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:cr,baseState:cr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:cr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function MM(e){var t=SM(e);t.next===null&&(t=e.alternate.memoizedState),wc(e,t.next.queue,{},ui())}function O0(){return Mn(Wc)}function bM(){return Ye().memoizedState}function EM(){return Ye().memoizedState}function V2(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ui();e=wa(n);var i=Ca(t,e,n);i!==null&&(Jn(i,t,n),Ec(i,t,n)),t={cache:x0()},e.payload=t;return}t=t.return}}function G2(e,t,n){var i=ui();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},zd(e)?AM(t,n):(n=g0(e,t,n,i),n!==null&&(Jn(n,e,i),wM(n,t,i)))}function TM(e,t,n){var i=ui();wc(e,t,n,i)}function wc(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(zd(e))AM(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,hi(o,r))return Nd(e,t,s,0),Ce===null&&Ud(),!1}catch{}if(n=g0(e,t,s,i),n!==null)return Jn(n,e,i),wM(n,t,i),!0}return!1}function P0(e,t,n,i){if(i={lane:2,revertLane:X0(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},zd(e)){if(t)throw Error(j(479))}else t=g0(e,n,i,2),t!==null&&Jn(t,e,2)}function zd(e){var t=e.alternate;return e===Xt||t!==null&&t===Xt}function AM(e,t){Vo=hd=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function wM(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,fS(e,n)}}var Vc={readContext:Mn,use:Pd,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge};Vc.useEffectEvent=Ge;var CM={readContext:Mn,use:Pd,useCallback:function(e,t){return Fn().memoizedState=[e,t===void 0?null:t],e},useContext:Mn,useEffect:hx,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Xf(4194308,4,mM.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Xf(4194308,4,e,t)},useInsertionEffect:function(e,t){Xf(4,2,e,t)},useMemo:function(e,t){var n=Fn();t=t===void 0?null:t;var i=e();if(vr){xa(!0);try{e()}finally{xa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Fn();if(n!==void 0){var s=n(t);if(vr){xa(!0);try{n(t)}finally{xa(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=G2.bind(null,Xt,e),[i.memoizedState,e]},useRef:function(e){var t=Fn();return e={current:e},t.memoizedState=e},useState:function(e){e=Ig(e);var t=e.queue,n=TM.bind(null,Xt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:N0,useDeferredValue:function(e,t){var n=Fn();return I0(n,e,t)},useTransition:function(){var e=Ig(!1);return e=xM.bind(null,Xt,e.queue,!0,!1),Fn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Xt,s=Fn();if(se){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),Ce===null)throw Error(j(349));(ne&127)!==0||eM(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,hx(iM.bind(null,i,a,e),[e]),i.flags|=2048,Zo(9,{destroy:void 0},nM.bind(null,i,a,n,t),null),n},useId:function(){var e=Fn(),t=Ce.identifierPrefix;if(se){var n=is,i=ns;n=(i&~(1<<32-ci(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=fd++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=O2++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:O0,useFormState:lx,useActionState:lx,useOptimistic:function(e){var t=Fn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=P0.bind(null,Xt,!0,n),n.dispatch=t,[e,t]},useMemoCache:L0,useCacheRefresh:function(){return Fn().memoizedState=V2.bind(null,Xt)},useEffectEvent:function(e){var t=Fn(),n={impl:e};return t.memoizedState=n,function(){if((he&2)!==0)throw Error(j(440));return n.impl.apply(void 0,arguments)}}},B0={readContext:Mn,use:Pd,useCallback:vM,useContext:Mn,useEffect:U0,useImperativeHandle:gM,useInsertionEffect:dM,useLayoutEffect:pM,useMemo:_M,useReducer:Wf,useRef:hM,useState:function(){return Wf(Fs)},useDebugValue:N0,useDeferredValue:function(e,t){var n=Ye();return yM(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Wf(Fs)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:tu(e),t]},useSyncExternalStore:tM,useId:bM,useHostTransitionStatus:O0,useFormState:cx,useActionState:cx,useOptimistic:function(e,t){var n=Ye();return rM(n,Ee,e,t)},useMemoCache:L0,useCacheRefresh:EM};B0.useEffectEvent=fM;var RM={readContext:Mn,use:Pd,useCallback:vM,useContext:Mn,useEffect:U0,useImperativeHandle:gM,useInsertionEffect:dM,useLayoutEffect:pM,useMemo:_M,useReducer:Wm,useRef:hM,useState:function(){return Wm(Fs)},useDebugValue:N0,useDeferredValue:function(e,t){var n=Ye();return Ee===null?I0(n,e,t):yM(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Wm(Fs)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:tu(e),t]},useSyncExternalStore:tM,useId:bM,useHostTransitionStatus:O0,useFormState:ux,useActionState:ux,useOptimistic:function(e,t){var n=Ye();return Ee!==null?rM(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:L0,useCacheRefresh:EM};RM.useEffectEvent=fM;function Xm(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Pe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Bg={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=ui(),s=wa(i);s.payload=t,n!=null&&(s.callback=n),t=Ca(e,s,i),t!==null&&(Jn(t,e,i),Ec(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=ui(),s=wa(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Ca(e,s,i),t!==null&&(Jn(t,e,i),Ec(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ui(),i=wa(n);i.tag=2,t!=null&&(i.callback=t),t=Ca(e,i,n),t!==null&&(Jn(t,e,n),Ec(t,e,n))}};function fx(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Pc(n,i)||!Pc(s,a):!0}function dx(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Bg.enqueueReplaceState(t,t.state,null)}function _r(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Pe({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function LM(e){sd(e)}function DM(e){console.error(e)}function UM(e){sd(e)}function dd(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function px(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function zg(e,t,n){return n=wa(n),n.tag=3,n.payload={element:null},n.callback=function(){dd(e,t)},n}function NM(e){return e=wa(e),e.tag=3,e}function IM(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){px(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){px(t,n,i),typeof s!="function"&&(Ra===null?Ra=new Set([this]):Ra.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function k2(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&nl(t,n,s,!0),n=fi.current,n!==null){switch(n.tag){case 31:case 13:return Ai===null?_d():n.alternate===null&&ke===0&&(ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===ld?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),ng(e,i,s)),!1;case 22:return n.flags|=65536,i===ld?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),ng(e,i,s)),!1}throw Error(j(435,n.tag))}return ng(e,i,s),_d(),!1}if(se)return t=fi.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Tg&&(e=Error(j(422),{cause:i}),zc(Ei(e,n)))):(i!==Tg&&(t=Error(j(423),{cause:i}),zc(Ei(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ei(i,n),s=zg(e.stateNode,i,s),km(e,s),ke!==4&&(ke=2)),!1;var a=Error(j(520),{cause:i});if(a=Ei(a,n),Lc===null?Lc=[a]:Lc.push(a),ke!==4&&(ke=2),t===null)return!0;i=Ei(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=zg(n.stateNode,i,e),km(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ra===null||!Ra.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=NM(s),IM(s,e,n,i),km(n,s),!1}n=n.return}while(n!==null);return!1}var z0=Error(j(461)),tn=!1;function yn(e,t,n,i){t.child=e===null?ZS(t,null,n,i):gr(t,e.child,n,i)}function mx(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return mr(t),i=A0(e,t,n,r,a,s),o=w0(),e!==null&&!tn?(C0(e,t,s),Hs(e,t,s)):(se&&o&&_0(t),t.flags|=1,yn(e,t,i,s),t.child)}function gx(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!v0(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,OM(e,t,a,i,s)):(e=Gf(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!F0(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Pc,n(r,i)&&e.ref===t.ref)return Hs(e,t,s)}return t.flags|=1,e=Is(a,i),e.ref=t.ref,e.return=t,t.child=e}function OM(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Pc(a,i)&&e.ref===t.ref)if(tn=!1,t.pendingProps=i=a,F0(e,s))(e.flags&131072)!==0&&(tn=!0);else return t.lanes=e.lanes,Hs(e,t,s)}return Fg(e,t,n,i,s)}function PM(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return vx(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&kf(t,a!==null?a.cachePool:null),a!==null?ax(t,a):Ug(),QS(t);else return i=t.lanes=536870912,vx(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(kf(t,a.cachePool),ax(t,a),_a(t),t.memoizedState=null):(e!==null&&kf(t,null),Ug(),_a(t));return yn(e,t,s,n),t.child}function _c(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function vx(e,t,n,i,s){var a=S0();return a=a===null?null:{parent:$e._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&kf(t,null),Ug(),QS(t),e!==null&&nl(e,t,i,!0),t.childLanes=s,null}function qf(e,t){return t=pd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function _x(e,t,n){return gr(t,e.child,null,n),e=qf(t,t.pendingProps),e.flags|=2,si(t),t.memoizedState=null,e}function W2(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(se){if(i.mode==="hidden")return e=qf(t,i),t.lanes=536870912,_c(null,e);if(Ng(t),(e=Oe)?(e=Cb(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ia!==null?{id:ns,overflow:is}:null,retryLane:536870912,hydrationErrors:null},n=VS(e),n.return=t,t.child=n,Sn=t,Oe=null)):e=null,e===null)throw Oa(t);return t.lanes=536870912,null}return qf(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(Ng(t),s)if(t.flags&256)t.flags&=-257,t=_x(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(j(558));else if(tn||nl(e,t,n,!1),s=(n&e.childLanes)!==0,tn||s){if(i=Ce,i!==null&&(r=dS(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Mr(e,r),Jn(i,e,r),z0;_d(),t=_x(e,t,n)}else e=a.treeContext,Oe=wi(r.nextSibling),Sn=t,se=!0,Aa=null,Ti=!1,e!==null&&kS(t,e),t=qf(t,i),t.flags|=4096;return t}return e=Is(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Yf(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(j(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Fg(e,t,n,i,s){return mr(t),n=A0(e,t,n,i,void 0,s),i=w0(),e!==null&&!tn?(C0(e,t,s),Hs(e,t,s)):(se&&i&&_0(t),t.flags|=1,yn(e,t,n,s),t.child)}function yx(e,t,n,i,s,a){return mr(t),t.updateQueue=null,n=$S(t,i,n,s),jS(e),i=w0(),e!==null&&!tn?(C0(e,t,a),Hs(e,t,a)):(se&&i&&_0(t),t.flags|=1,yn(e,t,n,a),t.child)}function xx(e,t,n,i,s){if(mr(t),t.stateNode===null){var a=Uo,r=n.contextType;typeof r=="object"&&r!==null&&(a=Mn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Bg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},b0(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?Mn(r):Uo,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Xm(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Bg.enqueueReplaceState(a,a.state,null),Ac(t,i,a,s),Tc(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=_r(n,o);a.props=l;var c=a.context,h=n.contextType;r=Uo,typeof h=="object"&&h!==null&&(r=Mn(h));var p=n.getDerivedStateFromProps;h=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&dx(t,a,i,r),ma=!1;var u=t.memoizedState;a.state=u,Ac(t,i,a,s),Tc(),c=t.memoizedState,o||u!==c||ma?(typeof p=="function"&&(Xm(t,n,p,i),c=t.memoizedState),(l=ma||fx(t,n,l,i,u,c,r))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,Lg(e,t),r=t.memoizedProps,h=_r(n,r),a.props=h,p=t.pendingProps,u=a.context,c=n.contextType,l=Uo,typeof c=="object"&&c!==null&&(l=Mn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&dx(t,a,i,l),ma=!1,u=t.memoizedState,a.state=u,Ac(t,i,a,s),Tc();var d=t.memoizedState;r!==p||u!==d||ma||e!==null&&e.dependencies!==null&&od(e.dependencies)?(typeof o=="function"&&(Xm(t,n,o,i),d=t.memoizedState),(h=ma||fx(t,n,h,i,u,d,l)||e!==null&&e.dependencies!==null&&od(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=h):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Yf(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=gr(t,e.child,null,s),t.child=gr(t,null,n,s)):yn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Hs(e,t,s),e}function Sx(e,t,n,i){return pr(),t.flags|=256,yn(e,t,n,i),t.child}var qm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ym(e){return{baseLanes:e,cachePool:XS()}}function Zm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ri),e}function BM(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(qe.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(se){if(s?va(t):_a(t),(e=Oe)?(e=Cb(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ia!==null?{id:ns,overflow:is}:null,retryLane:536870912,hydrationErrors:null},n=VS(e),n.return=t,t.child=n,Sn=t,Oe=null)):e=null,e===null)throw Oa(t);return $g(e)?t.lanes=32:t.lanes=536870912,null}var o=i.children;return i=i.fallback,s?(_a(t),s=t.mode,o=pd({mode:"hidden",children:o},s),i=ur(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,i=t.child,i.memoizedState=Ym(n),i.childLanes=Zm(e,r,n),t.memoizedState=qm,_c(null,i)):(va(t),Hg(t,o))}var l=e.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(va(t),t.flags&=-257,t=Jm(e,t,n)):t.memoizedState!==null?(_a(t),t.child=e.child,t.flags|=128,t=null):(_a(t),o=i.fallback,s=t.mode,i=pd({mode:"visible",children:i.children},s),o=ur(o,s,n,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,gr(t,e.child,null,n),i=t.child,i.memoizedState=Ym(n),i.childLanes=Zm(e,r,n),t.memoizedState=qm,t=_c(null,i));else if(va(t),$g(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(j(419)),i.stack="",i.digest=r,zc({value:i,source:null,stack:null}),t=Jm(e,t,n)}else if(tn||nl(e,t,n,!1),r=(n&e.childLanes)!==0,tn||r){if(r=Ce,r!==null&&(i=dS(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,Mr(e,i),Jn(r,e,i),z0;jg(o)||_d(),t=Jm(e,t,n)}else jg(o)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Oe=wi(o.nextSibling),Sn=t,se=!0,Aa=null,Ti=!1,e!==null&&kS(t,e),t=Hg(t,i.children),t.flags|=4096);return t}return s?(_a(t),o=i.fallback,s=t.mode,l=e.child,c=l.sibling,i=Is(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=Is(c,o):(o=ur(o,s,n,null),o.flags|=2),o.return=t,i.return=t,i.sibling=o,t.child=i,_c(null,i),i=t.child,o=e.child.memoizedState,o===null?o=Ym(n):(s=o.cachePool,s!==null?(l=$e._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=XS(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=Zm(e,r,n),t.memoizedState=qm,_c(e.child,i)):(va(t),n=e.child,e=n.sibling,n=Is(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Hg(e,t){return t=pd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function pd(e,t){return e=ai(22,e,null,t),e.lanes=0,e}function Jm(e,t,n){return gr(t,e.child,null,n),e=Hg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Mx(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),wg(e.return,t,n)}function Km(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function zM(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=qe.current,o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,De(qe,r),yn(e,t,i,n),i=se?Bc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mx(e,n,t);else if(e.tag===19)Mx(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&ud(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Km(t,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&ud(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Km(t,!0,n,null,a,i);break;case"together":Km(t,!1,null,null,void 0,i);break;default:t.memoizedState=null}return t.child}function Hs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ba|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(nl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=Is(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Is(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function F0(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&od(e)))}function X2(e,t,n){switch(t.tag){case 3:td(t,t.stateNode.containerInfo),ga(t,$e,e.memoizedState.cache),pr();break;case 27:case 5:pg(t);break;case 4:td(t,t.stateNode.containerInfo);break;case 10:ga(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ng(t),null;break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(va(t),t.flags|=128,null):(n&t.child.childLanes)!==0?BM(e,t,n):(va(t),e=Hs(e,t,n),e!==null?e.sibling:null);va(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(nl(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return zM(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),De(qe,qe.current),i)break;return null;case 22:return t.lanes=0,PM(e,t,n,t.pendingProps);case 24:ga(t,$e,e.memoizedState.cache)}return Hs(e,t,n)}function FM(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)tn=!0;else{if(!F0(e,n)&&(t.flags&128)===0)return tn=!1,X2(e,t,n);tn=(e.flags&131072)!==0}else tn=!1,se&&(t.flags&1048576)!==0&&GS(t,Bc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=or(t.elementType),t.type=e,typeof e=="function")v0(e)?(i=_r(e,i),t.tag=1,t=xx(null,t,e,i,n)):(t.tag=0,t=Fg(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===i0){t.tag=11,t=mx(null,t,e,i,n);break t}else if(s===s0){t.tag=14,t=gx(null,t,e,i,n);break t}}throw t=fg(e)||e,Error(j(306,t,""))}}return t;case 0:return Fg(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=_r(i,t.pendingProps),xx(e,t,i,s,n);case 3:t:{if(td(t,t.stateNode.containerInfo),e===null)throw Error(j(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,Lg(e,t),Ac(t,i,null,n);var r=t.memoizedState;if(i=r.cache,ga(t,$e,i),i!==a.cache&&Cg(t,[$e],n,!0),Tc(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Sx(e,t,i,n);break t}else if(i!==s){s=Ei(Error(j(424)),t),zc(s),t=Sx(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Oe=wi(e.firstChild),Sn=t,se=!0,Aa=null,Ti=!0,n=ZS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(pr(),i===s){t=Hs(e,t,n);break t}yn(e,t,i,n)}t=t.child}return t;case 26:return Yf(e,t),e===null?(n=Wx(t.type,null,t.pendingProps,null))?t.memoizedState=n:se||(n=t.type,e=t.pendingProps,i=Md(Ta.current).createElement(n),i[xn]=t,i[Kn]=e,bn(i,n,e),hn(i),t.stateNode=i):t.memoizedState=Wx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return pg(t),e===null&&se&&(i=t.stateNode=Rb(t.type,t.pendingProps,Ta.current),Sn=t,Ti=!0,s=Oe,Fa(t.type)?(t0=s,Oe=wi(i.firstChild)):Oe=s),yn(e,t,t.pendingProps.children,n),Yf(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&se&&((s=i=Oe)&&(i=y3(i,t.type,t.pendingProps,Ti),i!==null?(t.stateNode=i,Sn=t,Oe=wi(i.firstChild),Ti=!1,s=!0):s=!1),s||Oa(t)),pg(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Kg(s,a)?i=null:r!==null&&Kg(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=A0(e,t,P2,null,null,n),Wc._currentValue=s),Yf(e,t),yn(e,t,i,n),t.child;case 6:return e===null&&se&&((e=n=Oe)&&(n=x3(n,t.pendingProps,Ti),n!==null?(t.stateNode=n,Sn=t,Oe=null,e=!0):e=!1),e||Oa(t)),null;case 13:return BM(e,t,n);case 4:return td(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=gr(t,null,i,n):yn(e,t,i,n),t.child;case 11:return mx(e,t,t.type,t.pendingProps,n);case 7:return yn(e,t,t.pendingProps,n),t.child;case 8:return yn(e,t,t.pendingProps.children,n),t.child;case 12:return yn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,ga(t,t.type,i.value),yn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,mr(t),s=Mn(s),i=i(s),t.flags|=1,yn(e,t,i,n),t.child;case 14:return gx(e,t,t.type,t.pendingProps,n);case 15:return OM(e,t,t.type,t.pendingProps,n);case 19:return zM(e,t,n);case 31:return W2(e,t,n);case 22:return PM(e,t,n,t.pendingProps);case 24:return mr(t),i=Mn($e),e===null?(s=S0(),s===null&&(s=Ce,a=x0(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},b0(t),ga(t,$e,s)):((e.lanes&n)!==0&&(Lg(e,t),Ac(t,null,null,n),Tc()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),ga(t,$e,i)):(i=a.cache,ga(t,$e,i),i!==s.cache&&Cg(t,[$e],n,!0))),yn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(j(156,t.tag))}function Ts(e){e.flags|=4}function Qm(e,t,n,i,s){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(cb())e.flags|=8192;else throw fr=ld,M0}else e.flags&=-16777217}function bx(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Ub(t))if(cb())e.flags|=8192;else throw fr=ld,M0}function Df(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?uS():536870912,e.lanes|=t,Jo|=t)}function hc(e,t){if(!se)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Ie(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function q2(e,t,n){var i=t.pendingProps;switch(y0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ie(t),null;case 1:return Ie(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Os($e),ko(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(xo(t)?Ts(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Gm())),Ie(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ts(t),a!==null?(Ie(t),bx(t,a)):(Ie(t),Qm(t,s,null,i,n))):a?a!==e.memoizedState?(Ts(t),Ie(t),bx(t,a)):(Ie(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ts(t),Ie(t),Qm(t,s,e,i,n)),null;case 27:if(ed(t),n=Ta.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Ie(t),null}e=as.current,xo(t)?jy(t,e):(e=Rb(s,i,n),t.stateNode=e,Ts(t))}return Ie(t),null;case 5:if(ed(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Ie(t),null}if(a=as.current,xo(t))jy(t,a);else{var r=Md(Ta.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[xn]=t,a[Kn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(bn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ts(t)}}return Ie(t),Qm(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(j(166));if(e=Ta.current,xo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=Sn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[xn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Tb(e.nodeValue,n)),e||Oa(t,!0)}else e=Md(e).createTextNode(i),e[xn]=t,t.stateNode=e}return Ie(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=xo(t),n!==null){if(e===null){if(!i)throw Error(j(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(557));e[xn]=t}else pr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ie(t),e=!1}else n=Gm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(si(t),t):(si(t),null);if((t.flags&128)!==0)throw Error(j(558))}return Ie(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=xo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(j(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(j(317));s[xn]=t}else pr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ie(t),s=!1}else s=Gm(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(si(t),t):(si(t),null)}return si(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Df(t,t.updateQueue),Ie(t),null);case 4:return ko(),e===null&&q0(t.stateNode.containerInfo),Ie(t),null;case 10:return Os(t.type),Ie(t),null;case 19:if(fn(qe),i=t.memoizedState,i===null)return Ie(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)hc(i,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=ud(e),a!==null){for(t.flags|=128,hc(i,!1),e=a.updateQueue,t.updateQueue=e,Df(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)HS(n,e),n=n.sibling;return De(qe,qe.current&1|2),se&&Rs(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&oi()>gd&&(t.flags|=128,s=!0,hc(i,!1),t.lanes=4194304)}else{if(!s)if(e=ud(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Df(t,e),hc(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!se)return Ie(t),null}else 2*oi()-i.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,s=!0,hc(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=oi(),e.sibling=null,n=qe.current,De(qe,s?n&1|2:n&1),se&&Rs(t,i.treeForkCount),e):(Ie(t),null);case 22:case 23:return si(t),E0(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ie(t),t.subtreeFlags&6&&(t.flags|=8192)):Ie(t),n=t.updateQueue,n!==null&&Df(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&fn(hr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Os($e),Ie(t),null;case 25:return null;case 30:return null}throw Error(j(156,t.tag))}function Y2(e,t){switch(y0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Os($e),ko(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ed(t),null;case 31:if(t.memoizedState!==null){if(si(t),t.alternate===null)throw Error(j(340));pr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(si(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));pr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return fn(qe),null;case 4:return ko(),null;case 10:return Os(t.type),null;case 22:case 23:return si(t),E0(),e!==null&&fn(hr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Os($e),null;case 25:return null;default:return null}}function HM(e,t){switch(y0(t),t.tag){case 3:Os($e),ko();break;case 26:case 27:case 5:ed(t);break;case 4:ko();break;case 31:t.memoizedState!==null&&si(t);break;case 13:si(t);break;case 19:fn(qe);break;case 10:Os(t.type);break;case 22:case 23:si(t),E0(),e!==null&&fn(hr);break;case 24:Os($e)}}function eu(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){_e(t,t.return,o)}}function Pa(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(h){_e(s,l,h)}}}i=i.next}while(i!==a)}}catch(h){_e(t,t.return,h)}}function VM(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{KS(t,n)}catch(i){_e(e,e.return,i)}}}function GM(e,t,n){n.props=_r(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){_e(e,t,i)}}function Cc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){_e(e,t,s)}}function ss(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){_e(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){_e(e,t,s)}else n.current=null}function kM(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){_e(e,e.return,s)}}function jm(e,t,n){try{var i=e.stateNode;d3(i,e.type,n,t),i[Kn]=t}catch(s){_e(e,e.return,s)}}function WM(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Fa(e.type)||e.tag===4}function $m(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||WM(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Fa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vg(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Us));else if(i!==4&&(i===27&&Fa(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Vg(e,t,n),e=e.sibling;e!==null;)Vg(e,t,n),e=e.sibling}function md(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Fa(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(md(e,t,n),e=e.sibling;e!==null;)md(e,t,n),e=e.sibling}function XM(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);bn(t,i,n),t[xn]=e,t[Kn]=n}catch(a){_e(e,e.return,a)}}var Ls=!1,je=!1,tg=!1,Ex=typeof WeakSet=="function"?WeakSet:Set,un=null;function Z2(e,t){if(e=e.containerInfo,Zg=Ad,e=US(e),p0(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,h=0,p=e,u=null;e:for(;;){for(var d;p!==n||s!==0&&p.nodeType!==3||(o=r+s),p!==a||i!==0&&p.nodeType!==3||(l=r+i),p.nodeType===3&&(r+=p.nodeValue.length),(d=p.firstChild)!==null;)u=p,p=d;for(;;){if(p===e)break e;if(u===n&&++c===s&&(o=r),u===a&&++h===i&&(l=r),(d=p.nextSibling)!==null)break;p=u,u=p.parentNode}p=d}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Jg={focusedElem:e,selectionRange:n},Ad=!1,un=t;un!==null;)if(t=un,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,un=e;else for(;un!==null;){switch(t=un,a=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)s=e[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var v=_r(n.type,s);e=i.getSnapshotBeforeUpdate(v,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(M){_e(n,n.return,M)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Qg(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Qg(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(j(163))}if(e=t.sibling,e!==null){e.return=t.return,un=e;break}un=t.return}}function qM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ws(e,n),i&4&&eu(5,n);break;case 1:if(ws(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){_e(n,n.return,r)}else{var s=_r(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){_e(n,n.return,r)}}i&64&&VM(n),i&512&&Cc(n,n.return);break;case 3:if(ws(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{KS(e,t)}catch(r){_e(n,n.return,r)}}break;case 27:t===null&&i&4&&XM(n);case 26:case 5:ws(e,n),t===null&&i&4&&kM(n),i&512&&Cc(n,n.return);break;case 12:ws(e,n);break;case 31:ws(e,n),i&4&&JM(e,n);break;case 13:ws(e,n),i&4&&KM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=i3.bind(null,n),S3(e,n))));break;case 22:if(i=n.memoizedState!==null||Ls,!i){t=t!==null&&t.memoizedState!==null||je,s=Ls;var a=je;Ls=i,(je=t)&&!a?Cs(e,n,(n.subtreeFlags&8772)!==0):ws(e,n),Ls=s,je=a}break;case 30:break;default:ws(e,n)}}function YM(e){var t=e.alternate;t!==null&&(e.alternate=null,YM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&l0(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ve=null,Yn=!1;function As(e,t,n){for(n=n.child;n!==null;)ZM(e,t,n),n=n.sibling}function ZM(e,t,n){if(li&&typeof li.onCommitFiberUnmount=="function")try{li.onCommitFiberUnmount(Zc,n)}catch{}switch(n.tag){case 26:je||ss(n,t),As(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:je||ss(n,t);var i=Ve,s=Yn;Fa(n.type)&&(Ve=n.stateNode,Yn=!1),As(e,t,n),Uc(n.stateNode),Ve=i,Yn=s;break;case 5:je||ss(n,t);case 6:if(i=Ve,s=Yn,Ve=null,As(e,t,n),Ve=i,Yn=s,Ve!==null)if(Yn)try{(Ve.nodeType===9?Ve.body:Ve.nodeName==="HTML"?Ve.ownerDocument.body:Ve).removeChild(n.stateNode)}catch(a){_e(n,t,a)}else try{Ve.removeChild(n.stateNode)}catch(a){_e(n,t,a)}break;case 18:Ve!==null&&(Yn?(e=Ve,Fx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),$o(e)):Fx(Ve,n.stateNode));break;case 4:i=Ve,s=Yn,Ve=n.stateNode.containerInfo,Yn=!0,As(e,t,n),Ve=i,Yn=s;break;case 0:case 11:case 14:case 15:Pa(2,n,t),je||Pa(4,n,t),As(e,t,n);break;case 1:je||(ss(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&GM(n,t,i)),As(e,t,n);break;case 21:As(e,t,n);break;case 22:je=(i=je)||n.memoizedState!==null,As(e,t,n),je=i;break;default:As(e,t,n)}}function JM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{$o(e)}catch(n){_e(t,t.return,n)}}}function KM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{$o(e)}catch(n){_e(t,t.return,n)}}function J2(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ex),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ex),t;default:throw Error(j(435,e.tag))}}function Uf(e,t){var n=J2(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=s3.bind(null,e,i);i.then(s,s)}})}function Xn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Fa(o.type)){Ve=o.stateNode,Yn=!1;break t}break;case 5:Ve=o.stateNode,Yn=!1;break t;case 3:case 4:Ve=o.stateNode.containerInfo,Yn=!0;break t}o=o.return}if(Ve===null)throw Error(j(160));ZM(a,r,s),Ve=null,Yn=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)QM(t,e),t=t.sibling}var Gi=null;function QM(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Xn(t,e),qn(e),i&4&&(Pa(3,e,e.return),eu(3,e),Pa(5,e,e.return));break;case 1:Xn(t,e),qn(e),i&512&&(je||n===null||ss(n,n.return)),i&64&&Ls&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=Gi;if(Xn(t,e),qn(e),i&512&&(je||n===null||ss(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[Qc]||a[xn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),bn(a,i,n),a[xn]=e,hn(a),i=a;break t;case"link":var r=qx("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),bn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=qx("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),bn(a,i,n),s.head.appendChild(a);break;default:throw Error(j(468,i))}a[xn]=e,hn(a),i=a}e.stateNode=i}else Yx(s,e.type,e.stateNode);else e.stateNode=Xx(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Yx(s,e.type,e.stateNode):Xx(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&jm(e,e.memoizedProps,n.memoizedProps)}break;case 27:Xn(t,e),qn(e),i&512&&(je||n===null||ss(n,n.return)),n!==null&&i&4&&jm(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Xn(t,e),qn(e),i&512&&(je||n===null||ss(n,n.return)),e.flags&32){s=e.stateNode;try{Xo(s,"")}catch(v){_e(e,e.return,v)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,jm(e,s,n!==null?n.memoizedProps:s)),i&1024&&(tg=!0);break;case 6:if(Xn(t,e),qn(e),i&4){if(e.stateNode===null)throw Error(j(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(v){_e(e,e.return,v)}}break;case 3:if(Kf=null,s=Gi,Gi=bd(t.containerInfo),Xn(t,e),Gi=s,qn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{$o(t.containerInfo)}catch(v){_e(e,e.return,v)}tg&&(tg=!1,jM(e));break;case 4:i=Gi,Gi=bd(e.stateNode.containerInfo),Xn(t,e),qn(e),Gi=i;break;case 12:Xn(t,e),qn(e);break;case 31:Xn(t,e),qn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Uf(e,i)));break;case 13:Xn(t,e),qn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Fd=oi()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Uf(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Ls,h=je;if(Ls=c||s,je=h||l,Xn(t,e),je=h,Ls=c,qn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||Ls||je||lr(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var p=l.memoizedProps.style,u=p!=null&&p.hasOwnProperty("display")?p.display:null;o.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(v){_e(l,l.return,v)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(v){_e(l,l.return,v)}}}else if(t.tag===18){if(n===null){l=t;try{var d=l.stateNode;s?Hx(d,!0):Hx(l.stateNode,!1)}catch(v){_e(l,l.return,v)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Uf(e,n))));break;case 19:Xn(t,e),qn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Uf(e,i)));break;case 30:break;case 21:break;default:Xn(t,e),qn(e)}}function qn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(WM(i)){n=i;break}i=i.return}if(n==null)throw Error(j(160));switch(n.tag){case 27:var s=n.stateNode,a=$m(e);md(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Xo(r,""),n.flags&=-33);var o=$m(e);md(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=$m(e);Vg(e,c,l);break;default:throw Error(j(161))}}catch(h){_e(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function jM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;jM(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function ws(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)qM(e,t.alternate,t),t=t.sibling}function lr(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Pa(4,t,t.return),lr(t);break;case 1:ss(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&GM(t,t.return,n),lr(t);break;case 27:Uc(t.stateNode);case 26:case 5:ss(t,t.return),lr(t);break;case 22:t.memoizedState===null&&lr(t);break;case 30:lr(t);break;default:lr(t)}e=e.sibling}}function Cs(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:Cs(s,a,n),eu(4,a);break;case 1:if(Cs(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){_e(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)JS(l[s],o)}catch(c){_e(i,i.return,c)}}n&&r&64&&VM(a),Cc(a,a.return);break;case 27:XM(a);case 26:case 5:Cs(s,a,n),n&&i===null&&r&4&&kM(a),Cc(a,a.return);break;case 12:Cs(s,a,n);break;case 31:Cs(s,a,n),n&&r&4&&JM(s,a);break;case 13:Cs(s,a,n),n&&r&4&&KM(s,a);break;case 22:a.memoizedState===null&&Cs(s,a,n),Cc(a,a.return);break;case 30:break;default:Cs(s,a,n)}t=t.sibling}}function H0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&$c(n))}function V0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&$c(e))}function Vi(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)$M(e,t,n,i),t=t.sibling}function $M(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:Vi(e,t,n,i),s&2048&&eu(9,t);break;case 1:Vi(e,t,n,i);break;case 3:Vi(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&$c(e)));break;case 12:if(s&2048){Vi(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){_e(t,t.return,l)}}else Vi(e,t,n,i);break;case 31:Vi(e,t,n,i);break;case 13:Vi(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?Vi(e,t,n,i):Rc(e,t):a._visibility&2?Vi(e,t,n,i):(a._visibility|=2,Mo(e,t,n,i,(t.subtreeFlags&10256)!==0||!1)),s&2048&&H0(r,t);break;case 24:Vi(e,t,n,i),s&2048&&V0(t.alternate,t);break;default:Vi(e,t,n,i)}}function Mo(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Mo(a,r,o,l,s),eu(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?Mo(a,r,o,l,s):Rc(a,r):(h._visibility|=2,Mo(a,r,o,l,s)),s&&c&2048&&H0(r.alternate,r);break;case 24:Mo(a,r,o,l,s),s&&c&2048&&V0(r.alternate,r);break;default:Mo(a,r,o,l,s)}t=t.sibling}}function Rc(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Rc(n,i),s&2048&&H0(i.alternate,i);break;case 24:Rc(n,i),s&2048&&V0(i.alternate,i);break;default:Rc(n,i)}t=t.sibling}}var yc=8192;function So(e,t,n){if(e.subtreeFlags&yc)for(e=e.child;e!==null;)tb(e,t,n),e=e.sibling}function tb(e,t,n){switch(e.tag){case 26:So(e,t,n),e.flags&yc&&e.memoizedState!==null&&N3(n,Gi,e.memoizedState,e.memoizedProps);break;case 5:So(e,t,n);break;case 3:case 4:var i=Gi;Gi=bd(e.stateNode.containerInfo),So(e,t,n),Gi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=yc,yc=16777216,So(e,t,n),yc=i):So(e,t,n));break;default:So(e,t,n)}}function eb(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function fc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,ib(i,e)}eb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)nb(e),e=e.sibling}function nb(e){switch(e.tag){case 0:case 11:case 15:fc(e),e.flags&2048&&Pa(9,e,e.return);break;case 3:fc(e);break;case 12:fc(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zf(e)):fc(e);break;default:fc(e)}}function Zf(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,ib(i,e)}eb(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Pa(8,t,t.return),Zf(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zf(t));break;default:Zf(t)}e=e.sibling}}function ib(e,t){for(;un!==null;){var n=un;switch(n.tag){case 0:case 11:case 15:Pa(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:$c(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,un=i;else t:for(n=e;un!==null;){i=un;var s=i.sibling,a=i.return;if(YM(i),i===n){un=null;break t}if(s!==null){s.return=a,un=s;break t}un=a}}}var K2={getCacheForType:function(e){var t=Mn($e),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Mn($e).controller.signal}},Q2=typeof WeakMap=="function"?WeakMap:Map,he=0,Ce=null,$t=null,ne=0,ve=0,ii=null,Ma=!1,sl=!1,G0=!1,Vs=0,ke=0,Ba=0,dr=0,k0=0,ri=0,Jo=0,Lc=null,Zn=null,Gg=!1,Fd=0,sb=0,gd=1/0,vd=null,Ra=null,an=0,La=null,Ko=null,Ps=0,kg=0,Wg=null,ab=null,Dc=0,Xg=null;function ui(){return(he&2)!==0&&ne!==0?ne&-ne:zt.T!==null?X0():pS()}function rb(){if(ri===0)if((ne&536870912)===0||se){var e=Mf;Mf<<=1,(Mf&3932160)===0&&(Mf=262144),ri=e}else ri=536870912;return e=fi.current,e!==null&&(e.flags|=32),ri}function Jn(e,t,n){(e===Ce&&(ve===2||ve===9)||e.cancelPendingCommit!==null)&&(Qo(e,0),ba(e,ne,ri,!1)),Kc(e,n),((he&2)===0||e!==Ce)&&(e===Ce&&((he&2)===0&&(dr|=n),ke===4&&ba(e,ne,ri,!1)),os(e))}function ob(e,t,n){if((he&6)!==0)throw Error(j(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Jc(e,t),s=i?t3(e,t):eg(e,t,!0),a=i;do{if(s===0){sl&&!i&&ba(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!j2(n)){s=eg(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Lc;var l=o.current.memoizedState.isDehydrated;if(l&&(Qo(o,r).flags|=256),r=eg(o,r,!1),r!==2){if(G0&&!l){o.errorRecoveryDisabledLanes|=a,dr|=a,s=4;break t}a=Zn,Zn=s,a!==null&&(Zn===null?Zn=a:Zn.push.apply(Zn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Qo(e,0),ba(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(j(345));case 4:if((t&4194048)!==t)break;case 6:ba(i,t,ri,!Ma);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(j(329))}if((t&62914560)===t&&(s=Fd+300-oi(),10<s)){if(ba(i,t,ri,!Ma),Cd(i,0,!0)!==0)break t;Ps=t,i.timeoutHandle=wb(Tx.bind(null,i,n,Zn,vd,Gg,t,ri,dr,Jo,Ma,a,"Throttled",-0,0),s);break t}Tx(i,n,Zn,vd,Gg,t,ri,dr,Jo,Ma,a,null,-0,0)}}break}while(!0);os(e)}function Tx(e,t,n,i,s,a,r,o,l,c,h,p,u,d){if(e.timeoutHandle=-1,p=t.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Us},tb(t,a,p);var v=(a&62914560)===a?Fd-oi():(a&4194048)===a?sb-oi():0;if(v=I3(p,v),v!==null){Ps=a,e.cancelPendingCommit=v(wx.bind(null,e,t,a,n,i,s,r,o,l,h,p,null,u,d)),ba(e,a,r,!c);return}}wx(e,t,a,n,i,s,r,o,l)}function j2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!hi(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ba(e,t,n,i){t&=~k0,t&=~dr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ci(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&hS(e,n,t)}function Hd(){return(he&6)===0?(nu(0,!1),!1):!0}function W0(){if($t!==null){if(ve===0)var e=$t.return;else e=$t,Ns=br=null,R0(e),Ho=null,Fc=0,e=$t;for(;e!==null;)HM(e.alternate,e),e=e.return;$t=null}}function Qo(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,g3(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ps=0,W0(),Ce=e,$t=n=Is(e.current,null),ne=t,ve=0,ii=null,Ma=!1,sl=Jc(e,t),G0=!1,Jo=ri=k0=dr=Ba=ke=0,Zn=Lc=null,Gg=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-ci(i),a=1<<s;t|=e[s],i&=~a}return Vs=t,Ud(),n}function lb(e,t){Xt=null,zt.H=Vc,t===il||t===Id?(t=ix(),ve=3):t===M0?(t=ix(),ve=4):ve=t===z0?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ii=t,$t===null&&(ke=1,dd(e,Ei(t,e.current)))}function cb(){var e=fi.current;return e===null?!0:(ne&4194048)===ne?Ai===null:(ne&62914560)===ne||(ne&536870912)!==0?e===Ai:!1}function ub(){var e=zt.H;return zt.H=Vc,e===null?Vc:e}function hb(){var e=zt.A;return zt.A=K2,e}function _d(){ke=4,Ma||(ne&4194048)!==ne&&fi.current!==null||(sl=!0),(Ba&134217727)===0&&(dr&134217727)===0||Ce===null||ba(Ce,ne,ri,!1)}function eg(e,t,n){var i=he;he|=2;var s=ub(),a=hb();(Ce!==e||ne!==t)&&(vd=null,Qo(e,t)),t=!1;var r=ke;t:do try{if(ve!==0&&$t!==null){var o=$t,l=ii;switch(ve){case 8:W0(),r=6;break t;case 3:case 2:case 9:case 6:fi.current===null&&(t=!0);var c=ve;if(ve=0,ii=null,Oo(e,o,l,c),n&&sl){r=0;break t}break;default:c=ve,ve=0,ii=null,Oo(e,o,l,c)}}$2(),r=ke;break}catch(h){lb(e,h)}while(!0);return t&&e.shellSuspendCounter++,Ns=br=null,he=i,zt.H=s,zt.A=a,$t===null&&(Ce=null,ne=0,Ud()),r}function $2(){for(;$t!==null;)fb($t)}function t3(e,t){var n=he;he|=2;var i=ub(),s=hb();Ce!==e||ne!==t?(vd=null,gd=oi()+500,Qo(e,t)):sl=Jc(e,t);t:do try{if(ve!==0&&$t!==null){t=$t;var a=ii;e:switch(ve){case 1:ve=0,ii=null,Oo(e,t,a,1);break;case 2:case 9:if(nx(a)){ve=0,ii=null,Ax(t);break}t=function(){ve!==2&&ve!==9||Ce!==e||(ve=7),os(e)},a.then(t,t);break t;case 3:ve=7;break t;case 4:ve=5;break t;case 7:nx(a)?(ve=0,ii=null,Ax(t)):(ve=0,ii=null,Oo(e,t,a,7));break;case 5:var r=null;switch($t.tag){case 26:r=$t.memoizedState;case 5:case 27:var o=$t;if(r?Ub(r):o.stateNode.complete){ve=0,ii=null;var l=o.sibling;if(l!==null)$t=l;else{var c=o.return;c!==null?($t=c,Vd(c)):$t=null}break e}}ve=0,ii=null,Oo(e,t,a,5);break;case 6:ve=0,ii=null,Oo(e,t,a,6);break;case 8:W0(),ke=6;break t;default:throw Error(j(462))}}e3();break}catch(h){lb(e,h)}while(!0);return Ns=br=null,zt.H=i,zt.A=s,he=n,$t!==null?0:(Ce=null,ne=0,Ud(),ke)}function e3(){for(;$t!==null&&!ER();)fb($t)}function fb(e){var t=FM(e.alternate,e,Vs);e.memoizedProps=e.pendingProps,t===null?Vd(e):$t=t}function Ax(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yx(n,t,t.pendingProps,t.type,void 0,ne);break;case 11:t=yx(n,t,t.pendingProps,t.type.render,t.ref,ne);break;case 5:R0(t);default:HM(n,t),t=$t=HS(t,Vs),t=FM(n,t,Vs)}e.memoizedProps=e.pendingProps,t===null?Vd(e):$t=t}function Oo(e,t,n,i){Ns=br=null,R0(t),Ho=null,Fc=0;var s=t.return;try{if(k2(e,s,t,n,ne)){ke=1,dd(e,Ei(n,e.current)),$t=null;return}}catch(a){if(s!==null)throw $t=s,a;ke=1,dd(e,Ei(n,e.current)),$t=null;return}t.flags&32768?(se||i===1?e=!0:sl||(ne&536870912)!==0?e=!1:(Ma=e=!0,(i===2||i===9||i===3||i===6)&&(i=fi.current,i!==null&&i.tag===13&&(i.flags|=16384))),db(t,e)):Vd(t)}function Vd(e){var t=e;do{if((t.flags&32768)!==0){db(t,Ma);return}e=t.return;var n=q2(t.alternate,t,Vs);if(n!==null){$t=n;return}if(t=t.sibling,t!==null){$t=t;return}$t=t=e}while(t!==null);ke===0&&(ke=5)}function db(e,t){do{var n=Y2(e.alternate,e);if(n!==null){n.flags&=32767,$t=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){$t=e;return}$t=e=n}while(e!==null);ke=6,$t=null}function wx(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do Gd();while(an!==0);if((he&6)!==0)throw Error(j(327));if(t!==null){if(t===e.current)throw Error(j(177));if(a=t.lanes|t.childLanes,a|=m0,IR(e,n,a,r,o,l),e===Ce&&($t=Ce=null,ne=0),Ko=t,La=e,Ps=n,kg=a,Wg=s,ab=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,a3(nd,function(){return _b(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=zt.T,zt.T=null,s=fe.p,fe.p=2,r=he,he|=4;try{Z2(e,t,n)}finally{he=r,fe.p=s,zt.T=i}}an=1,pb(),mb(),gb()}}function pb(){if(an===1){an=0;var e=La,t=Ko,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=zt.T,zt.T=null;var i=fe.p;fe.p=2;var s=he;he|=4;try{QM(t,e);var a=Jg,r=US(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&DS(o.ownerDocument.documentElement,o)){if(l!==null&&p0(o)){var c=l.start,h=l.end;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),v=o.textContent.length,M=Math.min(l.start,v),g=l.end===void 0?M:Math.min(l.end,v);!d.extend&&M>g&&(r=g,g=M,M=r);var f=Jy(o,M),m=Jy(o,g);if(f&&m&&(d.rangeCount!==1||d.anchorNode!==f.node||d.anchorOffset!==f.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var S=p.createRange();S.setStart(f.node,f.offset),d.removeAllRanges(),M>g?(d.addRange(S),d.extend(m.node,m.offset)):(S.setEnd(m.node,m.offset),d.addRange(S))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var _=p[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}Ad=!!Zg,Jg=Zg=null}finally{he=s,fe.p=i,zt.T=n}}e.current=t,an=2}}function mb(){if(an===2){an=0;var e=La,t=Ko,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=zt.T,zt.T=null;var i=fe.p;fe.p=2;var s=he;he|=4;try{qM(e,t.alternate,t)}finally{he=s,fe.p=i,zt.T=n}}an=3}}function gb(){if(an===4||an===3){an=0,TR();var e=La,t=Ko,n=Ps,i=ab;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?an=5:(an=0,Ko=La=null,vb(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Ra=null),o0(n),t=t.stateNode,li&&typeof li.onCommitFiberRoot=="function")try{li.onCommitFiberRoot(Zc,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=zt.T,s=fe.p,fe.p=2,zt.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{zt.T=t,fe.p=s}}(Ps&3)!==0&&Gd(),os(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===Xg?Dc++:(Dc=0,Xg=e):Dc=0,nu(0,!1)}}function vb(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,$c(t)))}function Gd(){return pb(),mb(),gb(),_b()}function _b(){if(an!==5)return!1;var e=La,t=kg;kg=0;var n=o0(Ps),i=zt.T,s=fe.p;try{fe.p=32>n?32:n,zt.T=null,n=Wg,Wg=null;var a=La,r=Ps;if(an=0,Ko=La=null,Ps=0,(he&6)!==0)throw Error(j(331));var o=he;if(he|=4,nb(a.current),$M(a,a.current,r,n),he=o,nu(0,!1),li&&typeof li.onPostCommitFiberRoot=="function")try{li.onPostCommitFiberRoot(Zc,a)}catch{}return!0}finally{fe.p=s,zt.T=i,vb(e,t)}}function Cx(e,t,n){t=Ei(n,t),t=zg(e.stateNode,t,2),e=Ca(e,t,2),e!==null&&(Kc(e,2),os(e))}function _e(e,t,n){if(e.tag===3)Cx(e,e,n);else for(;t!==null;){if(t.tag===3){Cx(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ra===null||!Ra.has(i))){e=Ei(n,e),n=NM(2),i=Ca(t,n,2),i!==null&&(IM(n,i,t,e),Kc(i,2),os(i));break}}t=t.return}}function ng(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Q2;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(G0=!0,s.add(n),e=n3.bind(null,e,t,n),t.then(e,e))}function n3(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ce===e&&(ne&n)===n&&(ke===4||ke===3&&(ne&62914560)===ne&&300>oi()-Fd?(he&2)===0&&Qo(e,0):k0|=n,Jo===ne&&(Jo=0)),os(e)}function yb(e,t){t===0&&(t=uS()),e=Mr(e,t),e!==null&&(Kc(e,t),os(e))}function i3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),yb(e,n)}function s3(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(j(314))}i!==null&&i.delete(t),yb(e,n)}function a3(e,t){return a0(e,t)}var yd=null,bo=null,qg=!1,xd=!1,ig=!1,Ea=0;function os(e){e!==bo&&e.next===null&&(bo===null?yd=bo=e:bo=bo.next=e),xd=!0,qg||(qg=!0,o3())}function nu(e,t){if(!ig&&xd){ig=!0;do for(var n=!1,i=yd;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ci(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Rx(i,a))}else a=ne,a=Cd(i,i===Ce?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Jc(i,a)||(n=!0,Rx(i,a));i=i.next}while(n);ig=!1}}function r3(){xb()}function xb(){xd=qg=!1;var e=0;Ea!==0&&m3()&&(e=Ea);for(var t=oi(),n=null,i=yd;i!==null;){var s=i.next,a=Sb(i,t);a===0?(i.next=null,n===null?yd=s:n.next=s,s===null&&(bo=n)):(n=i,(e!==0||(a&3)!==0)&&(xd=!0)),i=s}an!==0&&an!==5||nu(e,!1),Ea!==0&&(Ea=0)}function Sb(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ci(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=NR(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ce,n=ne,n=Cd(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ve===2||ve===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Um(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Jc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Um(i),o0(n)){case 2:case 8:n=lS;break;case 32:n=nd;break;case 268435456:n=cS;break;default:n=nd}return i=Mb.bind(null,e),n=a0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Um(i),e.callbackPriority=2,e.callbackNode=null,2}function Mb(e,t){if(an!==0&&an!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Gd()&&e.callbackNode!==n)return null;var i=ne;return i=Cd(e,e===Ce?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(ob(e,i,t),Sb(e,oi()),e.callbackNode!=null&&e.callbackNode===n?Mb.bind(null,e):null)}function Rx(e,t){if(Gd())return null;ob(e,t,!0)}function o3(){v3(function(){(he&6)!==0?a0(oS,r3):xb()})}function X0(){if(Ea===0){var e=qo;e===0&&(e=Sf,Sf<<=1,(Sf&261888)===0&&(Sf=256)),Ea=e}return Ea}function Lx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ff(""+e)}function Dx(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function l3(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Lx((s[Kn]||null).action),r=i.submitter;r&&(t=(t=r[Kn]||null)?Lx(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Rd("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ea!==0){var l=r?Dx(s,r):new FormData(s);Pg(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?Dx(s,r):new FormData(s),Pg(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Nf=0;Nf<Eg.length;Nf++)If=Eg[Nf],Ux=If.toLowerCase(),Nx=If[0].toUpperCase()+If.slice(1),ki(Ux,"on"+Nx);var If,Ux,Nx,Nf;ki(IS,"onAnimationEnd");ki(OS,"onAnimationIteration");ki(PS,"onAnimationStart");ki("dblclick","onDoubleClick");ki("focusin","onFocus");ki("focusout","onBlur");ki(A2,"onTransitionRun");ki(w2,"onTransitionStart");ki(C2,"onTransitionCancel");ki(BS,"onTransitionEnd");Wo("onMouseEnter",["mouseout","mouseover"]);Wo("onMouseLeave",["mouseout","mouseover"]);Wo("onPointerEnter",["pointerout","pointerover"]);Wo("onPointerLeave",["pointerout","pointerover"]);yr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));yr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));yr("onBeforeInput",["compositionend","keypress","textInput","paste"]);yr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));yr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));yr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Gc));function bb(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){sd(h)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){sd(h)}s.currentTarget=null,a=l}}}}function jt(e,t){var n=t[gg];n===void 0&&(n=t[gg]=new Set);var i=e+"__bubble";n.has(i)||(Eb(t,e,2,!1),n.add(i))}function sg(e,t,n){var i=0;t&&(i|=4),Eb(n,e,i,t)}var Of="_reactListening"+Math.random().toString(36).slice(2);function q0(e){if(!e[Of]){e[Of]=!0,mS.forEach(function(n){n!=="selectionchange"&&(c3.has(n)||sg(n,!1,e),sg(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Of]||(t[Of]=!0,sg("selectionchange",!1,t))}}function Eb(e,t,n,i){switch(Bb(t)){case 2:var s=B3;break;case 8:s=z3;break;default:s=K0}n=s.bind(null,t,n,e),s=void 0,!Sg||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function ag(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=Ao(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}bS(function(){var c=a,h=u0(n),p=[];t:{var u=zS.get(e);if(u!==void 0){var d=Rd,v=e;switch(e){case"keypress":if(Vf(n)===0)break t;case"keydown":case"keyup":d=s2;break;case"focusin":v="focus",d=Bm;break;case"focusout":v="blur",d=Bm;break;case"beforeblur":case"afterblur":d=Bm;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Hy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=qR;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=o2;break;case IS:case OS:case PS:d=JR;break;case BS:d=c2;break;case"scroll":case"scrollend":d=WR;break;case"wheel":d=h2;break;case"copy":case"cut":case"paste":d=QR;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Gy;break;case"toggle":case"beforetoggle":d=d2}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),f=M?u!==null?u+"Capture":null:u;M=[];for(var m=c,S;m!==null;){var _=m;if(S=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||S===null||f===null||(_=Ic(m,f),_!=null&&M.push(kc(m,_,S))),g)break;m=m.return}0<M.length&&(u=new d(u,v,null,n,h),p.push({event:u,listeners:M}))}}if((t&7)===0){t:{if(u=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",u&&n!==xg&&(v=n.relatedTarget||n.fromElement)&&(Ao(v)||v[tl]))break t;if((d||u)&&(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,d?(v=n.relatedTarget||n.toElement,d=c,v=v?Ao(v):null,v!==null&&(g=Yc(v),M=v.tag,v!==g||M!==5&&M!==27&&M!==6)&&(v=null)):(d=null,v=c),d!==v)){if(M=Hy,_="onMouseLeave",f="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=Gy,_="onPointerLeave",f="onPointerEnter",m="pointer"),g=d==null?u:vc(d),S=v==null?u:vc(v),u=new M(_,m+"leave",d,n,h),u.target=g,u.relatedTarget=S,_=null,Ao(h)===c&&(M=new M(f,m+"enter",v,n,h),M.target=S,M.relatedTarget=g,_=M),g=_,d&&v)e:{for(M=u3,f=d,m=v,S=0,_=f;_;_=M(_))S++;_=0;for(var E=m;E;E=M(E))_++;for(;0<S-_;)f=M(f),S--;for(;0<_-S;)m=M(m),_--;for(;S--;){if(f===m||m!==null&&f===m.alternate){M=f;break e}f=M(f),m=M(m)}M=null}else M=null;d!==null&&Ix(p,u,d,M,!1),v!==null&&g!==null&&Ix(p,g,v,M,!0)}}t:{if(u=c?vc(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var A=qy;else if(Xy(u))if(RS)A=b2;else{A=S2;var w=x2}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&c0(c.elementType)&&(A=qy):A=M2;if(A&&(A=A(e,c))){CS(p,A,n,h);break t}w&&w(e,u,c),e==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&yg(u,"number",u.value)}switch(w=c?vc(c):window,e){case"focusin":(Xy(w)||w.contentEditable==="true")&&(Ro=w,Mg=c,Mc=null);break;case"focusout":Mc=Mg=Ro=null;break;case"mousedown":bg=!0;break;case"contextmenu":case"mouseup":case"dragend":bg=!1,Ky(p,n,h);break;case"selectionchange":if(T2)break;case"keydown":case"keyup":Ky(p,n,h)}var y;if(d0)t:{switch(e){case"compositionstart":var T="onCompositionStart";break t;case"compositionend":T="onCompositionEnd";break t;case"compositionupdate":T="onCompositionUpdate";break t}T=void 0}else Co?AS(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(TS&&n.locale!=="ko"&&(Co||T!=="onCompositionStart"?T==="onCompositionEnd"&&Co&&(y=ES()):(Sa=h,h0="value"in Sa?Sa.value:Sa.textContent,Co=!0)),w=Sd(c,T),0<w.length&&(T=new Vy(T,e,null,n,h),p.push({event:T,listeners:w}),y?T.data=y:(y=wS(n),y!==null&&(T.data=y)))),(y=m2?g2(e,n):v2(e,n))&&(T=Sd(c,"onBeforeInput"),0<T.length&&(w=new Vy("onBeforeInput","beforeinput",null,n,h),p.push({event:w,listeners:T}),w.data=y)),l3(p,e,c,n,h)}bb(p,t)})}function kc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Sd(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Ic(e,n),s!=null&&i.unshift(kc(e,s,a)),s=Ic(e,t),s!=null&&i.push(kc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function u3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ix(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Ic(n,a),c!=null&&r.unshift(kc(n,c,l))):s||(c=Ic(n,a),c!=null&&r.push(kc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var h3=/\r\n?/g,f3=/\u0000|\uFFFD/g;function Ox(e){return(typeof e=="string"?e:""+e).replace(h3,`
`).replace(f3,"")}function Tb(e,t){return t=Ox(t),Ox(e)===t}function be(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Xo(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Xo(e,""+i);break;case"className":Ef(e,"class",i);break;case"tabIndex":Ef(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Ef(e,n,i);break;case"style":MS(e,i,a);break;case"data":if(t!=="object"){Ef(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ff(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&be(e,t,"name",s.name,s,null),be(e,t,"formEncType",s.formEncType,s,null),be(e,t,"formMethod",s.formMethod,s,null),be(e,t,"formTarget",s.formTarget,s,null)):(be(e,t,"encType",s.encType,s,null),be(e,t,"method",s.method,s,null),be(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ff(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Us);break;case"onScroll":i!=null&&jt("scroll",e);break;case"onScrollEnd":i!=null&&jt("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Ff(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":jt("beforetoggle",e),jt("toggle",e),zf(e,"popover",i);break;case"xlinkActuate":Es(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Es(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Es(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Es(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Es(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Es(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Es(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Es(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Es(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":zf(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=GR.get(n)||n,zf(e,n,i))}}function Yg(e,t,n,i,s,a){switch(n){case"style":MS(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Xo(e,i):(typeof i=="number"||typeof i=="bigint")&&Xo(e,""+i);break;case"onScroll":i!=null&&jt("scroll",e);break;case"onScrollEnd":i!=null&&jt("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Us);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!gS.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[Kn]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):zf(e,n,i)}}}function bn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":jt("error",e),jt("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:be(e,t,a,r,n,null)}}s&&be(e,t,"srcSet",n.srcSet,n,null),i&&be(e,t,"src",n.src,n,null);return;case"input":jt("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":s=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":a=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(j(137,t));break;default:be(e,t,i,h,n,null)}}yS(e,a,o,l,c,r,s,!1);return;case"select":jt("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:be(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Bo(e,!!i,t,!1):n!=null&&Bo(e,!!i,n,!0);return;case"textarea":jt("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(j(91));break;default:be(e,t,r,o,n,null)}SS(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":be(e,t,l,i,n,null));return;case"dialog":jt("beforetoggle",e),jt("toggle",e),jt("cancel",e),jt("close",e);break;case"iframe":case"object":jt("load",e);break;case"video":case"audio":for(i=0;i<Gc.length;i++)jt(Gc[i],e);break;case"image":jt("error",e),jt("load",e);break;case"details":jt("toggle",e);break;case"embed":case"source":case"link":jt("error",e),jt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:be(e,t,c,i,n,null)}return;default:if(c0(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&Yg(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&be(e,t,o,i,n,null))}function d3(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,h=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||be(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":a=d;break;case"name":s=d;break;case"checked":c=d;break;case"defaultChecked":h=d;break;case"value":r=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(j(137,t));break;default:d!==p&&be(e,t,u,d,i,p)}}_g(e,r,o,l,c,h,a,s);return;case"select":d=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||be(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":u=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&be(e,t,s,a,i,l)}t=o,n=r,i=d,u!=null?Bo(e,!!n,u,!1):!!i!=!!n&&(t!=null?Bo(e,!!n,t,!0):Bo(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:be(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":u=s;break;case"defaultValue":d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(j(91));break;default:s!==a&&be(e,t,r,s,i,a)}xS(e,u,d);return;case"option":for(var v in n)u=n[v],n.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:be(e,t,v,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?e.selected=u&&typeof u!="function"&&typeof u!="symbol":be(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)u=n[M],n.hasOwnProperty(M)&&u!=null&&!i.hasOwnProperty(M)&&be(e,t,M,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(j(137,t));break;default:be(e,t,c,u,i,d)}return;default:if(c0(t)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&Yg(e,t,g,void 0,i,u);for(h in i)u=i[h],d=n[h],!i.hasOwnProperty(h)||u===d||u===void 0&&d===void 0||Yg(e,t,h,u,i,d);return}}for(var f in n)u=n[f],n.hasOwnProperty(f)&&u!=null&&!i.hasOwnProperty(f)&&be(e,t,f,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||be(e,t,p,u,i,d)}function Px(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function p3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Px(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var h=l.transferSize,p=l.initiatorType;h&&Px(p)&&(l=l.responseEnd,r+=h*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Zg=null,Jg=null;function Md(e){return e.nodeType===9?e:e.ownerDocument}function Bx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ab(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Kg(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var rg=null;function m3(){var e=window.event;return e&&e.type==="popstate"?e===rg?!1:(rg=e,!0):(rg=null,!1)}var wb=typeof setTimeout=="function"?setTimeout:void 0,g3=typeof clearTimeout=="function"?clearTimeout:void 0,zx=typeof Promise=="function"?Promise:void 0,v3=typeof queueMicrotask=="function"?queueMicrotask:typeof zx<"u"?function(e){return zx.resolve(null).then(e).catch(_3)}:wb;function _3(e){setTimeout(function(){throw e})}function Fa(e){return e==="head"}function Fx(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),$o(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Uc(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Uc(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Qc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Uc(e.ownerDocument.body);n=s}while(n);$o(t)}function Hx(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Qg(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Qg(n),l0(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function y3(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Qc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=wi(e.nextSibling),e===null)break}return null}function x3(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wi(e.nextSibling),e===null))return null;return e}function Cb(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=wi(e.nextSibling),e===null))return null;return e}function jg(e){return e.data==="$?"||e.data==="$~"}function $g(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function S3(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function wi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var t0=null;function Vx(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return wi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Gx(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Rb(e,t,n){switch(t=Md(n),e){case"html":if(e=t.documentElement,!e)throw Error(j(452));return e;case"head":if(e=t.head,!e)throw Error(j(453));return e;case"body":if(e=t.body,!e)throw Error(j(454));return e;default:throw Error(j(451))}}function Uc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);l0(e)}var Ci=new Map,kx=new Set;function bd(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Gs=fe.d;fe.d={f:M3,r:b3,D:E3,C:T3,L:A3,m:w3,X:R3,S:C3,M:L3};function M3(){var e=Gs.f(),t=Hd();return e||t}function b3(e){var t=el(e);t!==null&&t.tag===5&&t.type==="form"?MM(t):Gs.r(e)}var al=typeof document>"u"?null:document;function Lb(e,t,n){var i=al;if(i&&typeof t=="string"&&t){var s=bi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),kx.has(s)||(kx.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),bn(t,"link",e),hn(t),i.head.appendChild(t)))}}function E3(e){Gs.D(e),Lb("dns-prefetch",e,null)}function T3(e,t){Gs.C(e,t),Lb("preconnect",e,t)}function A3(e,t,n){Gs.L(e,t,n);var i=al;if(i&&e&&t){var s='link[rel="preload"][as="'+bi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+bi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+bi(n.imageSizes)+'"]')):s+='[href="'+bi(e)+'"]';var a=s;switch(t){case"style":a=jo(e);break;case"script":a=rl(e)}Ci.has(a)||(e=Pe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ci.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(iu(a))||t==="script"&&i.querySelector(su(a))||(t=i.createElement("link"),bn(t,"link",e),hn(t),i.head.appendChild(t)))}}function w3(e,t){Gs.m(e,t);var n=al;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+bi(i)+'"][href="'+bi(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=rl(e)}if(!Ci.has(a)&&(e=Pe({rel:"modulepreload",href:e},t),Ci.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(su(a)))return}i=n.createElement("link"),bn(i,"link",e),hn(i),n.head.appendChild(i)}}}function C3(e,t,n){Gs.S(e,t,n);var i=al;if(i&&e){var s=Po(i).hoistableStyles,a=jo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(iu(a)))o.loading=5;else{e=Pe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ci.get(a))&&Y0(e,n);var l=r=i.createElement("link");hn(l),bn(l,"link",e),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Jf(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function R3(e,t){Gs.X(e,t);var n=al;if(n&&e){var i=Po(n).hoistableScripts,s=rl(e),a=i.get(s);a||(a=n.querySelector(su(s)),a||(e=Pe({src:e,async:!0},t),(t=Ci.get(s))&&Z0(e,t),a=n.createElement("script"),hn(a),bn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function L3(e,t){Gs.M(e,t);var n=al;if(n&&e){var i=Po(n).hoistableScripts,s=rl(e),a=i.get(s);a||(a=n.querySelector(su(s)),a||(e=Pe({src:e,async:!0,type:"module"},t),(t=Ci.get(s))&&Z0(e,t),a=n.createElement("script"),hn(a),bn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Wx(e,t,n,i){var s=(s=Ta.current)?bd(s):null;if(!s)throw Error(j(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=jo(n.href),n=Po(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=jo(n.href);var a=Po(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(iu(e)))&&!a._p&&(r.instance=a,r.state.loading=5),Ci.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ci.set(e,n),a||D3(s,e,n,r.state))),t&&i===null)throw Error(j(528,""));return r}if(t&&i!==null)throw Error(j(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=rl(n),n=Po(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(j(444,e))}}function jo(e){return'href="'+bi(e)+'"'}function iu(e){return'link[rel="stylesheet"]['+e+"]"}function Db(e){return Pe({},e,{"data-precedence":e.precedence,precedence:null})}function D3(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),bn(t,"link",n),hn(t),e.head.appendChild(t))}function rl(e){return'[src="'+bi(e)+'"]'}function su(e){return"script[async]"+e}function Xx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+bi(n.href)+'"]');if(i)return t.instance=i,hn(i),i;var s=Pe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),hn(i),bn(i,"style",s),Jf(i,n.precedence,e),t.instance=i;case"stylesheet":s=jo(n.href);var a=e.querySelector(iu(s));if(a)return t.state.loading|=4,t.instance=a,hn(a),a;i=Db(n),(s=Ci.get(s))&&Y0(i,s),a=(e.ownerDocument||e).createElement("link"),hn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),bn(a,"link",i),t.state.loading|=4,Jf(a,n.precedence,e),t.instance=a;case"script":return a=rl(n.src),(s=e.querySelector(su(a)))?(t.instance=s,hn(s),s):(i=n,(s=Ci.get(a))&&(i=Pe({},n),Z0(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),hn(s),bn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(j(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Jf(i,n.precedence,e));return t.instance}function Jf(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Y0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Z0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Kf=null;function qx(e,t,n){if(Kf===null){var i=new Map,s=Kf=new Map;s.set(n,i)}else s=Kf,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Qc]||a[xn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Yx(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function U3(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Ub(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function N3(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=jo(i.href),a=t.querySelector(iu(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ed.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,hn(a);return}a=t.ownerDocument||t,i=Db(i),(s=Ci.get(s))&&Y0(i,s),a=a.createElement("link"),hn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),bn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Ed.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var og=0;function I3(e,t){return e.stylesheets&&e.count===0&&Qf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Qf(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&og===0&&(og=62500*p3());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Qf(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>og?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function Ed(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Qf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Td=null;function Qf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Td=new Map,t.forEach(O3,e),Td=null,Ed.call(e))}function O3(e,t){if(!(t.state.loading&4)){var n=Td.get(e);if(n)var i=n.get(null);else{n=new Map,Td.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Ed.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Wc={$$typeof:Ds,Provider:null,Consumer:null,_currentValue:cr,_currentValue2:cr,_threadCount:0};function P3(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Nm(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nm(0),this.hiddenUpdates=Nm(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function Nb(e,t,n,i,s,a,r,o,l,c,h,p){return e=new P3(e,t,n,r,l,c,h,p,o),t=1,a===!0&&(t|=24),a=ai(3,null,null,t),e.current=a,a.stateNode=e,t=x0(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},b0(a),e}function Ib(e){return e?(e=Uo,e):Uo}function Ob(e,t,n,i,s,a){s=Ib(s),i.context===null?i.context=s:i.pendingContext=s,i=wa(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ca(e,i,t),n!==null&&(Jn(n,e,t),Ec(n,e,t))}function Zx(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function J0(e,t){Zx(e,t),(e=e.alternate)&&Zx(e,t)}function Pb(e){if(e.tag===13||e.tag===31){var t=Mr(e,67108864);t!==null&&Jn(t,e,67108864),J0(e,67108864)}}function Jx(e){if(e.tag===13||e.tag===31){var t=ui();t=r0(t);var n=Mr(e,t);n!==null&&Jn(n,e,t),J0(e,t)}}var Ad=!0;function B3(e,t,n,i){var s=zt.T;zt.T=null;var a=fe.p;try{fe.p=2,K0(e,t,n,i)}finally{fe.p=a,zt.T=s}}function z3(e,t,n,i){var s=zt.T;zt.T=null;var a=fe.p;try{fe.p=8,K0(e,t,n,i)}finally{fe.p=a,zt.T=s}}function K0(e,t,n,i){if(Ad){var s=e0(i);if(s===null)ag(e,t,i,wd,n),Kx(e,i);else if(H3(s,e,t,n,i))i.stopPropagation();else if(Kx(e,i),t&4&&-1<F3.indexOf(e)){for(;s!==null;){var a=el(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=rr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ci(r);o.entanglements[1]|=l,r&=~l}os(a),(he&6)===0&&(gd=oi()+500,nu(0,!1))}}break;case 31:case 13:o=Mr(a,2),o!==null&&Jn(o,a,2),Hd(),J0(a,2)}if(a=e0(i),a===null&&ag(e,t,i,wd,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else ag(e,t,i,null,n)}}function e0(e){return e=u0(e),Q0(e)}var wd=null;function Q0(e){if(wd=null,e=Ao(e),e!==null){var t=Yc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=nS(t),e!==null)return e;e=null}else if(n===31){if(e=iS(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return wd=e,null}function Bb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(AR()){case oS:return 2;case lS:return 8;case nd:case wR:return 32;case cS:return 268435456;default:return 32}default:return 32}}var n0=!1,Da=null,Ua=null,Na=null,Xc=new Map,qc=new Map,ya=[],F3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Kx(e,t){switch(e){case"focusin":case"focusout":Da=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":Na=null;break;case"pointerover":case"pointerout":Xc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":qc.delete(t.pointerId)}}function dc(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=el(t),t!==null&&Pb(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function H3(e,t,n,i,s){switch(t){case"focusin":return Da=dc(Da,e,t,n,i,s),!0;case"dragenter":return Ua=dc(Ua,e,t,n,i,s),!0;case"mouseover":return Na=dc(Na,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Xc.set(a,dc(Xc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,qc.set(a,dc(qc.get(a)||null,e,t,n,i,s)),!0}return!1}function zb(e){var t=Ao(e.target);if(t!==null){var n=Yc(t);if(n!==null){if(t=n.tag,t===13){if(t=nS(n),t!==null){e.blockedOn=t,Ny(e.priority,function(){Jx(n)});return}}else if(t===31){if(t=iS(n),t!==null){e.blockedOn=t,Ny(e.priority,function(){Jx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function jf(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=e0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);xg=i,n.target.dispatchEvent(i),xg=null}else return t=el(n),t!==null&&Pb(t),e.blockedOn=n,!1;t.shift()}return!0}function Qx(e,t,n){jf(e)&&n.delete(t)}function V3(){n0=!1,Da!==null&&jf(Da)&&(Da=null),Ua!==null&&jf(Ua)&&(Ua=null),Na!==null&&jf(Na)&&(Na=null),Xc.forEach(Qx),qc.forEach(Qx)}function Pf(e,t){e.blockedOn===t&&(e.blockedOn=null,n0||(n0=!0,rn.unstable_scheduleCallback(rn.unstable_NormalPriority,V3)))}var Bf=null;function jx(e){Bf!==e&&(Bf=e,rn.unstable_scheduleCallback(rn.unstable_NormalPriority,function(){Bf===e&&(Bf=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Q0(i||n)===null)continue;break}var a=el(n);a!==null&&(e.splice(t,3),t-=3,Pg(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function $o(e){function t(l){return Pf(l,e)}Da!==null&&Pf(Da,e),Ua!==null&&Pf(Ua,e),Na!==null&&Pf(Na,e),Xc.forEach(t),qc.forEach(t);for(var n=0;n<ya.length;n++){var i=ya[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ya.length&&(n=ya[0],n.blockedOn===null);)zb(n),n.blockedOn===null&&ya.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Kn]||null;if(typeof a=="function")r||jx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Kn]||null)o=r.formAction;else if(Q0(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),jx(n)}}}function Fb(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function j0(e){this._internalRoot=e}kd.prototype.render=j0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));var n=t.current,i=ui();Ob(n,i,e,t,null,null)};kd.prototype.unmount=j0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ob(e.current,2,null,e,null,null),Hd(),t[tl]=null}};function kd(e){this._internalRoot=e}kd.prototype.unstable_scheduleHydration=function(e){if(e){var t=pS();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ya.length&&t!==0&&t<ya[n].priority;n++);ya.splice(n,0,e),n===0&&zb(e)}};var $x=tS.version;if($x!=="19.2.6")throw Error(j(527,$x,"19.2.6"));fe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=yR(t),e=e!==null?sS(e):null,e=e===null?null:e.stateNode,e};var G3={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:zt,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(pc=__REACT_DEVTOOLS_GLOBAL_HOOK__,!pc.isDisabled&&pc.supportsFiber))try{Zc=pc.inject(G3),li=pc}catch{}var pc;Wd.createRoot=function(e,t){if(!eS(e))throw Error(j(299));var n=!1,i="",s=LM,a=DM,r=UM;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=Nb(e,1,!1,null,null,n,i,null,s,a,r,Fb),e[tl]=t.current,q0(e),new j0(t)};Wd.hydrateRoot=function(e,t,n){if(!eS(e))throw Error(j(299));var i=!1,s="",a=LM,r=DM,o=UM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=Nb(e,1,!0,t,n??null,i,s,l,a,r,o,Fb),t.context=Ib(null),n=t.current,i=ui(),i=r0(i),s=wa(i),s.callback=null,Ca(n,s,i),n=i,t.current.lanes=n,Kc(t,n),os(t),e[tl]=t.current,q0(e),new kd(t)};Wd.version="19.2.6"});var kb=qi((xI,Gb)=>{"use strict";function Vb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vb)}catch(e){console.error(e)}}Vb(),Gb.exports=Hb()});var Xb=qi(Xd=>{"use strict";var k3=Symbol.for("react.transitional.element"),W3=Symbol.for("react.fragment");function Wb(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:k3,type:e,key:i,ref:t!==void 0?t:null,props:n}}Xd.Fragment=W3;Xd.jsx=Wb;Xd.jsxs=Wb});var au=qi((MI,qb)=>{"use strict";qb.exports=Xb()});var a1={};p1(a1,{getHtmlRenderer:()=>gL,installHtmlInCanvasPolyfill:()=>vL,uninstallHtmlInCanvasPolyfill:()=>e1});async function J3(e){return new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=n,i.crossOrigin="anonymous",i.decoding="sync",i.src=e})}async function Q3(e){return new Promise((t,n)=>{let i=new FileReader;i.onload=s=>t(i.result),i.onerror=s=>n(i.error),i.onabort=s=>n(new Error("Read aborted")),i.readAsDataURL(e)})}async function $3(e,t=j3){let n=e.match(/(((ftp|https?):\/\/)[\-\w@:%_\+.~#?,&\/\/=]+)/g);if(n)for(let i of n){let s=await t(i);e=e.replace(i,s)}return e}function tL(e,t){let n=e.querySelectorAll("input, textarea, select, option"),i=t.querySelectorAll("input, textarea, select, option");if(n.length===i.length)for(let s=0;s<n.length;s++){let a=n[s],r=i[s];switch(a.tagName){case"INPUT":{let o=a,l=r;o.type==="checkbox"||o.type==="radio"?o.checked?l.setAttribute("checked",""):l.removeAttribute("checked"):l.setAttribute("value",o.value);break}case"TEXTAREA":r.textContent=a.value;break;case"SELECT":{let o=a,l=r;l.selectedIndex=o.selectedIndex;break}case"OPTION":a.selected?r.setAttribute("selected",""):r.removeAttribute("selected");break}}}async function eL(e){let t=e.cloneNode(!0);return tL(e,t),pL(e,t),t.style.removeProperty("transform"),t.style.opacity="1",t.style.visibility="visible",await mL(t),t.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),t}function nL(e,t){let n=e.parentElement,i=n?.getAttribute("class")||"",s=n?.clientWidth||e.clientWidth||e.offsetWidth,a=n?.clientHeight||e.clientHeight||e.offsetHeight;return`<html xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0;background:transparent !important;"><body style="margin:0;padding:0;background:transparent !important;"><div xmlns="http://www.w3.org/1999/xhtml"${i?` class="${cL(i)}"`:""} style="position:relative;width:${s}px;height:${a}px;margin:0;padding:0;">`+t+"</div></body></html>"}async function iL(e,t,n){let i="data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(e);try{return await J3(i)}catch(s){let a=s&&typeof s=="object"&&"type"in s?s.type:typeof s,r=new Error(`HtmlRenderer: SVG image failed to load (${a}). cssW=${t}, cssH=${n}, svg.length=${e.length}. svg head: ${e.slice(0,300).replace(/\s+/g," ")}\u2026`);throw r.cause=s,r.svg=e,r}}async function sL(){let e=[];for(let i of Array.from(document.styleSheets))try{let s=Array.from(i.cssRules||[]);e.push(s.map(a=>a.cssText).join(`
`))}catch{if(!i.href)continue;try{let s=await fetch(i.href);s.ok&&e.push(await s.text())}catch(s){console.warn("[HtmlRenderer] failed to fetch stylesheet",i.href,s)}}if(e.length===0)return"";let t;try{t=await $3(e.join(`
`),async i=>{if(i.startsWith("http://www.w3.org/"))return i;try{return await t1(i)}catch{return i}})}catch(i){console.warn("[HtmlRenderer] URL embedding failed",i),t=e.join(`
`)}let n=lL(t);return n?t+`
`+n:t}function lL(e){let t;try{t=new CSSStyleSheet,t.replaceSync(e)}catch{return""}let n=[];return $b(t.cssRules,n),n.join(`
`)}function $b(e,t){var n,i;for(let s=0;s<e.length;s++){let a=e[s];if(a instanceof CSSStyleRule){if(oL.test(a.selectorText)){let r=a.selectorText.replace(rL,o=>".pseudo-"+o.slice(1));t.push(`${r} { ${a.style.cssText} }`)}}else if("cssRules"in a){let r=a,o=[];if($b(r.cssRules,o),o.length){let l="";a instanceof CSSMediaRule?l=`@media ${a.conditionText}`:a instanceof CSSSupportsRule?l=`@supports ${a.conditionText}`:l=((i=(n=a.cssText)==null?void 0:n.split("{")[0])==null?void 0:i.trim())??"",l&&t.push(`${l} {
${o.join(`
`)}
}`)}}}}function cL(e){return e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function uL(e,t){(e.scrollLeft!==0||e.scrollTop!==0)&&(t.style.setProperty("--scroll-left",-e.scrollLeft+"px"),t.style.setProperty("--scroll-top",-e.scrollTop+"px"));let n=e.getAnimations();if(n.length!==1)return;let i=n[0],s=typeof i.currentTime=="number"?i.currentTime:0,a=getComputedStyle(e).animationDelay,r=((a.endsWith("ms")?parseFloat(a)/1e3:parseFloat(a))||0)-s/1e3;t.style.setProperty("--animation-delay",r+"s")}function tv(e,t){Hn||(Hn=document.createElement("div"),Hn.style.cssText="position:absolute;left:-9999px;top:-9999px;visibility:hidden;overflow:hidden;",document.body.appendChild(Hn));let n=getComputedStyle(e),i=e instanceof HTMLInputElement;for(let p of hL)Hn.style[p]=n[p];Hn.style.whiteSpace=i?"pre":n.whiteSpace,Hn.style.height="auto",Hn.style.overflowY="hidden";let s=e.value,a=s.substring(0,t);Hn.textContent="";let r=document.createTextNode(a),o=document.createElement("span");o.textContent="|",Hn.appendChild(r),Hn.appendChild(o),Hn.appendChild(document.createTextNode(s.substring(t)||"."));let l=parseFloat(n.fontSize),c=parseFloat(n.lineHeight),h=isNaN(c)?l*1.2:n.lineHeight.endsWith("px")?c:c*l;return{x:o.offsetLeft,y:o.offsetTop,height:h}}function fL(e,t){let n=document.activeElement;if(!n)return;let i;if(n instanceof HTMLInputElement){let m=n.type;if(m!=="text"&&m!=="search"&&m!=="url"&&m!=="tel"&&m!=="password"&&m!=="")return;i=n}else if(n instanceof HTMLTextAreaElement)i=n;else return;if(!e.contains(i))return;let s=i.selectionStart,a=i.selectionEnd;if(s===null||a===null)return;let r=getComputedStyle(i),o=parseFloat(r.borderLeftWidth)||0,l=parseFloat(r.borderTopWidth)||0,c=0,h=0,p=i;for(;p&&p!==e;)c+=p.offsetLeft,h+=p.offsetTop,p=p.offsetParent;let u=c+o,d=h+l,v=u,M=v+i.clientWidth,g=d,f=g+i.clientHeight;if(s===a){let m=tv(i,s),S=u+m.x-i.scrollLeft,_=d+m.y-i.scrollTop;if(Math.floor(Date.now()/500)%2===0&&S>=v&&S<=M&&_>=g&&_+m.height<=f){let E=document.createElement("div");E.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),E.style.cssText=`position:absolute;pointer-events:none;left:${S}px;top:${_}px;width:2px;height:${m.height}px;background:currentColor;`,t.appendChild(E)}}else{let m=tv(i,s),S=tv(i,a),_=m.height,E=i.scrollLeft,A=i.scrollTop;if(m.y===S.y){let w=Math.max(u+m.x-E,v),y=Math.min(u+S.x-E,M),T=d+m.y-A;if(y>w&&T>=g&&T+_<=f){let R=document.createElement("div");R.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),R.style.cssText=`position:absolute;pointer-events:none;left:${w}px;top:${T}px;width:${y-w}px;height:${_}px;background:Highlight;opacity:0.5;`,t.appendChild(R)}}else{let w=[];w.push({left:u+m.x-E,right:M,top:d+m.y-A});for(let y=m.y+_;y<S.y;y+=_)w.push({left:v,right:M,top:d+y-A});w.push({left:v,right:u+S.x-E,top:d+S.y-A});for(let y of w){let T=Math.max(y.left,v),R=Math.min(y.right,M);if(R<=T||y.top+_<g||y.top>f)continue;let L=document.createElement("div");L.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),L.style.cssText=`position:absolute;pointer-events:none;left:${T}px;top:${y.top}px;width:${R-T}px;height:${_}px;background:Highlight;opacity:0.5;`,t.appendChild(L)}}}}function dL(e,t){let n=window.getSelection();if(!n||n.isCollapsed||n.rangeCount===0)return;let i=n.getRangeAt(0);if(!e.contains(i.startContainer)&&!e.contains(i.endContainer))return;let s=e.style.transform,a=e.style.transformOrigin;e.style.transform="none",e.style.transformOrigin="";let r=e.getBoundingClientRect(),o=e.offsetWidth/r.width,l=e.offsetHeight/r.height,c=e.offsetWidth,h=e.offsetHeight,p=i.getClientRects(),u=[];for(let d=0;d<p.length;d++){let v=p[d];u.push({left:(v.left-r.left)*o+e.scrollLeft,top:(v.top-r.top)*l+e.scrollTop,width:v.width*o,height:v.height*l})}e.style.transform=s,e.style.transformOrigin=a;for(let d=0;d<u.length;d++){let{left:v,top:M,width:g,height:f}=u[d];if(v<0&&(g+=v,v=0),M<0&&(f+=M,M=0),v+g>c&&(g=c-v),M+f>h&&(f=h-M),g<=0||f<=0)continue;let m=document.createElement("div");m.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),m.style.cssText=`position:absolute;pointer-events:none;left:${v}px;top:${M}px;width:${g}px;height:${f}px;background:Highlight;opacity:0.5;`,t.appendChild(m)}}function pL(e,t){let n=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];if(n.length===i.length)for(let s=0;s<n.length;s++){let a=getComputedStyle(n[s]);for(let r of["fontSize","lineHeight","height","minHeight","maxHeight","marginTop","marginBottom","paddingTop","paddingBottom","borderTopWidth","borderBottomWidth"]){let o=parseFloat(a[r]);isNaN(o)||(i[s].style[r]=o%1!==0?Math.floor(o)+"px":a[r])}}}function t1(e){let t=ou.get(e);if(t)return t;let n=fetch(e).then(i=>{if(!i.ok)throw new Error(`fetch ${e} \u2192 ${i.status}`);return i.blob()}).then(i=>new Promise((s,a)=>{let r=new FileReader;r.onload=()=>s(r.result),r.onerror=()=>a(r.error),r.readAsDataURL(i)}));return ou.set(e,n),n.catch(()=>{ou.get(e)===n&&ou.delete(e)}),n}async function mL(e){let t=Array.from(e.querySelectorAll("img"));await Promise.all(t.map(async n=>{let i=n.getAttribute("src");if(!(!i||i.startsWith("data:")))try{let s=new URL(i,document.baseURI).href;n.setAttribute("src",await t1(s))}catch(s){console.warn("[HtmlRenderer] failed to inline img",i,s),n.removeAttribute("src")}}))}function gL(){return ls}function vL(e={}){if(cu)return;if(window.__HTML_IN_CANVAS_POLYFILL__){let i=window.__HIC_UNINSTALL__;if(typeof i=="function")i();else return}let t="drawElementImage"in CanvasRenderingContext2D.prototype&&"requestPaint"in HTMLCanvasElement.prototype&&"onpaint"in HTMLCanvasElement.prototype,n=e.force??new URLSearchParams(location.search).has("polyfillHIC");if(t&&!n){console.info("[html-in-canvas] Native API detected, polyfill skipped. Add ?polyfillHIC to URL to force.");return}cu=!0,window.__HTML_IN_CANVAS_POLYFILL__=!0,window.__HIC_UNINSTALL__=e1,console.info("[html-in-canvas] Polyfill installed"+(n?" (forced)":"")),e.pageStyles&&ls.setPageStyles(e.pageStyles),_L(),xL(),SL(),TL(),RL(),LL()}function e1(){if(cu){for(let e of Array.from(dn.values()))s1(e);dn.clear();for(let[e,t,n]of iv)n?Object.defineProperty(e,t,n):delete e[t];iv.length=0;for(let[e,t,n,i]of sv)e.removeEventListener(t,n,i);sv.length=0,lu?.disconnect(),lu=null,Ha=null,ls.cleanup(),cu=!1,window.__HTML_IN_CANVAS_POLYFILL__=!1,delete window.__HIC_UNINSTALL__}}function lv(e,t){let n=dn.get(e)||Er(e);if(!n)throw new DOMException("canvas is not [layoutsubtree]","InvalidStateError");if(!n.children.has(t))throw new DOMException("element is not a direct child of the canvas","InvalidStateError");return n}function n1(e,t,n,i,s,a){let r=new DOMMatrix().scale(n,i),o=new DOMMatrix().scale(1/n,1/i),l=getComputedStyle(e).transformOrigin.split(" "),c=parseFloat(l[0])||s/2,h=parseFloat(l[1])||a/2,p=new DOMMatrix().translate(c,h);return new DOMMatrix().translate(-c,-h).multiply(o).multiply(t).multiply(r).multiply(p)}function _L(){En(CanvasRenderingContext2D.prototype,"drawElementImage",{configurable:!0,writable:!0,value:yL})}function yL(e,t,n,i,s){let a=this.canvas;lv(a,e);let r=ls.getCanvas(e),o=ls.getCssSize(e);if(!r||!o)return new DOMMatrix;let l=o.width,c=o.height,h=a.width/Math.max(1,a.clientWidth),p=a.height/Math.max(1,a.clientHeight),u=i??l*h,d=s??c*p;this.drawImage(r,t,n,u,d);let v=this.getTransform().translate(t,n).scale(u/(l*h),d/(c*p));return n1(e,v,h,p,l,c)}function xL(){typeof WebGLRenderingContext<"u"&&En(WebGLRenderingContext.prototype,"texElementImage2D",{configurable:!0,writable:!0,value:Qb}),typeof WebGL2RenderingContext<"u"&&En(WebGL2RenderingContext.prototype,"texElementImage2D",{configurable:!0,writable:!0,value:Qb})}function Qb(e,t,n,...i){let s,a,r;if(i.length===3)[s,a,r]=i;else if(i.length===5)console.warn("[html-in-canvas polyfill] texElementImage2D(width,height,...) overload: dest resize not implemented, uploading at bitmap size"),[,,s,a,r]=i;else if(i.length===7)console.warn("[html-in-canvas polyfill] texElementImage2D(sx,sy,swidth,sheight,...) overload: source crop not implemented, uploading full bitmap"),[,,,,s,a,r]=i;else if(i.length===9)console.warn("[html-in-canvas polyfill] texElementImage2D(sx,sy,swidth,sheight,width,height,...) overload: source crop + dest resize not implemented, uploading full bitmap"),[,,,,,,s,a,r]=i;else throw new TypeError(`texElementImage2D: unexpected argument count ${3+i.length}`);if(!(r instanceof HTMLElement))throw new TypeError("texElementImage2D: element must be an HTMLElement");let o=ls.getCanvas(r);if(!o)throw new DOMException("texElementImage2D: no snapshot recorded yet for this element. Call from inside the canvas `onpaint` handler or after at least one `requestPaint()` + rAF cycle.","InvalidStateError");this.texImage2D(e,t,n,s,a,o)}function SL(){let e=globalThis.GPUQueue;!e||!e.prototype||En(e.prototype,"copyElementImageToTexture",{configurable:!0,writable:!0,value:ML})}function ML(...e){let t,n,i,s;if(e.length===2)[t,n]=e,i=0,s=0;else if(e.length===4)[t,i,s,n]=e;else throw new TypeError(`copyElementImageToTexture: expected 2 or 4 args, got ${e.length}`);if(!(t instanceof HTMLElement))throw new TypeError("copyElementImageToTexture: source must be an HTMLElement");let a=ls.getCanvas(t);if(!a)throw new DOMException("copyElementImageToTexture: no snapshot recorded yet for this element. Call from inside the canvas `onpaint` handler or after at least one `requestPaint()` + rAF cycle.","InvalidStateError");i===0&&(i=a.width),s===0&&(s=a.height);let r=a;if(a.width!==i||a.height!==s){r=bL(i,s);let o=r.getContext("2d");o.clearRect(0,0,i,s),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(a,0,0,i,s)}this.copyExternalImageToTexture({source:r},n,[i,s])}function bL(e,t){return Ha||(Ha=document.createElement("canvas")),Ha.width!==e&&(Ha.width=e),Ha.height!==t&&(Ha.height=t),Ha}function EL(e,t){let n=this;lv(n,e);let i=ls.getCssSize(e);if(!i)throw new DOMException("no snapshot recorded yet","InvalidStateError");let s=n.width/Math.max(1,n.clientWidth),a=n.height/Math.max(1,n.clientHeight);return n1(e,t,s,a,i.width,i.height)}function TL(){En(HTMLCanvasElement.prototype,"layoutSubtree",{configurable:!0,get(){return this.hasAttribute("layoutsubtree")},set(e){e?this.setAttribute("layoutsubtree",""):this.removeAttribute("layoutsubtree")}}),En(HTMLCanvasElement.prototype,"onpaint",{configurable:!0,get(){var e;return((e=dn.get(this))==null?void 0:e.onpaint)??null},set(e){let t=Er(this);t?t.onpaint=e:e&&console.warn("[html-in-canvas polyfill] setting onpaint on a canvas without `layoutsubtree` \u2014 the handler will never fire. Add the `layoutsubtree` attribute first.")}}),En(HTMLCanvasElement.prototype,"requestPaint",{configurable:!0,writable:!0,value:function(){let e=Er(this);if(e){for(let t of e.children)e.dirty.add(t);uu(e,"requestPaint")}}}),En(HTMLCanvasElement.prototype,"getElementTransform",{configurable:!0,writable:!0,value:EL}),En(HTMLCanvasElement.prototype,"captureElementImage",{configurable:!0,writable:!0,value:function(e){lv(this,e);let t=ls.getCanvas(e);if(!t)throw new DOMException("no snapshot recorded yet","InvalidStateError");return t}}),Yd("children",e=>e.children),Yd("firstElementChild",e=>e.firstElementChild),Yd("lastElementChild",e=>e.lastElementChild),Yd("childElementCount",e=>e.childElementCount),AL(),wL(),CL()}function Yd(e,t){let n=Object.getOwnPropertyDescriptor(Element.prototype,e);En(HTMLCanvasElement.prototype,e,{configurable:!0,get(){let i=dn.get(this);return i&&this.hasAttribute("layoutsubtree")?t(i.host):n.get.call(this)}})}function av(e,t,n){e.children.has(t)||(n?e.host.insertBefore(t,n):e.host.appendChild(t),t.style.position="absolute",t.style.left="0",t.style.top="0",t.style.opacity="0",t.style.pointerEvents="auto",e.children.add(t),e.dirty.add(t),ov.set(t,e.canvas),uu(e,"addChildToState"))}function i1(e,t){return e.children.has(t)?(e.host.removeChild(t),e.children.delete(t),e.dirty.delete(t),ov.delete(t),t.style.removeProperty("position"),t.style.removeProperty("left"),t.style.removeProperty("top"),t.style.removeProperty("opacity"),t.style.removeProperty("pointer-events"),t.style.removeProperty("transform-origin"),!0):!1}function AL(){let e=Node.prototype.appendChild;En(HTMLCanvasElement.prototype,"appendChild",{configurable:!0,writable:!0,value:function(i){let s=dn.get(this);return s&&this.hasAttribute("layoutsubtree")&&i instanceof HTMLElement?(av(s,i),i):e.call(this,i)}});let t=Node.prototype.removeChild;En(HTMLCanvasElement.prototype,"removeChild",{configurable:!0,writable:!0,value:function(i){let s=dn.get(this);return s&&i instanceof HTMLElement&&i1(s,i)?i:t.call(this,i)}});let n=Node.prototype.insertBefore;En(HTMLCanvasElement.prototype,"insertBefore",{configurable:!0,writable:!0,value:function(i,s){let a=dn.get(this);return a&&this.hasAttribute("layoutsubtree")&&i instanceof HTMLElement?(av(a,i,s),i):n.call(this,i,s)}}),En(HTMLCanvasElement.prototype,"contains",{configurable:!0,writable:!0,value:function(i){let s=dn.get(this);return s&&i&&s.host.contains(i)?!0:Node.prototype.contains.call(this,i)}})}function wL(){for(let e of["parentNode","parentElement"]){let t=Object.getOwnPropertyDescriptor(Node.prototype,e);En(Node.prototype,e,{configurable:!0,get(){return ov.get(this)??t.get.call(this)}})}}function CL(){let e=EventTarget.prototype.addEventListener,t=EventTarget.prototype.removeEventListener,n=new WeakMap;En(HTMLCanvasElement.prototype,"addEventListener",{configurable:!0,writable:!0,value:function(i,s,a){e.call(this,i,s,a);let r=dn.get(this);if(r&&jb.has(i)&&s){let o=typeof s=="function"?s.bind(this):s;n.set(s,o),e.call(r.host,i,o,a)}}}),En(HTMLCanvasElement.prototype,"removeEventListener",{configurable:!0,writable:!0,value:function(i,s,a){t.call(this,i,s,a);let r=dn.get(this);if(r&&jb.has(i)&&s){let o=n.get(s);o&&(t.call(r.host,i,o,a),n.delete(s))}}})}function En(e,t,n){iv.push([e,t,Object.getOwnPropertyDescriptor(e,t)]),Object.defineProperty(e,t,n)}function RL(){let e=()=>{for(let t of dn.values())t.positionHost()};rv(window,"scroll",e,{passive:!0}),rv(window,"resize",e)}function rv(e,t,n,i){e.addEventListener(t,n,i),sv.push([e,t,n,i])}function LL(){let e=()=>{cu&&document.querySelectorAll("canvas[layoutsubtree]").forEach(Er)};document.readyState==="loading"?rv(document,"DOMContentLoaded",e,{once:!0}):e(),lu=new MutationObserver(t=>{for(let n of t)if(n.type==="attributes"&&n.attributeName==="layoutsubtree"){let i=n.target;if(!(i instanceof HTMLCanvasElement))continue;if(i.hasAttribute("layoutsubtree"))Er(i);else{let s=dn.get(i);s&&(s1(s),dn.delete(i))}}else if(n.type==="childList")for(let i of Array.from(n.addedNodes))i instanceof HTMLCanvasElement&&i.hasAttribute("layoutsubtree")?Er(i):i instanceof Element&&i.querySelectorAll("canvas[layoutsubtree]").forEach(Er)}),lu.observe(document.documentElement,{attributes:!0,subtree:!0,attributeFilter:["layoutsubtree"],childList:!0})}function Er(e){let t=dn.get(e);if(t)return t;if(!e.hasAttribute("layoutsubtree"))return null;let n=DL(e),i=new Set,s=new Set,a=[],r=()=>{let l=e.getBoundingClientRect();n.style.left=l.left+window.scrollX+e.clientLeft+"px",n.style.top=l.top+window.scrollY+e.clientTop+"px",n.style.width=e.clientWidth+"px",n.style.height=e.clientHeight+"px"},o={canvas:e,host:n,children:i,dirty:s,onpaint:null,rafHandle:0,caretBlinkInterval:null,positionHost:r,observers:a,cleanups:[]};return UL(n,o),dn.set(e,o),IL(o),r(),OL(o),o}function DL(e){let t=document.createElement("div");return t.setAttribute("data-html-in-canvas-host",""),e.className&&(t.className=e.className),e.id&&t.setAttribute("data-host-of",e.id),t.style.cssText="position:absolute;left:0;top:0;margin:0;padding:0;pointer-events:auto;transform-style:preserve-3d;",document.body.appendChild(t),t}function UL(e,t){let n=(a="hostListener")=>{for(let r of t.children)t.dirty.add(r);uu(t,a)};e.addEventListener("load",a=>{a.target instanceof HTMLImageElement&&n("image-load")},!0),e.addEventListener("input",()=>n("input"),!0),e.addEventListener("change",()=>n("change"),!0);let i=()=>{let a=window.getSelection(),r=a&&!a.isCollapsed&&a.rangeCount>0&&e.contains(a.getRangeAt(0).startContainer);(e.contains(document.activeElement)||r)&&n("selectionchange")};document.addEventListener("selectionchange",i),t.cleanups.push(()=>document.removeEventListener("selectionchange",i)),e.addEventListener("mouseover",a=>{let r=a.target;if(r.classList){r.classList.add("pseudo-hover");for(let o of ev(r,e))o.classList.add("pseudo-hover")}},!0),e.addEventListener("mouseout",a=>{let r=a.target;if(r.classList){r.classList.remove("pseudo-hover");for(let o of r.querySelectorAll(".pseudo-hover"))o.classList.remove("pseudo-hover")}},!0),e.addEventListener("focusin",a=>{let r=a.target;if(r.classList){r.classList.add("pseudo-focus");for(let o of ev(r,e))o.classList.add("pseudo-focus-within");try{r.matches(":focus-visible")&&r.classList.add("pseudo-focus-visible")}catch{}(r instanceof HTMLInputElement||r instanceof HTMLTextAreaElement)&&(t.caretBlinkInterval&&clearInterval(t.caretBlinkInterval),t.caretBlinkInterval=setInterval(()=>n("caret-blink"),500))}},!0),e.addEventListener("focusout",a=>{let r=a.target;r.classList&&r.classList.remove("pseudo-focus","pseudo-focus-visible");for(let o of e.querySelectorAll(".pseudo-focus-within"))o.classList.remove("pseudo-focus-within");t.caretBlinkInterval&&(clearInterval(t.caretBlinkInterval),t.caretBlinkInterval=null,n("caret-remove"))},!0),e.addEventListener("pointerdown",a=>{let r=a.target;if(r.classList){r.classList.add("pseudo-active");for(let o of ev(r,e))o.classList.add("pseudo-active")}},!0);let s=()=>{for(let a of e.querySelectorAll(".pseudo-active"))a.classList.remove("pseudo-active")};e.addEventListener("pointerup",s,!0),e.addEventListener("pointercancel",s,!0)}function ev(e,t){let n=[],i=e.parentElement;for(;i&&i!==t;)n.push(i),i=i.parentElement;return n}function IL(e){for(let t of Array.from(NL.call(e.canvas)))av(e,t)}function OL(e){let t=new ResizeObserver(()=>{e.positionHost();for(let i of e.children)e.dirty.add(i);uu(e,"ResizeObserver")});t.observe(e.canvas),e.observers.push(t);let n=new MutationObserver(i=>{let s=!1;for(let a of i){let r=a.target;for(;r&&!(r instanceof HTMLElement&&e.children.has(r));)r=r.parentNode;r&&(e.dirty.add(r),s=!0)}s&&uu(e,"MutationObserver")});n.observe(e.host,{childList:!0,subtree:!0,attributes:!0,characterData:!0}),e.observers.push(n)}function s1(e){e.rafHandle&&(cancelAnimationFrame(e.rafHandle),e.rafHandle=0),e.caretBlinkInterval&&(clearInterval(e.caretBlinkInterval),e.caretBlinkInterval=null);for(let n of e.cleanups)n();e.cleanups.length=0;for(let n of e.observers)n.disconnect();e.observers.length=0,e.dirty.clear(),e.onpaint=null;let t=["pseudo-hover","pseudo-focus","pseudo-focus-visible","pseudo-focus-within","pseudo-active"];for(let n of Array.from(e.children)){n.classList.remove(...t);for(let i of n.querySelectorAll(".pseudo-hover, .pseudo-focus, .pseudo-focus-visible, .pseudo-focus-within, .pseudo-active"))i.classList.remove(...t);i1(e,n),Node.prototype.appendChild.call(e.canvas,n)}e.host.remove()}function uu(e,t){PL&&t&&console.trace("[html-in-canvas debug] schedulePaint from:",t),!e.rafHandle&&(e.rafHandle=requestAnimationFrame(async()=>{var n;if(e.rafHandle=0,!dn.has(e.canvas))return;e.positionHost();let i=Array.from(e.dirty);if(e.dirty.clear(),i.length&&await Promise.all(i.map(BL)),!dn.has(e.canvas))return;let s=new Event("paint");s.changedElements=i;try{(n=e.onpaint)==null||n.call(e.canvas,s)}catch(a){console.error("[html-in-canvas polyfill] onpaint threw",a)}e.canvas.dispatchEvent(s)}))}async function BL(e){try{await ls.update(e)}catch(t){console.error(`[html-in-canvas polyfill] rasterize failed for ${zL(e)}:`,t instanceof Error?t.message+`
`+t.stack:t)}}function zL(e){let t=e.tagName.toLowerCase(),n=e.id?`#${e.id}`:"",i=e.getAttribute("class")||"",s=i?`.${i.trim().replace(/\s+/g,".")}`:"";return`<${t}${n}${s}>`}var Y3,Z3,ru,K3,j3,$0,nv,aL,rL,oL,hL,Hn,ou,dn,ls,cu,iv,sv,ov,lu,Ha,jb,NL,PL,r1=d1(()=>{Y3=Object.defineProperty,Z3=(e,t,n)=>t in e?Y3(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ru=(e,t,n)=>Z3(e,typeof t!="symbol"?t+"":t,n);K3=(e,...t)=>String.raw({raw:e},...t);j3=async e=>Q3(await(await fetch(e)).blob());$0=typeof location<"u"&&new URLSearchParams(location.search).has("debugPolyfillHIC"),nv=class{constructor(){ru(this,"pixelRatio",typeof window<"u"&&window.devicePixelRatio||1),ru(this,"pageStyles",""),ru(this,"entries",new Map),ru(this,"pageStylesCssPromise",null),ru(this,"svgOnlyStyles",K3`
[style*="--scroll-left"], [style*="--scroll-top"] {
    overflow: hidden !important;
}
[style*="--animation-delay"] {
    animation-delay: var(--animation-delay, 0s) !important;
}
[style*="--scroll-left"] > *, [style*="--scroll-top"] > * {
    transform: translate(var(--scroll-left, 0), var(--scroll-top, 0));
}
`)}async update(t){let n=t.clientWidth||t.offsetWidth,i=t.clientHeight||t.offsetHeight;if(n===0||i===0){let h=this.entries.get(t);return h?h.canvas:this.ensureEntry(t,1,1).canvas}let s=this.ensureEntry(t,n,i),a=Math.max(1,this.pixelRatio),r=s.canvas.width,o=s.canvas.height,l=await this.buildSvg(t,n,i,a);if(l===s.lastSvg)return $0&&console.log("[html-in-canvas debug] rasterization skipped (unchanged)"),s.canvas;if($0&&s.lastSvg){let h=s.lastSvg.split("<"),p=l.split("<"),u=[],d=Math.max(h.length,p.length);for(let v=0;v<d;v++)if(h[v]!==p[v]&&(u.push(`  - ${(h[v]||"").slice(0,120)}`),u.push(`  + ${(p[v]||"").slice(0,120)}`)),u.length>20){u.push("  ...");break}console.log(`[html-in-canvas debug] SVG changed:
`+u.join(`
`))}s.lastSvg=l;let c=await iL(l,r,o);return s.context.clearRect(0,0,r,o),s.context.drawImage(c,0,0,r,o),s.canvas}getCanvas(t){var n;return((n=this.entries.get(t))==null?void 0:n.canvas)??null}getCssSize(t){let n=this.entries.get(t);return n?{width:n.cssW,height:n.cssH}:null}setPageStyles(t){this.pageStyles=t}async getPageStylesCss(){if(!this.pageStylesCssPromise){let t=sL();this.pageStylesCssPromise=t,t.catch(()=>{this.pageStylesCssPromise===t&&(this.pageStylesCssPromise=null)})}return this.pageStylesCssPromise}invalidatePageStylesCss(){this.pageStylesCssPromise=null}cleanup(){this.entries.clear(),this.pageStylesCssPromise=null,ou.clear(),Hn&&(Hn.remove(),Hn=null)}captureDynamicStateOnClone(t,n){let i=[t,...t.querySelectorAll("*")],s=[n,...n.querySelectorAll("*")];if(i.length===s.length){for(let a=0;a<i.length;a++)uL(i[a],s[a]);fL(t,n),dL(t,n)}}ensureEntry(t,n,i){let s=Math.max(1,this.pixelRatio),a=Math.max(1,Math.ceil(n*s)),r=Math.max(1,Math.ceil(i*s)),o=this.entries.get(t);if(o)(o.canvas.width!==a||o.canvas.height!==r)&&(o.canvas.width=a,o.canvas.height=r),o.cssW=n,o.cssH=i;else{let l=document.createElement("canvas");l.width=a,l.height=r;let c=l.getContext("2d");o={canvas:l,context:c,cssW:n,cssH:i},this.entries.set(t,o)}return o}async buildSvg(t,n,i,s=1){let a=await eL(t);this.captureDynamicStateOnClone(t,a);let r=nL(t,new XMLSerializer().serializeToString(a)),o=await this.getPageStylesCss(),l=aL+`
`+o+`
`+this.pageStyles+`
`+this.svgOnlyStyles,c=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${i}" viewBox="0 0 ${n} ${i}"><style><![CDATA[${l.replace(/]]>/g,"]]]]><![CDATA[>")}]]></style><foreignObject x="0" y="0" width="100%" height="100%">${r}</foreignObject></svg>`;if($0){let h=document.getElementById("__hic-svg-debug__");h||(h=document.createElement("div"),h.id="__hic-svg-debug__",h.style.cssText="position:absolute;z-index:99999;pointer-events:none;opacity:0.3;box-sizing:border-box;margin:0;padding:0;border:none;overflow:hidden;",document.body.appendChild(h));let p=document.querySelector("canvas");if(p){let u=p.getBoundingClientRect();h.style.left=u.left+window.scrollX+"px",h.style.top=u.top+window.scrollY+"px",h.style.width=u.width+"px",h.style.height=u.height+"px"}if(!h.innerHTML){h.innerHTML=c;let u=h.querySelector("svg");u&&(u.style.width="100%",u.style.height="100%")}}return c}};aL=`
a { color: -webkit-link; text-decoration: underline; cursor: pointer; }
*.pseudo-focus-visible { outline: auto 1px -webkit-focus-ring-color; }
input.pseudo-focus-visible, textarea.pseudo-focus-visible, select.pseudo-focus-visible { outline-offset: 0; }
input[type="checkbox"].pseudo-focus-visible, input[type="radio"].pseudo-focus-visible { outline-offset: 2px; }
a.pseudo-focus-visible { outline-offset: 1px; }
@media (prefers-color-scheme: dark) {
    button.pseudo-hover, select.pseudo-hover,
    input.pseudo-hover, textarea.pseudo-hover {
        filter: brightness(1.1);
    }
    button.pseudo-active, select.pseudo-active,
    input.pseudo-active, textarea.pseudo-active {
        filter: brightness(0.9);
    }
}
@media (prefers-color-scheme: light) {
    button.pseudo-hover, select.pseudo-hover,
    input.pseudo-hover, textarea.pseudo-hover {
        filter: brightness(0.9);
    }
    button.pseudo-active, select.pseudo-active,
    input.pseudo-active, textarea.pseudo-active {
        filter: brightness(1.1);
    }
}
`,rL=/:(?:hover|focus-visible|focus-within|focus(?!-)|active)\b/g,oL=/:(?:hover|focus-visible|focus-within|focus(?!-)|active)\b/;hL=["fontFamily","fontSize","fontWeight","fontStyle","fontVariant","lineHeight","letterSpacing","wordSpacing","textIndent","textTransform","whiteSpace","wordWrap","overflowWrap","wordBreak","paddingTop","paddingRight","paddingBottom","paddingLeft","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","boxSizing","width","direction","textAlign"],Hn=null;ou=new Map;dn=new Map,ls=new nv,cu=!1;iv=[],sv=[],ov=new WeakMap,lu=null;Ha=null;jb=new Set(["mousemove","mousedown","mouseup","mouseenter","mouseleave","mouseover","mouseout","click","dblclick","contextmenu","wheel","pointerdown","pointerup","pointermove","pointerenter","pointerleave","pointerover","pointerout"]);NL=Object.getOwnPropertyDescriptor(Element.prototype,"children").get;PL=typeof location<"u"&&new URLSearchParams(location.search).has("debugPolyfillHIC")});var ye=Nr(du());var Zv=0,Pp=1,Jv=2;var kl=1,Kv=2,co=3,Pi=0,Pn=1,kn=2,Qi=0,Ka=1,uo=2,Bp=3,zp=4,Qv=5;var ta=100,jv=101,$v=102,t_=103,e_=104,n_=200,i_=201,s_=202,a_=203,zu=204,Fu=205,r_=206,o_=207,l_=208,c_=209,u_=210,h_=211,f_=212,d_=213,p_=214,Hu=0,Vu=1,Gu=2,Qa=3,ku=4,Wu=5,Xu=6,qu=7,Fp=0,m_=1,g_=2,zi=0,Hp=1,Vp=2,Gp=3,kp=4,Wp=5,Xp=6,Wl=7;var qp=300,oa=301,er=302,yh=303,xh=304,Xl=306,Yu=1e3,Zi=1001,Zu=1002,cn=1003,v_=1004;var ql=1005;var Ke=1006,Sh=1007;var la=1008;var Wn=1009,Yp=1010,Zp=1011,ho=1012,Mh=1013,Fi=1014,Hi=1015,gi=1016,bh=1017,Eh=1018,fo=1020,Jp=35902,Kp=35899,Qp=1021,jp=1022,vi=1023,Ji=1026,ca=1027,$p=1028,Th=1029,ua=1030,Ah=1031;var wh=1033,Yl=33776,Zl=33777,Jl=33778,Kl=33779,Ch=35840,Rh=35841,Lh=35842,Dh=35843,Uh=36196,Nh=37492,Ih=37496,Oh=37488,Ph=37489,Ql=37490,Bh=37491,zh=37808,Fh=37809,Hh=37810,Vh=37811,Gh=37812,kh=37813,Wh=37814,Xh=37815,qh=37816,Yh=37817,Zh=37818,Jh=37819,Kh=37820,Qh=37821,jh=36492,$h=36494,tf=36495,ef=36283,nf=36284,jl=36285,sf=36286;var vl=2300,Ju=2301,Bu=2302,Ap=2303,wp=2400,Cp=2401,Rp=2402;var __=3200;var af=0,y_=1,Ms="",vn="srgb",_l="srgb-linear",yl="linear",de="srgb";var Za=7680;var Lp=519,x_=512,S_=513,M_=514,rf=515,b_=516,E_=517,of=518,T_=519,Ku=35044;var tm="300 es",Ii=2e3,$r=2001;function U1(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function N1(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function A_(){let e=xl("canvas");return e.style.display="block",e}var bv={},to=null;function Sl(...e){let t="THREE."+e.shift();to?to("log",t,...e):console.log(t,...e)}function w_(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Pt(...e){e=w_(e);let t="THREE."+e.shift();if(to)to("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ot(...e){e=w_(e);let t="THREE."+e.shift();if(to)to("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ja(...e){let t=e.join(" ");t in bv||(bv[t]=!0,Pt(...e))}function C_(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var R_={[Hu]:Vu,[Gu]:Xu,[ku]:qu,[Qa]:Wu,[Vu]:Hu,[Xu]:Gu,[qu]:ku,[Wu]:Qa},Ki=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ev=1234567,ml=Math.PI/180,ja=180/Math.PI;function gs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[e&255]+Tn[e>>8&255]+Tn[e>>16&255]+Tn[e>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[n&63|128]+Tn[n>>8&255]+"-"+Tn[n>>16&255]+Tn[n>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function Qt(e,t,n){return Math.max(t,Math.min(n,e))}function em(e,t){return(e%t+t)%t}function I1(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function O1(e,t,n){return e!==t?(n-e)/(t-e):0}function gl(e,t,n){return(1-n)*e+n*t}function P1(e,t,n,i){return gl(e,t,1-Math.exp(-n*i))}function B1(e,t=1){return t-Math.abs(em(e,t*2)-t)}function z1(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function F1(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function H1(e,t){return e+Math.floor(Math.random()*(t-e+1))}function V1(e,t){return e+Math.random()*(t-e)}function G1(e){return e*(.5-Math.random())}function k1(e){e!==void 0&&(Ev=e);let t=Ev+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function W1(e){return e*ml}function X1(e){return e*ja}function q1(e){return(e&e-1)===0&&e!==0}function Y1(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Z1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function J1(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),h=r((t+i)/2),p=a((t-i)/2),u=r((t-i)/2),d=a((i-t)/2),v=r((i-t)/2);switch(s){case"XYX":e.set(o*h,l*p,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*p,o*c);break;case"ZXZ":e.set(l*p,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*v,l*d,o*c);break;case"YXY":e.set(l*d,o*h,l*v,o*c);break;case"ZYZ":e.set(l*v,l*d,o*h,o*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function me(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ji={DEG2RAD:ml,RAD2DEG:ja,generateUUID:gs,clamp:Qt,euclideanModulo:em,mapLinear:I1,inverseLerp:O1,lerp:gl,damp:P1,pingpong:B1,smoothstep:z1,smootherstep:F1,randInt:H1,randFloat:V1,randFloatSpread:G1,seededRandom:k1,degToRad:W1,radToDeg:X1,isPowerOfTwo:q1,ceilPowerOfTwo:Y1,floorPowerOfTwo:Z1,setQuaternionFromProperEuler:J1,normalize:me,denormalize:Ni},wt=class e{static{e.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Qt(this.x,t.x,n.x),this.y=Qt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Qt(this.x,t,n),this.y=Qt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],u=a[r+0],d=a[r+1],v=a[r+2],M=a[r+3];if(p!==M||l!==u||c!==d||h!==v){let g=l*u+c*d+h*v+p*M;g<0&&(u=-u,d=-d,v=-v,M=-M,g=-g);let f=1-o;if(g<.9995){let m=Math.acos(g),S=Math.sin(m);f=Math.sin(f*m)/S,o=Math.sin(o*m)/S,l=l*f+u*o,c=c*f+d*o,h=h*f+v*o,p=p*f+M*o}else{l=l*f+u*o,c=c*f+d*o,h=h*f+v*o,p=p*f+M*o;let m=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=m,c*=m,h*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=a[r],u=a[r+1],d=a[r+2],v=a[r+3];return t[n]=o*v+h*p+l*d-c*u,t[n+1]=l*v+h*u+c*p-o*d,t[n+2]=c*v+h*d+o*u-l*p,t[n+3]=h*v-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(a/2),u=l(i/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*h*p+c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p-u*d*v;break;case"YXZ":this._x=u*h*p+c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p+u*d*v;break;case"ZXY":this._x=u*h*p-c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p-u*d*v;break;case"ZYX":this._x=u*h*p-c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p+u*d*v;break;case"YZX":this._x=u*h*p+c*d*v,this._y=c*d*p+u*h*v,this._z=c*h*v-u*d*p,this._w=c*h*p-u*d*v;break;case"XZY":this._x=u*h*p-c*d*v,this._y=c*d*p-u*h*v,this._z=c*h*v+u*d*p,this._w=c*h*p+u*d*v;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],h=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Tv.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Tv.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),h=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*h,this.y=i+l*h+o*c-a*p,this.z=s+l*p+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Qt(this.x,t.x,n.x),this.y=Qt(this.y,t.y,n.y),this.z=Qt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Qt(this.x,t,n),this.y=Qt(this.y,t,n),this.z=Qt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ip.copy(this).projectOnVector(t),this.sub(ip)}reflect(t){return this.sub(ip.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ip=new U,Tv=new Gn,Ft=class e{static{e.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],d=i[5],v=i[8],M=s[0],g=s[3],f=s[6],m=s[1],S=s[4],_=s[7],E=s[2],A=s[5],w=s[8];return a[0]=r*M+o*m+l*E,a[3]=r*g+o*S+l*A,a[6]=r*f+o*_+l*w,a[1]=c*M+h*m+p*E,a[4]=c*g+h*S+p*A,a[7]=c*f+h*_+p*w,a[2]=u*M+d*m+v*E,a[5]=u*g+d*S+v*A,a[8]=u*f+d*_+v*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*r*h-n*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*r-o*c,u=o*l-h*a,d=c*a-r*l,v=n*p+i*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=p*M,t[1]=(s*c-h*i)*M,t[2]=(o*i-s*r)*M,t[3]=u*M,t[4]=(h*n-s*l)*M,t[5]=(s*a-o*n)*M,t[6]=d*M,t[7]=(i*l-c*n)*M,t[8]=(r*n-i*a)*M,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Ja("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sp.makeScale(t,n)),this}rotate(t){return Ja("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sp.makeRotation(-t)),this}translate(t,n){return Ja("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sp.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sp=new Ft,Av=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wv=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function K1(){let e={enabled:!0,workingColorSpace:_l,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===de&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===de&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?yl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Ja("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Ja("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[_l]:{primaries:t,whitePoint:i,transfer:yl,toXYZ:Av,fromXYZ:wv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Av,fromXYZ:wv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),e}var ee=K1();function vs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function jr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Pr,Qu=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Pr===void 0&&(Pr=xl("canvas")),Pr.width=t.width,Pr.height=t.height;let s=Pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Pr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=xl("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=vs(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(vs(n[i]/255)*255):n[i]=vs(n[i]);return{data:n,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q1=0,eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(ap(s[r].image)):a.push(ap(s[r]))}else a=ap(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function ap(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Qu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var j1=0,rp=new U,wn=class e extends Ki{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Zi,s=Zi,a=Ke,r=la,o=vi,l=Wn,c=e.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=gs(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(rp).x}get height(){return this.source.getSize(rp).y}get depth(){return this.source.getSize(rp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Pt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Pt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yu:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Zu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yu:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Zu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=qp;wn.DEFAULT_ANISOTROPY=1;var Le=class e{static{e.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],h=l[4],p=l[8],u=l[1],d=l[5],v=l[9],M=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(c+1)/2,_=(d+1)/2,E=(f+1)/2,A=(h+u)/4,w=(p+M)/4,y=(v+g)/4;return S>_&&S>E?S<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(S),s=A/i,a=w/i):_>E?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=A/s,a=y/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=w/a,s=y/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-v)*(g-v)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(p-M)/m,this.z=(u-h)/m,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Qt(this.x,t.x,n.x),this.y=Qt(this.y,t.y,n.y),this.z=Qt(this.z,t.z,n.z),this.w=Qt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Qt(this.x,t,n),this.y=Qt(this.y,t,n),this.z=Qt(this.z,t,n),this.w=Qt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ju=class extends Ki{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Le(0,0,t,n),this.scissorTest=!1,this.viewport=new Le(0,0,t,n),this.textures=[];let s={width:t,height:n,depth:i.depth},a=new wn(s),r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new eo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends ju{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ml=class extends wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $u=class extends wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ge=class e{static{e.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,h,p,u,d,v,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,h,p,u,d,v,M,g)}set(t,n,i,s,a,r,o,l,c,h,p,u,d,v,M,g){let f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=v,f[11]=M,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Br.setFromMatrixColumn(t,0).length(),a=1/Br.setFromMatrixColumn(t,1).length(),r=1/Br.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*h,d=r*p,v=o*h,M=o*p;n[0]=l*h,n[4]=-l*p,n[8]=c,n[1]=d+v*c,n[5]=u-M*c,n[9]=-o*l,n[2]=M-u*c,n[6]=v+d*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*h,d=l*p,v=c*h,M=c*p;n[0]=u+M*o,n[4]=v*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*h,n[9]=-o,n[2]=d*o-v,n[6]=M+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*h,d=l*p,v=c*h,M=c*p;n[0]=u-M*o,n[4]=-r*p,n[8]=v+d*o,n[1]=d+v*o,n[5]=r*h,n[9]=M-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*h,d=r*p,v=o*h,M=o*p;n[0]=l*h,n[4]=v*c-d,n[8]=u*c+M,n[1]=l*p,n[5]=M*c+u,n[9]=d*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,v=o*l,M=o*c;n[0]=l*h,n[4]=M-u*p,n[8]=v*p+d,n[1]=p,n[5]=r*h,n[9]=-o*h,n[2]=-c*h,n[6]=d*p+v,n[10]=u-M*p}else if(t.order==="XZY"){let u=r*l,d=r*c,v=o*l,M=o*c;n[0]=l*h,n[4]=-p,n[8]=c*h,n[1]=u*p+M,n[5]=r*h,n[9]=d*p-v,n[2]=v*p-d,n[6]=o*h,n[10]=M*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose($1,t,tE)}lookAt(t,n,i){let s=this.elements;return ti.subVectors(t,n),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Zs.crossVectors(i,ti),Zs.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Zs.crossVectors(i,ti)),Zs.normalize(),pu.crossVectors(ti,Zs),s[0]=Zs.x,s[4]=pu.x,s[8]=ti.x,s[1]=Zs.y,s[5]=pu.y,s[9]=ti.y,s[2]=Zs.z,s[6]=pu.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],d=i[13],v=i[2],M=i[6],g=i[10],f=i[14],m=i[3],S=i[7],_=i[11],E=i[15],A=s[0],w=s[4],y=s[8],T=s[12],R=s[1],L=s[5],O=s[9],W=s[13],Z=s[2],F=s[6],X=s[10],k=s[14],$=s[3],it=s[7],G=s[11],et=s[15];return a[0]=r*A+o*R+l*Z+c*$,a[4]=r*w+o*L+l*F+c*it,a[8]=r*y+o*O+l*X+c*G,a[12]=r*T+o*W+l*k+c*et,a[1]=h*A+p*R+u*Z+d*$,a[5]=h*w+p*L+u*F+d*it,a[9]=h*y+p*O+u*X+d*G,a[13]=h*T+p*W+u*k+d*et,a[2]=v*A+M*R+g*Z+f*$,a[6]=v*w+M*L+g*F+f*it,a[10]=v*y+M*O+g*X+f*G,a[14]=v*T+M*W+g*k+f*et,a[3]=m*A+S*R+_*Z+E*$,a[7]=m*w+S*L+_*F+E*it,a[11]=m*y+S*O+_*X+E*G,a[15]=m*T+S*W+_*k+E*et,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],d=t[14],v=t[3],M=t[7],g=t[11],f=t[15],m=l*d-c*u,S=o*d-c*p,_=o*u-l*p,E=r*d-c*h,A=r*u-l*h,w=r*p-o*h;return n*(M*m-g*S+f*_)-i*(v*m-g*E+f*A)+s*(v*S-M*E+f*w)-a*(v*_-M*A+g*w)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return n*(r*h-o*c)-i*(a*h-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],d=t[11],v=t[12],M=t[13],g=t[14],f=t[15],m=n*o-i*r,S=n*l-s*r,_=n*c-a*r,E=i*l-s*o,A=i*c-a*o,w=s*c-a*l,y=h*M-p*v,T=h*g-u*v,R=h*f-d*v,L=p*g-u*M,O=p*f-d*M,W=u*f-d*g,Z=m*W-S*O+_*L+E*R-A*T+w*y;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/Z;return t[0]=(o*W-l*O+c*L)*F,t[1]=(s*O-i*W-a*L)*F,t[2]=(M*w-g*A+f*E)*F,t[3]=(u*A-p*w-d*E)*F,t[4]=(l*R-r*W-c*T)*F,t[5]=(n*W-s*R+a*T)*F,t[6]=(g*_-v*w-f*S)*F,t[7]=(h*w-u*_+d*S)*F,t[8]=(r*O-o*R+c*y)*F,t[9]=(i*R-n*O-a*y)*F,t[10]=(v*A-M*_+f*m)*F,t[11]=(p*_-h*A-d*m)*F,t[12]=(o*T-r*L-l*y)*F,t[13]=(n*L-i*T+s*y)*F,t[14]=(M*S-v*E-g*m)*F,t[15]=(h*E-p*S+u*m)*F,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,h=r+r,p=o+o,u=a*c,d=a*h,v=a*p,M=r*h,g=r*p,f=o*p,m=l*c,S=l*h,_=l*p,E=i.x,A=i.y,w=i.z;return s[0]=(1-(M+f))*E,s[1]=(d+_)*E,s[2]=(v-S)*E,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(u+f))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(v+S)*w,s[9]=(g-m)*w,s[10]=(1-(u+M))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),l=Br.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Li.copy(this);let c=1/r,h=1/o,p=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=p,Li.elements[9]*=p,Li.elements[10]*=p,n.setFromRotationMatrix(Li),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Ii,l=!1){let c=this.elements,h=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),v,M;if(l)v=a/(r-a),M=r*a/(r-a);else if(o===Ii)v=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===$r)v=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ii,l=!1){let c=this.elements,h=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),v,M;if(l)v=1/(r-a),M=r/(r-a);else if(o===Ii)v=-2/(r-a),M=-(r+a)/(r-a);else if(o===$r)v=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Br=new U,Li=new ge,$1=new U(0,0,0),tE=new U(1,1,1),Zs=new U,pu=new U,ti=new U,Cv=new ge,Rv=new Gn,_s=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Cv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cv,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Rv.setFromEuler(this),this.setFromQuaternion(Rv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eE=0,Lv=new U,zr=new Gn,us=new ge,mu=new U,ll=new U,nE=new U,iE=new Gn,Dv=new U(1,0,0),Uv=new U(0,1,0),Nv=new U(0,0,1),Iv={type:"added"},sE={type:"removed"},Fr={type:"childadded",child:null},op={type:"childremoved",child:null},_n=class e extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eE++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new _s,i=new Gn,s=new U(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Ft}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return zr.setFromAxisAngle(t,n),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,n){return zr.setFromAxisAngle(t,n),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(Dv,t)}rotateY(t){return this.rotateOnAxis(Uv,t)}rotateZ(t){return this.rotateOnAxis(Nv,t)}translateOnAxis(t,n){return Lv.copy(t).applyQuaternion(this.quaternion),this.position.add(Lv.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Dv,t)}translateY(t){return this.translateOnAxis(Uv,t)}translateZ(t){return this.translateOnAxis(Nv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?mu.copy(t):mu.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(ll,mu,this.up):us.lookAt(mu,ll,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(us),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iv),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(sE),op.child=t,this.dispatchEvent(op),op.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iv),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,t,nE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,iE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),p=r(t.shapes),u=r(t.skeletons),d=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_n.DEFAULT_UP=new U(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},aE={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let M of t.hand.values()){let g=n.getJointPose(M,i),f=this._getHandJoint(c,M);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(aE)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},L_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Js={h:0,s:0,l:0},gu={h:0,s:0,l:0};function lp(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Wt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ee.workingColorSpace){return this.r=t,this.g=n,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ee.workingColorSpace){if(t=em(t,1),n=Qt(n,0,1),i=Qt(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=lp(r,a,t+1/3),this.g=lp(r,a,t),this.b=lp(r,a,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,n=vn){function i(a){a!==void 0&&parseFloat(a)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=vn){let i=L_[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ee.workingToColorSpace(An.copy(this),t),Math.round(Qt(An.r*255,0,255))*65536+Math.round(Qt(An.g*255,0,255))*256+Math.round(Qt(An.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ee.workingColorSpace){ee.workingToColorSpace(An.copy(this),n);let i=An.r,s=An.g,a=An.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=h<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=ee.workingColorSpace){return ee.workingToColorSpace(An.copy(this),n),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=vn){ee.workingToColorSpace(An.copy(this),t);let n=An.r,i=An.g,s=An.b;return t!==vn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Js),this.setHSL(Js.h+t,Js.s+n,Js.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Js),t.getHSL(gu);let i=gl(Js.h,gu.h,n),s=gl(Js.s,gu.s,n),a=gl(Js.l,gu.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Wt;Wt.NAMES=L_;var $a=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Di=new U,hs=new U,cp=new U,fs=new U,Hr=new U,Vr=new U,Ov=new U,up=new U,hp=new U,fp=new U,dp=new Le,pp=new Le,mp=new Le,ms=class e{constructor(t=new U,n=new U,i=new U){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Di.subVectors(t,n),s.cross(Di);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Di.subVectors(s,n),hs.subVectors(i,n),cp.subVectors(t,n);let r=Di.dot(Di),o=Di.dot(hs),l=Di.dot(cp),c=hs.dot(hs),h=hs.dot(cp),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,v=(r*h-o*l)*u;return a.set(1-d-v,v,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,fs.x),l.addScaledVector(r,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return dp.setScalar(0),pp.setScalar(0),mp.setScalar(0),dp.fromBufferAttribute(t,n),pp.fromBufferAttribute(t,i),mp.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(dp,a.x),r.addScaledVector(pp,a.y),r.addScaledVector(mp,a.z),r}static isFrontFacing(t,n,i,s){return Di.subVectors(i,n),hs.subVectors(t,n),Di.cross(hs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Di.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Hr.subVectors(s,i),Vr.subVectors(a,i),up.subVectors(t,i);let l=Hr.dot(up),c=Vr.dot(up);if(l<=0&&c<=0)return n.copy(i);hp.subVectors(t,s);let h=Hr.dot(hp),p=Vr.dot(hp);if(h>=0&&p<=h)return n.copy(s);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),n.copy(i).addScaledVector(Hr,r);fp.subVectors(t,a);let d=Hr.dot(fp),v=Vr.dot(fp);if(v>=0&&d<=v)return n.copy(a);let M=d*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(Vr,o);let g=h*v-d*p;if(g<=0&&p-h>=0&&d-v>=0)return Ov.subVectors(a,s),o=(p-h)/(p-h+(d-v)),n.copy(s).addScaledVector(Ov,o);let f=1/(g+M+u);return r=M*f,o=u*f,n.copy(i).addScaledVector(Hr,r).addScaledVector(Vr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ea=class{constructor(t=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Ui.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Ui.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Ui.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ui):Ui.fromBufferAttribute(a,r),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vu.copy(i.boundingBox)),vu.applyMatrix4(t.matrixWorld),this.union(vu)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cl),_u.subVectors(this.max,cl),Gr.subVectors(t.a,cl),kr.subVectors(t.b,cl),Wr.subVectors(t.c,cl),Ks.subVectors(kr,Gr),Qs.subVectors(Wr,kr),Wa.subVectors(Gr,Wr);let n=[0,-Ks.z,Ks.y,0,-Qs.z,Qs.y,0,-Wa.z,Wa.y,Ks.z,0,-Ks.x,Qs.z,0,-Qs.x,Wa.z,0,-Wa.x,-Ks.y,Ks.x,0,-Qs.y,Qs.x,0,-Wa.y,Wa.x,0];return!gp(n,Gr,kr,Wr,_u)||(n=[1,0,0,0,1,0,0,0,1],!gp(n,Gr,kr,Wr,_u))?!1:(yu.crossVectors(Ks,Qs),n=[yu.x,yu.y,yu.z],gp(n,Gr,kr,Wr,_u))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new U,new U,new U,new U,new U,new U,new U,new U],Ui=new U,vu=new ea,Gr=new U,kr=new U,Wr=new U,Ks=new U,Qs=new U,Wa=new U,cl=new U,_u=new U,yu=new U,Xa=new U;function gp(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Xa.fromArray(e,a);let o=s.x*Math.abs(Xa.x)+s.y*Math.abs(Xa.y)+s.z*Math.abs(Xa.z),l=t.dot(Xa),c=n.dot(Xa),h=i.dot(Xa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new U,xu=new wt,rE=0,Vn=class extends Ki{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rE++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Ku,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)xu.fromBufferAttribute(this,n),xu.applyMatrix3(t),this.setXY(n,xu.x,xu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix3(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix4(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyNormalMatrix(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.transformDirection(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ni(n,this.array)),n}setX(t,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ni(n,this.array)),n}setY(t,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ni(n,this.array)),n}setZ(t,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ni(n,this.array)),n}setW(t,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=me(n,this.array),i=me(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=me(n,this.array),i=me(i,this.array),s=me(s,this.array),a=me(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ku&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var bl=class extends Vn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var El=class extends Vn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var we=class extends Vn{constructor(t,n,i){super(new Float32Array(t),n,i)}},oE=new ea,ul=new U,vp=new U,so=class{constructor(t=new U,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):oE.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ul.subVectors(t,this.center);let n=ul.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ul,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ul.copy(t.center).add(vp)),this.expandByPoint(ul.copy(t.center).sub(vp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},lE=0,pi=new ge,_p=new _n,Xr=new U,ei=new ea,hl=new ea,on=new U,Cn=class e extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(U1(t)?El:bl)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ft().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,n,i){return pi.makeTranslation(t,n,i),this.applyMatrix4(pi),this}scale(t,n,i){return pi.makeScale(t,n,i),this.applyMatrix4(pi),this}lookAt(t){return _p.lookAt(t),_p.updateMatrix(),this.applyMatrix4(_p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];ei.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];hl.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(ei.min,hl.min),ei.expandByPoint(on),on.addVectors(ei.max,hl.max),ei.expandByPoint(on)):(ei.expandByPoint(hl.min),ei.expandByPoint(hl.max))}ei.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)on.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(on));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(t,c),on.add(Xr)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new U,l[y]=new U;let c=new U,h=new U,p=new U,u=new wt,d=new wt,v=new wt,M=new U,g=new U;function f(y,T,R){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,T),p.fromBufferAttribute(i,R),u.fromBufferAttribute(a,y),d.fromBufferAttribute(a,T),v.fromBufferAttribute(a,R),h.sub(c),p.sub(c),d.sub(u),v.sub(u);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(M.copy(h).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(L),g.copy(p).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(L),o[y].add(M),o[T].add(M),o[R].add(M),l[y].add(g),l[T].add(g),l[R].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let y=0,T=m.length;y<T;++y){let R=m[y],L=R.start,O=R.count;for(let W=L,Z=L+O;W<Z;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let S=new U,_=new U,E=new U,A=new U;function w(y){E.fromBufferAttribute(s,y),A.copy(E);let T=o[y];S.copy(T),S.sub(E.multiplyScalar(E.dot(T))).normalize(),_.crossVectors(A,T);let L=_.dot(l[y])<0?-1:1;r.setXYZW(y,S.x,S.y,S.z,L)}for(let y=0,T=m.length;y<T;++y){let R=m[y],L=R.start,O=R.count;for(let W=L,Z=L+O;W<Z;W+=3)w(t.getX(W+0)),w(t.getX(W+1)),w(t.getX(W+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Vn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,a=new U,r=new U,o=new U,l=new U,c=new U,h=new U,p=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),h.subVectors(r,a),p.subVectors(s,a),h.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),h.subVectors(r,a),p.subVectors(s,a),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,v=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let f=0;f<h;f++)u[v++]=c[d++]}return new Vn(u,h,p)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,p=c.length;h<p;h++){let u=c[h],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let a=t.morphAttributes;for(let c in a){let h=[],p=a[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new U,Tl=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Nn.fromBufferAttribute(this,n),Nn.applyMatrix4(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Nn.fromBufferAttribute(this,n),Nn.applyNormalMatrix(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Nn.fromBufferAttribute(this,n),Nn.transformDirection(t),this.setXYZ(n,Nn.x,Nn.y,Nn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Ni(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ni(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ni(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ni(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ni(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=me(n,this.array),i=me(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=me(n,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=me(n,this.array),i=me(i,this.array),s=me(s,this.array),a=me(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Sl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return new Vn(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Sl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cE=0,ys=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cE++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=Ka,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Fu,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Pt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Pt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ka&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zu&&(i.blendSrc=this.blendSrc),this.blendDst!==Fu&&(i.blendDst=this.blendDst),this.blendEquation!==ta&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Za&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Za&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Za&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ao=class extends ys{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,fl=new U,Yr=new U,Zr=new U,Jr=new wt,dl=new wt,D_=new ge,Su=new U,pl=new U,Mu=new U,Pv=new wt,yp=new wt,Bv=new wt,Al=class extends _n{constructor(t=new ao){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Cn;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new th(n,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Tl(i,3,0,!1)),qr.setAttribute("uv",new Tl(i,2,3,!1))}this.geometry=qr,this.material=t,this.center=new wt(.5,.5),this.count=1}raycast(t,n){t.camera===null&&Ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),D_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let r=this.center;bu(Su.set(-.5,-.5,0),Zr,r,Yr,s,a),bu(pl.set(.5,-.5,0),Zr,r,Yr,s,a),bu(Mu.set(.5,.5,0),Zr,r,Yr,s,a),Pv.set(0,0),yp.set(1,0),Bv.set(1,1);let o=t.ray.intersectTriangle(Su,pl,Mu,!1,fl);if(o===null&&(bu(pl.set(-.5,.5,0),Zr,r,Yr,s,a),yp.set(0,1),o=t.ray.intersectTriangle(Su,Mu,pl,!1,fl),o===null))return;let l=t.ray.origin.distanceTo(fl);l<t.near||l>t.far||n.push({distance:l,point:fl.clone(),uv:ms.getInterpolation(fl,Su,pl,Mu,Pv,yp,Bv,new wt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function bu(e,t,n,i,s,a){Jr.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(dl.x=a*Jr.x-s*Jr.y,dl.y=s*Jr.x+a*Jr.y):dl.copy(Jr),e.copy(t),e.x+=dl.x,e.y+=dl.y,e.applyMatrix4(D_)}var ps=new U,xp=new U,Eu=new U,js=new U,Sp=new U,Tu=new U,Mp=new U,wl=class{constructor(t=new U,n=new U(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ps.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,n),ps.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){xp.copy(t).add(n).multiplyScalar(.5),Eu.copy(n).sub(t).normalize(),js.copy(this.origin).sub(xp);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Eu),o=js.dot(this.direction),l=-js.dot(Eu),c=js.lengthSq(),h=Math.abs(1-r*r),p,u,d,v;if(h>0)if(p=r*l-o,u=r*o-l,v=a*h,p>=0)if(u>=-v)if(u<=v){let M=1/h;p*=M,u*=M,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-v?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=v?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(xp).addScaledVector(Eu,u),d}intersectSphere(t,n){ps.subVectors(t.center,this.origin);let i=ps.dot(this.direction),s=ps.dot(ps)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,n,i,s,a){Sp.subVectors(n,t),Tu.subVectors(i,t),Mp.crossVectors(Sp,Tu);let r=this.direction.dot(Mp),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;js.subVectors(this.origin,t);let l=o*this.direction.dot(Tu.crossVectors(js,Tu));if(l<0)return null;let c=o*this.direction.dot(Sp.cross(js));if(c<0||l+c>r)return null;let h=-o*js.dot(Mp);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zv=new ge,qa=new wl,Au=new so,Fv=new U,wu=new U,Cu=new U,Ru=new U,bp=new U,Lu=new U,Hv=new U,Du=new U,Fe=class extends _n{constructor(t=new Cn,n=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){Lu.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],p=a[l];h!==0&&(bp.fromBufferAttribute(p,t),r?Lu.addScaledVector(bp,h):Lu.addScaledVector(bp.sub(n),h))}n.add(Lu)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Au.copy(i.boundingSphere),Au.applyMatrix4(a),qa.copy(t.ray).recast(t.near),!(Au.containsPoint(qa.origin)===!1&&(qa.intersectSphere(Au,Fv)===null||qa.origin.distanceToSquared(Fv)>(t.far-t.near)**2))&&(zv.copy(a).invert(),qa.copy(t.ray).applyMatrix4(zv),!(i.boundingBox!==null&&qa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,qa)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,M=u.length;v<M;v++){let g=u[v],f=r[g.materialIndex],m=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=m,E=S;_<E;_+=3){let A=o.getX(_),w=o.getX(_+1),y=o.getX(_+2);s=Uu(this,f,t,i,c,h,p,A,w,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=v,f=M;g<f;g+=3){let m=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);s=Uu(this,r,t,i,c,h,p,m,S,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,M=u.length;v<M;v++){let g=u[v],f=r[g.materialIndex],m=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=m,E=S;_<E;_+=3){let A=_,w=_+1,y=_+2;s=Uu(this,f,t,i,c,h,p,A,w,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=v,f=M;g<f;g+=3){let m=g,S=g+1,_=g+2;s=Uu(this,r,t,i,c,h,p,m,S,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function uE(e,t,n,i,s,a,r,o){let l;if(t.side===Pn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Pi,o),l===null)return null;Du.copy(o),Du.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Du);return c<n.near||c>n.far?null:{distance:c,point:Du.clone(),object:e}}function Uu(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,wu),e.getVertexPosition(l,Cu),e.getVertexPosition(c,Ru);let h=uE(e,t,n,i,wu,Cu,Ru,Hv);if(h){let p=new U;ms.getBarycoord(Hv,wu,Cu,Ru,p),s&&(h.uv=ms.getInterpolatedAttribute(s,o,l,c,p,new wt)),a&&(h.uv1=ms.getInterpolatedAttribute(a,o,l,c,p,new wt)),r&&(h.normal=ms.getInterpolatedAttribute(r,o,l,c,p,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};ms.getNormal(wu,Cu,Ru,u.normal),h.face=u,h.barycoord=p}return h}var eh=class extends wn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=cn,h=cn,p,u){super(null,r,o,l,c,h,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ep=new U,hE=new U,fE=new Ft,mi=class{constructor(t=new U(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Ep.subVectors(i,n).cross(hE.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(Ep),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||fE.getNormalMatrix(t),s=this.coplanarPoint(Ep).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ya=new so,dE=new wt(.5,.5),Nu=new U,ro=class{constructor(t=new mi,n=new mi,i=new mi,s=new mi,a=new mi,r=new mi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ii,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],p=a[5],u=a[6],d=a[7],v=a[8],M=a[9],g=a[10],f=a[11],m=a[12],S=a[13],_=a[14],E=a[15];if(s[0].setComponents(c-r,d-h,f-v,E-m).normalize(),s[1].setComponents(c+r,d+h,f+v,E+m).normalize(),s[2].setComponents(c+o,d+p,f+M,E+S).normalize(),s[3].setComponents(c-o,d-p,f-M,E-S).normalize(),i)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,d-u,f-g,E-_).normalize();else if(s[4].setComponents(c-l,d-u,f-g,E-_).normalize(),n===Ii)s[5].setComponents(c+l,d+u,f+g,E+_).normalize();else if(n===$r)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ya.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ya)}intersectsSprite(t){Ya.center.set(0,0,0);let n=dE.distanceTo(t.center);return Ya.radius=.7071067811865476+n,Ya.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ya)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Nu.x=s.normal.x>0?t.max.x:t.min.x,Nu.y=s.normal.y>0?t.max.y:t.min.y,Nu.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nu)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cl=class extends wn{constructor(t=[],n=oa,i,s,a,r,o,l,c,h){super(t,n,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rl=class extends wn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ll=class extends wn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},xs=class extends wn{constructor(t,n,i=Fi,s,a,r,o=cn,l=cn,c,h=Ji,p=1){if(h!==Ji&&h!==ca)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},nh=class extends xs{constructor(t,n=Fi,i=oa,s,a,r=cn,o=cn,l,c=Ji){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dl=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},oo=class e extends Cn{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],p=[],u=0,d=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(p,2));function v(M,g,f,m,S,_,E,A,w,y,T){let R=_/w,L=E/y,O=_/2,W=E/2,Z=A/2,F=w+1,X=y+1,k=0,$=0,it=new U;for(let G=0;G<X;G++){let et=G*L-W;for(let dt=0;dt<F;dt++){let It=dt*R-O;it[M]=It*m,it[g]=et*S,it[f]=Z,c.push(it.x,it.y,it.z),it[M]=0,it[g]=0,it[f]=A>0?1:-1,h.push(it.x,it.y,it.z),p.push(dt/w),p.push(1-G/y),k+=1}}for(let G=0;G<y;G++)for(let et=0;et<w;et++){let dt=u+et+F*G,It=u+et+F*(G+1),le=u+(et+1)+F*(G+1),ie=u+(et+1)+F*G;l.push(dt,It,ie),l.push(It,le,ie),$+=6}o.addGroup(d,$,T),d+=$,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ul=class e extends Cn{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let a=[],r=[],o=[],l=[],c=new U,h=new wt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=n;p++,u+=3){let d=i+p/n*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=n;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(o,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},na=class e extends Cn{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],p=[],u=[],d=[],v=0,M=[],g=i/2,f=0;m(),r===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function m(){let _=new U,E=new U,A=0,w=(n-t)/i;for(let y=0;y<=a;y++){let T=[],R=y/a,L=R*(n-t)+t;for(let O=0;O<=s;O++){let W=O/s,Z=W*l+o,F=Math.sin(Z),X=Math.cos(Z);E.x=L*F,E.y=-R*i+g,E.z=L*X,p.push(E.x,E.y,E.z),_.set(F,w,X).normalize(),u.push(_.x,_.y,_.z),d.push(W,1-R),T.push(v++)}M.push(T)}for(let y=0;y<s;y++)for(let T=0;T<a;T++){let R=M[T][y],L=M[T+1][y],O=M[T+1][y+1],W=M[T][y+1];(t>0||T!==0)&&(h.push(R,L,W),A+=3),(n>0||T!==a-1)&&(h.push(L,O,W),A+=3)}c.addGroup(f,A,0),f+=A}function S(_){let E=v,A=new wt,w=new U,y=0,T=_===!0?t:n,R=_===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,g*R,0),u.push(0,R,0),d.push(.5,.5),v++;let L=v;for(let O=0;O<=s;O++){let Z=O/s*l+o,F=Math.cos(Z),X=Math.sin(Z);w.x=T*X,w.y=g*R,w.z=T*F,p.push(w.x,w.y,w.z),u.push(0,R,0),A.x=F*.5+.5,A.y=X*.5*R+.5,d.push(A.x,A.y),v++}for(let O=0;O<s;O++){let W=E+O,Z=L+O;_===!0?h.push(Z,Z+1,W):h.push(Z+1,Z,W),y+=3}c.addGroup(f,y,_===!0?1:2),f+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nl=class e extends na{constructor(t=1,n=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,n,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Il=class e extends Cn{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Qt(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],h=1/n,p=new U,u=new wt,d=new U,v=new U,M=new U,g=0,f=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:g=t[m+1].x-t[m].x,f=t[m+1].y-t[m].y,d.x=f*1,d.y=-g,d.z=f*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:g=t[m+1].x-t[m].x,f=t[m+1].y-t[m].y,d.x=f*1,d.y=-g,d.z=f*0,v.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(v)}for(let m=0;m<=n;m++){let S=i+m*h*s,_=Math.sin(S),E=Math.cos(S);for(let A=0;A<=t.length-1;A++){p.x=t[A].x*_,p.y=t[A].y,p.z=t[A].x*E,r.push(p.x,p.y,p.z),u.x=m/n,u.y=A/(t.length-1),o.push(u.x,u.y);let w=l[3*A+0]*_,y=l[3*A+1],T=l[3*A+0]*E;c.push(w,y,T)}}for(let m=0;m<n;m++)for(let S=0;S<t.length-1;S++){let _=S+m*t.length,E=_,A=_+t.length,w=_+t.length+1,y=_+1;a.push(E,A,y),a.push(w,y,A)}this.setIndex(a),this.setAttribute("position",new we(r,3)),this.setAttribute("uv",new we(o,2)),this.setAttribute("normal",new we(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var Ss=class e extends Cn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=t/o,u=n/l,d=[],v=[],M=[],g=[];for(let f=0;f<h;f++){let m=f*u-r;for(let S=0;S<c;S++){let _=S*p-a;v.push(_,-m,0),M.push(0,0,1),g.push(S/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){let S=m+c*f,_=m+c*(f+1),E=m+1+c*(f+1),A=m+1+c*f;d.push(S,_,A),d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new we(v,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ol=class e extends Cn{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,h=[],p=new U,u=new U,d=[],v=[],M=[],g=[];for(let f=0;f<=i;f++){let m=[],S=f/i,_=r+S*o,E=t*Math.cos(_),A=Math.sqrt(t*t-E*E),w=0;f===0&&r===0?w=.5/n:f===i&&l===Math.PI&&(w=-.5/n);for(let y=0;y<=n;y++){let T=y/n,R=s+T*a;p.x=-A*Math.cos(R),p.y=E,p.z=A*Math.sin(R),v.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),g.push(T+w,1-S),m.push(c++)}h.push(m)}for(let f=0;f<i;f++)for(let m=0;m<n;m++){let S=h[f][m+1],_=h[f][m],E=h[f+1][m],A=h[f+1][m+1];(f!==0||r>0)&&d.push(S,_,A),(f!==i-1||l<Math.PI)&&d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new we(v,3)),this.setAttribute("normal",new we(M,3)),this.setAttribute("uv",new we(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pl=class e extends Cn{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=new U,d=new U,v=new U;for(let M=0;M<=i;M++){let g=r+M/i*o;for(let f=0;f<=s;f++){let m=f/s*a;d.x=(t+n*Math.cos(g))*Math.cos(m),d.y=(t+n*Math.cos(g))*Math.sin(m),d.z=n*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(m),u.y=t*Math.sin(m),v.subVectors(d,u).normalize(),h.push(v.x,v.y,v.z),p.push(f/s),p.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){let f=(s+1)*M+g-1,m=(s+1)*(M-1)+g-1,S=(s+1)*(M-1)+g,_=(s+1)*M+g;l.push(f,m,_),l.push(m,S,_)}this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function nr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Vv(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(Vv(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Rn(e){let t={};for(let n=0;n<e.length;n++){let i=nr(e[n]);for(let s in i)t[s]=i[s]}return t}function Vv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pE(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var U_={clone:nr,merge:Rn},mE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mE,this.fragmentShader=gE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=pE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ih=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ia=class extends ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=af,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sh=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=__,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ah=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Iu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}var sa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rh=class extends sa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wp,endingEnd:wp}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Cp:a=t,o=2*n-i;break;case Rp:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cp:r=t,l=2*i-n;break;case Rp:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(i-n)/(s-n),M=v*v,g=M*v,f=-u*g+2*u*M-u*v,m=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*v+1,S=(-1-d)*g+(1.5+d)*M+.5*v,_=d*g-d*M;for(let E=0;E!==o;++E)a[E]=f*r[h+E]+m*r[c+E]+S*r[l+E]+_*r[p+E];return a}},oh=class extends sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(s-n),p=1-h;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*h;return a}},lh=class extends sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ch=class extends sa{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let v=(i-n)/(s-n),M=1-v;for(let g=0;g!==o;++g)a[g]=r[c+g]*M+r[l+g]*v;return a}let u=o*2,d=t-1;for(let v=0;v!==o;++v){let M=r[c+v],g=r[l+v],f=d*u+v*2,m=p[f],S=p[f+1],_=t*u+v*2,E=h[_],A=h[_+1],w=(i-n)/(s-n),y,T,R,L,O;for(let W=0;W<8;W++){y=w*w,T=y*w,R=1-w,L=R*R,O=L*R;let F=O*n+3*L*w*m+3*R*y*E+T*s-i;if(Math.abs(F)<1e-10)break;let X=3*L*(m-n)+6*R*w*(E-m)+3*y*(s-E);if(Math.abs(X)<1e-10)break;w=w-F/X,w=Math.max(0,Math.min(1,w))}a[v]=O*M+3*L*w*S+3*R*y*A+T*g}return a}},ni=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Iu(n,this.TimeBufferType),this.values=Iu(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Iu(t.times,Array),values:Iu(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new ch(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case vl:n=this.InterpolantFactoryMethodDiscrete;break;case Ju:n=this.InterpolantFactoryMethodLinear;break;case Bu:n=this.InterpolantFactoryMethodSmooth;break;case Ap:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vl;case this.InterpolantFactoryMethodLinear:return Ju;case this.InterpolantFactoryMethodSmooth:return Bu;case this.InterpolantFactoryMethodBezier:return Ap}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&N1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bu,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let v=0;v!==i;++v){let M=n[p+v];if(M!==n[u+v]||M!==n[d+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ju;var aa=class extends ni{constructor(t,n,i){super(t,n,i)}};aa.prototype.ValueTypeName="bool";aa.prototype.ValueBufferType=Array;aa.prototype.DefaultInterpolation=vl;aa.prototype.InterpolantFactoryMethodLinear=void 0;aa.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends ni{constructor(t,n,i,s){super(t,n,i,s)}};uh.prototype.ValueTypeName="color";var hh=class extends ni{constructor(t,n,i,s){super(t,n,i,s)}};hh.prototype.ValueTypeName="number";var fh=class extends sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(a,0,r,c-o,r,c,l);return a}},Bl=class extends ni{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new fh(this.times,this.values,this.getValueSize(),t)}};Bl.prototype.ValueTypeName="quaternion";Bl.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends ni{constructor(t,n,i){super(t,n,i)}};ra.prototype.ValueTypeName="string";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=vl;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends ni{constructor(t,n,i,s){super(t,n,i,s)}};dh.prototype.ValueTypeName="vector";var ph=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],v=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},N_=new ph,mh=class{constructor(t){this.manager=t!==void 0?t:N_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends _n{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},zl=class extends lo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},Tp=new ge,Gv=new U,kv=new U,gh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Gv.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gv),kv.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(kv),n.updateMatrixWorld(),Tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tp,n.coordinateSystem,n.reversedDepth),n.coordinateSystem===$r||n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Tp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ou=new U,Pu=new Gn,Yi=new U,Fl=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ou,Pu,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ou,Pu,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Ou,Pu,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ou,Pu,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$s=new U,Wv=new wt,Xv=new wt,ln=class extends Fl{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,n){return this.getViewBounds(t,Wv,Xv),n.subVectors(Xv,Wv)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(ml*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Dp=class extends gh{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=ja*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||n.far;(i!==n.fov||s!==n.aspect||a!==n.far)&&(n.fov=i,n.aspect=s,n.far=a,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Hl=class extends lo{constructor(t,n,i=0,s=Math.PI/3,a=0,r=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Dp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(t).uuid),n.object.shadow=this.shadow.toJSON(),n}},Up=class extends gh{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Vl=class extends lo{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Up}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},tr=class extends Fl{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Kr=-90,Qr=1,vh=class extends _n{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Kr,Qr,t,n);s.layers=this.layers,this.add(s);let a=new ln(Kr,Qr,t,n);a.layers=this.layers,this.add(a);let r=new ln(Kr,Qr,t,n);r.layers=this.layers,this.add(r);let o=new ln(Kr,Qr,t,n);o.layers=this.layers,this.add(o);let l=new ln(Kr,Qr,t,n);l.layers=this.layers,this.add(l);let c=new ln(Kr,Qr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(p,u,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},_h=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var im="\\[\\]\\.:\\/",vE=new RegExp("["+im+"]","g"),sm="[^"+im+"]",_E="[^"+im.replace("\\.","")+"]",yE=/((?:WC+[\/:])*)/.source.replace("WC",sm),xE=/(WCOD+)?/.source.replace("WCOD",_E),SE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sm),ME=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sm),bE=new RegExp("^"+yE+xE+SE+ME+"$"),EE=["material","materials","bones","map"],Np=class{constructor(t,n,i){let s=i||Ne.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ne=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vE,"")}static parseTrackName(t){let n=bE.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);EE.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Np;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WL=new Float32Array(1);var qv=new ge,Gl=class{constructor(t,n,i=0,s=1/0){this.ray=new wl(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new no,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Ot("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return qv.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qv),this}intersectObject(t,n=!0,i=[]){return Ip(t,this,i,n),i.sort(Yv),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)Ip(t[s],this,i,n);return i.sort(Yv),i}};function Yv(e,t){return e.distance-t.distance}function Ip(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)Ip(a[r],t,n,!0)}}var Op=class e{static{e.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};function am(e,t,n,i){let s=TE(i);switch(n){case Qp:return e*t;case $p:return e*t/s.components*s.byteLength;case Th:return e*t/s.components*s.byteLength;case ua:return e*t*2/s.components*s.byteLength;case Ah:return e*t*2/s.components*s.byteLength;case jp:return e*t*3/s.components*s.byteLength;case vi:return e*t*4/s.components*s.byteLength;case wh:return e*t*4/s.components*s.byteLength;case Yl:case Zl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Jl:case Kl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Rh:case Dh:return Math.max(e,16)*Math.max(t,8)/4;case Ch:case Lh:return Math.max(e,8)*Math.max(t,8)/2;case Uh:case Nh:case Oh:case Ph:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ih:case Ql:case Bh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case kh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case qh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Zh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Jh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case jh:case $h:case tf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ef:case nf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case jl:case sf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function TE(e){switch(e){case Wn:case Yp:return{byteLength:1,components:1};case ho:case Zp:case gi:return{byteLength:2,components:1};case bh:case Eh:return{byteLength:2,components:4};case Fi:case Mh:case Hi:return{byteLength:4,components:1};case Jp:case Kp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function ny(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function wE(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,h);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){let v=p[u],M=p[d];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){let M=p[d];e.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var CE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,LE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,NE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,OE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,BE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,FE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,VE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,GE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ZE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,JE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,KE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,QE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jE=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$E=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,tT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sT="gl_FragColor = linearToOutputTexel( gl_FragColor );",aT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,oT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,lT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_T=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,xT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ST=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ET=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,AT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,CT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,RT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LT=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,DT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,zT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,XT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,YT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ZT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,QT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$T=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,sA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_A=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,MA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,TA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,AA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,CA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,OA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,PA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,BA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,VA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,GA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,kA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,YA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,JA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,KA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$A=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ew=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,iw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,aw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ow=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:CE,alphahash_pars_fragment:RE,alphamap_fragment:LE,alphamap_pars_fragment:DE,alphatest_fragment:UE,alphatest_pars_fragment:NE,aomap_fragment:IE,aomap_pars_fragment:OE,batching_pars_vertex:PE,batching_vertex:BE,begin_vertex:zE,beginnormal_vertex:FE,bsdfs:HE,iridescence_fragment:VE,bumpmap_pars_fragment:GE,clipping_planes_fragment:kE,clipping_planes_pars_fragment:WE,clipping_planes_pars_vertex:XE,clipping_planes_vertex:qE,color_fragment:YE,color_pars_fragment:ZE,color_pars_vertex:JE,color_vertex:KE,common:QE,cube_uv_reflection_fragment:jE,defaultnormal_vertex:$E,displacementmap_pars_vertex:tT,displacementmap_vertex:eT,emissivemap_fragment:nT,emissivemap_pars_fragment:iT,colorspace_fragment:sT,colorspace_pars_fragment:aT,envmap_fragment:rT,envmap_common_pars_fragment:oT,envmap_pars_fragment:lT,envmap_pars_vertex:cT,envmap_physical_pars_fragment:xT,envmap_vertex:uT,fog_vertex:hT,fog_pars_vertex:fT,fog_fragment:dT,fog_pars_fragment:pT,gradientmap_pars_fragment:mT,lightmap_pars_fragment:gT,lights_lambert_fragment:vT,lights_lambert_pars_fragment:_T,lights_pars_begin:yT,lights_toon_fragment:ST,lights_toon_pars_fragment:MT,lights_phong_fragment:bT,lights_phong_pars_fragment:ET,lights_physical_fragment:TT,lights_physical_pars_fragment:AT,lights_fragment_begin:wT,lights_fragment_maps:CT,lights_fragment_end:RT,lightprobes_pars_fragment:LT,logdepthbuf_fragment:DT,logdepthbuf_pars_fragment:UT,logdepthbuf_pars_vertex:NT,logdepthbuf_vertex:IT,map_fragment:OT,map_pars_fragment:PT,map_particle_fragment:BT,map_particle_pars_fragment:zT,metalnessmap_fragment:FT,metalnessmap_pars_fragment:HT,morphinstance_vertex:VT,morphcolor_vertex:GT,morphnormal_vertex:kT,morphtarget_pars_vertex:WT,morphtarget_vertex:XT,normal_fragment_begin:qT,normal_fragment_maps:YT,normal_pars_fragment:ZT,normal_pars_vertex:JT,normal_vertex:KT,normalmap_pars_fragment:QT,clearcoat_normal_fragment_begin:jT,clearcoat_normal_fragment_maps:$T,clearcoat_pars_fragment:tA,iridescence_pars_fragment:eA,opaque_fragment:nA,packing:iA,premultiplied_alpha_fragment:sA,project_vertex:aA,dithering_fragment:rA,dithering_pars_fragment:oA,roughnessmap_fragment:lA,roughnessmap_pars_fragment:cA,shadowmap_pars_fragment:uA,shadowmap_pars_vertex:hA,shadowmap_vertex:fA,shadowmask_pars_fragment:dA,skinbase_vertex:pA,skinning_pars_vertex:mA,skinning_vertex:gA,skinnormal_vertex:vA,specularmap_fragment:_A,specularmap_pars_fragment:yA,tonemapping_fragment:xA,tonemapping_pars_fragment:SA,transmission_fragment:MA,transmission_pars_fragment:bA,uv_pars_fragment:EA,uv_pars_vertex:TA,uv_vertex:AA,worldpos_vertex:wA,background_vert:CA,background_frag:RA,backgroundCube_vert:LA,backgroundCube_frag:DA,cube_vert:UA,cube_frag:NA,depth_vert:IA,depth_frag:OA,distance_vert:PA,distance_frag:BA,equirect_vert:zA,equirect_frag:FA,linedashed_vert:HA,linedashed_frag:VA,meshbasic_vert:GA,meshbasic_frag:kA,meshlambert_vert:WA,meshlambert_frag:XA,meshmatcap_vert:qA,meshmatcap_frag:YA,meshnormal_vert:ZA,meshnormal_frag:JA,meshphong_vert:KA,meshphong_frag:QA,meshphysical_vert:jA,meshphysical_frag:$A,meshtoon_vert:tw,meshtoon_frag:ew,points_vert:nw,points_frag:iw,shadow_vert:sw,shadow_frag:aw,sprite_vert:rw,sprite_frag:ow},_t={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},ts={basic:{uniforms:Rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Rn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Rn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Rn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Rn([_t.points,_t.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Rn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Rn([_t.common,_t.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Rn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Rn([_t.sprite,_t.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:Rn([_t.common,_t.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:Rn([_t.lights,_t.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ts.physical={uniforms:Rn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var lf={r:0,b:0,g:0},lw=new ge,iy=new Ft;iy.set(-1,0,0,0,1,0,0,0,1);function cw(e,t,n,i,s,a){let r=new Wt(0),o=s===!0?0:1,l,c,h=null,p=0,u=null;function d(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){let _=m.backgroundBlurriness>0;S=t.get(S,_)}return S}function v(m){let S=!1,_=d(m);_===null?g(r,o):_&&_.isColor&&(g(_,1),S=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,S){let _=d(S);_&&(_.isCubeTexture||_.mapping===Xl)?(c===void 0&&(c=new Fe(new oo(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:nr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lw.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(iy),c.material.toneMapped=ee.getTransfer(_.colorSpace)!==de,(h!==_||p!==_.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Fe(new Ss(2,2),new On({name:"BackgroundMaterial",uniforms:nr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ee.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,S){m.getRGB(lf,nm(e)),n.buffers.color.setClear(lf.r,lf.g,lf.b,S,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,S=1){r.set(m),o=S,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:v,addToRenderList:M,dispose:f}}function uw(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(L,O,W,Z,F){let X=!1,k=p(L,Z,W,O);a!==k&&(a=k,c(a.object)),X=d(L,Z,W,F),X&&v(L,Z,W,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,_(L,O,W,Z),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function h(L){return e.deleteVertexArray(L)}function p(L,O,W,Z){let F=Z.wireframe===!0,X=i[O.id];X===void 0&&(X={},i[O.id]=X);let k=L.isInstancedMesh===!0?L.id:0,$=X[k];$===void 0&&($={},X[k]=$);let it=$[W.id];it===void 0&&(it={},$[W.id]=it);let G=it[F];return G===void 0&&(G=u(l()),it[F]=G),G}function u(L){let O=[],W=[],Z=[];for(let F=0;F<n;F++)O[F]=0,W[F]=0,Z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:Z,object:L,attributes:{},index:null}}function d(L,O,W,Z){let F=a.attributes,X=O.attributes,k=0,$=W.getAttributes();for(let it in $)if($[it].location>=0){let et=F[it],dt=X[it];if(dt===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),et===void 0||et.attribute!==dt||dt&&et.data!==dt.data)return!0;k++}return a.attributesNum!==k||a.index!==Z}function v(L,O,W,Z){let F={},X=O.attributes,k=0,$=W.getAttributes();for(let it in $)if($[it].location>=0){let et=X[it];et===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(et=L.instanceColor));let dt={};dt.attribute=et,et&&et.data&&(dt.data=et.data),F[it]=dt,k++}a.attributes=F,a.attributesNum=k,a.index=Z}function M(){let L=a.newAttributes;for(let O=0,W=L.length;O<W;O++)L[O]=0}function g(L){f(L,0)}function f(L,O){let W=a.newAttributes,Z=a.enabledAttributes,F=a.attributeDivisors;W[L]=1,Z[L]===0&&(e.enableVertexAttribArray(L),Z[L]=1),F[L]!==O&&(e.vertexAttribDivisor(L,O),F[L]=O)}function m(){let L=a.newAttributes,O=a.enabledAttributes;for(let W=0,Z=O.length;W<Z;W++)O[W]!==L[W]&&(e.disableVertexAttribArray(W),O[W]=0)}function S(L,O,W,Z,F,X,k){k===!0?e.vertexAttribIPointer(L,O,W,F,X):e.vertexAttribPointer(L,O,W,Z,F,X)}function _(L,O,W,Z){M();let F=Z.attributes,X=W.getAttributes(),k=O.defaultAttributeValues;for(let $ in X){let it=X[$];if(it.location>=0){let G=F[$];if(G===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){let et=G.normalized,dt=G.itemSize,It=t.get(G);if(It===void 0)continue;let le=It.buffer,ie=It.type,Q=It.bytesPerElement,ot=ie===e.INT||ie===e.UNSIGNED_INT||G.gpuType===Mh;if(G.isInterleavedBufferAttribute){let nt=G.data,Rt=nt.stride,Ut=G.offset;if(nt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<it.locationSize;Dt++)f(it.location+Dt,nt.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Dt=0;Dt<it.locationSize;Dt++)g(it.location+Dt);e.bindBuffer(e.ARRAY_BUFFER,le);for(let Dt=0;Dt<it.locationSize;Dt++)S(it.location+Dt,dt/it.locationSize,ie,et,Rt*Q,(Ut+dt/it.locationSize*Dt)*Q,ot)}else{if(G.isInstancedBufferAttribute){for(let nt=0;nt<it.locationSize;nt++)f(it.location+nt,G.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let nt=0;nt<it.locationSize;nt++)g(it.location+nt);e.bindBuffer(e.ARRAY_BUFFER,le);for(let nt=0;nt<it.locationSize;nt++)S(it.location+nt,dt/it.locationSize,ie,et,dt*Q,dt/it.locationSize*nt*Q,ot)}}else if(k!==void 0){let et=k[$];if(et!==void 0)switch(et.length){case 2:e.vertexAttrib2fv(it.location,et);break;case 3:e.vertexAttrib3fv(it.location,et);break;case 4:e.vertexAttrib4fv(it.location,et);break;default:e.vertexAttrib1fv(it.location,et)}}}}m()}function E(){T();for(let L in i){let O=i[L];for(let W in O){let Z=O[W];for(let F in Z){let X=Z[F];for(let k in X)h(X[k].object),delete X[k];delete Z[F]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let W in O){let Z=O[W];for(let F in Z){let X=Z[F];for(let k in X)h(X[k].object),delete X[k];delete Z[F]}}delete i[L.id]}function w(L){for(let O in i){let W=i[O];for(let Z in W){let F=W[Z];if(F[L.id]===void 0)continue;let X=F[L.id];for(let k in X)h(X[k].object),delete X[k];delete F[L.id]}}}function y(L){for(let O in i){let W=i[O],Z=L.isInstancedMesh===!0?L.id:0,F=W[Z];if(F!==void 0){for(let X in F){let k=F[X];for(let $ in k)h(k[$].object),delete k[$];delete F[X]}delete W[Z],Object.keys(W).length===0&&delete i[O]}}}function T(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function hw(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,h){h!==0&&(e.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function fw(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==vi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let y=w===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Wn&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Hi&&!y)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control");n.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:_,maxSamples:E,samples:A}}function dw(e){let t=this,n=null,i=0,s=!1,a=!1,r=new mi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=h(p,u,0)},this.setState=function(p,u,d){let v=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,f=e.get(p);if(!s||v===null||v.length===0||a&&!g)a?h(null):c();else{let m=a?0:i,S=m*4,_=f.clippingState||null;l.value=_,_=h(v,u,S,d);for(let E=0;E!==S;++E)_[E]=n[E];f.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,u,d,v){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,v!==!0||g===null){let f=d+M*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,_=d;S!==M;++S,_+=4)r.copy(p[S]).applyMatrix4(m,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var ha=4,I_=[.125,.215,.35,.446,.526,.582],ir=20,pw=256,$l=new tr,O_=new Wt,rm=null,om=0,lm=0,cm=!1,mw=new U,uf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=mw}=a;rm=this._renderer.getRenderTarget(),om=this._renderer.getActiveCubeFace(),lm=this._renderer.getActiveMipmapLevel(),cm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=z_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(rm,om,lm),this._renderer.xr.enabled=cm,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===oa||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rm=this._renderer.getRenderTarget(),om=this._renderer.getActiveCubeFace(),lm=this._renderer.getActiveMipmapLevel(),cm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:gi,format:vi,colorSpace:_l,depthBuffer:!1},s=P_(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P_(t,n,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=gw(a)),this._blurMaterial=_w(a,t,n),this._ggxMaterial=vw(a,t,n)}return s}_compileMaterial(t){let n=new Fe(new Cn,t);this._renderer.compile(n,$l)}_sceneToCubeUV(t,n,i,s,a){let l=new ln(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,d=p.toneMapping;p.getClearColor(O_),p.toneMapping=zi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Fe(new oo,new Bi({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,g=M.material,f=!1,m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,f=!0):(g.color.copy(O_),f=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(l.up.set(0,c[S],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[S],a.y,a.z)):_===1?(l.up.set(0,0,c[S]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[S],a.z)):(l.up.set(0,c[S],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[S]));let E=this._cubeSize;po(s,_*E,S>2?E:0,E,E),p.setRenderTarget(s),f&&p.render(M,l),p.render(t,l)}p.toneMapping=d,p.autoClear=u,t.background=m}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===oa||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=z_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B_());let a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;po(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,$l)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);n.autoClear=i}_applyGGXFilter(t,n,i){let s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;let l=r.uniforms,c=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),p=Math.sqrt(c*c-h*h),u=0+c*1.25,d=p*u,{_lodMax:v}=this,M=this._sizeLods[i],g=3*M*(i>v-ha?i-v+ha:0),f=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=v-n,po(a,g,f,3*M,2*M),s.setRenderTarget(a),s.render(o,$l),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=v-i,po(t,g,f,3*M,2*M),s.setRenderTarget(t),s.render(o,$l)}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Ot("blur direction must be either latitudinal or longitudinal!");let h=3,p=this._lodMeshes[s];p.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*ir-1),M=a/v,g=isFinite(a)?1+Math.floor(h*M):ir;g>ir&&Pt(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ir}`);let f=[],m=0;for(let w=0;w<ir;++w){let y=w/M,T=Math.exp(-y*y/2);f.push(T),w===0?m+=T:w<g&&(m+=2*T)}for(let w=0;w<f.length;w++)f[w]=f[w]/m;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:S}=this;u.dTheta.value=v,u.mipInt.value=S-i;let _=this._sizeLods[s],E=3*_*(s>S-ha?s-S+ha:0),A=4*(this._cubeSize-_);po(n,E,A,3*_,2*_),l.setRenderTarget(n),l.render(p,$l)}};function gw(e){let t=[],n=[],i=[],s=e,a=e-ha+1+I_.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let l=1/o;r>e-ha?l=I_[r-e+ha-1]:r===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,p=1+c,u=[h,h,p,h,p,p,h,h,p,p,h,p],d=6,v=6,M=3,g=2,f=1,m=new Float32Array(M*v*d),S=new Float32Array(g*v*d),_=new Float32Array(f*v*d);for(let A=0;A<d;A++){let w=A%3*2/3-1,y=A>2?0:-1,T=[w,y,0,w+2/3,y,0,w+2/3,y+1,0,w,y,0,w+2/3,y+1,0,w,y+1,0];m.set(T,M*v*A),S.set(u,g*v*A);let R=[A,A,A,A,A,A];_.set(R,f*v*A)}let E=new Cn;E.setAttribute("position",new Vn(m,M)),E.setAttribute("uv",new Vn(S,g)),E.setAttribute("faceIndex",new Vn(_,f)),i.push(new Fe(E,null)),s>ha&&s--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function P_(e,t,n){let i=new In(e,t,n);return i.texture.mapping=Xl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function po(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function vw(e,t,n){return new On({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:pw,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:df(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function _w(e,t,n){let i=new Float32Array(ir),s=new U(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function B_(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function z_(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function df(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var hf=class extends In{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Cl(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new oo(5,5,5),a=new On({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Qi});a.uniforms.tEquirect.value=n;let r=new Fe(s,a),o=n.minFilter;return n.minFilter===la&&(n.minFilter=Ke),new vh(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}};function yw(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){let d=u.mapping;if(d===yh||d===xh)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let M=new hf(v.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){let d=u.mapping,v=d===yh||d===xh,M=d===oa||d===er;if(v||M){let g=n.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new uf(e)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let m=u.image;return v&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new uf(e)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===yh?u.mapping=oa:d===xh&&(u.mapping=er),u}function l(u){let d=0,v=6;for(let M=0;M<v;M++)u[M]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function xw(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Ja("WebGLRenderer: "+i+" extension not supported."),s}}}function Sw(e,t,n,i){let s={},a=new WeakMap;function r(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",r),delete s[u.id];let d=a.get(u);d&&(t.remove(d),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(p,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,n.memory.geometries++),u}function l(p){let u=p.attributes;for(let d in u)t.update(u[d],e.ARRAY_BUFFER)}function c(p){let u=[],d=p.index,v=p.attributes.position,M=0;if(v===void 0)return;if(d!==null){let m=d.array;M=d.version;for(let S=0,_=m.length;S<_;S+=3){let E=m[S+0],A=m[S+1],w=m[S+2];u.push(E,A,A,w,w,E)}}else{let m=v.array;M=v.version;for(let S=0,_=m.length/3-1;S<_;S+=3){let E=S+0,A=S+1,w=S+2;u.push(E,A,A,w,w,E)}}let g=new(v.count>=65535?El:bl)(u,1);g.version=M;let f=a.get(p);f&&t.remove(f),a.set(p,g)}function h(p){let u=a.get(p);if(u){let d=p.index;d!==null&&u.version<d.version&&c(p)}else c(p);return a.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function Mw(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,a,p*r,d),n.update(u,i,d))}function h(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,d);let M=0;for(let g=0;g<d;g++)M+=u[g];n.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bw(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Ot("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Ew(e,t,n){let i=new WeakMap,s=new Le;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==p){let T=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],S=0;d===!0&&(S=1),v===!0&&(S=2),M===!0&&(S=3);let _=o.attributes.position.count*S,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*E*4*p),w=new Ml(A,_,E,p);w.type=Hi,w.needsUpdate=!0;let y=S*4;for(let R=0;R<p;R++){let L=g[R],O=f[R],W=m[R],Z=_*E*4*R;for(let F=0;F<L.count;F++){let X=F*y;d===!0&&(s.fromBufferAttribute(L,F),A[Z+X+0]=s.x,A[Z+X+1]=s.y,A[Z+X+2]=s.z,A[Z+X+3]=0),v===!0&&(s.fromBufferAttribute(O,F),A[Z+X+4]=s.x,A[Z+X+5]=s.y,A[Z+X+6]=s.z,A[Z+X+7]=0),M===!0&&(s.fromBufferAttribute(W,F),A[Z+X+8]=s.x,A[Z+X+9]=s.y,A[Z+X+10]=s.z,A[Z+X+11]=W.itemSize===4?s.w:1)}}u={count:p,texture:w,size:new wt(_,E)},i.set(o,u),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function Tw(e,t,n,i,s){let a=new WeakMap;function r(c){let h=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:o}}var Aw={[Hp]:"LINEAR_TONE_MAPPING",[Vp]:"REINHARD_TONE_MAPPING",[Gp]:"CINEON_TONE_MAPPING",[kp]:"ACES_FILMIC_TONE_MAPPING",[Xp]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Wp]:"CUSTOM_TONE_MAPPING"};function ww(e,t,n,i,s,a){let r=new In(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,depthTexture:s?new xs(t,n):void 0}),o=new In(t,n,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Cn;l.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new we([0,2,0,0,2,0],2));let c=new ih({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Fe(l,c),p=new tr(-1,1,1,-1,0,1),u=null,d=null,v=!1,M,g=null,f=[],m=!1;this.setSize=function(S,_){r.setSize(S,_),o.setSize(S,_);for(let E=0;E<f.length;E++){let A=f[E];A.setSize&&A.setSize(S,_)}},this.setEffects=function(S){f=S,m=f.length>0&&f[0].isRenderPass===!0;let _=r.width,E=r.height;for(let A=0;A<f.length;A++){let w=f[A];w.setSize&&w.setSize(_,E)}},this.begin=function(S,_){if(v||S.toneMapping===zi&&f.length===0)return!1;if(g=_,_!==null){let E=_.width,A=_.height;(r.width!==E||r.height!==A)&&this.setSize(E,A)}return m===!1&&S.setRenderTarget(r),M=S.toneMapping,S.toneMapping=zi,!0},this.hasRenderPass=function(){return m},this.end=function(S,_){S.toneMapping=M,v=!0;let E=r,A=o;for(let w=0;w<f.length;w++){let y=f[w];if(y.enabled!==!1&&(y.render(S,A,E,_),y.needsSwap!==!1)){let T=E;E=A,A=T}}if(u!==S.outputColorSpace||d!==S.toneMapping){u=S.outputColorSpace,d=S.toneMapping,c.defines={},ee.getTransfer(u)===de&&(c.defines.SRGB_TRANSFER="");let w=Aw[d];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(g),S.render(h,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),o.dispose(),l.dispose(),c.dispose()}}var sy=new wn,fm=new xs(1,1),ay=new Ml,ry=new $u,oy=new Cl,F_=[],H_=[],V_=new Float32Array(16),G_=new Float32Array(9),k_=new Float32Array(4);function go(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=F_[s];if(a===void 0&&(a=new Float32Array(s),F_[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function sn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function pf(e,t){let n=H_[t];n===void 0&&(n=new Int32Array(t),H_[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Cw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Rw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2fv(this.addr,t),sn(n,t)}}function Lw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nn(n,t))return;e.uniform3fv(this.addr,t),sn(n,t)}}function Dw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4fv(this.addr,t),sn(n,t)}}function Uw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;k_.set(i),e.uniformMatrix2fv(this.addr,!1,k_),sn(n,i)}}function Nw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;G_.set(i),e.uniformMatrix3fv(this.addr,!1,G_),sn(n,i)}}function Iw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;V_.set(i),e.uniformMatrix4fv(this.addr,!1,V_),sn(n,i)}}function Ow(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Pw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2iv(this.addr,t),sn(n,t)}}function Bw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3iv(this.addr,t),sn(n,t)}}function zw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4iv(this.addr,t),sn(n,t)}}function Fw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Hw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),sn(n,t)}}function Vw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),sn(n,t)}}function Gw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),sn(n,t)}}function kw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(fm.compareFunction=n.isReversedDepthBuffer()?of:rf,a=fm):a=sy,n.setTexture2D(t||a,s)}function Ww(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||ry,s)}function Xw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||oy,s)}function qw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||ay,s)}function Yw(e){switch(e){case 5126:return Cw;case 35664:return Rw;case 35665:return Lw;case 35666:return Dw;case 35674:return Uw;case 35675:return Nw;case 35676:return Iw;case 5124:case 35670:return Ow;case 35667:case 35671:return Pw;case 35668:case 35672:return Bw;case 35669:case 35673:return zw;case 5125:return Fw;case 36294:return Hw;case 36295:return Vw;case 36296:return Gw;case 35678:case 36198:case 36298:case 36306:case 35682:return kw;case 35679:case 36299:case 36307:return Ww;case 35680:case 36300:case 36308:case 36293:return Xw;case 36289:case 36303:case 36311:case 36292:return qw}}function Zw(e,t){e.uniform1fv(this.addr,t)}function Jw(e,t){let n=go(t,this.size,2);e.uniform2fv(this.addr,n)}function Kw(e,t){let n=go(t,this.size,3);e.uniform3fv(this.addr,n)}function Qw(e,t){let n=go(t,this.size,4);e.uniform4fv(this.addr,n)}function jw(e,t){let n=go(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $w(e,t){let n=go(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function tC(e,t){let n=go(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function eC(e,t){e.uniform1iv(this.addr,t)}function nC(e,t){e.uniform2iv(this.addr,t)}function iC(e,t){e.uniform3iv(this.addr,t)}function sC(e,t){e.uniform4iv(this.addr,t)}function aC(e,t){e.uniform1uiv(this.addr,t)}function rC(e,t){e.uniform2uiv(this.addr,t)}function oC(e,t){e.uniform3uiv(this.addr,t)}function lC(e,t){e.uniform4uiv(this.addr,t)}function cC(e,t,n){let i=this.cache,s=t.length,a=pf(n,s);nn(i,a)||(e.uniform1iv(this.addr,a),sn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=fm:r=sy;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function uC(e,t,n){let i=this.cache,s=t.length,a=pf(n,s);nn(i,a)||(e.uniform1iv(this.addr,a),sn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||ry,a[r])}function hC(e,t,n){let i=this.cache,s=t.length,a=pf(n,s);nn(i,a)||(e.uniform1iv(this.addr,a),sn(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||oy,a[r])}function fC(e,t,n){let i=this.cache,s=t.length,a=pf(n,s);nn(i,a)||(e.uniform1iv(this.addr,a),sn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||ay,a[r])}function dC(e){switch(e){case 5126:return Zw;case 35664:return Jw;case 35665:return Kw;case 35666:return Qw;case 35674:return jw;case 35675:return $w;case 35676:return tC;case 5124:case 35670:return eC;case 35667:case 35671:return nC;case 35668:case 35672:return iC;case 35669:case 35673:return sC;case 5125:return aC;case 36294:return rC;case 36295:return oC;case 36296:return lC;case 35678:case 36198:case 36298:case 36306:case 35682:return cC;case 35679:case 36299:case 36307:return uC;case 35680:case 36300:case 36308:case 36293:return hC;case 36289:case 36303:case 36311:case 36292:return fC}}var dm=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Yw(n.type)}},pm=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=dC(n.type)}},mm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},um=/(\w+)(\])?(\[|\.)?/g;function W_(e,t){e.seq.push(t),e.map[t.id]=t}function pC(e,t,n){let i=e.name,s=i.length;for(um.lastIndex=0;;){let a=um.exec(i),r=um.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){W_(n,c===void 0?new dm(o,e,t):new pm(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new mm(o),W_(n,p)),n=p}}}var mo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);pC(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function X_(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var mC=37297,gC=0;function vC(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var q_=new Ft;function _C(e){ee._getMatrix(q_,ee.workingColorSpace,e);let t=`mat3( ${q_.elements.map(n=>n.toFixed(4))} )`;switch(ee.getTransfer(e)){case yl:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Y_(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+vC(e.getShaderSource(t),o)}else return a}function yC(e,t){let n=_C(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var xC={[Hp]:"Linear",[Vp]:"Reinhard",[Gp]:"Cineon",[kp]:"ACESFilmic",[Xp]:"AgX",[Wl]:"Neutral",[Wp]:"Custom"};function SC(e,t){let n=xC[t];return n===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var cf=new U;function MC(){ee.getLuminanceCoefficients(cf);let e=cf.x.toFixed(4),t=cf.y.toFixed(4),n=cf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)}function EC(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function TC(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function ec(e){return e!==""}function Z_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function J_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var AC=/^[ \t]*#include +<([\w\d./]+)>/gm;function gm(e){return e.replace(AC,CC)}var wC=new Map;function CC(e,t){let n=Zt[t];if(n===void 0){let i=wC.get(t);if(i!==void 0)n=Zt[i],Pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return gm(n)}var RC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K_(e){return e.replace(RC,LC)}function LC(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Q_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var DC={[kl]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function UC(e){return DC[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var NC={[oa]:"ENVMAP_TYPE_CUBE",[er]:"ENVMAP_TYPE_CUBE",[Xl]:"ENVMAP_TYPE_CUBE_UV"};function IC(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":NC[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var OC={[er]:"ENVMAP_MODE_REFRACTION"};function PC(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":OC[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BC={[Fp]:"ENVMAP_BLENDING_MULTIPLY",[m_]:"ENVMAP_BLENDING_MIX",[g_]:"ENVMAP_BLENDING_ADD"};function zC(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":BC[e.combine]||"ENVMAP_BLENDING_NONE"}function FC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function HC(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=UC(n),c=IC(n),h=PC(n),p=zC(n),u=FC(n),d=bC(n),v=EC(a),M=s.createProgram(),g,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ec).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(ec).join(`
`),f.length>0&&(f+=`
`)):(g=[Q_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),f=[Q_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==zi?"#define TONE_MAPPING":"",n.toneMapping!==zi?Zt.tonemapping_pars_fragment:"",n.toneMapping!==zi?SC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,yC("linearToOutputTexel",n.outputColorSpace),MC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ec).join(`
`)),r=gm(r),r=Z_(r,n),r=J_(r,n),o=gm(o),o=Z_(o,n),o=J_(o,n),r=K_(r),o=K_(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",n.glslVersion===tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=m+g+r,_=m+f+o,E=X_(s,s.VERTEX_SHADER,S),A=X_(s,s.FRAGMENT_SHADER,_);s.attachShader(M,E),s.attachShader(M,A),n.index0AttributeName!==void 0?s.bindAttribLocation(M,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function w(L){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(M)||"",W=s.getShaderInfoLog(E)||"",Z=s.getShaderInfoLog(A)||"",F=O.trim(),X=W.trim(),k=Z.trim(),$=!0,it=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,M,E,A);else{let G=Y_(s,E,"vertex"),et=Y_(s,A,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+G+`
`+et)}else F!==""?Pt("WebGLProgram: Program Info Log:",F):(X===""||k==="")&&(it=!1);it&&(L.diagnostics={runnable:$,programLog:F,vertexShader:{log:X,prefix:g},fragmentShader:{log:k,prefix:f}})}s.deleteShader(E),s.deleteShader(A),y=new mo(s,M),T=TC(s,M)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(M,mC)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=gC++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=A,this}var VC=0,vm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new _m(t),n.set(t,i)),i}},_m=class{constructor(t){this.id=VC++,this.code=t,this.usedTimes=0}};function GC(e){return e===ua||e===Ql||e===jl}function kC(e,t,n,i,s,a){let r=new no,o=new vm,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function M(y,T,R,L,O,W){let Z=L.fog,F=O.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=t.get(y.envMap||X,k),it=$&&$.mapping===Xl?$.image.height:null,G=d[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&Pt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=et!==void 0?et.length:0,It=0;F.morphAttributes.position!==void 0&&(It=1),F.morphAttributes.normal!==void 0&&(It=2),F.morphAttributes.color!==void 0&&(It=3);let le,ie,Q,ot;if(G){let St=ts[G];le=St.vertexShader,ie=St.fragmentShader}else{le=y.vertexShader,ie=y.fragmentShader;let St=o.getVertexShaderStage(y),Re=o.getFragmentShaderStage(y);o.update(y,St,Re),Q=St.id,ot=Re.id}let nt=e.getRenderTarget(),Rt=e.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Dt=O.isBatchedMesh===!0,xe=!!y.map,qt=!!y.matcap,ce=!!$,Jt=!!y.aoMap,Vt=!!y.lightMap,Te=!!y.bumpMap&&y.wireframe===!1,We=!!y.normalMap,Ze=!!y.displacementMap,ae=!!y.emissiveMap,Ht=!!y.metalnessMap,Ae=!!y.roughnessMap,N=y.anisotropy>0,Xe=y.clearcoat>0,re=y.dispersion>0,C=y.iridescence>0,x=y.sheen>0,P=y.transmission>0,z=N&&!!y.anisotropyMap,q=Xe&&!!y.clearcoatMap,at=Xe&&!!y.clearcoatNormalMap,lt=Xe&&!!y.clearcoatRoughnessMap,Y=C&&!!y.iridescenceMap,K=C&&!!y.iridescenceThicknessMap,ft=x&&!!y.sheenColorMap,Tt=x&&!!y.sheenRoughnessMap,ut=!!y.specularMap,ht=!!y.specularColorMap,Ct=!!y.specularIntensityMap,Lt=P&&!!y.transmissionMap,Nt=P&&!!y.thicknessMap,D=!!y.gradientMap,st=!!y.alphaMap,J=y.alphaTest>0,rt=!!y.alphaHash,gt=!!y.extensions,tt=zi;y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(tt=e.toneMapping);let xt={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:ie,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,outputColorSpace:nt===null?e.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:xe,matcap:qt,envMap:ce,envMapMode:ce&&$.mapping,envMapCubeUVHeight:it,aoMap:Jt,lightMap:Vt,bumpMap:Te,normalMap:We,displacementMap:Ze,emissiveMap:ae,normalMapObjectSpace:We&&y.normalMapType===y_,normalMapTangentSpace:We&&y.normalMapType===af,packedNormalMap:We&&y.normalMapType===af&&GC(y.normalMap.format),metalnessMap:Ht,roughnessMap:Ae,anisotropy:N,anisotropyMap:z,clearcoat:Xe,clearcoatMap:q,clearcoatNormalMap:at,clearcoatRoughnessMap:lt,dispersion:re,iridescence:C,iridescenceMap:Y,iridescenceThicknessMap:K,sheen:x,sheenColorMap:ft,sheenRoughnessMap:Tt,specularMap:ut,specularColorMap:ht,specularIntensityMap:Ct,transmission:P,transmissionMap:Lt,thicknessMap:Nt,gradientMap:D,opaque:y.transparent===!1&&y.blending===Ka&&y.alphaToCoverage===!1,alphaMap:st,alphaTest:J,alphaHash:rt,combine:y.combine,mapUv:xe&&v(y.map.channel),aoMapUv:Jt&&v(y.aoMap.channel),lightMapUv:Vt&&v(y.lightMap.channel),bumpMapUv:Te&&v(y.bumpMap.channel),normalMapUv:We&&v(y.normalMap.channel),displacementMapUv:Ze&&v(y.displacementMap.channel),emissiveMapUv:ae&&v(y.emissiveMap.channel),metalnessMapUv:Ht&&v(y.metalnessMap.channel),roughnessMapUv:Ae&&v(y.roughnessMap.channel),anisotropyMapUv:z&&v(y.anisotropyMap.channel),clearcoatMapUv:q&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:K&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(y.sheenRoughnessMap.channel),specularMapUv:ut&&v(y.specularMap.channel),specularColorMapUv:ht&&v(y.specularColorMap.channel),specularIntensityMapUv:Ct&&v(y.specularIntensityMap.channel),transmissionMapUv:Lt&&v(y.transmissionMap.channel),thicknessMapUv:Nt&&v(y.thicknessMap.channel),alphaMapUv:st&&v(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(We||N),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(xe||st),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&We===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:It,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:tt,decodeVideoTexture:xe&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:ae&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kn,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:gt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&y.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function g(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)T.push(R),T.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(f(T,y),m(T,y),T.push(e.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function f(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function S(y){let T=d[y.type],R;if(T){let L=ts[T];R=U_.clone(L.uniforms)}else R=y.uniforms;return R}function _(y,T){let R=h.get(T);return R!==void 0?++R.usedTimes:(R=new HC(e,T,y,s),c.push(R),h.set(T,R)),R}function E(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:S,acquireProgram:_,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:w}}function WC(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function XC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function j_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function $_(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,M,g,f){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:v,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:f},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=v,m.materialVariant=r(u),m.groupOrder=M,m.renderOrder=u.renderOrder,m.z=g,m.group=f),t++,m}function l(u,d,v,M,g,f){let m=o(u,d,v,M,g,f);v.transmission>0?i.push(m):v.transparent===!0?s.push(m):n.push(m)}function c(u,d,v,M,g,f){let m=o(u,d,v,M,g,f);v.transmission>0?i.unshift(m):v.transparent===!0?s.unshift(m):n.unshift(m)}function h(u,d,v){n.length>1&&n.sort(u||XC),i.length>1&&i.sort(d||j_),s.length>1&&s.sort(d||j_),v&&(n.reverse(),i.reverse(),s.reverse())}function p(){for(let u=t,d=e.length;u<d;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:h}}function qC(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new $_,e.set(i,[r])):s>=a.length?(r=new $_,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function YC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new U,color:new Wt};break;case"SpotLight":n={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":n={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function ZC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var JC=0;function KC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function QC(e){let t=new YC,n=ZC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,a=new ge,r=new ge;function o(c){let h=0,p=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,v=0,M=0,g=0,f=0,m=0,S=0,_=0,E=0,A=0,w=0;c.sort(KC);for(let T=0,R=c.length;T<R;T++){let L=c[T],O=L.color,W=L.intensity,Z=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ua?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*W,p+=O.g*W,u+=O.b*W;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],W);w++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,$=n.get(L);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,i.directionalShadow[d]=$,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=L.shadow.matrix,m++}i.directional[d]=X,d++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(O).multiplyScalar(W),X.distance=Z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[M]=X;let k=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,k.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[M]=k.matrix,L.castShadow){let $=n.get(L);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,i.spotShadow[M]=$,i.spotShadowMap[M]=F,_++}M++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(O).multiplyScalar(W),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=X,g++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let k=L.shadow,$=n.get(L);$.shadowIntensity=k.intensity,$.shadowBias=k.bias,$.shadowNormalBias=k.normalBias,$.shadowRadius=k.radius,$.shadowMapSize=k.mapSize,$.shadowCameraNear=k.camera.near,$.shadowCameraFar=k.camera.far,i.pointShadow[v]=$,i.pointShadowMap[v]=F,i.pointShadowMatrix[v]=L.shadow.matrix,S++}i.point[v]=X,v++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(W),X.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[f]=X,f++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=u;let y=i.hash;(y.directionalLength!==d||y.pointLength!==v||y.spotLength!==M||y.rectAreaLength!==g||y.hemiLength!==f||y.numDirectionalShadows!==m||y.numPointShadows!==S||y.numSpotShadows!==_||y.numSpotMaps!==E||y.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=M,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,y.directionalLength=d,y.pointLength=v,y.spotLength=M,y.rectAreaLength=g,y.hemiLength=f,y.numDirectionalShadows=m,y.numPointShadows=S,y.numSpotShadows=_,y.numSpotMaps=E,y.numLightProbes=w,i.version=JC++)}function l(c,h){let p=0,u=0,d=0,v=0,M=0,g=h.matrixWorldInverse;for(let f=0,m=c.length;f<m;f++){let S=c[f];if(S.isDirectionalLight){let _=i.directional[p];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(S.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let _=i.rectArea[v];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),r.identity(),a.copy(S.matrixWorld),a.premultiply(g),r.extractRotation(a),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),v++}else if(S.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let _=i.hemi[M];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:i}}function ty(e){let t=new QC(e),n=[],i=[],s=[];function a(u){p.camera=u,n.length=0,i.length=0,s.length=0}function r(u){n.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(n)}function h(u){t.setupView(n,u)}let p={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function jC(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new ty(e),t.set(s,[o])):a>=r.length?(o=new ty(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var $C=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,eR=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],nR=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ey=new ge,tc=new U,hm=new U;function iR(e,t,n){let i=new ro,s=new wt,a=new wt,r=new Le,o=new sh,l=new ah,c={},h=n.maxTextureSize,p={[Pi]:Pn,[Pn]:Pi,[kn]:kn},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:$C,fragmentShader:tR}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new Cn;v.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Fe(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kl;let f=this.type;this.render=function(A,w,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Kv&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=kl);let T=e.getRenderTarget(),R=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Qi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let W=f!==this.type;W&&w.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(F=>F.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,F=A.length;Z<F;Z++){let X=A[Z],k=X.shadow;if(k===void 0){Pt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),a.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/$.x),s.x=a.x*$.x,k.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/$.y),s.y=a.y*$.y,k.mapSize.y=a.y));let it=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=it,k.map===null||W===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===co){if(X.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new In(s.x,s.y,{format:ua,type:gi,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new xs(s.x,s.y,Hi),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=Ji,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=cn,k.map.depthTexture.magFilter=cn}else X.isPointLight?(k.map=new hf(s.x),k.map.depthTexture=new nh(s.x,Fi)):(k.map=new In(s.x,s.y),k.map.depthTexture=new xs(s.x,s.y,Fi)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=Ji,this.type===kl?(k.map.depthTexture.compareFunction=it?of:rf,k.map.depthTexture.minFilter=Ke,k.map.depthTexture.magFilter=Ke):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=cn,k.map.depthTexture.magFilter=cn);k.camera.updateProjectionMatrix()}let G=k.map.isWebGLCubeRenderTarget?6:1;for(let et=0;et<G;et++){if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,et),e.clear();else{et===0&&(e.setRenderTarget(k.map),e.clear());let dt=k.getViewport(et);r.set(a.x*dt.x,a.y*dt.y,a.x*dt.z,a.y*dt.w),O.viewport(r)}if(X.isPointLight){let dt=k.camera,It=k.matrix,le=X.distance||dt.far;le!==dt.far&&(dt.far=le,dt.updateProjectionMatrix()),tc.setFromMatrixPosition(X.matrixWorld),dt.position.copy(tc),hm.copy(dt.position),hm.add(eR[et]),dt.up.copy(nR[et]),dt.lookAt(hm),dt.updateMatrixWorld(),It.makeTranslation(-tc.x,-tc.y,-tc.z),ey.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ey,dt.coordinateSystem,dt.reversedDepth)}else k.updateMatrices(X);i=k.getFrustum(),_(w,y,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===co&&m(k,y),k.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(T,R,L)};function m(A,w){let y=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new In(s.x,s.y,{format:ua,type:gi})),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(w,null,y,u,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(w,null,y,d,M,null)}function S(A,w,y,T){let R=null,L=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)R=L;else if(R=y.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=R.uuid,W=w.uuid,Z=c[O];Z===void 0&&(Z={},c[O]=Z);let F=Z[W];F===void 0&&(F=R.clone(),Z[W]=F,w.addEventListener("dispose",E)),R=F}if(R.visible=w.visible,R.wireframe=w.wireframe,T===co?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:p[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=e.properties.get(R);O.light=y}return R}function _(A,w,y,T,R){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&R===co)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let W=t.update(A),Z=A.material;if(Array.isArray(Z)){let F=W.groups;for(let X=0,k=F.length;X<k;X++){let $=F[X],it=Z[$.materialIndex];if(it&&it.visible){let G=S(A,it,T,R);A.onBeforeShadow(e,A,w,y,W,G,$),e.renderBufferDirect(y,null,W,G,A,$),A.onAfterShadow(e,A,w,y,W,G,$)}}}else if(Z.visible){let F=S(A,Z,T,R);A.onBeforeShadow(e,A,w,y,W,F,null),e.renderBufferDirect(y,null,W,F,A,null),A.onAfterShadow(e,A,w,y,W,F,null)}}let O=A.children;for(let W=0,Z=O.length;W<Z;W++)_(O[W],w,y,T,R)}function E(A){A.target.removeEventListener("dispose",E);for(let y in c){let T=c[y],R=A.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function sR(e,t){function n(){let D=!1,st=new Le,J=null,rt=new Le(0,0,0,0);return{setMask:function(gt){J!==gt&&!D&&(e.colorMask(gt,gt,gt,gt),J=gt)},setLocked:function(gt){D=gt},setClear:function(gt,tt,xt,St,Re){Re===!0&&(gt*=St,tt*=St,xt*=St),st.set(gt,tt,xt,St),rt.equals(st)===!1&&(e.clearColor(gt,tt,xt,St),rt.copy(st))},reset:function(){D=!1,J=null,rt.set(-1,0,0,0)}}}function i(){let D=!1,st=!1,J=null,rt=null,gt=null;return{setReversed:function(tt){if(st!==tt){let xt=t.get("EXT_clip_control");tt?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),st=tt;let St=gt;gt=null,this.setClear(St)}},getReversed:function(){return st},setTest:function(tt){tt?nt(e.DEPTH_TEST):Rt(e.DEPTH_TEST)},setMask:function(tt){J!==tt&&!D&&(e.depthMask(tt),J=tt)},setFunc:function(tt){if(st&&(tt=R_[tt]),rt!==tt){switch(tt){case Hu:e.depthFunc(e.NEVER);break;case Vu:e.depthFunc(e.ALWAYS);break;case Gu:e.depthFunc(e.LESS);break;case Qa:e.depthFunc(e.LEQUAL);break;case ku:e.depthFunc(e.EQUAL);break;case Wu:e.depthFunc(e.GEQUAL);break;case Xu:e.depthFunc(e.GREATER);break;case qu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}rt=tt}},setLocked:function(tt){D=tt},setClear:function(tt){gt!==tt&&(gt=tt,st&&(tt=1-tt),e.clearDepth(tt))},reset:function(){D=!1,J=null,rt=null,gt=null,st=!1}}}function s(){let D=!1,st=null,J=null,rt=null,gt=null,tt=null,xt=null,St=null,Re=null;return{setTest:function(Se){D||(Se?nt(e.STENCIL_TEST):Rt(e.STENCIL_TEST))},setMask:function(Se){st!==Se&&!D&&(e.stencilMask(Se),st=Se)},setFunc:function(Se,Dn,pn){(J!==Se||rt!==Dn||gt!==pn)&&(e.stencilFunc(Se,Dn,pn),J=Se,rt=Dn,gt=pn)},setOp:function(Se,Dn,pn){(tt!==Se||xt!==Dn||St!==pn)&&(e.stencilOp(Se,Dn,pn),tt=Se,xt=Dn,St=pn)},setLocked:function(Se){D=Se},setClear:function(Se){Re!==Se&&(e.clearStencil(Se),Re=Se)},reset:function(){D=!1,st=null,J=null,rt=null,gt=null,tt=null,xt=null,St=null,Re=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},p={},u={},d=new WeakMap,v=[],M=null,g=!1,f=null,m=null,S=null,_=null,E=null,A=null,w=null,y=new Wt(0,0,0),T=0,R=!1,L=null,O=null,W=null,Z=null,F=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,it=e.getParameter(e.VERSION);it.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(it)[1]),k=$>=1):it.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),k=$>=2);let G=null,et={},dt=e.getParameter(e.SCISSOR_BOX),It=e.getParameter(e.VIEWPORT),le=new Le().fromArray(dt),ie=new Le().fromArray(It);function Q(D,st,J,rt){let gt=new Uint8Array(4),tt=e.createTexture();e.bindTexture(D,tt),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let xt=0;xt<J;xt++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(st,0,e.RGBA,1,1,rt,0,e.RGBA,e.UNSIGNED_BYTE,gt):e.texImage2D(st+xt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,gt);return tt}let ot={};ot[e.TEXTURE_2D]=Q(e.TEXTURE_2D,e.TEXTURE_2D,1),ot[e.TEXTURE_CUBE_MAP]=Q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[e.TEXTURE_2D_ARRAY]=Q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ot[e.TEXTURE_3D]=Q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),nt(e.DEPTH_TEST),r.setFunc(Qa),Te(!1),We(Pp),nt(e.CULL_FACE),Jt(Qi);function nt(D){h[D]!==!0&&(e.enable(D),h[D]=!0)}function Rt(D){h[D]!==!1&&(e.disable(D),h[D]=!1)}function Ut(D,st){return u[D]!==st?(e.bindFramebuffer(D,st),u[D]=st,D===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=st),D===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=st),!0):!1}function Dt(D,st){let J=v,rt=!1;if(D){J=d.get(st),J===void 0&&(J=[],d.set(st,J));let gt=D.textures;if(J.length!==gt.length||J[0]!==e.COLOR_ATTACHMENT0){for(let tt=0,xt=gt.length;tt<xt;tt++)J[tt]=e.COLOR_ATTACHMENT0+tt;J.length=gt.length,rt=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,rt=!0);rt&&e.drawBuffers(J)}function xe(D){return M!==D?(e.useProgram(D),M=D,!0):!1}let qt={[ta]:e.FUNC_ADD,[jv]:e.FUNC_SUBTRACT,[$v]:e.FUNC_REVERSE_SUBTRACT};qt[t_]=e.MIN,qt[e_]=e.MAX;let ce={[n_]:e.ZERO,[i_]:e.ONE,[s_]:e.SRC_COLOR,[zu]:e.SRC_ALPHA,[u_]:e.SRC_ALPHA_SATURATE,[l_]:e.DST_COLOR,[r_]:e.DST_ALPHA,[a_]:e.ONE_MINUS_SRC_COLOR,[Fu]:e.ONE_MINUS_SRC_ALPHA,[c_]:e.ONE_MINUS_DST_COLOR,[o_]:e.ONE_MINUS_DST_ALPHA,[h_]:e.CONSTANT_COLOR,[f_]:e.ONE_MINUS_CONSTANT_COLOR,[d_]:e.CONSTANT_ALPHA,[p_]:e.ONE_MINUS_CONSTANT_ALPHA};function Jt(D,st,J,rt,gt,tt,xt,St,Re,Se){if(D===Qi){g===!0&&(Rt(e.BLEND),g=!1);return}if(g===!1&&(nt(e.BLEND),g=!0),D!==Qv){if(D!==f||Se!==R){if((m!==ta||E!==ta)&&(e.blendEquation(e.FUNC_ADD),m=ta,E=ta),Se)switch(D){case Ka:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case uo:e.blendFunc(e.ONE,e.ONE);break;case Bp:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case zp:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ot("WebGLState: Invalid blending: ",D);break}else switch(D){case Ka:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case uo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Bp:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zp:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",D);break}S=null,_=null,A=null,w=null,y.set(0,0,0),T=0,f=D,R=Se}return}gt=gt||st,tt=tt||J,xt=xt||rt,(st!==m||gt!==E)&&(e.blendEquationSeparate(qt[st],qt[gt]),m=st,E=gt),(J!==S||rt!==_||tt!==A||xt!==w)&&(e.blendFuncSeparate(ce[J],ce[rt],ce[tt],ce[xt]),S=J,_=rt,A=tt,w=xt),(St.equals(y)===!1||Re!==T)&&(e.blendColor(St.r,St.g,St.b,Re),y.copy(St),T=Re),f=D,R=!1}function Vt(D,st){D.side===kn?Rt(e.CULL_FACE):nt(e.CULL_FACE);let J=D.side===Pn;st&&(J=!J),Te(J),D.blending===Ka&&D.transparent===!1?Jt(Qi):Jt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let rt=D.stencilWrite;o.setTest(rt),rt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ae(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?nt(e.SAMPLE_ALPHA_TO_COVERAGE):Rt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Te(D){L!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),L=D)}function We(D){D!==Zv?(nt(e.CULL_FACE),D!==O&&(D===Pp?e.cullFace(e.BACK):D===Jv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Rt(e.CULL_FACE),O=D}function Ze(D){D!==W&&(k&&e.lineWidth(D),W=D)}function ae(D,st,J){D?(nt(e.POLYGON_OFFSET_FILL),(Z!==st||F!==J)&&(Z=st,F=J,r.getReversed()&&(st=-st),e.polygonOffset(st,J))):Rt(e.POLYGON_OFFSET_FILL)}function Ht(D){D?nt(e.SCISSOR_TEST):Rt(e.SCISSOR_TEST)}function Ae(D){D===void 0&&(D=e.TEXTURE0+X-1),G!==D&&(e.activeTexture(D),G=D)}function N(D,st,J){J===void 0&&(G===null?J=e.TEXTURE0+X-1:J=G);let rt=et[J];rt===void 0&&(rt={type:void 0,texture:void 0},et[J]=rt),(rt.type!==D||rt.texture!==st)&&(G!==J&&(e.activeTexture(J),G=J),e.bindTexture(D,st||ot[D]),rt.type=D,rt.texture=st)}function Xe(){let D=et[G];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function re(){try{e.compressedTexImage2D(...arguments)}catch(D){Ot("WebGLState:",D)}}function C(){try{e.compressedTexImage3D(...arguments)}catch(D){Ot("WebGLState:",D)}}function x(){try{e.texSubImage2D(...arguments)}catch(D){Ot("WebGLState:",D)}}function P(){try{e.texSubImage3D(...arguments)}catch(D){Ot("WebGLState:",D)}}function z(){try{e.compressedTexSubImage2D(...arguments)}catch(D){Ot("WebGLState:",D)}}function q(){try{e.compressedTexSubImage3D(...arguments)}catch(D){Ot("WebGLState:",D)}}function at(){try{e.texStorage2D(...arguments)}catch(D){Ot("WebGLState:",D)}}function lt(){try{e.texStorage3D(...arguments)}catch(D){Ot("WebGLState:",D)}}function Y(){try{e.texImage2D(...arguments)}catch(D){Ot("WebGLState:",D)}}function K(){try{e.texImage3D(...arguments)}catch(D){Ot("WebGLState:",D)}}function ft(D){return p[D]!==void 0?p[D]:e.getParameter(D)}function Tt(D,st){p[D]!==st&&(e.pixelStorei(D,st),p[D]=st)}function ut(D){le.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),le.copy(D))}function ht(D){ie.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),ie.copy(D))}function Ct(D,st){let J=c.get(st);J===void 0&&(J=new WeakMap,c.set(st,J));let rt=J.get(D);rt===void 0&&(rt=e.getUniformBlockIndex(st,D.name),J.set(D,rt))}function Lt(D,st){let rt=c.get(st).get(D);l.get(st)!==rt&&(e.uniformBlockBinding(st,rt,D.__bindingPointIndex),l.set(st,rt))}function Nt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},p={},G=null,et={},u={},d=new WeakMap,v=[],M=null,g=!1,f=null,m=null,S=null,_=null,E=null,A=null,w=null,y=new Wt(0,0,0),T=0,R=!1,L=null,O=null,W=null,Z=null,F=null,le.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:nt,disable:Rt,bindFramebuffer:Ut,drawBuffers:Dt,useProgram:xe,setBlending:Jt,setMaterial:Vt,setFlipSided:Te,setCullFace:We,setLineWidth:Ze,setPolygonOffset:ae,setScissorTest:Ht,activeTexture:Ae,bindTexture:N,unbindTexture:Xe,compressedTexImage2D:re,compressedTexImage3D:C,texImage2D:Y,texImage3D:K,pixelStorei:Tt,getParameter:ft,updateUBOMapping:Ct,uniformBlockBinding:Lt,texStorage2D:at,texStorage3D:lt,texSubImage2D:x,texSubImage3D:P,compressedTexSubImage2D:z,compressedTexSubImage3D:q,scissor:ut,viewport:ht,reset:Nt}}function aR(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,p=new Set,u,d=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(C,x){return v?new OffscreenCanvas(C,x):xl("canvas")}function g(C,x,P){let z=1,q=re(C);if((q.width>P||q.height>P)&&(z=P/Math.max(q.width,q.height)),z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let at=Math.floor(z*q.width),lt=Math.floor(z*q.height);u===void 0&&(u=M(at,lt));let Y=x?M(at,lt):u;return Y.width=at,Y.height=lt,Y.getContext("2d").drawImage(C,0,0,at,lt),Pt("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+at+"x"+lt+")."),Y}else return"data"in C&&Pt("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),C;return C}function f(C){return C.generateMipmaps}function m(C){e.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(C,x,P,z,q,at=!1){if(C!==null){if(e[C]!==void 0)return e[C];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt;z&&(lt=t.get("EXT_texture_norm16"),lt||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===e.RED&&(P===e.FLOAT&&(Y=e.R32F),P===e.HALF_FLOAT&&(Y=e.R16F),P===e.UNSIGNED_BYTE&&(Y=e.R8),P===e.UNSIGNED_SHORT&&lt&&(Y=lt.R16_EXT),P===e.SHORT&&lt&&(Y=lt.R16_SNORM_EXT)),x===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(Y=e.R8UI),P===e.UNSIGNED_SHORT&&(Y=e.R16UI),P===e.UNSIGNED_INT&&(Y=e.R32UI),P===e.BYTE&&(Y=e.R8I),P===e.SHORT&&(Y=e.R16I),P===e.INT&&(Y=e.R32I)),x===e.RG&&(P===e.FLOAT&&(Y=e.RG32F),P===e.HALF_FLOAT&&(Y=e.RG16F),P===e.UNSIGNED_BYTE&&(Y=e.RG8),P===e.UNSIGNED_SHORT&&lt&&(Y=lt.RG16_EXT),P===e.SHORT&&lt&&(Y=lt.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(Y=e.RG8UI),P===e.UNSIGNED_SHORT&&(Y=e.RG16UI),P===e.UNSIGNED_INT&&(Y=e.RG32UI),P===e.BYTE&&(Y=e.RG8I),P===e.SHORT&&(Y=e.RG16I),P===e.INT&&(Y=e.RG32I)),x===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),P===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),P===e.UNSIGNED_INT&&(Y=e.RGB32UI),P===e.BYTE&&(Y=e.RGB8I),P===e.SHORT&&(Y=e.RGB16I),P===e.INT&&(Y=e.RGB32I)),x===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),P===e.UNSIGNED_INT&&(Y=e.RGBA32UI),P===e.BYTE&&(Y=e.RGBA8I),P===e.SHORT&&(Y=e.RGBA16I),P===e.INT&&(Y=e.RGBA32I)),x===e.RGB&&(P===e.UNSIGNED_SHORT&&lt&&(Y=lt.RGB16_EXT),P===e.SHORT&&lt&&(Y=lt.RGB16_SNORM_EXT),P===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),x===e.RGBA){let K=at?yl:ee.getTransfer(q);P===e.FLOAT&&(Y=e.RGBA32F),P===e.HALF_FLOAT&&(Y=e.RGBA16F),P===e.UNSIGNED_BYTE&&(Y=K===de?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT&&lt&&(Y=lt.RGBA16_EXT),P===e.SHORT&&lt&&(Y=lt.RGBA16_SNORM_EXT),P===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function E(C,x){let P;return C?x===null||x===Fi||x===fo?P=e.DEPTH24_STENCIL8:x===Hi?P=e.DEPTH32F_STENCIL8:x===ho&&(P=e.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Fi||x===fo?P=e.DEPTH_COMPONENT24:x===Hi?P=e.DEPTH_COMPONENT32F:x===ho&&(P=e.DEPTH_COMPONENT16),P}function A(C,x){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==Ke?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function w(C){let x=C.target;x.removeEventListener("dispose",w),T(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&p.delete(x)}function y(C){let x=C.target;x.removeEventListener("dispose",y),L(x)}function T(C){let x=i.get(C);if(x.__webglInit===void 0)return;let P=C.source,z=d.get(P);if(z){let q=z[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&R(C),Object.keys(z).length===0&&d.delete(P)}i.remove(C)}function R(C){let x=i.get(C);e.deleteTexture(x.__webglTexture);let P=C.source,z=d.get(P);delete z[x.__cacheKey],r.memory.textures--}function L(C){let x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(x.__webglFramebuffer[z]))for(let q=0;q<x.__webglFramebuffer[z].length;q++)e.deleteFramebuffer(x.__webglFramebuffer[z][q]);else e.deleteFramebuffer(x.__webglFramebuffer[z]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[z])}else{if(Array.isArray(x.__webglFramebuffer))for(let z=0;z<x.__webglFramebuffer.length;z++)e.deleteFramebuffer(x.__webglFramebuffer[z]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let z=0;z<x.__webglColorRenderbuffer.length;z++)x.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[z]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let P=C.textures;for(let z=0,q=P.length;z<q;z++){let at=i.get(P[z]);at.__webglTexture&&(e.deleteTexture(at.__webglTexture),r.memory.textures--),i.remove(P[z])}i.remove(C)}let O=0;function W(){O=0}function Z(){return O}function F(C){O=C}function X(){let C=O;return C>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function k(C){let x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function $(C,x){let P=i.get(C);if(C.isVideoTexture&&N(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&P.__version!==C.version){let z=C.image;if(z===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(P,C,x);return}}else C.isExternalTexture&&(P.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+x)}function it(C,x){let P=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&P.__version!==C.version){Rt(P,C,x);return}else C.isExternalTexture&&(P.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+x)}function G(C,x){let P=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&P.__version!==C.version){Rt(P,C,x);return}n.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+x)}function et(C,x){let P=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&P.__version!==C.version){Ut(P,C,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+x)}let dt={[Yu]:e.REPEAT,[Zi]:e.CLAMP_TO_EDGE,[Zu]:e.MIRRORED_REPEAT},It={[cn]:e.NEAREST,[v_]:e.NEAREST_MIPMAP_NEAREST,[ql]:e.NEAREST_MIPMAP_LINEAR,[Ke]:e.LINEAR,[Sh]:e.LINEAR_MIPMAP_NEAREST,[la]:e.LINEAR_MIPMAP_LINEAR},le={[x_]:e.NEVER,[T_]:e.ALWAYS,[S_]:e.LESS,[rf]:e.LEQUAL,[M_]:e.EQUAL,[of]:e.GEQUAL,[b_]:e.GREATER,[E_]:e.NOTEQUAL};function ie(C,x){if(x.type===Hi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ke||x.magFilter===Sh||x.magFilter===ql||x.magFilter===la||x.minFilter===Ke||x.minFilter===Sh||x.minFilter===ql||x.minFilter===la)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,dt[x.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,dt[x.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,dt[x.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,It[x.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,It[x.minFilter]),x.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,le[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===cn||x.minFilter!==ql&&x.minFilter!==la||x.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Q(C,x){let P=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",w));let z=x.source,q=d.get(z);q===void 0&&(q={},d.set(z,q));let at=k(x);if(at!==C.__cacheKey){q[at]===void 0&&(q[at]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,P=!0),q[at].usedTimes++;let lt=q[C.__cacheKey];lt!==void 0&&(q[C.__cacheKey].usedTimes--,lt.usedTimes===0&&R(x)),C.__cacheKey=at,C.__webglTexture=q[at].texture}return P}function ot(C,x,P){return Math.floor(Math.floor(C/P)/x)}function nt(C,x,P,z){let at=C.updateRanges;if(at.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,P,z,x.data);else{at.sort((Tt,ut)=>Tt.start-ut.start);let lt=0;for(let Tt=1;Tt<at.length;Tt++){let ut=at[lt],ht=at[Tt],Ct=ut.start+ut.count,Lt=ot(ht.start,x.width,4),Nt=ot(ut.start,x.width,4);ht.start<=Ct+1&&Lt===Nt&&ot(ht.start+ht.count-1,x.width,4)===Lt?ut.count=Math.max(ut.count,ht.start+ht.count-ut.start):(++lt,at[lt]=ht)}at.length=lt+1;let Y=n.getParameter(e.UNPACK_ROW_LENGTH),K=n.getParameter(e.UNPACK_SKIP_PIXELS),ft=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let Tt=0,ut=at.length;Tt<ut;Tt++){let ht=at[Tt],Ct=Math.floor(ht.start/4),Lt=Math.ceil(ht.count/4),Nt=Ct%x.width,D=Math.floor(Ct/x.width),st=Lt,J=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(e.UNPACK_SKIP_ROWS,D),n.texSubImage2D(e.TEXTURE_2D,0,Nt,D,st,J,P,z,x.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Y),n.pixelStorei(e.UNPACK_SKIP_PIXELS,K),n.pixelStorei(e.UNPACK_SKIP_ROWS,ft)}}function Rt(C,x,P){let z=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(z=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(z=e.TEXTURE_3D);let q=Q(C,x),at=x.source;n.bindTexture(z,C.__webglTexture,e.TEXTURE0+P);let lt=i.get(at);if(at.version!==lt.__version||q===!0){if(n.activeTexture(e.TEXTURE0+P),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let J=ee.getPrimaries(ee.workingColorSpace),rt=x.colorSpace===Ms?null:ee.getPrimaries(x.colorSpace),gt=x.colorSpace===Ms||J===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let K=g(x.image,!1,s.maxTextureSize);K=Xe(x,K);let ft=a.convert(x.format,x.colorSpace),Tt=a.convert(x.type),ut=_(x.internalFormat,ft,Tt,x.normalized,x.colorSpace,x.isVideoTexture);ie(z,x);let ht,Ct=x.mipmaps,Lt=x.isVideoTexture!==!0,Nt=lt.__version===void 0||q===!0,D=at.dataReady,st=A(x,K);if(x.isDepthTexture)ut=E(x.format===ca,x.type),Nt&&(Lt?n.texStorage2D(e.TEXTURE_2D,1,ut,K.width,K.height):n.texImage2D(e.TEXTURE_2D,0,ut,K.width,K.height,0,ft,Tt,null));else if(x.isDataTexture)if(Ct.length>0){Lt&&Nt&&n.texStorage2D(e.TEXTURE_2D,st,ut,Ct[0].width,Ct[0].height);for(let J=0,rt=Ct.length;J<rt;J++)ht=Ct[J],Lt?D&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,ht.width,ht.height,ft,Tt,ht.data):n.texImage2D(e.TEXTURE_2D,J,ut,ht.width,ht.height,0,ft,Tt,ht.data);x.generateMipmaps=!1}else Lt?(Nt&&n.texStorage2D(e.TEXTURE_2D,st,ut,K.width,K.height),D&&nt(x,K,ft,Tt)):n.texImage2D(e.TEXTURE_2D,0,ut,K.width,K.height,0,ft,Tt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Lt&&Nt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,st,ut,Ct[0].width,Ct[0].height,K.depth);for(let J=0,rt=Ct.length;J<rt;J++)if(ht=Ct[J],x.format!==vi)if(ft!==null)if(Lt){if(D)if(x.layerUpdates.size>0){let gt=am(ht.width,ht.height,x.format,x.type);for(let tt of x.layerUpdates){let xt=ht.data.subarray(tt*gt/ht.data.BYTES_PER_ELEMENT,(tt+1)*gt/ht.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,tt,ht.width,ht.height,1,ft,xt)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,K.depth,ft,ht.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,ut,ht.width,ht.height,K.depth,0,ht.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,K.depth,ft,Tt,ht.data):n.texImage3D(e.TEXTURE_2D_ARRAY,J,ut,ht.width,ht.height,K.depth,0,ft,Tt,ht.data)}else{Lt&&Nt&&n.texStorage2D(e.TEXTURE_2D,st,ut,Ct[0].width,Ct[0].height);for(let J=0,rt=Ct.length;J<rt;J++)ht=Ct[J],x.format!==vi?ft!==null?Lt?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,ht.width,ht.height,ft,ht.data):n.compressedTexImage2D(e.TEXTURE_2D,J,ut,ht.width,ht.height,0,ht.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?D&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,ht.width,ht.height,ft,Tt,ht.data):n.texImage2D(e.TEXTURE_2D,J,ut,ht.width,ht.height,0,ft,Tt,ht.data)}else if(x.isDataArrayTexture)if(Lt){if(Nt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,st,ut,K.width,K.height,K.depth),D)if(x.layerUpdates.size>0){let J=am(K.width,K.height,x.format,x.type);for(let rt of x.layerUpdates){let gt=K.data.subarray(rt*J/K.data.BYTES_PER_ELEMENT,(rt+1)*J/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,rt,K.width,K.height,1,ft,Tt,gt)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,Tt,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ut,K.width,K.height,K.depth,0,ft,Tt,K.data);else if(x.isData3DTexture)Lt?(Nt&&n.texStorage3D(e.TEXTURE_3D,st,ut,K.width,K.height,K.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,Tt,K.data)):n.texImage3D(e.TEXTURE_3D,0,ut,K.width,K.height,K.depth,0,ft,Tt,K.data);else if(x.isFramebufferTexture){if(Nt)if(Lt)n.texStorage2D(e.TEXTURE_2D,st,ut,K.width,K.height);else{let J=K.width,rt=K.height;for(let gt=0;gt<st;gt++)n.texImage2D(e.TEXTURE_2D,gt,ut,J,rt,0,ft,Tt,null),J>>=1,rt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),K.parentNode!==J){J.appendChild(K),p.add(x),J.onpaint=rt=>{let gt=rt.changedElements;for(let tt of p)gt.includes(tt.image)&&(tt.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,K);else{let gt=e.RGBA,tt=e.RGBA,xt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,gt,tt,xt,K)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Lt&&Nt){let J=re(Ct[0]);n.texStorage2D(e.TEXTURE_2D,st,ut,J.width,J.height)}for(let J=0,rt=Ct.length;J<rt;J++)ht=Ct[J],Lt?D&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,ft,Tt,ht):n.texImage2D(e.TEXTURE_2D,J,ut,ft,Tt,ht);x.generateMipmaps=!1}else if(Lt){if(Nt){let J=re(K);n.texStorage2D(e.TEXTURE_2D,st,ut,J.width,J.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ft,Tt,K)}else n.texImage2D(e.TEXTURE_2D,0,ut,ft,Tt,K);f(x)&&m(z),lt.__version=at.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Ut(C,x,P){if(x.image.length!==6)return;let z=Q(C,x),q=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+P);let at=i.get(q);if(q.version!==at.__version||z===!0){n.activeTexture(e.TEXTURE0+P);let lt=ee.getPrimaries(ee.workingColorSpace),Y=x.colorSpace===Ms?null:ee.getPrimaries(x.colorSpace),K=x.colorSpace===Ms||lt===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=x.isCompressedTexture||x.image[0].isCompressedTexture,Tt=x.image[0]&&x.image[0].isDataTexture,ut=[];for(let tt=0;tt<6;tt++)!ft&&!Tt?ut[tt]=g(x.image[tt],!0,s.maxCubemapSize):ut[tt]=Tt?x.image[tt].image:x.image[tt],ut[tt]=Xe(x,ut[tt]);let ht=ut[0],Ct=a.convert(x.format,x.colorSpace),Lt=a.convert(x.type),Nt=_(x.internalFormat,Ct,Lt,x.normalized,x.colorSpace),D=x.isVideoTexture!==!0,st=at.__version===void 0||z===!0,J=q.dataReady,rt=A(x,ht);ie(e.TEXTURE_CUBE_MAP,x);let gt;if(ft){D&&st&&n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Nt,ht.width,ht.height);for(let tt=0;tt<6;tt++){gt=ut[tt].mipmaps;for(let xt=0;xt<gt.length;xt++){let St=gt[xt];x.format!==vi?Ct!==null?D?J&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,St.width,St.height,Ct,St.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,Nt,St.width,St.height,0,St.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,St.width,St.height,Ct,Lt,St.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,Nt,St.width,St.height,0,Ct,Lt,St.data)}}}else{if(gt=x.mipmaps,D&&st){gt.length>0&&rt++;let tt=re(ut[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,Nt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(Tt){D?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ut[tt].width,ut[tt].height,Ct,Lt,ut[tt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Nt,ut[tt].width,ut[tt].height,0,Ct,Lt,ut[tt].data);for(let xt=0;xt<gt.length;xt++){let Re=gt[xt].image[tt].image;D?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Re.width,Re.height,Ct,Lt,Re.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,Nt,Re.width,Re.height,0,Ct,Lt,Re.data)}}else{D?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ct,Lt,ut[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Nt,Ct,Lt,ut[tt]);for(let xt=0;xt<gt.length;xt++){let St=gt[xt];D?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Ct,Lt,St.image[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,Nt,Ct,Lt,St.image[tt])}}}f(x)&&m(e.TEXTURE_CUBE_MAP),at.__version=q.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Dt(C,x,P,z,q,at){let lt=a.convert(P.format,P.colorSpace),Y=a.convert(P.type),K=_(P.internalFormat,lt,Y,P.normalized,P.colorSpace),ft=i.get(x),Tt=i.get(P);if(Tt.__renderTarget=x,!ft.__hasExternalTextures){let ut=Math.max(1,x.width>>at),ht=Math.max(1,x.height>>at);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?n.texImage3D(q,at,K,ut,ht,x.depth,0,lt,Y,null):n.texImage2D(q,at,K,ut,ht,0,lt,Y,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),Ae(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,z,q,Tt.__webglTexture,0,Ht(x)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,z,q,Tt.__webglTexture,at),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(C,x,P){if(e.bindRenderbuffer(e.RENDERBUFFER,C),x.depthBuffer){let z=x.depthTexture,q=z&&z.isDepthTexture?z.type:null,at=E(x.stencilBuffer,q),lt=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ae(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ht(x),at,x.width,x.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ht(x),at,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,at,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,lt,e.RENDERBUFFER,C)}else{let z=x.textures;for(let q=0;q<z.length;q++){let at=z[q],lt=a.convert(at.format,at.colorSpace),Y=a.convert(at.type),K=_(at.internalFormat,lt,Y,at.normalized,at.colorSpace);Ae(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ht(x),K,x.width,x.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ht(x),K,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,K,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function qt(C,x,P){let z=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=i.get(x.depthTexture);if(q.__renderTarget=x,(!q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z){if(q.__webglInit===void 0&&(q.__webglInit=!0,x.depthTexture.addEventListener("dispose",w)),q.__webglTexture===void 0){q.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),ie(e.TEXTURE_CUBE_MAP,x.depthTexture);let ft=a.convert(x.depthTexture.format),Tt=a.convert(x.depthTexture.type),ut;x.depthTexture.format===Ji?ut=e.DEPTH_COMPONENT24:x.depthTexture.format===ca&&(ut=e.DEPTH24_STENCIL8);for(let ht=0;ht<6;ht++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ut,x.width,x.height,0,ft,Tt,null)}}else $(x.depthTexture,0);let at=q.__webglTexture,lt=Ht(x),Y=z?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,K=x.depthTexture.format===ca?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ji)Ae(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,Y,at,0,lt):e.framebufferTexture2D(e.FRAMEBUFFER,K,Y,at,0);else if(x.depthTexture.format===ca)Ae(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,Y,at,0,lt):e.framebufferTexture2D(e.FRAMEBUFFER,K,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(C){let x=i.get(C),P=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){let z=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),z){let q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,z.removeEventListener("dispose",q)};z.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=z}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(P)for(let z=0;z<6;z++)qt(x.__webglFramebuffer[z],C,z);else{let z=C.texture.mipmaps;z&&z.length>0?qt(x.__webglFramebuffer[0],C,0):qt(x.__webglFramebuffer,C,0)}else if(P){x.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[z]),x.__webglDepthbuffer[z]===void 0)x.__webglDepthbuffer[z]=e.createRenderbuffer(),xe(x.__webglDepthbuffer[z],C,!1);else{let q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[z];e.bindRenderbuffer(e.RENDERBUFFER,at),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,at)}}else{let z=C.texture.mipmaps;if(z&&z.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),xe(x.__webglDepthbuffer,C,!1);else{let q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,at),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,at)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Jt(C,x,P){let z=i.get(C);x!==void 0&&Dt(z.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&ce(C)}function Vt(C){let x=C.texture,P=i.get(C),z=i.get(x);C.addEventListener("dispose",y);let q=C.textures,at=C.isWebGLCubeRenderTarget===!0,lt=q.length>1;if(lt||(z.__webglTexture===void 0&&(z.__webglTexture=e.createTexture()),z.__version=x.version,r.memory.textures++),at){P.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer[Y]=[];for(let K=0;K<x.mipmaps.length;K++)P.__webglFramebuffer[Y][K]=e.createFramebuffer()}else P.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)P.__webglFramebuffer[Y]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(lt)for(let Y=0,K=q.length;Y<K;Y++){let ft=i.get(q[Y]);ft.__webglTexture===void 0&&(ft.__webglTexture=e.createTexture(),r.memory.textures++)}if(C.samples>0&&Ae(C)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Y=0;Y<q.length;Y++){let K=q[Y];P.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[Y]);let ft=a.convert(K.format,K.colorSpace),Tt=a.convert(K.type),ut=_(K.internalFormat,ft,Tt,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),ht=Ht(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ht,ut,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,P.__webglColorRenderbuffer[Y])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(P.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(at){n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),ie(e.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Dt(P.__webglFramebuffer[Y][K],C,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Dt(P.__webglFramebuffer[Y],C,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);f(x)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(lt){for(let Y=0,K=q.length;Y<K;Y++){let ft=q[Y],Tt=i.get(ft),ut=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ut,Tt.__webglTexture),ie(ut,ft),Dt(P.__webglFramebuffer,C,ft,e.COLOR_ATTACHMENT0+Y,ut,0),f(ft)&&m(ut)}n.unbindTexture()}else{let Y=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Y,z.__webglTexture),ie(Y,x),x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Dt(P.__webglFramebuffer[K],C,x,e.COLOR_ATTACHMENT0,Y,K);else Dt(P.__webglFramebuffer,C,x,e.COLOR_ATTACHMENT0,Y,0);f(x)&&m(Y),n.unbindTexture()}C.depthBuffer&&ce(C)}function Te(C){let x=C.textures;for(let P=0,z=x.length;P<z;P++){let q=x[P];if(f(q)){let at=S(C),lt=i.get(q).__webglTexture;n.bindTexture(at,lt),m(at),n.unbindTexture()}}}let We=[],Ze=[];function ae(C){if(C.samples>0){if(Ae(C)===!1){let x=C.textures,P=C.width,z=C.height,q=e.COLOR_BUFFER_BIT,at=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=i.get(C),Y=x.length>1;if(Y)for(let ft=0;ft<x.length;ft++)n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let K=C.texture.mipmaps;K&&K.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,lt.__webglColorRenderbuffer[ft]);let Tt=i.get(x[ft]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Tt,0)}e.blitFramebuffer(0,0,P,z,0,0,P,z,q,e.NEAREST),l===!0&&(We.length=0,Ze.length=0,We.push(e.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.resolveDepthBuffer===!1&&(We.push(at),Ze.push(at),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ze)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,We))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let ft=0;ft<x.length;ft++){n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.RENDERBUFFER,lt.__webglColorRenderbuffer[ft]);let Tt=i.get(x[ft]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.TEXTURE_2D,Tt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let x=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function Ht(C){return Math.min(s.maxSamples,C.samples)}function Ae(C){let x=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function N(C){let x=r.render.frame;h.get(C)!==x&&(h.set(C,x),C.update())}function Xe(C,x){let P=C.colorSpace,z=C.format,q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||P!==_l&&P!==Ms&&(ee.getTransfer(P)===de?(z!==vi||q!==Wn)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",P)),x}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=W,this.getTextureUnits=Z,this.setTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=it,this.setTexture3D=G,this.setTextureCube=et,this.rebindTextures=Jt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Ae,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function rR(e,t){function n(i,s=Ms){let a,r=ee.getTransfer(s);if(i===Wn)return e.UNSIGNED_BYTE;if(i===bh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Jp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Kp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yp)return e.BYTE;if(i===Zp)return e.SHORT;if(i===ho)return e.UNSIGNED_SHORT;if(i===Mh)return e.INT;if(i===Fi)return e.UNSIGNED_INT;if(i===Hi)return e.FLOAT;if(i===gi)return e.HALF_FLOAT;if(i===Qp)return e.ALPHA;if(i===jp)return e.RGB;if(i===vi)return e.RGBA;if(i===Ji)return e.DEPTH_COMPONENT;if(i===ca)return e.DEPTH_STENCIL;if(i===$p)return e.RED;if(i===Th)return e.RED_INTEGER;if(i===ua)return e.RG;if(i===Ah)return e.RG_INTEGER;if(i===wh)return e.RGBA_INTEGER;if(i===Yl||i===Zl||i===Jl||i===Kl)if(r===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Yl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Yl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ch||i===Rh||i===Lh||i===Dh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ch)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uh||i===Nh||i===Ih||i===Oh||i===Ph||i===Ql||i===Bh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Uh||i===Nh)return r===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ih)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oh)return a.COMPRESSED_R11_EAC;if(i===Ph)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ql)return a.COMPRESSED_RG11_EAC;if(i===Bh)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===Fh||i===Hh||i===Vh||i===Gh||i===kh||i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===Jh||i===Kh||i===Qh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===zh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qh)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jh||i===$h||i===tf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===jh)return r===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$h)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ef||i===nf||i===jl||i===sf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===ef)return a.COMPRESSED_RED_RGTC1_EXT;if(i===nf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var oR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lR=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ym=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Dl(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new On({vertexShader:oR,fragmentShader:lR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Fe(new Ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xm=class extends Ki{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,d=null,v=null,M=typeof XRWebGLBinding<"u",g=new ym,f={},m=n.getContextAttributes(),S=null,_=null,E=[],A=[],w=new wt,y=null,T=new ln;T.viewport=new Le;let R=new ln;R.viewport=new Le;let L=[T,R],O=new _h,W=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=E[Q];return ot===void 0&&(ot=new io,E[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=E[Q];return ot===void 0&&(ot=new io,E[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=E[Q];return ot===void 0&&(ot=new io,E[Q]=ot),ot.getHandSpace()};function F(Q){let ot=A.indexOf(Q.inputSource);if(ot===-1)return;let nt=E[ot];nt!==void 0&&(nt.update(Q.inputSource,Q.frame,c||r),nt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",k);for(let Q=0;Q<E.length;Q++){let ot=A[Q];ot!==null&&(A[Q]=null,E[Q].disconnect(ot))}W=null,Z=null,g.reset();for(let Q in f)delete f[Q];t.setRenderTarget(S),d=null,u=null,p=null,s=null,_=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",X),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await n.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Rt=null,Ut=null;m.depth&&(Ut=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,nt=m.stencil?ca:Ji,Rt=m.stencil?fo:Fi);let Dt={colorFormat:n.RGBA8,depthFormat:Ut,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new In(u.textureWidth,u.textureHeight,{format:vi,type:Wn,depthTexture:new xs(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new In(d.framebufferWidth,d.framebufferHeight,{format:vi,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Q){for(let ot=0;ot<Q.removed.length;ot++){let nt=Q.removed[ot],Rt=A.indexOf(nt);Rt>=0&&(A[Rt]=null,E[Rt].disconnect(nt))}for(let ot=0;ot<Q.added.length;ot++){let nt=Q.added[ot],Rt=A.indexOf(nt);if(Rt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=A.length){A.push(nt),Rt=Dt;break}else if(A[Dt]===null){A[Dt]=nt,Rt=Dt;break}if(Rt===-1)break}let Ut=E[Rt];Ut&&Ut.connect(nt)}}let $=new U,it=new U;function G(Q,ot,nt){$.setFromMatrixPosition(ot.matrixWorld),it.setFromMatrixPosition(nt.matrixWorld);let Rt=$.distanceTo(it),Ut=ot.projectionMatrix.elements,Dt=nt.projectionMatrix.elements,xe=Ut[14]/(Ut[10]-1),qt=Ut[14]/(Ut[10]+1),ce=(Ut[9]+1)/Ut[5],Jt=(Ut[9]-1)/Ut[5],Vt=(Ut[8]-1)/Ut[0],Te=(Dt[8]+1)/Dt[0],We=xe*Vt,Ze=xe*Te,ae=Rt/(-Vt+Te),Ht=ae*-Vt;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ht),Q.translateZ(ae),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ut[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Ae=xe+ae,N=qt+ae,Xe=We-Ht,re=Ze+(Rt-Ht),C=ce*qt/N*Ae,x=Jt*qt/N*Ae;Q.projectionMatrix.makePerspective(Xe,re,C,x,Ae,N),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function et(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ot=Q.near,nt=Q.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(nt=g.depthFar)),O.near=R.near=T.near=ot,O.far=R.far=T.far=nt,(W!==O.near||Z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,Z=O.far),O.layers.mask=Q.layers.mask|6,T.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let Rt=Q.parent,Ut=O.cameras;et(O,Rt);for(let Dt=0;Dt<Ut.length;Dt++)et(Ut[Dt],Rt);Ut.length===2?G(O,T,R):O.projectionMatrix.copy(T.projectionMatrix),dt(Q,O,Rt)};function dt(Q,ot,nt){nt===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(nt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ja*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Q){return f[Q]};let It=null;function le(Q,ot){if(h=ot.getViewerPose(c||r),v=ot,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Rt=!1;nt.length!==O.cameras.length&&(O.cameras.length=0,Rt=!0);for(let qt=0;qt<nt.length;qt++){let ce=nt[qt],Jt=null;if(d!==null)Jt=d.getViewport(ce);else{let Te=p.getViewSubImage(u,ce);Jt=Te.viewport,qt===0&&(t.setRenderTargetTextures(_,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(_))}let Vt=L[qt];Vt===void 0&&(Vt=new ln,Vt.layers.enable(qt),Vt.viewport=new Le,L[qt]=Vt),Vt.matrix.fromArray(ce.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(ce.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),qt===0&&(O.matrix.copy(Vt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Rt===!0&&O.cameras.push(Vt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=i.getBinding();let qt=p.getDepthInformation(nt[0]);qt&&qt.isValid&&qt.texture&&g.init(qt,s.renderState)}if(Ut&&Ut.includes("camera-access")&&M){t.state.unbindTexture(),p=i.getBinding();for(let qt=0;qt<nt.length;qt++){let ce=nt[qt].camera;if(ce){let Jt=f[ce];Jt||(Jt=new Dl,f[ce]=Jt);let Vt=p.getCameraImage(ce);Jt.sourceTexture=Vt}}}}for(let nt=0;nt<E.length;nt++){let Rt=A[nt],Ut=E[nt];Rt!==null&&Ut!==void 0&&Ut.update(Rt,ot,c||r)}It&&It(Q,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),v=null}let ie=new ny;ie.setAnimationLoop(le),this.setAnimationLoop=function(Q){It=Q},this.dispose=function(){}}},cR=new ge,ly=new Ft;ly.set(-1,0,0,0,1,0,0,0,1);function uR(e,t){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,nm(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,m,S,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(g,f):f.isMeshLambertMaterial?(a(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(g,f),p(g,f)):f.isMeshPhongMaterial?(a(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(g,f),u(g,f),f.isMeshPhysicalMaterial&&d(g,f,_)):f.isMeshMatcapMaterial?(a(g,f),v(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),M(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,m,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Pn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Pn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let m=t.get(f),S=m.envMap,_=m.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(cR.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ly),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=S*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function p(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,m){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function M(g,f){let m=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hR(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,E){let A=E.program;i.uniformBlockBinding(_,A)}function c(_,E){let A=s[_.id];A===void 0&&(g(_),A=h(_),s[_.id]=A,_.addEventListener("dispose",m));let w=E.program;i.updateUBOMapping(_,w);let y=t.render.frame;a[_.id]!==y&&(u(_),a[_.id]=y)}function h(_){let E=p();_.__bindingPointIndex=E;let A=e.createBuffer(),w=_.__size,y=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,w,y),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,E,A),A}function p(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return Ot("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let E=s[_.id],A=_.uniforms,w=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let y=0,T=A.length;y<T;y++){let R=A[y];if(Array.isArray(R))for(let L=0,O=R.length;L<O;L++)d(R[L],y,L,w);else d(R,y,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(_,E,A,w){if(M(_,E,A,w)===!0){let y=_.__offset,T=_.value;if(Array.isArray(T)){let R=0;for(let L=0;L<T.length;L++){let O=T[L],W=f(O);v(O,_.__data,R),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(R+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(T,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,y,_.__data)}}function v(_,E,A){typeof _=="number"||typeof _=="boolean"?E[0]=_:_.isMatrix3?(E[0]=_.elements[0],E[1]=_.elements[1],E[2]=_.elements[2],E[3]=0,E[4]=_.elements[3],E[5]=_.elements[4],E[6]=_.elements[5],E[7]=0,E[8]=_.elements[6],E[9]=_.elements[7],E[10]=_.elements[8],E[11]=0):ArrayBuffer.isView(_)?E.set(new _.constructor(_.buffer,_.byteOffset,E.length)):_.toArray(E,A)}function M(_,E,A,w){let y=_.value,T=E+"_"+A;if(w[T]===void 0)return typeof y=="number"||typeof y=="boolean"?w[T]=y:ArrayBuffer.isView(y)?w[T]=y.slice():w[T]=y.clone(),!0;{let R=w[T];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(_){let E=_.uniforms,A=0,w=16;for(let T=0,R=E.length;T<R;T++){let L=Array.isArray(E[T])?E[T]:[E[T]];for(let O=0,W=L.length;O<W;O++){let Z=L[O],F=Array.isArray(Z.value)?Z.value:[Z.value];for(let X=0,k=F.length;X<k;X++){let $=F[X],it=f($),G=A%w,et=G%it.boundary,dt=G+et;A+=et,dt!==0&&w-dt<it.storage&&(A+=w-dt),Z.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=A,A+=it.storage}}}let y=A%w;return y>0&&(A+=w-y),_.__size=A,_.__cache={},this}function f(_){let E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=48,E.storage=48):_.isMatrix4?(E.boundary=64,E.storage=64):_.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(E.boundary=16,E.storage=_.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",_),E}function m(_){let E=_.target;E.removeEventListener("dispose",m);let A=r.indexOf(E.__bindingPointIndex);r.splice(A,1),e.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function S(){for(let _ in s)e.deleteBuffer(s[_]);r=[],s={},a={}}return{bind:l,update:c,dispose:S}}var fR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function dR(){return $i===null&&($i=new eh(fR,16,16,ua,gi),$i.name="DFG_LUT",$i.minFilter=Ke,$i.magFilter=Ke,$i.wrapS=Zi,$i.wrapT=Zi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var ff=class{constructor(t={}){let{canvas:n=A_(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Wn}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let M=d,g=new Set([wh,Ah,Th]),f=new Set([Wn,Fi,ho,fo,bh,Eh]),m=new Uint32Array(4),S=new Int32Array(4),_=new U,E=null,A=null,w=[],y=[],T=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,W=null,Z=null,F=null;this._outputColorSpace=vn;let X=0,k=0,$=null,it=-1,G=null,et=new Le,dt=new Le,It=null,le=new Wt(0),ie=0,Q=n.width,ot=n.height,nt=1,Rt=null,Ut=null,Dt=new Le(0,0,Q,ot),xe=new Le(0,0,Q,ot),qt=!1,ce=new ro,Jt=!1,Vt=!1,Te=new ge,We=new U,Ze=new Le,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function Ae(){return $===null?nt:1}let N=i;function Xe(b,I){return n.getContext(b,I)}try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"185"}`),n.addEventListener("webglcontextlost",Re,!1),n.addEventListener("webglcontextrestored",Se,!1),n.addEventListener("webglcontextcreationerror",Dn,!1),N===null){let I="webgl2";if(N=Xe(I,b),N===null)throw Xe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(b){throw Ot("WebGLRenderer: "+b.message),b}let re,C,x,P,z,q,at,lt,Y,K,ft,Tt,ut,ht,Ct,Lt,Nt,D,st,J,rt,gt,tt;function xt(){re=new xw(N),re.init(),rt=new rR(N,re),C=new fw(N,re,t,rt),x=new sR(N,re),C.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),W=N.createFramebuffer(),Z=N.createFramebuffer(),F=N.createFramebuffer(),P=new bw(N),z=new WC,q=new aR(N,re,x,z,C,rt,P),at=new yw(R),lt=new wE(N),gt=new uw(N,lt),Y=new Sw(N,lt,P,gt),K=new Tw(N,Y,lt,gt,P),D=new Ew(N,C,q),Ct=new dw(z),ft=new kC(R,at,re,C,gt,Ct),Tt=new uR(R,z),ut=new qC,ht=new jC(re),Nt=new cw(R,at,x,K,v,l),Lt=new iR(R,K,C),tt=new hR(N,P,C,x),st=new hw(N,re,P),J=new Mw(N,re,P),P.programs=ft.programs,R.capabilities=C,R.extensions=re,R.properties=z,R.renderLists=ut,R.shadowMap=Lt,R.state=x,R.info=P}xt(),M!==Wn&&(T=new ww(M,n.width,n.height,o,s,a));let St=new xm(R,N);this.xr=St,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=re.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=re.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(b){b!==void 0&&(nt=b,this.setSize(Q,ot,!1))},this.getSize=function(b){return b.set(Q,ot)},this.setSize=function(b,I,V=!0){if(St.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=b,ot=I,n.width=Math.floor(b*nt),n.height=Math.floor(I*nt),V===!0&&(n.style.width=b+"px",n.style.height=I+"px"),T!==null&&T.setSize(n.width,n.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(Q*nt,ot*nt).floor()},this.setDrawingBufferSize=function(b,I,V){Q=b,ot=I,nt=V,n.width=Math.floor(b*V),n.height=Math.floor(I*V),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(M===Wn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(et)},this.getViewport=function(b){return b.copy(Dt)},this.setViewport=function(b,I,V,H){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,I,V,H),x.viewport(et.copy(Dt).multiplyScalar(nt).round())},this.getScissor=function(b){return b.copy(xe)},this.setScissor=function(b,I,V,H){b.isVector4?xe.set(b.x,b.y,b.z,b.w):xe.set(b,I,V,H),x.scissor(dt.copy(xe).multiplyScalar(nt).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(b){x.setScissorTest(qt=b)},this.setOpaqueSort=function(b){Rt=b},this.setTransparentSort=function(b){Ut=b},this.getClearColor=function(b){return b.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,V=!0){let H=0;if(b){let B=!1;if($!==null){let mt=$.texture.format;B=g.has(mt)}if(B){let mt=$.texture.type,yt=f.has(mt),pt=Nt.getClearColor(),Mt=Nt.getClearAlpha(),At=pt.r,Bt=pt.g,kt=pt.b;yt?(m[0]=At,m[1]=Bt,m[2]=kt,m[3]=Mt,N.clearBufferuiv(N.COLOR,0,m)):(S[0]=At,S[1]=Bt,S[2]=kt,S[3]=Mt,N.clearBufferiv(N.COLOR,0,S))}else H|=N.COLOR_BUFFER_BIT}I&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",Se,!1),n.removeEventListener("webglcontextcreationerror",Dn,!1),Nt.dispose(),ut.dispose(),ht.dispose(),z.dispose(),at.dispose(),K.dispose(),gt.dispose(),tt.dispose(),ft.dispose(),St.dispose(),St.removeEventListener("sessionstart",cs),St.removeEventListener("sessionend",wr),$n.stop()};function Re(b){b.preventDefault(),Sl("WebGLRenderer: Context Lost."),L=!0}function Se(){Sl("WebGLRenderer: Context Restored."),L=!1;let b=P.autoReset,I=Lt.enabled,V=Lt.autoUpdate,H=Lt.needsUpdate,B=Lt.type;xt(),P.autoReset=b,Lt.enabled=I,Lt.autoUpdate=V,Lt.needsUpdate=H,Lt.type=B}function Dn(b){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pn(b){let I=b.target;I.removeEventListener("dispose",pn),ks(I)}function ks(b){di(b),z.remove(b)}function di(b){let I=z.get(b).programs;I!==void 0&&(I.forEach(function(V){ft.releaseProgram(V)}),b.isShaderMaterial&&ft.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,V,H,B,mt){I===null&&(I=ae);let yt=B.isMesh&&B.matrixWorld.determinantAffine()<0,pt=Dr(b,I,V,H,B);x.setMaterial(H,yt);let Mt=V.index,At=1;if(H.wireframe===!0){if(Mt=Y.getWireframeAttribute(V),Mt===void 0)return;At=2}let Bt=V.drawRange,kt=V.attributes.position,bt=Bt.start*At,ue=(Bt.start+Bt.count)*At;mt!==null&&(bt=Math.max(bt,mt.start*At),ue=Math.min(ue,(mt.start+mt.count)*At)),Mt!==null?(bt=Math.max(bt,0),ue=Math.min(ue,Mt.count)):kt!=null&&(bt=Math.max(bt,0),ue=Math.min(ue,kt.count));let Be=ue-bt;if(Be<0||Be===1/0)return;gt.setup(B,H,pt,V,Mt);let vt,Et=st;if(Mt!==null&&(vt=lt.get(Mt),Et=J,Et.setIndex(vt)),B.isMesh)H.wireframe===!0?(x.setLineWidth(H.wireframeLinewidth*Ae()),Et.setMode(N.LINES)):Et.setMode(N.TRIANGLES);else if(B.isLine){let Kt=H.linewidth;Kt===void 0&&(Kt=1),x.setLineWidth(Kt*Ae()),B.isLineSegments?Et.setMode(N.LINES):B.isLineLoop?Et.setMode(N.LINE_LOOP):Et.setMode(N.LINE_STRIP)}else B.isPoints?Et.setMode(N.POINTS):B.isSprite&&Et.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Et.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Kt=B._multiDrawStarts,ct=B._multiDrawCounts,mn=B._multiDrawCount,Yt=Mt?lt.get(Mt).bytesPerElement:1,en=z.get(H).currentProgram.getUniforms();for(let gn=0;gn<mn;gn++)en.setValue(N,"_gl_DrawID",gn),Et.render(Kt[gn]/Yt,ct[gn])}else if(B.isInstancedMesh)Et.renderInstances(bt,Be,B.count);else if(V.isInstancedBufferGeometry){let Kt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ct=Math.min(V.instanceCount,Kt);Et.renderInstances(bt,Be,ct)}else Et.render(bt,Be)};function hu(b,I,V){b.transparent===!0&&b.side===kn&&b.forceSinglePass===!1?(b.side=Pn,b.needsUpdate=!0,qs(b,I,V),b.side=Pi,b.needsUpdate=!0,qs(b,I,V),b.side=kn):qs(b,I,V)}this.compile=function(b,I,V=null){V===null&&(V=b),A=ht.get(V),A.init(I),y.push(A),V.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),b!==V&&b.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(A.pushLight(B),B.castShadow&&A.pushShadow(B))}),A.setupLights();let H=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let mt=B.material;if(mt)if(Array.isArray(mt))for(let yt=0;yt<mt.length;yt++){let pt=mt[yt];hu(pt,V,B),H.add(pt)}else hu(mt,V,B),H.add(mt)}),A=y.pop(),H},this.compileAsync=function(b,I,V=null){let H=this.compile(b,I,V);return new Promise(B=>{function mt(){if(H.forEach(function(yt){z.get(yt).currentProgram.isReady()&&H.delete(yt)}),H.size===0){B(b);return}setTimeout(mt,10)}re.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ar=null;function ol(b){Ar&&Ar(b)}function cs(){$n.stop()}function wr(){$n.start()}let $n=new ny;$n.setAnimationLoop(ol),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(b){Ar=b,St.setAnimationLoop(b),b===null?$n.stop():$n.start()},St.addEventListener("sessionstart",cs),St.addEventListener("sessionend",wr),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(b,I);let V=St.enabled===!0&&St.isPresenting===!0,H=T!==null&&($===null||V)&&T.begin(R,$);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(I),I=St.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,I,$),A=ht.get(b,y.length),A.init(I),A.state.textureUnits=q.getTextureUnits(),y.push(A),Te.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),ce.setFromProjectionMatrix(Te,Ii,I.reversedDepth),Vt=this.localClippingEnabled,Jt=Ct.init(this.clippingPlanes,Vt),E=ut.get(b,w.length),E.init(),w.push(E),St.enabled===!0&&St.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&Ws(yt,I,-1/0,R.sortObjects)}Ws(b,I,0,R.sortObjects),E.finish(),R.sortObjects===!0&&E.sort(Rt,Ut,I.reversedDepth),Ht=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Ht&&Nt.addToRenderList(E,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Jt===!0&&Ct.beginShadows();let B=A.state.shadowsArray;if(Lt.render(B,b,I),Jt===!0&&Ct.endShadows(),(H&&T.hasRenderPass())===!1){let yt=E.opaque,pt=E.transmissive;if(A.setupLights(),I.isArrayCamera){let Mt=I.cameras;if(pt.length>0)for(let At=0,Bt=Mt.length;At<Bt;At++){let kt=Mt[At];Xs(yt,pt,b,kt)}Ht&&Nt.render(b);for(let At=0,Bt=Mt.length;At<Bt;At++){let kt=Mt[At];Cr(E,b,kt,kt.viewport)}}else pt.length>0&&Xs(yt,pt,b,I),Ht&&Nt.render(b),Cr(E,b,I)}$!==null&&k===0&&(q.updateMultisampleRenderTarget($),q.updateRenderTargetMipmap($)),H&&T.end(R),b.isScene===!0&&b.onAfterRender(R,b,I),gt.resetDefaultState(),it=-1,G=null,y.pop(),y.length>0?(A=y[y.length-1],q.setTextureUnits(A.state.textureUnits),Jt===!0&&Ct.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,w.pop(),w.length>0?E=w[w.length-1]:E=null,O!==null&&O.renderEnd()};function Ws(b,I,V,H){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLightProbeGrid)A.pushLightProbeGrid(b);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ce.intersectsSprite(b)){H&&Ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Te);let yt=K.update(b),pt=b.material;pt.visible&&E.push(b,yt,pt,V,Ze.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ce.intersectsObject(b))){let yt=K.update(b),pt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ze.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ze.copy(yt.boundingSphere.center)),Ze.applyMatrix4(b.matrixWorld).applyMatrix4(Te)),Array.isArray(pt)){let Mt=yt.groups;for(let At=0,Bt=Mt.length;At<Bt;At++){let kt=Mt[At],bt=pt[kt.materialIndex];bt&&bt.visible&&E.push(b,yt,bt,V,Ze.z,kt)}}else pt.visible&&E.push(b,yt,pt,V,Ze.z,null)}}let mt=b.children;for(let yt=0,pt=mt.length;yt<pt;yt++)Ws(mt[yt],I,V,H)}function Cr(b,I,V,H){let{opaque:B,transmissive:mt,transparent:yt}=b;A.setupLightsView(V),Jt===!0&&Ct.setGlobalState(R.clippingPlanes,V),H&&x.viewport(et.copy(H)),B.length>0&&Va(B,I,V),mt.length>0&&Va(mt,I,V),yt.length>0&&Va(yt,I,V),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Xs(b,I,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let bt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new In(1,1,{generateMipmaps:!0,type:bt?gi:Wn,minFilter:la,samples:Math.max(4,C.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let mt=A.state.transmissionRenderTarget[H.id],yt=H.viewport||et;mt.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(le),ie=R.getClearAlpha(),ie<1&&R.setClearColor(16777215,.5),R.clear(),Ht&&Nt.render(V);let Bt=R.toneMapping;R.toneMapping=zi;let kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Jt===!0&&Ct.setGlobalState(R.clippingPlanes,H),Va(b,V,H),q.updateMultisampleRenderTarget(mt),q.updateRenderTargetMipmap(mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let ue=0,Be=I.length;ue<Be;ue++){let vt=I[ue],{object:Et,geometry:Kt,material:ct,group:mn}=vt;if(ct.side===kn&&Et.layers.test(H.layers)){let Yt=ct.side;ct.side=Pn,ct.needsUpdate=!0,Rr(Et,V,H,Kt,ct,mn),ct.side=Yt,ct.needsUpdate=!0,bt=!0}}bt===!0&&(q.updateMultisampleRenderTarget(mt),q.updateRenderTargetMipmap(mt))}R.setRenderTarget(pt,Mt,At),R.setClearColor(le,ie),kt!==void 0&&(H.viewport=kt),R.toneMapping=Bt}function Va(b,I,V){let H=I.isScene===!0?I.overrideMaterial:null;for(let B=0,mt=b.length;B<mt;B++){let yt=b[B],{object:pt,geometry:Mt,group:At}=yt,Bt=yt.material;Bt.allowOverride===!0&&H!==null&&(Bt=H),pt.layers.test(V.layers)&&Rr(pt,I,V,Mt,Bt,At)}}function Rr(b,I,V,H,B,mt){b.onBeforeRender(R,I,V,H,B,mt),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(R,I,V,H,b,mt),B.transparent===!0&&B.side===kn&&B.forceSinglePass===!1?(B.side=Pn,B.needsUpdate=!0,R.renderBufferDirect(V,I,H,B,b,mt),B.side=Pi,B.needsUpdate=!0,R.renderBufferDirect(V,I,H,B,b,mt),B.side=kn):R.renderBufferDirect(V,I,H,B,b,mt),b.onAfterRender(R,I,V,H,B,mt)}function qs(b,I,V){I.isScene!==!0&&(I=ae);let H=z.get(b),B=A.state.lights,mt=A.state.shadowsArray,yt=B.state.version,pt=ft.getParameters(b,B.state,mt,I,V,A.state.lightProbeGridArray),Mt=ft.getProgramCacheKey(pt),At=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;let Bt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=at.get(b.envMap||H.environment,Bt),H.envMapRotation=H.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",pn),At=new Map,H.programs=At);let kt=At.get(Mt);if(kt!==void 0){if(H.currentProgram===kt&&H.lightsStateVersion===yt)return Lr(b,pt),kt}else pt.uniforms=ft.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,V,pt),b.onBeforeCompile(pt,R),kt=ft.acquireProgram(pt,Mt),At.set(Mt,kt),H.uniforms=pt.uniforms;let bt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(bt.clippingPlanes=Ct.uniform),Lr(b,pt),H.needsLights=Zd(b),H.lightsStateVersion=yt,H.needsLights&&(bt.ambientLightColor.value=B.state.ambient,bt.lightProbe.value=B.state.probe,bt.directionalLights.value=B.state.directional,bt.directionalLightShadows.value=B.state.directionalShadow,bt.spotLights.value=B.state.spot,bt.spotLightShadows.value=B.state.spotShadow,bt.rectAreaLights.value=B.state.rectArea,bt.ltc_1.value=B.state.rectAreaLTC1,bt.ltc_2.value=B.state.rectAreaLTC2,bt.pointLights.value=B.state.point,bt.pointLightShadows.value=B.state.pointShadow,bt.hemisphereLights.value=B.state.hemi,bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,bt.spotLightMatrix.value=B.state.spotLightMatrix,bt.spotLightMap.value=B.state.spotLightMap,bt.pointShadowMatrix.value=B.state.pointShadowMatrix),H.lightProbeGrid=A.state.lightProbeGridArray.length>0,H.currentProgram=kt,H.uniformsList=null,kt}function Wi(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=mo.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Lr(b,I){let V=z.get(b);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function Ga(b,I){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;_.setFromMatrixPosition(I.matrixWorld);for(let V=0,H=b.length;V<H;V++){let B=b[V];if(B.texture!==null&&B.boundingBox.containsPoint(_))return B}return null}function Dr(b,I,V,H,B){I.isScene!==!0&&(I=ae),q.resetTextureUnits();let mt=I.fog,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,pt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ee.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,At=at.get(H.envMap||yt,Mt),Bt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,kt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!V.morphAttributes.position,ue=!!V.morphAttributes.normal,Be=!!V.morphAttributes.color,vt=zi;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(vt=R.toneMapping);let Et=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Kt=Et!==void 0?Et.length:0,ct=z.get(H),mn=A.state.lights;if(Jt===!0&&(Vt===!0||b!==G)){let Me=b===G&&H.id===it;Ct.setState(H,b,Me)}let Yt=!1;H.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==mn.state.version||ct.outputColorSpace!==pt||B.isBatchedMesh&&ct.batching===!1||!B.isBatchedMesh&&ct.batching===!0||B.isBatchedMesh&&ct.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ct.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ct.instancing===!1||!B.isInstancedMesh&&ct.instancing===!0||B.isSkinnedMesh&&ct.skinning===!1||!B.isSkinnedMesh&&ct.skinning===!0||B.isInstancedMesh&&ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ct.instancingMorph===!1&&B.morphTexture!==null||ct.envMap!==At||H.fog===!0&&ct.fog!==mt||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==Ct.numPlanes||ct.numIntersection!==Ct.numIntersection)||ct.vertexAlphas!==Bt||ct.vertexTangents!==kt||ct.morphTargets!==bt||ct.morphNormals!==ue||ct.morphColors!==Be||ct.toneMapping!==vt||ct.morphTargetsCount!==Kt||!!ct.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Yt=!0):(Yt=!0,ct.__version=H.version);let en=ct.currentProgram;Yt===!0&&(en=qs(H,I,B),O&&H.isNodeMaterial&&O.onUpdateProgram(H,en,ct));let gn=!1,Un=!1,Ri=!1,oe=en.getUniforms(),ze=ct.uniforms;if(x.useProgram(en.program)&&(gn=!0,Un=!0,Ri=!0),H.id!==it&&(it=H.id,Un=!0),ct.needsLights){let Me=Ga(A.state.lightProbeGridArray,B);ct.lightProbeGrid!==Me&&(ct.lightProbeGrid=Me,Un=!0)}if(gn||G!==b){x.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),oe.setValue(N,"projectionMatrix",b.projectionMatrix),oe.setValue(N,"viewMatrix",b.matrixWorldInverse);let Ys=oe.map.cameraPosition;Ys!==void 0&&Ys.setValue(N,We.setFromMatrixPosition(b.matrixWorld)),C.logarithmicDepthBuffer&&oe.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&oe.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),G!==b&&(G=b,Un=!0,Ri=!0)}if(ct.needsLights&&(mn.state.directionalShadowMap.length>0&&oe.setValue(N,"directionalShadowMap",mn.state.directionalShadowMap,q),mn.state.spotShadowMap.length>0&&oe.setValue(N,"spotShadowMap",mn.state.spotShadowMap,q),mn.state.pointShadowMap.length>0&&oe.setValue(N,"pointShadowMap",mn.state.pointShadowMap,q)),B.isSkinnedMesh){oe.setOptional(N,B,"bindMatrix"),oe.setOptional(N,B,"bindMatrixInverse");let Me=B.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),oe.setValue(N,"boneTexture",Me.boneTexture,q))}B.isBatchedMesh&&(oe.setOptional(N,B,"batchingTexture"),oe.setValue(N,"batchingTexture",B._matricesTexture,q),oe.setOptional(N,B,"batchingIdTexture"),oe.setValue(N,"batchingIdTexture",B._indirectTexture,q),oe.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&oe.setValue(N,"batchingColorTexture",B._colorsTexture,q));let Xi=V.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&D.update(B,V,en),(Un||ct.receiveShadow!==B.receiveShadow)&&(ct.receiveShadow=B.receiveShadow,oe.setValue(N,"receiveShadow",B.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(ze.envMapIntensity.value=I.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=dR()),Un){if(oe.setValue(N,"toneMappingExposure",R.toneMappingExposure),ct.needsLights&&ka(ze,Ri),mt&&H.fog===!0&&Tt.refreshFogUniforms(ze,mt),Tt.refreshMaterialUniforms(ze,H,nt,ot,A.state.transmissionRenderTarget[b.id]),ct.needsLights&&ct.lightProbeGrid){let Me=ct.lightProbeGrid;ze.probesSH.value=Me.texture,ze.probesMin.value.copy(Me.boundingBox.min),ze.probesMax.value.copy(Me.boundingBox.max),ze.probesResolution.value.copy(Me.resolution)}mo.upload(N,Wi(ct),ze,q)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(mo.upload(N,Wi(ct),ze,q),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&oe.setValue(N,"center",B.center),oe.setValue(N,"modelViewMatrix",B.modelViewMatrix),oe.setValue(N,"normalMatrix",B.normalMatrix),oe.setValue(N,"modelMatrix",B.matrixWorld),H.uniformsGroups!==void 0){let Me=H.uniformsGroups;for(let Ys=0,Ur=Me.length;Ys<Ur;Ys++){let uv=Me[Ys];tt.update(uv,en),tt.bind(uv,en)}}return en}function ka(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Zd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(b,I,V){let H=z.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),z.get(b.texture).__webglTexture=I,z.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let V=z.get(b);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,V=0){$=b,X=I,k=V;let H=null,B=!1,mt=!1;if(b){let pt=z.get(b);if(pt.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(N.FRAMEBUFFER,pt.__webglFramebuffer),et.copy(b.viewport),dt.copy(b.scissor),It=b.scissorTest,x.viewport(et),x.scissor(dt),x.setScissorTest(It),it=-1;return}else if(pt.__webglFramebuffer===void 0)q.setupRenderTarget(b);else if(pt.__hasExternalTextures)q.rebindTextures(b,z.get(b.texture).__webglTexture,z.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Bt=b.depthTexture;if(pt.__boundDepthTexture!==Bt){if(Bt!==null&&z.has(Bt)&&(b.width!==Bt.image.width||b.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(b)}}let Mt=b.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let At=z.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(At[I])?H=At[I][V]:H=At[I],B=!0):b.samples>0&&q.useMultisampledRTT(b)===!1?H=z.get(b).__webglMultisampledFramebuffer:Array.isArray(At)?H=At[V]:H=At,et.copy(b.viewport),dt.copy(b.scissor),It=b.scissorTest}else et.copy(Dt).multiplyScalar(nt).floor(),dt.copy(xe).multiplyScalar(nt).floor(),It=qt;if(V!==0&&(H=W),x.bindFramebuffer(N.FRAMEBUFFER,H)&&x.drawBuffers(b,H),x.viewport(et),x.scissor(dt),x.setScissorTest(It),B){let pt=z.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,V)}else if(mt){let pt=I;for(let Mt=0;Mt<b.textures.length;Mt++){let At=z.get(b.textures[Mt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Mt,At.__webglTexture,V,pt)}}else if(b!==null&&V!==0){let pt=z.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pt.__webglTexture,V)}it=-1},this.readRenderTargetPixels=function(b,I,V,H,B,mt,yt,pt=0){if(!(b&&b.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=z.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Mt=Mt[yt]),Mt){x.bindFramebuffer(N.FRAMEBUFFER,Mt);try{let At=b.textures[pt],Bt=At.format,kt=At.type;if(b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt),!C.textureFormatReadable(Bt)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(kt)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-H&&V>=0&&V<=b.height-B&&N.readPixels(I,V,H,B,rt.convert(Bt),rt.convert(kt),mt)}finally{let At=$!==null?z.get($).__webglFramebuffer:null;x.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,I,V,H,B,mt,yt,pt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=z.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(Mt=Mt[yt]),Mt)if(I>=0&&I<=b.width-H&&V>=0&&V<=b.height-B){x.bindFramebuffer(N.FRAMEBUFFER,Mt);let At=b.textures[pt],Bt=At.format,kt=At.type;if(b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pt),!C.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(I,V,H,B,rt.convert(Bt),rt.convert(kt),0);let ue=$!==null?z.get($).__webglFramebuffer:null;x.bindFramebuffer(N.FRAMEBUFFER,ue);let Be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await C_(N,Be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.deleteBuffer(bt),N.deleteSync(Be),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,V=0){let H=Math.pow(2,-V),B=Math.floor(b.image.width*H),mt=Math.floor(b.image.height*H),yt=I!==null?I.x:0,pt=I!==null?I.y:0;q.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,yt,pt,B,mt),x.unbindTexture()},this.copyTextureToTexture=function(b,I,V=null,H=null,B=0,mt=0){let yt,pt,Mt,At,Bt,kt,bt,ue,Be,vt=b.isCompressedTexture?b.mipmaps[mt]:b.image;if(V!==null)yt=V.max.x-V.min.x,pt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,At=V.min.x,Bt=V.min.y,kt=V.isBox3?V.min.z:0;else{let ze=Math.pow(2,-B);yt=Math.floor(vt.width*ze),pt=Math.floor(vt.height*ze),b.isDataArrayTexture?Mt=vt.depth:b.isData3DTexture?Mt=Math.floor(vt.depth*ze):Mt=1,At=0,Bt=0,kt=0}H!==null?(bt=H.x,ue=H.y,Be=H.z):(bt=0,ue=0,Be=0);let Et=rt.convert(I.format),Kt=rt.convert(I.type),ct;I.isData3DTexture?(q.setTexture3D(I,0),ct=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(q.setTexture2DArray(I,0),ct=N.TEXTURE_2D_ARRAY):(q.setTexture2D(I,0),ct=N.TEXTURE_2D),x.activeTexture(N.TEXTURE0),x.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),x.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),x.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let mn=x.getParameter(N.UNPACK_ROW_LENGTH),Yt=x.getParameter(N.UNPACK_IMAGE_HEIGHT),en=x.getParameter(N.UNPACK_SKIP_PIXELS),gn=x.getParameter(N.UNPACK_SKIP_ROWS),Un=x.getParameter(N.UNPACK_SKIP_IMAGES);x.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),x.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),x.pixelStorei(N.UNPACK_SKIP_PIXELS,At),x.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),x.pixelStorei(N.UNPACK_SKIP_IMAGES,kt);let Ri=b.isDataArrayTexture||b.isData3DTexture,oe=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let ze=z.get(b),Xi=z.get(I),Me=z.get(ze.__renderTarget),Ys=z.get(Xi.__renderTarget);x.bindFramebuffer(N.READ_FRAMEBUFFER,Me.__webglFramebuffer),x.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ys.__webglFramebuffer);for(let Ur=0;Ur<Mt;Ur++)Ri&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,z.get(b).__webglTexture,B,kt+Ur),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,z.get(I).__webglTexture,mt,Be+Ur)),N.blitFramebuffer(At,Bt,yt,pt,bt,ue,yt,pt,N.DEPTH_BUFFER_BIT,N.NEAREST);x.bindFramebuffer(N.READ_FRAMEBUFFER,null),x.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||z.has(b)){let ze=z.get(b),Xi=z.get(I);x.bindFramebuffer(N.READ_FRAMEBUFFER,Z),x.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let Me=0;Me<Mt;Me++)Ri?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ze.__webglTexture,B,kt+Me):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ze.__webglTexture,B),oe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xi.__webglTexture,mt,Be+Me):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xi.__webglTexture,mt),B!==0?N.blitFramebuffer(At,Bt,yt,pt,bt,ue,yt,pt,N.COLOR_BUFFER_BIT,N.NEAREST):oe?N.copyTexSubImage3D(ct,mt,bt,ue,Be+Me,At,Bt,yt,pt):N.copyTexSubImage2D(ct,mt,bt,ue,At,Bt,yt,pt);x.bindFramebuffer(N.READ_FRAMEBUFFER,null),x.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else oe?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(ct,mt,bt,ue,Be,yt,pt,Mt,Et,Kt,vt.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(ct,mt,bt,ue,Be,yt,pt,Mt,Et,vt.data):N.texSubImage3D(ct,mt,bt,ue,Be,yt,pt,Mt,Et,Kt,vt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,bt,ue,yt,pt,Et,Kt,vt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,bt,ue,vt.width,vt.height,Et,vt.data):N.texSubImage2D(N.TEXTURE_2D,mt,bt,ue,yt,pt,Et,Kt,vt);x.pixelStorei(N.UNPACK_ROW_LENGTH,mn),x.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Yt),x.pixelStorei(N.UNPACK_SKIP_PIXELS,en),x.pixelStorei(N.UNPACK_SKIP_ROWS,gn),x.pixelStorei(N.UNPACK_SKIP_IMAGES,Un),mt===0&&I.generateMipmaps&&N.generateMipmap(ct),x.unbindTexture()},this.initRenderTarget=function(b){z.get(b).__webglFramebuffer===void 0&&q.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?q.setTextureCube(b,0):b.isData3DTexture?q.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?q.setTexture2DArray(b,0):q.setTexture2D(b,0),x.unbindTexture()},this.resetState=function(){X=0,k=0,$=null,x.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),n.unpackColorSpace=ee._getUnpackColorSpace()}};var uy=new ge,nc=new ge,hy=new ge,ic=new U,mf=class{constructor(){this.objects=[],this.element=null,this.camera=null,this._cachedCssW=-1,this._cachedCssH=-1}add(...t){for(let n of t)this.objects.indexOf(n)===-1&&this.objects.push(n);return this}remove(...t){for(let n of t){let i=this.objects.indexOf(n);i!==-1&&this.objects.splice(i,1)}return this}connect(t,n){this.camera=n,this.element=t.domElement}update(){let t=this.element,n=this.camera;if(t===null||n===null)return;let i=t.clientWidth,s=t.clientHeight;(i!==this._cachedCssW||s!==this._cachedCssH)&&(hy.set(i/2,0,0,i/2,0,-s/2,0,s/2,0,0,1,0,0,0,0,1),this._cachedCssW=i,this._cachedCssH=s);for(let a of this.objects){let r=a.material.map;if(!r||!r.isHTMLTexture)continue;let o=r.image;if(!o)continue;o.style.position="absolute",o.style.left="0",o.style.top="0",o.style.transformOrigin="0 0";let l=o.offsetWidth,c=o.offsetHeight,h=a.geometry;h.boundingBox||h.computeBoundingBox(),h.boundingBox.getSize(ic),uy.set(ic.x/l,0,0,-ic.x/2,0,-ic.y/c,0,ic.y/2,0,0,1,h.boundingBox.max.z,0,0,0,1),nc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),nc.multiply(a.matrixWorld),nc.multiply(uy),nc.premultiply(hy),o.style.transform="matrix3d("+nc.elements.join(",")+")"}}disconnect(){this.camera=null,this.element=null,this._cachedCssW=-1,this._cachedCssH=-1}};var o1=Nr(kb());var pe=Nr(au()),X3=["all","life","chat","study","other"],q3={all:"\u5168\u90E8",life:"\u751F\u6D3B",chat:"\u8BB0\u5F55",study:"\u5B66\u4E60",other:"\u5176\u4ED6"};function qd(e){let t=document.body.dataset.embed==="true";return{w:e?720:1200,h:e?(t?1560:1800):(t?1060:1500),floors:[e?385:330,e?690:785],books:Array.from({length:16},(i,s)=>({x:65+s%8*132,y:116+Math.floor(s/8)*140,width:90,height:168}))}}function Yb({tall:e,selected:t,choose:n,articles:i,category:s,setCategory:a,page:r,setPage:o,body:l}){if(new URLSearchParams(location.search).get("lampOnly")==="1")return null;let c=i.filter(d=>s==="all"||d.category===s),h=e?420:360,p=t?Math.max(1,e?Math.ceil(l.length/h):Math.ceil(l.length/(2*h))):1,v=t&&!e?l.slice(2*r*h,(2*r+1)*h):"",u=t?e?l.slice(r*h,(r+1)*h):l.slice((2*r+1)*h,(2*r+2)*h):"";return(0,pe.jsxs)("div",{className:"surface"+(e?" tall":""),children:[(0,pe.jsxs)("div",{className:"shelf-area",children:[(0,pe.jsxs)("div",{className:"shelf-heading",children:[(0,pe.jsx)("span",{children:"\u4E2A\u4EBA\u4E66\u67B6 / \u6587\u7AE0\u5B58\u6863"}),(0,pe.jsxs)("span",{children:[String(c.length).padStart(2,"0")," \u672C"]})]}),(0,pe.jsx)("nav",{className:"shelf-categories","aria-label":"\u6309\u6587\u7AE0\u5206\u7C7B\u7B5B\u9009",children:X3.map(d=>(0,pe.jsx)("button",{type:"button","data-category":d,"aria-pressed":s===d,children:q3[d]},d))}),(0,pe.jsx)("div",{className:"bookshelf","aria-label":"\u6587\u7AE0\u4E66\u67DC",children:c.map((d,v)=>(0,pe.jsxs)("button",{type:"button","data-article-index":i.indexOf(d),className:"shelf-book"+(t?.id===d.id?" selected":""),"aria-pressed":t?.id===d.id,"aria-label":"\u7FFB\u5F00\u300A"+d.title+"\u300B",children:[(0,pe.jsx)("span",{className:"book-date",children:d.publishDate.slice(0,7)}),(0,pe.jsx)("b",{children:d.title}),(0,pe.jsx)("small",{children:d.category})]},d.id))})]}),(0,pe.jsxs)("article",{className:"open-book"+(t?" is-open":""),"aria-label":t?"\u9605\u8BFB\u300A"+t.title+"\u300B":"\u6587\u7AE0\u9605\u8BFB\u533A",children:[(0,pe.jsxs)("section",{className:"book-page book-page-left",children:[(0,pe.jsxs)("span",{children:["ARTICLE / ",t?.publishDate.slice(0,7)||"2025"]}),(0,pe.jsx)("h2",{children:t?.title||"\u4ECE\u4E66\u67B6\u9009\u4E00\u7BC7\u6587\u7AE0"}),(0,pe.jsx)("p",{children:t?.subtitle||"\u62BD\u51FA\u4E66\u672C\uFF0C\u5728\u6A2A\u5411\u5927\u9875\u4E0A\u9605\u8BFB"}),v?(0,pe.jsx)("div",{className:"book-copy book-copy-left","aria-label":"\u4E0A\u4E00\u9875\u6B63\u6587",children:v}):(0,pe.jsx)("div",{className:"page-drawing book-tags",children:(t?.tags||[]).map((G,Et)=>(0,pe.jsx)("span",{children:G},Et))}),(0,pe.jsx)("small",{children:t?"\u6653\u96E8 / \u9605\u8BFB\u8BB0\u5F55":"\u6311\u4E00\u672C\u4E66\u5F00\u59CB\u8BFB\u3002"})]}),(0,pe.jsxs)("section",{className:"book-page book-page-right",children:[(0,pe.jsxs)("div",{className:"book-running",children:[(0,pe.jsx)("span",{children:"\u6653\u96E8 / \u9605\u8BFB\u8BB0\u5F55"}),(0,pe.jsx)("span",{children:t?`\u7B2C ${r+1} / ${p} \u9875`:"\u9009\u62E9\u4E00\u672C\u4E66"})]}),(0,pe.jsx)("div",{className:"book-copy","aria-live":"polite",children:t?u||"\uFF08\u8FD9\u9875\u6CA1\u6709\u66F4\u591A\u5185\u5BB9\uFF09":"\u4E66\u67B6\u5728\u4E0A\u65B9\u3002\u9009\u62E9\u6587\u7AE0\u540E\uFF0C\u539F\u6587\u5185\u5BB9\u4F1A\u5728\u8FD9\u91CC\u5C55\u5F00\u3002"}),(0,pe.jsxs)("div",{className:"book-footer",children:[(0,pe.jsx)("button",{type:"button","data-page":"previous",disabled:!t||r===0,children:"\u2190 \u4E0A\u4E00\u9875"}),(0,pe.jsx)("span",{children:t?t.title+" \xB7 "+(r+1)+" / "+p:"\u6587\u7AE0\u6B63\u6587"}),(0,pe.jsx)("button",{type:"button","data-page":"next",disabled:!t||r>=p-1,children:"\u4E0B\u4E00\u9875 \u2192"})]})]})]})]})}function Zb(e){let t=Array.from({length:19},()=>new Le(-1e4,-1e4,-9999,-9999)),n=new U,i=new wt,s={value:ji.degToRad(44)},a={value:!1},r={value:!0},o=new wt,l={value:-1};e.onBeforeCompile=u=>{Object.assign(u.uniforms,{objects:{value:t},lamp:{value:n},aim:{value:i},coneAngle:s,pixelMode:a,lightEnabled:r,sheet:{value:o},raised:l}),u.fragmentShader=`
      uniform vec4 objects[19];
      uniform vec3 lamp;
      uniform vec2 aim;
      uniform float coneAngle;
      uniform bool pixelMode;
      uniform bool lightEnabled;
      uniform vec2 sheet;
      uniform float raised;
      float boxAt(vec2 p,vec4 r){
        vec2 d = max(r.xy-p,p-r.zw);
        return 1.0-step(0.,max(d.x,d.y));
      }
    `+u.fragmentShader.replace("#include <map_fragment>",`
      float paper=texture2D(map,vMapUv).r;
      diffuseColor = vec4(1.);
    `).replace("#include <opaque_fragment>",`
      vec2 p = vec2(vMapUv.x,1.-vMapUv.y)*sheet;
      float readingPage=smoothstep(320.,390.,p.y);
      float shadow = 0.;
      for(int i=0;i<19;i++){
        vec4 rect=objects[i];
        float depth = i>=16 ? .082 : (float(i)==raised ? .22 : .05+.012*mod(float(i),3.));
        vec2 ray=(lamp.xy-p)*depth/max(.3,lamp.z);
        float qx=p.x+ray.x, qy=p.y+ray.y;
        float edge=max(max(rect.x-qx,qx-rect.z),max(rect.y-qy,qy-rect.w));
        float shadeMask=(1.-smoothstep(-.018,.012,edge))*(1.-boxAt(p,rect));
        shadow=max(shadow,shadeMask);
      }
      vec2 axis=aim-lamp.xy;
      float axisLength=max(length(axis),1.);
      vec2 direction=axis/axisLength;
      vec2 rayFromLamp=p-lamp.xy;
      float along=dot(rayFromLamp,direction);
      float across=abs(rayFromLamp.x*direction.y-rayFromLamp.y*direction.x);
      float coneRadius=max(3.,along*tan(coneAngle));
      float coneEdge=1.-smoothstep(coneRadius-38.,coneRadius+38.,across);
      float beam=coneEdge*smoothstep(0.,24.,along)*(1.-smoothstep(axisLength*.9,axisLength+100.,along))*(lightEnabled?1.:0.);
      vec3 flux=reflectedLight.directDiffuse*(1.-readingPage*.98);
      float lightLevel=max(flux.r,max(flux.g,flux.b));
      float strength=smoothstep(.005,.3,lightLevel);
      beam=max(beam,smoothstep(.015,.32,lightLevel)*.45);
      float pageShadow=mix(1.,.15,readingPage);
      vec3 pageTint=vec3(.24,.19,.13)*beam;
      vec3 pageLight=vec3(paper)*(1.+beam*.14)+pageTint*paper;
      pageLight*=1.-shadow*strength*.12*pageShadow;
      vec3 roomTone=pixelMode
        ? vec3(.78+beam*.12)
        : vec3(.54,.54,.54)+beam*vec3(.5,.42,.31);
      vec3 roomLight=paper*roomTone*(1.-shadow*max(strength,beam)*.62);
      outgoingLight=mix(roomLight,pageLight,readingPage);
      #include <opaque_fragment>
    `)};function c(u,d,v){let{w:M,h:g,books:f}=qd(u);o.set(M,g),l.value=d,t.forEach(w=>w.set(-1e4,-1e4,-9999,-9999));let m=v?.getBoundingClientRect();if(m&&m.width>0&&m.height>0){let w=(v?.offsetWidth||M)/m.width,y=(v?.offsetHeight||g)/m.height;v?.querySelectorAll(".shelf-book").forEach((T,R)=>{if(R>=10)return;let L=T.getBoundingClientRect(),O=(L.left-m.left)*w,W=(L.top-m.top)*y-(R===d?10:0);t[R].set(O,W,O+L.width*w,W+L.height*y)});return}let S=10,_=Math.min(82,Math.max(54,window.innerWidth*.068)),E=Math.min(20,Math.max(10,window.innerWidth*.014)),A=(M-(S*_+(S-1)*E))/2;f.slice(0,S).forEach(({y:w},y)=>{let T=A+y*(_+E),R=w-(y===d?10:0);t[y].set(T,R,T+_,R+168)})}let h=new U,p=new U;return{updateLayout:c,mode(u,d){a.value=u,r.value=d},position(u,d){u.getWorldPosition(h),d.worldToLocal(h),n.set((h.x+.5)*o.x,(.5-h.y)*o.y,h.z),u.target.getWorldPosition(p),d.worldToLocal(p),i.set((p.x+.5)*o.x,(.5-p.y)*o.y),s.value=u.angle}}}function Jb(e){let t=new In(1,1,{type:gi}),n=new $a,i=new tr(-1,1,1,-1,0,2),s=new On({transparent:!0,depthWrite:!1,uniforms:{frame:{value:t.texture},transparentBackground:{value:new URLSearchParams(location.search).get("lampOnly")==="1"},pixel:{value:!1},cell:{value:2},resolution:{value:new wt(1,1)}},vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 coord;
      uniform sampler2D frame;
      uniform bool pixel;
      uniform bool transparentBackground;
      uniform float cell;
      uniform vec2 resolution;
      void main(){
        vec2 sampleCoord=(floor(coord*resolution/cell)*cell+vec2(cell*.5))/resolution;
        vec4 source=texture2D(frame,pixel?sampleCoord:coord);
        float coverage=transparentBackground?clamp(source.a,0.,1.):1.;
        vec3 rgb=transparentBackground?source.rgb/max(coverage,.0001):source.rgb;
        float y=dot(rgb,vec3(.299,.587,.114));
        if(!pixel){
          gl_FragColor=vec4(rgb,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.a=coverage;
        }else{
          gl_FragColor=vec4(vec3(step(.58,y)),coverage);
        }
      }`}),a=new Fe(new Ss(2,2),s);return n.add(a),{size(r,o,l){t.setSize(Math.floor(r*l),Math.floor(o*l)),s.uniforms.cell.value=1,s.uniforms.resolution.value.set(t.width,t.height)},render(r,o,l){s.uniforms.pixel.value=l,e.setRenderTarget(t),e.render(r,o),e.setRenderTarget(null),e.render(n,i)},dispose(){t.dispose(),s.dispose(),a.geometry.dispose()}}}function Kb(){if(!window.__HTML_IN_CANVAS_POLYFILL__)return;let e=[globalThis.WebGLRenderingContext,globalThis.WebGL2RenderingContext];for(let t of e){if(!t)continue;let n=t.prototype,i=n.texElementImage2D;!i||i.length!==3||Object.defineProperty(n,"texElementImage2D",{configurable:!0,writable:!0,value:function(a,r,o,l,c,h){i.call(this,a,r,o,l,c,h)}})}}var te=Nr(au()),jn={enabled:!0,angle:44,brightness:1450,color:"#fff0dc"},Tr=new U(0,-1,0),FL=new U(0,1,0),cv=Tr.clone();function HL(){let t=window.pixelContent?.articles||[],n=(0,ye.useRef)(null),i=(0,ye.useRef)(null),s=(0,ye.useRef)(null),a=(0,ye.useRef)(new Wt),r=(0,ye.useRef)(null),o=(0,ye.useRef)(null),[l,c]=(0,ye.useState)(!1),[h,p]=(0,ye.useState)(-1),[u,d]=(0,ye.useState)(null),[v,M]=(0,ye.useState)("all"),[g,f]=(0,ye.useState)(0),[m,S]=(0,ye.useState)(""),[_,E]=(0,ye.useState)(()=>({...jn,color:location.hash==="#pixel"?"#ffffff":jn.color})),A=_.color==="#ffffff",w=(0,ye.useRef)({tall:l,selected:h}),y=(0,ye.useRef)(null);(0,ye.useEffect)(()=>{w.current={tall:l,selected:h},y.current?.()},[l,h]),(0,ye.useEffect)(()=>{function G(){E(et=>({...et,color:location.hash==="#pixel"?"#ffffff":jn.color}))}return window.addEventListener("hashchange",G),()=>window.removeEventListener("hashchange",G)},[]);let T=(0,ye.useRef)(_),[R,L]=(0,ye.useState)(!1),[O,W]=(0,ye.useState)(!1),[Z,F]=(0,ye.useState)("");(0,ye.useEffect)(()=>{let G=!0;if(f(0),S(""),!u)return;let et=new URL("../../../public/"+u.htmlPath.replace(/^\.\//,""),location.href);return fetch(et).then(dt=>{if(!dt.ok)throw Error("article unavailable");return dt.text()}).then(dt=>{if(!G)return;let It=new DOMParser().parseFromString(dt,"text/html").querySelector("article");S((It?.innerText||"").replace(/[ \t]+\n/g,"\n").replace(/\n[ \t]+/g,"\n").replace(/\n{3,}/g,"\n\n").trim()||"\u6682\u65f6\u65e0\u6cd5\u663e\u793a\u7684\u6b63\u6587\u5185\u5bb9\u3002")}).catch(()=>{G&&S("\u6587\u7AE0\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u672C\u5730\u6587\u7AE0\u6587\u4EF6\u3002")}),()=>{G=!1}},[u]);function X(G){d(G),p(G?t.indexOf(G):-1),f(0)}(0,ye.useEffect)(()=>{let G=i.current;if(!G)return;let et=dt=>{let It=dt.target.closest("button");if(It){if(It.dataset.articleIndex!==void 0){X(t[Number(It.dataset.articleIndex)]||null);return}if(It.dataset.category){M(It.dataset.category),X(null);return}It.dataset.page&&f(le=>Math.max(0,Math.min(Math.ceil(m.length/(l?600:960))-1,le+(It.dataset.page==="next"?1:-1))))}};return G.addEventListener("click",et),()=>G.removeEventListener("click",et)},[t,m,l]),(0,ye.useEffect)(()=>{let G=!0;return n.current?.setAttribute("layoutsubtree",""),Promise.resolve().then(()=>(r1(),a1)).then(({installHtmlInCanvasPolyfill:et})=>{G&&(et({force:!0}),Kb(),L(!0))}).catch(et=>{console.error("HTML-in-Canvas could not be initialized.",et),G&&F("HTML-in-Canvas is not available in this browser.")}),()=>{G=!1}},[]),(0,ye.useEffect)(()=>{if(!R)return;let G=n.current,et=i.current;if(!G||!et)return;let dt=!1,It=0,le=0,ie=0,Q=performance.now(),ot=0,nt=0,Rt=!1,Ut=-1,Dt=0,xe=0,qt=0,ce=0,Jt=!1,Vt=1/120,Te=1.22,We=1.18,Ze=new U(0,-9.81,0),ae=new U(0,4.72,1.18),Ht=new U(0,ae.y-Te,ae.z),Ae=Ht.clone(),N=new U(0,.3,.08),Xe=new U,re=N.clone(),C=new U,x=new U,P=new U,z=new U,q=new U,at=new U,lt=cv.clone(),Y=new U,K=new Gn,ft=new Gn,Tt=new Gn,ut=new wt,ht=new U,Ct=new mi(new U(0,0,1),-.08),Lt=new Gl,Nt;try{Nt=new ff({canvas:G,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch(vt){console.error(vt);let Et=window.setTimeout(()=>{dt||F("This experience needs WebGL to render the MORS\xB2 light study.")},0);return()=>{dt=!0,window.clearTimeout(Et)}}Nt.outputColorSpace=vn,Nt.toneMapping=Wl,Nt.toneMappingExposure=1.08;let lampOnly=new URLSearchParams(location.search).get("lampOnly")==="1";Nt.setClearColor(0,lampOnly?0:1);let D=new $a;D.background=lampOnly?null:new Wt(0);let st=new ln(37,1,.1,80);st.position.set(0,.2,13.6);let J=new Oi;J.position.set(0,-.35,0),D.add(J);let rt=new Ll(et);rt.colorSpace=vn,rt.minFilter=Ke,rt.magFilter=Ke,rt.generateMipmaps=!1;let gt=new Ss(1,1,1,1),tt=new ia({map:rt,color:16777215,roughness:.96,metalness:0,transparent:!0,alphaTest:.005,side:Pi}),xt=new Fe(gt,tt);xt.visible=!1,J.add(xt);let St=Zb(tt),Re=Jb(Nt),Se=new zl(16777215,16777215,.34);D.add(Se);let Dn=new Oi;D.add(Dn);let pn=new Fe(new na(.24,.3,.11,24),new Bi({color:16777215}));pn.position.copy(ae).add(new U(0,.08,0)),D.add(pn);let ks=new Fe(new na(.019,.019,1,10),new Bi({color:16777215}));D.add(ks);let di=new Oi;Dn.add(di);let hu=[new wt(.08,.08),new wt(.18,.02),new wt(.43,-.1),new wt(.82,-.25),new wt(1.08,-.36),new wt(1.1,-.41)],Ar=new ia({color:15658734,roughness:.36,metalness:.28,side:kn}),ol=new Fe(new Il(hu,48),Ar);ol.scale.set(1.18,.8,1.18),di.add(ol);let cs=new Fe(new Pl(1.095,.034,8,48),new Bi({color:16777215}));cs.rotation.x=Math.PI/2,cs.position.y=-.397,cs.scale.set(1.18,1,1.18),di.add(cs);let wr=new ia({color:new Wt(jn.color).multiplyScalar(.18),emissive:jn.color,emissiveIntensity:.42,roughness:.92,side:kn}),$n=new Fe(new Ul(1.055,48),wr);$n.rotation.x=Math.PI/2,$n.position.y=-.385,$n.scale.set(1.18,1,1.18),di.add($n);let Ws=new Fe(new na(.095,.12,.2,20),new Bi({color:16777215}));Ws.position.y=.08,di.add(Ws);let Cr=new ia({color:16777215,emissive:jn.color,emissiveIntensity:3.2,roughness:.2}),Xs=new Fe(new Ol(.16,20,12),Cr);Xs.scale.y=1.2,Xs.position.y=-.33,di.add(Xs);let Va=Zd(),Rr=new ao({map:Va,color:jn.color,transparent:!0,opacity:.86,depthWrite:!1,blending:uo}),qs=new Al(Rr);qs.position.y=-.36,qs.scale.set(.96,.96,.96),di.add(qs);let Wi=new Hl(jn.color,1,18,ji.degToRad(jn.angle),.88,2);Wi.power=jn.brightness,Wi.position.set(0,-.35,0),Wi.target.position.set(0,-7,0),di.add(Wi,Wi.target);let Lr=new Bi({color:jn.color,transparent:!0,opacity:.09,depthWrite:!1,side:kn,blending:uo}),Ga=new Fe(new Nl(4.1,lampOnly?34/3:6.2,48,1,!0),Lr);Ga.position.set(0,lampOnly?-.35-17/3:-3.45,-.08),Ga.renderOrder=1,di.add(Ga);let Dr=new Vl(jn.color,1,3.2,2);Dr.power=36,Dr.position.set(0,-.35,0),di.add(Dr);let shadeRig=new Oi;di.add(shadeRig),shadeRig.add(ol,cs,$n,Ws,Xs,qs,Wi,Wi.target,Dr),s.current={spot:Wi,bulbLight:Dr,bulbMaterial:Cr,glowMaterial:Rr,undersideMaterial:wr,cone:Ga,coneMaterial:Lr};let ka=new mf;ka.connect(Nt,st),ka.add(xt);function Zd(){let vt=document.createElement("canvas");vt.width=64,vt.height=64;let Et=vt.getContext("2d");if(Et){let ct=Et.createRadialGradient(32,32,0,32,32,32);ct.addColorStop(0,"rgba(255,255,255,1)"),ct.addColorStop(.16,"rgba(255,239,214,.72)"),ct.addColorStop(.46,"rgba(255,218,174,.18)"),ct.addColorStop(1,"rgba(255,209,160,0)"),Et.fillStyle=ct,Et.fillRect(0,0,64,64)}let Kt=new Rl(vt);return Kt.colorSpace=vn,Kt}function b(){let vt=Math.max(1,G.clientWidth),Et=Math.max(1,G.clientHeight),Kt=Math.min(window.devicePixelRatio||1,vt<760?1.25:1.5);Nt.setPixelRatio(Kt),Nt.setSize(vt,Et,!1),st.aspect=vt/Et,st.updateProjectionMatrix(),Re.size(vt,Et,Kt);let ct=Et>vt*1.05;c(ct);let{w:mn,h:Yt}=qd(ct),en=ct?8.2:12.8,gn=en*Yt/mn,shadeScale=lampOnly&&ct?.66:1.18;Te=1.22,shadeRig.scale.set(shadeScale,.8,shadeScale),ol.scale.set(1,1,1),cs.scale.set(1,1,1),$n.scale.set(1,1,1),qs.scale.set(.96,.96,.96),Ga.scale.set(1,1,1),lampOnly&&(Ga.geometry.dispose(),Ga.geometry=new na(1.055*shadeScale,1.055*shadeScale+(34/3)*Math.tan(ji.degToRad(34)),34/3,48,1,!0),Ga.position.set(0,-.385*.8-17/3,-.08)),xt.scale.set(en,gn,1),J.position.y=0,ae.set(0,gn/2+We-(ct?1.8:1.28)+(lampOnly&&ct?.42:0),1.18),pn.position.copy(ae),pn.position.y+=.08,bt();let Un=gn+(lampOnly?.8:.06),Ri=en+.05,oe=ji.degToRad(st.fov*.5),ze=Un/(2*Math.tan(oe)),Xi=Ri/(2*Math.tan(oe)*st.aspect),Me=lampOnly?ze:Math.max(ze,Xi);st.position.set(0,-.5,Me),st.lookAt(0,0,0),st.updateMatrixWorld(),ka.update(),G.requestPaint?.(),B()}function I(){q.copy(Ht).sub(ae).normalize(),Y.copy(ae).add(Ht).multiplyScalar(.5),ks.position.copy(Y),ks.scale.set(1,Te,1),Tt.setFromUnitVectors(FL,q),ks.quaternion.copy(Tt),Rt?(at.copy(N).sub(Ht).normalize(),lt.lerp(at,.32).normalize()):(K.setFromUnitVectors(Tr,q),at.copy(cv).applyQuaternion(K).normalize(),lt.lerp(at,.14).normalize()),ft.setFromUnitVectors(Tr,lt),Dn.position.copy(Ht),Dn.quaternion.copy(ft)}function V(){z.copy(Ht).sub(Ae).multiplyScalar(Rt?.985:.9948),Ae.copy(Ht),Ht.add(z).addScaledVector(Ze,Vt*Vt),Rt&&(x.copy(N).sub(ae).normalize(),x.lerp(Tr,1-xe*.82).normalize(),P.copy(x).multiplyScalar(Te).add(ae).sub(Ht),C.copy(Ht).sub(ae).normalize(),P.addScaledVector(C,-P.dot(C)),Ht.addScaledVector(P,52*Vt*Vt)),C.copy(Ht).sub(ae),C.lengthSq()<1e-8&&C.copy(Tr),C.normalize().multiplyScalar(Te),Ht.copy(ae).add(C),z.copy(Ht).sub(Ae),Rt?nt=0:z.lengthSq()<14e-9?nt+=1:nt=0}function publishShadeBounds(){if(!lampOnly||window.parent===window)return;let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;for(let px of [-1.15,1.15])for(let py of [-.45,.12])for(let pz of [-1.15,1.15]){let point=new U(px,py,pz);shadeRig.localToWorld(point),point.project(st);let sx=(point.x+1)*G.clientWidth/2,sy=(1-point.y)*G.clientHeight/2;left=Math.min(left,sx),top=Math.min(top,sy),right=Math.max(right,sx),bottom=Math.max(bottom,sy)}window.parent.postMessage({source:"hybrid-lamp-bounds",left,top,width:right-left,height:bottom-top},location.origin)}function H(vt){if(le=0,dt)return;let Et=Math.min((vt-Q)/1e3,.05);for(Q=vt,ot=Math.min(ot+Et,Vt*5);ot>=Vt;)V(),ot-=Vt;I(),D.updateMatrixWorld(),publishShadeBounds(),ka.update(),St.mode(T.current.color==="#ffffff",T.current.enabled),St.position(Wi,xt),Re.render(D,st,T.current.color==="#ffffff"),It+=1,(Rt||nt<80||It<4)&&(le=requestAnimationFrame(H))}function B(){nt=0,!le&&!dt&&(Q=performance.now(),le=requestAnimationFrame(H))}r.current=B;function mt(vt){let Et=G.getBoundingClientRect();ut.x=(vt.clientX-Et.left)/Et.width*2-1,ut.y=-((vt.clientY-Et.top)/Et.height)*2+1,Lt.setFromCamera(ut,st)}function yt(vt){if(mt(vt),!Lt.ray.intersectPlane(Ct,N))return!1;ht.copy(Ht).project(st);let Et=(ut.x-ht.x)*st.aspect,Kt=ut.y-ht.y,ct=Math.sqrt(Et*Et+Kt*Kt)*(lampOnly?Math.max(1,G.clientHeight/470):1);return xe=ji.smoothstep(ct,.08,1.15),!0}function pt(vt){return mt(vt),Lt.intersectObjects([ol,cs,$n,Xs],!1).length>0}function Mt(vt){vt.pointerType!=="mouse"||vt.button!==0||Ut!==-1||(vt.preventDefault(),qt=vt.clientX,ce=vt.clientY,Jt=!1,Ut=vt.pointerId,pt(vt)?vt.isTrusted&&G.setPointerCapture(vt.pointerId):Ut=-1)}function At(vt){if(vt.pointerId!==Ut){vt.pointerType==="mouse"&&(G.style.cursor=pt(vt)?"grab":"default");return}if(!Jt&&Math.hypot(vt.clientX-qt,vt.clientY-ce)<4||!yt(vt))return;Jt||(Rt=Jt=!0,Dt=performance.now(),re.copy(N),Xe.set(0,0,0),G.style.cursor="grabbing");let Et=performance.now(),Kt=Math.max(.008,Math.min(.05,(Et-Dt)/1e3));C.copy(N).sub(re).multiplyScalar(1/Kt),Xe.lerp(C,.34),re.copy(N),Dt=Et,B()}function Bt(vt){if(vt.pointerId!==Ut)return;if(G.hasPointerCapture(Ut)&&G.releasePointerCapture(Ut),G.style.cursor="default",!Jt){Ut=-1,vt.type==="pointerup"&&pt(vt)&&E(Kt=>({...Kt,enabled:!Kt.enabled}));return}z.copy(Ht).sub(Ae).multiplyScalar(1/Vt),C.copy(Ht).sub(ae).normalize(),Xe.addScaledVector(C,-Xe.dot(C)).clampLength(0,6);let Et=ji.lerp(.055,.12,xe);if(z.addScaledVector(Xe,Et),x.copy(ae).addScaledVector(Tr,Te).sub(Ht),x.addScaledVector(C,-x.dot(C)),x.lengthSq()>1e-4){x.normalize();let Kt=ji.lerp(.32,1.6,xe);z.addScaledVector(x,Kt)}z.clampLength(0,4.25),Ae.copy(Ht).addScaledVector(z,-Vt),Rt=!1,Ut=-1,xe=0,B()}function kt(vt){if(vt.button!==0||Math.hypot(vt.clientX-qt,vt.clientY-ce)>5||pt(vt))return;mt(vt);let Et=Lt.intersectObject(xt,!1)[0];if(!Et?.uv)return;let Kt=et.getBoundingClientRect(),ct=Et.uv.x*et.clientWidth,mn=[(1-Et.uv.y)*et.clientHeight,Et.uv.y*et.clientHeight];for(let Yt of mn){let en=[...et.querySelectorAll("button")].find(gn=>{let Un=gn.getBoundingClientRect(),Ri=Un.top-Kt.top,oe=Un.bottom-Kt.top;return ct>=Un.left-Kt.left&&ct<=Un.right-Kt.left&&(gn.classList.contains("shelf-book")?Yt>=Ri-16&&Yt<=oe+140:Yt>=Ri&&Yt<=oe)});if(en){en.click();break}}}function bt(){Rt=!1,Ut=-1,xe=0,Ht.copy(ae).addScaledVector(Tr,Te),Ae.copy(Ht),Xe.set(0,0,0),lt.copy(cv),G.style.cursor="default",B()}o.current=bt;function ue(){cancelAnimationFrame(ie),ie=requestAnimationFrame(b)}function Be(){try{G.captureElementImage?.(et)}catch(vt){console.error("Reading surface capture failed.",vt)}rt.needsUpdate=!0,xt.visible=!lampOnly,W(!0),B()}return y.current=()=>{let{tall:vt,selected:Et}=w.current;St.updateLayout(vt,Et,et),G.requestPaint?.(),B()},y.current(),G.addEventListener("pointerdown",Mt),G.addEventListener("pointerup",kt),G.addEventListener("lostpointercapture",Bt),window.addEventListener("blur",bt),window.addEventListener("pointermove",At,{passive:!0}),window.addEventListener("pointerup",Bt),window.addEventListener("pointercancel",Bt),window.addEventListener("message",vt=>{if(vt.origin===location.origin&&vt.source===window.parent&&lampOnly&&vt.data?.source==="hybrid-lamp-command"){if(vt.data.action==="toggle")E(Kt=>({...Kt,enabled:!Kt.enabled}));else if(vt.data.action==="state")window.parent.postMessage({source:"hybrid-lamp-state",enabled:T.current.enabled},location.origin);return}if(vt.origin!==location.origin||vt.source!==window.parent||vt.data?.source!=="hybrid-lamp-pointer"||!lampOnly)return;let Et=new PointerEvent(vt.data.type,{bubbles:!0,cancelable:!0,pointerId:1,pointerType:"mouse",button:vt.data.type==="pointermove"?-1:0,buttons:vt.data.type==="pointerup"?0:1,clientX:vt.data.x,clientY:vt.data.y});vt.data.type==="pointerdown"?G.dispatchEvent(Et):window.dispatchEvent(Et)}),window.addEventListener("resize",ue,{passive:!0}),G.addEventListener("paint",Be),document.fonts.ready.then(()=>{dt||(G.requestPaint?.(),b(),I(),B())}),()=>{dt=!0,cancelAnimationFrame(le),cancelAnimationFrame(ie),G.removeEventListener("pointerdown",Mt),G.removeEventListener("pointerup",kt),y.current=null,window.removeEventListener("blur",bt),G.removeEventListener("lostpointercapture",Bt),window.removeEventListener("pointermove",At),window.removeEventListener("pointerup",Bt),window.removeEventListener("pointercancel",Bt),window.removeEventListener("resize",ue),G.removeEventListener("paint",Be),ka.disconnect(),r.current=null,o.current=null,s.current=null,rt.dispose(),gt.dispose(),tt.dispose(),Re.dispose(),ol.geometry.dispose(),Ar.dispose(),Ga.geometry.dispose(),Lr.dispose(),cs.geometry.dispose(),cs.material.dispose(),$n.geometry.dispose(),wr.dispose(),Ws.geometry.dispose(),Ws.material.dispose(),Xs.geometry.dispose(),Cr.dispose(),ks.geometry.dispose(),ks.material.dispose(),pn.geometry.dispose(),pn.material.dispose(),Va.dispose(),Rr.dispose(),Nt.dispose()}},[R]),(0,ye.useEffect)(()=>{T.current=_;window.parent!==window&&window.parent.postMessage({source:"hybrid-lamp-state",enabled:_.enabled},location.origin);let G=s.current;if(!G)return;let et=a.current.set(_.color),dt=_.enabled?_.brightness:0,It=_.color==="#ffffff";G.spot.color.copy(et),G.spot.power=dt*(It?.45:2.1),G.spot.angle=ji.degToRad(_.angle),G.bulbLight.color.copy(et),G.bulbLight.power=_.enabled?_.brightness*(It?.004:.011):0,G.bulbMaterial.emissive.copy(et),G.bulbMaterial.emissiveIntensity=_.enabled?It?.8:3.2+_.brightness/600:.04,G.glowMaterial.color.copy(et),G.glowMaterial.opacity=_.enabled?It?.16:Math.min(1,.68+_.brightness/3600):0,G.coneMaterial.color.copy(et),G.cone.visible=_.enabled&&!It,G.undersideMaterial.color.copy(et).multiplyScalar(It?.05:.18),G.undersideMaterial.emissive.copy(et),G.undersideMaterial.emissiveIntensity=_.enabled?It?.03:.52+_.brightness/5e3:.03,n.current?.requestPaint?.(),r.current?.()},[_,R]);function k(G){E(et=>({...et,...G}))}function $(){E({...jn,color:_.color}),o.current?.(),p(-1)}function it(G){history.replaceState(null,"",G?"#pixel":"#warm"),k({color:G?"#ffffff":jn.color})}return(0,te.jsxs)("main",{children:[(0,te.jsxs)("header",{children:[(0,te.jsxs)("div",{className:"brand",children:[(0,te.jsx)("svg",{width:"38",height:"32",viewBox:"0 0 19 16","aria-hidden":"true",children:(0,te.jsx)("path",{fillRule:"evenodd",d:"M0 3h2V1h5v1h2v1h1V2h2V1h5v2h2v12h-8v1H8v-1H0zM2 4v9h5v1h1V4H6V3H3v9H2zM11 4v10h1v-1h5V4h-1v8h-1V3h-2v1z"})}),(0,te.jsx)("strong",{children:"\u591C\u8BFB\u4E66\u623F"}),(0,te.jsx)("small",{children:"LIGHT STUDY"})]}),(0,te.jsxs)("nav",{"aria-label":"\u5149\u7EBF\u6837\u5F0F",children:[(0,te.jsxs)("button",{"aria-pressed":!A,onClick:()=>it(!1),children:[(0,te.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18",children:(0,te.jsx)("path",{d:"M8 0h2v3H8zM8 15h2v3H8zM0 8h3v2H0zM15 8h3v2h-3zM2 2h2v2H2zM14 2h2v2h-2zM2 14h2v2H2zM14 14h2v2h-2zM6 5h6v1h1v6h-1v1H6v-1H5V6h1z"})}),"\u539F\u7248\u6696\u5149"]}),(0,te.jsxs)("button",{"aria-pressed":A,onClick:()=>it(!0),children:[(0,te.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 4 4",children:(0,te.jsx)("path",{d:"M0 0h1v1H0zM2 0h1v1H2zM1 1h1v1H1zM3 1h1v1H3zM0 2h1v1H0zM2 2h1v1H2zM1 3h1v1H1zM3 3h1v1H3z"})}),"\u9ED1\u767D\u50CF\u7D20\u5149"]})]})]}),(0,te.jsxs)("div",{className:"stage",children:[(0,te.jsx)("canvas",{ref:n,"aria-label":"\u540A\u706F\u4E0E\u4E66\u67B6\uFF0C\u70B9\u51FB\u706F\u7F69\u5F00\u5173\u706F\uFF0C\u6309\u4F4F\u706F\u7F69\u62D6\u52A8",children:(0,te.jsx)("div",{className:l?"surface tall":"surface",ref:i,children:(0,te.jsx)(Yb,{tall:l,selected:u,choose:X,articles:t,category:v,setCategory:M,page:g,setPage:f,body:m})})}),!O&&(0,te.jsx)("p",{className:"status",children:Z||"\u6B63\u5728\u70B9\u706F\u2026"})]}),(0,te.jsxs)("footer",{children:[(0,te.jsxs)("div",{className:"hint",children:[(0,te.jsx)("svg",{width:"16",height:"20",viewBox:"0 0 8 10",children:(0,te.jsx)("path",{fillRule:"evenodd",d:"M1 1h1V0h4v1h1v1h1v6H7v1H6v1H2V9H1V8H0V2h1zM2 1v1H1v6h1v1h4V8h1V2H6V1zM3 2h2v3H3z"})}),"\u62D6\u52A8\u706F\u7F69\u6643\u52A8 \xB7 \u70B9\u51FB\u706F\u7F69\u5F00\u5173\u706F"]}),(0,te.jsxs)("div",{className:"controls",children:[(0,te.jsxs)("button",{className:"power","aria-pressed":_.enabled,onClick:()=>k({enabled:!_.enabled}),children:[(0,te.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16",children:(0,te.jsx)("path",{d:"M7 0h2v8H7zM3 2h2v2H3v2H2v6h2v2h8v-2h2V6h-1V4h-2V2h2v1h2v2h1v8h-2v2h-2v1H4v-1H2v-2H0V5h1V3h2z"})}),_.enabled?"\u5173\u706F":"\u5F00\u706F"]}),(0,te.jsxs)("label",{children:["\u4EAE\u5EA6",(0,te.jsx)("input",{type:"range","aria-label":"\u4EAE\u5EA6",min:300,max:2600,step:50,value:_.brightness,onChange:G=>k({brightness:+G.target.value})}),(0,te.jsx)("output",{children:_.brightness})]}),(0,te.jsxs)("label",{children:["\u5149\u89D2",(0,te.jsx)("input",{type:"range","aria-label":"\u5149\u89D2",min:16,max:58,value:_.angle,onChange:G=>k({angle:+G.target.value})}),(0,te.jsxs)("output",{children:[_.angle,"\xB0"]})]}),(0,te.jsx)("button",{className:"reset",onClick:$,children:"\u590D\u4F4D"})]})]})]})}(0,o1.createRoot)(document.getElementById("root")).render((0,te.jsx)(HL,{}));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three-html-render/dist/polyfill.mjs:
  (**
   * @license
   * three-html-render v0.1.2
   * Copyright 2025-2026 repalash <palash@shaders.app>
   * MIT License
   * See ./dependencies.txt for bundled third-party dependencies and licenses.
   *)
  (**
   * @license
   * ts-browser-helpers v0.12.0
   * Copyright 2022-2024 repalash <palash@shaders.app>
   * MIT License
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
