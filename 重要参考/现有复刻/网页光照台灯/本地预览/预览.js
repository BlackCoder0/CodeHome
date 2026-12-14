"use strict";(()=>{var u1=Object.create;var Jd=Object.defineProperty;var h1=Object.getOwnPropertyDescriptor;var f1=Object.getOwnPropertyNames;var d1=Object.getPrototypeOf,p1=Object.prototype.hasOwnProperty;var m1=(e,t)=>()=>(e&&(t=e(e=0)),t);var Gi=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),g1=(e,t)=>{for(var n in t)Jd(e,n,{get:t[n],enumerable:!0})},_1=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of f1(t))!p1.call(e,s)&&s!==n&&Jd(e,s,{get:()=>t[s],enumerable:!(i=h1(t,s))||i.enumerable});return e};var Xs=(e,t,n)=>(n=e!=null?u1(d1(e)):{},_1(t||!e||!e.__esModule?Jd(n,"default",{value:e,enumerable:!0}):n,e));var b_=Gi(Ie=>{"use strict";function $d(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<mu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function ki(e){return e.length===0?null:e[0]}function _u(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>mu(o,n))l<s&&0>mu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>mu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function mu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ie.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(p_=performance,Ie.unstable_now=function(){return p_.now()}):(Kd=Date,m_=Kd.now(),Ie.unstable_now=function(){return Kd.now()-m_});var p_,Kd,m_,rs=[],qs=[],v1=1,di=null,Mn=3,tp=!1,sl=!1,al=!1,ep=!1,v_=typeof setTimeout=="function"?setTimeout:null,y_=typeof clearTimeout=="function"?clearTimeout:null,g_=typeof setImmediate<"u"?setImmediate:null;function gu(e){for(var t=ki(qs);t!==null;){if(t.callback===null)_u(qs);else if(t.startTime<=e)_u(qs),t.sortIndex=t.expirationTime,$d(rs,t);else break;t=ki(qs)}}function np(e){if(al=!1,gu(e),!sl)if(ki(rs)!==null)sl=!0,wr||(wr=!0,Ar());else{var t=ki(qs);t!==null&&ip(np,t.startTime-e)}}var wr=!1,rl=-1,x_=5,S_=-1;function M_(){return ep?!0:!(Ie.unstable_now()-S_<x_)}function Qd(){if(ep=!1,wr){var e=Ie.unstable_now();S_=e;var t=!0;try{t:{sl=!1,al&&(al=!1,y_(rl),rl=-1),tp=!0;var n=Mn;try{e:{for(gu(e),di=ki(rs);di!==null&&!(di.expirationTime>e&&M_());){var i=di.callback;if(typeof i=="function"){di.callback=null,Mn=di.priorityLevel;var s=i(di.expirationTime<=e);if(e=Ie.unstable_now(),typeof s=="function"){di.callback=s,gu(e),t=!0;break e}di===ki(rs)&&_u(rs),gu(e)}else _u(rs);di=ki(rs)}if(di!==null)t=!0;else{var a=ki(qs);a!==null&&ip(np,a.startTime-e),t=!1}}break t}finally{di=null,Mn=n,tp=!1}t=void 0}}finally{t?Ar():wr=!1}}}var Ar;typeof g_=="function"?Ar=function(){g_(Qd)}:typeof MessageChannel<"u"?(jd=new MessageChannel,__=jd.port2,jd.port1.onmessage=Qd,Ar=function(){__.postMessage(null)}):Ar=function(){v_(Qd,0)};var jd,__;function ip(e,t){rl=v_(function(){e(Ie.unstable_now())},t)}Ie.unstable_IdlePriority=5;Ie.unstable_ImmediatePriority=1;Ie.unstable_LowPriority=4;Ie.unstable_NormalPriority=3;Ie.unstable_Profiling=null;Ie.unstable_UserBlockingPriority=2;Ie.unstable_cancelCallback=function(e){e.callback=null};Ie.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):x_=0<e?Math.floor(1e3/e):5};Ie.unstable_getCurrentPriorityLevel=function(){return Mn};Ie.unstable_next=function(e){switch(Mn){case 1:case 2:case 3:var t=3;break;default:t=Mn}var n=Mn;Mn=t;try{return e()}finally{Mn=n}};Ie.unstable_requestPaint=function(){ep=!0};Ie.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Mn;Mn=e;try{return t()}finally{Mn=n}};Ie.unstable_scheduleCallback=function(e,t,n){var i=Ie.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:v1++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,$d(qs,e),ki(rs)===null&&e===ki(qs)&&(al?(y_(rl),rl=-1):al=!0,ip(np,n-i))):(e.sortIndex=s,$d(rs,e),sl||tp||(sl=!0,wr||(wr=!0,Ar()))),e};Ie.unstable_shouldYield=M_;Ie.unstable_wrapCallback=function(e){var t=Mn;return function(){var n=Mn;Mn=t;try{return e.apply(this,arguments)}finally{Mn=n}}}});var T_=Gi((YL,E_)=>{"use strict";E_.exports=b_()});var P_=Gi(zt=>{"use strict";var rp=Symbol.for("react.transitional.element"),y1=Symbol.for("react.portal"),x1=Symbol.for("react.fragment"),S1=Symbol.for("react.strict_mode"),M1=Symbol.for("react.profiler"),b1=Symbol.for("react.consumer"),E1=Symbol.for("react.context"),T1=Symbol.for("react.forward_ref"),A1=Symbol.for("react.suspense"),w1=Symbol.for("react.memo"),L_=Symbol.for("react.lazy"),C1=Symbol.for("react.activity"),A_=Symbol.iterator;function R1(e){return e===null||typeof e!="object"?null:(e=A_&&e[A_]||e["@@iterator"],typeof e=="function"?e:null)}var D_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},N_=Object.assign,U_={};function Rr(e,t,n){this.props=e,this.context=t,this.refs=U_,this.updater=n||D_}Rr.prototype.isReactComponent={};Rr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Rr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function I_(){}I_.prototype=Rr.prototype;function op(e,t,n){this.props=e,this.context=t,this.refs=U_,this.updater=n||D_}var lp=op.prototype=new I_;lp.constructor=op;N_(lp,Rr.prototype);lp.isPureReactComponent=!0;var w_=Array.isArray;function ap(){}var Ce={H:null,A:null,T:null,S:null},O_=Object.prototype.hasOwnProperty;function cp(e,t,n){var i=n.ref;return{$$typeof:rp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function L1(e,t){return cp(e.type,t,e.props)}function up(e){return typeof e=="object"&&e!==null&&e.$$typeof===rp}function D1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var C_=/\/+/g;function sp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?D1(""+e.key):t.toString(36)}function N1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ap,ap):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Cr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case rp:case y1:r=!0;break;case L_:return r=e._init,Cr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+sp(e,0):i,w_(s)?(n="",r!=null&&(n=r.replace(C_,"$&/")+"/"),Cr(s,t,n,"",function(c){return c})):s!=null&&(up(s)&&(s=L1(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(C_,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(w_(e))for(var l=0;l<e.length;l++)i=e[l],a=o+sp(i,l),r+=Cr(i,t,n,a,s);else if(l=R1(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+sp(i,l++),r+=Cr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Cr(N1(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function vu(e,t,n){if(e==null)return e;var i=[],s=0;return Cr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function U1(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var R_=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},I1={map:vu,forEach:function(e,t,n){vu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return vu(e,function(){t++}),t},toArray:function(e){return vu(e,function(t){return t})||[]},only:function(e){if(!up(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};zt.Activity=C1;zt.Children=I1;zt.Component=Rr;zt.Fragment=x1;zt.Profiler=M1;zt.PureComponent=op;zt.StrictMode=S1;zt.Suspense=A1;zt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ce;zt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ce.H.useMemoCache(e)}};zt.cache=function(e){return function(){return e.apply(null,arguments)}};zt.cacheSignal=function(){return null};zt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=N_({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!O_.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return cp(e.type,s,i)};zt.createContext=function(e){return e={$$typeof:E1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:b1,_context:e},e};zt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)O_.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return cp(e,a,s)};zt.createRef=function(){return{current:null}};zt.forwardRef=function(e){return{$$typeof:T1,render:e}};zt.isValidElement=up;zt.lazy=function(e){return{$$typeof:L_,_payload:{_status:-1,_result:e},_init:U1}};zt.memo=function(e,t){return{$$typeof:w1,type:e,compare:t===void 0?null:t}};zt.startTransition=function(e){var t=Ce.T,n={};Ce.T=n;try{var i=e(),s=Ce.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(ap,R_)}catch(a){R_(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ce.T=t}};zt.unstable_useCacheRefresh=function(){return Ce.H.useCacheRefresh()};zt.use=function(e){return Ce.H.use(e)};zt.useActionState=function(e,t,n){return Ce.H.useActionState(e,t,n)};zt.useCallback=function(e,t){return Ce.H.useCallback(e,t)};zt.useContext=function(e){return Ce.H.useContext(e)};zt.useDebugValue=function(){};zt.useDeferredValue=function(e,t){return Ce.H.useDeferredValue(e,t)};zt.useEffect=function(e,t){return Ce.H.useEffect(e,t)};zt.useEffectEvent=function(e){return Ce.H.useEffectEvent(e)};zt.useId=function(){return Ce.H.useId()};zt.useImperativeHandle=function(e,t,n){return Ce.H.useImperativeHandle(e,t,n)};zt.useInsertionEffect=function(e,t){return Ce.H.useInsertionEffect(e,t)};zt.useLayoutEffect=function(e,t){return Ce.H.useLayoutEffect(e,t)};zt.useMemo=function(e,t){return Ce.H.useMemo(e,t)};zt.useOptimistic=function(e,t){return Ce.H.useOptimistic(e,t)};zt.useReducer=function(e,t,n){return Ce.H.useReducer(e,t,n)};zt.useRef=function(e){return Ce.H.useRef(e)};zt.useState=function(e){return Ce.H.useState(e)};zt.useSyncExternalStore=function(e,t,n){return Ce.H.useSyncExternalStore(e,t,n)};zt.useTransition=function(){return Ce.H.useTransition()};zt.version="19.2.6"});var yu=Gi((JL,B_)=>{"use strict";B_.exports=P_()});var z_=Gi(Rn=>{"use strict";var O1=yu();function F_(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ys(){}var Cn={d:{f:Ys,r:function(){throw Error(F_(522))},D:Ys,C:Ys,L:Ys,m:Ys,X:Ys,S:Ys,M:Ys},p:0,findDOMNode:null},P1=Symbol.for("react.portal");function B1(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:P1,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var ol=O1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function xu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Cn;Rn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(F_(299));return B1(e,t,null,n)};Rn.flushSync=function(e){var t=ol.T,n=Cn.p;try{if(ol.T=null,Cn.p=2,e)return e()}finally{ol.T=t,Cn.p=n,Cn.d.f()}};Rn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Cn.d.C(e,t))};Rn.prefetchDNS=function(e){typeof e=="string"&&Cn.d.D(e)};Rn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=xu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Cn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Cn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Rn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=xu(t.as,t.crossOrigin);Cn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Cn.d.M(e)};Rn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=xu(n,t.crossOrigin);Cn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Rn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=xu(t.as,t.crossOrigin);Cn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Cn.d.m(e)};Rn.requestFormReset=function(e){Cn.d.r(e)};Rn.unstable_batchedUpdates=function(e,t){return e(t)};Rn.useFormState=function(e,t,n){return ol.H.useFormState(e,t,n)};Rn.useFormStatus=function(){return ol.H.useHostTransitionStatus()};Rn.version="19.2.6"});var G_=Gi((QL,V_)=>{"use strict";function H_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(H_)}catch(e){console.error(e)}}H_(),V_.exports=z_()});var tM=Gi(Xh=>{"use strict";var tn=T_(),py=yu(),F1=G_();function Q(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function my(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Yl(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function gy(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function _y(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function k_(e){if(Yl(e)!==e)throw Error(Q(188))}function z1(e){var t=e.alternate;if(!t){if(t=Yl(e),t===null)throw Error(Q(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return k_(s),e;if(a===i)return k_(s),t;a=a.sibling}throw Error(Q(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(Q(189))}}if(n.alternate!==i)throw Error(Q(190))}if(n.tag!==3)throw Error(Q(188));return n.stateNode.current===n?e:t}function vy(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=vy(e),t!==null)return t;e=e.sibling}return null}var De=Object.assign,H1=Symbol.for("react.element"),Su=Symbol.for("react.transitional.element"),ml=Symbol.for("react.portal"),Or=Symbol.for("react.fragment"),yy=Symbol.for("react.strict_mode"),Wp=Symbol.for("react.profiler"),xy=Symbol.for("react.consumer"),ps=Symbol.for("react.context"),zm=Symbol.for("react.forward_ref"),Xp=Symbol.for("react.suspense"),qp=Symbol.for("react.suspense_list"),Hm=Symbol.for("react.memo"),Zs=Symbol.for("react.lazy"),Yp=Symbol.for("react.activity"),V1=Symbol.for("react.memo_cache_sentinel"),W_=Symbol.iterator;function ll(e){return e===null||typeof e!="object"?null:(e=W_&&e[W_]||e["@@iterator"],typeof e=="function"?e:null)}var G1=Symbol.for("react.client.reference");function Zp(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===G1?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Or:return"Fragment";case Wp:return"Profiler";case yy:return"StrictMode";case Xp:return"Suspense";case qp:return"SuspenseList";case Yp:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case ml:return"Portal";case ps:return e.displayName||"Context";case xy:return(e._context.displayName||"Context")+".Consumer";case zm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Hm:return t=e.displayName||null,t!==null?t:Zp(e.type)||"Memo";case Zs:t=e._payload,e=e._init;try{return Zp(e(t))}catch{}}return null}var gl=Array.isArray,Ot=py.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re=F1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xa={pending:!1,data:null,method:null,action:null},Jp=[],Pr=-1;function Zi(e){return{current:e}}function on(e){0>Pr||(e.current=Jp[Pr],Jp[Pr]=null,Pr--)}function Te(e,t){Pr++,Jp[Pr]=e.current,e.current=t}var Yi=Zi(null),Ul=Zi(null),aa=Zi(null),th=Zi(null);function eh(e,t){switch(Te(aa,t),Te(Ul,e),Te(Yi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Qv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Qv(t),e=HS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}on(Yi),Te(Yi,e)}function to(){on(Yi),on(Ul),on(aa)}function Kp(e){e.memoizedState!==null&&Te(th,e);var t=Yi.current,n=HS(t,e.type);t!==n&&(Te(Ul,e),Te(Yi,n))}function nh(e){Ul.current===e&&(on(Yi),on(Ul)),th.current===e&&(on(th),Wl._currentValue=Xa)}var hp,X_;function Va(e){if(hp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);hp=t&&t[1]||"",X_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hp+e+X_}var fp=!1;function dp(e,t){if(!e||fp)return"";fp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(d){var u=d}Reflect.construct(e,[],p)}else{try{p.call()}catch(d){u=d}e.call(p.prototype)}}else{try{throw Error()}catch(d){u=d}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(d){if(d&&u&&typeof d.stack=="string")return[d.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{fp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Va(n):""}function k1(e,t){switch(e.tag){case 26:case 27:case 5:return Va(e.type);case 16:return Va("Lazy");case 13:return e.child!==t&&t!==null?Va("Suspense Fallback"):Va("Suspense");case 19:return Va("SuspenseList");case 0:case 15:return dp(e.type,!1);case 11:return dp(e.type.render,!1);case 1:return dp(e.type,!0);case 31:return Va("Activity");default:return""}}function q_(e){try{var t="",n=null;do t+=k1(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Qp=Object.prototype.hasOwnProperty,Vm=tn.unstable_scheduleCallback,pp=tn.unstable_cancelCallback,W1=tn.unstable_shouldYield,X1=tn.unstable_requestPaint,$n=tn.unstable_now,q1=tn.unstable_getCurrentPriorityLevel,Sy=tn.unstable_ImmediatePriority,My=tn.unstable_UserBlockingPriority,ih=tn.unstable_NormalPriority,Y1=tn.unstable_LowPriority,by=tn.unstable_IdlePriority,Z1=tn.log,J1=tn.unstable_setDisableYieldValue,Zl=null,ti=null;function ta(e){if(typeof Z1=="function"&&J1(e),ti&&typeof ti.setStrictMode=="function")try{ti.setStrictMode(Zl,e)}catch{}}var ei=Math.clz32?Math.clz32:j1,K1=Math.log,Q1=Math.LN2;function j1(e){return e>>>=0,e===0?32:31-(K1(e)/Q1|0)|0}var Mu=256,bu=262144,Eu=4194304;function Ga(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Rh(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=Ga(i):(r&=o,r!==0?s=Ga(r):n||(n=o&~e,n!==0&&(s=Ga(n))))):(o=i&~a,o!==0?s=Ga(o):r!==0?s=Ga(r):n||(n=i&~e,n!==0&&(s=Ga(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Jl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function $1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ey(){var e=Eu;return Eu<<=1,(Eu&62914560)===0&&(Eu=4194304),e}function mp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Kl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function tE(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-ei(n),p=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&Ty(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function Ty(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ei(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Ay(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ei(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function wy(e,t){var n=t&-t;return n=(n&42)!==0?1:Gm(n),(n&(e.suspendedLanes|t))!==0?0:n}function Gm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function km(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Cy(){var e=re.p;return e!==0?e:(e=window.event,e===void 0?32:QS(e.type))}function Y_(e,t){var n=re.p;try{return re.p=e,t()}finally{re.p=n}}var va=Math.random().toString(36).slice(2),pn="__reactFiber$"+va,Gn="__reactProps$"+va,ho="__reactContainer$"+va,jp="__reactEvents$"+va,eE="__reactListeners$"+va,nE="__reactHandles$"+va,Z_="__reactResources$"+va,Ql="__reactMarker$"+va;function Wm(e){delete e[pn],delete e[Gn],delete e[jp],delete e[eE],delete e[nE]}function Br(e){var t=e[pn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ho]||n[pn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ny(e);e!==null;){if(n=e[pn])return n;e=ny(e)}return t}e=n,n=e.parentNode}return null}function fo(e){if(e=e[pn]||e[ho]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _l(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(Q(33))}function Yr(e){var t=e[Z_];return t||(t=e[Z_]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function rn(e){e[Ql]=!0}var Ry=new Set,Ly={};function er(e,t){eo(e,t),eo(e+"Capture",t)}function eo(e,t){for(Ly[e]=t,e=0;e<t.length;e++)Ry.add(t[e])}var iE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),J_={},K_={};function sE(e){return Qp.call(K_,e)?!0:Qp.call(J_,e)?!1:iE.test(e)?K_[e]=!0:(J_[e]=!0,!1)}function zu(e,t,n){if(sE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Tu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function os(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}function mi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Dy(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function aE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function $p(e){if(!e._valueTracker){var t=Dy(e)?"checked":"value";e._valueTracker=aE(e,t,""+e[t])}}function Ny(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Dy(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function sh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var rE=/[\n"\\]/g;function vi(e){return e.replace(rE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function tm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+mi(t)):e.value!==""+mi(t)&&(e.value=""+mi(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?em(e,r,mi(t)):n!=null?em(e,r,mi(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+mi(o):e.removeAttribute("name")}function Uy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){$p(e);return}n=n!=null?""+mi(n):"",t=t!=null?""+mi(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),$p(e)}function em(e,t,n){t==="number"&&sh(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Zr(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+mi(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Iy(e,t,n){if(t!=null&&(t=""+mi(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+mi(n):""}function Oy(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(Q(92));if(gl(i)){if(1<i.length)throw Error(Q(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=mi(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),$p(e)}function no(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var oE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Q_(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||oE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Py(e,t,n){if(t!=null&&typeof t!="object")throw Error(Q(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&Q_(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&Q_(e,a,t[a])}function Xm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var lE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),cE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hu(e){return cE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ms(){}var nm=null;function qm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Fr=null,Jr=null;function j_(e){var t=fo(e);if(t&&(e=t.stateNode)){var n=e[Gn]||null;t:switch(e=t.stateNode,t.type){case"input":if(tm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+vi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Gn]||null;if(!s)throw Error(Q(90));tm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Ny(i)}break t;case"textarea":Iy(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Zr(e,!!n.multiple,t,!1)}}}var gp=!1;function By(e,t,n){if(gp)return e(t,n);gp=!0;try{var i=e(t);return i}finally{if(gp=!1,(Fr!==null||Jr!==null)&&(Vh(),Fr&&(t=Fr,e=Jr,Jr=Fr=null,j_(t),e)))for(t=0;t<e.length;t++)j_(e[t])}}function Il(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Gn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(Q(231,t,typeof n));return n}var xs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),im=!1;if(xs)try{Lr={},Object.defineProperty(Lr,"passive",{get:function(){im=!0}}),window.addEventListener("test",Lr,Lr),window.removeEventListener("test",Lr,Lr)}catch{im=!1}var Lr,ea=null,Ym=null,Vu=null;function Fy(){if(Vu)return Vu;var e,t=Ym,n=t.length,i,s="value"in ea?ea.value:ea.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Vu=s.slice(e,1<i?1-i:void 0)}function Gu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Au(){return!0}function $_(){return!1}function kn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Au:$_,this.isPropagationStopped=$_,this}return De(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Au)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Au)},persist:function(){},isPersistent:Au}),t}var nr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lh=kn(nr),jl=De({},nr,{view:0,detail:0}),uE=kn(jl),_p,vp,cl,Dh=De({},jl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cl&&(cl&&e.type==="mousemove"?(_p=e.screenX-cl.screenX,vp=e.screenY-cl.screenY):vp=_p=0,cl=e),_p)},movementY:function(e){return"movementY"in e?e.movementY:vp}}),tv=kn(Dh),hE=De({},Dh,{dataTransfer:0}),fE=kn(hE),dE=De({},jl,{relatedTarget:0}),yp=kn(dE),pE=De({},nr,{animationName:0,elapsedTime:0,pseudoElement:0}),mE=kn(pE),gE=De({},nr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),_E=kn(gE),vE=De({},nr,{data:0}),ev=kn(vE),yE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},xE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},SE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ME(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=SE[e])?!!t[e]:!1}function Zm(){return ME}var bE=De({},jl,{key:function(e){if(e.key){var t=yE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Gu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?xE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zm,charCode:function(e){return e.type==="keypress"?Gu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Gu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),EE=kn(bE),TE=De({},Dh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nv=kn(TE),AE=De({},jl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zm}),wE=kn(AE),CE=De({},nr,{propertyName:0,elapsedTime:0,pseudoElement:0}),RE=kn(CE),LE=De({},Dh,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),DE=kn(LE),NE=De({},nr,{newState:0,oldState:0}),UE=kn(NE),IE=[9,13,27,32],Jm=xs&&"CompositionEvent"in window,xl=null;xs&&"documentMode"in document&&(xl=document.documentMode);var OE=xs&&"TextEvent"in window&&!xl,zy=xs&&(!Jm||xl&&8<xl&&11>=xl),iv=" ",sv=!1;function Hy(e,t){switch(e){case"keyup":return IE.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vy(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zr=!1;function PE(e,t){switch(e){case"compositionend":return Vy(t);case"keypress":return t.which!==32?null:(sv=!0,iv);case"textInput":return e=t.data,e===iv&&sv?null:e;default:return null}}function BE(e,t){if(zr)return e==="compositionend"||!Jm&&Hy(e,t)?(e=Fy(),Vu=Ym=ea=null,zr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zy&&t.locale!=="ko"?null:t.data;default:return null}}var FE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function av(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!FE[e.type]:t==="textarea"}function Gy(e,t,n,i){Fr?Jr?Jr.push(i):Jr=[i]:Fr=i,t=Mh(t,"onChange"),0<t.length&&(n=new Lh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Sl=null,Ol=null;function zE(e){BS(e,0)}function Nh(e){var t=_l(e);if(Ny(t))return e}function rv(e,t){if(e==="change")return t}var ky=!1;xs&&(xs?(Cu="oninput"in document,Cu||(xp=document.createElement("div"),xp.setAttribute("oninput","return;"),Cu=typeof xp.oninput=="function"),wu=Cu):wu=!1,ky=wu&&(!document.documentMode||9<document.documentMode));var wu,Cu,xp;function ov(){Sl&&(Sl.detachEvent("onpropertychange",Wy),Ol=Sl=null)}function Wy(e){if(e.propertyName==="value"&&Nh(Ol)){var t=[];Gy(t,Ol,e,qm(e)),By(zE,t)}}function HE(e,t,n){e==="focusin"?(ov(),Sl=t,Ol=n,Sl.attachEvent("onpropertychange",Wy)):e==="focusout"&&ov()}function VE(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Nh(Ol)}function GE(e,t){if(e==="click")return Nh(t)}function kE(e,t){if(e==="input"||e==="change")return Nh(t)}function WE(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ii=typeof Object.is=="function"?Object.is:WE;function Pl(e,t){if(ii(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Qp.call(t,s)||!ii(e[s],t[s]))return!1}return!0}function lv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cv(e,t){var n=lv(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=lv(n)}}function Xy(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xy(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function qy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=sh(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=sh(e.document)}return t}function Km(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var XE=xs&&"documentMode"in document&&11>=document.documentMode,Hr=null,sm=null,Ml=null,am=!1;function uv(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;am||Hr==null||Hr!==sh(i)||(i=Hr,"selectionStart"in i&&Km(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ml&&Pl(Ml,i)||(Ml=i,i=Mh(sm,"onSelect"),0<i.length&&(t=new Lh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Hr)))}function Ha(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Vr={animationend:Ha("Animation","AnimationEnd"),animationiteration:Ha("Animation","AnimationIteration"),animationstart:Ha("Animation","AnimationStart"),transitionrun:Ha("Transition","TransitionRun"),transitionstart:Ha("Transition","TransitionStart"),transitioncancel:Ha("Transition","TransitionCancel"),transitionend:Ha("Transition","TransitionEnd")},Sp={},Yy={};xs&&(Yy=document.createElement("div").style,"AnimationEvent"in window||(delete Vr.animationend.animation,delete Vr.animationiteration.animation,delete Vr.animationstart.animation),"TransitionEvent"in window||delete Vr.transitionend.transition);function ir(e){if(Sp[e])return Sp[e];if(!Vr[e])return e;var t=Vr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yy)return Sp[e]=t[n];return e}var Zy=ir("animationend"),Jy=ir("animationiteration"),Ky=ir("animationstart"),qE=ir("transitionrun"),YE=ir("transitionstart"),ZE=ir("transitioncancel"),Qy=ir("transitionend"),jy=new Map,rm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rm.push("scrollEnd");function Ri(e,t){jy.set(e,t),er(t,[e])}var ah=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},pi=[],Gr=0,Qm=0;function Uh(){for(var e=Gr,t=Qm=Gr=0;t<e;){var n=pi[t];pi[t++]=null;var i=pi[t];pi[t++]=null;var s=pi[t];pi[t++]=null;var a=pi[t];if(pi[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&$y(n,s,a)}}function Ih(e,t,n,i){pi[Gr++]=e,pi[Gr++]=t,pi[Gr++]=n,pi[Gr++]=i,Qm|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function jm(e,t,n,i){return Ih(e,t,n,i),rh(e)}function sr(e,t){return Ih(e,null,null,t),rh(e)}function $y(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ei(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function rh(e){if(50<Dl)throw Dl=0,wm=null,Error(Q(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var kr={};function JE(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(e,t,n,i){return new JE(e,t,n,i)}function $m(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _s(e,t){var n=e.alternate;return n===null?(n=Qn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function tx(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ku(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")$m(e)&&(r=1);else if(typeof e=="string")r=jT(e,n,Yi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case Yp:return e=Qn(31,n,t,s),e.elementType=Yp,e.lanes=a,e;case Or:return qa(n.children,s,a,t);case yy:r=8,s|=24;break;case Wp:return e=Qn(12,n,t,s|2),e.elementType=Wp,e.lanes=a,e;case Xp:return e=Qn(13,n,t,s),e.elementType=Xp,e.lanes=a,e;case qp:return e=Qn(19,n,t,s),e.elementType=qp,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ps:r=10;break t;case xy:r=9;break t;case zm:r=11;break t;case Hm:r=14;break t;case Zs:r=16,i=null;break t}r=29,n=Error(Q(130,e===null?"null":typeof e,"")),i=null}return t=Qn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function qa(e,t,n,i){return e=Qn(7,e,i,t),e.lanes=n,e}function Mp(e,t,n){return e=Qn(6,e,null,t),e.lanes=n,e}function ex(e){var t=Qn(18,null,null,0);return t.stateNode=e,t}function bp(e,t,n){return t=Qn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var hv=new WeakMap;function yi(e,t){if(typeof e=="object"&&e!==null){var n=hv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:q_(t)},hv.set(e,t),t)}return{value:e,source:t,stack:q_(t)}}var Wr=[],Xr=0,oh=null,Bl=0,gi=[],_i=0,pa=null,Wi=1,Xi="";function fs(e,t){Wr[Xr++]=Bl,Wr[Xr++]=oh,oh=e,Bl=t}function nx(e,t,n){gi[_i++]=Wi,gi[_i++]=Xi,gi[_i++]=pa,pa=e;var i=Wi;e=Xi;var s=32-ei(i)-1;i&=~(1<<s),n+=1;var a=32-ei(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Wi=1<<32-ei(t)+s|n<<s|i,Xi=a+e}else Wi=1<<a|n<<s|i,Xi=e}function tg(e){e.return!==null&&(fs(e,1),nx(e,1,0))}function eg(e){for(;e===oh;)oh=Wr[--Xr],Wr[Xr]=null,Bl=Wr[--Xr],Wr[Xr]=null;for(;e===pa;)pa=gi[--_i],gi[_i]=null,Xi=gi[--_i],gi[_i]=null,Wi=gi[--_i],gi[_i]=null}function ix(e,t){gi[_i++]=Wi,gi[_i++]=Xi,gi[_i++]=pa,Wi=t.id,Xi=t.overflow,pa=e}var mn=null,Le=null,te=!1,ra=null,xi=!1,om=Error(Q(519));function ma(e){var t=Error(Q(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fl(yi(t,e)),om}function fv(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[pn]=e,t[Gn]=i,n){case"dialog":Zt("cancel",t),Zt("close",t);break;case"iframe":case"object":case"embed":Zt("load",t);break;case"video":case"audio":for(n=0;n<Gl.length;n++)Zt(Gl[n],t);break;case"source":Zt("error",t);break;case"img":case"image":case"link":Zt("error",t),Zt("load",t);break;case"details":Zt("toggle",t);break;case"input":Zt("invalid",t),Uy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Zt("invalid",t);break;case"textarea":Zt("invalid",t),Oy(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||zS(t.textContent,n)?(i.popover!=null&&(Zt("beforetoggle",t),Zt("toggle",t)),i.onScroll!=null&&Zt("scroll",t),i.onScrollEnd!=null&&Zt("scrollend",t),i.onClick!=null&&(t.onclick=ms),t=!0):t=!1,t||ma(e,!0)}function dv(e){for(mn=e.return;mn;)switch(mn.tag){case 5:case 31:case 13:xi=!1;return;case 27:case 3:xi=!0;return;default:mn=mn.return}}function Dr(e){if(e!==mn)return!1;if(!te)return dv(e),te=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Nm(e.type,e.memoizedProps)),n=!n),n&&Le&&ma(e),dv(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(317));Le=ey(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(317));Le=ey(e)}else t===27?(t=Le,ya(e.type)?(e=Pm,Pm=null,Le=e):Le=t):Le=mn?Mi(e.stateNode.nextSibling):null;return!0}function Ka(){Le=mn=null,te=!1}function Ep(){var e=ra;return e!==null&&(Hn===null?Hn=e:Hn.push.apply(Hn,e),ra=null),e}function Fl(e){ra===null?ra=[e]:ra.push(e)}var lm=Zi(null),ar=null,gs=null;function Ks(e,t,n){Te(lm,t._currentValue),t._currentValue=n}function vs(e){e._currentValue=lm.current,on(lm)}function cm(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function um(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),cm(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(Q(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),cm(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function po(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(Q(387));if(r=r.memoizedProps,r!==null){var o=s.type;ii(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===th.current){if(r=s.alternate,r===null)throw Error(Q(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Wl):e=[Wl])}s=s.return}e!==null&&um(t,e,n,i),t.flags|=262144}function lh(e){for(e=e.firstContext;e!==null;){if(!ii(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Qa(e){ar=e,gs=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gn(e){return sx(ar,e)}function Ru(e,t){return ar===null&&Qa(e),sx(e,t)}function sx(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},gs===null){if(e===null)throw Error(Q(308));gs=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else gs=gs.next=t;return n}var KE=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},QE=tn.unstable_scheduleCallback,jE=tn.unstable_NormalPriority,Je={$$typeof:ps,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ng(){return{controller:new KE,data:new Map,refCount:0}}function $l(e){e.refCount--,e.refCount===0&&QE(jE,function(){e.controller.abort()})}var bl=null,hm=0,io=0,Kr=null;function $E(e,t){if(bl===null){var n=bl=[];hm=0,io=wg(),Kr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return hm++,t.then(pv,pv),t}function pv(){if(--hm===0&&bl!==null){Kr!==null&&(Kr.status="fulfilled");var e=bl;bl=null,io=0,Kr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function tT(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var mv=Ot.S;Ot.S=function(e,t){vS=$n(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&$E(e,t),mv!==null&&mv(e,t)};var Ya=Zi(null);function ig(){var e=Ya.current;return e!==null?e:xe.pooledCache}function Wu(e,t){t===null?Te(Ya,Ya.current):Te(Ya,t.pool)}function ax(){var e=ig();return e===null?null:{parent:Je._currentValue,pool:e}}var mo=Error(Q(460)),sg=Error(Q(474)),Oh=Error(Q(542)),ch={then:function(){}};function gv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function rx(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ms,ms),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,vv(e),e;default:if(typeof t.status=="string")t.then(ms,ms);else{if(e=xe,e!==null&&100<e.shellSuspendCounter)throw Error(Q(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,vv(e),e}throw Za=t,mo}}function ka(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Za=n,mo):n}}var Za=null;function _v(){if(Za===null)throw Error(Q(459));var e=Za;return Za=null,e}function vv(e){if(e===mo||e===Oh)throw Error(Q(483))}var Qr=null,zl=0;function Lu(e){var t=zl;return zl+=1,Qr===null&&(Qr=[]),rx(Qr,e,t)}function ul(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Du(e,t){throw t.$$typeof===H1?Error(Q(525)):(e=Object.prototype.toString.call(t),Error(Q(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function ox(e){function t(h,m){if(e){var S=h.deletions;S===null?(h.deletions=[m],h.flags|=16):S.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key!==null?m.set(h.key,h):m.set(h.index,h),h=h.sibling;return m}function s(h,m){return h=_s(h,m),h.index=0,h.sibling=null,h}function a(h,m,S){return h.index=S,e?(S=h.alternate,S!==null?(S=S.index,S<m?(h.flags|=67108866,m):S):(h.flags|=67108866,m)):(h.flags|=1048576,m)}function r(h){return e&&h.alternate===null&&(h.flags|=67108866),h}function o(h,m,S,v){return m===null||m.tag!==6?(m=Mp(S,h.mode,v),m.return=h,m):(m=s(m,S),m.return=h,m)}function l(h,m,S,v){var E=S.type;return E===Or?f(h,m,S.props.children,v,S.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Zs&&ka(E)===m.type)?(m=s(m,S.props),ul(m,S),m.return=h,m):(m=ku(S.type,S.key,S.props,null,h.mode,v),ul(m,S),m.return=h,m)}function c(h,m,S,v){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=bp(S,h.mode,v),m.return=h,m):(m=s(m,S.children||[]),m.return=h,m)}function f(h,m,S,v,E){return m===null||m.tag!==7?(m=qa(S,h.mode,v,E),m.return=h,m):(m=s(m,S),m.return=h,m)}function p(h,m,S){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Mp(""+m,h.mode,S),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Su:return S=ku(m.type,m.key,m.props,null,h.mode,S),ul(S,m),S.return=h,S;case ml:return m=bp(m,h.mode,S),m.return=h,m;case Zs:return m=ka(m),p(h,m,S)}if(gl(m)||ll(m))return m=qa(m,h.mode,S,null),m.return=h,m;if(typeof m.then=="function")return p(h,Lu(m),S);if(m.$$typeof===ps)return p(h,Ru(h,m),S);Du(h,m)}return null}function u(h,m,S,v){var E=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return E!==null?null:o(h,m,""+S,v);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Su:return S.key===E?l(h,m,S,v):null;case ml:return S.key===E?c(h,m,S,v):null;case Zs:return S=ka(S),u(h,m,S,v)}if(gl(S)||ll(S))return E!==null?null:f(h,m,S,v,null);if(typeof S.then=="function")return u(h,m,Lu(S),v);if(S.$$typeof===ps)return u(h,m,Ru(h,S),v);Du(h,S)}return null}function d(h,m,S,v,E){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return h=h.get(S)||null,o(m,h,""+v,E);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Su:return h=h.get(v.key===null?S:v.key)||null,l(m,h,v,E);case ml:return h=h.get(v.key===null?S:v.key)||null,c(m,h,v,E);case Zs:return v=ka(v),d(h,m,S,v,E)}if(gl(v)||ll(v))return h=h.get(S)||null,f(m,h,v,E,null);if(typeof v.then=="function")return d(h,m,S,Lu(v),E);if(v.$$typeof===ps)return d(h,m,S,Ru(m,v),E);Du(m,v)}return null}function _(h,m,S,v){for(var E=null,T=null,w=m,y=m=0,A=null;w!==null&&y<S.length;y++){w.index>y?(A=w,w=null):A=w.sibling;var R=u(h,w,S[y],v);if(R===null){w===null&&(w=A);break}e&&w&&R.alternate===null&&t(h,w),m=a(R,m,y),T===null?E=R:T.sibling=R,T=R,w=A}if(y===S.length)return n(h,w),te&&fs(h,y),E;if(w===null){for(;y<S.length;y++)w=p(h,S[y],v),w!==null&&(m=a(w,m,y),T===null?E=w:T.sibling=w,T=w);return te&&fs(h,y),E}for(w=i(w);y<S.length;y++)A=d(w,h,y,S[y],v),A!==null&&(e&&A.alternate!==null&&w.delete(A.key===null?y:A.key),m=a(A,m,y),T===null?E=A:T.sibling=A,T=A);return e&&w.forEach(function(L){return t(h,L)}),te&&fs(h,y),E}function M(h,m,S,v){if(S==null)throw Error(Q(151));for(var E=null,T=null,w=m,y=m=0,A=null,R=S.next();w!==null&&!R.done;y++,R=S.next()){w.index>y?(A=w,w=null):A=w.sibling;var L=u(h,w,R.value,v);if(L===null){w===null&&(w=A);break}e&&w&&L.alternate===null&&t(h,w),m=a(L,m,y),T===null?E=L:T.sibling=L,T=L,w=A}if(R.done)return n(h,w),te&&fs(h,y),E;if(w===null){for(;!R.done;y++,R=S.next())R=p(h,R.value,v),R!==null&&(m=a(R,m,y),T===null?E=R:T.sibling=R,T=R);return te&&fs(h,y),E}for(w=i(w);!R.done;y++,R=S.next())R=d(w,h,y,R.value,v),R!==null&&(e&&R.alternate!==null&&w.delete(R.key===null?y:R.key),m=a(R,m,y),T===null?E=R:T.sibling=R,T=R);return e&&w.forEach(function(O){return t(h,O)}),te&&fs(h,y),E}function g(h,m,S,v){if(typeof S=="object"&&S!==null&&S.type===Or&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Su:t:{for(var E=S.key;m!==null;){if(m.key===E){if(E=S.type,E===Or){if(m.tag===7){n(h,m.sibling),v=s(m,S.props.children),v.return=h,h=v;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Zs&&ka(E)===m.type){n(h,m.sibling),v=s(m,S.props),ul(v,S),v.return=h,h=v;break t}n(h,m);break}else t(h,m);m=m.sibling}S.type===Or?(v=qa(S.props.children,h.mode,v,S.key),v.return=h,h=v):(v=ku(S.type,S.key,S.props,null,h.mode,v),ul(v,S),v.return=h,h=v)}return r(h);case ml:t:{for(E=S.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(h,m.sibling),v=s(m,S.children||[]),v.return=h,h=v;break t}else{n(h,m);break}else t(h,m);m=m.sibling}v=bp(S,h.mode,v),v.return=h,h=v}return r(h);case Zs:return S=ka(S),g(h,m,S,v)}if(gl(S))return _(h,m,S,v);if(ll(S)){if(E=ll(S),typeof E!="function")throw Error(Q(150));return S=E.call(S),M(h,m,S,v)}if(typeof S.then=="function")return g(h,m,Lu(S),v);if(S.$$typeof===ps)return g(h,m,Ru(h,S),v);Du(h,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,m!==null&&m.tag===6?(n(h,m.sibling),v=s(m,S),v.return=h,h=v):(n(h,m),v=Mp(S,h.mode,v),v.return=h,h=v),r(h)):n(h,m)}return function(h,m,S,v){try{zl=0;var E=g(h,m,S,v);return Qr=null,E}catch(w){if(w===mo||w===Oh)throw w;var T=Qn(29,w,null,h.mode);return T.lanes=v,T.return=h,T}}}var ja=ox(!0),lx=ox(!1),Js=!1;function ag(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function fm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function oa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function la(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ae&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=rh(e),$y(e,null,n),t}return Ih(e,i,t,n),rh(e)}function El(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Ay(e,n)}}function Tp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var dm=!1;function Tl(){if(dm){var e=Kr;if(e!==null)throw e}}function Al(e,t,n,i){dm=!1;var s=e.updateQueue;Js=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(Qt&u)===u:(i&u)===u){u!==0&&u===io&&(dm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,M=o;u=t;var g=n;switch(M.tag){case 1:if(_=M.payload,typeof _=="function"){p=_.call(g,p,u);break t}p=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,u=typeof _=="function"?_.call(g,p,u):_,u==null)break t;p=De({},p,u);break t;case 2:Js=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),_a|=r,e.lanes=r,e.memoizedState=p}}function cx(e,t){if(typeof e!="function")throw Error(Q(191,e));e.call(t)}function ux(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)cx(n[e],t)}var so=Zi(null),uh=Zi(0);function yv(e,t){e=Es,Te(uh,e),Te(so,t),Es=e|t.baseLanes}function pm(){Te(uh,Es),Te(so,so.current)}function rg(){Es=uh.current,on(so),on(uh)}var si=Zi(null),Si=null;function Qs(e){var t=e.alternate;Te(We,We.current&1),Te(si,e),Si===null&&(t===null||so.current!==null||t.memoizedState!==null)&&(Si=e)}function mm(e){Te(We,We.current),Te(si,e),Si===null&&(Si=e)}function hx(e){e.tag===22?(Te(We,We.current),Te(si,e),Si===null&&(Si=e)):js(e)}function js(){Te(We,We.current),Te(si,si.current)}function Kn(e){on(si),Si===e&&(Si=null),on(We)}var We=Zi(0);function hh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Im(n)||Om(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ss=0,Ht=null,me=null,Ye=null,fh=!1,jr=!1,$a=!1,dh=0,Hl=0,$r=null,eT=0;function ze(){throw Error(Q(321))}function og(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ii(e[n],t[n]))return!1;return!0}function lg(e,t,n,i,s,a){return Ss=a,Ht=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ot.H=e===null||e.memoizedState===null?Gx:yg,$a=!1,a=n(i,s),$a=!1,jr&&(a=dx(t,n,i,s)),fx(e),a}function fx(e){Ot.H=Vl;var t=me!==null&&me.next!==null;if(Ss=0,Ye=me=Ht=null,fh=!1,Hl=0,$r=null,t)throw Error(Q(300));e===null||Ke||(e=e.dependencies,e!==null&&lh(e)&&(Ke=!0))}function dx(e,t,n,i){Ht=e;var s=0;do{if(jr&&($r=null),Hl=0,jr=!1,25<=s)throw Error(Q(301));if(s+=1,Ye=me=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Ot.H=kx,a=t(n,i)}while(jr);return a}function nT(){var e=Ot.H,t=e.useState()[0];return t=typeof t.then=="function"?tc(t):t,e=e.useState()[0],(me!==null?me.memoizedState:null)!==e&&(Ht.flags|=1024),t}function cg(){var e=dh!==0;return dh=0,e}function ug(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function hg(e){if(fh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}fh=!1}Ss=0,Ye=me=Ht=null,jr=!1,Hl=dh=0,$r=null}function Ln(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ye===null?Ht.memoizedState=Ye=e:Ye=Ye.next=e,Ye}function Xe(){if(me===null){var e=Ht.alternate;e=e!==null?e.memoizedState:null}else e=me.next;var t=Ye===null?Ht.memoizedState:Ye.next;if(t!==null)Ye=t,me=e;else{if(e===null)throw Ht.alternate===null?Error(Q(467)):Error(Q(310));me=e,e={memoizedState:me.memoizedState,baseState:me.baseState,baseQueue:me.baseQueue,queue:me.queue,next:null},Ye===null?Ht.memoizedState=Ye=e:Ye=Ye.next=e}return Ye}function Ph(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tc(e){var t=Hl;return Hl+=1,$r===null&&($r=[]),e=rx($r,e,t),t=Ht,(Ye===null?t.memoizedState:Ye.next)===null&&(t=t.alternate,Ot.H=t===null||t.memoizedState===null?Gx:yg),e}function Bh(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return tc(e);if(e.$$typeof===ps)return gn(e)}throw Error(Q(438,String(e)))}function fg(e){var t=null,n=Ht.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Ht.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Ph(),Ht.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=V1;return t.index++,n}function Ms(e,t){return typeof t=="function"?t(e):t}function Xu(e){var t=Xe();return dg(t,me,e)}function dg(e,t,n){var i=e.queue;if(i===null)throw Error(Q(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(Qt&p)===p:(Ss&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===io&&(f=!0);else if((Ss&u)===u){c=c.next,u===io&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Ht.lanes|=u,_a|=u;p=c.action,$a&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Ht.lanes|=p,_a|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!ii(a,e.memoizedState)&&(Ke=!0,f&&(n=Kr,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Ap(e){var t=Xe(),n=t.queue;if(n===null)throw Error(Q(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);ii(a,t.memoizedState)||(Ke=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function px(e,t,n){var i=Ht,s=Xe(),a=te;if(a){if(n===void 0)throw Error(Q(407));n=n()}else n=t();var r=!ii((me||s).memoizedState,n);if(r&&(s.memoizedState=n,Ke=!0),s=s.queue,pg(_x.bind(null,i,s,e),[e]),s.getSnapshot!==t||r||Ye!==null&&Ye.memoizedState.tag&1){if(i.flags|=2048,ao(9,{destroy:void 0},gx.bind(null,i,s,n,t),null),xe===null)throw Error(Q(349));a||(Ss&127)!==0||mx(i,t,n)}return n}function mx(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ht.updateQueue,t===null?(t=Ph(),Ht.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function gx(e,t,n,i){t.value=n,t.getSnapshot=i,vx(t)&&yx(e)}function _x(e,t,n){return n(function(){vx(t)&&yx(e)})}function vx(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ii(e,n)}catch{return!0}}function yx(e){var t=sr(e,2);t!==null&&Vn(t,e,2)}function gm(e){var t=Ln();if(typeof e=="function"){var n=e;if(e=n(),$a){ta(!0);try{n()}finally{ta(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:e},t}function xx(e,t,n,i){return e.baseState=n,dg(e,me,typeof i=="function"?i:Ms)}function iT(e,t,n,i,s){if(zh(e))throw Error(Q(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Ot.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,Sx(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Sx(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Ot.T,r={};Ot.T=r;try{var o=n(s,i),l=Ot.S;l!==null&&l(r,o),xv(e,t,o)}catch(c){_m(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Ot.T=a}}else try{a=n(s,i),xv(e,t,a)}catch(c){_m(e,t,c)}}function xv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Sv(e,t,i)},function(i){return _m(e,t,i)}):Sv(e,t,n)}function Sv(e,t,n){t.status="fulfilled",t.value=n,Mx(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Sx(e,n)))}function _m(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,Mx(t),t=t.next;while(t!==i)}e.action=null}function Mx(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function bx(e,t){return t}function Mv(e,t){if(te){var n=xe.formState;if(n!==null){t:{var i=Ht;if(te){if(Le){e:{for(var s=Le,a=xi;s.nodeType!==8;){if(!a){s=null;break e}if(s=Mi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Le=Mi(s.nextSibling),i=s.data==="F!";break t}}ma(i)}i=!1}i&&(t=n[0])}}return n=Ln(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bx,lastRenderedState:t},n.queue=i,n=zx.bind(null,Ht,i),i.dispatch=n,i=gm(!1),a=vg.bind(null,Ht,!1,i.queue),i=Ln(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=iT.bind(null,Ht,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function bv(e){var t=Xe();return Ex(t,me,e)}function Ex(e,t,n){if(t=dg(e,t,bx)[0],e=Xu(Ms)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=tc(t)}catch(r){throw r===mo?Oh:r}else i=t;t=Xe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Ht.flags|=2048,ao(9,{destroy:void 0},sT.bind(null,s,n),null)),[i,a,e]}function sT(e,t){e.action=t}function Ev(e){var t=Xe(),n=me;if(n!==null)return Ex(t,n,e);Xe(),t=t.memoizedState,n=Xe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function ao(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Ht.updateQueue,t===null&&(t=Ph(),Ht.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Tx(){return Xe().memoizedState}function qu(e,t,n,i){var s=Ln();Ht.flags|=e,s.memoizedState=ao(1|t,{destroy:void 0},n,i===void 0?null:i)}function Fh(e,t,n,i){var s=Xe();i=i===void 0?null:i;var a=s.memoizedState.inst;me!==null&&i!==null&&og(i,me.memoizedState.deps)?s.memoizedState=ao(t,a,n,i):(Ht.flags|=e,s.memoizedState=ao(1|t,a,n,i))}function Tv(e,t){qu(8390656,8,e,t)}function pg(e,t){Fh(2048,8,e,t)}function aT(e){Ht.flags|=4;var t=Ht.updateQueue;if(t===null)t=Ph(),Ht.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ax(e){var t=Xe().memoizedState;return aT({ref:t,nextImpl:e}),function(){if((ae&2)!==0)throw Error(Q(440));return t.impl.apply(void 0,arguments)}}function wx(e,t){return Fh(4,2,e,t)}function Cx(e,t){return Fh(4,4,e,t)}function Rx(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Lx(e,t,n){n=n!=null?n.concat([e]):null,Fh(4,4,Rx.bind(null,t,e),n)}function mg(){}function Dx(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&og(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function Nx(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&og(t,i[1]))return i[0];if(i=e(),$a){ta(!0);try{e()}finally{ta(!1)}}return n.memoizedState=[i,t],i}function gg(e,t,n){return n===void 0||(Ss&1073741824)!==0&&(Qt&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=xS(),Ht.lanes|=e,_a|=e,n)}function Ux(e,t,n,i){return ii(n,t)?n:so.current!==null?(e=gg(e,n,i),ii(e,t)||(Ke=!0),e):(Ss&42)===0||(Ss&1073741824)!==0&&(Qt&261930)===0?(Ke=!0,e.memoizedState=n):(e=xS(),Ht.lanes|=e,_a|=e,t)}function Ix(e,t,n,i,s){var a=re.p;re.p=a!==0&&8>a?a:8;var r=Ot.T,o={};Ot.T=o,vg(e,!1,t,n);try{var l=s(),c=Ot.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=tT(l,i);wl(e,t,f,ni(e))}else wl(e,t,i,ni(e))}catch(p){wl(e,t,{then:function(){},status:"rejected",reason:p},ni())}finally{re.p=a,r!==null&&o.types!==null&&(r.types=o.types),Ot.T=r}}function rT(){}function vm(e,t,n,i){if(e.tag!==5)throw Error(Q(476));var s=Ox(e).queue;Ix(e,s,t,Xa,n===null?rT:function(){return Px(e),n(i)})}function Ox(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Xa,baseState:Xa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:Xa},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Px(e){var t=Ox(e);t.next===null&&(t=e.alternate.memoizedState),wl(e,t.next.queue,{},ni())}function _g(){return gn(Wl)}function Bx(){return Xe().memoizedState}function Fx(){return Xe().memoizedState}function oT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ni();e=oa(n);var i=la(t,e,n);i!==null&&(Vn(i,t,n),El(i,t,n)),t={cache:ng()},e.payload=t;return}t=t.return}}function lT(e,t,n){var i=ni();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},zh(e)?Hx(t,n):(n=jm(e,t,n,i),n!==null&&(Vn(n,e,i),Vx(n,t,i)))}function zx(e,t,n){var i=ni();wl(e,t,n,i)}function wl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(zh(e))Hx(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,ii(o,r))return Ih(e,t,s,0),xe===null&&Uh(),!1}catch{}if(n=jm(e,t,s,i),n!==null)return Vn(n,e,i),Vx(n,t,i),!0}return!1}function vg(e,t,n,i){if(i={lane:2,revertLane:wg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},zh(e)){if(t)throw Error(Q(479))}else t=jm(e,n,i,2),t!==null&&Vn(t,e,2)}function zh(e){var t=e.alternate;return e===Ht||t!==null&&t===Ht}function Hx(e,t){jr=fh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Vx(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Ay(e,n)}}var Vl={readContext:gn,use:Bh,useCallback:ze,useContext:ze,useEffect:ze,useImperativeHandle:ze,useLayoutEffect:ze,useInsertionEffect:ze,useMemo:ze,useReducer:ze,useRef:ze,useState:ze,useDebugValue:ze,useDeferredValue:ze,useTransition:ze,useSyncExternalStore:ze,useId:ze,useHostTransitionStatus:ze,useFormState:ze,useActionState:ze,useOptimistic:ze,useMemoCache:ze,useCacheRefresh:ze};Vl.useEffectEvent=ze;var Gx={readContext:gn,use:Bh,useCallback:function(e,t){return Ln().memoizedState=[e,t===void 0?null:t],e},useContext:gn,useEffect:Tv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,qu(4194308,4,Rx.bind(null,t,e),n)},useLayoutEffect:function(e,t){return qu(4194308,4,e,t)},useInsertionEffect:function(e,t){qu(4,2,e,t)},useMemo:function(e,t){var n=Ln();t=t===void 0?null:t;var i=e();if($a){ta(!0);try{e()}finally{ta(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Ln();if(n!==void 0){var s=n(t);if($a){ta(!0);try{n(t)}finally{ta(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=lT.bind(null,Ht,e),[i.memoizedState,e]},useRef:function(e){var t=Ln();return e={current:e},t.memoizedState=e},useState:function(e){e=gm(e);var t=e.queue,n=zx.bind(null,Ht,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:mg,useDeferredValue:function(e,t){var n=Ln();return gg(n,e,t)},useTransition:function(){var e=gm(!1);return e=Ix.bind(null,Ht,e.queue,!0,!1),Ln().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Ht,s=Ln();if(te){if(n===void 0)throw Error(Q(407));n=n()}else{if(n=t(),xe===null)throw Error(Q(349));(Qt&127)!==0||mx(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,Tv(_x.bind(null,i,a,e),[e]),i.flags|=2048,ao(9,{destroy:void 0},gx.bind(null,i,a,n,t),null),n},useId:function(){var e=Ln(),t=xe.identifierPrefix;if(te){var n=Xi,i=Wi;n=(i&~(1<<32-ei(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=dh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=eT++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:_g,useFormState:Mv,useActionState:Mv,useOptimistic:function(e){var t=Ln();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=vg.bind(null,Ht,!0,n),n.dispatch=t,[e,t]},useMemoCache:fg,useCacheRefresh:function(){return Ln().memoizedState=oT.bind(null,Ht)},useEffectEvent:function(e){var t=Ln(),n={impl:e};return t.memoizedState=n,function(){if((ae&2)!==0)throw Error(Q(440));return n.impl.apply(void 0,arguments)}}},yg={readContext:gn,use:Bh,useCallback:Dx,useContext:gn,useEffect:pg,useImperativeHandle:Lx,useInsertionEffect:wx,useLayoutEffect:Cx,useMemo:Nx,useReducer:Xu,useRef:Tx,useState:function(){return Xu(Ms)},useDebugValue:mg,useDeferredValue:function(e,t){var n=Xe();return Ux(n,me.memoizedState,e,t)},useTransition:function(){var e=Xu(Ms)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:tc(e),t]},useSyncExternalStore:px,useId:Bx,useHostTransitionStatus:_g,useFormState:bv,useActionState:bv,useOptimistic:function(e,t){var n=Xe();return xx(n,me,e,t)},useMemoCache:fg,useCacheRefresh:Fx};yg.useEffectEvent=Ax;var kx={readContext:gn,use:Bh,useCallback:Dx,useContext:gn,useEffect:pg,useImperativeHandle:Lx,useInsertionEffect:wx,useLayoutEffect:Cx,useMemo:Nx,useReducer:Ap,useRef:Tx,useState:function(){return Ap(Ms)},useDebugValue:mg,useDeferredValue:function(e,t){var n=Xe();return me===null?gg(n,e,t):Ux(n,me.memoizedState,e,t)},useTransition:function(){var e=Ap(Ms)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:tc(e),t]},useSyncExternalStore:px,useId:Bx,useHostTransitionStatus:_g,useFormState:Ev,useActionState:Ev,useOptimistic:function(e,t){var n=Xe();return me!==null?xx(n,me,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:fg,useCacheRefresh:Fx};kx.useEffectEvent=Ax;function wp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:De({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ym={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=ni(),s=oa(i);s.payload=t,n!=null&&(s.callback=n),t=la(e,s,i),t!==null&&(Vn(t,e,i),El(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=ni(),s=oa(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=la(e,s,i),t!==null&&(Vn(t,e,i),El(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ni(),i=oa(n);i.tag=2,t!=null&&(i.callback=t),t=la(e,i,n),t!==null&&(Vn(t,e,n),El(t,e,n))}};function Av(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Pl(n,i)||!Pl(s,a):!0}function wv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&ym.enqueueReplaceState(t,t.state,null)}function tr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=De({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function Wx(e){ah(e)}function Xx(e){console.error(e)}function qx(e){ah(e)}function ph(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Cv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function xm(e,t,n){return n=oa(n),n.tag=3,n.payload={element:null},n.callback=function(){ph(e,t)},n}function Yx(e){return e=oa(e),e.tag=3,e}function Zx(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){Cv(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Cv(t,n,i),typeof s!="function"&&(ca===null?ca=new Set([this]):ca.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function cT(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&po(t,n,s,!0),n=si.current,n!==null){switch(n.tag){case 31:case 13:return Si===null?yh():n.alternate===null&&He===0&&(He=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===ch?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Fp(e,i,s)),!1;case 22:return n.flags|=65536,i===ch?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Fp(e,i,s)),!1}throw Error(Q(435,n.tag))}return Fp(e,i,s),yh(),!1}if(te)return t=si.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==om&&(e=Error(Q(422),{cause:i}),Fl(yi(e,n)))):(i!==om&&(t=Error(Q(423),{cause:i}),Fl(yi(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=yi(i,n),s=xm(e.stateNode,i,s),Tp(e,s),He!==4&&(He=2)),!1;var a=Error(Q(520),{cause:i});if(a=yi(a,n),Ll===null?Ll=[a]:Ll.push(a),He!==4&&(He=2),t===null)return!0;i=yi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=xm(n.stateNode,i,e),Tp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(ca===null||!ca.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=Yx(s),Zx(s,e,n,i),Tp(n,s),!1}n=n.return}while(n!==null);return!1}var xg=Error(Q(461)),Ke=!1;function dn(e,t,n,i){t.child=e===null?lx(t,null,n,i):ja(t,e.child,n,i)}function Rv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Qa(t),i=lg(e,t,n,r,a,s),o=cg(),e!==null&&!Ke?(ug(e,t,s),bs(e,t,s)):(te&&o&&tg(t),t.flags|=1,dn(e,t,i,s),t.child)}function Lv(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!$m(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Jx(e,t,a,i,s)):(e=ku(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Sg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Pl,n(r,i)&&e.ref===t.ref)return bs(e,t,s)}return t.flags|=1,e=_s(a,i),e.ref=t.ref,e.return=t,t.child=e}function Jx(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Pl(a,i)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=i=a,Sg(e,s))(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,bs(e,t,s)}return Sm(e,t,n,i,s)}function Kx(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return Dv(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Wu(t,a!==null?a.cachePool:null),a!==null?yv(t,a):pm(),hx(t);else return i=t.lanes=536870912,Dv(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Wu(t,a.cachePool),yv(t,a),js(t),t.memoizedState=null):(e!==null&&Wu(t,null),pm(),js(t));return dn(e,t,s,n),t.child}function vl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Dv(e,t,n,i,s){var a=ig();return a=a===null?null:{parent:Je._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Wu(t,null),pm(),hx(t),e!==null&&po(e,t,i,!0),t.childLanes=s,null}function Yu(e,t){return t=mh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Nv(e,t,n){return ja(t,e.child,null,n),e=Yu(t,t.pendingProps),e.flags|=2,Kn(t),t.memoizedState=null,e}function uT(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(te){if(i.mode==="hidden")return e=Yu(t,i),t.lanes=536870912,vl(null,e);if(mm(t),(e=Le)?(e=GS(e,xi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:pa!==null?{id:Wi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},n=ex(e),n.return=t,t.child=n,mn=t,Le=null)):e=null,e===null)throw ma(t);return t.lanes=536870912,null}return Yu(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(mm(t),s)if(t.flags&256)t.flags&=-257,t=Nv(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(Q(558));else if(Ke||po(e,t,n,!1),s=(n&e.childLanes)!==0,Ke||s){if(i=xe,i!==null&&(r=wy(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,sr(e,r),Vn(i,e,r),xg;yh(),t=Nv(e,t,n)}else e=a.treeContext,Le=Mi(r.nextSibling),mn=t,te=!0,ra=null,xi=!1,e!==null&&ix(t,e),t=Yu(t,i),t.flags|=4096;return t}return e=_s(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Zu(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(Q(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Sm(e,t,n,i,s){return Qa(t),n=lg(e,t,n,i,void 0,s),i=cg(),e!==null&&!Ke?(ug(e,t,s),bs(e,t,s)):(te&&i&&tg(t),t.flags|=1,dn(e,t,n,s),t.child)}function Uv(e,t,n,i,s,a){return Qa(t),t.updateQueue=null,n=dx(t,i,n,s),fx(e),i=cg(),e!==null&&!Ke?(ug(e,t,a),bs(e,t,a)):(te&&i&&tg(t),t.flags|=1,dn(e,t,n,a),t.child)}function Iv(e,t,n,i,s){if(Qa(t),t.stateNode===null){var a=kr,r=n.contextType;typeof r=="object"&&r!==null&&(a=gn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=ym,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},ag(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?gn(r):kr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(wp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&ym.enqueueReplaceState(a,a.state,null),Al(t,i,a,s),Tl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=tr(n,o);a.props=l;var c=a.context,f=n.contextType;r=kr,typeof f=="object"&&f!==null&&(r=gn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&wv(t,a,i,r),Js=!1;var u=t.memoizedState;a.state=u,Al(t,i,a,s),Tl(),c=t.memoizedState,o||u!==c||Js?(typeof p=="function"&&(wp(t,n,p,i),c=t.memoizedState),(l=Js||Av(t,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,fm(e,t),r=t.memoizedProps,f=tr(n,r),a.props=f,p=t.pendingProps,u=a.context,c=n.contextType,l=kr,typeof c=="object"&&c!==null&&(l=gn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&wv(t,a,i,l),Js=!1,u=t.memoizedState,a.state=u,Al(t,i,a,s),Tl();var d=t.memoizedState;r!==p||u!==d||Js||e!==null&&e.dependencies!==null&&lh(e.dependencies)?(typeof o=="function"&&(wp(t,n,o,i),d=t.memoizedState),(f=Js||Av(t,n,f,i,u,d,l)||e!==null&&e.dependencies!==null&&lh(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Zu(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=ja(t,e.child,null,s),t.child=ja(t,null,n,s)):dn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=bs(e,t,s),e}function Ov(e,t,n,i){return Ka(),t.flags|=256,dn(e,t,n,i),t.child}var Cp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Rp(e){return{baseLanes:e,cachePool:ax()}}function Lp(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=jn),e}function Qx(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(We.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(te){if(s?Qs(t):js(t),(e=Le)?(e=GS(e,xi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:pa!==null?{id:Wi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},n=ex(e),n.return=t,t.child=n,mn=t,Le=null)):e=null,e===null)throw ma(t);return Om(e)?t.lanes=32:t.lanes=536870912,null}var o=i.children;return i=i.fallback,s?(js(t),s=t.mode,o=mh({mode:"hidden",children:o},s),i=qa(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,i=t.child,i.memoizedState=Rp(n),i.childLanes=Lp(e,r,n),t.memoizedState=Cp,vl(null,i)):(Qs(t),Mm(t,o))}var l=e.memoizedState;if(l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(Qs(t),t.flags&=-257,t=Dp(e,t,n)):t.memoizedState!==null?(js(t),t.child=e.child,t.flags|=128,t=null):(js(t),o=i.fallback,s=t.mode,i=mh({mode:"visible",children:i.children},s),o=qa(o,s,n,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,ja(t,e.child,null,n),i=t.child,i.memoizedState=Rp(n),i.childLanes=Lp(e,r,n),t.memoizedState=Cp,t=vl(null,i));else if(Qs(t),Om(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(Q(419)),i.stack="",i.digest=r,Fl({value:i,source:null,stack:null}),t=Dp(e,t,n)}else if(Ke||po(e,t,n,!1),r=(n&e.childLanes)!==0,Ke||r){if(r=xe,r!==null&&(i=wy(r,n),i!==0&&i!==l.retryLane))throw l.retryLane=i,sr(e,i),Vn(r,e,i),xg;Im(o)||yh(),t=Dp(e,t,n)}else Im(o)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Le=Mi(o.nextSibling),mn=t,te=!0,ra=null,xi=!1,e!==null&&ix(t,e),t=Mm(t,i.children),t.flags|=4096);return t}return s?(js(t),o=i.fallback,s=t.mode,l=e.child,c=l.sibling,i=_s(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?o=_s(c,o):(o=qa(o,s,n,null),o.flags|=2),o.return=t,i.return=t,i.sibling=o,t.child=i,vl(null,i),i=t.child,o=e.child.memoizedState,o===null?o=Rp(n):(s=o.cachePool,s!==null?(l=Je._currentValue,s=s.parent!==l?{parent:l,pool:l}:s):s=ax(),o={baseLanes:o.baseLanes|n,cachePool:s}),i.memoizedState=o,i.childLanes=Lp(e,r,n),t.memoizedState=Cp,vl(e.child,i)):(Qs(t),n=e.child,e=n.sibling,n=_s(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Mm(e,t){return t=mh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function mh(e,t){return e=Qn(22,e,null,t),e.lanes=0,e}function Dp(e,t,n){return ja(t,e.child,null,n),e=Mm(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Pv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),cm(e.return,t,n)}function Np(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function jx(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=We.current,o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Te(We,r),dn(e,t,i,n),i=te?Bl:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Pv(e,n,t);else if(e.tag===19)Pv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&hh(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Np(t,!1,s,n,a,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&hh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Np(t,!0,n,null,a,i);break;case"together":Np(t,!1,null,null,void 0,i);break;default:t.memoizedState=null}return t.child}function bs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),_a|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(po(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(Q(153));if(t.child!==null){for(e=t.child,n=_s(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_s(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Sg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&lh(e)))}function hT(e,t,n){switch(t.tag){case 3:eh(t,t.stateNode.containerInfo),Ks(t,Je,e.memoizedState.cache),Ka();break;case 27:case 5:Kp(t);break;case 4:eh(t,t.stateNode.containerInfo);break;case 10:Ks(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,mm(t),null;break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(Qs(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Qx(e,t,n):(Qs(t),e=bs(e,t,n),e!==null?e.sibling:null);Qs(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(po(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return jx(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Te(We,We.current),i)break;return null;case 22:return t.lanes=0,Kx(e,t,n,t.pendingProps);case 24:Ks(t,Je,e.memoizedState.cache)}return bs(e,t,n)}function $x(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ke=!0;else{if(!Sg(e,n)&&(t.flags&128)===0)return Ke=!1,hT(e,t,n);Ke=(e.flags&131072)!==0}else Ke=!1,te&&(t.flags&1048576)!==0&&nx(t,Bl,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=ka(t.elementType),t.type=e,typeof e=="function")$m(e)?(i=tr(e,i),t.tag=1,t=Iv(null,t,e,i,n)):(t.tag=0,t=Sm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===zm){t.tag=11,t=Rv(null,t,e,i,n);break t}else if(s===Hm){t.tag=14,t=Lv(null,t,e,i,n);break t}}throw t=Zp(e)||e,Error(Q(306,t,""))}}return t;case 0:return Sm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=tr(i,t.pendingProps),Iv(e,t,i,s,n);case 3:t:{if(eh(t,t.stateNode.containerInfo),e===null)throw Error(Q(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,fm(e,t),Al(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Ks(t,Je,i),i!==a.cache&&um(t,[Je],n,!0),Tl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Ov(e,t,i,n);break t}else if(i!==s){s=yi(Error(Q(424)),t),Fl(s),t=Ov(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Le=Mi(e.firstChild),mn=t,te=!0,ra=null,xi=!0,n=lx(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ka(),i===s){t=bs(e,t,n);break t}dn(e,t,i,n)}t=t.child}return t;case 26:return Zu(e,t),e===null?(n=sy(t.type,null,t.pendingProps,null))?t.memoizedState=n:te||(n=t.type,e=t.pendingProps,i=bh(aa.current).createElement(n),i[pn]=t,i[Gn]=e,_n(i,n,e),rn(i),t.stateNode=i):t.memoizedState=sy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Kp(t),e===null&&te&&(i=t.stateNode=kS(t.type,t.pendingProps,aa.current),mn=t,xi=!0,s=Le,ya(t.type)?(Pm=s,Le=Mi(i.firstChild)):Le=s),dn(e,t,t.pendingProps.children,n),Zu(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&te&&((s=i=Le)&&(i=zT(i,t.type,t.pendingProps,xi),i!==null?(t.stateNode=i,mn=t,Le=Mi(i.firstChild),xi=!1,s=!0):s=!1),s||ma(t)),Kp(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Nm(s,a)?i=null:r!==null&&Nm(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=lg(e,t,nT,null,null,n),Wl._currentValue=s),Zu(e,t),dn(e,t,i,n),t.child;case 6:return e===null&&te&&((e=n=Le)&&(n=HT(n,t.pendingProps,xi),n!==null?(t.stateNode=n,mn=t,Le=null,e=!0):e=!1),e||ma(t)),null;case 13:return Qx(e,t,n);case 4:return eh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=ja(t,null,i,n):dn(e,t,i,n),t.child;case 11:return Rv(e,t,t.type,t.pendingProps,n);case 7:return dn(e,t,t.pendingProps,n),t.child;case 8:return dn(e,t,t.pendingProps.children,n),t.child;case 12:return dn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Ks(t,t.type,i.value),dn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,Qa(t),s=gn(s),i=i(s),t.flags|=1,dn(e,t,i,n),t.child;case 14:return Lv(e,t,t.type,t.pendingProps,n);case 15:return Jx(e,t,t.type,t.pendingProps,n);case 19:return jx(e,t,n);case 31:return uT(e,t,n);case 22:return Kx(e,t,n,t.pendingProps);case 24:return Qa(t),i=gn(Je),e===null?(s=ig(),s===null&&(s=xe,a=ng(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},ag(t),Ks(t,Je,s)):((e.lanes&n)!==0&&(fm(e,t),Al(t,null,null,n),Tl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Ks(t,Je,i)):(i=a.cache,Ks(t,Je,i),i!==s.cache&&um(t,[Je],n,!0))),dn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(Q(156,t.tag))}function ls(e){e.flags|=4}function Up(e,t,n,i,s){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(bS())e.flags|=8192;else throw Za=ch,sg}else e.flags&=-16777217}function Bv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!qS(t))if(bS())e.flags|=8192;else throw Za=ch,sg}function Nu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Ey():536870912,e.lanes|=t,ro|=t)}function hl(e,t){if(!te)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Re(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function fT(e,t,n){var i=t.pendingProps;switch(eg(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Re(t),null;case 1:return Re(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),vs(Je),to(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Dr(t)?ls(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ep())),Re(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(ls(t),a!==null?(Re(t),Bv(t,a)):(Re(t),Up(t,s,null,i,n))):a?a!==e.memoizedState?(ls(t),Re(t),Bv(t,a)):(Re(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&ls(t),Re(t),Up(t,s,e,i,n)),null;case 27:if(nh(t),n=aa.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ls(t);else{if(!i){if(t.stateNode===null)throw Error(Q(166));return Re(t),null}e=Yi.current,Dr(t)?fv(t,e):(e=kS(s,i,n),t.stateNode=e,ls(t))}return Re(t),null;case 5:if(nh(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ls(t);else{if(!i){if(t.stateNode===null)throw Error(Q(166));return Re(t),null}if(a=Yi.current,Dr(t))fv(t,a);else{var r=bh(aa.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[pn]=t,a[Gn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(_n(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&ls(t)}}return Re(t),Up(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&ls(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(Q(166));if(e=aa.current,Dr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=mn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[pn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||zS(e.nodeValue,n)),e||ma(t,!0)}else e=bh(e).createTextNode(i),e[pn]=t,t.stateNode=e}return Re(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Dr(t),n!==null){if(e===null){if(!i)throw Error(Q(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(557));e[pn]=t}else Ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),e=!1}else n=Ep(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Kn(t),t):(Kn(t),null);if((t.flags&128)!==0)throw Error(Q(558))}return Re(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Dr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(Q(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Q(317));s[pn]=t}else Ka(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),s=!1}else s=Ep(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(Kn(t),t):(Kn(t),null)}return Kn(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Nu(t,t.updateQueue),Re(t),null);case 4:return to(),e===null&&Cg(t.stateNode.containerInfo),Re(t),null;case 10:return vs(t.type),Re(t),null;case 19:if(on(We),i=t.memoizedState,i===null)return Re(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)hl(i,!1);else{if(He!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=hh(e),a!==null){for(t.flags|=128,hl(i,!1),e=a.updateQueue,t.updateQueue=e,Nu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)tx(n,e),n=n.sibling;return Te(We,We.current&1|2),te&&fs(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&$n()>_h&&(t.flags|=128,s=!0,hl(i,!1),t.lanes=4194304)}else{if(!s)if(e=hh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Nu(t,e),hl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!te)return Re(t),null}else 2*$n()-i.renderingStartTime>_h&&n!==536870912&&(t.flags|=128,s=!0,hl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=$n(),e.sibling=null,n=We.current,Te(We,s?n&1|2:n&1),te&&fs(t,i.treeForkCount),e):(Re(t),null);case 22:case 23:return Kn(t),rg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Re(t),t.subtreeFlags&6&&(t.flags|=8192)):Re(t),n=t.updateQueue,n!==null&&Nu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&on(Ya),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),vs(Je),Re(t),null;case 25:return null;case 30:return null}throw Error(Q(156,t.tag))}function dT(e,t){switch(eg(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return vs(Je),to(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return nh(t),null;case 31:if(t.memoizedState!==null){if(Kn(t),t.alternate===null)throw Error(Q(340));Ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Kn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(Q(340));Ka()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return on(We),null;case 4:return to(),null;case 10:return vs(t.type),null;case 22:case 23:return Kn(t),rg(),e!==null&&on(Ya),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return vs(Je),null;case 25:return null;default:return null}}function tS(e,t){switch(eg(t),t.tag){case 3:vs(Je),to();break;case 26:case 27:case 5:nh(t);break;case 4:to();break;case 31:t.memoizedState!==null&&Kn(t);break;case 13:Kn(t);break;case 19:on(We);break;case 10:vs(t.type);break;case 22:case 23:Kn(t),rg(),e!==null&&on(Ya);break;case 24:vs(Je)}}function ec(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){he(t,t.return,o)}}function ga(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){he(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){he(t,t.return,f)}}function eS(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ux(t,n)}catch(i){he(e,e.return,i)}}}function nS(e,t,n){n.props=tr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){he(e,t,i)}}function Cl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){he(e,t,s)}}function qi(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){he(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){he(e,t,s)}else n.current=null}function iS(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){he(e,e.return,s)}}function Ip(e,t,n){try{var i=e.stateNode;UT(i,e.type,n,t),i[Gn]=t}catch(s){he(e,e.return,s)}}function sS(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ya(e.type)||e.tag===4}function Op(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||sS(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ya(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bm(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ms));else if(i!==4&&(i===27&&ya(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(bm(e,t,n),e=e.sibling;e!==null;)bm(e,t,n),e=e.sibling}function gh(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&ya(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(gh(e,t,n),e=e.sibling;e!==null;)gh(e,t,n),e=e.sibling}function aS(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);_n(t,i,n),t[pn]=e,t[Gn]=n}catch(a){he(e,e.return,a)}}var ds=!1,Ze=!1,Pp=!1,Fv=typeof WeakSet=="function"?WeakSet:Set,an=null;function pT(e,t){if(e=e.containerInfo,Lm=wh,e=qy(e),Km(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,f=0,p=e,u=null;e:for(;;){for(var d;p!==n||s!==0&&p.nodeType!==3||(o=r+s),p!==a||i!==0&&p.nodeType!==3||(l=r+i),p.nodeType===3&&(r+=p.nodeValue.length),(d=p.firstChild)!==null;)u=p,p=d;for(;;){if(p===e)break e;if(u===n&&++c===s&&(o=r),u===a&&++f===i&&(l=r),(d=p.nextSibling)!==null)break;p=u,u=p.parentNode}p=d}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Dm={focusedElem:e,selectionRange:n},wh=!1,an=t;an!==null;)if(t=an,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,an=e;else for(;an!==null;){switch(t=an,a=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)s=e[n],s.ref.impl=s.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var _=tr(n.type,s);e=i.getSnapshotBeforeUpdate(_,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(M){he(n,n.return,M)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Um(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Um(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(Q(163))}if(e=t.sibling,e!==null){e.return=t.return,an=e;break}an=t.return}}function rS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:us(e,n),i&4&&ec(5,n);break;case 1:if(us(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){he(n,n.return,r)}else{var s=tr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){he(n,n.return,r)}}i&64&&eS(n),i&512&&Cl(n,n.return);break;case 3:if(us(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{ux(e,t)}catch(r){he(n,n.return,r)}}break;case 27:t===null&&i&4&&aS(n);case 26:case 5:us(e,n),t===null&&i&4&&iS(n),i&512&&Cl(n,n.return);break;case 12:us(e,n);break;case 31:us(e,n),i&4&&cS(e,n);break;case 13:us(e,n),i&4&&uS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=bT.bind(null,n),VT(e,n))));break;case 22:if(i=n.memoizedState!==null||ds,!i){t=t!==null&&t.memoizedState!==null||Ze,s=ds;var a=Ze;ds=i,(Ze=t)&&!a?hs(e,n,(n.subtreeFlags&8772)!==0):us(e,n),ds=s,Ze=a}break;case 30:break;default:us(e,n)}}function oS(e){var t=e.alternate;t!==null&&(e.alternate=null,oS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wm(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Oe=null,zn=!1;function cs(e,t,n){for(n=n.child;n!==null;)lS(e,t,n),n=n.sibling}function lS(e,t,n){if(ti&&typeof ti.onCommitFiberUnmount=="function")try{ti.onCommitFiberUnmount(Zl,n)}catch{}switch(n.tag){case 26:Ze||qi(n,t),cs(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ze||qi(n,t);var i=Oe,s=zn;ya(n.type)&&(Oe=n.stateNode,zn=!1),cs(e,t,n),Nl(n.stateNode),Oe=i,zn=s;break;case 5:Ze||qi(n,t);case 6:if(i=Oe,s=zn,Oe=null,cs(e,t,n),Oe=i,zn=s,Oe!==null)if(zn)try{(Oe.nodeType===9?Oe.body:Oe.nodeName==="HTML"?Oe.ownerDocument.body:Oe).removeChild(n.stateNode)}catch(a){he(n,t,a)}else try{Oe.removeChild(n.stateNode)}catch(a){he(n,t,a)}break;case 18:Oe!==null&&(zn?(e=Oe,$v(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),uo(e)):$v(Oe,n.stateNode));break;case 4:i=Oe,s=zn,Oe=n.stateNode.containerInfo,zn=!0,cs(e,t,n),Oe=i,zn=s;break;case 0:case 11:case 14:case 15:ga(2,n,t),Ze||ga(4,n,t),cs(e,t,n);break;case 1:Ze||(qi(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&nS(n,t,i)),cs(e,t,n);break;case 21:cs(e,t,n);break;case 22:Ze=(i=Ze)||n.memoizedState!==null,cs(e,t,n),Ze=i;break;default:cs(e,t,n)}}function cS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{uo(e)}catch(n){he(t,t.return,n)}}}function uS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{uo(e)}catch(n){he(t,t.return,n)}}function mT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Fv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Fv),t;default:throw Error(Q(435,e.tag))}}function Uu(e,t){var n=mT(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=ET.bind(null,e,i);i.then(s,s)}})}function Bn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(ya(o.type)){Oe=o.stateNode,zn=!1;break t}break;case 5:Oe=o.stateNode,zn=!1;break t;case 3:case 4:Oe=o.stateNode.containerInfo,zn=!0;break t}o=o.return}if(Oe===null)throw Error(Q(160));lS(a,r,s),Oe=null,zn=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)hS(t,e),t=t.sibling}var Ci=null;function hS(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(t,e),Fn(e),i&4&&(ga(3,e,e.return),ec(3,e),ga(5,e,e.return));break;case 1:Bn(t,e),Fn(e),i&512&&(Ze||n===null||qi(n,n.return)),i&64&&ds&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=Ci;if(Bn(t,e),Fn(e),i&512&&(Ze||n===null||qi(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[Ql]||a[pn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),_n(a,i,n),a[pn]=e,rn(a),i=a;break t;case"link":var r=ry("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),_n(a,i,n),s.head.appendChild(a);break;case"meta":if(r=ry("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),_n(a,i,n),s.head.appendChild(a);break;default:throw Error(Q(468,i))}a[pn]=e,rn(a),i=a}e.stateNode=i}else oy(s,e.type,e.stateNode);else e.stateNode=ay(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?oy(s,e.type,e.stateNode):ay(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Ip(e,e.memoizedProps,n.memoizedProps)}break;case 27:Bn(t,e),Fn(e),i&512&&(Ze||n===null||qi(n,n.return)),n!==null&&i&4&&Ip(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Bn(t,e),Fn(e),i&512&&(Ze||n===null||qi(n,n.return)),e.flags&32){s=e.stateNode;try{no(s,"")}catch(_){he(e,e.return,_)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,Ip(e,s,n!==null?n.memoizedProps:s)),i&1024&&(Pp=!0);break;case 6:if(Bn(t,e),Fn(e),i&4){if(e.stateNode===null)throw Error(Q(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(_){he(e,e.return,_)}}break;case 3:if(Qu=null,s=Ci,Ci=Eh(t.containerInfo),Bn(t,e),Ci=s,Fn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{uo(t.containerInfo)}catch(_){he(e,e.return,_)}Pp&&(Pp=!1,fS(e));break;case 4:i=Ci,Ci=Eh(e.stateNode.containerInfo),Bn(t,e),Fn(e),Ci=i;break;case 12:Bn(t,e),Fn(e);break;case 31:Bn(t,e),Fn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Uu(e,i)));break;case 13:Bn(t,e),Fn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Hh=$n()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Uu(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=ds,f=Ze;if(ds=c||s,Ze=f||l,Bn(t,e),Ze=f,ds=c,Fn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||ds||Ze||Wa(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var p=l.memoizedProps.style,u=p!=null&&p.hasOwnProperty("display")?p.display:null;o.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(_){he(l,l.return,_)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(_){he(l,l.return,_)}}}else if(t.tag===18){if(n===null){l=t;try{var d=l.stateNode;s?ty(d,!0):ty(l.stateNode,!1)}catch(_){he(l,l.return,_)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Uu(e,n))));break;case 19:Bn(t,e),Fn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Uu(e,i)));break;case 30:break;case 21:break;default:Bn(t,e),Fn(e)}}function Fn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(sS(i)){n=i;break}i=i.return}if(n==null)throw Error(Q(160));switch(n.tag){case 27:var s=n.stateNode,a=Op(e);gh(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(no(r,""),n.flags&=-33);var o=Op(e);gh(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Op(e);bm(e,c,l);break;default:throw Error(Q(161))}}catch(f){he(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function fS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;fS(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function us(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)rS(e,t.alternate,t),t=t.sibling}function Wa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ga(4,t,t.return),Wa(t);break;case 1:qi(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&nS(t,t.return,n),Wa(t);break;case 27:Nl(t.stateNode);case 26:case 5:qi(t,t.return),Wa(t);break;case 22:t.memoizedState===null&&Wa(t);break;case 30:Wa(t);break;default:Wa(t)}e=e.sibling}}function hs(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:hs(s,a,n),ec(4,a);break;case 1:if(hs(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){he(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)cx(l[s],o)}catch(c){he(i,i.return,c)}}n&&r&64&&eS(a),Cl(a,a.return);break;case 27:aS(a);case 26:case 5:hs(s,a,n),n&&i===null&&r&4&&iS(a),Cl(a,a.return);break;case 12:hs(s,a,n);break;case 31:hs(s,a,n),n&&r&4&&cS(s,a);break;case 13:hs(s,a,n),n&&r&4&&uS(s,a);break;case 22:a.memoizedState===null&&hs(s,a,n),Cl(a,a.return);break;case 30:break;default:hs(s,a,n)}t=t.sibling}}function Mg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&$l(n))}function bg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&$l(e))}function wi(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)dS(e,t,n,i),t=t.sibling}function dS(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:wi(e,t,n,i),s&2048&&ec(9,t);break;case 1:wi(e,t,n,i);break;case 3:wi(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&$l(e)));break;case 12:if(s&2048){wi(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){he(t,t.return,l)}}else wi(e,t,n,i);break;case 31:wi(e,t,n,i);break;case 13:wi(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?wi(e,t,n,i):Rl(e,t):a._visibility&2?wi(e,t,n,i):(a._visibility|=2,Ur(e,t,n,i,(t.subtreeFlags&10256)!==0||!1)),s&2048&&Mg(r,t);break;case 24:wi(e,t,n,i),s&2048&&bg(t.alternate,t);break;default:wi(e,t,n,i)}}function Ur(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Ur(a,r,o,l,s),ec(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Ur(a,r,o,l,s):Rl(a,r):(f._visibility|=2,Ur(a,r,o,l,s)),s&&c&2048&&Mg(r.alternate,r);break;case 24:Ur(a,r,o,l,s),s&&c&2048&&bg(r.alternate,r);break;default:Ur(a,r,o,l,s)}t=t.sibling}}function Rl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Rl(n,i),s&2048&&Mg(i.alternate,i);break;case 24:Rl(n,i),s&2048&&bg(i.alternate,i);break;default:Rl(n,i)}t=t.sibling}}var yl=8192;function Nr(e,t,n){if(e.subtreeFlags&yl)for(e=e.child;e!==null;)pS(e,t,n),e=e.sibling}function pS(e,t,n){switch(e.tag){case 26:Nr(e,t,n),e.flags&yl&&e.memoizedState!==null&&$T(n,Ci,e.memoizedState,e.memoizedProps);break;case 5:Nr(e,t,n);break;case 3:case 4:var i=Ci;Ci=Eh(e.stateNode.containerInfo),Nr(e,t,n),Ci=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=yl,yl=16777216,Nr(e,t,n),yl=i):Nr(e,t,n));break;default:Nr(e,t,n)}}function mS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function fl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];an=i,_S(i,e)}mS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)gS(e),e=e.sibling}function gS(e){switch(e.tag){case 0:case 11:case 15:fl(e),e.flags&2048&&ga(9,e,e.return);break;case 3:fl(e);break;case 12:fl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ju(e)):fl(e);break;default:fl(e)}}function Ju(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];an=i,_S(i,e)}mS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ga(8,t,t.return),Ju(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ju(t));break;default:Ju(t)}e=e.sibling}}function _S(e,t){for(;an!==null;){var n=an;switch(n.tag){case 0:case 11:case 15:ga(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:$l(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,an=i;else t:for(n=e;an!==null;){i=an;var s=i.sibling,a=i.return;if(oS(i),i===n){an=null;break t}if(s!==null){s.return=a,an=s;break t}an=a}}}var gT={getCacheForType:function(e){var t=gn(Je),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return gn(Je).controller.signal}},_T=typeof WeakMap=="function"?WeakMap:Map,ae=0,xe=null,Jt=null,Qt=0,ue=0,Jn=null,na=!1,go=!1,Eg=!1,Es=0,He=0,_a=0,Ja=0,Tg=0,jn=0,ro=0,Ll=null,Hn=null,Em=!1,Hh=0,vS=0,_h=1/0,vh=null,ca=null,$e=0,ua=null,oo=null,ys=0,Tm=0,Am=null,yS=null,Dl=0,wm=null;function ni(){return(ae&2)!==0&&Qt!==0?Qt&-Qt:Ot.T!==null?wg():Cy()}function xS(){if(jn===0)if((Qt&536870912)===0||te){var e=bu;bu<<=1,(bu&3932160)===0&&(bu=262144),jn=e}else jn=536870912;return e=si.current,e!==null&&(e.flags|=32),jn}function Vn(e,t,n){(e===xe&&(ue===2||ue===9)||e.cancelPendingCommit!==null)&&(lo(e,0),ia(e,Qt,jn,!1)),Kl(e,n),((ae&2)===0||e!==xe)&&(e===xe&&((ae&2)===0&&(Ja|=n),He===4&&ia(e,Qt,jn,!1)),Ji(e))}function SS(e,t,n){if((ae&6)!==0)throw Error(Q(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Jl(e,t),s=i?xT(e,t):Bp(e,t,!0),a=i;do{if(s===0){go&&!i&&ia(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!vT(n)){s=Bp(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Ll;var l=o.current.memoizedState.isDehydrated;if(l&&(lo(o,r).flags|=256),r=Bp(o,r,!1),r!==2){if(Eg&&!l){o.errorRecoveryDisabledLanes|=a,Ja|=a,s=4;break t}a=Hn,Hn=s,a!==null&&(Hn===null?Hn=a:Hn.push.apply(Hn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){lo(e,0),ia(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(Q(345));case 4:if((t&4194048)!==t)break;case 6:ia(i,t,jn,!na);break t;case 2:Hn=null;break;case 3:case 5:break;default:throw Error(Q(329))}if((t&62914560)===t&&(s=Hh+300-$n(),10<s)){if(ia(i,t,jn,!na),Rh(i,0,!0)!==0)break t;ys=t,i.timeoutHandle=VS(zv.bind(null,i,n,Hn,vh,Em,t,jn,Ja,ro,na,a,"Throttled",-0,0),s);break t}zv(i,n,Hn,vh,Em,t,jn,Ja,ro,na,a,null,-0,0)}}break}while(!0);Ji(e)}function zv(e,t,n,i,s,a,r,o,l,c,f,p,u,d){if(e.timeoutHandle=-1,p=t.subtreeFlags,p&8192||(p&16785408)===16785408){p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ms},pS(t,a,p);var _=(a&62914560)===a?Hh-$n():(a&4194048)===a?vS-$n():0;if(_=tA(p,_),_!==null){ys=a,e.cancelPendingCommit=_(Vv.bind(null,e,t,a,n,i,s,r,o,l,f,p,null,u,d)),ia(e,a,r,!c);return}}Vv(e,t,a,n,i,s,r,o,l)}function vT(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!ii(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ia(e,t,n,i){t&=~Tg,t&=~Ja,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ei(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Ty(e,n,t)}function Vh(){return(ae&6)===0?(nc(0,!1),!1):!0}function Ag(){if(Jt!==null){if(ue===0)var e=Jt.return;else e=Jt,gs=ar=null,hg(e),Qr=null,zl=0,e=Jt;for(;e!==null;)tS(e.alternate,e),e=e.return;Jt=null}}function lo(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,PT(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ys=0,Ag(),xe=e,Jt=n=_s(e.current,null),Qt=t,ue=0,Jn=null,na=!1,go=Jl(e,t),Eg=!1,ro=jn=Tg=Ja=_a=He=0,Hn=Ll=null,Em=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-ei(i),a=1<<s;t|=e[s],i&=~a}return Es=t,Uh(),n}function MS(e,t){Ht=null,Ot.H=Vl,t===mo||t===Oh?(t=_v(),ue=3):t===sg?(t=_v(),ue=4):ue=t===xg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Jn=t,Jt===null&&(He=1,ph(e,yi(t,e.current)))}function bS(){var e=si.current;return e===null?!0:(Qt&4194048)===Qt?Si===null:(Qt&62914560)===Qt||(Qt&536870912)!==0?e===Si:!1}function ES(){var e=Ot.H;return Ot.H=Vl,e===null?Vl:e}function TS(){var e=Ot.A;return Ot.A=gT,e}function yh(){He=4,na||(Qt&4194048)!==Qt&&si.current!==null||(go=!0),(_a&134217727)===0&&(Ja&134217727)===0||xe===null||ia(xe,Qt,jn,!1)}function Bp(e,t,n){var i=ae;ae|=2;var s=ES(),a=TS();(xe!==e||Qt!==t)&&(vh=null,lo(e,t)),t=!1;var r=He;t:do try{if(ue!==0&&Jt!==null){var o=Jt,l=Jn;switch(ue){case 8:Ag(),r=6;break t;case 3:case 2:case 9:case 6:si.current===null&&(t=!0);var c=ue;if(ue=0,Jn=null,qr(e,o,l,c),n&&go){r=0;break t}break;default:c=ue,ue=0,Jn=null,qr(e,o,l,c)}}yT(),r=He;break}catch(f){MS(e,f)}while(!0);return t&&e.shellSuspendCounter++,gs=ar=null,ae=i,Ot.H=s,Ot.A=a,Jt===null&&(xe=null,Qt=0,Uh()),r}function yT(){for(;Jt!==null;)AS(Jt)}function xT(e,t){var n=ae;ae|=2;var i=ES(),s=TS();xe!==e||Qt!==t?(vh=null,_h=$n()+500,lo(e,t)):go=Jl(e,t);t:do try{if(ue!==0&&Jt!==null){t=Jt;var a=Jn;e:switch(ue){case 1:ue=0,Jn=null,qr(e,t,a,1);break;case 2:case 9:if(gv(a)){ue=0,Jn=null,Hv(t);break}t=function(){ue!==2&&ue!==9||xe!==e||(ue=7),Ji(e)},a.then(t,t);break t;case 3:ue=7;break t;case 4:ue=5;break t;case 7:gv(a)?(ue=0,Jn=null,Hv(t)):(ue=0,Jn=null,qr(e,t,a,7));break;case 5:var r=null;switch(Jt.tag){case 26:r=Jt.memoizedState;case 5:case 27:var o=Jt;if(r?qS(r):o.stateNode.complete){ue=0,Jn=null;var l=o.sibling;if(l!==null)Jt=l;else{var c=o.return;c!==null?(Jt=c,Gh(c)):Jt=null}break e}}ue=0,Jn=null,qr(e,t,a,5);break;case 6:ue=0,Jn=null,qr(e,t,a,6);break;case 8:Ag(),He=6;break t;default:throw Error(Q(462))}}ST();break}catch(f){MS(e,f)}while(!0);return gs=ar=null,Ot.H=i,Ot.A=s,ae=n,Jt!==null?0:(xe=null,Qt=0,Uh(),He)}function ST(){for(;Jt!==null&&!W1();)AS(Jt)}function AS(e){var t=$x(e.alternate,e,Es);e.memoizedProps=e.pendingProps,t===null?Gh(e):Jt=t}function Hv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Uv(n,t,t.pendingProps,t.type,void 0,Qt);break;case 11:t=Uv(n,t,t.pendingProps,t.type.render,t.ref,Qt);break;case 5:hg(t);default:tS(n,t),t=Jt=tx(t,Es),t=$x(n,t,Es)}e.memoizedProps=e.pendingProps,t===null?Gh(e):Jt=t}function qr(e,t,n,i){gs=ar=null,hg(t),Qr=null,zl=0;var s=t.return;try{if(cT(e,s,t,n,Qt)){He=1,ph(e,yi(n,e.current)),Jt=null;return}}catch(a){if(s!==null)throw Jt=s,a;He=1,ph(e,yi(n,e.current)),Jt=null;return}t.flags&32768?(te||i===1?e=!0:go||(Qt&536870912)!==0?e=!1:(na=e=!0,(i===2||i===9||i===3||i===6)&&(i=si.current,i!==null&&i.tag===13&&(i.flags|=16384))),wS(t,e)):Gh(t)}function Gh(e){var t=e;do{if((t.flags&32768)!==0){wS(t,na);return}e=t.return;var n=fT(t.alternate,t,Es);if(n!==null){Jt=n;return}if(t=t.sibling,t!==null){Jt=t;return}Jt=t=e}while(t!==null);He===0&&(He=5)}function wS(e,t){do{var n=dT(e.alternate,e);if(n!==null){n.flags&=32767,Jt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Jt=e;return}Jt=e=n}while(e!==null);He=6,Jt=null}function Vv(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do kh();while($e!==0);if((ae&6)!==0)throw Error(Q(327));if(t!==null){if(t===e.current)throw Error(Q(177));if(a=t.lanes|t.childLanes,a|=Qm,tE(e,n,a,r,o,l),e===xe&&(Jt=xe=null,Qt=0),oo=t,ua=e,ys=n,Tm=a,Am=s,yS=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,TT(ih,function(){return NS(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ot.T,Ot.T=null,s=re.p,re.p=2,r=ae,ae|=4;try{pT(e,t,n)}finally{ae=r,re.p=s,Ot.T=i}}$e=1,CS(),RS(),LS()}}function CS(){if($e===1){$e=0;var e=ua,t=oo,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Ot.T,Ot.T=null;var i=re.p;re.p=2;var s=ae;ae|=4;try{hS(t,e);var a=Dm,r=qy(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&Xy(o.ownerDocument.documentElement,o)){if(l!==null&&Km(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),_=o.textContent.length,M=Math.min(l.start,_),g=l.end===void 0?M:Math.min(l.end,_);!d.extend&&M>g&&(r=g,g=M,M=r);var h=cv(o,M),m=cv(o,g);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var S=p.createRange();S.setStart(h.node,h.offset),d.removeAllRanges(),M>g?(d.addRange(S),d.extend(m.node,m.offset)):(S.setEnd(m.node,m.offset),d.addRange(S))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var v=p[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}wh=!!Lm,Dm=Lm=null}finally{ae=s,re.p=i,Ot.T=n}}e.current=t,$e=2}}function RS(){if($e===2){$e=0;var e=ua,t=oo,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ot.T,Ot.T=null;var i=re.p;re.p=2;var s=ae;ae|=4;try{rS(e,t.alternate,t)}finally{ae=s,re.p=i,Ot.T=n}}$e=3}}function LS(){if($e===4||$e===3){$e=0,X1();var e=ua,t=oo,n=ys,i=yS;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?$e=5:($e=0,oo=ua=null,DS(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(ca=null),km(n),t=t.stateNode,ti&&typeof ti.onCommitFiberRoot=="function")try{ti.onCommitFiberRoot(Zl,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=Ot.T,s=re.p,re.p=2,Ot.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{Ot.T=t,re.p=s}}(ys&3)!==0&&kh(),Ji(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===wm?Dl++:(Dl=0,wm=e):Dl=0,nc(0,!1)}}function DS(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,$l(t)))}function kh(){return CS(),RS(),LS(),NS()}function NS(){if($e!==5)return!1;var e=ua,t=Tm;Tm=0;var n=km(ys),i=Ot.T,s=re.p;try{re.p=32>n?32:n,Ot.T=null,n=Am,Am=null;var a=ua,r=ys;if($e=0,oo=ua=null,ys=0,(ae&6)!==0)throw Error(Q(331));var o=ae;if(ae|=4,gS(a.current),dS(a,a.current,r,n),ae=o,nc(0,!1),ti&&typeof ti.onPostCommitFiberRoot=="function")try{ti.onPostCommitFiberRoot(Zl,a)}catch{}return!0}finally{re.p=s,Ot.T=i,DS(e,t)}}function Gv(e,t,n){t=yi(n,t),t=xm(e.stateNode,t,2),e=la(e,t,2),e!==null&&(Kl(e,2),Ji(e))}function he(e,t,n){if(e.tag===3)Gv(e,e,n);else for(;t!==null;){if(t.tag===3){Gv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ca===null||!ca.has(i))){e=yi(n,e),n=Yx(2),i=la(t,n,2),i!==null&&(Zx(n,i,t,e),Kl(i,2),Ji(i));break}}t=t.return}}function Fp(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new _T;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Eg=!0,s.add(n),e=MT.bind(null,e,t,n),t.then(e,e))}function MT(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,xe===e&&(Qt&n)===n&&(He===4||He===3&&(Qt&62914560)===Qt&&300>$n()-Hh?(ae&2)===0&&lo(e,0):Tg|=n,ro===Qt&&(ro=0)),Ji(e)}function US(e,t){t===0&&(t=Ey()),e=sr(e,t),e!==null&&(Kl(e,t),Ji(e))}function bT(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),US(e,n)}function ET(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(Q(314))}i!==null&&i.delete(t),US(e,n)}function TT(e,t){return Vm(e,t)}var xh=null,Ir=null,Cm=!1,Sh=!1,zp=!1,sa=0;function Ji(e){e!==Ir&&e.next===null&&(Ir===null?xh=Ir=e:Ir=Ir.next=e),Sh=!0,Cm||(Cm=!0,wT())}function nc(e,t){if(!zp&&Sh){zp=!0;do for(var n=!1,i=xh;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ei(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,kv(i,a))}else a=Qt,a=Rh(i,i===xe?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Jl(i,a)||(n=!0,kv(i,a));i=i.next}while(n);zp=!1}}function AT(){IS()}function IS(){Sh=Cm=!1;var e=0;sa!==0&&OT()&&(e=sa);for(var t=$n(),n=null,i=xh;i!==null;){var s=i.next,a=OS(i,t);a===0?(i.next=null,n===null?xh=s:n.next=s,s===null&&(Ir=n)):(n=i,(e!==0||(a&3)!==0)&&(Sh=!0)),i=s}$e!==0&&$e!==5||nc(e,!1),sa!==0&&(sa=0)}function OS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ei(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=$1(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=xe,n=Qt,n=Rh(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ue===2||ue===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&pp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Jl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&pp(i),km(n)){case 2:case 8:n=My;break;case 32:n=ih;break;case 268435456:n=by;break;default:n=ih}return i=PS.bind(null,e),n=Vm(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&pp(i),e.callbackPriority=2,e.callbackNode=null,2}function PS(e,t){if($e!==0&&$e!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(kh()&&e.callbackNode!==n)return null;var i=Qt;return i=Rh(e,e===xe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(SS(e,i,t),OS(e,$n()),e.callbackNode!=null&&e.callbackNode===n?PS.bind(null,e):null)}function kv(e,t){if(kh())return null;SS(e,t,!0)}function wT(){BT(function(){(ae&6)!==0?Vm(Sy,AT):IS()})}function wg(){if(sa===0){var e=io;e===0&&(e=Mu,Mu<<=1,(Mu&261888)===0&&(Mu=256)),sa=e}return sa}function Wv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Hu(""+e)}function Xv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function CT(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Wv((s[Gn]||null).action),r=i.submitter;r&&(t=(t=r[Gn]||null)?Wv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Lh("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(sa!==0){var l=r?Xv(s,r):new FormData(s);vm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?Xv(s,r):new FormData(s),vm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Iu=0;Iu<rm.length;Iu++)Ou=rm[Iu],qv=Ou.toLowerCase(),Yv=Ou[0].toUpperCase()+Ou.slice(1),Ri(qv,"on"+Yv);var Ou,qv,Yv,Iu;Ri(Zy,"onAnimationEnd");Ri(Jy,"onAnimationIteration");Ri(Ky,"onAnimationStart");Ri("dblclick","onDoubleClick");Ri("focusin","onFocus");Ri("focusout","onBlur");Ri(qE,"onTransitionRun");Ri(YE,"onTransitionStart");Ri(ZE,"onTransitionCancel");Ri(Qy,"onTransitionEnd");eo("onMouseEnter",["mouseout","mouseover"]);eo("onMouseLeave",["mouseout","mouseover"]);eo("onPointerEnter",["pointerout","pointerover"]);eo("onPointerLeave",["pointerout","pointerover"]);er("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));er("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));er("onBeforeInput",["compositionend","keypress","textInput","paste"]);er("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));er("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));er("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),RT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Gl));function BS(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){ah(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){ah(f)}s.currentTarget=null,a=l}}}}function Zt(e,t){var n=t[jp];n===void 0&&(n=t[jp]=new Set);var i=e+"__bubble";n.has(i)||(FS(t,e,2,!1),n.add(i))}function Hp(e,t,n){var i=0;t&&(i|=4),FS(n,e,i,t)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function Cg(e){if(!e[Pu]){e[Pu]=!0,Ry.forEach(function(n){n!=="selectionchange"&&(RT.has(n)||Hp(n,!1,e),Hp(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Pu]||(t[Pu]=!0,Hp("selectionchange",!1,t))}}function FS(e,t,n,i){switch(QS(t)){case 2:var s=iA;break;case 8:s=sA;break;default:s=Ng}n=s.bind(null,t,n,e),s=void 0,!im||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Vp(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=Br(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}By(function(){var c=a,f=qm(n),p=[];t:{var u=jy.get(e);if(u!==void 0){var d=Lh,_=e;switch(e){case"keypress":if(Gu(n)===0)break t;case"keydown":case"keyup":d=EE;break;case"focusin":_="focus",d=yp;break;case"focusout":_="blur",d=yp;break;case"beforeblur":case"afterblur":d=yp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=tv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=fE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=wE;break;case Zy:case Jy:case Ky:d=mE;break;case Qy:d=RE;break;case"scroll":case"scrollend":d=uE;break;case"wheel":d=DE;break;case"copy":case"cut":case"paste":d=_E;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=nv;break;case"toggle":case"beforetoggle":d=UE}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),h=M?u!==null?u+"Capture":null:u;M=[];for(var m=c,S;m!==null;){var v=m;if(S=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||S===null||h===null||(v=Il(m,h),v!=null&&M.push(kl(m,v,S))),g)break;m=m.return}0<M.length&&(u=new d(u,_,null,n,f),p.push({event:u,listeners:M}))}}if((t&7)===0){t:{if(u=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",u&&n!==nm&&(_=n.relatedTarget||n.fromElement)&&(Br(_)||_[ho]))break t;if((d||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,d?(_=n.relatedTarget||n.toElement,d=c,_=_?Br(_):null,_!==null&&(g=Yl(_),M=_.tag,_!==g||M!==5&&M!==27&&M!==6)&&(_=null)):(d=null,_=c),d!==_)){if(M=tv,v="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=nv,v="onPointerLeave",h="onPointerEnter",m="pointer"),g=d==null?u:_l(d),S=_==null?u:_l(_),u=new M(v,m+"leave",d,n,f),u.target=g,u.relatedTarget=S,v=null,Br(f)===c&&(M=new M(h,m+"enter",_,n,f),M.target=S,M.relatedTarget=g,v=M),g=v,d&&_)e:{for(M=LT,h=d,m=_,S=0,v=h;v;v=M(v))S++;v=0;for(var E=m;E;E=M(E))v++;for(;0<S-v;)h=M(h),S--;for(;0<v-S;)m=M(m),v--;for(;S--;){if(h===m||m!==null&&h===m.alternate){M=h;break e}h=M(h),m=M(m)}M=null}else M=null;d!==null&&Zv(p,u,d,M,!1),_!==null&&g!==null&&Zv(p,g,_,M,!0)}}t:{if(u=c?_l(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var T=rv;else if(av(u))if(ky)T=kE;else{T=VE;var w=HE}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&Xm(c.elementType)&&(T=rv):T=GE;if(T&&(T=T(e,c))){Gy(p,T,n,f);break t}w&&w(e,u,c),e==="focusout"&&c&&u.type==="number"&&c.memoizedProps.value!=null&&em(u,"number",u.value)}switch(w=c?_l(c):window,e){case"focusin":(av(w)||w.contentEditable==="true")&&(Hr=w,sm=c,Ml=null);break;case"focusout":Ml=sm=Hr=null;break;case"mousedown":am=!0;break;case"contextmenu":case"mouseup":case"dragend":am=!1,uv(p,n,f);break;case"selectionchange":if(XE)break;case"keydown":case"keyup":uv(p,n,f)}var y;if(Jm)t:{switch(e){case"compositionstart":var A="onCompositionStart";break t;case"compositionend":A="onCompositionEnd";break t;case"compositionupdate":A="onCompositionUpdate";break t}A=void 0}else zr?Hy(e,n)&&(A="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(A="onCompositionStart");A&&(zy&&n.locale!=="ko"&&(zr||A!=="onCompositionStart"?A==="onCompositionEnd"&&zr&&(y=Fy()):(ea=f,Ym="value"in ea?ea.value:ea.textContent,zr=!0)),w=Mh(c,A),0<w.length&&(A=new ev(A,e,null,n,f),p.push({event:A,listeners:w}),y?A.data=y:(y=Vy(n),y!==null&&(A.data=y)))),(y=OE?PE(e,n):BE(e,n))&&(A=Mh(c,"onBeforeInput"),0<A.length&&(w=new ev("onBeforeInput","beforeinput",null,n,f),p.push({event:w,listeners:A}),w.data=y)),CT(p,e,c,n,f)}BS(p,t)})}function kl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Mh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Il(e,n),s!=null&&i.unshift(kl(e,s,a)),s=Il(e,t),s!=null&&i.push(kl(e,s,a))),e.tag===3)return i;e=e.return}return[]}function LT(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zv(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Il(n,a),c!=null&&r.unshift(kl(n,c,l))):s||(c=Il(n,a),c!=null&&r.push(kl(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var DT=/\r\n?/g,NT=/\u0000|\uFFFD/g;function Jv(e){return(typeof e=="string"?e:""+e).replace(DT,`
`).replace(NT,"")}function zS(e,t){return t=Jv(t),Jv(e)===t}function pe(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||no(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&no(e,""+i);break;case"className":Tu(e,"class",i);break;case"tabIndex":Tu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Tu(e,n,i);break;case"style":Py(e,i,a);break;case"data":if(t!=="object"){Tu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Hu(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&pe(e,t,"name",s.name,s,null),pe(e,t,"formEncType",s.formEncType,s,null),pe(e,t,"formMethod",s.formMethod,s,null),pe(e,t,"formTarget",s.formTarget,s,null)):(pe(e,t,"encType",s.encType,s,null),pe(e,t,"method",s.method,s,null),pe(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Hu(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ms);break;case"onScroll":i!=null&&Zt("scroll",e);break;case"onScrollEnd":i!=null&&Zt("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(Q(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(Q(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Hu(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Zt("beforetoggle",e),Zt("toggle",e),zu(e,"popover",i);break;case"xlinkActuate":os(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":os(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":os(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":os(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":os(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":os(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":os(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":os(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":os(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":zu(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=lE.get(n)||n,zu(e,n,i))}}function Rm(e,t,n,i,s,a){switch(n){case"style":Py(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(Q(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(Q(60));e.innerHTML=n}}break;case"children":typeof i=="string"?no(e,i):(typeof i=="number"||typeof i=="bigint")&&no(e,""+i);break;case"onScroll":i!=null&&Zt("scroll",e);break;case"onScrollEnd":i!=null&&Zt("scrollend",e);break;case"onClick":i!=null&&(e.onclick=ms);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ly.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[Gn]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):zu(e,n,i)}}}function _n(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Zt("error",e),Zt("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Q(137,t));default:pe(e,t,a,r,n,null)}}s&&pe(e,t,"srcSet",n.srcSet,n,null),i&&pe(e,t,"src",n.src,n,null);return;case"input":Zt("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Q(137,t));break;default:pe(e,t,i,f,n,null)}}Uy(e,a,o,l,c,r,s,!1);return;case"select":Zt("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:pe(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Zr(e,!!i,t,!1):n!=null&&Zr(e,!!i,n,!0);return;case"textarea":Zt("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Q(91));break;default:pe(e,t,r,o,n,null)}Oy(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":pe(e,t,l,i,n,null));return;case"dialog":Zt("beforetoggle",e),Zt("toggle",e),Zt("cancel",e),Zt("close",e);break;case"iframe":case"object":Zt("load",e);break;case"video":case"audio":for(i=0;i<Gl.length;i++)Zt(Gl[i],e);break;case"image":Zt("error",e),Zt("load",e);break;case"details":Zt("toggle",e);break;case"embed":case"source":case"link":Zt("error",e),Zt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(Q(137,t));default:pe(e,t,c,i,n,null)}return;default:if(Xm(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Rm(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&pe(e,t,o,i,n,null))}function UT(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||pe(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":a=d;break;case"name":s=d;break;case"checked":c=d;break;case"defaultChecked":f=d;break;case"value":r=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Q(137,t));break;default:d!==p&&pe(e,t,u,d,i,p)}}tm(e,r,o,l,c,f,a,s);return;case"select":d=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||pe(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":u=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&pe(e,t,s,a,i,l)}t=o,n=r,i=d,u!=null?Zr(e,!!n,u,!1):!!i!=!!n&&(t!=null?Zr(e,!!n,t,!0):Zr(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:pe(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":u=s;break;case"defaultValue":d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(Q(91));break;default:s!==a&&pe(e,t,r,s,i,a)}Iy(e,u,d);return;case"option":for(var _ in n)u=n[_],n.hasOwnProperty(_)&&u!=null&&!i.hasOwnProperty(_)&&(_==="selected"?e.selected=!1:pe(e,t,_,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?e.selected=u&&typeof u!="function"&&typeof u!="symbol":pe(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)u=n[M],n.hasOwnProperty(M)&&u!=null&&!i.hasOwnProperty(M)&&pe(e,t,M,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(Q(137,t));break;default:pe(e,t,c,u,i,d)}return;default:if(Xm(t)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&Rm(e,t,g,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||Rm(e,t,f,u,i,d);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&pe(e,t,h,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||pe(e,t,p,u,i,d)}function Kv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function IT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Kv(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&Kv(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Lm=null,Dm=null;function bh(e){return e.nodeType===9?e:e.ownerDocument}function Qv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function HS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Nm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Gp=null;function OT(){var e=window.event;return e&&e.type==="popstate"?e===Gp?!1:(Gp=e,!0):(Gp=null,!1)}var VS=typeof setTimeout=="function"?setTimeout:void 0,PT=typeof clearTimeout=="function"?clearTimeout:void 0,jv=typeof Promise=="function"?Promise:void 0,BT=typeof queueMicrotask=="function"?queueMicrotask:typeof jv<"u"?function(e){return jv.resolve(null).then(e).catch(FT)}:VS;function FT(e){setTimeout(function(){throw e})}function ya(e){return e==="head"}function $v(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),uo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Nl(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Nl(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Ql]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Nl(e.ownerDocument.body);n=s}while(n);uo(t)}function ty(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Um(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Um(n),Wm(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function zT(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Ql])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Mi(e.nextSibling),e===null)break}return null}function HT(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Mi(e.nextSibling),e===null))return null;return e}function GS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Mi(e.nextSibling),e===null))return null;return e}function Im(e){return e.data==="$?"||e.data==="$~"}function Om(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function VT(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Mi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Pm=null;function ey(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Mi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function ny(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function kS(e,t,n){switch(t=bh(n),e){case"html":if(e=t.documentElement,!e)throw Error(Q(452));return e;case"head":if(e=t.head,!e)throw Error(Q(453));return e;case"body":if(e=t.body,!e)throw Error(Q(454));return e;default:throw Error(Q(451))}}function Nl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wm(e)}var bi=new Map,iy=new Set;function Eh(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ts=re.d;re.d={f:GT,r:kT,D:WT,C:XT,L:qT,m:YT,X:JT,S:ZT,M:KT};function GT(){var e=Ts.f(),t=Vh();return e||t}function kT(e){var t=fo(e);t!==null&&t.tag===5&&t.type==="form"?Px(t):Ts.r(e)}var _o=typeof document>"u"?null:document;function WS(e,t,n){var i=_o;if(i&&typeof t=="string"&&t){var s=vi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),iy.has(s)||(iy.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),_n(t,"link",e),rn(t),i.head.appendChild(t)))}}function WT(e){Ts.D(e),WS("dns-prefetch",e,null)}function XT(e,t){Ts.C(e,t),WS("preconnect",e,t)}function qT(e,t,n){Ts.L(e,t,n);var i=_o;if(i&&e&&t){var s='link[rel="preload"][as="'+vi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+vi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+vi(n.imageSizes)+'"]')):s+='[href="'+vi(e)+'"]';var a=s;switch(t){case"style":a=co(e);break;case"script":a=vo(e)}bi.has(a)||(e=De({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),bi.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(ic(a))||t==="script"&&i.querySelector(sc(a))||(t=i.createElement("link"),_n(t,"link",e),rn(t),i.head.appendChild(t)))}}function YT(e,t){Ts.m(e,t);var n=_o;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+vi(i)+'"][href="'+vi(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=vo(e)}if(!bi.has(a)&&(e=De({rel:"modulepreload",href:e},t),bi.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(sc(a)))return}i=n.createElement("link"),_n(i,"link",e),rn(i),n.head.appendChild(i)}}}function ZT(e,t,n){Ts.S(e,t,n);var i=_o;if(i&&e){var s=Yr(i).hoistableStyles,a=co(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(ic(a)))o.loading=5;else{e=De({rel:"stylesheet",href:e,"data-precedence":t},n),(n=bi.get(a))&&Rg(e,n);var l=r=i.createElement("link");rn(l),_n(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Ku(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function JT(e,t){Ts.X(e,t);var n=_o;if(n&&e){var i=Yr(n).hoistableScripts,s=vo(e),a=i.get(s);a||(a=n.querySelector(sc(s)),a||(e=De({src:e,async:!0},t),(t=bi.get(s))&&Lg(e,t),a=n.createElement("script"),rn(a),_n(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function KT(e,t){Ts.M(e,t);var n=_o;if(n&&e){var i=Yr(n).hoistableScripts,s=vo(e),a=i.get(s);a||(a=n.querySelector(sc(s)),a||(e=De({src:e,async:!0,type:"module"},t),(t=bi.get(s))&&Lg(e,t),a=n.createElement("script"),rn(a),_n(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function sy(e,t,n,i){var s=(s=aa.current)?Eh(s):null;if(!s)throw Error(Q(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=co(n.href),n=Yr(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=co(n.href);var a=Yr(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(ic(e)))&&!a._p&&(r.instance=a,r.state.loading=5),bi.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},bi.set(e,n),a||QT(s,e,n,r.state))),t&&i===null)throw Error(Q(528,""));return r}if(t&&i!==null)throw Error(Q(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=vo(n),n=Yr(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(Q(444,e))}}function co(e){return'href="'+vi(e)+'"'}function ic(e){return'link[rel="stylesheet"]['+e+"]"}function XS(e){return De({},e,{"data-precedence":e.precedence,precedence:null})}function QT(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),_n(t,"link",n),rn(t),e.head.appendChild(t))}function vo(e){return'[src="'+vi(e)+'"]'}function sc(e){return"script[async]"+e}function ay(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+vi(n.href)+'"]');if(i)return t.instance=i,rn(i),i;var s=De({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),rn(i),_n(i,"style",s),Ku(i,n.precedence,e),t.instance=i;case"stylesheet":s=co(n.href);var a=e.querySelector(ic(s));if(a)return t.state.loading|=4,t.instance=a,rn(a),a;i=XS(n),(s=bi.get(s))&&Rg(i,s),a=(e.ownerDocument||e).createElement("link"),rn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),_n(a,"link",i),t.state.loading|=4,Ku(a,n.precedence,e),t.instance=a;case"script":return a=vo(n.src),(s=e.querySelector(sc(a)))?(t.instance=s,rn(s),s):(i=n,(s=bi.get(a))&&(i=De({},n),Lg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),rn(s),_n(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(Q(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Ku(i,n.precedence,e));return t.instance}function Ku(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Lg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Qu=null;function ry(e,t,n){if(Qu===null){var i=new Map,s=Qu=new Map;s.set(n,i)}else s=Qu,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Ql]||a[pn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function oy(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function jT(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function qS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function $T(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=co(i.href),a=t.querySelector(ic(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Th.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,rn(a);return}a=t.ownerDocument||t,i=XS(i),(s=bi.get(s))&&Rg(i,s),a=a.createElement("link"),rn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),_n(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Th.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var kp=0;function tA(e,t){return e.stylesheets&&e.count===0&&ju(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&ju(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&kp===0&&(kp=62500*IT());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ju(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>kp?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function Th(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ju(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Ah=null;function ju(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ah=new Map,t.forEach(eA,e),Ah=null,Th.call(e))}function eA(e,t){if(!(t.state.loading&4)){var n=Ah.get(e);if(n)var i=n.get(null);else{n=new Map,Ah.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Th.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Wl={$$typeof:ps,Provider:null,Consumer:null,_currentValue:Xa,_currentValue2:Xa,_threadCount:0};function nA(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mp(0),this.hiddenUpdates=mp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function YS(e,t,n,i,s,a,r,o,l,c,f,p){return e=new nA(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=Qn(3,null,null,t),e.current=a,a.stateNode=e,t=ng(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},ag(a),e}function ZS(e){return e?(e=kr,e):kr}function JS(e,t,n,i,s,a){s=ZS(s),i.context===null?i.context=s:i.pendingContext=s,i=oa(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=la(e,i,t),n!==null&&(Vn(n,e,t),El(n,e,t))}function ly(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Dg(e,t){ly(e,t),(e=e.alternate)&&ly(e,t)}function KS(e){if(e.tag===13||e.tag===31){var t=sr(e,67108864);t!==null&&Vn(t,e,67108864),Dg(e,67108864)}}function cy(e){if(e.tag===13||e.tag===31){var t=ni();t=Gm(t);var n=sr(e,t);n!==null&&Vn(n,e,t),Dg(e,t)}}var wh=!0;function iA(e,t,n,i){var s=Ot.T;Ot.T=null;var a=re.p;try{re.p=2,Ng(e,t,n,i)}finally{re.p=a,Ot.T=s}}function sA(e,t,n,i){var s=Ot.T;Ot.T=null;var a=re.p;try{re.p=8,Ng(e,t,n,i)}finally{re.p=a,Ot.T=s}}function Ng(e,t,n,i){if(wh){var s=Bm(i);if(s===null)Vp(e,t,i,Ch,n),uy(e,i);else if(rA(s,e,t,n,i))i.stopPropagation();else if(uy(e,i),t&4&&-1<aA.indexOf(e)){for(;s!==null;){var a=fo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=Ga(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ei(r);o.entanglements[1]|=l,r&=~l}Ji(a),(ae&6)===0&&(_h=$n()+500,nc(0,!1))}}break;case 31:case 13:o=sr(a,2),o!==null&&Vn(o,a,2),Vh(),Dg(a,2)}if(a=Bm(i),a===null&&Vp(e,t,i,Ch,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Vp(e,t,i,null,n)}}function Bm(e){return e=qm(e),Ug(e)}var Ch=null;function Ug(e){if(Ch=null,e=Br(e),e!==null){var t=Yl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=gy(t),e!==null)return e;e=null}else if(n===31){if(e=_y(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ch=e,null}function QS(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q1()){case Sy:return 2;case My:return 8;case ih:case Y1:return 32;case by:return 268435456;default:return 32}default:return 32}}var Fm=!1,ha=null,fa=null,da=null,Xl=new Map,ql=new Map,$s=[],aA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function uy(e,t){switch(e){case"focusin":case"focusout":ha=null;break;case"dragenter":case"dragleave":fa=null;break;case"mouseover":case"mouseout":da=null;break;case"pointerover":case"pointerout":Xl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ql.delete(t.pointerId)}}function dl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=fo(t),t!==null&&KS(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function rA(e,t,n,i,s){switch(t){case"focusin":return ha=dl(ha,e,t,n,i,s),!0;case"dragenter":return fa=dl(fa,e,t,n,i,s),!0;case"mouseover":return da=dl(da,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Xl.set(a,dl(Xl.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,ql.set(a,dl(ql.get(a)||null,e,t,n,i,s)),!0}return!1}function jS(e){var t=Br(e.target);if(t!==null){var n=Yl(t);if(n!==null){if(t=n.tag,t===13){if(t=gy(n),t!==null){e.blockedOn=t,Y_(e.priority,function(){cy(n)});return}}else if(t===31){if(t=_y(n),t!==null){e.blockedOn=t,Y_(e.priority,function(){cy(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $u(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Bm(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);nm=i,n.target.dispatchEvent(i),nm=null}else return t=fo(n),t!==null&&KS(t),e.blockedOn=n,!1;t.shift()}return!0}function hy(e,t,n){$u(e)&&n.delete(t)}function oA(){Fm=!1,ha!==null&&$u(ha)&&(ha=null),fa!==null&&$u(fa)&&(fa=null),da!==null&&$u(da)&&(da=null),Xl.forEach(hy),ql.forEach(hy)}function Bu(e,t){e.blockedOn===t&&(e.blockedOn=null,Fm||(Fm=!0,tn.unstable_scheduleCallback(tn.unstable_NormalPriority,oA)))}var Fu=null;function fy(e){Fu!==e&&(Fu=e,tn.unstable_scheduleCallback(tn.unstable_NormalPriority,function(){Fu===e&&(Fu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Ug(i||n)===null)continue;break}var a=fo(n);a!==null&&(e.splice(t,3),t-=3,vm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function uo(e){function t(l){return Bu(l,e)}ha!==null&&Bu(ha,e),fa!==null&&Bu(fa,e),da!==null&&Bu(da,e),Xl.forEach(t),ql.forEach(t);for(var n=0;n<$s.length;n++){var i=$s[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<$s.length&&(n=$s[0],n.blockedOn===null);)jS(n),n.blockedOn===null&&$s.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Gn]||null;if(typeof a=="function")r||fy(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Gn]||null)o=r.formAction;else if(Ug(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),fy(n)}}}function $S(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Ig(e){this._internalRoot=e}Wh.prototype.render=Ig.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(Q(409));var n=t.current,i=ni();JS(n,i,e,t,null,null)};Wh.prototype.unmount=Ig.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;JS(e.current,2,null,e,null,null),Vh(),t[ho]=null}};function Wh(e){this._internalRoot=e}Wh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Cy();e={blockedOn:null,target:e,priority:t};for(var n=0;n<$s.length&&t!==0&&t<$s[n].priority;n++);$s.splice(n,0,e),n===0&&jS(e)}};var dy=py.version;if(dy!=="19.2.6")throw Error(Q(527,dy,"19.2.6"));re.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(Q(188)):(e=Object.keys(e).join(","),Error(Q(268,e)));return e=z1(t),e=e!==null?vy(e):null,e=e===null?null:e.stateNode,e};var lA={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:Ot,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(pl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!pl.isDisabled&&pl.supportsFiber))try{Zl=pl.inject(lA),ti=pl}catch{}var pl;Xh.createRoot=function(e,t){if(!my(e))throw Error(Q(299));var n=!1,i="",s=Wx,a=Xx,r=qx;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=YS(e,1,!1,null,null,n,i,null,s,a,r,$S),e[ho]=t.current,Cg(e),new Ig(t)};Xh.hydrateRoot=function(e,t,n){if(!my(e))throw Error(Q(299));var i=!1,s="",a=Wx,r=Xx,o=qx,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=YS(e,1,!0,t,n??null,i,s,l,a,r,o,$S),t.context=ZS(null),n=t.current,i=ni(),i=Gm(i),s=oa(i),s.callback=null,la(n,s,i),n=i,t.current.lanes=n,Kl(t,n),Ji(t),e[ho]=t.current,Cg(e),new Wh(t)};Xh.version="19.2.6"});var iM=Gi(($L,nM)=>{"use strict";function eM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(eM)}catch(e){console.error(e)}}eM(),nM.exports=tM()});var Yb=Gi(Yd=>{"use strict";var q3=Symbol.for("react.transitional.element"),Y3=Symbol.for("react.fragment");function qb(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var s in t)s!=="key"&&(n[s]=t[s])}else n=t;return t=n.ref,{$$typeof:q3,type:e,key:i,ref:t!==void 0?t:null,props:n}}Yd.Fragment=Y3;Yd.jsx=qb;Yd.jsxs=qb});var xr=Gi((wI,Zb)=>{"use strict";Zb.exports=Yb()});var a1={};g1(a1,{getHtmlRenderer:()=>SL,installHtmlInCanvasPolyfill:()=>ML,uninstallHtmlInCanvasPolyfill:()=>e1});async function tL(e){return new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=n,i.crossOrigin="anonymous",i.decoding="sync",i.src=e})}async function nL(e){return new Promise((t,n)=>{let i=new FileReader;i.onload=s=>t(i.result),i.onerror=s=>n(i.error),i.onabort=s=>n(new Error("Read aborted")),i.readAsDataURL(e)})}async function sL(e,t=iL){let n=e.match(/(((ftp|https?):\/\/)[\-\w@:%_\+.~#?,&\/\/=]+)/g);if(n)for(let i of n){let s=await t(i);e=e.replace(i,s)}return e}function aL(e,t){let n=e.querySelectorAll("input, textarea, select, option"),i=t.querySelectorAll("input, textarea, select, option");if(n.length===i.length)for(let s=0;s<n.length;s++){let a=n[s],r=i[s];switch(a.tagName){case"INPUT":{let o=a,l=r;o.type==="checkbox"||o.type==="radio"?o.checked?l.setAttribute("checked",""):l.removeAttribute("checked"):l.setAttribute("value",o.value);break}case"TEXTAREA":r.textContent=a.value;break;case"SELECT":{let o=a,l=r;l.selectedIndex=o.selectedIndex;break}case"OPTION":a.selected?r.setAttribute("selected",""):r.removeAttribute("selected");break}}}async function rL(e){let t=e.cloneNode(!0);return aL(e,t),yL(e,t),t.style.removeProperty("transform"),t.style.opacity="1",t.style.visibility="visible",await xL(t),t.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),t}function oL(e,t){let n=e.parentElement,i=n?.getAttribute("class")||"",s=n?.clientWidth||e.clientWidth||e.offsetWidth,a=n?.clientHeight||e.clientHeight||e.offsetHeight;return`<html xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:0;background:transparent !important;"><body style="margin:0;padding:0;background:transparent !important;"><div xmlns="http://www.w3.org/1999/xhtml"${i?` class="${pL(i)}"`:""} style="position:relative;width:${s}px;height:${a}px;margin:0;padding:0;">`+t+"</div></body></html>"}async function lL(e,t,n){let i="data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(e);try{return await tL(i)}catch(s){let a=s&&typeof s=="object"&&"type"in s?s.type:typeof s,r=new Error(`HtmlRenderer: SVG image failed to load (${a}). cssW=${t}, cssH=${n}, svg.length=${e.length}. svg head: ${e.slice(0,300).replace(/\s+/g," ")}\u2026`);throw r.cause=s,r.svg=e,r}}async function cL(){let e=[];for(let i of Array.from(document.styleSheets))try{let s=Array.from(i.cssRules||[]);e.push(s.map(a=>a.cssText).join(`
`))}catch{if(!i.href)continue;try{let s=await fetch(i.href);s.ok&&e.push(await s.text())}catch(s){console.warn("[HtmlRenderer] failed to fetch stylesheet",i.href,s)}}if(e.length===0)return"";let t;try{t=await sL(e.join(`
`),async i=>{if(i.startsWith("http://www.w3.org/"))return i;try{return await t1(i)}catch{return i}})}catch(i){console.warn("[HtmlRenderer] URL embedding failed",i),t=e.join(`
`)}let n=dL(t);return n?t+`
`+n:t}function dL(e){let t;try{t=new CSSStyleSheet,t.replaceSync(e)}catch{return""}let n=[];return $b(t.cssRules,n),n.join(`
`)}function $b(e,t){var n,i;for(let s=0;s<e.length;s++){let a=e[s];if(a instanceof CSSStyleRule){if(fL.test(a.selectorText)){let r=a.selectorText.replace(hL,o=>".pseudo-"+o.slice(1));t.push(`${r} { ${a.style.cssText} }`)}}else if("cssRules"in a){let r=a,o=[];if($b(r.cssRules,o),o.length){let l="";a instanceof CSSMediaRule?l=`@media ${a.conditionText}`:a instanceof CSSSupportsRule?l=`@supports ${a.conditionText}`:l=((i=(n=a.cssText)==null?void 0:n.split("{")[0])==null?void 0:i.trim())??"",l&&t.push(`${l} {
${o.join(`
`)}
}`)}}}}function pL(e){return e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function mL(e,t){(e.scrollLeft!==0||e.scrollTop!==0)&&(t.style.setProperty("--scroll-left",-e.scrollLeft+"px"),t.style.setProperty("--scroll-top",-e.scrollTop+"px"));let n=e.getAnimations();if(n.length!==1)return;let i=n[0],s=typeof i.currentTime=="number"?i.currentTime:0,a=getComputedStyle(e).animationDelay,r=((a.endsWith("ms")?parseFloat(a)/1e3:parseFloat(a))||0)-s/1e3;t.style.setProperty("--animation-delay",r+"s")}function i_(e,t){Un||(Un=document.createElement("div"),Un.style.cssText="position:absolute;left:-9999px;top:-9999px;visibility:hidden;overflow:hidden;",document.body.appendChild(Un));let n=getComputedStyle(e),i=e instanceof HTMLInputElement;for(let p of gL)Un.style[p]=n[p];Un.style.whiteSpace=i?"pre":n.whiteSpace,Un.style.height="auto",Un.style.overflowY="hidden";let s=e.value,a=s.substring(0,t);Un.textContent="";let r=document.createTextNode(a),o=document.createElement("span");o.textContent="|",Un.appendChild(r),Un.appendChild(o),Un.appendChild(document.createTextNode(s.substring(t)||"."));let l=parseFloat(n.fontSize),c=parseFloat(n.lineHeight),f=isNaN(c)?l*1.2:n.lineHeight.endsWith("px")?c:c*l;return{x:o.offsetLeft,y:o.offsetTop,height:f}}function _L(e,t){let n=document.activeElement;if(!n)return;let i;if(n instanceof HTMLInputElement){let m=n.type;if(m!=="text"&&m!=="search"&&m!=="url"&&m!=="tel"&&m!=="password"&&m!=="")return;i=n}else if(n instanceof HTMLTextAreaElement)i=n;else return;if(!e.contains(i))return;let s=i.selectionStart,a=i.selectionEnd;if(s===null||a===null)return;let r=getComputedStyle(i),o=parseFloat(r.borderLeftWidth)||0,l=parseFloat(r.borderTopWidth)||0,c=0,f=0,p=i;for(;p&&p!==e;)c+=p.offsetLeft,f+=p.offsetTop,p=p.offsetParent;let u=c+o,d=f+l,_=u,M=_+i.clientWidth,g=d,h=g+i.clientHeight;if(s===a){let m=i_(i,s),S=u+m.x-i.scrollLeft,v=d+m.y-i.scrollTop;if(Math.floor(Date.now()/500)%2===0&&S>=_&&S<=M&&v>=g&&v+m.height<=h){let E=document.createElement("div");E.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),E.style.cssText=`position:absolute;pointer-events:none;left:${S}px;top:${v}px;width:2px;height:${m.height}px;background:currentColor;`,t.appendChild(E)}}else{let m=i_(i,s),S=i_(i,a),v=m.height,E=i.scrollLeft,T=i.scrollTop;if(m.y===S.y){let w=Math.max(u+m.x-E,_),y=Math.min(u+S.x-E,M),A=d+m.y-T;if(y>w&&A>=g&&A+v<=h){let R=document.createElement("div");R.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),R.style.cssText=`position:absolute;pointer-events:none;left:${w}px;top:${A}px;width:${y-w}px;height:${v}px;background:Highlight;opacity:0.5;`,t.appendChild(R)}}else{let w=[];w.push({left:u+m.x-E,right:M,top:d+m.y-T});for(let y=m.y+v;y<S.y;y+=v)w.push({left:_,right:M,top:d+y-T});w.push({left:_,right:u+S.x-E,top:d+S.y-T});for(let y of w){let A=Math.max(y.left,_),R=Math.min(y.right,M);if(R<=A||y.top+v<g||y.top>h)continue;let L=document.createElement("div");L.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),L.style.cssText=`position:absolute;pointer-events:none;left:${A}px;top:${y.top}px;width:${R-A}px;height:${v}px;background:Highlight;opacity:0.5;`,t.appendChild(L)}}}}function vL(e,t){let n=window.getSelection();if(!n||n.isCollapsed||n.rangeCount===0)return;let i=n.getRangeAt(0);if(!e.contains(i.startContainer)&&!e.contains(i.endContainer))return;let s=e.style.transform,a=e.style.transformOrigin;e.style.transform="none",e.style.transformOrigin="";let r=e.getBoundingClientRect(),o=e.offsetWidth/r.width,l=e.offsetHeight/r.height,c=e.offsetWidth,f=e.offsetHeight,p=i.getClientRects(),u=[];for(let d=0;d<p.length;d++){let _=p[d];u.push({left:(_.left-r.left)*o+e.scrollLeft,top:(_.top-r.top)*l+e.scrollTop,width:_.width*o,height:_.height*l})}e.style.transform=s,e.style.transformOrigin=a;for(let d=0;d<u.length;d++){let{left:_,top:M,width:g,height:h}=u[d];if(_<0&&(g+=_,_=0),M<0&&(h+=M,M=0),_+g>c&&(g=c-_),M+h>f&&(h=f-M),g<=0||h<=0)continue;let m=document.createElement("div");m.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),m.style.cssText=`position:absolute;pointer-events:none;left:${_}px;top:${M}px;width:${g}px;height:${h}px;background:Highlight;opacity:0.5;`,t.appendChild(m)}}function yL(e,t){let n=[e,...e.querySelectorAll("*")],i=[t,...t.querySelectorAll("*")];if(n.length===i.length)for(let s=0;s<n.length;s++){let a=getComputedStyle(n[s]);for(let r of["fontSize","lineHeight","height","minHeight","maxHeight","marginTop","marginBottom","paddingTop","paddingBottom","borderTopWidth","borderBottomWidth"]){let o=parseFloat(a[r]);isNaN(o)||(i[s].style[r]=o%1!==0?Math.floor(o)+"px":a[r])}}}function t1(e){let t=ru.get(e);if(t)return t;let n=fetch(e).then(i=>{if(!i.ok)throw new Error(`fetch ${e} \u2192 ${i.status}`);return i.blob()}).then(i=>new Promise((s,a)=>{let r=new FileReader;r.onload=()=>s(r.result),r.onerror=()=>a(r.error),r.readAsDataURL(i)}));return ru.set(e,n),n.catch(()=>{ru.get(e)===n&&ru.delete(e)}),n}async function xL(e){let t=Array.from(e.querySelectorAll("img"));await Promise.all(t.map(async n=>{let i=n.getAttribute("src");if(!(!i||i.startsWith("data:")))try{let s=new URL(i,document.baseURI).href;n.setAttribute("src",await t1(s))}catch(s){console.warn("[HtmlRenderer] failed to inline img",i,s),n.removeAttribute("src")}}))}function SL(){return ss}function ML(e={}){if(lu)return;if(window.__HTML_IN_CANVAS_POLYFILL__){let i=window.__HIC_UNINSTALL__;if(typeof i=="function")i();else return}let t="drawElementImage"in CanvasRenderingContext2D.prototype&&"requestPaint"in HTMLCanvasElement.prototype&&"onpaint"in HTMLCanvasElement.prototype,n=e.force??new URLSearchParams(location.search).has("polyfillHIC");if(t&&!n){console.info("[html-in-canvas] Native API detected, polyfill skipped. Add ?polyfillHIC to URL to force.");return}lu=!0,window.__HTML_IN_CANVAS_POLYFILL__=!0,window.__HIC_UNINSTALL__=e1,console.info("[html-in-canvas] Polyfill installed"+(n?" (forced)":"")),e.pageStyles&&ss.setPageStyles(e.pageStyles),bL(),TL(),AL(),LL(),IL(),OL()}function e1(){if(lu){for(let e of Array.from(hn.values()))s1(e);hn.clear();for(let[e,t,n]of r_)n?Object.defineProperty(e,t,n):delete e[t];r_.length=0;for(let[e,t,n,i]of o_)e.removeEventListener(t,n,i);o_.length=0,ou?.disconnect(),ou=null,Ba=null,ss.cleanup(),lu=!1,window.__HTML_IN_CANVAS_POLYFILL__=!1,delete window.__HIC_UNINSTALL__}}function h_(e,t){let n=hn.get(e)||Sr(e);if(!n)throw new DOMException("canvas is not [layoutsubtree]","InvalidStateError");if(!n.children.has(t))throw new DOMException("element is not a direct child of the canvas","InvalidStateError");return n}function n1(e,t,n,i,s,a){let r=new DOMMatrix().scale(n,i),o=new DOMMatrix().scale(1/n,1/i),l=getComputedStyle(e).transformOrigin.split(" "),c=parseFloat(l[0])||s/2,f=parseFloat(l[1])||a/2,p=new DOMMatrix().translate(c,f);return new DOMMatrix().translate(-c,-f).multiply(o).multiply(t).multiply(r).multiply(p)}function bL(){yn(CanvasRenderingContext2D.prototype,"drawElementImage",{configurable:!0,writable:!0,value:EL})}function EL(e,t,n,i,s){let a=this.canvas;h_(a,e);let r=ss.getCanvas(e),o=ss.getCssSize(e);if(!r||!o)return new DOMMatrix;let l=o.width,c=o.height,f=a.width/Math.max(1,a.clientWidth),p=a.height/Math.max(1,a.clientHeight),u=i??l*f,d=s??c*p;this.drawImage(r,t,n,u,d);let _=this.getTransform().translate(t,n).scale(u/(l*f),d/(c*p));return n1(e,_,f,p,l,c)}function TL(){typeof WebGLRenderingContext<"u"&&yn(WebGLRenderingContext.prototype,"texElementImage2D",{configurable:!0,writable:!0,value:Qb}),typeof WebGL2RenderingContext<"u"&&yn(WebGL2RenderingContext.prototype,"texElementImage2D",{configurable:!0,writable:!0,value:Qb})}function Qb(e,t,n,...i){let s,a,r;if(i.length===3)[s,a,r]=i;else if(i.length===5)console.warn("[html-in-canvas polyfill] texElementImage2D(width,height,...) overload: dest resize not implemented, uploading at bitmap size"),[,,s,a,r]=i;else if(i.length===7)console.warn("[html-in-canvas polyfill] texElementImage2D(sx,sy,swidth,sheight,...) overload: source crop not implemented, uploading full bitmap"),[,,,,s,a,r]=i;else if(i.length===9)console.warn("[html-in-canvas polyfill] texElementImage2D(sx,sy,swidth,sheight,width,height,...) overload: source crop + dest resize not implemented, uploading full bitmap"),[,,,,,,s,a,r]=i;else throw new TypeError(`texElementImage2D: unexpected argument count ${3+i.length}`);if(!(r instanceof HTMLElement))throw new TypeError("texElementImage2D: element must be an HTMLElement");let o=ss.getCanvas(r);if(!o)throw new DOMException("texElementImage2D: no snapshot recorded yet for this element. Call from inside the canvas `onpaint` handler or after at least one `requestPaint()` + rAF cycle.","InvalidStateError");this.texImage2D(e,t,n,s,a,o)}function AL(){let e=globalThis.GPUQueue;!e||!e.prototype||yn(e.prototype,"copyElementImageToTexture",{configurable:!0,writable:!0,value:wL})}function wL(...e){let t,n,i,s;if(e.length===2)[t,n]=e,i=0,s=0;else if(e.length===4)[t,i,s,n]=e;else throw new TypeError(`copyElementImageToTexture: expected 2 or 4 args, got ${e.length}`);if(!(t instanceof HTMLElement))throw new TypeError("copyElementImageToTexture: source must be an HTMLElement");let a=ss.getCanvas(t);if(!a)throw new DOMException("copyElementImageToTexture: no snapshot recorded yet for this element. Call from inside the canvas `onpaint` handler or after at least one `requestPaint()` + rAF cycle.","InvalidStateError");i===0&&(i=a.width),s===0&&(s=a.height);let r=a;if(a.width!==i||a.height!==s){r=CL(i,s);let o=r.getContext("2d");o.clearRect(0,0,i,s),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.drawImage(a,0,0,i,s)}this.copyExternalImageToTexture({source:r},n,[i,s])}function CL(e,t){return Ba||(Ba=document.createElement("canvas")),Ba.width!==e&&(Ba.width=e),Ba.height!==t&&(Ba.height=t),Ba}function RL(e,t){let n=this;h_(n,e);let i=ss.getCssSize(e);if(!i)throw new DOMException("no snapshot recorded yet","InvalidStateError");let s=n.width/Math.max(1,n.clientWidth),a=n.height/Math.max(1,n.clientHeight);return n1(e,t,s,a,i.width,i.height)}function LL(){yn(HTMLCanvasElement.prototype,"layoutSubtree",{configurable:!0,get(){return this.hasAttribute("layoutsubtree")},set(e){e?this.setAttribute("layoutsubtree",""):this.removeAttribute("layoutsubtree")}}),yn(HTMLCanvasElement.prototype,"onpaint",{configurable:!0,get(){var e;return((e=hn.get(this))==null?void 0:e.onpaint)??null},set(e){let t=Sr(this);t?t.onpaint=e:e&&console.warn("[html-in-canvas polyfill] setting onpaint on a canvas without `layoutsubtree` \u2014 the handler will never fire. Add the `layoutsubtree` attribute first.")}}),yn(HTMLCanvasElement.prototype,"requestPaint",{configurable:!0,writable:!0,value:function(){let e=Sr(this);if(e){for(let t of e.children)e.dirty.add(t);cu(e,"requestPaint")}}}),yn(HTMLCanvasElement.prototype,"getElementTransform",{configurable:!0,writable:!0,value:RL}),yn(HTMLCanvasElement.prototype,"captureElementImage",{configurable:!0,writable:!0,value:function(e){h_(this,e);let t=ss.getCanvas(e);if(!t)throw new DOMException("no snapshot recorded yet","InvalidStateError");return t}}),Zd("children",e=>e.children),Zd("firstElementChild",e=>e.firstElementChild),Zd("lastElementChild",e=>e.lastElementChild),Zd("childElementCount",e=>e.childElementCount),DL(),NL(),UL()}function Zd(e,t){let n=Object.getOwnPropertyDescriptor(Element.prototype,e);yn(HTMLCanvasElement.prototype,e,{configurable:!0,get(){let i=hn.get(this);return i&&this.hasAttribute("layoutsubtree")?t(i.host):n.get.call(this)}})}function l_(e,t,n){e.children.has(t)||(n?e.host.insertBefore(t,n):e.host.appendChild(t),t.style.position="absolute",t.style.left="0",t.style.top="0",t.style.opacity="0",t.style.pointerEvents="auto",e.children.add(t),e.dirty.add(t),u_.set(t,e.canvas),cu(e,"addChildToState"))}function i1(e,t){return e.children.has(t)?(e.host.removeChild(t),e.children.delete(t),e.dirty.delete(t),u_.delete(t),t.style.removeProperty("position"),t.style.removeProperty("left"),t.style.removeProperty("top"),t.style.removeProperty("opacity"),t.style.removeProperty("pointer-events"),t.style.removeProperty("transform-origin"),!0):!1}function DL(){let e=Node.prototype.appendChild;yn(HTMLCanvasElement.prototype,"appendChild",{configurable:!0,writable:!0,value:function(i){let s=hn.get(this);return s&&this.hasAttribute("layoutsubtree")&&i instanceof HTMLElement?(l_(s,i),i):e.call(this,i)}});let t=Node.prototype.removeChild;yn(HTMLCanvasElement.prototype,"removeChild",{configurable:!0,writable:!0,value:function(i){let s=hn.get(this);return s&&i instanceof HTMLElement&&i1(s,i)?i:t.call(this,i)}});let n=Node.prototype.insertBefore;yn(HTMLCanvasElement.prototype,"insertBefore",{configurable:!0,writable:!0,value:function(i,s){let a=hn.get(this);return a&&this.hasAttribute("layoutsubtree")&&i instanceof HTMLElement?(l_(a,i,s),i):n.call(this,i,s)}}),yn(HTMLCanvasElement.prototype,"contains",{configurable:!0,writable:!0,value:function(i){let s=hn.get(this);return s&&i&&s.host.contains(i)?!0:Node.prototype.contains.call(this,i)}})}function NL(){for(let e of["parentNode","parentElement"]){let t=Object.getOwnPropertyDescriptor(Node.prototype,e);yn(Node.prototype,e,{configurable:!0,get(){return u_.get(this)??t.get.call(this)}})}}function UL(){let e=EventTarget.prototype.addEventListener,t=EventTarget.prototype.removeEventListener,n=new WeakMap;yn(HTMLCanvasElement.prototype,"addEventListener",{configurable:!0,writable:!0,value:function(i,s,a){e.call(this,i,s,a);let r=hn.get(this);if(r&&jb.has(i)&&s){let o=typeof s=="function"?s.bind(this):s;n.set(s,o),e.call(r.host,i,o,a)}}}),yn(HTMLCanvasElement.prototype,"removeEventListener",{configurable:!0,writable:!0,value:function(i,s,a){t.call(this,i,s,a);let r=hn.get(this);if(r&&jb.has(i)&&s){let o=n.get(s);o&&(t.call(r.host,i,o,a),n.delete(s))}}})}function yn(e,t,n){r_.push([e,t,Object.getOwnPropertyDescriptor(e,t)]),Object.defineProperty(e,t,n)}function IL(){let e=()=>{for(let t of hn.values())t.positionHost()};c_(window,"scroll",e,{passive:!0}),c_(window,"resize",e)}function c_(e,t,n,i){e.addEventListener(t,n,i),o_.push([e,t,n,i])}function OL(){let e=()=>{lu&&document.querySelectorAll("canvas[layoutsubtree]").forEach(Sr)};document.readyState==="loading"?c_(document,"DOMContentLoaded",e,{once:!0}):e(),ou=new MutationObserver(t=>{for(let n of t)if(n.type==="attributes"&&n.attributeName==="layoutsubtree"){let i=n.target;if(!(i instanceof HTMLCanvasElement))continue;if(i.hasAttribute("layoutsubtree"))Sr(i);else{let s=hn.get(i);s&&(s1(s),hn.delete(i))}}else if(n.type==="childList")for(let i of Array.from(n.addedNodes))i instanceof HTMLCanvasElement&&i.hasAttribute("layoutsubtree")?Sr(i):i instanceof Element&&i.querySelectorAll("canvas[layoutsubtree]").forEach(Sr)}),ou.observe(document.documentElement,{attributes:!0,subtree:!0,attributeFilter:["layoutsubtree"],childList:!0})}function Sr(e){let t=hn.get(e);if(t)return t;if(!e.hasAttribute("layoutsubtree"))return null;let n=PL(e),i=new Set,s=new Set,a=[],r=()=>{let l=e.getBoundingClientRect();n.style.left=l.left+window.scrollX+e.clientLeft+"px",n.style.top=l.top+window.scrollY+e.clientTop+"px",n.style.width=e.clientWidth+"px",n.style.height=e.clientHeight+"px"},o={canvas:e,host:n,children:i,dirty:s,onpaint:null,rafHandle:0,caretBlinkInterval:null,positionHost:r,observers:a,cleanups:[]};return BL(n,o),hn.set(e,o),zL(o),r(),HL(o),o}function PL(e){let t=document.createElement("div");return t.setAttribute("data-html-in-canvas-host",""),e.className&&(t.className=e.className),e.id&&t.setAttribute("data-host-of",e.id),t.style.cssText="position:absolute;left:0;top:0;margin:0;padding:0;pointer-events:auto;transform-style:preserve-3d;",document.body.appendChild(t),t}function BL(e,t){let n=(a="hostListener")=>{for(let r of t.children)t.dirty.add(r);cu(t,a)};e.addEventListener("load",a=>{a.target instanceof HTMLImageElement&&n("image-load")},!0),e.addEventListener("input",()=>n("input"),!0),e.addEventListener("change",()=>n("change"),!0);let i=()=>{let a=window.getSelection(),r=a&&!a.isCollapsed&&a.rangeCount>0&&e.contains(a.getRangeAt(0).startContainer);(e.contains(document.activeElement)||r)&&n("selectionchange")};document.addEventListener("selectionchange",i),t.cleanups.push(()=>document.removeEventListener("selectionchange",i)),e.addEventListener("mouseover",a=>{let r=a.target;if(r.classList){r.classList.add("pseudo-hover");for(let o of s_(r,e))o.classList.add("pseudo-hover")}},!0),e.addEventListener("mouseout",a=>{let r=a.target;if(r.classList){r.classList.remove("pseudo-hover");for(let o of r.querySelectorAll(".pseudo-hover"))o.classList.remove("pseudo-hover")}},!0),e.addEventListener("focusin",a=>{let r=a.target;if(r.classList){r.classList.add("pseudo-focus");for(let o of s_(r,e))o.classList.add("pseudo-focus-within");try{r.matches(":focus-visible")&&r.classList.add("pseudo-focus-visible")}catch{}(r instanceof HTMLInputElement||r instanceof HTMLTextAreaElement)&&(t.caretBlinkInterval&&clearInterval(t.caretBlinkInterval),t.caretBlinkInterval=setInterval(()=>n("caret-blink"),500))}},!0),e.addEventListener("focusout",a=>{let r=a.target;r.classList&&r.classList.remove("pseudo-focus","pseudo-focus-visible");for(let o of e.querySelectorAll(".pseudo-focus-within"))o.classList.remove("pseudo-focus-within");t.caretBlinkInterval&&(clearInterval(t.caretBlinkInterval),t.caretBlinkInterval=null,n("caret-remove"))},!0),e.addEventListener("pointerdown",a=>{let r=a.target;if(r.classList){r.classList.add("pseudo-active");for(let o of s_(r,e))o.classList.add("pseudo-active")}},!0);let s=()=>{for(let a of e.querySelectorAll(".pseudo-active"))a.classList.remove("pseudo-active")};e.addEventListener("pointerup",s,!0),e.addEventListener("pointercancel",s,!0)}function s_(e,t){let n=[],i=e.parentElement;for(;i&&i!==t;)n.push(i),i=i.parentElement;return n}function zL(e){for(let t of Array.from(FL.call(e.canvas)))l_(e,t)}function HL(e){let t=new ResizeObserver(()=>{e.positionHost();for(let i of e.children)e.dirty.add(i);cu(e,"ResizeObserver")});t.observe(e.canvas),e.observers.push(t);let n=new MutationObserver(i=>{let s=!1;for(let a of i){let r=a.target;for(;r&&!(r instanceof HTMLElement&&e.children.has(r));)r=r.parentNode;r&&(e.dirty.add(r),s=!0)}s&&cu(e,"MutationObserver")});n.observe(e.host,{childList:!0,subtree:!0,attributes:!0,characterData:!0}),e.observers.push(n)}function s1(e){e.rafHandle&&(cancelAnimationFrame(e.rafHandle),e.rafHandle=0),e.caretBlinkInterval&&(clearInterval(e.caretBlinkInterval),e.caretBlinkInterval=null);for(let n of e.cleanups)n();e.cleanups.length=0;for(let n of e.observers)n.disconnect();e.observers.length=0,e.dirty.clear(),e.onpaint=null;let t=["pseudo-hover","pseudo-focus","pseudo-focus-visible","pseudo-focus-within","pseudo-active"];for(let n of Array.from(e.children)){n.classList.remove(...t);for(let i of n.querySelectorAll(".pseudo-hover, .pseudo-focus, .pseudo-focus-visible, .pseudo-focus-within, .pseudo-active"))i.classList.remove(...t);i1(e,n),Node.prototype.appendChild.call(e.canvas,n)}e.host.remove()}function cu(e,t){VL&&t&&console.trace("[html-in-canvas debug] schedulePaint from:",t),!e.rafHandle&&(e.rafHandle=requestAnimationFrame(async()=>{var n;if(e.rafHandle=0,!hn.has(e.canvas))return;e.positionHost();let i=Array.from(e.dirty);if(e.dirty.clear(),i.length&&await Promise.all(i.map(GL)),!hn.has(e.canvas))return;let s=new Event("paint");s.changedElements=i;try{(n=e.onpaint)==null||n.call(e.canvas,s)}catch(a){console.error("[html-in-canvas polyfill] onpaint threw",a)}e.canvas.dispatchEvent(s)}))}async function GL(e){try{await ss.update(e)}catch(t){console.error(`[html-in-canvas polyfill] rasterize failed for ${kL(e)}:`,t instanceof Error?t.message+`
`+t.stack:t)}}function kL(e){let t=e.tagName.toLowerCase(),n=e.id?`#${e.id}`:"",i=e.getAttribute("class")||"",s=i?`.${i.trim().replace(/\s+/g,".")}`:"";return`<${t}${n}${s}>`}var j3,$3,au,eL,iL,n_,a_,uL,hL,fL,gL,Un,ru,hn,ss,lu,r_,o_,u_,ou,Ba,jb,FL,VL,r1=m1(()=>{j3=Object.defineProperty,$3=(e,t,n)=>t in e?j3(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,au=(e,t,n)=>$3(e,typeof t!="symbol"?t+"":t,n);eL=(e,...t)=>String.raw({raw:e},...t);iL=async e=>nL(await(await fetch(e)).blob());n_=typeof location<"u"&&new URLSearchParams(location.search).has("debugPolyfillHIC"),a_=class{constructor(){au(this,"pixelRatio",typeof window<"u"&&window.devicePixelRatio||1),au(this,"pageStyles",""),au(this,"entries",new Map),au(this,"pageStylesCssPromise",null),au(this,"svgOnlyStyles",eL`
[style*="--scroll-left"], [style*="--scroll-top"] {
    overflow: hidden !important;
}
[style*="--animation-delay"] {
    animation-delay: var(--animation-delay, 0s) !important;
}
[style*="--scroll-left"] > *, [style*="--scroll-top"] > * {
    transform: translate(var(--scroll-left, 0), var(--scroll-top, 0));
}
`)}async update(t){let n=t.clientWidth||t.offsetWidth,i=t.clientHeight||t.offsetHeight;if(n===0||i===0){let f=this.entries.get(t);return f?f.canvas:this.ensureEntry(t,1,1).canvas}let s=this.ensureEntry(t,n,i),a=Math.max(1,this.pixelRatio),r=s.canvas.width,o=s.canvas.height,l=await this.buildSvg(t,n,i,a);if(l===s.lastSvg)return n_&&console.log("[html-in-canvas debug] rasterization skipped (unchanged)"),s.canvas;if(n_&&s.lastSvg){let f=s.lastSvg.split("<"),p=l.split("<"),u=[],d=Math.max(f.length,p.length);for(let _=0;_<d;_++)if(f[_]!==p[_]&&(u.push(`  - ${(f[_]||"").slice(0,120)}`),u.push(`  + ${(p[_]||"").slice(0,120)}`)),u.length>20){u.push("  ...");break}console.log(`[html-in-canvas debug] SVG changed:
`+u.join(`
`))}s.lastSvg=l;let c=await lL(l,r,o);return s.context.clearRect(0,0,r,o),s.context.drawImage(c,0,0,r,o),s.canvas}getCanvas(t){var n;return((n=this.entries.get(t))==null?void 0:n.canvas)??null}getCssSize(t){let n=this.entries.get(t);return n?{width:n.cssW,height:n.cssH}:null}setPageStyles(t){this.pageStyles=t}async getPageStylesCss(){if(!this.pageStylesCssPromise){let t=cL();this.pageStylesCssPromise=t,t.catch(()=>{this.pageStylesCssPromise===t&&(this.pageStylesCssPromise=null)})}return this.pageStylesCssPromise}invalidatePageStylesCss(){this.pageStylesCssPromise=null}cleanup(){this.entries.clear(),this.pageStylesCssPromise=null,ru.clear(),Un&&(Un.remove(),Un=null)}captureDynamicStateOnClone(t,n){let i=[t,...t.querySelectorAll("*")],s=[n,...n.querySelectorAll("*")];if(i.length===s.length){for(let a=0;a<i.length;a++)mL(i[a],s[a]);_L(t,n),vL(t,n)}}ensureEntry(t,n,i){let s=Math.max(1,this.pixelRatio),a=Math.max(1,Math.ceil(n*s)),r=Math.max(1,Math.ceil(i*s)),o=this.entries.get(t);if(o)(o.canvas.width!==a||o.canvas.height!==r)&&(o.canvas.width=a,o.canvas.height=r),o.cssW=n,o.cssH=i;else{let l=document.createElement("canvas");l.width=a,l.height=r;let c=l.getContext("2d");o={canvas:l,context:c,cssW:n,cssH:i},this.entries.set(t,o)}return o}async buildSvg(t,n,i,s=1){let a=await rL(t);this.captureDynamicStateOnClone(t,a);let r=oL(t,new XMLSerializer().serializeToString(a)),o=await this.getPageStylesCss(),l=uL+`
`+o+`
`+this.pageStyles+`
`+this.svgOnlyStyles,c=`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${i}" viewBox="0 0 ${n} ${i}"><style><![CDATA[${l.replace(/]]>/g,"]]]]><![CDATA[>")}]]></style><foreignObject x="0" y="0" width="100%" height="100%">${r}</foreignObject></svg>`;if(n_){let f=document.getElementById("__hic-svg-debug__");f||(f=document.createElement("div"),f.id="__hic-svg-debug__",f.style.cssText="position:absolute;z-index:99999;pointer-events:none;opacity:0.3;box-sizing:border-box;margin:0;padding:0;border:none;overflow:hidden;",document.body.appendChild(f));let p=document.querySelector("canvas");if(p){let u=p.getBoundingClientRect();f.style.left=u.left+window.scrollX+"px",f.style.top=u.top+window.scrollY+"px",f.style.width=u.width+"px",f.style.height=u.height+"px"}if(!f.innerHTML){f.innerHTML=c;let u=f.querySelector("svg");u&&(u.style.width="100%",u.style.height="100%")}}return c}};uL=`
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
`,hL=/:(?:hover|focus-visible|focus-within|focus(?!-)|active)\b/g,fL=/:(?:hover|focus-visible|focus-within|focus(?!-)|active)\b/;gL=["fontFamily","fontSize","fontWeight","fontStyle","fontVariant","lineHeight","letterSpacing","wordSpacing","textIndent","textTransform","whiteSpace","wordWrap","overflowWrap","wordBreak","paddingTop","paddingRight","paddingBottom","paddingLeft","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","boxSizing","width","direction","textAlign"],Un=null;ru=new Map;hn=new Map,ss=new a_,lu=!1;r_=[],o_=[],u_=new WeakMap,ou=null;Ba=null;jb=new Set(["mousemove","mousedown","mouseup","mouseenter","mouseleave","mouseover","mouseout","click","dblclick","contextmenu","wheel","pointerdown","pointerup","pointermove","pointerenter","pointerleave","pointerover","pointerout"]);FL=Object.getOwnPropertyDescriptor(Element.prototype,"children").get;VL=typeof location<"u"&&new URLSearchParams(location.search).has("debugPolyfillHIC")});var l1=Xs(iM(),1);var fn=Xs(yu(),1);var RM=0,m0=1,LM=2;var kc=1,DM=2,qo=3,Pi=0,Nn=1,hi=2,ts=0,fr=1,Wc=2,g0=3,_0=4,NM=5;var Aa=100,UM=101,IM=102,OM=103,PM=104,BM=200,FM=201,zM=202,HM=203,_f=204,vf=205,VM=206,GM=207,kM=208,WM=209,XM=210,qM=211,YM=212,ZM=213,JM=214,yf=0,xf=1,Sf=2,dr=3,Mf=4,bf=5,Ef=6,Tf=7,v0=0,KM=1,QM=2,Bi=0,y0=1,x0=2,S0=3,M0=4,b0=5,E0=6,Xc=7;var T0=300,Na=301,_r=302,Qf=303,jf=304,qc=306,Af=1e3,Qi=1001,wf=1002,un=1003,jM=1004;var Yc=1005;var je=1006,$f=1007;var Ua=1008;var qn=1009,A0=1010,w0=1011,Yo=1012,td=1013,Fi=1014,zi=1015,es=1016,ed=1017,nd=1018,Zo=1020,C0=35902,R0=35899,L0=1021,D0=1022,Ai=1023,ji=1026,Ia=1027,N0=1028,id=1029,Oa=1030,sd=1031;var ad=1033,Zc=33776,Jc=33777,Kc=33778,Qc=33779,rd=35840,od=35841,ld=35842,cd=35843,ud=36196,hd=37492,fd=37496,dd=37488,pd=37489,jc=37490,md=37491,gd=37808,_d=37809,vd=37810,yd=37811,xd=37812,Sd=37813,Md=37814,bd=37815,Ed=37816,Td=37817,Ad=37818,wd=37819,Cd=37820,Rd=37821,Ld=36492,Dd=36494,Nd=36495,Ud=36283,Id=36284,$c=36285,Od=36286;var pc=2300,Cf=2301,gf=2302,s0=2303,a0=2400,r0=2401,o0=2402;var $M=3200;var Pd=0,tb=1,Bs="",vn="srgb",mc="srgb-linear",gc="linear",le="srgb";var ur=7680;var l0=519,eb=512,nb=513,ib=514,Bd=515,sb=516,ab=517,Fd=518,rb=519,Rf=35044;var U0="300 es",Ii=2e3,Po=2001;function cA(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function uA(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _c(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ob(){let e=_c("canvas");return e.style.display="block",e}var sM={},Bo=null;function vc(...e){let t="THREE."+e.shift();Bo?Bo("log",t,...e):console.log(t,...e)}function lb(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ut(...e){e=lb(e);let t="THREE."+e.shift();if(Bo)Bo("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Nt(...e){e=lb(e);let t="THREE."+e.shift();if(Bo)Bo("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function hr(...e){let t=e.join(" ");t in sM||(sM[t]=!0,Ut(...e))}function cb(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var ub={[yf]:xf,[Sf]:Ef,[Mf]:Tf,[dr]:bf,[xf]:yf,[Ef]:Sf,[Tf]:Mf,[bf]:dr},$i=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aM=1234567,fc=Math.PI/180,pr=180/Math.PI;function Ns(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[e&255]+bn[e>>8&255]+bn[e>>16&255]+bn[e>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[n&63|128]+bn[n>>8&255]+"-"+bn[n>>16&255]+bn[n>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function Kt(e,t,n){return Math.max(t,Math.min(n,e))}function I0(e,t){return(e%t+t)%t}function hA(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function fA(e,t,n){return e!==t?(n-e)/(t-e):0}function dc(e,t,n){return(1-n)*e+n*t}function dA(e,t,n,i){return dc(e,t,1-Math.exp(-n*i))}function pA(e,t=1){return t-Math.abs(I0(e,t*2)-t)}function mA(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function gA(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function _A(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vA(e,t){return e+Math.random()*(t-e)}function yA(e){return e*(.5-Math.random())}function xA(e){e!==void 0&&(aM=e);let t=aM+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function SA(e){return e*fc}function MA(e){return e*pr}function bA(e){return(e&e-1)===0&&e!==0}function EA(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function TA(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function AA(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),f=r((t+i)/2),p=a((t-i)/2),u=r((t-i)/2),d=a((i-t)/2),_=r((i-t)/2);switch(s){case"XYX":e.set(o*f,l*p,l*u,o*c);break;case"YZY":e.set(l*u,o*f,l*p,o*c);break;case"ZXZ":e.set(l*p,l*u,o*f,o*c);break;case"XZX":e.set(o*f,l*_,l*d,o*c);break;case"YXY":e.set(l*d,o*f,l*_,o*c);break;case"ZYZ":e.set(l*_,l*d,o*f,o*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ui(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function fe(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Fs={DEG2RAD:fc,RAD2DEG:pr,generateUUID:Ns,clamp:Kt,euclideanModulo:I0,mapLinear:hA,inverseLerp:fA,lerp:dc,damp:dA,pingpong:pA,smoothstep:mA,smootherstep:gA,randInt:_A,randFloat:vA,randFloatSpread:yA,seededRandom:xA,degToRad:SA,radToDeg:MA,isPowerOfTwo:bA,ceilPowerOfTwo:EA,floorPowerOfTwo:TA,setQuaternionFromProperEuler:AA,normalize:fe,denormalize:Ui},Rt=class e{static{e.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Kt(this.x,t.x,n.x),this.y=Kt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Kt(this.x,t,n),this.y=Kt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],u=a[r+0],d=a[r+1],_=a[r+2],M=a[r+3];if(p!==M||l!==u||c!==d||f!==_){let g=l*u+c*d+f*_+p*M;g<0&&(u=-u,d=-d,_=-_,M=-M,g=-g);let h=1-o;if(g<.9995){let m=Math.acos(g),S=Math.sin(m);h=Math.sin(h*m)/S,o=Math.sin(o*m)/S,l=l*h+u*o,c=c*h+d*o,f=f*h+_*o,p=p*h+M*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+_*o,p=p*h+M*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],u=a[r+1],d=a[r+2],_=a[r+3];return t[n]=o*_+f*p+l*d-c*u,t[n+1]=l*_+f*u+c*p-o*d,t[n+2]=c*_+f*d+o*u-l*p,t[n+3]=f*_-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),u=l(i/2),d=l(s/2),_=l(a/2);switch(r){case"XYZ":this._x=u*f*p+c*d*_,this._y=c*d*p-u*f*_,this._z=c*f*_+u*d*p,this._w=c*f*p-u*d*_;break;case"YXZ":this._x=u*f*p+c*d*_,this._y=c*d*p-u*f*_,this._z=c*f*_-u*d*p,this._w=c*f*p+u*d*_;break;case"ZXY":this._x=u*f*p-c*d*_,this._y=c*d*p+u*f*_,this._z=c*f*_+u*d*p,this._w=c*f*p-u*d*_;break;case"ZYX":this._x=u*f*p-c*d*_,this._y=c*d*p+u*f*_,this._z=c*f*_-u*d*p,this._w=c*f*p+u*d*_;break;case"YZX":this._x=u*f*p+c*d*_,this._y=c*d*p+u*f*_,this._z=c*f*_-u*d*p,this._w=c*f*p-u*d*_;break;case"XZY":this._x=u*f*p-c*d*_,this._y=c*d*p-u*f*_,this._z=c*f*_+u*d*p,this._w=c*f*p+u*d*_;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{static{e.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(rM.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(rM.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Kt(this.x,t.x,n.x),this.y=Kt(this.y,t.y,n.y),this.z=Kt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Kt(this.x,t,n),this.y=Kt(this.y,t,n),this.z=Kt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Og.copy(this).projectOnVector(t),this.sub(Og)}reflect(t){return this.sub(Og.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Og=new U,rM=new Xn,Bt=class e{static{e.prototype.isMatrix3=!0}constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],_=i[8],M=s[0],g=s[3],h=s[6],m=s[1],S=s[4],v=s[7],E=s[2],T=s[5],w=s[8];return a[0]=r*M+o*m+l*E,a[3]=r*g+o*S+l*T,a[6]=r*h+o*v+l*w,a[1]=c*M+f*m+p*E,a[4]=c*g+f*S+p*T,a[7]=c*h+f*v+p*w,a[2]=u*M+d*m+_*E,a[5]=u*g+d*S+_*T,a[8]=u*h+d*v+_*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,u=o*l-f*a,d=c*a-r*l,_=n*p+i*u+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=p*M,t[1]=(s*c-f*i)*M,t[2]=(o*i-s*r)*M,t[3]=u*M,t[4]=(f*n-s*l)*M,t[5]=(s*a-o*n)*M,t[6]=d*M,t[7]=(i*l-c*n)*M,t[8]=(r*n-i*a)*M,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pg.makeScale(t,n)),this}rotate(t){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pg.makeRotation(-t)),this}translate(t,n){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pg.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pg=new Bt,oM=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lM=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wA(){let e={enabled:!0,workingColorSpace:mc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===le&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===le&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?gc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return hr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return hr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[mc]:{primaries:t,whitePoint:i,transfer:gc,toXYZ:oM,fromXYZ:lM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:le,toXYZ:oM,fromXYZ:lM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),e}var jt=wA();function Us(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Oo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var yo,Lf=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yo===void 0&&(yo=_c("canvas")),yo.width=t.width,yo.height=t.height;let s=yo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=yo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=_c("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Us(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Us(n[i]/255)*255):n[i]=Us(n[i]);return{data:n,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},CA=0,Fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:CA++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Bg(s[r].image)):a.push(Bg(s[r]))}else a=Bg(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Bg(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Lf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var RA=0,Fg=new U,Tn=class e extends $i{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Qi,s=Qi,a=je,r=Ua,o=Ai,l=qn,c=e.DEFAULT_ANISOTROPY,f=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RA++}),this.uuid=Ns(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fg).x}get height(){return this.source.getSize(Fg).y}get depth(){return this.source.getSize(Fg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ut(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ut(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==T0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Af:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case wf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Af:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case wf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=T0;Tn.DEFAULT_ANISOTROPY=1;var Pe=class e{static{e.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],_=l[9],M=l[2],g=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(c+1)/2,v=(d+1)/2,E=(h+1)/2,T=(f+u)/4,w=(p+M)/4,y=(_+g)/4;return S>v&&S>E?S<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(S),s=T/i,a=w/i):v>E?v<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(v),i=T/s,a=y/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=w/a,s=y/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-_)*(g-_)+(p-M)*(p-M)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(g-_)/m,this.y=(p-M)/m,this.z=(u-f)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Kt(this.x,t.x,n.x),this.y=Kt(this.y,t.y,n.y),this.z=Kt(this.z,t.z,n.z),this.w=Kt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Kt(this.x,t,n),this.y=Kt(this.y,t,n),this.z=Kt(this.z,t,n),this.w=Kt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Df=class extends $i{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Pe(0,0,t,n),this.scissorTest=!1,this.viewport=new Pe(0,0,t,n),this.textures=[];let s={width:t,height:n,depth:i.depth},a=new Tn(s),r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Fo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Df{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},yc=class extends Tn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nf=class extends Tn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var de=class e{static{e.prototype.isMatrix4=!0}constructor(t,n,i,s,a,r,o,l,c,f,p,u,d,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,u,d,_,M,g)}set(t,n,i,s,a,r,o,l,c,f,p,u,d,_,M,g){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=_,h[11]=M,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/xo.setFromMatrixColumn(t,0).length(),a=1/xo.setFromMatrixColumn(t,1).length(),r=1/xo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*f,d=r*p,_=o*f,M=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+_*c,n[5]=u-M*c,n[9]=-o*l,n[2]=M-u*c,n[6]=_+d*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*f,d=l*p,_=c*f,M=c*p;n[0]=u+M*o,n[4]=_*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=d*o-_,n[6]=M+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*f,d=l*p,_=c*f,M=c*p;n[0]=u-M*o,n[4]=-r*p,n[8]=_+d*o,n[1]=d+_*o,n[5]=r*f,n[9]=M-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*f,d=r*p,_=o*f,M=o*p;n[0]=l*f,n[4]=_*c-d,n[8]=u*c+M,n[1]=l*p,n[5]=M*c+u,n[9]=d*c-_,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,_=o*l,M=o*c;n[0]=l*f,n[4]=M-u*p,n[8]=_*p+d,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+_,n[10]=u-M*p}else if(t.order==="XZY"){let u=r*l,d=r*c,_=o*l,M=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=u*p+M,n[5]=r*f,n[9]=d*p-_,n[2]=_*p-d,n[6]=o*f,n[10]=M*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(LA,t,DA)}lookAt(t,n,i){let s=this.elements;return ai.subVectors(t,n),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),xa.crossVectors(i,ai),xa.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),xa.crossVectors(i,ai)),xa.normalize(),qh.crossVectors(ai,xa),s[0]=xa.x,s[4]=qh.x,s[8]=ai.x,s[1]=xa.y,s[5]=qh.y,s[9]=ai.y,s[2]=xa.z,s[6]=qh.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],_=i[2],M=i[6],g=i[10],h=i[14],m=i[3],S=i[7],v=i[11],E=i[15],T=s[0],w=s[4],y=s[8],A=s[12],R=s[1],L=s[5],O=s[9],X=s[13],Z=s[2],z=s[6],k=s[10],q=s[14],j=s[3],et=s[7],at=s[11],ct=s[15];return a[0]=r*T+o*R+l*Z+c*j,a[4]=r*w+o*L+l*z+c*et,a[8]=r*y+o*O+l*k+c*at,a[12]=r*A+o*X+l*q+c*ct,a[1]=f*T+p*R+u*Z+d*j,a[5]=f*w+p*L+u*z+d*et,a[9]=f*y+p*O+u*k+d*at,a[13]=f*A+p*X+u*q+d*ct,a[2]=_*T+M*R+g*Z+h*j,a[6]=_*w+M*L+g*z+h*et,a[10]=_*y+M*O+g*k+h*at,a[14]=_*A+M*X+g*q+h*ct,a[3]=m*T+S*R+v*Z+E*j,a[7]=m*w+S*L+v*z+E*et,a[11]=m*y+S*O+v*k+E*at,a[15]=m*A+S*X+v*q+E*ct,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],d=t[14],_=t[3],M=t[7],g=t[11],h=t[15],m=l*d-c*u,S=o*d-c*p,v=o*u-l*p,E=r*d-c*f,T=r*u-l*f,w=r*p-o*f;return n*(M*m-g*S+h*v)-i*(_*m-g*E+h*T)+s*(_*S-M*E+h*w)-a*(_*v-M*T+g*w)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],d=t[11],_=t[12],M=t[13],g=t[14],h=t[15],m=n*o-i*r,S=n*l-s*r,v=n*c-a*r,E=i*l-s*o,T=i*c-a*o,w=s*c-a*l,y=f*M-p*_,A=f*g-u*_,R=f*h-d*_,L=p*g-u*M,O=p*h-d*M,X=u*h-d*g,Z=m*X-S*O+v*L+E*R-T*A+w*y;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/Z;return t[0]=(o*X-l*O+c*L)*z,t[1]=(s*O-i*X-a*L)*z,t[2]=(M*w-g*T+h*E)*z,t[3]=(u*T-p*w-d*E)*z,t[4]=(l*R-r*X-c*A)*z,t[5]=(n*X-s*R+a*A)*z,t[6]=(g*v-_*w-h*S)*z,t[7]=(f*w-u*v+d*S)*z,t[8]=(r*O-o*R+c*y)*z,t[9]=(i*R-n*O-a*y)*z,t[10]=(_*T-M*v+h*m)*z,t[11]=(p*v-f*T-d*m)*z,t[12]=(o*A-r*L-l*y)*z,t[13]=(n*L-i*A+s*y)*z,t[14]=(M*S-_*E-g*m)*z,t[15]=(f*E-p*S+u*m)*z,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,u=a*c,d=a*f,_=a*p,M=r*f,g=r*p,h=o*p,m=l*c,S=l*f,v=l*p,E=i.x,T=i.y,w=i.z;return s[0]=(1-(M+h))*E,s[1]=(d+v)*E,s[2]=(_-S)*E,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(u+h))*T,s[6]=(g+m)*T,s[7]=0,s[8]=(_+S)*w,s[9]=(g-m)*w,s[10]=(1-(u+M))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=xo.set(s[0],s[1],s[2]).length(),o=xo.set(s[4],s[5],s[6]).length(),l=xo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Li.copy(this);let c=1/r,f=1/o,p=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=f,Li.elements[5]*=f,Li.elements[6]*=f,Li.elements[8]*=p,Li.elements[9]*=p,Li.elements[10]*=p,n.setFromRotationMatrix(Li),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Ii,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),_,M;if(l)_=a/(r-a),M=r*a/(r-a);else if(o===Ii)_=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===Po)_=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ii,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),_,M;if(l)_=1/(r-a),M=r/(r-a);else if(o===Ii)_=-2/(r-a),M=-(r+a)/(r-a);else if(o===Po)_=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},xo=new U,Li=new de,LA=new U(0,0,0),DA=new U(1,1,1),xa=new U,qh=new U,ai=new U,cM=new de,uM=new Xn,Is=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return cM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cM,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return uM.setFromEuler(this),this.setFromQuaternion(uM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Is.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},NA=0,hM=new U,So=new Xn,As=new de,Yh=new U,ac=new U,UA=new U,IA=new Xn,fM=new U(1,0,0),dM=new U(0,1,0),pM=new U(0,0,1),mM={type:"added"},OA={type:"removed"},Mo={type:"childadded",child:null},zg={type:"childremoved",child:null},en=class e extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:NA++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Is,i=new Xn,s=new U(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Bt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return So.setFromAxisAngle(t,n),this.quaternion.multiply(So),this}rotateOnWorldAxis(t,n){return So.setFromAxisAngle(t,n),this.quaternion.premultiply(So),this}rotateX(t){return this.rotateOnAxis(fM,t)}rotateY(t){return this.rotateOnAxis(dM,t)}rotateZ(t){return this.rotateOnAxis(pM,t)}translateOnAxis(t,n){return hM.copy(t).applyQuaternion(this.quaternion),this.position.add(hM.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(fM,t)}translateY(t){return this.translateOnAxis(dM,t)}translateZ(t){return this.translateOnAxis(pM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Yh.copy(t):Yh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ac.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(ac,Yh,this.up):As.lookAt(Yh,ac,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),So.setFromRotationMatrix(As),this.quaternion.premultiply(So.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mM),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(OA),zg.child=t,this.dispatchEvent(zg),zg.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),As.multiply(t.parent.matrixWorld)),t.applyMatrix4(As),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mM),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ac,t,UA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ac,IA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),u=r(t.skeletons),d=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},PA={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let M of t.hand.values()){let g=n.getJointPose(M,i),h=this._getHandJoint(c,M);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,_=.005;c.inputState.pinching&&u>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(PA)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},hb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sa={h:0,s:0,l:0},Zh={h:0,s:0,l:0};function Hg(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Vt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=jt.workingColorSpace){return this.r=t,this.g=n,this.b=i,jt.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=jt.workingColorSpace){if(t=I0(t,1),n=Kt(n,0,1),i=Kt(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Hg(r,a,t+1/3),this.g=Hg(r,a,t),this.b=Hg(r,a,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,n=vn){function i(a){a!==void 0&&parseFloat(a)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=vn){let i=hb[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}copyLinearToSRGB(t){return this.r=Oo(t.r),this.g=Oo(t.g),this.b=Oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return jt.workingToColorSpace(En.copy(this),t),Math.round(Kt(En.r*255,0,255))*65536+Math.round(Kt(En.g*255,0,255))*256+Math.round(Kt(En.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=jt.workingColorSpace){jt.workingToColorSpace(En.copy(this),n);let i=En.r,s=En.g,a=En.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=jt.workingColorSpace){return jt.workingToColorSpace(En.copy(this),n),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=vn){jt.workingToColorSpace(En.copy(this),t);let n=En.r,i=En.g,s=En.b;return t!==vn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Sa),this.setHSL(Sa.h+t,Sa.s+n,Sa.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Sa),t.getHSL(Zh);let i=dc(Sa.h,Zh.h,n),s=dc(Sa.s,Zh.s,n),a=dc(Sa.l,Zh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Vt;Vt.NAMES=hb;var xc=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Is,this.environmentIntensity=1,this.environmentRotation=new Is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Di=new U,ws=new U,Vg=new U,Cs=new U,bo=new U,Eo=new U,gM=new U,Gg=new U,kg=new U,Wg=new U,Xg=new Pe,qg=new Pe,Yg=new Pe,Ds=class e{constructor(t=new U,n=new U,i=new U){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Di.subVectors(t,n),s.cross(Di);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Di.subVectors(s,n),ws.subVectors(i,n),Vg.subVectors(t,n);let r=Di.dot(Di),o=Di.dot(ws),l=Di.dot(Vg),c=ws.dot(ws),f=ws.dot(Vg),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,_=(r*f-o*l)*u;return a.set(1-d-_,_,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Cs.x),l.addScaledVector(r,Cs.y),l.addScaledVector(o,Cs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Xg.setScalar(0),qg.setScalar(0),Yg.setScalar(0),Xg.fromBufferAttribute(t,n),qg.fromBufferAttribute(t,i),Yg.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Xg,a.x),r.addScaledVector(qg,a.y),r.addScaledVector(Yg,a.z),r}static isFrontFacing(t,n,i,s){return Di.subVectors(i,n),ws.subVectors(t,n),Di.cross(ws).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Di.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;bo.subVectors(s,i),Eo.subVectors(a,i),Gg.subVectors(t,i);let l=bo.dot(Gg),c=Eo.dot(Gg);if(l<=0&&c<=0)return n.copy(i);kg.subVectors(t,s);let f=bo.dot(kg),p=Eo.dot(kg);if(f>=0&&p<=f)return n.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0)return r=l/(l-f),n.copy(i).addScaledVector(bo,r);Wg.subVectors(t,a);let d=bo.dot(Wg),_=Eo.dot(Wg);if(_>=0&&d<=_)return n.copy(a);let M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(Eo,o);let g=f*_-d*p;if(g<=0&&p-f>=0&&d-_>=0)return gM.subVectors(a,s),o=(p-f)/(p-f+(d-_)),n.copy(s).addScaledVector(gM,o);let h=1/(g+M+u);return r=M*h,o=u*h,n.copy(i).addScaledVector(bo,r).addScaledVector(Eo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wa=class{constructor(t=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Ni.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Ni.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Ni.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ni):Ni.fromBufferAttribute(a,r),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jh.copy(i.boundingBox)),Jh.applyMatrix4(t.matrixWorld),this.union(Jh)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rc),Kh.subVectors(this.max,rc),To.subVectors(t.a,rc),Ao.subVectors(t.b,rc),wo.subVectors(t.c,rc),Ma.subVectors(Ao,To),ba.subVectors(wo,Ao),rr.subVectors(To,wo);let n=[0,-Ma.z,Ma.y,0,-ba.z,ba.y,0,-rr.z,rr.y,Ma.z,0,-Ma.x,ba.z,0,-ba.x,rr.z,0,-rr.x,-Ma.y,Ma.x,0,-ba.y,ba.x,0,-rr.y,rr.x,0];return!Zg(n,To,Ao,wo,Kh)||(n=[1,0,0,0,1,0,0,0,1],!Zg(n,To,Ao,wo,Kh))?!1:(Qh.crossVectors(Ma,ba),n=[Qh.x,Qh.y,Qh.z],Zg(n,To,Ao,wo,Kh))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new U,new U,new U,new U,new U,new U,new U,new U],Ni=new U,Jh=new wa,To=new U,Ao=new U,wo=new U,Ma=new U,ba=new U,rr=new U,rc=new U,Kh=new U,Qh=new U,or=new U;function Zg(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){or.fromArray(e,a);let o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=t.dot(or),c=n.dot(or),f=i.dot(or);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Qe=new U,jh=new Rt,BA=0,Wn=class extends $i{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:BA++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)jh.fromBufferAttribute(this,n),jh.applyMatrix3(t),this.setXY(n,jh.x,jh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyMatrix3(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyMatrix4(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyNormalMatrix(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.transformDirection(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ui(n,this.array)),n}setX(t,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ui(n,this.array)),n}setY(t,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ui(n,this.array)),n}setZ(t,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ui(n,this.array)),n}setW(t,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=fe(n,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=fe(n,this.array),i=fe(i,this.array),s=fe(s,this.array),a=fe(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rf&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=class extends Wn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Mc=class extends Wn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Se=class extends Wn{constructor(t,n,i){super(new Float32Array(t),n,i)}},FA=new wa,oc=new U,Jg=new U,Vo=class{constructor(t=new U,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):FA.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oc.subVectors(t,this.center);let n=oc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(oc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oc.copy(t.center).add(Jg)),this.expandByPoint(oc.copy(t.center).sub(Jg))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zA=0,Ei=new de,Kg=new en,Co=new U,ri=new wa,lc=new wa,ln=new U,An=class e extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zA++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cA(t)?Mc:Sc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Bt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,n,i){return Ei.makeTranslation(t,n,i),this.applyMatrix4(Ei),this}scale(t,n,i){return Ei.makeScale(t,n,i),this.applyMatrix4(Ei),this}lookAt(t){return Kg.lookAt(t),Kg.updateMatrix(),this.applyMatrix4(Kg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Se(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];ri.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vo);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];lc.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(ri.min,lc.min),ri.expandByPoint(ln),ln.addVectors(ri.max,lc.max),ri.expandByPoint(ln)):(ri.expandByPoint(lc.min),ri.expandByPoint(lc.max))}ri.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)ln.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(ln));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ln.fromBufferAttribute(o,c),l&&(Co.fromBufferAttribute(t,c),ln.add(Co)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[];for(let y=0;y<i.count;y++)o[y]=new U,l[y]=new U;let c=new U,f=new U,p=new U,u=new Rt,d=new Rt,_=new Rt,M=new U,g=new U;function h(y,A,R){c.fromBufferAttribute(i,y),f.fromBufferAttribute(i,A),p.fromBufferAttribute(i,R),u.fromBufferAttribute(a,y),d.fromBufferAttribute(a,A),_.fromBufferAttribute(a,R),f.sub(c),p.sub(c),d.sub(u),_.sub(u);let L=1/(d.x*_.y-_.x*d.y);isFinite(L)&&(M.copy(f).multiplyScalar(_.y).addScaledVector(p,-d.y).multiplyScalar(L),g.copy(p).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(L),o[y].add(M),o[A].add(M),o[R].add(M),l[y].add(g),l[A].add(g),l[R].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let y=0,A=m.length;y<A;++y){let R=m[y],L=R.start,O=R.count;for(let X=L,Z=L+O;X<Z;X+=3)h(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let S=new U,v=new U,E=new U,T=new U;function w(y){E.fromBufferAttribute(s,y),T.copy(E);let A=o[y];S.copy(A),S.sub(E.multiplyScalar(E.dot(A))).normalize(),v.crossVectors(T,A);let L=v.dot(l[y])<0?-1:1;r.setXYZW(y,S.x,S.y,S.z,L)}for(let y=0,A=m.length;y<A;++y){let R=m[y],L=R.start,O=R.count;for(let X=L,Z=L+O;X<Z;X+=3)w(t.getX(X+0)),w(t.getX(X+1)),w(t.getX(X+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Wn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,a=new U,r=new U,o=new U,l=new U,c=new U,f=new U,p=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let _=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)ln.fromBufferAttribute(t,n),ln.normalize(),t.setXYZ(n,ln.x,ln.y,ln.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*f;for(let h=0;h<f;h++)u[_++]=c[d++]}return new Wn(u,f,p)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uf=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Rf,this.updateRanges=[],this.version=0,this.uuid=Ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new U,bc=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Dn.fromBufferAttribute(this,n),Dn.applyMatrix4(t),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Dn.fromBufferAttribute(this,n),Dn.applyNormalMatrix(t),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Dn.fromBufferAttribute(this,n),Dn.transformDirection(t),this.setXYZ(n,Dn.x,Dn.y,Dn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ui(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ui(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ui(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ui(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=fe(n,this.array),i=fe(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=fe(n,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=fe(n,this.array),i=fe(i,this.array),s=fe(s,this.array),a=fe(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){vc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return new Wn(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},HA=0,Os=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HA++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=fr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=vf,this.blendEquation=Aa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=l0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ut(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ut(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_f&&(i.blendSrc=this.blendSrc),this.blendDst!==vf&&(i.blendDst=this.blendDst),this.blendEquation!==Aa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==l0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Go=class extends Os{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ro,cc=new U,Lo=new U,Do=new U,No=new Rt,uc=new Rt,fb=new de,$h=new U,hc=new U,tf=new U,_M=new Rt,Qg=new Rt,vM=new Rt,Ec=class extends en{constructor(t=new Go){if(super(),this.isSprite=!0,this.type="Sprite",Ro===void 0){Ro=new An;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Uf(n,5);Ro.setIndex([0,1,2,0,2,3]),Ro.setAttribute("position",new bc(i,3,0,!1)),Ro.setAttribute("uv",new bc(i,2,3,!1))}this.geometry=Ro,this.material=t,this.center=new Rt(.5,.5),this.count=1}raycast(t,n){t.camera===null&&Nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lo.setFromMatrixScale(this.matrixWorld),fb.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Do.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lo.multiplyScalar(-Do.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let r=this.center;ef($h.set(-.5,-.5,0),Do,r,Lo,s,a),ef(hc.set(.5,-.5,0),Do,r,Lo,s,a),ef(tf.set(.5,.5,0),Do,r,Lo,s,a),_M.set(0,0),Qg.set(1,0),vM.set(1,1);let o=t.ray.intersectTriangle($h,hc,tf,!1,cc);if(o===null&&(ef(hc.set(-.5,.5,0),Do,r,Lo,s,a),Qg.set(0,1),o=t.ray.intersectTriangle($h,tf,hc,!1,cc),o===null))return;let l=t.ray.origin.distanceTo(cc);l<t.near||l>t.far||n.push({distance:l,point:cc.clone(),uv:Ds.getInterpolation(cc,$h,hc,tf,_M,Qg,vM,new Rt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ef(e,t,n,i,s,a){No.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(uc.x=a*No.x-s*No.y,uc.y=s*No.x+a*No.y):uc.copy(No),e.copy(t),e.x+=uc.x,e.y+=uc.y,e.applyMatrix4(fb)}var Ls=new U,jg=new U,nf=new U,Ea=new U,$g=new U,sf=new U,t0=new U,Tc=class{constructor(t=new U,n=new U(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ls)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ls.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ls.copy(this.origin).addScaledVector(this.direction,n),Ls.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){jg.copy(t).add(n).multiplyScalar(.5),nf.copy(n).sub(t).normalize(),Ea.copy(this.origin).sub(jg);let a=t.distanceTo(n)*.5,r=-this.direction.dot(nf),o=Ea.dot(this.direction),l=-Ea.dot(nf),c=Ea.lengthSq(),f=Math.abs(1-r*r),p,u,d,_;if(f>0)if(p=r*l-o,u=r*o-l,_=a*f,p>=0)if(u>=-_)if(u<=_){let M=1/f;p*=M,u*=M,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-_?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=_?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(jg).addScaledVector(nf,u),d}intersectSphere(t,n){Ls.subVectors(t.center,this.origin);let i=Ls.dot(this.direction),s=Ls.dot(Ls)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ls)!==null}intersectTriangle(t,n,i,s,a){$g.subVectors(n,t),sf.subVectors(i,t),t0.crossVectors($g,sf);let r=this.direction.dot(t0),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ea.subVectors(this.origin,t);let l=o*this.direction.dot(sf.crossVectors(Ea,sf));if(l<0)return null;let c=o*this.direction.dot($g.cross(Ea));if(c<0||l+c>r)return null;let f=-o*Ea.dot(t0);return f<0?null:this.at(f/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ac=class extends Os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.combine=v0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yM=new de,lr=new Tc,af=new Vo,xM=new U,rf=new U,of=new U,lf=new U,e0=new U,cf=new U,SM=new U,uf=new U,Ve=class extends en{constructor(t=new An,n=new Ac){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){cf.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(e0.fromBufferAttribute(p,t),r?cf.addScaledVector(e0,f):cf.addScaledVector(e0.sub(n),f))}n.add(cf)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),af.copy(i.boundingSphere),af.applyMatrix4(a),lr.copy(t.ray).recast(t.near),!(af.containsPoint(lr.origin)===!1&&(lr.intersectSphere(af,xM)===null||lr.origin.distanceToSquared(xM)>(t.far-t.near)**2))&&(yM.copy(a).invert(),lr.copy(t.ray).applyMatrix4(yM),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,lr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){let g=u[_],h=r[g.materialIndex],m=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=m,E=S;v<E;v+=3){let T=o.getX(v),w=o.getX(v+1),y=o.getX(v+2);s=hf(this,h,t,i,c,f,p,T,w,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=_,h=M;g<h;g+=3){let m=o.getX(g),S=o.getX(g+1),v=o.getX(g+2);s=hf(this,r,t,i,c,f,p,m,S,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){let g=u[_],h=r[g.materialIndex],m=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=m,E=S;v<E;v+=3){let T=v,w=v+1,y=v+2;s=hf(this,h,t,i,c,f,p,T,w,y),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=_,h=M;g<h;g+=3){let m=g,S=g+1,v=g+2;s=hf(this,r,t,i,c,f,p,m,S,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function VA(e,t,n,i,s,a,r,o){let l;if(t.side===Nn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Pi,o),l===null)return null;uf.copy(o),uf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uf);return c<n.near||c>n.far?null:{distance:c,point:uf.clone(),object:e}}function hf(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,rf),e.getVertexPosition(l,of),e.getVertexPosition(c,lf);let f=VA(e,t,n,i,rf,of,lf,SM);if(f){let p=new U;Ds.getBarycoord(SM,rf,of,lf,p),s&&(f.uv=Ds.getInterpolatedAttribute(s,o,l,c,p,new Rt)),a&&(f.uv1=Ds.getInterpolatedAttribute(a,o,l,c,p,new Rt)),r&&(f.normal=Ds.getInterpolatedAttribute(r,o,l,c,p,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Ds.getNormal(rf,of,lf,u.normal),f.face=u,f.barycoord=p}return f}var If=class extends Tn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=un,f=un,p,u){super(null,r,o,l,c,f,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var n0=new U,GA=new U,kA=new Bt,Ti=class{constructor(t=new U(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=n0.subVectors(i,n).cross(GA.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(n0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||kA.getNormalMatrix(t),s=this.coplanarPoint(n0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new Vo,WA=new Rt(.5,.5),ff=new U,ko=class{constructor(t=new Ti,n=new Ti,i=new Ti,s=new Ti,a=new Ti,r=new Ti){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ii,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],u=a[6],d=a[7],_=a[8],M=a[9],g=a[10],h=a[11],m=a[12],S=a[13],v=a[14],E=a[15];if(s[0].setComponents(c-r,d-f,h-_,E-m).normalize(),s[1].setComponents(c+r,d+f,h+_,E+m).normalize(),s[2].setComponents(c+o,d+p,h+M,E+S).normalize(),s[3].setComponents(c-o,d-p,h-M,E-S).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,d-u,h-g,E-v).normalize();else if(s[4].setComponents(c-l,d-u,h-g,E-v).normalize(),n===Ii)s[5].setComponents(c+l,d+u,h+g,E+v).normalize();else if(n===Po)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let n=WA.distanceTo(t.center);return cr.radius=.7071067811865476+n,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(ff.x=s.normal.x>0?t.max.x:t.min.x,ff.y=s.normal.y>0?t.max.y:t.min.y,ff.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ff)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wc=class extends Tn{constructor(t=[],n=Na,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cc=class extends Tn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rc=class extends Tn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let f=t?t.parentNode:null;f!==null&&"requestPaint"in f&&(f.onpaint=()=>{this.needsUpdate=!0},f.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Ps=class extends Tn{constructor(t,n,i=Fi,s,a,r,o=un,l=un,c,f=ji,p=1){if(f!==ji&&f!==Ia)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Of=class extends Ps{constructor(t,n=Fi,i=Na,s,a,r=un,o=un,l,c=ji){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lc=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wo=class e extends An{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],u=0,d=0;_("z","y","x",-1,-1,i,n,t,r,a,0),_("z","y","x",1,-1,i,n,-t,r,a,1),_("x","z","y",1,1,t,i,n,s,r,2),_("x","z","y",1,-1,t,i,-n,s,r,3),_("x","y","z",1,-1,t,n,i,s,a,4),_("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(p,2));function _(M,g,h,m,S,v,E,T,w,y,A){let R=v/w,L=E/y,O=v/2,X=E/2,Z=T/2,z=w+1,k=y+1,q=0,j=0,et=new U;for(let at=0;at<k;at++){let ct=at*L-X;for(let gt=0;gt<z;gt++){let ee=gt*R-O;et[M]=ee*m,et[g]=ct*S,et[h]=Z,c.push(et.x,et.y,et.z),et[M]=0,et[g]=0,et[h]=T>0?1:-1,f.push(et.x,et.y,et.z),p.push(gt/w),p.push(1-at/y),q+=1}}for(let at=0;at<y;at++)for(let ct=0;ct<w;ct++){let gt=u+ct+z*at,ee=u+ct+z*(at+1),Ue=u+(ct+1)+z*(at+1),It=u+(ct+1)+z*at;l.push(gt,ee,It),l.push(ee,Ue,It),j+=6}o.addGroup(d,j,A),d+=j,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Dc=class e extends An{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let a=[],r=[],o=[],l=[],c=new U,f=new Rt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=n;p++,u+=3){let d=i+p/n*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(r[u]/t+1)/2,f.y=(r[u+1]/t+1)/2,l.push(f.x,f.y)}for(let p=1;p<=n;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mr=class e extends An{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],u=[],d=[],_=0,M=[],g=i/2,h=0;m(),r===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Se(p,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(d,2));function m(){let v=new U,E=new U,T=0,w=(n-t)/i;for(let y=0;y<=a;y++){let A=[],R=y/a,L=R*(n-t)+t;for(let O=0;O<=s;O++){let X=O/s,Z=X*l+o,z=Math.sin(Z),k=Math.cos(Z);E.x=L*z,E.y=-R*i+g,E.z=L*k,p.push(E.x,E.y,E.z),v.set(z,w,k).normalize(),u.push(v.x,v.y,v.z),d.push(X,1-R),A.push(_++)}M.push(A)}for(let y=0;y<s;y++)for(let A=0;A<a;A++){let R=M[A][y],L=M[A+1][y],O=M[A+1][y+1],X=M[A][y+1];(t>0||A!==0)&&(f.push(R,L,X),T+=3),(n>0||A!==a-1)&&(f.push(L,O,X),T+=3)}c.addGroup(h,T,0),h+=T}function S(v){let E=_,T=new Rt,w=new U,y=0,A=v===!0?t:n,R=v===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,g*R,0),u.push(0,R,0),d.push(.5,.5),_++;let L=_;for(let O=0;O<=s;O++){let Z=O/s*l+o,z=Math.cos(Z),k=Math.sin(Z);w.x=A*k,w.y=g*R,w.z=A*z,p.push(w.x,w.y,w.z),u.push(0,R,0),T.x=z*.5+.5,T.y=k*.5*R+.5,d.push(T.x,T.y),_++}for(let O=0;O<s;O++){let X=E+O,Z=L+O;v===!0?f.push(Z,Z+1,X):f.push(Z+1,Z,X),y+=3}c.addGroup(h,y,v===!0?1:2),h+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nc=class e extends An{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Kt(s,0,Math.PI*2);let a=[],r=[],o=[],l=[],c=[],f=1/n,p=new U,u=new Rt,d=new U,_=new U,M=new U,g=0,h=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:g=t[m+1].x-t[m].x,h=t[m+1].y-t[m].y,d.x=h*1,d.y=-g,d.z=h*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(M.x,M.y,M.z);break;default:g=t[m+1].x-t[m].x,h=t[m+1].y-t[m].y,d.x=h*1,d.y=-g,d.z=h*0,_.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(_)}for(let m=0;m<=n;m++){let S=i+m*f*s,v=Math.sin(S),E=Math.cos(S);for(let T=0;T<=t.length-1;T++){p.x=t[T].x*v,p.y=t[T].y,p.z=t[T].x*E,r.push(p.x,p.y,p.z),u.x=m/n,u.y=T/(t.length-1),o.push(u.x,u.y);let w=l[3*T+0]*v,y=l[3*T+1],A=l[3*T+0]*E;c.push(w,y,A)}}for(let m=0;m<n;m++)for(let S=0;S<t.length-1;S++){let v=S+m*t.length,E=v,T=v+t.length,w=v+t.length+1,y=v+1;a.push(E,T,y),a.push(w,y,T)}this.setIndex(a),this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var Ca=class e extends An{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=n/l,d=[],_=[],M=[],g=[];for(let h=0;h<f;h++){let m=h*u-r;for(let S=0;S<c;S++){let v=S*p-a;_.push(v,-m,0),M.push(0,0,1),g.push(S/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let S=m+c*h,v=m+c*(h+1),E=m+1+c*(h+1),T=m+1+c*h;d.push(S,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Se(_,3)),this.setAttribute("normal",new Se(M,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Uc=class e extends An{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new U,u=new U,d=[],_=[],M=[],g=[];for(let h=0;h<=i;h++){let m=[],S=h/i,v=r+S*o,E=t*Math.cos(v),T=Math.sqrt(t*t-E*E),w=0;h===0&&r===0?w=.5/n:h===i&&l===Math.PI&&(w=-.5/n);for(let y=0;y<=n;y++){let A=y/n,R=s+A*a;p.x=-T*Math.cos(R),p.y=E,p.z=T*Math.sin(R),_.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),g.push(A+w,1-S),m.push(c++)}f.push(m)}for(let h=0;h<i;h++)for(let m=0;m<n;m++){let S=f[h][m+1],v=f[h][m],E=f[h+1][m],T=f[h+1][m+1];(h!==0||r>0)&&d.push(S,v,T),(h!==i-1||l<Math.PI)&&d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Se(_,3)),this.setAttribute("normal",new Se(M,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ic=class e extends An{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],u=new U,d=new U,_=new U;for(let M=0;M<=i;M++){let g=r+M/i*o;for(let h=0;h<=s;h++){let m=h/s*a;d.x=(t+n*Math.cos(g))*Math.cos(m),d.y=(t+n*Math.cos(g))*Math.sin(m),d.z=n*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(m),u.y=t*Math.sin(m),_.subVectors(d,u).normalize(),f.push(_.x,_.y,_.z),p.push(h/s),p.push(M/i)}}for(let M=1;M<=i;M++)for(let g=1;g<=s;g++){let h=(s+1)*M+g-1,m=(s+1)*(M-1)+g-1,S=(s+1)*(M-1)+g,v=(s+1)*M+g;l.push(h,m,v),l.push(m,S,v)}this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function vr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(MM(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(MM(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function wn(e){let t={};for(let n=0;n<e.length;n++){let i=vr(e[n]);for(let s in i)t[s]=i[s]}return t}function MM(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function XA(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function O0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var db={clone:vr,merge:wn},qA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,YA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qA,this.fragmentShader=YA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=XA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new de().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pf=class extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ci=class extends Os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pd,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bf=class extends Os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$M,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ff=class extends Os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function df(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}var Ra=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zf=class extends Ra{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:a0,endingEnd:a0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case r0:a=t,o=2*n-i;break;case o0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case r0:r=t,l=2*i-n;break;case o0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(i-n)/(s-n),M=_*_,g=M*_,h=-u*g+2*u*M-u*_,m=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*_+1,S=(-1-d)*g+(1.5+d)*M+.5*_,v=d*g-d*M;for(let E=0;E!==o;++E)a[E]=h*r[f+E]+m*r[c+E]+S*r[l+E]+v*r[p+E];return a}},Hf=class extends Ra{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*f;return a}},Vf=class extends Ra{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gf=class extends Ra{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let _=(i-n)/(s-n),M=1-_;for(let g=0;g!==o;++g)a[g]=r[c+g]*M+r[l+g]*_;return a}let u=o*2,d=t-1;for(let _=0;_!==o;++_){let M=r[c+_],g=r[l+_],h=d*u+_*2,m=p[h],S=p[h+1],v=t*u+_*2,E=f[v],T=f[v+1],w=(i-n)/(s-n),y,A,R,L,O;for(let X=0;X<8;X++){y=w*w,A=y*w,R=1-w,L=R*R,O=L*R;let z=O*n+3*L*w*m+3*R*y*E+A*s-i;if(Math.abs(z)<1e-10)break;let k=3*L*(m-n)+6*R*w*(E-m)+3*y*(s-E);if(Math.abs(k)<1e-10)break;w=w-z/k,w=Math.max(0,Math.min(1,w))}a[_]=O*M+3*L*w*S+3*R*y*T+A*g}return a}},ui=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=df(n,this.TimeBufferType),this.values=df(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:df(t.times,Array),values:df(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Gf(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case pc:n=this.InterpolantFactoryMethodDiscrete;break;case Cf:n=this.InterpolantFactoryMethodLinear;break;case gf:n=this.InterpolantFactoryMethodSmooth;break;case s0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pc;case this.InterpolantFactoryMethodLinear:return Cf;case this.InterpolantFactoryMethodSmooth:return gf;case this.InterpolantFactoryMethodBezier:return s0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&uA(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gf,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let _=0;_!==i;++_){let M=n[p+_];if(M!==n[u+_]||M!==n[d+_]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Cf;var La=class extends ui{constructor(t,n,i){super(t,n,i)}};La.prototype.ValueTypeName="bool";La.prototype.ValueBufferType=Array;La.prototype.DefaultInterpolation=pc;La.prototype.InterpolantFactoryMethodLinear=void 0;La.prototype.InterpolantFactoryMethodSmooth=void 0;var kf=class extends ui{constructor(t,n,i,s){super(t,n,i,s)}};kf.prototype.ValueTypeName="color";var Wf=class extends ui{constructor(t,n,i,s){super(t,n,i,s)}};Wf.prototype.ValueTypeName="number";var Xf=class extends Ra{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)Xn.slerpFlat(a,0,r,c-o,r,c,l);return a}},Oc=class extends ui{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Xf(this.times,this.values,this.getValueSize(),t)}};Oc.prototype.ValueTypeName="quaternion";Oc.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends ui{constructor(t,n,i){super(t,n,i)}};Da.prototype.ValueTypeName="string";Da.prototype.ValueBufferType=Array;Da.prototype.DefaultInterpolation=pc;Da.prototype.InterpolantFactoryMethodLinear=void 0;Da.prototype.InterpolantFactoryMethodSmooth=void 0;var qf=class extends ui{constructor(t,n,i,s){super(t,n,i,s)}};qf.prototype.ValueTypeName="vector";var Yf=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],_=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pb=new Yf,Zf=class{constructor(t){this.manager=t!==void 0?t:pb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zf.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends en{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Pc=class extends gr{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},i0=new de,bM=new U,EM=new U,Bc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;bM.setFromMatrixPosition(t.matrixWorld),n.position.copy(bM),EM.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(EM),n.updateMatrixWorld(),i0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(i0,n.coordinateSystem,n.reversedDepth),n.coordinateSystem===Po||n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(i0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pf=new U,mf=new Xn,Ki=new U,Fc=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pf,mf,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,Ki.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(pf,mf,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ta=new U,TM=new Rt,AM=new Rt,cn=class extends Fc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ta.x,Ta.y).multiplyScalar(-t/Ta.z),Ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ta.x,Ta.y).multiplyScalar(-t/Ta.z)}getViewSize(t,n){return this.getViewBounds(t,TM,AM),n.subVectors(AM,TM)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(fc*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},c0=class extends Bc{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let n=this.camera,i=pr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=t.distance||n.far;(i!==n.fov||s!==n.aspect||a!==n.far)&&(n.fov=i,n.aspect=s,n.far=a,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},zc=class extends gr{constructor(t,n,i=0,s=Math.PI/3,a=0,r=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new c0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(t).uuid),n.object.shadow=this.shadow.toJSON(),n}},u0=class extends Bc{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Hc=class extends gr{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new u0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},Xo=class extends Fc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},h0=class extends Bc{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vc=class extends gr{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new h0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var Uo=-90,Io=1,Jf=class extends en{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Uo,Io,t,n);s.layers=this.layers,this.add(s);let a=new cn(Uo,Io,t,n);a.layers=this.layers,this.add(a);let r=new cn(Uo,Io,t,n);r.layers=this.layers,this.add(r);let o=new cn(Uo,Io,t,n);o.layers=this.layers,this.add(o);let l=new cn(Uo,Io,t,n);l.layers=this.layers,this.add(l);let c=new cn(Uo,Io,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,u,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Kf=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var P0="\\[\\]\\.:\\/",ZA=new RegExp("["+P0+"]","g"),B0="[^"+P0+"]",JA="[^"+P0.replace("\\.","")+"]",KA=/((?:WC+[\/:])*)/.source.replace("WC",B0),QA=/(WCOD+)?/.source.replace("WCOD",JA),jA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",B0),$A=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",B0),tw=new RegExp("^"+KA+QA+jA+$A+"$"),ew=["material","materials","bones","map"],f0=class{constructor(t,n,i){let s=i||Ne.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ne=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ZA,"")}static parseTrackName(t){let n=tw.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);ew.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=f0;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tD=new Float32Array(1);var wM=new de,Gc=class{constructor(t,n,i=0,s=1/0){this.ray=new Tc(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Nt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return wM.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wM),this}intersectObject(t,n=!0,i=[]){return d0(t,this,i,n),i.sort(CM),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)d0(t[s],this,i,n);return i.sort(CM),i}};function CM(e,t){return e.distance-t.distance}function d0(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)d0(a[r],t,n,!0)}}var p0=class e{static{e.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};function F0(e,t,n,i){let s=nw(i);switch(n){case L0:return e*t;case N0:return e*t/s.components*s.byteLength;case id:return e*t/s.components*s.byteLength;case Oa:return e*t*2/s.components*s.byteLength;case sd:return e*t*2/s.components*s.byteLength;case D0:return e*t*3/s.components*s.byteLength;case Ai:return e*t*4/s.components*s.byteLength;case ad:return e*t*4/s.components*s.byteLength;case Zc:case Jc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Kc:case Qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case od:case cd:return Math.max(e,16)*Math.max(t,8)/4;case rd:case ld:return Math.max(e,8)*Math.max(t,8)/2;case ud:case hd:case dd:case pd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fd:case jc:case md:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _d:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case yd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Sd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Md:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ed:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Td:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ad:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Rd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ld:case Dd:case Nd:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ud:case Id:return Math.ceil(e/4)*Math.ceil(t/4)*8;case $c:case Od:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function nw(e){switch(e){case qn:case A0:return{byteLength:1,components:1};case Yo:case w0:case es:return{byteLength:2,components:1};case ed:case nd:return{byteLength:2,components:4};case Fi:case td:case zi:return{byteLength:4,components:1};case C0:case R0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Bb(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function sw(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((d,_)=>d.start-_.start);let u=0;for(let d=1;d<p.length;d++){let _=p[u],M=p[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,_=p.length;d<_;d++){let M=p[d];e.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var aw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rw=`#ifdef USE_ALPHAHASH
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
#endif`,ow=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hw=`#ifdef USE_AOMAP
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
#endif`,fw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dw=`#ifdef USE_BATCHING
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
#endif`,pw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_w=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vw=`#ifdef USE_IRIDESCENCE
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
#endif`,yw=`#ifdef USE_BUMPMAP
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
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Aw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cw=`#define PI 3.141592653589793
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
} // validated`,Rw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lw=`vec3 transformedNormal = objectNormal;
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
#endif`,Dw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ow="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bw=`#ifdef USE_ENVMAP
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
#endif`,Fw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,zw=`#ifdef USE_ENVMAP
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
#endif`,Hw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vw=`#ifdef USE_ENVMAP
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
#endif`,Gw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ww=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qw=`#ifdef USE_GRADIENTMAP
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
}`,Yw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qw=`#ifdef USE_ENVMAP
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
#endif`,jw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$w=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nC=`PhysicalMaterial material;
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
#endif`,iC=`uniform sampler2D dfgLUT;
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
}`,sC=`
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
#endif`,aC=`#if defined( RE_IndirectDiffuse )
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
#endif`,rC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oC=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,lC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mC=`#if defined( USE_POINTS_UV )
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
#endif`,gC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_C=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,SC=`#ifdef USE_MORPHTARGETS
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
#endif`,MC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,TC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,CC=`#ifdef USE_NORMALMAP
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
#endif`,RC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,DC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,NC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IC=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,OC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,VC=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,GC=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WC=`float getShadowMask() {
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
}`,XC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qC=`#ifdef USE_SKINNING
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
#endif`,YC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZC=`#ifdef USE_SKINNING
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
#endif`,JC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,QC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jC=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$C=`#ifdef USE_TRANSMISSION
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
#endif`,tR=`#ifdef USE_TRANSMISSION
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
#endif`,eR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rR=`uniform sampler2D t2D;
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
}`,oR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lR=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hR=`#include <common>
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
}`,fR=`#if DEPTH_PACKING == 3200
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
}`,dR=`#define DISTANCE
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
}`,pR=`#define DISTANCE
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
}`,mR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_R=`uniform float scale;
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
}`,vR=`uniform vec3 diffuse;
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
}`,yR=`#include <common>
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
}`,xR=`uniform vec3 diffuse;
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
}`,SR=`#define LAMBERT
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
}`,MR=`#define LAMBERT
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
}`,bR=`#define MATCAP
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
}`,ER=`#define MATCAP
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
}`,TR=`#define NORMAL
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
}`,AR=`#define NORMAL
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
}`,wR=`#define PHONG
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
}`,CR=`#define PHONG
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
}`,RR=`#define STANDARD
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
}`,LR=`#define STANDARD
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
}`,DR=`#define TOON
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
}`,NR=`#define TOON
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
}`,UR=`uniform float size;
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
}`,IR=`uniform vec3 diffuse;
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
}`,OR=`#include <common>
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
}`,PR=`uniform vec3 color;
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
}`,BR=`uniform float rotation;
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
}`,FR=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:aw,alphahash_pars_fragment:rw,alphamap_fragment:ow,alphamap_pars_fragment:lw,alphatest_fragment:cw,alphatest_pars_fragment:uw,aomap_fragment:hw,aomap_pars_fragment:fw,batching_pars_vertex:dw,batching_vertex:pw,begin_vertex:mw,beginnormal_vertex:gw,bsdfs:_w,iridescence_fragment:vw,bumpmap_pars_fragment:yw,clipping_planes_fragment:xw,clipping_planes_pars_fragment:Sw,clipping_planes_pars_vertex:Mw,clipping_planes_vertex:bw,color_fragment:Ew,color_pars_fragment:Tw,color_pars_vertex:Aw,color_vertex:ww,common:Cw,cube_uv_reflection_fragment:Rw,defaultnormal_vertex:Lw,displacementmap_pars_vertex:Dw,displacementmap_vertex:Nw,emissivemap_fragment:Uw,emissivemap_pars_fragment:Iw,colorspace_fragment:Ow,colorspace_pars_fragment:Pw,envmap_fragment:Bw,envmap_common_pars_fragment:Fw,envmap_pars_fragment:zw,envmap_pars_vertex:Hw,envmap_physical_pars_fragment:Qw,envmap_vertex:Vw,fog_vertex:Gw,fog_pars_vertex:kw,fog_fragment:Ww,fog_pars_fragment:Xw,gradientmap_pars_fragment:qw,lightmap_pars_fragment:Yw,lights_lambert_fragment:Zw,lights_lambert_pars_fragment:Jw,lights_pars_begin:Kw,lights_toon_fragment:jw,lights_toon_pars_fragment:$w,lights_phong_fragment:tC,lights_phong_pars_fragment:eC,lights_physical_fragment:nC,lights_physical_pars_fragment:iC,lights_fragment_begin:sC,lights_fragment_maps:aC,lights_fragment_end:rC,lightprobes_pars_fragment:oC,logdepthbuf_fragment:lC,logdepthbuf_pars_fragment:cC,logdepthbuf_pars_vertex:uC,logdepthbuf_vertex:hC,map_fragment:fC,map_pars_fragment:dC,map_particle_fragment:pC,map_particle_pars_fragment:mC,metalnessmap_fragment:gC,metalnessmap_pars_fragment:_C,morphinstance_vertex:vC,morphcolor_vertex:yC,morphnormal_vertex:xC,morphtarget_pars_vertex:SC,morphtarget_vertex:MC,normal_fragment_begin:bC,normal_fragment_maps:EC,normal_pars_fragment:TC,normal_pars_vertex:AC,normal_vertex:wC,normalmap_pars_fragment:CC,clearcoat_normal_fragment_begin:RC,clearcoat_normal_fragment_maps:LC,clearcoat_pars_fragment:DC,iridescence_pars_fragment:NC,opaque_fragment:UC,packing:IC,premultiplied_alpha_fragment:OC,project_vertex:PC,dithering_fragment:BC,dithering_pars_fragment:FC,roughnessmap_fragment:zC,roughnessmap_pars_fragment:HC,shadowmap_pars_fragment:VC,shadowmap_pars_vertex:GC,shadowmap_vertex:kC,shadowmask_pars_fragment:WC,skinbase_vertex:XC,skinning_pars_vertex:qC,skinning_vertex:YC,skinnormal_vertex:ZC,specularmap_fragment:JC,specularmap_pars_fragment:KC,tonemapping_fragment:QC,tonemapping_pars_fragment:jC,transmission_fragment:$C,transmission_pars_fragment:tR,uv_pars_fragment:eR,uv_pars_vertex:nR,uv_vertex:iR,worldpos_vertex:sR,background_vert:aR,background_frag:rR,backgroundCube_vert:oR,backgroundCube_frag:lR,cube_vert:cR,cube_frag:uR,depth_vert:hR,depth_frag:fR,distance_vert:dR,distance_frag:pR,equirect_vert:mR,equirect_frag:gR,linedashed_vert:_R,linedashed_frag:vR,meshbasic_vert:yR,meshbasic_frag:xR,meshlambert_vert:SR,meshlambert_frag:MR,meshmatcap_vert:bR,meshmatcap_frag:ER,meshnormal_vert:TR,meshnormal_frag:AR,meshphong_vert:wR,meshphong_frag:CR,meshphysical_vert:RR,meshphysical_frag:LR,meshtoon_vert:DR,meshtoon_frag:NR,points_vert:UR,points_frag:IR,shadow_vert:OR,shadow_frag:PR,sprite_vert:BR,sprite_frag:FR},mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},is={basic:{uniforms:wn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:wn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:wn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:wn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:wn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:wn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:wn([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:wn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:wn([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:wn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:wn([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:wn([mt.common,mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:wn([mt.lights,mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};is.physical={uniforms:wn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var zd={r:0,b:0,g:0},zR=new de,Fb=new Bt;Fb.set(-1,0,0,0,1,0,0,0,1);function HR(e,t,n,i,s,a){let r=new Vt(0),o=s===!0?0:1,l,c,f=null,p=0,u=null;function d(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){let v=m.backgroundBlurriness>0;S=t.get(S,v)}return S}function _(m){let S=!1,v=d(m);v===null?g(r,o):v&&v.isColor&&(g(v,1),S=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,S){let v=d(S);v&&(v.isCubeTexture||v.mapping===qc)?(c===void 0&&(c=new Ve(new Wo(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:vr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zR.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fb),c.material.toneMapped=jt.getTransfer(v.colorSpace)!==le,(f!==v||p!==v.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ve(new Ca(2,2),new li({name:"BackgroundMaterial",uniforms:vr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=jt.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=v,p=v.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,S){m.getRGB(zd,O0(e)),n.buffers.color.setClear(zd.r,zd.g,zd.b,S,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,S=1){r.set(m),o=S,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:_,addToRenderList:M,dispose:h}}function VR(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(L,O,X,Z,z){let k=!1,q=p(L,Z,X,O);a!==q&&(a=q,c(a.object)),k=d(L,Z,X,z),k&&_(L,Z,X,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,v(L,O,X,Z),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function f(L){return e.deleteVertexArray(L)}function p(L,O,X,Z){let z=Z.wireframe===!0,k=i[O.id];k===void 0&&(k={},i[O.id]=k);let q=L.isInstancedMesh===!0?L.id:0,j=k[q];j===void 0&&(j={},k[q]=j);let et=j[X.id];et===void 0&&(et={},j[X.id]=et);let at=et[z];return at===void 0&&(at=u(l()),et[z]=at),at}function u(L){let O=[],X=[],Z=[];for(let z=0;z<n;z++)O[z]=0,X[z]=0,Z[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:Z,object:L,attributes:{},index:null}}function d(L,O,X,Z){let z=a.attributes,k=O.attributes,q=0,j=X.getAttributes();for(let et in j)if(j[et].location>=0){let ct=z[et],gt=k[et];if(gt===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(gt=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(gt=L.instanceColor)),ct===void 0||ct.attribute!==gt||gt&&ct.data!==gt.data)return!0;q++}return a.attributesNum!==q||a.index!==Z}function _(L,O,X,Z){let z={},k=O.attributes,q=0,j=X.getAttributes();for(let et in j)if(j[et].location>=0){let ct=k[et];ct===void 0&&(et==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),et==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let gt={};gt.attribute=ct,ct&&ct.data&&(gt.data=ct.data),z[et]=gt,q++}a.attributes=z,a.attributesNum=q,a.index=Z}function M(){let L=a.newAttributes;for(let O=0,X=L.length;O<X;O++)L[O]=0}function g(L){h(L,0)}function h(L,O){let X=a.newAttributes,Z=a.enabledAttributes,z=a.attributeDivisors;X[L]=1,Z[L]===0&&(e.enableVertexAttribArray(L),Z[L]=1),z[L]!==O&&(e.vertexAttribDivisor(L,O),z[L]=O)}function m(){let L=a.newAttributes,O=a.enabledAttributes;for(let X=0,Z=O.length;X<Z;X++)O[X]!==L[X]&&(e.disableVertexAttribArray(X),O[X]=0)}function S(L,O,X,Z,z,k,q){q===!0?e.vertexAttribIPointer(L,O,X,z,k):e.vertexAttribPointer(L,O,X,Z,z,k)}function v(L,O,X,Z){M();let z=Z.attributes,k=X.getAttributes(),q=O.defaultAttributeValues;for(let j in k){let et=k[j];if(et.location>=0){let at=z[j];if(at===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(at=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(at=L.instanceColor)),at!==void 0){let ct=at.normalized,gt=at.itemSize,ee=t.get(at);if(ee===void 0)continue;let Ue=ee.buffer,It=ee.type,G=ee.bytesPerElement,it=It===e.INT||It===e.UNSIGNED_INT||at.gpuType===td;if(at.isInterleavedBufferAttribute){let tt=at.data,Lt=tt.stride,Pt=at.offset;if(tt.isInstancedInterleavedBuffer){for(let vt=0;vt<et.locationSize;vt++)h(et.location+vt,tt.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<et.locationSize;vt++)g(et.location+vt);e.bindBuffer(e.ARRAY_BUFFER,Ue);for(let vt=0;vt<et.locationSize;vt++)S(et.location+vt,gt/et.locationSize,It,ct,Lt*G,(Pt+gt/et.locationSize*vt)*G,it)}else{if(at.isInstancedBufferAttribute){for(let tt=0;tt<et.locationSize;tt++)h(et.location+tt,at.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let tt=0;tt<et.locationSize;tt++)g(et.location+tt);e.bindBuffer(e.ARRAY_BUFFER,Ue);for(let tt=0;tt<et.locationSize;tt++)S(et.location+tt,gt/et.locationSize,It,ct,gt*G,gt/et.locationSize*tt*G,it)}}else if(q!==void 0){let ct=q[j];if(ct!==void 0)switch(ct.length){case 2:e.vertexAttrib2fv(et.location,ct);break;case 3:e.vertexAttrib3fv(et.location,ct);break;case 4:e.vertexAttrib4fv(et.location,ct);break;default:e.vertexAttrib1fv(et.location,ct)}}}}m()}function E(){A();for(let L in i){let O=i[L];for(let X in O){let Z=O[X];for(let z in Z){let k=Z[z];for(let q in k)f(k[q].object),delete k[q];delete Z[z]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let X in O){let Z=O[X];for(let z in Z){let k=Z[z];for(let q in k)f(k[q].object),delete k[q];delete Z[z]}}delete i[L.id]}function w(L){for(let O in i){let X=i[O];for(let Z in X){let z=X[Z];if(z[L.id]===void 0)continue;let k=z[L.id];for(let q in k)f(k[q].object),delete k[q];delete z[L.id]}}}function y(L){for(let O in i){let X=i[O],Z=L.isInstancedMesh===!0?L.id:0,z=X[Z];if(z!==void 0){for(let k in z){let q=z[k];for(let j in q)f(q[j].object),delete q[j];delete z[k]}delete X[Z],Object.keys(X).length===0&&delete i[O]}}}function A(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function GR(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function kR(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Ai&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let y=w===es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==qn&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zi&&!y)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Ut("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control");n.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:T}}function WR(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Ti,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=f(p,u,0)},this.setState=function(p,u,d){let _=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,h=e.get(p);if(!s||_===null||_.length===0||a&&!g)a?f(null):c();else{let m=a?0:i,S=m*4,v=h.clippingState||null;l.value=v,v=f(_,u,S,d);for(let E=0;E!==S;++E)v[E]=n[E];h.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,u,d,_){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let h=d+M*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let S=0,v=d;S!==M;++S,v+=4)r.copy(p[S]).applyMatrix4(m,o),r.normal.toArray(g,v),g[v+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Pa=4,mb=[.125,.215,.35,.446,.526,.582],yr=20,XR=256,tu=new Xo,gb=new Vt,z0=null,H0=0,V0=0,G0=!1,qR=new U,Vd=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=qR}=a;z0=this._renderer.getRenderTarget(),H0=this._renderer.getActiveCubeFace(),V0=this._renderer.getActiveMipmapLevel(),G0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yb(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vb(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(z0,H0,V0),this._renderer.xr.enabled=G0,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Na||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),z0=this._renderer.getRenderTarget(),H0=this._renderer.getActiveCubeFace(),V0=this._renderer.getActiveMipmapLevel(),G0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:je,minFilter:je,generateMipmaps:!1,type:es,format:Ai,colorSpace:mc,depthBuffer:!1},s=_b(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_b(t,n,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=YR(a)),this._blurMaterial=JR(a,t,n),this._ggxMaterial=ZR(a,t,n)}return s}_compileMaterial(t){let n=new Ve(new An,t);this._renderer.compile(n,tu)}_sceneToCubeUV(t,n,i,s,a){let l=new cn(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,u=p.autoClear,d=p.toneMapping;p.getClearColor(gb),p.toneMapping=Bi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ve(new Wo,new Ac({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,g=M.material,h=!1,m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,h=!0):(g.color.copy(gb),h=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[S],a.y,a.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[S],a.z)):(l.up.set(0,c[S],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[S]));let E=this._cubeSize;Jo(s,v*E,S>2?E:0,E,E),p.setRenderTarget(s),h&&p.render(M,l),p.render(t,l)}p.toneMapping=d,p.autoClear=u,t.background=m}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Na||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yb()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vb());let a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;let o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Jo(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,tu)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(t,a-1,a);n.autoClear=i}_applyGGXFilter(t,n,i){let s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;let l=r.uniforms,c=i/(this._lodMeshes.length-1),f=n/(this._lodMeshes.length-1),p=Math.sqrt(c*c-f*f),u=0+c*1.25,d=p*u,{_lodMax:_}=this,M=this._sizeLods[i],g=3*M*(i>_-Pa?i-_+Pa:0),h=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=_-n,Jo(a,g,h,3*M,2*M),s.setRenderTarget(a),s.render(o,tu),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=_-i,Jo(t,g,h,3*M,2*M),s.setRenderTarget(t),s.render(o,tu)}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Nt("blur direction must be either latitudinal or longitudinal!");let f=3,p=this._lodMeshes[s];p.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*yr-1),M=a/_,g=isFinite(a)?1+Math.floor(f*M):yr;g>yr&&Ut(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yr}`);let h=[],m=0;for(let w=0;w<yr;++w){let y=w/M,A=Math.exp(-y*y/2);h.push(A),w===0?m+=A:w<g&&(m+=2*A)}for(let w=0;w<h.length;w++)h[w]=h[w]/m;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=h,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:S}=this;u.dTheta.value=_,u.mipInt.value=S-i;let v=this._sizeLods[s],E=3*v*(s>S-Pa?s-S+Pa:0),T=4*(this._cubeSize-v);Jo(n,E,T,3*v,2*v),l.setRenderTarget(n),l.render(p,tu)}};function YR(e){let t=[],n=[],i=[],s=e,a=e-Pa+1+mb.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let l=1/o;r>e-Pa?l=mb[r-e+Pa-1]:r===0&&(l=0),n.push(l);let c=1/(o-2),f=-c,p=1+c,u=[f,f,p,f,p,p,f,f,p,p,f,p],d=6,_=6,M=3,g=2,h=1,m=new Float32Array(M*_*d),S=new Float32Array(g*_*d),v=new Float32Array(h*_*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,y=T>2?0:-1,A=[w,y,0,w+2/3,y,0,w+2/3,y+1,0,w,y,0,w+2/3,y+1,0,w,y+1,0];m.set(A,M*_*T),S.set(u,g*_*T);let R=[T,T,T,T,T,T];v.set(R,h*_*T)}let E=new An;E.setAttribute("position",new Wn(m,M)),E.setAttribute("uv",new Wn(S,g)),E.setAttribute("faceIndex",new Wn(v,h)),i.push(new Ve(E,null)),s>Pa&&s--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function _b(e,t,n){let i=new oi(e,t,n);return i.texture.mapping=qc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function ZR(e,t,n){return new li({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:XR,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function JR(e,t,n){let i=new Float32Array(yr),s=new U(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function vb(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wd(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function yb(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Wd(){return`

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
	`}var Gd=class extends oi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new wc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wo(5,5,5),a=new li({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:ts});a.uniforms.tEquirect.value=n;let r=new Ve(s,a),o=n.minFilter;return n.minFilter===Ua&&(n.minFilter=je),new Jf(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}};function KR(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){let d=u.mapping;if(d===Qf||d===jf)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let M=new Gd(_.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){let d=u.mapping,_=d===Qf||d===jf,M=d===Na||d===_r;if(_||M){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Vd(e)),g=_?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let m=u.image;return _&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new Vd(e)),g=_?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===Qf?u.mapping=Na:d===jf&&(u.mapping=_r),u}function l(u){let d=0,_=6;for(let M=0;M<_;M++)u[M]!==void 0&&d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function QR(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&hr("WebGLRenderer: "+i+" extension not supported."),s}}}function jR(e,t,n,i){let s={},a=new WeakMap;function r(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",r),delete s[u.id];let d=a.get(u);d&&(t.remove(d),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(p,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,n.memory.geometries++),u}function l(p){let u=p.attributes;for(let d in u)t.update(u[d],e.ARRAY_BUFFER)}function c(p){let u=[],d=p.index,_=p.attributes.position,M=0;if(_===void 0)return;if(d!==null){let m=d.array;M=d.version;for(let S=0,v=m.length;S<v;S+=3){let E=m[S+0],T=m[S+1],w=m[S+2];u.push(E,T,T,w,w,E)}}else{let m=_.array;M=_.version;for(let S=0,v=m.length/3-1;S<v;S+=3){let E=S+0,T=S+1,w=S+2;u.push(E,T,T,w,w,E)}}let g=new(_.count>=65535?Mc:Sc)(u,1);g.version=M;let h=a.get(p);h&&t.remove(h),a.set(p,g)}function f(p){let u=a.get(p);if(u){let d=p.index;d!==null&&u.version<d.version&&c(p)}else c(p);return a.get(p)}return{get:o,update:l,getWireframeAttribute:f}}function $R(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,a,p*r,d),n.update(u,i,d))}function f(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,d);let M=0;for(let g=0;g<d;g++)M+=u[g];n.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function t2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Nt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function e2(e,t,n){let i=new WeakMap,s=new Pe;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let A=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],S=0;d===!0&&(S=1),_===!0&&(S=2),M===!0&&(S=3);let v=o.attributes.position.count*S,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*E*4*p),w=new yc(T,v,E,p);w.type=zi,w.needsUpdate=!0;let y=S*4;for(let R=0;R<p;R++){let L=g[R],O=h[R],X=m[R],Z=v*E*4*R;for(let z=0;z<L.count;z++){let k=z*y;d===!0&&(s.fromBufferAttribute(L,z),T[Z+k+0]=s.x,T[Z+k+1]=s.y,T[Z+k+2]=s.z,T[Z+k+3]=0),_===!0&&(s.fromBufferAttribute(O,z),T[Z+k+4]=s.x,T[Z+k+5]=s.y,T[Z+k+6]=s.z,T[Z+k+7]=0),M===!0&&(s.fromBufferAttribute(X,z),T[Z+k+8]=s.x,T[Z+k+9]=s.y,T[Z+k+10]=s.z,T[Z+k+11]=X.itemSize===4?s.w:1)}}u={count:p,texture:w,size:new Rt(v,E)},i.set(o,u),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function n2(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return u}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}var i2={[y0]:"LINEAR_TONE_MAPPING",[x0]:"REINHARD_TONE_MAPPING",[S0]:"CINEON_TONE_MAPPING",[M0]:"ACES_FILMIC_TONE_MAPPING",[E0]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[b0]:"CUSTOM_TONE_MAPPING"};function s2(e,t,n,i,s,a){let r=new oi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,depthTexture:s?new Ps(t,n):void 0}),o=new oi(t,n,{type:es,depthBuffer:!1,stencilBuffer:!1}),l=new An;l.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Se([0,2,0,0,2,0],2));let c=new Pf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ve(l,c),p=new Xo(-1,1,1,-1,0,1),u=null,d=null,_=!1,M,g=null,h=[],m=!1;this.setSize=function(S,v){r.setSize(S,v),o.setSize(S,v);for(let E=0;E<h.length;E++){let T=h[E];T.setSize&&T.setSize(S,v)}},this.setEffects=function(S){h=S,m=h.length>0&&h[0].isRenderPass===!0;let v=r.width,E=r.height;for(let T=0;T<h.length;T++){let w=h[T];w.setSize&&w.setSize(v,E)}},this.begin=function(S,v){if(_||S.toneMapping===Bi&&h.length===0)return!1;if(g=v,v!==null){let E=v.width,T=v.height;(r.width!==E||r.height!==T)&&this.setSize(E,T)}return m===!1&&S.setRenderTarget(r),M=S.toneMapping,S.toneMapping=Bi,!0},this.hasRenderPass=function(){return m},this.end=function(S,v){S.toneMapping=M,_=!0;let E=r,T=o;for(let w=0;w<h.length;w++){let y=h[w];if(y.enabled!==!1&&(y.render(S,T,E,v),y.needsSwap!==!1)){let A=E;E=T,T=A}}if(u!==S.outputColorSpace||d!==S.toneMapping){u=S.outputColorSpace,d=S.toneMapping,c.defines={},jt.getTransfer(u)===le&&(c.defines.SRGB_TRANSFER="");let w=i2[d];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(g),S.render(f,p),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),o.dispose(),l.dispose(),c.dispose()}}var zb=new Tn,X0=new Ps(1,1),Hb=new yc,Vb=new Nf,Gb=new wc,xb=[],Sb=[],Mb=new Float32Array(16),bb=new Float32Array(9),Eb=new Float32Array(4);function Qo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=xb[s];if(a===void 0&&(a=new Float32Array(s),xb[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function sn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Xd(e,t){let n=Sb[t];n===void 0&&(n=new Int32Array(t),Sb[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function a2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function r2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2fv(this.addr,t),sn(n,t)}}function o2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nn(n,t))return;e.uniform3fv(this.addr,t),sn(n,t)}}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4fv(this.addr,t),sn(n,t)}}function c2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;Eb.set(i),e.uniformMatrix2fv(this.addr,!1,Eb),sn(n,i)}}function u2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;bb.set(i),e.uniformMatrix3fv(this.addr,!1,bb),sn(n,i)}}function h2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sn(n,t)}else{if(nn(n,i))return;Mb.set(i),e.uniformMatrix4fv(this.addr,!1,Mb),sn(n,i)}}function f2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2iv(this.addr,t),sn(n,t)}}function p2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3iv(this.addr,t),sn(n,t)}}function m2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4iv(this.addr,t),sn(n,t)}}function g2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),sn(n,t)}}function v2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),sn(n,t)}}function y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),sn(n,t)}}function x2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(X0.compareFunction=n.isReversedDepthBuffer()?Fd:Bd,a=X0):a=zb,n.setTexture2D(t||a,s)}function S2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Vb,s)}function M2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Gb,s)}function b2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Hb,s)}function E2(e){switch(e){case 5126:return a2;case 35664:return r2;case 35665:return o2;case 35666:return l2;case 35674:return c2;case 35675:return u2;case 35676:return h2;case 5124:case 35670:return f2;case 35667:case 35671:return d2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return _2;case 36295:return v2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return b2}}function T2(e,t){e.uniform1fv(this.addr,t)}function A2(e,t){let n=Qo(t,this.size,2);e.uniform2fv(this.addr,n)}function w2(e,t){let n=Qo(t,this.size,3);e.uniform3fv(this.addr,n)}function C2(e,t){let n=Qo(t,this.size,4);e.uniform4fv(this.addr,n)}function R2(e,t){let n=Qo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function L2(e,t){let n=Qo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function D2(e,t){let n=Qo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function N2(e,t){e.uniform1iv(this.addr,t)}function U2(e,t){e.uniform2iv(this.addr,t)}function I2(e,t){e.uniform3iv(this.addr,t)}function O2(e,t){e.uniform4iv(this.addr,t)}function P2(e,t){e.uniform1uiv(this.addr,t)}function B2(e,t){e.uniform2uiv(this.addr,t)}function F2(e,t){e.uniform3uiv(this.addr,t)}function z2(e,t){e.uniform4uiv(this.addr,t)}function H2(e,t,n){let i=this.cache,s=t.length,a=Xd(n,s);nn(i,a)||(e.uniform1iv(this.addr,a),sn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=X0:r=zb;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function V2(e,t,n){let i=this.cache,s=t.length,a=Xd(n,s);nn(i,a)||(e.uniform1iv(this.addr,a),sn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||Vb,a[r])}function G2(e,t,n){let i=this.cache,s=t.length,a=Xd(n,s);nn(i,a)||(e.uniform1iv(this.addr,a),sn(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||Gb,a[r])}function k2(e,t,n){let i=this.cache,s=t.length,a=Xd(n,s);nn(i,a)||(e.uniform1iv(this.addr,a),sn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||Hb,a[r])}function W2(e){switch(e){case 5126:return T2;case 35664:return A2;case 35665:return w2;case 35666:return C2;case 35674:return R2;case 35675:return L2;case 35676:return D2;case 5124:case 35670:return N2;case 35667:case 35671:return U2;case 35668:case 35672:return I2;case 35669:case 35673:return O2;case 5125:return P2;case 36294:return B2;case 36295:return F2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return k2}}var q0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=E2(n.type)}},Y0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=W2(n.type)}},Z0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},k0=/(\w+)(\])?(\[|\.)?/g;function Tb(e,t){e.seq.push(t),e.map[t.id]=t}function X2(e,t,n){let i=e.name,s=i.length;for(k0.lastIndex=0;;){let a=k0.exec(i),r=k0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Tb(n,c===void 0?new q0(o,e,t):new Y0(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new Z0(o),Tb(n,p)),n=p}}}var Ko=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);X2(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function Ab(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var q2=37297,Y2=0;function Z2(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var wb=new Bt;function J2(e){jt._getMatrix(wb,jt.workingColorSpace,e);let t=`mat3( ${wb.elements.map(n=>n.toFixed(4))} )`;switch(jt.getTransfer(e)){case gc:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Cb(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+Z2(e.getShaderSource(t),o)}else return a}function K2(e,t){let n=J2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var Q2={[y0]:"Linear",[x0]:"Reinhard",[S0]:"Cineon",[M0]:"ACESFilmic",[E0]:"AgX",[Xc]:"Neutral",[b0]:"Custom"};function j2(e,t){let n=Q2[t];return n===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Hd=new U;function $2(){jt.getLuminanceCoefficients(Hd);let e=Hd.x.toFixed(4),t=Hd.y.toFixed(4),n=Hd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nu).join(`
`)}function e3(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function n3(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function nu(e){return e!==""}function Rb(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lb(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function J0(e){return e.replace(i3,a3)}var s3=new Map;function a3(e,t){let n=Xt[t];if(n===void 0){let i=s3.get(t);if(i!==void 0)n=Xt[i],Ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return J0(n)}var r3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Db(e){return e.replace(r3,o3)}function o3(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Nb(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var l3={[kc]:"SHADOWMAP_TYPE_PCF",[qo]:"SHADOWMAP_TYPE_VSM"};function c3(e){return l3[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u3={[Na]:"ENVMAP_TYPE_CUBE",[_r]:"ENVMAP_TYPE_CUBE",[qc]:"ENVMAP_TYPE_CUBE_UV"};function h3(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":u3[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var f3={[_r]:"ENVMAP_MODE_REFRACTION"};function d3(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":f3[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p3={[v0]:"ENVMAP_BLENDING_MULTIPLY",[KM]:"ENVMAP_BLENDING_MIX",[QM]:"ENVMAP_BLENDING_ADD"};function m3(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":p3[e.combine]||"ENVMAP_BLENDING_NONE"}function g3(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function _3(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=c3(n),c=h3(n),f=d3(n),p=m3(n),u=g3(n),d=t3(n),_=e3(a),M=s.createProgram(),g,h,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(nu).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(nu).join(`
`),h.length>0&&(h+=`
`)):(g=[Nb(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nu).join(`
`),h=[Nb(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Bi?"#define TONE_MAPPING":"",n.toneMapping!==Bi?Xt.tonemapping_pars_fragment:"",n.toneMapping!==Bi?j2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,K2("linearToOutputTexel",n.outputColorSpace),$2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(nu).join(`
`)),r=J0(r),r=Rb(r,n),r=Lb(r,n),o=J0(o),o=Rb(o,n),o=Lb(o,n),r=Db(r),o=Db(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",n.glslVersion===U0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===U0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let S=m+g+r,v=m+h+o,E=Ab(s,s.VERTEX_SHADER,S),T=Ab(s,s.FRAGMENT_SHADER,v);s.attachShader(M,E),s.attachShader(M,T),n.index0AttributeName!==void 0?s.bindAttribLocation(M,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function w(L){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(M)||"",X=s.getShaderInfoLog(E)||"",Z=s.getShaderInfoLog(T)||"",z=O.trim(),k=X.trim(),q=Z.trim(),j=!0,et=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(j=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,M,E,T);else{let at=Cb(s,E,"vertex"),ct=Cb(s,T,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+at+`
`+ct)}else z!==""?Ut("WebGLProgram: Program Info Log:",z):(k===""||q==="")&&(et=!1);et&&(L.diagnostics={runnable:j,programLog:z,vertexShader:{log:k,prefix:g},fragmentShader:{log:q,prefix:h}})}s.deleteShader(E),s.deleteShader(T),y=new Ko(s,M),A=n3(s,M)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(M,q2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Y2++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=E,this.fragmentShader=T,this}var v3=0,K0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Q0(t),n.set(t,i)),i}},Q0=class{constructor(t){this.id=v3++,this.code=t,this.usedTimes=0}};function y3(e){return e===Oa||e===jc||e===$c}function x3(e,t,n,i,s,a){let r=new zo,o=new K0,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function M(y,A,R,L,O,X){let Z=L.fog,z=O.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=t.get(y.envMap||k,q),et=j&&j.mapping===qc?j.image.height:null,at=d[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&Ut("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let ct=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,gt=ct!==void 0?ct.length:0,ee=0;z.morphAttributes.position!==void 0&&(ee=1),z.morphAttributes.normal!==void 0&&(ee=2),z.morphAttributes.color!==void 0&&(ee=3);let Ue,It,G,it;if(at){let xt=is[at];Ue=xt.vertexShader,It=xt.fragmentShader}else{Ue=y.vertexShader,It=y.fragmentShader;let xt=o.getVertexShaderStage(y),ge=o.getFragmentShaderStage(y);o.update(y,xt,ge),G=xt.id,it=ge.id}let tt=e.getRenderTarget(),Lt=e.state.buffers.depth.getReversed(),Pt=O.isInstancedMesh===!0,vt=O.isBatchedMesh===!0,se=!!y.map,Gt=!!y.matcap,Yt=!!j,$t=!!y.aoMap,qt=!!y.lightMap,Ae=!!y.bumpMap&&y.wireframe===!1,Be=!!y.normalMap,Ge=!!y.displacementMap,qe=!!y.emissiveMap,we=!!y.metalnessMap,Me=!!y.roughnessMap,I=y.anisotropy>0,xn=y.clearcoat>0,ie=y.dispersion>0,C=y.iridescence>0,x=y.sheen>0,P=y.transmission>0,H=I&&!!y.anisotropyMap,W=xn&&!!y.clearcoatMap,nt=xn&&!!y.clearcoatNormalMap,ut=xn&&!!y.clearcoatRoughnessMap,Y=C&&!!y.iridescenceMap,K=C&&!!y.iridescenceThicknessMap,rt=x&&!!y.sheenColorMap,Tt=x&&!!y.sheenRoughnessMap,ht=!!y.specularMap,ot=!!y.specularColorMap,Et=!!y.specularIntensityMap,Ct=P&&!!y.transmissionMap,Dt=P&&!!y.thicknessMap,N=!!y.gradientMap,lt=!!y.alphaMap,J=y.alphaTest>0,st=!!y.alphaHash,dt=!!y.extensions,$=Bi;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&($=e.toneMapping);let St={shaderID:at,shaderType:y.type,shaderName:y.name,vertexShader:Ue,fragmentShader:It,defines:y.defines,customVertexShaderID:G,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:vt,batchingColor:vt&&O._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&O.instanceColor!==null,instancingMorph:Pt&&O.morphTexture!==null,outputColorSpace:tt===null?e.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:se,matcap:Gt,envMap:Yt,envMapMode:Yt&&j.mapping,envMapCubeUVHeight:et,aoMap:$t,lightMap:qt,bumpMap:Ae,normalMap:Be,displacementMap:Ge,emissiveMap:qe,normalMapObjectSpace:Be&&y.normalMapType===tb,normalMapTangentSpace:Be&&y.normalMapType===Pd,packedNormalMap:Be&&y.normalMapType===Pd&&y3(y.normalMap.format),metalnessMap:we,roughnessMap:Me,anisotropy:I,anisotropyMap:H,clearcoat:xn,clearcoatMap:W,clearcoatNormalMap:nt,clearcoatRoughnessMap:ut,dispersion:ie,iridescence:C,iridescenceMap:Y,iridescenceThicknessMap:K,sheen:x,sheenColorMap:rt,sheenRoughnessMap:Tt,specularMap:ht,specularColorMap:ot,specularIntensityMap:Et,transmission:P,transmissionMap:Ct,thicknessMap:Dt,gradientMap:N,opaque:y.transparent===!1&&y.blending===fr&&y.alphaToCoverage===!1,alphaMap:lt,alphaTest:J,alphaHash:st,combine:y.combine,mapUv:se&&_(y.map.channel),aoMapUv:$t&&_(y.aoMap.channel),lightMapUv:qt&&_(y.lightMap.channel),bumpMapUv:Ae&&_(y.bumpMap.channel),normalMapUv:Be&&_(y.normalMap.channel),displacementMapUv:Ge&&_(y.displacementMap.channel),emissiveMapUv:qe&&_(y.emissiveMap.channel),metalnessMapUv:we&&_(y.metalnessMap.channel),roughnessMapUv:Me&&_(y.roughnessMap.channel),anisotropyMapUv:H&&_(y.anisotropyMap.channel),clearcoatMapUv:W&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:nt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:K&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(y.sheenRoughnessMap.channel),specularMapUv:ht&&_(y.specularMap.channel),specularColorMapUv:ot&&_(y.specularColorMap.channel),specularIntensityMapUv:Et&&_(y.specularIntensityMap.channel),transmissionMapUv:Ct&&_(y.transmissionMap.channel),thicknessMapUv:Dt&&_(y.thicknessMap.channel),alphaMapUv:lt&&_(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Be||I),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(se||lt),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&Be===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Lt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:ee,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:$,decodeVideoTexture:se&&y.map.isVideoTexture===!0&&jt.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:qe&&y.emissiveMap.isVideoTexture===!0&&jt.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hi,flipSided:y.side===Nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:dt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&y.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function g(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)A.push(R),A.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(h(A,y),m(A,y),A.push(e.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function h(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function m(y,A){r.disableAll(),A.instancing&&r.enable(0),A.instancingColor&&r.enable(1),A.instancingMorph&&r.enable(2),A.matcap&&r.enable(3),A.envMap&&r.enable(4),A.normalMapObjectSpace&&r.enable(5),A.normalMapTangentSpace&&r.enable(6),A.clearcoat&&r.enable(7),A.iridescence&&r.enable(8),A.alphaTest&&r.enable(9),A.vertexColors&&r.enable(10),A.vertexAlphas&&r.enable(11),A.vertexUv1s&&r.enable(12),A.vertexUv2s&&r.enable(13),A.vertexUv3s&&r.enable(14),A.vertexTangents&&r.enable(15),A.anisotropy&&r.enable(16),A.alphaHash&&r.enable(17),A.batching&&r.enable(18),A.dispersion&&r.enable(19),A.batchingColor&&r.enable(20),A.gradientMap&&r.enable(21),A.packedNormalMap&&r.enable(22),A.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),A.fog&&r.enable(0),A.useFog&&r.enable(1),A.flatShading&&r.enable(2),A.logarithmicDepthBuffer&&r.enable(3),A.reversedDepthBuffer&&r.enable(4),A.skinning&&r.enable(5),A.morphTargets&&r.enable(6),A.morphNormals&&r.enable(7),A.morphColors&&r.enable(8),A.premultipliedAlpha&&r.enable(9),A.shadowMapEnabled&&r.enable(10),A.doubleSided&&r.enable(11),A.flipSided&&r.enable(12),A.useDepthPacking&&r.enable(13),A.dithering&&r.enable(14),A.transmission&&r.enable(15),A.sheen&&r.enable(16),A.opaque&&r.enable(17),A.pointsUvs&&r.enable(18),A.decodeVideoTexture&&r.enable(19),A.decodeVideoTextureEmissive&&r.enable(20),A.alphaToCoverage&&r.enable(21),A.numLightProbeGrids>0&&r.enable(22),A.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function S(y){let A=d[y.type],R;if(A){let L=is[A];R=db.clone(L.uniforms)}else R=y.uniforms;return R}function v(y,A){let R=f.get(A);return R!==void 0?++R.usedTimes:(R=new _3(e,A,y,s),c.push(R),f.set(A,R)),R}function E(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function w(){o.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:S,acquireProgram:v,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:w}}function S3(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function M3(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Ub(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Ib(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,_,M,g,h){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:_,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:h},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=_,m.materialVariant=r(u),m.groupOrder=M,m.renderOrder=u.renderOrder,m.z=g,m.group=h),t++,m}function l(u,d,_,M,g,h){let m=o(u,d,_,M,g,h);_.transmission>0?i.push(m):_.transparent===!0?s.push(m):n.push(m)}function c(u,d,_,M,g,h){let m=o(u,d,_,M,g,h);_.transmission>0?i.unshift(m):_.transparent===!0?s.unshift(m):n.unshift(m)}function f(u,d,_){n.length>1&&n.sort(u||M3),i.length>1&&i.sort(d||Ub),s.length>1&&s.sort(d||Ub),_&&(n.reverse(),i.reverse(),s.reverse())}function p(){for(let u=t,d=e.length;u<d;u++){let _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function b3(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new Ib,e.set(i,[r])):s>=a.length?(r=new Ib,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function E3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new U,color:new Vt};break;case"SpotLight":n={position:new U,direction:new U,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":n={color:new Vt,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=n,n}}}function T3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var A3=0;function w3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function C3(e){let t=new E3,n=T3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,a=new de,r=new de;function o(c){let f=0,p=0,u=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,_=0,M=0,g=0,h=0,m=0,S=0,v=0,E=0,T=0,w=0;c.sort(w3);for(let A=0,R=c.length;A<R;A++){let L=c[A],O=L.color,X=L.intensity,Z=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Oa?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=O.r*X,p+=O.g*X,u+=O.b*X;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],X);w++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,j=n.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=L.shadow.matrix,m++}i.directional[d]=k,d++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(O).multiplyScalar(X),k.distance=Z,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[M]=k;let q=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,q.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[M]=q.matrix,L.castShadow){let j=n.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=z,v++}M++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(O).multiplyScalar(X),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=k,g++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let q=L.shadow,j=n.get(L);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=z,i.pointShadowMatrix[_]=L.shadow.matrix,S++}i.point[_]=k,_++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(X),k.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[h]=k,h++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let y=i.hash;(y.directionalLength!==d||y.pointLength!==_||y.spotLength!==M||y.rectAreaLength!==g||y.hemiLength!==h||y.numDirectionalShadows!==m||y.numPointShadows!==S||y.numSpotShadows!==v||y.numSpotMaps!==E||y.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=M,i.rectArea.length=g,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,y.directionalLength=d,y.pointLength=_,y.spotLength=M,y.rectAreaLength=g,y.hemiLength=h,y.numDirectionalShadows=m,y.numPointShadows=S,y.numSpotShadows=v,y.numSpotMaps=E,y.numLightProbes=w,i.version=A3++)}function l(c,f){let p=0,u=0,d=0,_=0,M=0,g=f.matrixWorldInverse;for(let h=0,m=c.length;h<m;h++){let S=c[h];if(S.isDirectionalLight){let v=i.directional[p];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(S.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let v=i.rectArea[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),r.identity(),a.copy(S.matrixWorld),a.premultiply(g),r.extractRotation(a),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),_++}else if(S.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){let v=i.hemi[M];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:i}}function Ob(e){let t=new C3(e),n=[],i=[],s=[];function a(u){p.camera=u,n.length=0,i.length=0,s.length=0}function r(u){n.push(u)}function o(u){i.push(u)}function l(u){s.push(u)}function c(){t.setup(n)}function f(u){t.setupView(n,u)}let p={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:c,setupLightsView:f,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function R3(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new Ob(e),t.set(s,[o])):a>=r.length?(o=new Ob(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var L3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D3=`uniform sampler2D shadow_pass;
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
}`,N3=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],U3=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Pb=new de,eu=new U,W0=new U;function I3(e,t,n){let i=new ko,s=new Rt,a=new Rt,r=new Pe,o=new Bf,l=new Ff,c={},f=n.maxTextureSize,p={[Pi]:Nn,[Nn]:Pi,[hi]:hi},u=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:L3,fragmentShader:D3}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new An;_.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ve(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let h=this.type;this.render=function(T,w,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===DM&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=kc);let A=e.getRenderTarget(),R=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=h!==this.type;X&&w.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(z=>z.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,z=T.length;Z<z;Z++){let k=T[Z],q=k.shadow;if(q===void 0){Ut("WebGLShadowMap:",k,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let j=q.getFrameExtents();s.multiply(j),a.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/j.x),s.x=a.x*j.x,q.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/j.y),s.y=a.y*j.y,q.mapSize.y=a.y));let et=e.state.buffers.depth.getReversed();if(q.camera._reversedDepth=et,q.map===null||X===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===qo){if(k.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new oi(s.x,s.y,{format:Oa,type:es,minFilter:je,magFilter:je,generateMipmaps:!1}),q.map.texture.name=k.name+".shadowMap",q.map.depthTexture=new Ps(s.x,s.y,zi),q.map.depthTexture.name=k.name+".shadowMapDepth",q.map.depthTexture.format=ji,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=un,q.map.depthTexture.magFilter=un}else k.isPointLight?(q.map=new Gd(s.x),q.map.depthTexture=new Of(s.x,Fi)):(q.map=new oi(s.x,s.y),q.map.depthTexture=new Ps(s.x,s.y,Fi)),q.map.depthTexture.name=k.name+".shadowMap",q.map.depthTexture.format=ji,this.type===kc?(q.map.depthTexture.compareFunction=et?Fd:Bd,q.map.depthTexture.minFilter=je,q.map.depthTexture.magFilter=je):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=un,q.map.depthTexture.magFilter=un);q.camera.updateProjectionMatrix()}let at=q.map.isWebGLCubeRenderTarget?6:1;for(let ct=0;ct<at;ct++){if(q.map.isWebGLCubeRenderTarget)e.setRenderTarget(q.map,ct),e.clear();else{ct===0&&(e.setRenderTarget(q.map),e.clear());let gt=q.getViewport(ct);r.set(a.x*gt.x,a.y*gt.y,a.x*gt.z,a.y*gt.w),O.viewport(r)}if(k.isPointLight){let gt=q.camera,ee=q.matrix,Ue=k.distance||gt.far;Ue!==gt.far&&(gt.far=Ue,gt.updateProjectionMatrix()),eu.setFromMatrixPosition(k.matrixWorld),gt.position.copy(eu),W0.copy(gt.position),W0.add(N3[ct]),gt.up.copy(U3[ct]),gt.lookAt(W0),gt.updateMatrixWorld(),ee.makeTranslation(-eu.x,-eu.y,-eu.z),Pb.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Pb,gt.coordinateSystem,gt.reversedDepth)}else q.updateMatrices(k);i=q.getFrustum(),v(w,y,q.camera,k,this.type)}q.isPointLightShadow!==!0&&this.type===qo&&m(q,y),q.needsUpdate=!1}h=this.type,g.needsUpdate=!1,e.setRenderTarget(A,R,L)};function m(T,w){let y=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new oi(s.x,s.y,{format:Oa,type:es})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(w,null,y,u,M,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(w,null,y,d,M,null)}function S(T,w,y,A){let R=null,L=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)R=L;else if(R=y.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=R.uuid,X=w.uuid,Z=c[O];Z===void 0&&(Z={},c[O]=Z);let z=Z[X];z===void 0&&(z=R.clone(),Z[X]=z,w.addEventListener("dispose",E)),R=z}if(R.visible=w.visible,R.wireframe=w.wireframe,A===qo?R.side=w.shadowSide!==null?w.shadowSide:w.side:R.side=w.shadowSide!==null?w.shadowSide:p[w.side],R.alphaMap=w.alphaMap,R.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,R.map=w.map,R.clipShadows=w.clipShadows,R.clippingPlanes=w.clippingPlanes,R.clipIntersection=w.clipIntersection,R.displacementMap=w.displacementMap,R.displacementScale=w.displacementScale,R.displacementBias=w.displacementBias,R.wireframeLinewidth=w.wireframeLinewidth,R.linewidth=w.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=e.properties.get(R);O.light=y}return R}function v(T,w,y,A,R){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===qo)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let X=t.update(T),Z=T.material;if(Array.isArray(Z)){let z=X.groups;for(let k=0,q=z.length;k<q;k++){let j=z[k],et=Z[j.materialIndex];if(et&&et.visible){let at=S(T,et,A,R);T.onBeforeShadow(e,T,w,y,X,at,j),e.renderBufferDirect(y,null,X,at,T,j),T.onAfterShadow(e,T,w,y,X,at,j)}}}else if(Z.visible){let z=S(T,Z,A,R);T.onBeforeShadow(e,T,w,y,X,z,null),e.renderBufferDirect(y,null,X,z,T,null),T.onAfterShadow(e,T,w,y,X,z,null)}}let O=T.children;for(let X=0,Z=O.length;X<Z;X++)v(O[X],w,y,A,R)}function E(T){T.target.removeEventListener("dispose",E);for(let y in c){let A=c[y],R=T.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function O3(e,t){function n(){let N=!1,lt=new Pe,J=null,st=new Pe(0,0,0,0);return{setMask:function(dt){J!==dt&&!N&&(e.colorMask(dt,dt,dt,dt),J=dt)},setLocked:function(dt){N=dt},setClear:function(dt,$,St,xt,ge){ge===!0&&(dt*=xt,$*=xt,St*=xt),lt.set(dt,$,St,xt),st.equals(lt)===!1&&(e.clearColor(dt,$,St,xt),st.copy(lt))},reset:function(){N=!1,J=null,st.set(-1,0,0,0)}}}function i(){let N=!1,lt=!1,J=null,st=null,dt=null;return{setReversed:function($){if(lt!==$){let St=t.get("EXT_clip_control");$?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),lt=$;let xt=dt;dt=null,this.setClear(xt)}},getReversed:function(){return lt},setTest:function($){$?tt(e.DEPTH_TEST):Lt(e.DEPTH_TEST)},setMask:function($){J!==$&&!N&&(e.depthMask($),J=$)},setFunc:function($){if(lt&&($=ub[$]),st!==$){switch($){case yf:e.depthFunc(e.NEVER);break;case xf:e.depthFunc(e.ALWAYS);break;case Sf:e.depthFunc(e.LESS);break;case dr:e.depthFunc(e.LEQUAL);break;case Mf:e.depthFunc(e.EQUAL);break;case bf:e.depthFunc(e.GEQUAL);break;case Ef:e.depthFunc(e.GREATER);break;case Tf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}st=$}},setLocked:function($){N=$},setClear:function($){dt!==$&&(dt=$,lt&&($=1-$),e.clearDepth($))},reset:function(){N=!1,J=null,st=null,dt=null,lt=!1}}}function s(){let N=!1,lt=null,J=null,st=null,dt=null,$=null,St=null,xt=null,ge=null;return{setTest:function(ce){N||(ce?tt(e.STENCIL_TEST):Lt(e.STENCIL_TEST))},setMask:function(ce){lt!==ce&&!N&&(e.stencilMask(ce),lt=ce)},setFunc:function(ce,In,On){(J!==ce||st!==In||dt!==On)&&(e.stencilFunc(ce,In,On),J=ce,st=In,dt=On)},setOp:function(ce,In,On){($!==ce||St!==In||xt!==On)&&(e.stencilOp(ce,In,On),$=ce,St=In,xt=On)},setLocked:function(ce){N=ce},setClear:function(ce){ge!==ce&&(e.clearStencil(ce),ge=ce)},reset:function(){N=!1,lt=null,J=null,st=null,dt=null,$=null,St=null,xt=null,ge=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},p={},u={},d=new WeakMap,_=[],M=null,g=!1,h=null,m=null,S=null,v=null,E=null,T=null,w=null,y=new Vt(0,0,0),A=0,R=!1,L=null,O=null,X=null,Z=null,z=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,et=e.getParameter(e.VERSION);et.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(et)[1]),q=j>=1):et.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),q=j>=2);let at=null,ct={},gt=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),Ue=new Pe().fromArray(gt),It=new Pe().fromArray(ee);function G(N,lt,J,st){let dt=new Uint8Array(4),$=e.createTexture();e.bindTexture(N,$),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let St=0;St<J;St++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(lt,0,e.RGBA,1,1,st,0,e.RGBA,e.UNSIGNED_BYTE,dt):e.texImage2D(lt+St,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,dt);return $}let it={};it[e.TEXTURE_2D]=G(e.TEXTURE_2D,e.TEXTURE_2D,1),it[e.TEXTURE_CUBE_MAP]=G(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[e.TEXTURE_2D_ARRAY]=G(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),it[e.TEXTURE_3D]=G(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),tt(e.DEPTH_TEST),r.setFunc(dr),Ae(!1),Be(m0),tt(e.CULL_FACE),$t(ts);function tt(N){f[N]!==!0&&(e.enable(N),f[N]=!0)}function Lt(N){f[N]!==!1&&(e.disable(N),f[N]=!1)}function Pt(N,lt){return u[N]!==lt?(e.bindFramebuffer(N,lt),u[N]=lt,N===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=lt),N===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=lt),!0):!1}function vt(N,lt){let J=_,st=!1;if(N){J=d.get(lt),J===void 0&&(J=[],d.set(lt,J));let dt=N.textures;if(J.length!==dt.length||J[0]!==e.COLOR_ATTACHMENT0){for(let $=0,St=dt.length;$<St;$++)J[$]=e.COLOR_ATTACHMENT0+$;J.length=dt.length,st=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,st=!0);st&&e.drawBuffers(J)}function se(N){return M!==N?(e.useProgram(N),M=N,!0):!1}let Gt={[Aa]:e.FUNC_ADD,[UM]:e.FUNC_SUBTRACT,[IM]:e.FUNC_REVERSE_SUBTRACT};Gt[OM]=e.MIN,Gt[PM]=e.MAX;let Yt={[BM]:e.ZERO,[FM]:e.ONE,[zM]:e.SRC_COLOR,[_f]:e.SRC_ALPHA,[XM]:e.SRC_ALPHA_SATURATE,[kM]:e.DST_COLOR,[VM]:e.DST_ALPHA,[HM]:e.ONE_MINUS_SRC_COLOR,[vf]:e.ONE_MINUS_SRC_ALPHA,[WM]:e.ONE_MINUS_DST_COLOR,[GM]:e.ONE_MINUS_DST_ALPHA,[qM]:e.CONSTANT_COLOR,[YM]:e.ONE_MINUS_CONSTANT_COLOR,[ZM]:e.CONSTANT_ALPHA,[JM]:e.ONE_MINUS_CONSTANT_ALPHA};function $t(N,lt,J,st,dt,$,St,xt,ge,ce){if(N===ts){g===!0&&(Lt(e.BLEND),g=!1);return}if(g===!1&&(tt(e.BLEND),g=!0),N!==NM){if(N!==h||ce!==R){if((m!==Aa||E!==Aa)&&(e.blendEquation(e.FUNC_ADD),m=Aa,E=Aa),ce)switch(N){case fr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wc:e.blendFunc(e.ONE,e.ONE);break;case g0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case _0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Nt("WebGLState: Invalid blending: ",N);break}else switch(N){case fr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case g0:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _0:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",N);break}S=null,v=null,T=null,w=null,y.set(0,0,0),A=0,h=N,R=ce}return}dt=dt||lt,$=$||J,St=St||st,(lt!==m||dt!==E)&&(e.blendEquationSeparate(Gt[lt],Gt[dt]),m=lt,E=dt),(J!==S||st!==v||$!==T||St!==w)&&(e.blendFuncSeparate(Yt[J],Yt[st],Yt[$],Yt[St]),S=J,v=st,T=$,w=St),(xt.equals(y)===!1||ge!==A)&&(e.blendColor(xt.r,xt.g,xt.b,ge),y.copy(xt),A=ge),h=N,R=!1}function qt(N,lt){N.side===hi?Lt(e.CULL_FACE):tt(e.CULL_FACE);let J=N.side===Nn;lt&&(J=!J),Ae(J),N.blending===fr&&N.transparent===!1?$t(ts):$t(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let st=N.stencilWrite;o.setTest(st),st&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(e.SAMPLE_ALPHA_TO_COVERAGE):Lt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(N){L!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),L=N)}function Be(N){N!==RM?(tt(e.CULL_FACE),N!==O&&(N===m0?e.cullFace(e.BACK):N===LM?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Lt(e.CULL_FACE),O=N}function Ge(N){N!==X&&(q&&e.lineWidth(N),X=N)}function qe(N,lt,J){N?(tt(e.POLYGON_OFFSET_FILL),(Z!==lt||z!==J)&&(Z=lt,z=J,r.getReversed()&&(lt=-lt),e.polygonOffset(lt,J))):Lt(e.POLYGON_OFFSET_FILL)}function we(N){N?tt(e.SCISSOR_TEST):Lt(e.SCISSOR_TEST)}function Me(N){N===void 0&&(N=e.TEXTURE0+k-1),at!==N&&(e.activeTexture(N),at=N)}function I(N,lt,J){J===void 0&&(at===null?J=e.TEXTURE0+k-1:J=at);let st=ct[J];st===void 0&&(st={type:void 0,texture:void 0},ct[J]=st),(st.type!==N||st.texture!==lt)&&(at!==J&&(e.activeTexture(J),at=J),e.bindTexture(N,lt||it[N]),st.type=N,st.texture=lt)}function xn(){let N=ct[at];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ie(){try{e.compressedTexImage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function C(){try{e.compressedTexImage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function x(){try{e.texSubImage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function P(){try{e.texSubImage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function W(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function nt(){try{e.texStorage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function ut(){try{e.texStorage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function Y(){try{e.texImage2D(...arguments)}catch(N){Nt("WebGLState:",N)}}function K(){try{e.texImage3D(...arguments)}catch(N){Nt("WebGLState:",N)}}function rt(N){return p[N]!==void 0?p[N]:e.getParameter(N)}function Tt(N,lt){p[N]!==lt&&(e.pixelStorei(N,lt),p[N]=lt)}function ht(N){Ue.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),Ue.copy(N))}function ot(N){It.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),It.copy(N))}function Et(N,lt){let J=c.get(lt);J===void 0&&(J=new WeakMap,c.set(lt,J));let st=J.get(N);st===void 0&&(st=e.getUniformBlockIndex(lt,N.name),J.set(N,st))}function Ct(N,lt){let st=c.get(lt).get(N);l.get(lt)!==st&&(e.uniformBlockBinding(lt,st,N.__bindingPointIndex),l.set(lt,st))}function Dt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},at=null,ct={},u={},d=new WeakMap,_=[],M=null,g=!1,h=null,m=null,S=null,v=null,E=null,T=null,w=null,y=new Vt(0,0,0),A=0,R=!1,L=null,O=null,X=null,Z=null,z=null,Ue.set(0,0,e.canvas.width,e.canvas.height),It.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:tt,disable:Lt,bindFramebuffer:Pt,drawBuffers:vt,useProgram:se,setBlending:$t,setMaterial:qt,setFlipSided:Ae,setCullFace:Be,setLineWidth:Ge,setPolygonOffset:qe,setScissorTest:we,activeTexture:Me,bindTexture:I,unbindTexture:xn,compressedTexImage2D:ie,compressedTexImage3D:C,texImage2D:Y,texImage3D:K,pixelStorei:Tt,getParameter:rt,updateUBOMapping:Et,uniformBlockBinding:Ct,texStorage2D:nt,texStorage3D:ut,texSubImage2D:x,texSubImage3D:P,compressedTexSubImage2D:H,compressedTexSubImage3D:W,scissor:ht,viewport:ot,reset:Dt}}function P3(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,f=new WeakMap,p=new Set,u,d=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(C,x){return _?new OffscreenCanvas(C,x):_c("canvas")}function g(C,x,P){let H=1,W=ie(C);if((W.width>P||W.height>P)&&(H=P/Math.max(W.width,W.height)),H<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let nt=Math.floor(H*W.width),ut=Math.floor(H*W.height);u===void 0&&(u=M(nt,ut));let Y=x?M(nt,ut):u;return Y.width=nt,Y.height=ut,Y.getContext("2d").drawImage(C,0,0,nt,ut),Ut("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+nt+"x"+ut+")."),Y}else return"data"in C&&Ut("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),C;return C}function h(C){return C.generateMipmaps}function m(C){e.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(C,x,P,H,W,nt=!1){if(C!==null){if(e[C]!==void 0)return e[C];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;H&&(ut=t.get("EXT_texture_norm16"),ut||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===e.RED&&(P===e.FLOAT&&(Y=e.R32F),P===e.HALF_FLOAT&&(Y=e.R16F),P===e.UNSIGNED_BYTE&&(Y=e.R8),P===e.UNSIGNED_SHORT&&ut&&(Y=ut.R16_EXT),P===e.SHORT&&ut&&(Y=ut.R16_SNORM_EXT)),x===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(Y=e.R8UI),P===e.UNSIGNED_SHORT&&(Y=e.R16UI),P===e.UNSIGNED_INT&&(Y=e.R32UI),P===e.BYTE&&(Y=e.R8I),P===e.SHORT&&(Y=e.R16I),P===e.INT&&(Y=e.R32I)),x===e.RG&&(P===e.FLOAT&&(Y=e.RG32F),P===e.HALF_FLOAT&&(Y=e.RG16F),P===e.UNSIGNED_BYTE&&(Y=e.RG8),P===e.UNSIGNED_SHORT&&ut&&(Y=ut.RG16_EXT),P===e.SHORT&&ut&&(Y=ut.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(Y=e.RG8UI),P===e.UNSIGNED_SHORT&&(Y=e.RG16UI),P===e.UNSIGNED_INT&&(Y=e.RG32UI),P===e.BYTE&&(Y=e.RG8I),P===e.SHORT&&(Y=e.RG16I),P===e.INT&&(Y=e.RG32I)),x===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),P===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),P===e.UNSIGNED_INT&&(Y=e.RGB32UI),P===e.BYTE&&(Y=e.RGB8I),P===e.SHORT&&(Y=e.RGB16I),P===e.INT&&(Y=e.RGB32I)),x===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),P===e.UNSIGNED_INT&&(Y=e.RGBA32UI),P===e.BYTE&&(Y=e.RGBA8I),P===e.SHORT&&(Y=e.RGBA16I),P===e.INT&&(Y=e.RGBA32I)),x===e.RGB&&(P===e.UNSIGNED_SHORT&&ut&&(Y=ut.RGB16_EXT),P===e.SHORT&&ut&&(Y=ut.RGB16_SNORM_EXT),P===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),x===e.RGBA){let K=nt?gc:jt.getTransfer(W);P===e.FLOAT&&(Y=e.RGBA32F),P===e.HALF_FLOAT&&(Y=e.RGBA16F),P===e.UNSIGNED_BYTE&&(Y=K===le?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT&&ut&&(Y=ut.RGBA16_EXT),P===e.SHORT&&ut&&(Y=ut.RGBA16_SNORM_EXT),P===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function E(C,x){let P;return C?x===null||x===Fi||x===Zo?P=e.DEPTH24_STENCIL8:x===zi?P=e.DEPTH32F_STENCIL8:x===Yo&&(P=e.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Fi||x===Zo?P=e.DEPTH_COMPONENT24:x===zi?P=e.DEPTH_COMPONENT32F:x===Yo&&(P=e.DEPTH_COMPONENT16),P}function T(C,x){return h(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==je?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function w(C){let x=C.target;x.removeEventListener("dispose",w),A(x),x.isVideoTexture&&f.delete(x),x.isHTMLTexture&&p.delete(x)}function y(C){let x=C.target;x.removeEventListener("dispose",y),L(x)}function A(C){let x=i.get(C);if(x.__webglInit===void 0)return;let P=C.source,H=d.get(P);if(H){let W=H[x.__cacheKey];W.usedTimes--,W.usedTimes===0&&R(C),Object.keys(H).length===0&&d.delete(P)}i.remove(C)}function R(C){let x=i.get(C);e.deleteTexture(x.__webglTexture);let P=C.source,H=d.get(P);delete H[x.__cacheKey],r.memory.textures--}function L(C){let x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let W=0;W<x.__webglFramebuffer[H].length;W++)e.deleteFramebuffer(x.__webglFramebuffer[H][W]);else e.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)e.deleteFramebuffer(x.__webglFramebuffer[H]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let P=C.textures;for(let H=0,W=P.length;H<W;H++){let nt=i.get(P[H]);nt.__webglTexture&&(e.deleteTexture(nt.__webglTexture),r.memory.textures--),i.remove(P[H])}i.remove(C)}let O=0;function X(){O=0}function Z(){return O}function z(C){O=C}function k(){let C=O;return C>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function q(C){let x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function j(C,x){let P=i.get(C);if(C.isVideoTexture&&I(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&P.__version!==C.version){let H=C.image;if(H===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(P,C,x);return}}else C.isExternalTexture&&(P.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+x)}function et(C,x){let P=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&P.__version!==C.version){Lt(P,C,x);return}else C.isExternalTexture&&(P.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+x)}function at(C,x){let P=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&P.__version!==C.version){Lt(P,C,x);return}n.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+x)}function ct(C,x){let P=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&P.__version!==C.version){Pt(P,C,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+x)}let gt={[Af]:e.REPEAT,[Qi]:e.CLAMP_TO_EDGE,[wf]:e.MIRRORED_REPEAT},ee={[un]:e.NEAREST,[jM]:e.NEAREST_MIPMAP_NEAREST,[Yc]:e.NEAREST_MIPMAP_LINEAR,[je]:e.LINEAR,[$f]:e.LINEAR_MIPMAP_NEAREST,[Ua]:e.LINEAR_MIPMAP_LINEAR},Ue={[eb]:e.NEVER,[rb]:e.ALWAYS,[nb]:e.LESS,[Bd]:e.LEQUAL,[ib]:e.EQUAL,[Fd]:e.GEQUAL,[sb]:e.GREATER,[ab]:e.NOTEQUAL};function It(C,x){if(x.type===zi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===je||x.magFilter===$f||x.magFilter===Yc||x.magFilter===Ua||x.minFilter===je||x.minFilter===$f||x.minFilter===Yc||x.minFilter===Ua)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,gt[x.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,gt[x.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,gt[x.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,ee[x.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,ee[x.minFilter]),x.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Ue[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===un||x.minFilter!==Yc&&x.minFilter!==Ua||x.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function G(C,x){let P=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",w));let H=x.source,W=d.get(H);W===void 0&&(W={},d.set(H,W));let nt=q(x);if(nt!==C.__cacheKey){W[nt]===void 0&&(W[nt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,P=!0),W[nt].usedTimes++;let ut=W[C.__cacheKey];ut!==void 0&&(W[C.__cacheKey].usedTimes--,ut.usedTimes===0&&R(x)),C.__cacheKey=nt,C.__webglTexture=W[nt].texture}return P}function it(C,x,P){return Math.floor(Math.floor(C/P)/x)}function tt(C,x,P,H){let nt=C.updateRanges;if(nt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,P,H,x.data);else{nt.sort((Tt,ht)=>Tt.start-ht.start);let ut=0;for(let Tt=1;Tt<nt.length;Tt++){let ht=nt[ut],ot=nt[Tt],Et=ht.start+ht.count,Ct=it(ot.start,x.width,4),Dt=it(ht.start,x.width,4);ot.start<=Et+1&&Ct===Dt&&it(ot.start+ot.count-1,x.width,4)===Ct?ht.count=Math.max(ht.count,ot.start+ot.count-ht.start):(++ut,nt[ut]=ot)}nt.length=ut+1;let Y=n.getParameter(e.UNPACK_ROW_LENGTH),K=n.getParameter(e.UNPACK_SKIP_PIXELS),rt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let Tt=0,ht=nt.length;Tt<ht;Tt++){let ot=nt[Tt],Et=Math.floor(ot.start/4),Ct=Math.ceil(ot.count/4),Dt=Et%x.width,N=Math.floor(Et/x.width),lt=Ct,J=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Dt),n.pixelStorei(e.UNPACK_SKIP_ROWS,N),n.texSubImage2D(e.TEXTURE_2D,0,Dt,N,lt,J,P,H,x.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Y),n.pixelStorei(e.UNPACK_SKIP_PIXELS,K),n.pixelStorei(e.UNPACK_SKIP_ROWS,rt)}}function Lt(C,x,P){let H=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=e.TEXTURE_3D);let W=G(C,x),nt=x.source;n.bindTexture(H,C.__webglTexture,e.TEXTURE0+P);let ut=i.get(nt);if(nt.version!==ut.__version||W===!0){if(n.activeTexture(e.TEXTURE0+P),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let J=jt.getPrimaries(jt.workingColorSpace),st=x.colorSpace===Bs?null:jt.getPrimaries(x.colorSpace),dt=x.colorSpace===Bs||J===st?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let K=g(x.image,!1,s.maxTextureSize);K=xn(x,K);let rt=a.convert(x.format,x.colorSpace),Tt=a.convert(x.type),ht=v(x.internalFormat,rt,Tt,x.normalized,x.colorSpace,x.isVideoTexture);It(H,x);let ot,Et=x.mipmaps,Ct=x.isVideoTexture!==!0,Dt=ut.__version===void 0||W===!0,N=nt.dataReady,lt=T(x,K);if(x.isDepthTexture)ht=E(x.format===Ia,x.type),Dt&&(Ct?n.texStorage2D(e.TEXTURE_2D,1,ht,K.width,K.height):n.texImage2D(e.TEXTURE_2D,0,ht,K.width,K.height,0,rt,Tt,null));else if(x.isDataTexture)if(Et.length>0){Ct&&Dt&&n.texStorage2D(e.TEXTURE_2D,lt,ht,Et[0].width,Et[0].height);for(let J=0,st=Et.length;J<st;J++)ot=Et[J],Ct?N&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,ot.width,ot.height,rt,Tt,ot.data):n.texImage2D(e.TEXTURE_2D,J,ht,ot.width,ot.height,0,rt,Tt,ot.data);x.generateMipmaps=!1}else Ct?(Dt&&n.texStorage2D(e.TEXTURE_2D,lt,ht,K.width,K.height),N&&tt(x,K,rt,Tt)):n.texImage2D(e.TEXTURE_2D,0,ht,K.width,K.height,0,rt,Tt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ct&&Dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,lt,ht,Et[0].width,Et[0].height,K.depth);for(let J=0,st=Et.length;J<st;J++)if(ot=Et[J],x.format!==Ai)if(rt!==null)if(Ct){if(N)if(x.layerUpdates.size>0){let dt=F0(ot.width,ot.height,x.format,x.type);for(let $ of x.layerUpdates){let St=ot.data.subarray($*dt/ot.data.BYTES_PER_ELEMENT,($+1)*dt/ot.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,$,ot.width,ot.height,1,rt,St)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,K.depth,rt,ot.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,ht,ot.width,ot.height,K.depth,0,ot.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?N&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,ot.width,ot.height,K.depth,rt,Tt,ot.data):n.texImage3D(e.TEXTURE_2D_ARRAY,J,ht,ot.width,ot.height,K.depth,0,rt,Tt,ot.data)}else{Ct&&Dt&&n.texStorage2D(e.TEXTURE_2D,lt,ht,Et[0].width,Et[0].height);for(let J=0,st=Et.length;J<st;J++)ot=Et[J],x.format!==Ai?rt!==null?Ct?N&&n.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,ot.width,ot.height,rt,ot.data):n.compressedTexImage2D(e.TEXTURE_2D,J,ht,ot.width,ot.height,0,ot.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?N&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,ot.width,ot.height,rt,Tt,ot.data):n.texImage2D(e.TEXTURE_2D,J,ht,ot.width,ot.height,0,rt,Tt,ot.data)}else if(x.isDataArrayTexture)if(Ct){if(Dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,lt,ht,K.width,K.height,K.depth),N)if(x.layerUpdates.size>0){let J=F0(K.width,K.height,x.format,x.type);for(let st of x.layerUpdates){let dt=K.data.subarray(st*J/K.data.BYTES_PER_ELEMENT,(st+1)*J/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,st,K.width,K.height,1,rt,Tt,dt)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,Tt,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ht,K.width,K.height,K.depth,0,rt,Tt,K.data);else if(x.isData3DTexture)Ct?(Dt&&n.texStorage3D(e.TEXTURE_3D,lt,ht,K.width,K.height,K.depth),N&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,Tt,K.data)):n.texImage3D(e.TEXTURE_3D,0,ht,K.width,K.height,K.depth,0,rt,Tt,K.data);else if(x.isFramebufferTexture){if(Dt)if(Ct)n.texStorage2D(e.TEXTURE_2D,lt,ht,K.width,K.height);else{let J=K.width,st=K.height;for(let dt=0;dt<lt;dt++)n.texImage2D(e.TEXTURE_2D,dt,ht,J,st,0,rt,Tt,null),J>>=1,st>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),K.parentNode!==J){J.appendChild(K),p.add(x),J.onpaint=st=>{let dt=st.changedElements;for(let $ of p)dt.includes($.image)&&($.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,K);else{let dt=e.RGBA,$=e.RGBA,St=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,dt,$,St,K)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Ct&&Dt){let J=ie(Et[0]);n.texStorage2D(e.TEXTURE_2D,lt,ht,J.width,J.height)}for(let J=0,st=Et.length;J<st;J++)ot=Et[J],Ct?N&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,rt,Tt,ot):n.texImage2D(e.TEXTURE_2D,J,ht,rt,Tt,ot);x.generateMipmaps=!1}else if(Ct){if(Dt){let J=ie(K);n.texStorage2D(e.TEXTURE_2D,lt,ht,J.width,J.height)}N&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,rt,Tt,K)}else n.texImage2D(e.TEXTURE_2D,0,ht,rt,Tt,K);h(x)&&m(H),ut.__version=nt.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function Pt(C,x,P){if(x.image.length!==6)return;let H=G(C,x),W=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+P);let nt=i.get(W);if(W.version!==nt.__version||H===!0){n.activeTexture(e.TEXTURE0+P);let ut=jt.getPrimaries(jt.workingColorSpace),Y=x.colorSpace===Bs?null:jt.getPrimaries(x.colorSpace),K=x.colorSpace===Bs||ut===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=x.isCompressedTexture||x.image[0].isCompressedTexture,Tt=x.image[0]&&x.image[0].isDataTexture,ht=[];for(let $=0;$<6;$++)!rt&&!Tt?ht[$]=g(x.image[$],!0,s.maxCubemapSize):ht[$]=Tt?x.image[$].image:x.image[$],ht[$]=xn(x,ht[$]);let ot=ht[0],Et=a.convert(x.format,x.colorSpace),Ct=a.convert(x.type),Dt=v(x.internalFormat,Et,Ct,x.normalized,x.colorSpace),N=x.isVideoTexture!==!0,lt=nt.__version===void 0||H===!0,J=W.dataReady,st=T(x,ot);It(e.TEXTURE_CUBE_MAP,x);let dt;if(rt){N&&lt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,st,Dt,ot.width,ot.height);for(let $=0;$<6;$++){dt=ht[$].mipmaps;for(let St=0;St<dt.length;St++){let xt=dt[St];x.format!==Ai?Et!==null?N?J&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,St,0,0,xt.width,xt.height,Et,xt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,St,Dt,xt.width,xt.height,0,xt.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,St,0,0,xt.width,xt.height,Et,Ct,xt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,St,Dt,xt.width,xt.height,0,Et,Ct,xt.data)}}}else{if(dt=x.mipmaps,N&&lt){dt.length>0&&st++;let $=ie(ht[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,st,Dt,$.width,$.height)}for(let $=0;$<6;$++)if(Tt){N?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ht[$].width,ht[$].height,Et,Ct,ht[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Dt,ht[$].width,ht[$].height,0,Et,Ct,ht[$].data);for(let St=0;St<dt.length;St++){let ge=dt[St].image[$].image;N?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,St+1,0,0,ge.width,ge.height,Et,Ct,ge.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,St+1,Dt,ge.width,ge.height,0,Et,Ct,ge.data)}}else{N?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Et,Ct,ht[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Dt,Et,Ct,ht[$]);for(let St=0;St<dt.length;St++){let xt=dt[St];N?J&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,St+1,0,0,Et,Ct,xt.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,St+1,Dt,Et,Ct,xt.image[$])}}}h(x)&&m(e.TEXTURE_CUBE_MAP),nt.__version=W.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function vt(C,x,P,H,W,nt){let ut=a.convert(P.format,P.colorSpace),Y=a.convert(P.type),K=v(P.internalFormat,ut,Y,P.normalized,P.colorSpace),rt=i.get(x),Tt=i.get(P);if(Tt.__renderTarget=x,!rt.__hasExternalTextures){let ht=Math.max(1,x.width>>nt),ot=Math.max(1,x.height>>nt);W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?n.texImage3D(W,nt,K,ht,ot,x.depth,0,ut,Y,null):n.texImage2D(W,nt,K,ht,ot,0,ut,Y,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),Me(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,H,W,Tt.__webglTexture,0,we(x)):(W===e.TEXTURE_2D||W>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,H,W,Tt.__webglTexture,nt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(C,x,P){if(e.bindRenderbuffer(e.RENDERBUFFER,C),x.depthBuffer){let H=x.depthTexture,W=H&&H.isDepthTexture?H.type:null,nt=E(x.stencilBuffer,W),ut=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Me(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(x),nt,x.width,x.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(x),nt,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,nt,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ut,e.RENDERBUFFER,C)}else{let H=x.textures;for(let W=0;W<H.length;W++){let nt=H[W],ut=a.convert(nt.format,nt.colorSpace),Y=a.convert(nt.type),K=v(nt.internalFormat,ut,Y,nt.normalized,nt.colorSpace);Me(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(x),K,x.width,x.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(x),K,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,K,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Gt(C,x,P){let H=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=i.get(x.depthTexture);if(W.__renderTarget=x,(!W.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),H){if(W.__webglInit===void 0&&(W.__webglInit=!0,x.depthTexture.addEventListener("dispose",w)),W.__webglTexture===void 0){W.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),It(e.TEXTURE_CUBE_MAP,x.depthTexture);let rt=a.convert(x.depthTexture.format),Tt=a.convert(x.depthTexture.type),ht;x.depthTexture.format===ji?ht=e.DEPTH_COMPONENT24:x.depthTexture.format===Ia&&(ht=e.DEPTH24_STENCIL8);for(let ot=0;ot<6;ot++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ht,x.width,x.height,0,rt,Tt,null)}}else j(x.depthTexture,0);let nt=W.__webglTexture,ut=we(x),Y=H?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,K=x.depthTexture.format===Ia?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===ji)Me(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,Y,nt,0,ut):e.framebufferTexture2D(e.FRAMEBUFFER,K,Y,nt,0);else if(x.depthTexture.format===Ia)Me(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,Y,nt,0,ut):e.framebufferTexture2D(e.FRAMEBUFFER,K,Y,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(C){let x=i.get(C),P=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){let H=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){let W=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",W)};H.addEventListener("dispose",W),x.__depthDisposeCallback=W}x.__boundDepthTexture=H}if(C.depthTexture&&!x.__autoAllocateDepthBuffer)if(P)for(let H=0;H<6;H++)Gt(x.__webglFramebuffer[H],C,H);else{let H=C.texture.mipmaps;H&&H.length>0?Gt(x.__webglFramebuffer[0],C,0):Gt(x.__webglFramebuffer,C,0)}else if(P){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=e.createRenderbuffer(),se(x.__webglDepthbuffer[H],C,!1);else{let W=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer[H];e.bindRenderbuffer(e.RENDERBUFFER,nt),e.framebufferRenderbuffer(e.FRAMEBUFFER,W,e.RENDERBUFFER,nt)}}else{let H=C.texture.mipmaps;if(H&&H.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),se(x.__webglDepthbuffer,C,!1);else{let W=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,nt),e.framebufferRenderbuffer(e.FRAMEBUFFER,W,e.RENDERBUFFER,nt)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function $t(C,x,P){let H=i.get(C);x!==void 0&&vt(H.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&Yt(C)}function qt(C){let x=C.texture,P=i.get(C),H=i.get(x);C.addEventListener("dispose",y);let W=C.textures,nt=C.isWebGLCubeRenderTarget===!0,ut=W.length>1;if(ut||(H.__webglTexture===void 0&&(H.__webglTexture=e.createTexture()),H.__version=x.version,r.memory.textures++),nt){P.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer[Y]=[];for(let K=0;K<x.mipmaps.length;K++)P.__webglFramebuffer[Y][K]=e.createFramebuffer()}else P.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)P.__webglFramebuffer[Y]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(ut)for(let Y=0,K=W.length;Y<K;Y++){let rt=i.get(W[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=e.createTexture(),r.memory.textures++)}if(C.samples>0&&Me(C)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Y=0;Y<W.length;Y++){let K=W[Y];P.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[Y]);let rt=a.convert(K.format,K.colorSpace),Tt=a.convert(K.type),ht=v(K.internalFormat,rt,Tt,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),ot=we(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ot,ht,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,P.__webglColorRenderbuffer[Y])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),se(P.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(nt){n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture),It(e.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)vt(P.__webglFramebuffer[Y][K],C,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else vt(P.__webglFramebuffer[Y],C,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);h(x)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ut){for(let Y=0,K=W.length;Y<K;Y++){let rt=W[Y],Tt=i.get(rt),ht=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ht,Tt.__webglTexture),It(ht,rt),vt(P.__webglFramebuffer,C,rt,e.COLOR_ATTACHMENT0+Y,ht,0),h(rt)&&m(ht)}n.unbindTexture()}else{let Y=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Y,H.__webglTexture),It(Y,x),x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)vt(P.__webglFramebuffer[K],C,x,e.COLOR_ATTACHMENT0,Y,K);else vt(P.__webglFramebuffer,C,x,e.COLOR_ATTACHMENT0,Y,0);h(x)&&m(Y),n.unbindTexture()}C.depthBuffer&&Yt(C)}function Ae(C){let x=C.textures;for(let P=0,H=x.length;P<H;P++){let W=x[P];if(h(W)){let nt=S(C),ut=i.get(W).__webglTexture;n.bindTexture(nt,ut),m(nt),n.unbindTexture()}}}let Be=[],Ge=[];function qe(C){if(C.samples>0){if(Me(C)===!1){let x=C.textures,P=C.width,H=C.height,W=e.COLOR_BUFFER_BIT,nt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=i.get(C),Y=x.length>1;if(Y)for(let rt=0;rt<x.length;rt++)n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);let K=C.texture.mipmaps;K&&K.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let rt=0;rt<x.length;rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(W|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(W|=e.STENCIL_BUFFER_BIT)),Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ut.__webglColorRenderbuffer[rt]);let Tt=i.get(x[rt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Tt,0)}e.blitFramebuffer(0,0,P,H,0,0,P,H,W,e.NEAREST),l===!0&&(Be.length=0,Ge.length=0,Be.push(e.COLOR_ATTACHMENT0+rt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Be.push(nt),Ge.push(nt),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<x.length;rt++){n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,ut.__webglColorRenderbuffer[rt]);let Tt=i.get(x[rt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,Tt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let x=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function we(C){return Math.min(s.maxSamples,C.samples)}function Me(C){let x=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function I(C){let x=r.render.frame;f.get(C)!==x&&(f.set(C,x),C.update())}function xn(C,x){let P=C.colorSpace,H=C.format,W=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||P!==mc&&P!==Bs&&(jt.getTransfer(P)===le?(H!==Ai||W!==qn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",P)),x}function ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=X,this.getTextureUnits=Z,this.setTextureUnits=z,this.setTexture2D=j,this.setTexture2DArray=et,this.setTexture3D=at,this.setTextureCube=ct,this.rebindTextures=$t,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Me,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function B3(e,t){function n(i,s=Bs){let a,r=jt.getTransfer(s);if(i===qn)return e.UNSIGNED_BYTE;if(i===ed)return e.UNSIGNED_SHORT_4_4_4_4;if(i===nd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===C0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===R0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===A0)return e.BYTE;if(i===w0)return e.SHORT;if(i===Yo)return e.UNSIGNED_SHORT;if(i===td)return e.INT;if(i===Fi)return e.UNSIGNED_INT;if(i===zi)return e.FLOAT;if(i===es)return e.HALF_FLOAT;if(i===L0)return e.ALPHA;if(i===D0)return e.RGB;if(i===Ai)return e.RGBA;if(i===ji)return e.DEPTH_COMPONENT;if(i===Ia)return e.DEPTH_STENCIL;if(i===N0)return e.RED;if(i===id)return e.RED_INTEGER;if(i===Oa)return e.RG;if(i===sd)return e.RG_INTEGER;if(i===ad)return e.RGBA_INTEGER;if(i===Zc||i===Jc||i===Kc||i===Qc)if(r===le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Zc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Zc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rd||i===od||i===ld||i===cd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===rd)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===od)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ld)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ud||i===hd||i===fd||i===dd||i===pd||i===jc||i===md)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ud||i===hd)return r===le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===fd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===dd)return a.COMPRESSED_R11_EAC;if(i===pd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===jc)return a.COMPRESSED_RG11_EAC;if(i===md)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gd||i===_d||i===vd||i===yd||i===xd||i===Sd||i===Md||i===bd||i===Ed||i===Td||i===Ad||i===wd||i===Cd||i===Rd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===gd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_d)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Md)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ed)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Td)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ad)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rd)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ld||i===Dd||i===Nd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ld)return r===le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ud||i===Id||i===$c||i===Od)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ud)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Id)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$c)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Od)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var F3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z3=`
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

}`,j0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Lc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new li({vertexShader:F3,fragmentShader:z3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ve(new Ca(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$0=class extends $i{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,_=null,M=typeof XRWebGLBinding<"u",g=new j0,h={},m=n.getContextAttributes(),S=null,v=null,E=[],T=[],w=new Rt,y=null,A=new cn;A.viewport=new Pe;let R=new cn;R.viewport=new Pe;let L=[A,R],O=new Kf,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let it=E[G];return it===void 0&&(it=new Ho,E[G]=it),it.getTargetRaySpace()},this.getControllerGrip=function(G){let it=E[G];return it===void 0&&(it=new Ho,E[G]=it),it.getGripSpace()},this.getHand=function(G){let it=E[G];return it===void 0&&(it=new Ho,E[G]=it),it.getHandSpace()};function z(G){let it=T.indexOf(G.inputSource);if(it===-1)return;let tt=E[it];tt!==void 0&&(tt.update(G.inputSource,G.frame,c||r),tt.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let G=0;G<E.length;G++){let it=T[G];it!==null&&(T[G]=null,E[G].disconnect(it))}X=null,Z=null,g.reset();for(let G in h)delete h[G];t.setRenderTarget(S),d=null,u=null,p=null,s=null,v=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await n.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(w),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,Lt=null,Pt=null;m.depth&&(Pt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,tt=m.stencil?Ia:ji,Lt=m.stencil?Zo:Fi);let vt={colorFormat:n.RGBA8,depthFormat:Pt,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new oi(u.textureWidth,u.textureHeight,{format:Ai,type:qn,depthTexture:new Ps(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new oi(d.framebufferWidth,d.framebufferHeight,{format:Ai,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(G){for(let it=0;it<G.removed.length;it++){let tt=G.removed[it],Lt=T.indexOf(tt);Lt>=0&&(T[Lt]=null,E[Lt].disconnect(tt))}for(let it=0;it<G.added.length;it++){let tt=G.added[it],Lt=T.indexOf(tt);if(Lt===-1){for(let vt=0;vt<E.length;vt++)if(vt>=T.length){T.push(tt),Lt=vt;break}else if(T[vt]===null){T[vt]=tt,Lt=vt;break}if(Lt===-1)break}let Pt=E[Lt];Pt&&Pt.connect(tt)}}let j=new U,et=new U;function at(G,it,tt){j.setFromMatrixPosition(it.matrixWorld),et.setFromMatrixPosition(tt.matrixWorld);let Lt=j.distanceTo(et),Pt=it.projectionMatrix.elements,vt=tt.projectionMatrix.elements,se=Pt[14]/(Pt[10]-1),Gt=Pt[14]/(Pt[10]+1),Yt=(Pt[9]+1)/Pt[5],$t=(Pt[9]-1)/Pt[5],qt=(Pt[8]-1)/Pt[0],Ae=(vt[8]+1)/vt[0],Be=se*qt,Ge=se*Ae,qe=Lt/(-qt+Ae),we=qe*-qt;if(it.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(we),G.translateZ(qe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Pt[10]===-1)G.projectionMatrix.copy(it.projectionMatrix),G.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Me=se+qe,I=Gt+qe,xn=Be-we,ie=Ge+(Lt-we),C=Yt*Gt/I*Me,x=$t*Gt/I*Me;G.projectionMatrix.makePerspective(xn,ie,C,x,Me,I),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ct(G,it){it===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(it.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let it=G.near,tt=G.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),O.near=R.near=A.near=it,O.far=R.far=A.far=tt,(X!==O.near||Z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,Z=O.far),O.layers.mask=G.layers.mask|6,A.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let Lt=G.parent,Pt=O.cameras;ct(O,Lt);for(let vt=0;vt<Pt.length;vt++)ct(Pt[vt],Lt);Pt.length===2?at(O,A,R):O.projectionMatrix.copy(A.projectionMatrix),gt(G,O,Lt)};function gt(G,it,tt){tt===null?G.matrix.copy(it.matrixWorld):(G.matrix.copy(tt.matrixWorld),G.matrix.invert(),G.matrix.multiply(it.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(it.projectionMatrix),G.projectionMatrixInverse.copy(it.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=pr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(G){return h[G]};let ee=null;function Ue(G,it){if(f=it.getViewerPose(c||r),_=it,f!==null){let tt=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Lt=!1;tt.length!==O.cameras.length&&(O.cameras.length=0,Lt=!0);for(let Gt=0;Gt<tt.length;Gt++){let Yt=tt[Gt],$t=null;if(d!==null)$t=d.getViewport(Yt);else{let Ae=p.getViewSubImage(u,Yt);$t=Ae.viewport,Gt===0&&(t.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(v))}let qt=L[Gt];qt===void 0&&(qt=new cn,qt.layers.enable(Gt),qt.viewport=new Pe,L[Gt]=qt),qt.matrix.fromArray(Yt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Yt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set($t.x,$t.y,$t.width,$t.height),Gt===0&&(O.matrix.copy(qt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Lt===!0&&O.cameras.push(qt)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=i.getBinding();let Gt=p.getDepthInformation(tt[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(Gt,s.renderState)}if(Pt&&Pt.includes("camera-access")&&M){t.state.unbindTexture(),p=i.getBinding();for(let Gt=0;Gt<tt.length;Gt++){let Yt=tt[Gt].camera;if(Yt){let $t=h[Yt];$t||($t=new Lc,h[Yt]=$t);let qt=p.getCameraImage(Yt);$t.sourceTexture=qt}}}}for(let tt=0;tt<E.length;tt++){let Lt=T[tt],Pt=E[tt];Lt!==null&&Pt!==void 0&&Pt.update(Lt,it,c||r)}ee&&ee(G,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),_=null}let It=new Bb;It.setAnimationLoop(Ue),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}},H3=new de,kb=new Bt;kb.set(-1,0,0,0,1,0,0,0,1);function V3(e,t){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,O0(e)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,m,S,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(g,h):h.isMeshLambertMaterial?(a(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(g,h),p(g,h)):h.isMeshPhongMaterial?(a(g,h),f(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(g,h),u(g,h),h.isMeshPhysicalMaterial&&d(g,h,v)):h.isMeshMatcapMaterial?(a(g,h),_(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),M(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(r(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,m,S):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Nn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Nn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let m=t.get(h),S=m.envMap,v=m.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(H3.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(kb),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function r(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,S){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=S*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function p(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,m){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Nn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,h){h.matcap&&(g.matcap.value=h.matcap)}function M(g,h){let m=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G3(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,E){let T=E.program;i.uniformBlockBinding(v,T)}function c(v,E){let T=s[v.id];T===void 0&&(g(v),T=f(v),s[v.id]=T,v.addEventListener("dispose",m));let w=E.program;i.updateUBOMapping(v,w);let y=t.render.frame;a[v.id]!==y&&(u(v),a[v.id]=y)}function f(v){let E=p();v.__bindingPointIndex=E;let T=e.createBuffer(),w=v.__size,y=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,w,y),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,E,T),T}function p(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return Nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let E=s[v.id],T=v.uniforms,w=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let y=0,A=T.length;y<A;y++){let R=T[y];if(Array.isArray(R))for(let L=0,O=R.length;L<O;L++)d(R[L],y,L,w);else d(R,y,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(v,E,T,w){if(M(v,E,T,w)===!0){let y=v.__offset,A=v.value;if(Array.isArray(A)){let R=0;for(let L=0;L<A.length;L++){let O=A[L],X=h(O);_(O,v.__data,R),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(R+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(A,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,y,v.__data)}}function _(v,E,T){typeof v=="number"||typeof v=="boolean"?E[0]=v:v.isMatrix3?(E[0]=v.elements[0],E[1]=v.elements[1],E[2]=v.elements[2],E[3]=0,E[4]=v.elements[3],E[5]=v.elements[4],E[6]=v.elements[5],E[7]=0,E[8]=v.elements[6],E[9]=v.elements[7],E[10]=v.elements[8],E[11]=0):ArrayBuffer.isView(v)?E.set(new v.constructor(v.buffer,v.byteOffset,E.length)):v.toArray(E,T)}function M(v,E,T,w){let y=v.value,A=E+"_"+T;if(w[A]===void 0)return typeof y=="number"||typeof y=="boolean"?w[A]=y:ArrayBuffer.isView(y)?w[A]=y.slice():w[A]=y.clone(),!0;{let R=w[A];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(v){let E=v.uniforms,T=0,w=16;for(let A=0,R=E.length;A<R;A++){let L=Array.isArray(E[A])?E[A]:[E[A]];for(let O=0,X=L.length;O<X;O++){let Z=L[O],z=Array.isArray(Z.value)?Z.value:[Z.value];for(let k=0,q=z.length;k<q;k++){let j=z[k],et=h(j),at=T%w,ct=at%et.boundary,gt=at+ct;T+=ct,gt!==0&&w-gt<et.storage&&(T+=w-gt),Z.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=T,T+=et.storage}}}let y=T%w;return y>0&&(T+=w-y),v.__size=T,v.__cache={},this}function h(v){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",v),E}function m(v){let E=v.target;E.removeEventListener("dispose",m);let T=r.indexOf(E.__bindingPointIndex);r.splice(T,1),e.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function S(){for(let v in s)e.deleteBuffer(s[v]);r=[],s={},a={}}return{bind:l,update:c,dispose:S}}var k3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function W3(){return ns===null&&(ns=new If(k3,16,16,Oa,es),ns.name="DFG_LUT",ns.minFilter=je,ns.magFilter=je,ns.wrapS=Qi,ns.wrapT=Qi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var kd=class{constructor(t={}){let{canvas:n=ob(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=qn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;let M=d,g=new Set([ad,sd,id]),h=new Set([qn,Fi,Yo,Zo,ed,nd]),m=new Uint32Array(4),S=new Int32Array(4),v=new U,E=null,T=null,w=[],y=[],A=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,O=null,X=null,Z=null,z=null;this._outputColorSpace=vn;let k=0,q=0,j=null,et=-1,at=null,ct=new Pe,gt=new Pe,ee=null,Ue=new Vt(0),It=0,G=n.width,it=n.height,tt=1,Lt=null,Pt=null,vt=new Pe(0,0,G,it),se=new Pe(0,0,G,it),Gt=!1,Yt=new ko,$t=!1,qt=!1,Ae=new de,Be=new U,Ge=new Pe,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Me(){return j===null?tt:1}let I=i;function xn(b,D){return n.getContext(b,D)}try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"185"}`),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",ce,!1),n.addEventListener("webglcontextcreationerror",In,!1),I===null){let D="webgl2";if(I=xn(D,b),I===null)throw xn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(b){throw Nt("WebGLRenderer: "+b.message),b}let ie,C,x,P,H,W,nt,ut,Y,K,rt,Tt,ht,ot,Et,Ct,Dt,N,lt,J,st,dt,$;function St(){ie=new QR(I),ie.init(),st=new B3(I,ie),C=new kR(I,ie,t,st),x=new O3(I,ie),C.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),X=I.createFramebuffer(),Z=I.createFramebuffer(),z=I.createFramebuffer(),P=new t2(I),H=new S3,W=new P3(I,ie,x,H,C,st,P),nt=new KR(R),ut=new sw(I),dt=new VR(I,ut),Y=new jR(I,ut,P,dt),K=new n2(I,Y,ut,dt,P),N=new e2(I,C,W),Et=new WR(H),rt=new x3(R,nt,ie,C,dt,Et),Tt=new V3(R,H),ht=new b3,ot=new R3(ie),Dt=new HR(R,nt,x,K,_,l),Ct=new I3(R,K,C),$=new G3(I,P,C,x),lt=new GR(I,ie,P),J=new $R(I,ie,P),P.programs=rt.programs,R.capabilities=C,R.extensions=ie,R.properties=H,R.renderLists=ht,R.shadowMap=Ct,R.state=x,R.info=P}St(),M!==qn&&(A=new s2(M,n.width,n.height,o,s,a));let xt=new $0(R,I);this.xr=xt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(b){b!==void 0&&(tt=b,this.setSize(G,it,!1))},this.getSize=function(b){return b.set(G,it)},this.setSize=function(b,D,V=!0){if(xt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,it=D,n.width=Math.floor(b*tt),n.height=Math.floor(D*tt),V===!0&&(n.style.width=b+"px",n.style.height=D+"px"),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(G*tt,it*tt).floor()},this.setDrawingBufferSize=function(b,D,V){G=b,it=D,tt=V,n.width=Math.floor(b*V),n.height=Math.floor(D*V),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(M===qn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ct)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,D,V,B){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,D,V,B),x.viewport(ct.copy(vt).multiplyScalar(tt).round())},this.getScissor=function(b){return b.copy(se)},this.setScissor=function(b,D,V,B){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,D,V,B),x.scissor(gt.copy(se).multiplyScalar(tt).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(b){x.setScissorTest(Gt=b)},this.setOpaqueSort=function(b){Lt=b},this.setTransparentSort=function(b){Pt=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,V=!0){let B=0;if(b){let F=!1;if(j!==null){let ft=j.texture.format;F=g.has(ft)}if(F){let ft=j.texture.type,_t=h.has(ft),pt=Dt.getClearColor(),Mt=Dt.getClearAlpha(),At=pt.r,Ft=pt.g,Wt=pt.b;_t?(m[0]=At,m[1]=Ft,m[2]=Wt,m[3]=Mt,I.clearBufferuiv(I.COLOR,0,m)):(S[0]=At,S[1]=Ft,S[2]=Wt,S[3]=Mt,I.clearBufferiv(I.COLOR,0,S))}else B|=I.COLOR_BUFFER_BIT}D&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",In,!1),Dt.dispose(),ht.dispose(),ot.dispose(),H.dispose(),nt.dispose(),K.dispose(),dt.dispose(),$.dispose(),rt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",tl),xt.removeEventListener("sessionend",hu),Hi.stop()};function ge(b){b.preventDefault(),vc("WebGLRenderer: Context Lost."),L=!0}function ce(){vc("WebGLRenderer: Context Restored."),L=!1;let b=P.autoReset,D=Ct.enabled,V=Ct.autoUpdate,B=Ct.needsUpdate,F=Ct.type;St(),P.autoReset=b,Ct.enabled=D,Ct.autoUpdate=V,Ct.needsUpdate=B,Ct.type=F}function In(b){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function On(b){let D=b.target;D.removeEventListener("dispose",On),Hs(D)}function Hs(b){Mr(b),H.remove(b)}function Mr(b){let D=H.get(b).programs;D!==void 0&&(D.forEach(function(V){rt.releaseProgram(V)}),b.isShaderMaterial&&rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,V,B,F,ft){D===null&&(D=qe);let _t=F.isMesh&&F.matrixWorld.determinantAffine()<0,pt=pu(b,D,V,B,F);x.setMaterial(B,_t);let Mt=V.index,At=1;if(B.wireframe===!0){if(Mt=Y.getWireframeAttribute(V),Mt===void 0)return;At=2}let Ft=V.drawRange,Wt=V.attributes.position,wt=Ft.start*At,oe=(Ft.start+Ft.count)*At;ft!==null&&(wt=Math.max(wt,ft.start*At),oe=Math.min(oe,(ft.start+ft.count)*At)),Mt!==null?(wt=Math.max(wt,0),oe=Math.min(oe,Mt.count)):Wt!=null&&(wt=Math.max(wt,0),oe=Math.min(oe,Wt.count));let be=oe-wt;if(be<0||be===1/0)return;dt.setup(F,B,pt,V,Mt);let Fe,ve=lt;if(Mt!==null&&(Fe=ut.get(Mt),ve=J,ve.setIndex(Fe)),F.isMesh)B.wireframe===!0?(x.setLineWidth(B.wireframeLinewidth*Me()),ve.setMode(I.LINES)):ve.setMode(I.TRIANGLES);else if(F.isLine){let Sn=B.linewidth;Sn===void 0&&(Sn=1),x.setLineWidth(Sn*Me()),F.isLineSegments?ve.setMode(I.LINES):F.isLineLoop?ve.setMode(I.LINE_LOOP):ve.setMode(I.LINE_STRIP)}else F.isPoints?ve.setMode(I.POINTS):F.isSprite&&ve.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ve.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Sn=F._multiDrawStarts,yt=F._multiDrawCounts,Zn=F._multiDrawCount,ne=Mt?ut.get(Mt).bytesPerElement:1,fi=H.get(B).currentProgram.getUniforms();for(let Vi=0;Vi<Zn;Vi++)fi.setValue(I,"_gl_DrawID",Vi),ve.render(Sn[Vi]/ne,yt[Vi])}else if(F.isInstancedMesh)ve.renderInstances(wt,be,F.count);else if(V.isInstancedBufferGeometry){let Sn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,yt=Math.min(V.instanceCount,Sn);ve.renderInstances(wt,be,yt)}else ve.render(wt,be)};function Vs(b,D,V){b.transparent===!0&&b.side===hi&&b.forceSinglePass===!1?(b.side=Nn,b.needsUpdate=!0,as(b,D,V),b.side=Pi,b.needsUpdate=!0,as(b,D,V),b.side=hi):as(b,D,V)}this.compile=function(b,D,V=null){V===null&&(V=b),T=ot.get(V),T.init(D),y.push(T),V.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),b!==V&&b.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(T.pushLight(F),F.castShadow&&T.pushShadow(F))}),T.setupLights();let B=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ft=F.material;if(ft)if(Array.isArray(ft))for(let _t=0;_t<ft.length;_t++){let pt=ft[_t];Vs(pt,V,F),B.add(pt)}else Vs(ft,V,F),B.add(ft)}),T=y.pop(),B},this.compileAsync=function(b,D,V=null){let B=this.compile(b,D,V);return new Promise(F=>{function ft(){if(B.forEach(function(_t){H.get(_t).currentProgram.isReady()&&B.delete(_t)}),B.size===0){F(b);return}setTimeout(ft,10)}ie.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let $o=null;function uu(b){$o&&$o(b)}function tl(){Hi.stop()}function hu(){Hi.start()}let Hi=new Bb;Hi.setAnimationLoop(uu),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(b){$o=b,xt.setAnimationLoop(b),b===null?Hi.stop():Hi.start()},xt.addEventListener("sessionstart",tl),xt.addEventListener("sessionend",hu),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(b,D);let V=xt.enabled===!0&&xt.isPresenting===!0,B=A!==null&&(j===null||V)&&A.begin(R,j);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(D),D=xt.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,D,j),T=ot.get(b,y.length),T.init(D),T.state.textureUnits=W.getTextureUnits(),y.push(T),Ae.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Yt.setFromProjectionMatrix(Ae,Ii,D.reversedDepth),qt=this.localClippingEnabled,$t=Et.init(this.clippingPlanes,qt),E=ht.get(b,w.length),E.init(),w.push(E),xt.enabled===!0&&xt.isPresenting===!0){let _t=R.xr.getDepthSensingMesh();_t!==null&&Pn(_t,D,-1/0,R.sortObjects)}Pn(b,D,0,R.sortObjects),E.finish(),R.sortObjects===!0&&E.sort(Lt,Pt,D.reversedDepth),we=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,we&&Dt.addToRenderList(E,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),$t===!0&&Et.beginShadows();let F=T.state.shadowsArray;if(Ct.render(F,b,D),$t===!0&&Et.endShadows(),(B&&A.hasRenderPass())===!1){let _t=E.opaque,pt=E.transmissive;if(T.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(pt.length>0)for(let At=0,Ft=Mt.length;At<Ft;At++){let Wt=Mt[At];el(_t,pt,b,Wt)}we&&Dt.render(b);for(let At=0,Ft=Mt.length;At<Ft;At++){let Wt=Mt[At];fu(E,b,Wt,Wt.viewport)}}else pt.length>0&&el(_t,pt,b,D),we&&Dt.render(b),fu(E,b,D)}j!==null&&q===0&&(W.updateMultisampleRenderTarget(j),W.updateRenderTargetMipmap(j)),B&&A.end(R),b.isScene===!0&&b.onAfterRender(R,b,D),dt.resetDefaultState(),et=-1,at=null,y.pop(),y.length>0?(T=y[y.length-1],W.setTextureUnits(T.state.textureUnits),$t===!0&&Et.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,w.pop(),w.length>0?E=w[w.length-1]:E=null,O!==null&&O.renderEnd()};function Pn(b,D,V,B){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLightProbeGrid)T.pushLightProbeGrid(b);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Yt.intersectsSprite(b)){B&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ae);let _t=K.update(b),pt=b.material;pt.visible&&E.push(b,_t,pt,V,Ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Yt.intersectsObject(b))){let _t=K.update(b),pt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ge.copy(_t.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(Ae)),Array.isArray(pt)){let Mt=_t.groups;for(let At=0,Ft=Mt.length;At<Ft;At++){let Wt=Mt[At],wt=pt[Wt.materialIndex];wt&&wt.visible&&E.push(b,_t,wt,V,Ge.z,Wt)}}else pt.visible&&E.push(b,_t,pt,V,Ge.z,null)}}let ft=b.children;for(let _t=0,pt=ft.length;_t<pt;_t++)Pn(ft[_t],D,V,B)}function fu(b,D,V,B){let{opaque:F,transmissive:ft,transparent:_t}=b;T.setupLightsView(V),$t===!0&&Et.setGlobalState(R.clippingPlanes,V),B&&x.viewport(ct.copy(B)),F.length>0&&za(F,D,V),ft.length>0&&za(ft,D,V),_t.length>0&&za(_t,D,V),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function el(b,D,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let wt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new oi(1,1,{generateMipmaps:!0,type:wt?es:qn,minFilter:Ua,samples:Math.max(4,C.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let ft=T.state.transmissionRenderTarget[B.id],_t=B.viewport||ct;ft.setSize(_t.z*R.transmissionResolutionScale,_t.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(Ue),It=R.getClearAlpha(),It<1&&R.setClearColor(16777215,.5),R.clear(),we&&Dt.render(V);let Ft=R.toneMapping;R.toneMapping=Bi;let Wt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),$t===!0&&Et.setGlobalState(R.clippingPlanes,B),za(b,V,B),W.updateMultisampleRenderTarget(ft),W.updateRenderTargetMipmap(ft),ie.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let oe=0,be=D.length;oe<be;oe++){let Fe=D[oe],{object:ve,geometry:Sn,material:yt,group:Zn}=Fe;if(yt.side===hi&&ve.layers.test(B.layers)){let ne=yt.side;yt.side=Nn,yt.needsUpdate=!0,nl(ve,V,B,Sn,yt,Zn),yt.side=ne,yt.needsUpdate=!0,wt=!0}}wt===!0&&(W.updateMultisampleRenderTarget(ft),W.updateRenderTargetMipmap(ft))}R.setRenderTarget(pt,Mt,At),R.setClearColor(Ue,It),Wt!==void 0&&(B.viewport=Wt),R.toneMapping=Ft}function za(b,D,V){let B=D.isScene===!0?D.overrideMaterial:null;for(let F=0,ft=b.length;F<ft;F++){let _t=b[F],{object:pt,geometry:Mt,group:At}=_t,Ft=_t.material;Ft.allowOverride===!0&&B!==null&&(Ft=B),pt.layers.test(V.layers)&&nl(pt,D,V,Mt,Ft,At)}}function nl(b,D,V,B,F,ft){b.onBeforeRender(R,D,V,B,F,ft),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(R,D,V,B,b,ft),F.transparent===!0&&F.side===hi&&F.forceSinglePass===!1?(F.side=Nn,F.needsUpdate=!0,R.renderBufferDirect(V,D,B,F,b,ft),F.side=Pi,F.needsUpdate=!0,R.renderBufferDirect(V,D,B,F,b,ft),F.side=hi):R.renderBufferDirect(V,D,B,F,b,ft),b.onAfterRender(R,D,V,B,F,ft)}function as(b,D,V){D.isScene!==!0&&(D=qe);let B=H.get(b),F=T.state.lights,ft=T.state.shadowsArray,_t=F.state.version,pt=rt.getParameters(b,F.state,ft,D,V,T.state.lightProbeGridArray),Mt=rt.getProgramCacheKey(pt),At=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,B.fog=D.fog;let Ft=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=nt.get(b.envMap||B.environment,Ft),B.envMapRotation=B.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,At===void 0&&(b.addEventListener("dispose",On),At=new Map,B.programs=At);let Wt=At.get(Mt);if(Wt!==void 0){if(B.currentProgram===Wt&&B.lightsStateVersion===_t)return il(b,pt),Wt}else pt.uniforms=rt.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,V,pt),b.onBeforeCompile(pt,R),Wt=rt.acquireProgram(pt,Mt),At.set(Mt,Wt),B.uniforms=pt.uniforms;let wt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(wt.clippingPlanes=Et.uniform),il(b,pt),B.needsLights=_e(b),B.lightsStateVersion=_t,B.needsLights&&(wt.ambientLightColor.value=F.state.ambient,wt.lightProbe.value=F.state.probe,wt.directionalLights.value=F.state.directional,wt.directionalLightShadows.value=F.state.directionalShadow,wt.spotLights.value=F.state.spot,wt.spotLightShadows.value=F.state.spotShadow,wt.rectAreaLights.value=F.state.rectArea,wt.ltc_1.value=F.state.rectAreaLTC1,wt.ltc_2.value=F.state.rectAreaLTC2,wt.pointLights.value=F.state.point,wt.pointLightShadows.value=F.state.pointShadow,wt.hemisphereLights.value=F.state.hemi,wt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,wt.spotLightMatrix.value=F.state.spotLightMatrix,wt.spotLightMap.value=F.state.spotLightMap,wt.pointShadowMatrix.value=F.state.pointShadowMatrix),B.lightProbeGrid=T.state.lightProbeGridArray.length>0,B.currentProgram=Wt,B.uniformsList=null,Wt}function br(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Ko.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function il(b,D){let V=H.get(b);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function du(b,D){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;v.setFromMatrixPosition(D.matrixWorld);for(let V=0,B=b.length;V<B;V++){let F=b[V];if(F.texture!==null&&F.boundingBox.containsPoint(v))return F}return null}function pu(b,D,V,B,F){D.isScene!==!0&&(D=qe),W.resetTextureUnits();let ft=D.fog,_t=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?D.environment:null,pt=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:jt.workingColorSpace,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,At=nt.get(B.envMap||_t,Mt),Ft=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Wt=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),wt=!!V.morphAttributes.position,oe=!!V.morphAttributes.normal,be=!!V.morphAttributes.color,Fe=Bi;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Fe=R.toneMapping);let ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Sn=ve!==void 0?ve.length:0,yt=H.get(B),Zn=T.state.lights;if($t===!0&&(qt===!0||b!==at)){let Ee=b===at&&B.id===et;Et.setState(B,b,Ee)}let ne=!1;B.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==Zn.state.version||yt.outputColorSpace!==pt||F.isBatchedMesh&&yt.batching===!1||!F.isBatchedMesh&&yt.batching===!0||F.isBatchedMesh&&yt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&yt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&yt.instancing===!1||!F.isInstancedMesh&&yt.instancing===!0||F.isSkinnedMesh&&yt.skinning===!1||!F.isSkinnedMesh&&yt.skinning===!0||F.isInstancedMesh&&yt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&yt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&yt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&yt.instancingMorph===!1&&F.morphTexture!==null||yt.envMap!==At||B.fog===!0&&yt.fog!==ft||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Et.numPlanes||yt.numIntersection!==Et.numIntersection)||yt.vertexAlphas!==Ft||yt.vertexTangents!==Wt||yt.morphTargets!==wt||yt.morphNormals!==oe||yt.morphColors!==be||yt.toneMapping!==Fe||yt.morphTargetsCount!==Sn||!!yt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(ne=!0):(ne=!0,yt.__version=B.version);let fi=yt.currentProgram;ne===!0&&(fi=as(B,D,F),O&&B.isNodeMaterial&&O.onUpdateProgram(B,fi,yt));let Vi=!1,Gs=!1,Er=!1,ye=fi.getUniforms(),ke=yt.uniforms;if(x.useProgram(fi.program)&&(Vi=!0,Gs=!0,Er=!0),B.id!==et&&(et=B.id,Gs=!0),yt.needsLights){let Ee=du(T.state.lightProbeGridArray,F);yt.lightProbeGrid!==Ee&&(yt.lightProbeGrid=Ee,Gs=!0)}if(Vi||at!==b){x.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ye.setValue(I,"projectionMatrix",b.projectionMatrix),ye.setValue(I,"viewMatrix",b.matrixWorldInverse);let Ws=ye.map.cameraPosition;Ws!==void 0&&Ws.setValue(I,Be.setFromMatrixPosition(b.matrixWorld)),C.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ye.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),at!==b&&(at=b,Gs=!0,Er=!0)}if(yt.needsLights&&(Zn.state.directionalShadowMap.length>0&&ye.setValue(I,"directionalShadowMap",Zn.state.directionalShadowMap,W),Zn.state.spotShadowMap.length>0&&ye.setValue(I,"spotShadowMap",Zn.state.spotShadowMap,W),Zn.state.pointShadowMap.length>0&&ye.setValue(I,"pointShadowMap",Zn.state.pointShadowMap,W)),F.isSkinnedMesh){ye.setOptional(I,F,"bindMatrix"),ye.setOptional(I,F,"bindMatrixInverse");let Ee=F.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ye.setValue(I,"boneTexture",Ee.boneTexture,W))}F.isBatchedMesh&&(ye.setOptional(I,F,"batchingTexture"),ye.setValue(I,"batchingTexture",F._matricesTexture,W),ye.setOptional(I,F,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",F._indirectTexture,W),ye.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",F._colorsTexture,W));let ks=V.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&N.update(F,V,fi),(Gs||yt.receiveShadow!==F.receiveShadow)&&(yt.receiveShadow=F.receiveShadow,ye.setValue(I,"receiveShadow",F.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&D.environment!==null&&(ke.envMapIntensity.value=D.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=W3()),Gs){if(ye.setValue(I,"toneMappingExposure",R.toneMappingExposure),yt.needsLights&&kt(ke,Er),ft&&B.fog===!0&&Tt.refreshFogUniforms(ke,ft),Tt.refreshMaterialUniforms(ke,B,tt,it,T.state.transmissionRenderTarget[b.id]),yt.needsLights&&yt.lightProbeGrid){let Ee=yt.lightProbeGrid;ke.probesSH.value=Ee.texture,ke.probesMin.value.copy(Ee.boundingBox.min),ke.probesMax.value.copy(Ee.boundingBox.max),ke.probesResolution.value.copy(Ee.resolution)}Ko.upload(I,br(yt),ke,W)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ko.upload(I,br(yt),ke,W),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ye.setValue(I,"center",F.center),ye.setValue(I,"modelViewMatrix",F.modelViewMatrix),ye.setValue(I,"normalMatrix",F.normalMatrix),ye.setValue(I,"modelMatrix",F.matrixWorld),B.uniformsGroups!==void 0){let Ee=B.uniformsGroups;for(let Ws=0,Tr=Ee.length;Ws<Tr;Ws++){let d_=Ee[Ws];$.update(d_,fi),$.bind(d_,fi)}}return fi}function kt(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function _e(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,D,V){let B=H.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),H.get(b.texture).__webglTexture=D,H.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let V=H.get(b);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,V=0){j=b,k=D,q=V;let B=null,F=!1,ft=!1;if(b){let pt=H.get(b);if(pt.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(I.FRAMEBUFFER,pt.__webglFramebuffer),ct.copy(b.viewport),gt.copy(b.scissor),ee=b.scissorTest,x.viewport(ct),x.scissor(gt),x.setScissorTest(ee),et=-1;return}else if(pt.__webglFramebuffer===void 0)W.setupRenderTarget(b);else if(pt.__hasExternalTextures)W.rebindTextures(b,H.get(b.texture).__webglTexture,H.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ft=b.depthTexture;if(pt.__boundDepthTexture!==Ft){if(Ft!==null&&H.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(b)}}let Mt=b.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let At=H.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(At[D])?B=At[D][V]:B=At[D],F=!0):b.samples>0&&W.useMultisampledRTT(b)===!1?B=H.get(b).__webglMultisampledFramebuffer:Array.isArray(At)?B=At[V]:B=At,ct.copy(b.viewport),gt.copy(b.scissor),ee=b.scissorTest}else ct.copy(vt).multiplyScalar(tt).floor(),gt.copy(se).multiplyScalar(tt).floor(),ee=Gt;if(V!==0&&(B=X),x.bindFramebuffer(I.FRAMEBUFFER,B)&&x.drawBuffers(b,B),x.viewport(ct),x.scissor(gt),x.setScissorTest(ee),F){let pt=H.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,pt.__webglTexture,V)}else if(ft){let pt=D;for(let Mt=0;Mt<b.textures.length;Mt++){let At=H.get(b.textures[Mt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Mt,At.__webglTexture,V,pt)}}else if(b!==null&&V!==0){let pt=H.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pt.__webglTexture,V)}et=-1},this.readRenderTargetPixels=function(b,D,V,B,F,ft,_t,pt=0){if(!(b&&b.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=H.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt){x.bindFramebuffer(I.FRAMEBUFFER,Mt);try{let At=b.textures[pt],Ft=At.format,Wt=At.type;if(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+pt),!C.textureFormatReadable(Ft)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(Wt)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-B&&V>=0&&V<=b.height-F&&I.readPixels(D,V,B,F,st.convert(Ft),st.convert(Wt),ft)}finally{let At=j!==null?H.get(j).__webglFramebuffer:null;x.bindFramebuffer(I.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(b,D,V,B,F,ft,_t,pt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=H.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt)if(D>=0&&D<=b.width-B&&V>=0&&V<=b.height-F){x.bindFramebuffer(I.FRAMEBUFFER,Mt);let At=b.textures[pt],Ft=At.format,Wt=At.type;if(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+pt),!C.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,wt),I.bufferData(I.PIXEL_PACK_BUFFER,ft.byteLength,I.STREAM_READ),I.readPixels(D,V,B,F,st.convert(Ft),st.convert(Wt),0);let oe=j!==null?H.get(j).__webglFramebuffer:null;x.bindFramebuffer(I.FRAMEBUFFER,oe);let be=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await cb(I,be,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,wt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ft),I.deleteBuffer(wt),I.deleteSync(be),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,V=0){let B=Math.pow(2,-V),F=Math.floor(b.image.width*B),ft=Math.floor(b.image.height*B),_t=D!==null?D.x:0,pt=D!==null?D.y:0;W.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,_t,pt,F,ft),x.unbindTexture()},this.copyTextureToTexture=function(b,D,V=null,B=null,F=0,ft=0){let _t,pt,Mt,At,Ft,Wt,wt,oe,be,Fe=b.isCompressedTexture?b.mipmaps[ft]:b.image;if(V!==null)_t=V.max.x-V.min.x,pt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,At=V.min.x,Ft=V.min.y,Wt=V.isBox3?V.min.z:0;else{let ke=Math.pow(2,-F);_t=Math.floor(Fe.width*ke),pt=Math.floor(Fe.height*ke),b.isDataArrayTexture?Mt=Fe.depth:b.isData3DTexture?Mt=Math.floor(Fe.depth*ke):Mt=1,At=0,Ft=0,Wt=0}B!==null?(wt=B.x,oe=B.y,be=B.z):(wt=0,oe=0,be=0);let ve=st.convert(D.format),Sn=st.convert(D.type),yt;D.isData3DTexture?(W.setTexture3D(D,0),yt=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(W.setTexture2DArray(D,0),yt=I.TEXTURE_2D_ARRAY):(W.setTexture2D(D,0),yt=I.TEXTURE_2D),x.activeTexture(I.TEXTURE0),x.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),x.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),x.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let Zn=x.getParameter(I.UNPACK_ROW_LENGTH),ne=x.getParameter(I.UNPACK_IMAGE_HEIGHT),fi=x.getParameter(I.UNPACK_SKIP_PIXELS),Vi=x.getParameter(I.UNPACK_SKIP_ROWS),Gs=x.getParameter(I.UNPACK_SKIP_IMAGES);x.pixelStorei(I.UNPACK_ROW_LENGTH,Fe.width),x.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Fe.height),x.pixelStorei(I.UNPACK_SKIP_PIXELS,At),x.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),x.pixelStorei(I.UNPACK_SKIP_IMAGES,Wt);let Er=b.isDataArrayTexture||b.isData3DTexture,ye=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ke=H.get(b),ks=H.get(D),Ee=H.get(ke.__renderTarget),Ws=H.get(ks.__renderTarget);x.bindFramebuffer(I.READ_FRAMEBUFFER,Ee.__webglFramebuffer),x.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ws.__webglFramebuffer);for(let Tr=0;Tr<Mt;Tr++)Er&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,H.get(b).__webglTexture,F,Wt+Tr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,H.get(D).__webglTexture,ft,be+Tr)),I.blitFramebuffer(At,Ft,_t,pt,wt,oe,_t,pt,I.DEPTH_BUFFER_BIT,I.NEAREST);x.bindFramebuffer(I.READ_FRAMEBUFFER,null),x.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||H.has(b)){let ke=H.get(b),ks=H.get(D);x.bindFramebuffer(I.READ_FRAMEBUFFER,Z),x.bindFramebuffer(I.DRAW_FRAMEBUFFER,z);for(let Ee=0;Ee<Mt;Ee++)Er?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ke.__webglTexture,F,Wt+Ee):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,F),ye?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ks.__webglTexture,ft,be+Ee):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ks.__webglTexture,ft),F!==0?I.blitFramebuffer(At,Ft,_t,pt,wt,oe,_t,pt,I.COLOR_BUFFER_BIT,I.NEAREST):ye?I.copyTexSubImage3D(yt,ft,wt,oe,be+Ee,At,Ft,_t,pt):I.copyTexSubImage2D(yt,ft,wt,oe,At,Ft,_t,pt);x.bindFramebuffer(I.READ_FRAMEBUFFER,null),x.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ye?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(yt,ft,wt,oe,be,_t,pt,Mt,ve,Sn,Fe.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(yt,ft,wt,oe,be,_t,pt,Mt,ve,Fe.data):I.texSubImage3D(yt,ft,wt,oe,be,_t,pt,Mt,ve,Sn,Fe):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ft,wt,oe,_t,pt,ve,Sn,Fe.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ft,wt,oe,Fe.width,Fe.height,ve,Fe.data):I.texSubImage2D(I.TEXTURE_2D,ft,wt,oe,_t,pt,ve,Sn,Fe);x.pixelStorei(I.UNPACK_ROW_LENGTH,Zn),x.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ne),x.pixelStorei(I.UNPACK_SKIP_PIXELS,fi),x.pixelStorei(I.UNPACK_SKIP_ROWS,Vi),x.pixelStorei(I.UNPACK_SKIP_IMAGES,Gs),ft===0&&D.generateMipmaps&&I.generateMipmap(yt),x.unbindTexture()},this.initRenderTarget=function(b){H.get(b).__webglFramebuffer===void 0&&W.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?W.setTextureCube(b,0):b.isData3DTexture?W.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?W.setTexture2DArray(b,0):W.setTexture2D(b,0),x.unbindTexture()},this.resetState=function(){k=0,q=0,j=null,x.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),n.unpackColorSpace=jt._getUnpackColorSpace()}};var Wb=new de,iu=new de,Xb=new de,su=new U,qd=class{constructor(){this.objects=[],this.element=null,this.camera=null,this._cachedCssW=-1,this._cachedCssH=-1}add(...t){for(let n of t)this.objects.indexOf(n)===-1&&this.objects.push(n);return this}remove(...t){for(let n of t){let i=this.objects.indexOf(n);i!==-1&&this.objects.splice(i,1)}return this}connect(t,n){this.camera=n,this.element=t.domElement}update(){let t=this.element,n=this.camera;if(t===null||n===null)return;let i=t.clientWidth,s=t.clientHeight;(i!==this._cachedCssW||s!==this._cachedCssH)&&(Xb.set(i/2,0,0,i/2,0,-s/2,0,s/2,0,0,1,0,0,0,0,1),this._cachedCssW=i,this._cachedCssH=s);for(let a of this.objects){let r=a.material.map;if(!r||!r.isHTMLTexture)continue;let o=r.image;if(!o)continue;o.style.position="absolute",o.style.left="0",o.style.top="0",o.style.transformOrigin="0 0";let l=o.offsetWidth,c=o.offsetHeight,f=a.geometry;f.boundingBox||f.computeBoundingBox(),f.boundingBox.getSize(su),Wb.set(su.x/l,0,0,-su.x/2,0,-su.y/c,0,su.y/2,0,0,1,f.boundingBox.max.z,0,0,0,1),iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),iu.multiply(a.matrixWorld),iu.multiply(Wb),iu.premultiply(Xb),o.style.transform="matrix3d("+iu.elements.join(",")+")"}}disconnect(){this.camera=null,this.element=null,this._cachedCssW=-1,this._cachedCssH=-1}};var t_={Space:"A sandbox universe where runtime state evolves with clear boundaries.",Meta:"A basic game unit that owns fields and receives rules.",Field:"Explicit data that keeps layout derivable and tightly packed.",Rule:"Rules declare what they need, and runtime derives the layout.",Latent:"Long-lived space-level systems for global capability and reusable scratch."},jo=["#ffb36b","#ffd9a3","#8fdcff","#c79cff","#ff5f7f"],Yn={enabled:!0,angle:34,brightness:1450,color:"#ffb36b"};var bt=Xs(xr(),1),Z3="";function e_({concept:e,lighting:t,onConceptChange:n,onLightingChange:i,onReset:s,preview:a=!1,sourceRef:r}){let o=a?"mors-title-preview":"mors-title",l=a?-1:void 0;return(0,bt.jsxs)("div",{ref:r,className:"page-source",style:{"--lamp-color":t.color},children:[(0,bt.jsxs)("header",{className:"page-header",children:[(0,bt.jsxs)("div",{className:"page-brand",children:[(0,bt.jsx)("span",{className:"page-logo-wrap",children:(0,bt.jsx)("img",{src:`${Z3}/mors-logo.svg`,alt:""})}),(0,bt.jsx)("span",{children:"MORS\xB2"}),(0,bt.jsx)("span",{className:"page-brand-suffix",children:"GAME ENGINE"})]}),(0,bt.jsxs)("div",{className:"page-status",children:[(0,bt.jsx)("span",{})," EARLY DEVELOPMENT"]})]}),(0,bt.jsxs)("div",{className:"page-main",children:[(0,bt.jsxs)("section",{className:"page-copy","aria-labelledby":o,children:[(0,bt.jsx)("p",{className:"page-kicker",children:"01 / RUNTIME ARCHITECTURE"}),(0,bt.jsxs)("h1",{id:o,children:["Meta is observed",(0,bt.jsx)("br",{}),"by Rule to ",(0,bt.jsx)("span",{children:"Step in Space."})]}),(0,bt.jsx)("p",{className:"page-subtitle",children:"A Rust engine architecture where rules derive tightly packed data layout for elegant performance."}),(0,bt.jsxs)("div",{className:"concepts","data-interactive":!0,children:[(0,bt.jsx)("div",{className:"concept-list",role:"list","aria-label":"MORS\xB2 engine model",children:Object.keys(t_).map((c,f)=>(0,bt.jsxs)("button",{type:"button",className:e===c?"is-active":"",onClick:()=>n(c),"aria-pressed":e===c,tabIndex:l,children:[(0,bt.jsxs)("span",{children:["0",f+1]}),c]},c))}),(0,bt.jsxs)("p",{className:"concept-description",children:[(0,bt.jsx)("span",{children:e}),t_[e]]})]})]}),(0,bt.jsxs)("aside",{className:"light-controls","data-interactive":!0,"aria-label":"Spotlight controls",children:[(0,bt.jsxs)("div",{className:"control-heading",children:[(0,bt.jsxs)("div",{children:[(0,bt.jsx)("p",{children:"LIGHT CONTROL"}),(0,bt.jsx)("span",{children:"PHYSICAL SPOT / 01"})]}),(0,bt.jsxs)("button",{type:"button",className:`power-toggle${t.enabled?" is-on":""}`,onClick:()=>i({enabled:!t.enabled}),"aria-pressed":t.enabled,"aria-label":t.enabled?"Turn spotlight off":"Turn spotlight on",tabIndex:l,children:[(0,bt.jsx)("span",{}),t.enabled?"ON":"OFF"]})]}),(0,bt.jsxs)("label",{className:"control-row",children:[(0,bt.jsxs)("span",{className:"control-label",children:[(0,bt.jsx)("b",{children:"BEAM"}),(0,bt.jsxs)("output",{children:[t.angle,"\xB0"]})]}),(0,bt.jsx)("input",{type:"range",min:"16",max:"58",step:"1",value:t.angle,onInput:c=>i({angle:Number(c.currentTarget.value)}),"aria-label":"Spotlight beam angle",tabIndex:l})]}),(0,bt.jsxs)("label",{className:"control-row",children:[(0,bt.jsxs)("span",{className:"control-label",children:[(0,bt.jsx)("b",{children:"BRIGHTNESS"}),(0,bt.jsxs)("output",{children:[t.brightness," lm"]})]}),(0,bt.jsx)("input",{type:"range",min:"300",max:"2600",step:"50",value:t.brightness,onInput:c=>i({brightness:Number(c.currentTarget.value)}),"aria-label":"Spotlight brightness",tabIndex:l})]}),(0,bt.jsxs)("div",{className:"control-row color-control",children:[(0,bt.jsxs)("span",{className:"control-label",children:[(0,bt.jsx)("b",{children:"COLOR"}),(0,bt.jsx)("output",{children:t.color.toUpperCase()})]}),(0,bt.jsxs)("div",{className:"color-options",children:[jo.map(c=>(0,bt.jsx)("button",{type:"button",className:t.color===c?"is-active":"",style:{"--swatch":c},onClick:()=>i({color:c}),"aria-label":`Set light color to ${c}`,"aria-pressed":t.color===c,tabIndex:l},c)),(0,bt.jsxs)("label",{className:"custom-color","aria-label":"Choose a custom light color",children:[(0,bt.jsx)("input",{type:"color",value:t.color,onInput:c=>i({color:c.currentTarget.value}),tabIndex:l}),(0,bt.jsx)("span",{children:"+"})]})]})]}),(0,bt.jsxs)("button",{type:"button",className:"reset-light",onClick:s,tabIndex:l,children:["RESET LIGHT ",(0,bt.jsx)("span",{children:"\u2197"})]})]})]}),(0,bt.jsxs)("footer",{className:"page-footer",children:[(0,bt.jsx)("p",{children:"SPACE / META / FIELD / RULE / LATENT"}),(0,bt.jsxs)("div",{className:"drag-instruction",children:[(0,bt.jsx)("span",{className:"drag-orbit","aria-hidden":"true",children:(0,bt.jsx)("i",{})}),(0,bt.jsxs)("div",{children:[(0,bt.jsx)("b",{children:"LMB PULL \xB7 RMB LIGHT"}),(0,bt.jsx)("span",{children:"Right-drag beam \xB7 Right-click color"})]})]}),(0,bt.jsx)("p",{children:"FOUNDATION FIRST \u2014 OPEN SOURCE WHEN READY"})]})]})}var J3=()=>{},K3=()=>{},Q3=()=>{};function Jb({hidden:e=!1}){return(0,bt.jsx)("div",{className:`scene-preview${e?" is-hidden":""}`,"aria-hidden":"true",inert:!0,children:(0,bt.jsx)(e_,{concept:"Space",lighting:Yn,onConceptChange:J3,onLightingChange:K3,onReset:Q3,preview:!0})})}function Kb(){if(!window.__HTML_IN_CANVAS_POLYFILL__)return;let e=[globalThis.WebGLRenderingContext,globalThis.WebGL2RenderingContext];for(let t of e){if(!t)continue;let n=t.prototype,i=n.texElementImage2D;!i||i.length!==3||Object.defineProperty(n,"texElementImage2D",{configurable:!0,writable:!0,value:function(a,r,o,l,c,f){i.call(this,a,r,o,l,c,f)}})}}var zs=Xs(xr(),1),Fa=new U(0,-1,0),WL=new U(0,1,0),f_=Fa.clone();function o1(){let e=(0,fn.useRef)(null),t=(0,fn.useRef)(null),n=(0,fn.useRef)(null),i=(0,fn.useRef)(new Vt),s=(0,fn.useRef)(null),a=(0,fn.useRef)(null),[r,o]=(0,fn.useState)("Space"),[l,c]=(0,fn.useState)(Yn),f=(0,fn.useRef)(l),[p,u]=(0,fn.useState)(!1),[d,_]=(0,fn.useState)(!1),[M,g]=(0,fn.useState)("");(0,fn.useEffect)(()=>{let S=!0;return e.current?.setAttribute("layoutsubtree",""),Promise.resolve().then(()=>(r1(),a1)).then(({installHtmlInCanvasPolyfill:v})=>{S&&(v({force:!0}),Kb(),u(!0))}).catch(v=>{console.error("HTML-in-Canvas could not be initialized.",v),S&&g("HTML-in-Canvas is not available in this browser.")}),()=>{S=!1}},[]),(0,fn.useEffect)(()=>{if(!p)return;let S=e.current,v=t.current;if(!S||!v)return;let E=!1,T=0,w=0,y=0,A=performance.now(),R=0,L=0,O=!1,X=-1,Z=0,z=0,k=-1,q=0,j=0,et=Yn.angle,at=!1,ct=1/120,gt=1.22,ee=1.18,Ue=new U(0,-9.81,0),It=new U(0,4.72,1.18),G=new U(.16,It.y-gt,It.z+.08),it=G.clone().add(new U(.018,0,-.012)),tt=new U(0,.3,.08),Lt=new U,Pt=tt.clone(),vt=new U,se=new U,Gt=new U,Yt=new U,$t=new U,qt=new U,Ae=f_.clone(),Be=new U,Ge=new Xn,qe=new Xn,we=new Xn,Me=new Rt,I=new U,xn=new Ti(new U(0,0,1),-.08),ie=new Gc,C;try{C=new kd({canvas:S,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch(kt){console.error(kt);let _e=window.setTimeout(()=>{E||g("This experience needs WebGL to render the MORS\xB2 light study.")},0);return()=>{E=!0,window.clearTimeout(_e)}}C.outputColorSpace=vn,C.toneMapping=Xc,C.toneMappingExposure=1.08,C.setClearColor(66052,1);let x=new xc;x.background=new Vt(66052);let P=new cn(37,1,.1,80);P.position.set(0,.2,13.6);let H=new Oi;H.position.set(0,-.35,0),x.add(H);let W=new Rc(v);W.colorSpace=vn,W.minFilter=je,W.magFilter=je,W.generateMipmaps=!1;let nt=new Ca(1,1,1,1),ut=new ci({map:W,color:12962516,roughness:.96,metalness:0,transparent:!0,alphaTest:.005,side:Pi}),Y=new Ve(nt,ut);Y.visible=!1,H.add(Y);let K=new ci({color:526864,roughness:.9,metalness:.03}),rt=new Ve(new Ca(1.018,1.028),K);rt.position.z=-.035,H.add(rt);let Tt=new Pc(7438491,1380632,.58);x.add(Tt);let ht=new Vc(9545416,.24);ht.position.set(-4.8,5.6,7.4),x.add(ht);let ot=new Oi;x.add(ot);let Et=new Ve(new mr(.24,.3,.11,24),new ci({color:1053208,roughness:.64,metalness:.7}));Et.position.copy(It).add(new U(0,.08,0)),x.add(Et);let Ct=new Ve(new mr(.014,.014,1,10),new ci({color:1184536,roughness:.5,metalness:.55}));x.add(Ct);let Dt=new Oi;ot.add(Dt);let N=[new Rt(.08,.08),new Rt(.18,.02),new Rt(.43,-.1),new Rt(.82,-.25),new Rt(1.08,-.36),new Rt(1.1,-.41)],lt=new ci({color:1052950,roughness:.36,metalness:.74,side:hi}),J=new Ve(new Nc(N,48),lt);Dt.add(J);let st=new Ve(new Ic(1.095,.027,8,48),new ci({color:1513759,roughness:.28,metalness:.82}));st.rotation.x=Math.PI/2,st.position.y=-.397,Dt.add(st);let dt=new ci({color:new Vt(Yn.color).multiplyScalar(.18),emissive:Yn.color,emissiveIntensity:.42,roughness:.92,side:hi}),$=new Ve(new Dc(1.055,48),dt);$.rotation.x=Math.PI/2,$.position.y=-.385,Dt.add($);let St=new Ve(new mr(.095,.12,.2,20),new ci({color:10250052,roughness:.44,metalness:.66}));St.position.y=.08,Dt.add(St);let xt=new ci({color:16766893,emissive:Yn.color,emissiveIntensity:3.2,roughness:.2}),ge=new Ve(new Uc(.16,20,12),xt);ge.scale.y=1.2,ge.position.y=-.33,Dt.add(ge);let ce=$o(),In=new Go({map:ce,color:Yn.color,transparent:!0,opacity:.86,depthWrite:!1,blending:Wc}),On=new Ec(In);On.position.y=-.36,On.scale.set(.96,.96,.96),Dt.add(On);let Hs=new zc(Yn.color,1,18,Fs.degToRad(Yn.angle),.88,2);Hs.power=Yn.brightness,Hs.position.set(0,-.35,0),Hs.target.position.set(0,-7,0),Dt.add(Hs,Hs.target);let Mr=new Hc(Yn.color,1,3.2,2);Mr.power=36,Mr.position.set(0,-.35,0),Dt.add(Mr),n.current={spot:Hs,bulbLight:Mr,bulbMaterial:xt,glowMaterial:In,undersideMaterial:dt};let Vs=new qd;Vs.connect(C,P),Vs.add(Y);function $o(){let kt=document.createElement("canvas");kt.width=64,kt.height=64;let _e=kt.getContext("2d");if(_e){let D=_e.createRadialGradient(32,32,0,32,32,32);D.addColorStop(0,"rgba(255,255,255,1)"),D.addColorStop(.16,"rgba(255,222,172,.8)"),D.addColorStop(.46,"rgba(255,170,94,.22)"),D.addColorStop(1,"rgba(255,140,70,0)"),_e.fillStyle=D,_e.fillRect(0,0,64,64)}let b=new Cc(kt);return b.colorSpace=vn,b}function uu(){let kt=Math.max(1,S.clientWidth),_e=Math.max(1,S.clientHeight),b=Math.min(window.devicePixelRatio||1,kt<760?1.25:1.5);C.setPixelRatio(b),C.setSize(kt,_e,!1),P.aspect=kt/_e,P.updateProjectionMatrix();let D=v.offsetWidth||1440,V=v.offsetHeight||810,B=_e>kt*1.16,F=B?7.2:12.8,ft=F*(V/D);if(Y.scale.set(F,ft,1),rt.scale.set(F,ft,1),H.position.y=B?-.62:-.38,It.set(0,H.position.y+ft/2+ee,B?1.1:1.18),Et.position.copy(It),Et.position.y+=.08,!O){let be=vt.copy(G).sub(It);be.lengthSq()<.001&&be.copy(Fa),be.normalize().multiplyScalar(gt),G.copy(It).add(be),it.copy(G)}let _t=ft+3.1,pt=F+1.25,Mt=Fs.degToRad(P.fov*.5),At=_t/(2*Math.tan(Mt)),Ft=pt/(2*Math.tan(Mt)*P.aspect),Wt=Math.max(At,Ft),wt=B?.78:.62,oe=B?-.04:.06;P.position.set(0,H.position.y-wt,Wt),P.lookAt(0,H.position.y+oe,0),P.updateMatrixWorld(),Vs.update(),S.requestPaint?.(),Pn()}function tl(){$t.copy(G).sub(It).normalize(),Be.copy(It).add(G).multiplyScalar(.5),Ct.position.copy(Be),Ct.scale.set(1,gt,1),we.setFromUnitVectors(WL,$t),Ct.quaternion.copy(we),O?(qt.copy(tt).sub(G).normalize(),Ae.lerp(qt,.32).normalize()):(Ge.setFromUnitVectors(Fa,$t),qt.copy(f_).applyQuaternion(Ge).normalize(),Ae.lerp(qt,.14).normalize()),qe.setFromUnitVectors(Fa,Ae),ot.position.copy(G),ot.quaternion.copy(qe)}function hu(){Yt.copy(G).sub(it).multiplyScalar(O?.985:.9948),it.copy(G),G.add(Yt).addScaledVector(Ue,ct*ct),O&&(se.copy(tt).sub(It).normalize(),se.lerp(Fa,1-z*.82).normalize(),Gt.copy(se).multiplyScalar(gt).add(It).sub(G),vt.copy(G).sub(It).normalize(),Gt.addScaledVector(vt,-Gt.dot(vt)),G.addScaledVector(Gt,52*ct*ct)),vt.copy(G).sub(It),vt.lengthSq()<1e-8&&vt.copy(Fa),vt.normalize().multiplyScalar(gt),G.copy(It).add(vt),Yt.copy(G).sub(it),O?L=0:Yt.lengthSq()<14e-9?L+=1:L=0}function Hi(kt){if(w=0,E)return;let _e=Math.min((kt-A)/1e3,.05);for(A=kt,R=Math.min(R+_e,ct*5);R>=ct;)hu(),R-=ct;tl(),Vs.update(),C.render(x,P),T+=1,(O||L<80||T<4)&&(w=requestAnimationFrame(Hi))}function Pn(){L=0,!w&&!E&&(A=performance.now(),w=requestAnimationFrame(Hi))}s.current=Pn;function fu(kt){let _e=S.getBoundingClientRect();Me.x=(kt.clientX-_e.left)/_e.width*2-1,Me.y=-((kt.clientY-_e.top)/_e.height)*2+1,ie.setFromCamera(Me,P)}function el(kt){if(fu(kt),!ie.ray.intersectPlane(xn,tt))return!1;I.copy(G).project(P);let _e=(Me.x-I.x)*P.aspect,b=Me.y-I.y,D=Math.sqrt(_e*_e+b*b);return z=Fs.smoothstep(D,.08,1.15),!0}function za(kt){if(kt.button===2){k=kt.pointerId,q=kt.clientX,j=kt.clientY,et=f.current.angle,at=!1,v.classList.add("is-adjusting-beam");return}kt.button!==0||k!==-1||el(kt)&&(O=!0,X=kt.pointerId,Z=performance.now(),Pt.copy(tt),Lt.set(0,0,0),S.classList.add("is-pulling-light"),Pn())}function nl(kt){if(kt.pointerId===k){let D=kt.clientX-q,V=kt.clientY-j;if(!at&&Math.hypot(D,V)>=4&&(at=!0),at){let B=Fs.clamp(Math.round(et+D*.14),16,58);c(F=>F.angle===B?F:{...F,angle:B}),Pn()}return}if(!O||kt.pointerId!==X||!el(kt))return;let _e=performance.now(),b=Math.max(.008,Math.min(.05,(_e-Z)/1e3));vt.copy(tt).sub(Pt).multiplyScalar(1/b),Lt.lerp(vt,.34),Pt.copy(tt),Z=_e,Pn()}function as(kt){if(kt.pointerId===k){let b=!at&&kt.type!=="pointercancel";k=-1,at=!1,v.classList.remove("is-adjusting-beam"),b&&c(D=>{let V=jo.findIndex(F=>F===D.color.toLowerCase()),B=jo[(V+1)%jo.length];return{...D,color:B}}),Pn();return}if(!O||kt.pointerId!==X)return;Yt.copy(G).sub(it).multiplyScalar(1/ct),vt.copy(G).sub(It).normalize(),Lt.addScaledVector(vt,-Lt.dot(vt)).clampLength(0,6);let _e=Fs.lerp(.055,.12,z);if(Yt.addScaledVector(Lt,_e),se.copy(It).addScaledVector(Fa,gt).sub(G),se.addScaledVector(vt,-se.dot(vt)),se.lengthSq()>1e-4){se.normalize();let b=Fs.lerp(.32,1.6,z);Yt.addScaledVector(se,b)}Yt.clampLength(0,4.25),it.copy(G).addScaledVector(Yt,-ct),O=!1,X=-1,z=0,S.classList.remove("is-pulling-light"),Pn()}function br(){O=!1,X=-1,z=0,G.copy(It).addScaledVector(Fa,gt),it.copy(G),Lt.set(0,0,0),Ae.copy(f_),S.classList.remove("is-pulling-light"),k=-1,at=!1,v.classList.remove("is-adjusting-beam"),Pn()}a.current=br;function il(){cancelAnimationFrame(y),y=requestAnimationFrame(uu)}function du(){try{S.captureElementImage?.(v)}catch{return}W.needsUpdate=!0,Y.visible||(Y.visible=!0,_(!0)),Pn()}function pu(kt){kt.preventDefault()}return S.addEventListener("pointerdown",za),S.addEventListener("dblclick",br),S.addEventListener("contextmenu",pu),window.addEventListener("pointermove",nl,{passive:!0}),window.addEventListener("pointerup",as),window.addEventListener("pointercancel",as),window.addEventListener("resize",il,{passive:!0}),S.addEventListener("paint",du),document.fonts.ready.then(()=>{E||(S.requestPaint?.(),uu(),tl(),Pn())}),()=>{E=!0,cancelAnimationFrame(w),cancelAnimationFrame(y),S.removeEventListener("pointerdown",za),S.removeEventListener("dblclick",br),S.removeEventListener("contextmenu",pu),window.removeEventListener("pointermove",nl),window.removeEventListener("pointerup",as),window.removeEventListener("pointercancel",as),window.removeEventListener("resize",il),S.removeEventListener("paint",du),Vs.disconnect(),s.current=null,a.current=null,n.current=null,W.dispose(),nt.dispose(),ut.dispose(),rt.geometry.dispose(),K.dispose(),J.geometry.dispose(),lt.dispose(),st.geometry.dispose(),st.material.dispose(),$.geometry.dispose(),dt.dispose(),St.geometry.dispose(),St.material.dispose(),ge.geometry.dispose(),xt.dispose(),Ct.geometry.dispose(),Ct.material.dispose(),Et.geometry.dispose(),Et.material.dispose(),ce.dispose(),In.dispose(),C.dispose()}},[p]),(0,fn.useEffect)(()=>{f.current=l;let S=n.current;if(!S)return;let v=i.current.set(l.color),E=l.enabled?l.brightness:0;S.spot.color.copy(v),S.spot.power=E,S.spot.angle=Fs.degToRad(l.angle),S.bulbLight.color.copy(v),S.bulbLight.power=l.enabled?Math.max(18,l.brightness*.026):0,S.bulbMaterial.emissive.copy(v),S.bulbMaterial.emissiveIntensity=l.enabled?2.4+l.brightness/850:.04,S.glowMaterial.color.copy(v),S.glowMaterial.opacity=l.enabled?.52+l.brightness/4200:0,S.undersideMaterial.color.copy(v).multiplyScalar(.18),S.undersideMaterial.emissive.copy(v),S.undersideMaterial.emissiveIntensity=l.enabled?.22+l.brightness/7250:.03,e.current?.requestPaint?.(),s.current?.()},[l]);function h(S){c(v=>({...v,...S}))}function m(){c(Yn),a.current?.()}return(0,zs.jsxs)("main",{className:`experience-shell${d?" is-ready":""}`,"aria-label":"Interactive MORS\xB2 light study","aria-busy":!d&&!M,children:[(0,zs.jsx)("canvas",{ref:e,className:"webgl-canvas","aria-label":"Interactive MORS\xB2 light study",children:(0,zs.jsx)(e_,{sourceRef:t,concept:r,lighting:l,onConceptChange:o,onLightingChange:h,onReset:m})}),(0,zs.jsx)(Jb,{hidden:d||!!M}),(0,zs.jsxs)("div",{className:`scene-status${d||M?" is-hidden":""}`,"aria-live":"polite",children:[(0,zs.jsx)("span",{})," PREPARING HTML SURFACE"]}),M?(0,zs.jsx)("div",{className:"scene-error",children:M}):null]})}var c1=Xs(xr(),1);(0,l1.createRoot)(document.getElementById("root")).render((0,c1.jsx)(o1,{}));})();
/*! Bundled license information:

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
