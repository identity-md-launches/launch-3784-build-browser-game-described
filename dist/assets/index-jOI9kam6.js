(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var rv={exports:{}},Su={},sv={exports:{}},ut={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cl=Symbol.for("react.element"),Ay=Symbol.for("react.portal"),by=Symbol.for("react.fragment"),Cy=Symbol.for("react.strict_mode"),Ry=Symbol.for("react.profiler"),Py=Symbol.for("react.provider"),Ly=Symbol.for("react.context"),Iy=Symbol.for("react.forward_ref"),Ny=Symbol.for("react.suspense"),Dy=Symbol.for("react.memo"),Uy=Symbol.for("react.lazy"),Am=Symbol.iterator;function Fy(n){return n===null||typeof n!="object"?null:(n=Am&&n[Am]||n["@@iterator"],typeof n=="function"?n:null)}var ov={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},av=Object.assign,lv={};function zo(n,e,t){this.props=n,this.context=e,this.refs=lv,this.updater=t||ov}zo.prototype.isReactComponent={};zo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};zo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function cv(){}cv.prototype=zo.prototype;function ep(n,e,t){this.props=n,this.context=e,this.refs=lv,this.updater=t||ov}var tp=ep.prototype=new cv;tp.constructor=ep;av(tp,zo.prototype);tp.isPureReactComponent=!0;var bm=Array.isArray,uv=Object.prototype.hasOwnProperty,np={current:null},hv={key:!0,ref:!0,__self:!0,__source:!0};function fv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)uv.call(e,i)&&!hv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:cl,type:n,key:s,ref:o,props:r,_owner:np.current}}function Oy(n,e){return{$$typeof:cl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function ip(n){return typeof n=="object"&&n!==null&&n.$$typeof===cl}function zy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Cm=/\/+/g;function Wu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?zy(""+n.key):e.toString(36)}function gc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case cl:case Ay:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Wu(o,0):i,bm(r)?(t="",n!=null&&(t=n.replace(Cm,"$&/")+"/"),gc(r,e,t,"",function(c){return c})):r!=null&&(ip(r)&&(r=Oy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Cm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",bm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Wu(s,a);o+=gc(s,e,t,l,r)}else if(l=Fy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Wu(s,a++),o+=gc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function gl(n,e,t){if(n==null)return n;var i=[],r=0;return gc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function ky(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Gn={current:null},vc={transition:null},By={ReactCurrentDispatcher:Gn,ReactCurrentBatchConfig:vc,ReactCurrentOwner:np};function dv(){throw Error("act(...) is not supported in production builds of React.")}ut.Children={map:gl,forEach:function(n,e,t){gl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return gl(n,function(){e++}),e},toArray:function(n){return gl(n,function(e){return e})||[]},only:function(n){if(!ip(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};ut.Component=zo;ut.Fragment=by;ut.Profiler=Ry;ut.PureComponent=ep;ut.StrictMode=Cy;ut.Suspense=Ny;ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=By;ut.act=dv;ut.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=av({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=np.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)uv.call(e,l)&&!hv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:cl,type:n.type,key:r,ref:s,props:i,_owner:o}};ut.createContext=function(n){return n={$$typeof:Ly,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Py,_context:n},n.Consumer=n};ut.createElement=fv;ut.createFactory=function(n){var e=fv.bind(null,n);return e.type=n,e};ut.createRef=function(){return{current:null}};ut.forwardRef=function(n){return{$$typeof:Iy,render:n}};ut.isValidElement=ip;ut.lazy=function(n){return{$$typeof:Uy,_payload:{_status:-1,_result:n},_init:ky}};ut.memo=function(n,e){return{$$typeof:Dy,type:n,compare:e===void 0?null:e}};ut.startTransition=function(n){var e=vc.transition;vc.transition={};try{n()}finally{vc.transition=e}};ut.unstable_act=dv;ut.useCallback=function(n,e){return Gn.current.useCallback(n,e)};ut.useContext=function(n){return Gn.current.useContext(n)};ut.useDebugValue=function(){};ut.useDeferredValue=function(n){return Gn.current.useDeferredValue(n)};ut.useEffect=function(n,e){return Gn.current.useEffect(n,e)};ut.useId=function(){return Gn.current.useId()};ut.useImperativeHandle=function(n,e,t){return Gn.current.useImperativeHandle(n,e,t)};ut.useInsertionEffect=function(n,e){return Gn.current.useInsertionEffect(n,e)};ut.useLayoutEffect=function(n,e){return Gn.current.useLayoutEffect(n,e)};ut.useMemo=function(n,e){return Gn.current.useMemo(n,e)};ut.useReducer=function(n,e,t){return Gn.current.useReducer(n,e,t)};ut.useRef=function(n){return Gn.current.useRef(n)};ut.useState=function(n){return Gn.current.useState(n)};ut.useSyncExternalStore=function(n,e,t){return Gn.current.useSyncExternalStore(n,e,t)};ut.useTransition=function(){return Gn.current.useTransition()};ut.version="18.3.1";sv.exports=ut;var Ma=sv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hy=Ma,Gy=Symbol.for("react.element"),Vy=Symbol.for("react.fragment"),Wy=Object.prototype.hasOwnProperty,Xy=Hy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Yy={key:!0,ref:!0,__self:!0,__source:!0};function pv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Wy.call(e,i)&&!Yy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Gy,type:n,key:s,ref:o,props:r,_owner:Xy.current}}Su.Fragment=Vy;Su.jsx=pv;Su.jsxs=pv;rv.exports=Su;var mv=rv.exports;const $y="arcade-sdk",qy="arcade-host",gv=2,lf=/^[a-z][a-z0-9-]{1,23}$/,vv=4096;let xc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Rm=!1,cf=new Set,uf="",hf=null,Sa=!1,ff=null,ha=!1,_c="",fa=null;function os(n){window.parent!==window&&window.parent.postMessage({ns:$y,v:gv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==qy||e.v!==gv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(cf=new Set(e.owned.filter(t=>typeof t=="string"&&lf.test(t))),typeof e.saved=="string"&&e.saved.length<=vv&&(uf=e.saved),ha=e.store===!0,_c=typeof e.coin=="string"&&lf.test(e.coin)?e.coin:"",fa==null||fa(),fa=null):e.type==="continue"&&Sa&&hf?(Sa=!1,hf()):e.type==="pause"&&ff&&ff())});function Ky(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);fa=()=>{window.clearTimeout(t),e()},os({type:"hello"})})}const En={ready(){Rm||(Rm=!0,os({type:"ready"}))},gameplayStart(){Sa=!1,os({type:"gameplayStart"})},gameOver(n,e){Sa=!e,os({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){xc=n},owns(n){return cf.has(n)},setOwnedForPreview(n){cf=new Set(n.filter(e=>lf.test(e)))},onContinue(n){hf=n},onPause(n){ff=n},hasStore(){return ha},hasContinue(){return ha&&_c!==""},openStore(){ha&&os({type:"store"})},offerContinue(){ha&&_c&&Sa&&os({type:"store",item:_c})},loadSaved(){return uf},save(n){n.length>vv||(uf=n,os({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...xc,stats:{...xc.stats},camera:[...xc.camera]}),writable:!1,configurable:!1});var xv={exports:{}},li={},_v={exports:{}},yv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(R,P){var V=R.length;R.push(P);e:for(;0<V;){var Z=V-1>>>1,ge=R[Z];if(0<r(ge,P))R[Z]=P,R[V]=ge,V=Z;else break e}}function t(R){return R.length===0?null:R[0]}function i(R){if(R.length===0)return null;var P=R[0],V=R.pop();if(V!==P){R[0]=V;e:for(var Z=0,ge=R.length,Ue=ge>>>1;Z<Ue;){var ee=2*(Z+1)-1,de=R[ee],Te=ee+1,ve=R[Te];if(0>r(de,V))Te<ge&&0>r(ve,de)?(R[Z]=ve,R[Te]=V,Z=Te):(R[Z]=de,R[ee]=V,Z=ee);else if(Te<ge&&0>r(ve,V))R[Z]=ve,R[Te]=V,Z=Te;else break e}}return P}function r(R,P){var V=R.sortIndex-P.sortIndex;return V!==0?V:R.id-P.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,p=null,f=3,m=!1,g=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(R){for(var P=t(c);P!==null;){if(P.callback===null)i(c);else if(P.startTime<=R)i(c),P.sortIndex=P.expirationTime,e(l,P);else break;P=t(c)}}function y(R){if(M=!1,_(R),!g)if(t(l)!==null)g=!0,J(T);else{var P=t(c);P!==null&&B(y,P.startTime-R)}}function T(R,P){g=!1,M&&(M=!1,h(S),S=-1),m=!0;var V=f;try{for(_(P),p=t(l);p!==null&&(!(p.expirationTime>P)||R&&!L());){var Z=p.callback;if(typeof Z=="function"){p.callback=null,f=p.priorityLevel;var ge=Z(p.expirationTime<=P);P=n.unstable_now(),typeof ge=="function"?p.callback=ge:p===t(l)&&i(l),_(P)}else i(l);p=t(l)}if(p!==null)var Ue=!0;else{var ee=t(c);ee!==null&&B(y,ee.startTime-P),Ue=!1}return Ue}finally{p=null,f=V,m=!1}}var A=!1,x=null,S=-1,I=5,C=-1;function L(){return!(n.unstable_now()-C<I)}function G(){if(x!==null){var R=n.unstable_now();C=R;var P=!0;try{P=x(!0,R)}finally{P?Y():(A=!1,x=null)}}else A=!1}var Y;if(typeof d=="function")Y=function(){d(G)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,$=F.port2;F.port1.onmessage=G,Y=function(){$.postMessage(null)}}else Y=function(){v(G,0)};function J(R){x=R,A||(A=!0,Y())}function B(R,P){S=v(function(){R(n.unstable_now())},P)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(R){R.callback=null},n.unstable_continueExecution=function(){g||m||(g=!0,J(T))},n.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<R?Math.floor(1e3/R):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(R){switch(f){case 1:case 2:case 3:var P=3;break;default:P=f}var V=f;f=P;try{return R()}finally{f=V}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(R,P){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var V=f;f=R;try{return P()}finally{f=V}},n.unstable_scheduleCallback=function(R,P,V){var Z=n.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?Z+V:Z):V=Z,R){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=V+ge,R={id:u++,callback:P,priorityLevel:R,startTime:V,expirationTime:ge,sortIndex:-1},V>Z?(R.sortIndex=V,e(c,R),t(l)===null&&R===t(c)&&(M?(h(S),S=-1):M=!0,B(y,V-Z))):(R.sortIndex=ge,e(l,R),g||m||(g=!0,J(T))),R},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(R){var P=f;return function(){var V=f;f=P;try{return R.apply(this,arguments)}finally{f=V}}}})(yv);_v.exports=yv;var Zy=_v.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jy=Ma,ai=Zy;function Se(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Mv=new Set,Oa={};function Ts(n,e){Eo(n,e),Eo(n+"Capture",e)}function Eo(n,e){for(Oa[n]=e,n=0;n<e.length;n++)Mv.add(e[n])}var fr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=Object.prototype.hasOwnProperty,Qy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Pm={},Lm={};function jy(n){return df.call(Lm,n)?!0:df.call(Pm,n)?!1:Qy.test(n)?Lm[n]=!0:(Pm[n]=!0,!1)}function eM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function tM(n,e,t,i){if(e===null||typeof e>"u"||eM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Vn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var _n={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_n[n]=new Vn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];_n[e]=new Vn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){_n[n]=new Vn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_n[n]=new Vn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_n[n]=new Vn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){_n[n]=new Vn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){_n[n]=new Vn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){_n[n]=new Vn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){_n[n]=new Vn(n,5,!1,n.toLowerCase(),null,!1,!1)});var rp=/[\-:]([a-z])/g;function sp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(rp,sp);_n[e]=new Vn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(rp,sp);_n[e]=new Vn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(rp,sp);_n[e]=new Vn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){_n[n]=new Vn(n,1,!1,n.toLowerCase(),null,!1,!1)});_n.xlinkHref=new Vn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){_n[n]=new Vn(n,1,!1,n.toLowerCase(),null,!0,!0)});function op(n,e,t,i){var r=_n.hasOwnProperty(e)?_n[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(tM(e,t,r,i)&&(t=null),i||r===null?jy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var vr=Jy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,vl=Symbol.for("react.element"),no=Symbol.for("react.portal"),io=Symbol.for("react.fragment"),ap=Symbol.for("react.strict_mode"),pf=Symbol.for("react.profiler"),Sv=Symbol.for("react.provider"),wv=Symbol.for("react.context"),lp=Symbol.for("react.forward_ref"),mf=Symbol.for("react.suspense"),gf=Symbol.for("react.suspense_list"),cp=Symbol.for("react.memo"),Ar=Symbol.for("react.lazy"),Ev=Symbol.for("react.offscreen"),Im=Symbol.iterator;function $o(n){return n===null||typeof n!="object"?null:(n=Im&&n[Im]||n["@@iterator"],typeof n=="function"?n:null)}var Kt=Object.assign,Xu;function da(n){if(Xu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Xu=e&&e[1]||""}return`
`+Xu+n}var Yu=!1;function $u(n,e){if(!n||Yu)return"";Yu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Yu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?da(n):""}function nM(n){switch(n.tag){case 5:return da(n.type);case 16:return da("Lazy");case 13:return da("Suspense");case 19:return da("SuspenseList");case 0:case 2:case 15:return n=$u(n.type,!1),n;case 11:return n=$u(n.type.render,!1),n;case 1:return n=$u(n.type,!0),n;default:return""}}function vf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case io:return"Fragment";case no:return"Portal";case pf:return"Profiler";case ap:return"StrictMode";case mf:return"Suspense";case gf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case wv:return(n.displayName||"Context")+".Consumer";case Sv:return(n._context.displayName||"Context")+".Provider";case lp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case cp:return e=n.displayName||null,e!==null?e:vf(n.type)||"Memo";case Ar:e=n._payload,n=n._init;try{return vf(n(e))}catch{}}return null}function iM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return vf(e);case 8:return e===ap?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Xr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Tv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function rM(n){var e=Tv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function xl(n){n._valueTracker||(n._valueTracker=rM(n))}function Av(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Tv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Bc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function xf(n,e){var t=e.checked;return Kt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Nm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Xr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function bv(n,e){e=e.checked,e!=null&&op(n,"checked",e,!1)}function _f(n,e){bv(n,e);var t=Xr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?yf(n,e.type,t):e.hasOwnProperty("defaultValue")&&yf(n,e.type,Xr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Dm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function yf(n,e,t){(e!=="number"||Bc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var pa=Array.isArray;function vo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Xr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Mf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Se(91));return Kt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Um(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Se(92));if(pa(t)){if(1<t.length)throw Error(Se(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Xr(t)}}function Cv(n,e){var t=Xr(e.value),i=Xr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Fm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Rv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Sf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Rv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var _l,Pv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(_l=_l||document.createElement("div"),_l.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=_l.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function za(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var wa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},sM=["Webkit","ms","Moz","O"];Object.keys(wa).forEach(function(n){sM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),wa[e]=wa[n]})});function Lv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||wa.hasOwnProperty(n)&&wa[n]?(""+e).trim():e+"px"}function Iv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Lv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var oM=Kt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wf(n,e){if(e){if(oM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Se(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Se(62))}}function Ef(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tf=null;function up(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Af=null,xo=null,_o=null;function Om(n){if(n=fl(n)){if(typeof Af!="function")throw Error(Se(280));var e=n.stateNode;e&&(e=bu(e),Af(n.stateNode,n.type,e))}}function Nv(n){xo?_o?_o.push(n):_o=[n]:xo=n}function Dv(){if(xo){var n=xo,e=_o;if(_o=xo=null,Om(n),e)for(n=0;n<e.length;n++)Om(e[n])}}function Uv(n,e){return n(e)}function Fv(){}var qu=!1;function Ov(n,e,t){if(qu)return n(e,t);qu=!0;try{return Uv(n,e,t)}finally{qu=!1,(xo!==null||_o!==null)&&(Fv(),Dv())}}function ka(n,e){var t=n.stateNode;if(t===null)return null;var i=bu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Se(231,e,typeof t));return t}var bf=!1;if(fr)try{var qo={};Object.defineProperty(qo,"passive",{get:function(){bf=!0}}),window.addEventListener("test",qo,qo),window.removeEventListener("test",qo,qo)}catch{bf=!1}function aM(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Ea=!1,Hc=null,Gc=!1,Cf=null,lM={onError:function(n){Ea=!0,Hc=n}};function cM(n,e,t,i,r,s,o,a,l){Ea=!1,Hc=null,aM.apply(lM,arguments)}function uM(n,e,t,i,r,s,o,a,l){if(cM.apply(this,arguments),Ea){if(Ea){var c=Hc;Ea=!1,Hc=null}else throw Error(Se(198));Gc||(Gc=!0,Cf=c)}}function As(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function zv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function zm(n){if(As(n)!==n)throw Error(Se(188))}function hM(n){var e=n.alternate;if(!e){if(e=As(n),e===null)throw Error(Se(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return zm(r),n;if(s===i)return zm(r),e;s=s.sibling}throw Error(Se(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Se(189))}}if(t.alternate!==i)throw Error(Se(190))}if(t.tag!==3)throw Error(Se(188));return t.stateNode.current===t?n:e}function kv(n){return n=hM(n),n!==null?Bv(n):null}function Bv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Bv(n);if(e!==null)return e;n=n.sibling}return null}var Hv=ai.unstable_scheduleCallback,km=ai.unstable_cancelCallback,fM=ai.unstable_shouldYield,dM=ai.unstable_requestPaint,jt=ai.unstable_now,pM=ai.unstable_getCurrentPriorityLevel,hp=ai.unstable_ImmediatePriority,Gv=ai.unstable_UserBlockingPriority,Vc=ai.unstable_NormalPriority,mM=ai.unstable_LowPriority,Vv=ai.unstable_IdlePriority,wu=null,Wi=null;function gM(n){if(Wi&&typeof Wi.onCommitFiberRoot=="function")try{Wi.onCommitFiberRoot(wu,n,void 0,(n.current.flags&128)===128)}catch{}}var Ni=Math.clz32?Math.clz32:_M,vM=Math.log,xM=Math.LN2;function _M(n){return n>>>=0,n===0?32:31-(vM(n)/xM|0)|0}var yl=64,Ml=4194304;function ma(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Wc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ma(a):(s&=o,s!==0&&(i=ma(s)))}else o=t&~r,o!==0?i=ma(o):s!==0&&(i=ma(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ni(e),r=1<<t,i|=n[t],e&=~r;return i}function yM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function MM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ni(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=yM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Rf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Wv(){var n=yl;return yl<<=1,!(yl&4194240)&&(yl=64),n}function Ku(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ul(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ni(e),n[e]=t}function SM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ni(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function fp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ni(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Rt=0;function Xv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Yv,dp,$v,qv,Kv,Pf=!1,Sl=[],Or=null,zr=null,kr=null,Ba=new Map,Ha=new Map,Rr=[],wM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Bm(n,e){switch(n){case"focusin":case"focusout":Or=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":kr=null;break;case"pointerover":case"pointerout":Ba.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ha.delete(e.pointerId)}}function Ko(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=fl(e),e!==null&&dp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function EM(n,e,t,i,r){switch(e){case"focusin":return Or=Ko(Or,n,e,t,i,r),!0;case"dragenter":return zr=Ko(zr,n,e,t,i,r),!0;case"mouseover":return kr=Ko(kr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ba.set(s,Ko(Ba.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ha.set(s,Ko(Ha.get(s)||null,n,e,t,i,r)),!0}return!1}function Zv(n){var e=cs(n.target);if(e!==null){var t=As(e);if(t!==null){if(e=t.tag,e===13){if(e=zv(t),e!==null){n.blockedOn=e,Kv(n.priority,function(){$v(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function yc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Lf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Tf=i,t.target.dispatchEvent(i),Tf=null}else return e=fl(t),e!==null&&dp(e),n.blockedOn=t,!1;e.shift()}return!0}function Hm(n,e,t){yc(n)&&t.delete(e)}function TM(){Pf=!1,Or!==null&&yc(Or)&&(Or=null),zr!==null&&yc(zr)&&(zr=null),kr!==null&&yc(kr)&&(kr=null),Ba.forEach(Hm),Ha.forEach(Hm)}function Zo(n,e){n.blockedOn===e&&(n.blockedOn=null,Pf||(Pf=!0,ai.unstable_scheduleCallback(ai.unstable_NormalPriority,TM)))}function Ga(n){function e(r){return Zo(r,n)}if(0<Sl.length){Zo(Sl[0],n);for(var t=1;t<Sl.length;t++){var i=Sl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Or!==null&&Zo(Or,n),zr!==null&&Zo(zr,n),kr!==null&&Zo(kr,n),Ba.forEach(e),Ha.forEach(e),t=0;t<Rr.length;t++)i=Rr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Rr.length&&(t=Rr[0],t.blockedOn===null);)Zv(t),t.blockedOn===null&&Rr.shift()}var yo=vr.ReactCurrentBatchConfig,Xc=!0;function AM(n,e,t,i){var r=Rt,s=yo.transition;yo.transition=null;try{Rt=1,pp(n,e,t,i)}finally{Rt=r,yo.transition=s}}function bM(n,e,t,i){var r=Rt,s=yo.transition;yo.transition=null;try{Rt=4,pp(n,e,t,i)}finally{Rt=r,yo.transition=s}}function pp(n,e,t,i){if(Xc){var r=Lf(n,e,t,i);if(r===null)sh(n,e,i,Yc,t),Bm(n,i);else if(EM(r,n,e,t,i))i.stopPropagation();else if(Bm(n,i),e&4&&-1<wM.indexOf(n)){for(;r!==null;){var s=fl(r);if(s!==null&&Yv(s),s=Lf(n,e,t,i),s===null&&sh(n,e,i,Yc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else sh(n,e,i,null,t)}}var Yc=null;function Lf(n,e,t,i){if(Yc=null,n=up(i),n=cs(n),n!==null)if(e=As(n),e===null)n=null;else if(t=e.tag,t===13){if(n=zv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Yc=n,null}function Jv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(pM()){case hp:return 1;case Gv:return 4;case Vc:case mM:return 16;case Vv:return 536870912;default:return 16}default:return 16}}var Ir=null,mp=null,Mc=null;function Qv(){if(Mc)return Mc;var n,e=mp,t=e.length,i,r="value"in Ir?Ir.value:Ir.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Mc=r.slice(n,1<i?1-i:void 0)}function Sc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function wl(){return!0}function Gm(){return!1}function ci(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?wl:Gm,this.isPropagationStopped=Gm,this}return Kt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),e}var ko={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gp=ci(ko),hl=Kt({},ko,{view:0,detail:0}),CM=ci(hl),Zu,Ju,Jo,Eu=Kt({},hl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Jo&&(Jo&&n.type==="mousemove"?(Zu=n.screenX-Jo.screenX,Ju=n.screenY-Jo.screenY):Ju=Zu=0,Jo=n),Zu)},movementY:function(n){return"movementY"in n?n.movementY:Ju}}),Vm=ci(Eu),RM=Kt({},Eu,{dataTransfer:0}),PM=ci(RM),LM=Kt({},hl,{relatedTarget:0}),Qu=ci(LM),IM=Kt({},ko,{animationName:0,elapsedTime:0,pseudoElement:0}),NM=ci(IM),DM=Kt({},ko,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),UM=ci(DM),FM=Kt({},ko,{data:0}),Wm=ci(FM),OM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function BM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=kM[n])?!!e[n]:!1}function vp(){return BM}var HM=Kt({},hl,{key:function(n){if(n.key){var e=OM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Sc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?zM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vp,charCode:function(n){return n.type==="keypress"?Sc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Sc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),GM=ci(HM),VM=Kt({},Eu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=ci(VM),WM=Kt({},hl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vp}),XM=ci(WM),YM=Kt({},ko,{propertyName:0,elapsedTime:0,pseudoElement:0}),$M=ci(YM),qM=Kt({},Eu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),KM=ci(qM),ZM=[9,13,27,32],xp=fr&&"CompositionEvent"in window,Ta=null;fr&&"documentMode"in document&&(Ta=document.documentMode);var JM=fr&&"TextEvent"in window&&!Ta,jv=fr&&(!xp||Ta&&8<Ta&&11>=Ta),Ym=" ",$m=!1;function ex(n,e){switch(n){case"keyup":return ZM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function tx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ro=!1;function QM(n,e){switch(n){case"compositionend":return tx(e);case"keypress":return e.which!==32?null:($m=!0,Ym);case"textInput":return n=e.data,n===Ym&&$m?null:n;default:return null}}function jM(n,e){if(ro)return n==="compositionend"||!xp&&ex(n,e)?(n=Qv(),Mc=mp=Ir=null,ro=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return jv&&e.locale!=="ko"?null:e.data;default:return null}}var eS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!eS[n.type]:e==="textarea"}function nx(n,e,t,i){Nv(i),e=$c(e,"onChange"),0<e.length&&(t=new gp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Aa=null,Va=null;function tS(n){dx(n,0)}function Tu(n){var e=ao(n);if(Av(e))return n}function nS(n,e){if(n==="change")return e}var ix=!1;if(fr){var ju;if(fr){var eh="oninput"in document;if(!eh){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),eh=typeof Km.oninput=="function"}ju=eh}else ju=!1;ix=ju&&(!document.documentMode||9<document.documentMode)}function Zm(){Aa&&(Aa.detachEvent("onpropertychange",rx),Va=Aa=null)}function rx(n){if(n.propertyName==="value"&&Tu(Va)){var e=[];nx(e,Va,n,up(n)),Ov(tS,e)}}function iS(n,e,t){n==="focusin"?(Zm(),Aa=e,Va=t,Aa.attachEvent("onpropertychange",rx)):n==="focusout"&&Zm()}function rS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Tu(Va)}function sS(n,e){if(n==="click")return Tu(e)}function oS(n,e){if(n==="input"||n==="change")return Tu(e)}function aS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ui=typeof Object.is=="function"?Object.is:aS;function Wa(n,e){if(Ui(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!df.call(e,r)||!Ui(n[r],e[r]))return!1}return!0}function Jm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Qm(n,e){var t=Jm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Jm(t)}}function sx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?sx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function ox(){for(var n=window,e=Bc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Bc(n.document)}return e}function _p(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function lS(n){var e=ox(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&sx(t.ownerDocument.documentElement,t)){if(i!==null&&_p(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Qm(t,s);var o=Qm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var cS=fr&&"documentMode"in document&&11>=document.documentMode,so=null,If=null,ba=null,Nf=!1;function jm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Nf||so==null||so!==Bc(i)||(i=so,"selectionStart"in i&&_p(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ba&&Wa(ba,i)||(ba=i,i=$c(If,"onSelect"),0<i.length&&(e=new gp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=so)))}function El(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var oo={animationend:El("Animation","AnimationEnd"),animationiteration:El("Animation","AnimationIteration"),animationstart:El("Animation","AnimationStart"),transitionend:El("Transition","TransitionEnd")},th={},ax={};fr&&(ax=document.createElement("div").style,"AnimationEvent"in window||(delete oo.animationend.animation,delete oo.animationiteration.animation,delete oo.animationstart.animation),"TransitionEvent"in window||delete oo.transitionend.transition);function Au(n){if(th[n])return th[n];if(!oo[n])return n;var e=oo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in ax)return th[n]=e[t];return n}var lx=Au("animationend"),cx=Au("animationiteration"),ux=Au("animationstart"),hx=Au("transitionend"),fx=new Map,e0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(n,e){fx.set(n,e),Ts(e,[n])}for(var nh=0;nh<e0.length;nh++){var ih=e0[nh],uS=ih.toLowerCase(),hS=ih[0].toUpperCase()+ih.slice(1);qr(uS,"on"+hS)}qr(lx,"onAnimationEnd");qr(cx,"onAnimationIteration");qr(ux,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(hx,"onTransitionEnd");Eo("onMouseEnter",["mouseout","mouseover"]);Eo("onMouseLeave",["mouseout","mouseover"]);Eo("onPointerEnter",["pointerout","pointerover"]);Eo("onPointerLeave",["pointerout","pointerover"]);Ts("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ts("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ts("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ts("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ga));function t0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,uM(i,e,void 0,n),n.currentTarget=null}function dx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;t0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;t0(r,a,c),s=l}}}if(Gc)throw n=Cf,Gc=!1,Cf=null,n}function zt(n,e){var t=e[zf];t===void 0&&(t=e[zf]=new Set);var i=n+"__bubble";t.has(i)||(px(e,n,2,!1),t.add(i))}function rh(n,e,t){var i=0;e&&(i|=4),px(t,n,i,e)}var Tl="_reactListening"+Math.random().toString(36).slice(2);function Xa(n){if(!n[Tl]){n[Tl]=!0,Mv.forEach(function(t){t!=="selectionchange"&&(fS.has(t)||rh(t,!1,n),rh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Tl]||(e[Tl]=!0,rh("selectionchange",!1,e))}}function px(n,e,t,i){switch(Jv(e)){case 1:var r=AM;break;case 4:r=bM;break;default:r=pp}t=r.bind(null,e,t,n),r=void 0,!bf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function sh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=cs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Ov(function(){var c=s,u=up(t),p=[];e:{var f=fx.get(n);if(f!==void 0){var m=gp,g=n;switch(n){case"keypress":if(Sc(t)===0)break e;case"keydown":case"keyup":m=GM;break;case"focusin":g="focus",m=Qu;break;case"focusout":g="blur",m=Qu;break;case"beforeblur":case"afterblur":m=Qu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=PM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=XM;break;case lx:case cx:case ux:m=NM;break;case hx:m=$M;break;case"scroll":m=CM;break;case"wheel":m=KM;break;case"copy":case"cut":case"paste":m=UM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Xm}var M=(e&4)!==0,v=!M&&n==="scroll",h=M?f!==null?f+"Capture":null:f;M=[];for(var d=c,_;d!==null;){_=d;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,h!==null&&(y=ka(d,h),y!=null&&M.push(Ya(d,y,_)))),v)break;d=d.return}0<M.length&&(f=new m(f,g,null,t,u),p.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",m=n==="mouseout"||n==="pointerout",f&&t!==Tf&&(g=t.relatedTarget||t.fromElement)&&(cs(g)||g[dr]))break e;if((m||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,m?(g=t.relatedTarget||t.toElement,m=c,g=g?cs(g):null,g!==null&&(v=As(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(m=null,g=c),m!==g)){if(M=Vm,y="onMouseLeave",h="onMouseEnter",d="mouse",(n==="pointerout"||n==="pointerover")&&(M=Xm,y="onPointerLeave",h="onPointerEnter",d="pointer"),v=m==null?f:ao(m),_=g==null?f:ao(g),f=new M(y,d+"leave",m,t,u),f.target=v,f.relatedTarget=_,y=null,cs(u)===c&&(M=new M(h,d+"enter",g,t,u),M.target=_,M.relatedTarget=v,y=M),v=y,m&&g)t:{for(M=m,h=g,d=0,_=M;_;_=Fs(_))d++;for(_=0,y=h;y;y=Fs(y))_++;for(;0<d-_;)M=Fs(M),d--;for(;0<_-d;)h=Fs(h),_--;for(;d--;){if(M===h||h!==null&&M===h.alternate)break t;M=Fs(M),h=Fs(h)}M=null}else M=null;m!==null&&n0(p,f,m,M,!1),g!==null&&v!==null&&n0(p,v,g,M,!0)}}e:{if(f=c?ao(c):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var T=nS;else if(qm(f))if(ix)T=oS;else{T=rS;var A=iS}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(T=sS);if(T&&(T=T(n,c))){nx(p,T,t,u);break e}A&&A(n,f,c),n==="focusout"&&(A=f._wrapperState)&&A.controlled&&f.type==="number"&&yf(f,"number",f.value)}switch(A=c?ao(c):window,n){case"focusin":(qm(A)||A.contentEditable==="true")&&(so=A,If=c,ba=null);break;case"focusout":ba=If=so=null;break;case"mousedown":Nf=!0;break;case"contextmenu":case"mouseup":case"dragend":Nf=!1,jm(p,t,u);break;case"selectionchange":if(cS)break;case"keydown":case"keyup":jm(p,t,u)}var x;if(xp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else ro?ex(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(jv&&t.locale!=="ko"&&(ro||S!=="onCompositionStart"?S==="onCompositionEnd"&&ro&&(x=Qv()):(Ir=u,mp="value"in Ir?Ir.value:Ir.textContent,ro=!0)),A=$c(c,S),0<A.length&&(S=new Wm(S,n,null,t,u),p.push({event:S,listeners:A}),x?S.data=x:(x=tx(t),x!==null&&(S.data=x)))),(x=JM?QM(n,t):jM(n,t))&&(c=$c(c,"onBeforeInput"),0<c.length&&(u=new Wm("onBeforeInput","beforeinput",null,t,u),p.push({event:u,listeners:c}),u.data=x))}dx(p,e)})}function Ya(n,e,t){return{instance:n,listener:e,currentTarget:t}}function $c(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ka(n,t),s!=null&&i.unshift(Ya(n,s,r)),s=ka(n,e),s!=null&&i.push(Ya(n,s,r))),n=n.return}return i}function Fs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function n0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ka(t,s),l!=null&&o.unshift(Ya(t,l,a))):r||(l=ka(t,s),l!=null&&o.push(Ya(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var dS=/\r\n?/g,pS=/\u0000|\uFFFD/g;function i0(n){return(typeof n=="string"?n:""+n).replace(dS,`
`).replace(pS,"")}function Al(n,e,t){if(e=i0(e),i0(n)!==e&&t)throw Error(Se(425))}function qc(){}var Df=null,Uf=null;function Ff(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Of=typeof setTimeout=="function"?setTimeout:void 0,mS=typeof clearTimeout=="function"?clearTimeout:void 0,r0=typeof Promise=="function"?Promise:void 0,gS=typeof queueMicrotask=="function"?queueMicrotask:typeof r0<"u"?function(n){return r0.resolve(null).then(n).catch(vS)}:Of;function vS(n){setTimeout(function(){throw n})}function oh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ga(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ga(e)}function Br(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function s0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Bo=Math.random().toString(36).slice(2),Gi="__reactFiber$"+Bo,$a="__reactProps$"+Bo,dr="__reactContainer$"+Bo,zf="__reactEvents$"+Bo,xS="__reactListeners$"+Bo,_S="__reactHandles$"+Bo;function cs(n){var e=n[Gi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[dr]||t[Gi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=s0(n);n!==null;){if(t=n[Gi])return t;n=s0(n)}return e}n=t,t=n.parentNode}return null}function fl(n){return n=n[Gi]||n[dr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ao(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Se(33))}function bu(n){return n[$a]||null}var kf=[],lo=-1;function Kr(n){return{current:n}}function Ht(n){0>lo||(n.current=kf[lo],kf[lo]=null,lo--)}function Ot(n,e){lo++,kf[lo]=n.current,n.current=e}var Yr={},Ln=Kr(Yr),Zn=Kr(!1),gs=Yr;function To(n,e){var t=n.type.contextTypes;if(!t)return Yr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Jn(n){return n=n.childContextTypes,n!=null}function Kc(){Ht(Zn),Ht(Ln)}function o0(n,e,t){if(Ln.current!==Yr)throw Error(Se(168));Ot(Ln,e),Ot(Zn,t)}function mx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Se(108,iM(n)||"Unknown",r));return Kt({},t,i)}function Zc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Yr,gs=Ln.current,Ot(Ln,n),Ot(Zn,Zn.current),!0}function a0(n,e,t){var i=n.stateNode;if(!i)throw Error(Se(169));t?(n=mx(n,e,gs),i.__reactInternalMemoizedMergedChildContext=n,Ht(Zn),Ht(Ln),Ot(Ln,n)):Ht(Zn),Ot(Zn,t)}var nr=null,Cu=!1,ah=!1;function gx(n){nr===null?nr=[n]:nr.push(n)}function yS(n){Cu=!0,gx(n)}function Zr(){if(!ah&&nr!==null){ah=!0;var n=0,e=Rt;try{var t=nr;for(Rt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}nr=null,Cu=!1}catch(r){throw nr!==null&&(nr=nr.slice(n+1)),Hv(hp,Zr),r}finally{Rt=e,ah=!1}}return null}var co=[],uo=0,Jc=null,Qc=0,hi=[],fi=0,vs=null,rr=1,sr="";function as(n,e){co[uo++]=Qc,co[uo++]=Jc,Jc=n,Qc=e}function vx(n,e,t){hi[fi++]=rr,hi[fi++]=sr,hi[fi++]=vs,vs=n;var i=rr;n=sr;var r=32-Ni(i)-1;i&=~(1<<r),t+=1;var s=32-Ni(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,rr=1<<32-Ni(e)+r|t<<r|i,sr=s+n}else rr=1<<s|t<<r|i,sr=n}function yp(n){n.return!==null&&(as(n,1),vx(n,1,0))}function Mp(n){for(;n===Jc;)Jc=co[--uo],co[uo]=null,Qc=co[--uo],co[uo]=null;for(;n===vs;)vs=hi[--fi],hi[fi]=null,sr=hi[--fi],hi[fi]=null,rr=hi[--fi],hi[fi]=null}var oi=null,si=null,Vt=!1,Pi=null;function xx(n,e){var t=gi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function l0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,oi=n,si=Br(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,oi=n,si=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=vs!==null?{id:rr,overflow:sr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=gi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,oi=n,si=null,!0):!1;default:return!1}}function Bf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Hf(n){if(Vt){var e=si;if(e){var t=e;if(!l0(n,e)){if(Bf(n))throw Error(Se(418));e=Br(t.nextSibling);var i=oi;e&&l0(n,e)?xx(i,t):(n.flags=n.flags&-4097|2,Vt=!1,oi=n)}}else{if(Bf(n))throw Error(Se(418));n.flags=n.flags&-4097|2,Vt=!1,oi=n}}}function c0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;oi=n}function bl(n){if(n!==oi)return!1;if(!Vt)return c0(n),Vt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Ff(n.type,n.memoizedProps)),e&&(e=si)){if(Bf(n))throw _x(),Error(Se(418));for(;e;)xx(n,e),e=Br(e.nextSibling)}if(c0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Se(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){si=Br(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}si=null}}else si=oi?Br(n.stateNode.nextSibling):null;return!0}function _x(){for(var n=si;n;)n=Br(n.nextSibling)}function Ao(){si=oi=null,Vt=!1}function Sp(n){Pi===null?Pi=[n]:Pi.push(n)}var MS=vr.ReactCurrentBatchConfig;function Qo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Se(309));var i=t.stateNode}if(!i)throw Error(Se(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Se(284));if(!t._owner)throw Error(Se(290,n))}return n}function Cl(n,e){throw n=Object.prototype.toString.call(e),Error(Se(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function u0(n){var e=n._init;return e(n._payload)}function yx(n){function e(h,d){if(n){var _=h.deletions;_===null?(h.deletions=[d],h.flags|=16):_.push(d)}}function t(h,d){if(!n)return null;for(;d!==null;)e(h,d),d=d.sibling;return null}function i(h,d){for(h=new Map;d!==null;)d.key!==null?h.set(d.key,d):h.set(d.index,d),d=d.sibling;return h}function r(h,d){return h=Wr(h,d),h.index=0,h.sibling=null,h}function s(h,d,_){return h.index=_,n?(_=h.alternate,_!==null?(_=_.index,_<d?(h.flags|=2,d):_):(h.flags|=2,d)):(h.flags|=1048576,d)}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function a(h,d,_,y){return d===null||d.tag!==6?(d=ph(_,h.mode,y),d.return=h,d):(d=r(d,_),d.return=h,d)}function l(h,d,_,y){var T=_.type;return T===io?u(h,d,_.props.children,y,_.key):d!==null&&(d.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ar&&u0(T)===d.type)?(y=r(d,_.props),y.ref=Qo(h,d,_),y.return=h,y):(y=Rc(_.type,_.key,_.props,null,h.mode,y),y.ref=Qo(h,d,_),y.return=h,y)}function c(h,d,_,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==_.containerInfo||d.stateNode.implementation!==_.implementation?(d=mh(_,h.mode,y),d.return=h,d):(d=r(d,_.children||[]),d.return=h,d)}function u(h,d,_,y,T){return d===null||d.tag!==7?(d=ps(_,h.mode,y,T),d.return=h,d):(d=r(d,_),d.return=h,d)}function p(h,d,_){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ph(""+d,h.mode,_),d.return=h,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case vl:return _=Rc(d.type,d.key,d.props,null,h.mode,_),_.ref=Qo(h,null,d),_.return=h,_;case no:return d=mh(d,h.mode,_),d.return=h,d;case Ar:var y=d._init;return p(h,y(d._payload),_)}if(pa(d)||$o(d))return d=ps(d,h.mode,_,null),d.return=h,d;Cl(h,d)}return null}function f(h,d,_,y){var T=d!==null?d.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return T!==null?null:a(h,d,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case vl:return _.key===T?l(h,d,_,y):null;case no:return _.key===T?c(h,d,_,y):null;case Ar:return T=_._init,f(h,d,T(_._payload),y)}if(pa(_)||$o(_))return T!==null?null:u(h,d,_,y,null);Cl(h,_)}return null}function m(h,d,_,y,T){if(typeof y=="string"&&y!==""||typeof y=="number")return h=h.get(_)||null,a(d,h,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case vl:return h=h.get(y.key===null?_:y.key)||null,l(d,h,y,T);case no:return h=h.get(y.key===null?_:y.key)||null,c(d,h,y,T);case Ar:var A=y._init;return m(h,d,_,A(y._payload),T)}if(pa(y)||$o(y))return h=h.get(_)||null,u(d,h,y,T,null);Cl(d,y)}return null}function g(h,d,_,y){for(var T=null,A=null,x=d,S=d=0,I=null;x!==null&&S<_.length;S++){x.index>S?(I=x,x=null):I=x.sibling;var C=f(h,x,_[S],y);if(C===null){x===null&&(x=I);break}n&&x&&C.alternate===null&&e(h,x),d=s(C,d,S),A===null?T=C:A.sibling=C,A=C,x=I}if(S===_.length)return t(h,x),Vt&&as(h,S),T;if(x===null){for(;S<_.length;S++)x=p(h,_[S],y),x!==null&&(d=s(x,d,S),A===null?T=x:A.sibling=x,A=x);return Vt&&as(h,S),T}for(x=i(h,x);S<_.length;S++)I=m(x,h,S,_[S],y),I!==null&&(n&&I.alternate!==null&&x.delete(I.key===null?S:I.key),d=s(I,d,S),A===null?T=I:A.sibling=I,A=I);return n&&x.forEach(function(L){return e(h,L)}),Vt&&as(h,S),T}function M(h,d,_,y){var T=$o(_);if(typeof T!="function")throw Error(Se(150));if(_=T.call(_),_==null)throw Error(Se(151));for(var A=T=null,x=d,S=d=0,I=null,C=_.next();x!==null&&!C.done;S++,C=_.next()){x.index>S?(I=x,x=null):I=x.sibling;var L=f(h,x,C.value,y);if(L===null){x===null&&(x=I);break}n&&x&&L.alternate===null&&e(h,x),d=s(L,d,S),A===null?T=L:A.sibling=L,A=L,x=I}if(C.done)return t(h,x),Vt&&as(h,S),T;if(x===null){for(;!C.done;S++,C=_.next())C=p(h,C.value,y),C!==null&&(d=s(C,d,S),A===null?T=C:A.sibling=C,A=C);return Vt&&as(h,S),T}for(x=i(h,x);!C.done;S++,C=_.next())C=m(x,h,S,C.value,y),C!==null&&(n&&C.alternate!==null&&x.delete(C.key===null?S:C.key),d=s(C,d,S),A===null?T=C:A.sibling=C,A=C);return n&&x.forEach(function(G){return e(h,G)}),Vt&&as(h,S),T}function v(h,d,_,y){if(typeof _=="object"&&_!==null&&_.type===io&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case vl:e:{for(var T=_.key,A=d;A!==null;){if(A.key===T){if(T=_.type,T===io){if(A.tag===7){t(h,A.sibling),d=r(A,_.props.children),d.return=h,h=d;break e}}else if(A.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ar&&u0(T)===A.type){t(h,A.sibling),d=r(A,_.props),d.ref=Qo(h,A,_),d.return=h,h=d;break e}t(h,A);break}else e(h,A);A=A.sibling}_.type===io?(d=ps(_.props.children,h.mode,y,_.key),d.return=h,h=d):(y=Rc(_.type,_.key,_.props,null,h.mode,y),y.ref=Qo(h,d,_),y.return=h,h=y)}return o(h);case no:e:{for(A=_.key;d!==null;){if(d.key===A)if(d.tag===4&&d.stateNode.containerInfo===_.containerInfo&&d.stateNode.implementation===_.implementation){t(h,d.sibling),d=r(d,_.children||[]),d.return=h,h=d;break e}else{t(h,d);break}else e(h,d);d=d.sibling}d=mh(_,h.mode,y),d.return=h,h=d}return o(h);case Ar:return A=_._init,v(h,d,A(_._payload),y)}if(pa(_))return g(h,d,_,y);if($o(_))return M(h,d,_,y);Cl(h,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,d!==null&&d.tag===6?(t(h,d.sibling),d=r(d,_),d.return=h,h=d):(t(h,d),d=ph(_,h.mode,y),d.return=h,h=d),o(h)):t(h,d)}return v}var bo=yx(!0),Mx=yx(!1),jc=Kr(null),eu=null,ho=null,wp=null;function Ep(){wp=ho=eu=null}function Tp(n){var e=jc.current;Ht(jc),n._currentValue=e}function Gf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Mo(n,e){eu=n,wp=ho=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&($n=!0),n.firstContext=null)}function _i(n){var e=n._currentValue;if(wp!==n)if(n={context:n,memoizedValue:e,next:null},ho===null){if(eu===null)throw Error(Se(308));ho=n,eu.dependencies={lanes:0,firstContext:n}}else ho=ho.next=n;return e}var us=null;function Ap(n){us===null?us=[n]:us.push(n)}function Sx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Ap(e)):(t.next=r.next,r.next=t),e.interleaved=t,pr(n,i)}function pr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var br=!1;function bp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function wx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function lr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Hr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,xt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,pr(n,t)}return r=i.interleaved,r===null?(e.next=e,Ap(i)):(e.next=r.next,r.next=e),i.interleaved=e,pr(n,t)}function wc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,fp(n,t)}}function h0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function tu(n,e,t,i){var r=n.updateQueue;br=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,m=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,M=a;switch(f=e,m=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){p=g.call(m,p,f);break e}p=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,f=typeof g=="function"?g.call(m,p,f):g,f==null)break e;p=Kt({},p,f);break e;case 2:br=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else m={eventTime:m,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=m,l=p):u=u.next=m,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=p),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=o,n.lanes=o,n.memoizedState=p}}function f0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Se(191,r));r.call(i)}}}var dl={},Xi=Kr(dl),qa=Kr(dl),Ka=Kr(dl);function hs(n){if(n===dl)throw Error(Se(174));return n}function Cp(n,e){switch(Ot(Ka,e),Ot(qa,n),Ot(Xi,dl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Sf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Sf(e,n)}Ht(Xi),Ot(Xi,e)}function Co(){Ht(Xi),Ht(qa),Ht(Ka)}function Ex(n){hs(Ka.current);var e=hs(Xi.current),t=Sf(e,n.type);e!==t&&(Ot(qa,n),Ot(Xi,t))}function Rp(n){qa.current===n&&(Ht(Xi),Ht(qa))}var Xt=Kr(0);function nu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var lh=[];function Pp(){for(var n=0;n<lh.length;n++)lh[n]._workInProgressVersionPrimary=null;lh.length=0}var Ec=vr.ReactCurrentDispatcher,ch=vr.ReactCurrentBatchConfig,xs=0,qt=null,an=null,dn=null,iu=!1,Ca=!1,Za=0,SS=0;function Tn(){throw Error(Se(321))}function Lp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ui(n[t],e[t]))return!1;return!0}function Ip(n,e,t,i,r,s){if(xs=s,qt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ec.current=n===null||n.memoizedState===null?AS:bS,n=t(i,r),Ca){s=0;do{if(Ca=!1,Za=0,25<=s)throw Error(Se(301));s+=1,dn=an=null,e.updateQueue=null,Ec.current=CS,n=t(i,r)}while(Ca)}if(Ec.current=ru,e=an!==null&&an.next!==null,xs=0,dn=an=qt=null,iu=!1,e)throw Error(Se(300));return n}function Np(){var n=Za!==0;return Za=0,n}function ki(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?qt.memoizedState=dn=n:dn=dn.next=n,dn}function yi(){if(an===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=an.next;var e=dn===null?qt.memoizedState:dn.next;if(e!==null)dn=e,an=n;else{if(n===null)throw Error(Se(310));an=n,n={memoizedState:an.memoizedState,baseState:an.baseState,baseQueue:an.baseQueue,queue:an.queue,next:null},dn===null?qt.memoizedState=dn=n:dn=dn.next=n}return dn}function Ja(n,e){return typeof e=="function"?e(n):e}function uh(n){var e=yi(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=an,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((xs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var p={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=p,o=i):l=l.next=p,qt.lanes|=u,_s|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Ui(i,e.memoizedState)||($n=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,qt.lanes|=s,_s|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function hh(n){var e=yi(),t=e.queue;if(t===null)throw Error(Se(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ui(s,e.memoizedState)||($n=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Tx(){}function Ax(n,e){var t=qt,i=yi(),r=e(),s=!Ui(i.memoizedState,r);if(s&&(i.memoizedState=r,$n=!0),i=i.queue,Dp(Rx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||dn!==null&&dn.memoizedState.tag&1){if(t.flags|=2048,Qa(9,Cx.bind(null,t,i,r,e),void 0,null),pn===null)throw Error(Se(349));xs&30||bx(t,e,r)}return r}function bx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=qt.updateQueue,e===null?(e={lastEffect:null,stores:null},qt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Cx(n,e,t,i){e.value=t,e.getSnapshot=i,Px(e)&&Lx(n)}function Rx(n,e,t){return t(function(){Px(e)&&Lx(n)})}function Px(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ui(n,t)}catch{return!0}}function Lx(n){var e=pr(n,1);e!==null&&Di(e,n,1,-1)}function d0(n){var e=ki();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ja,lastRenderedState:n},e.queue=n,n=n.dispatch=TS.bind(null,qt,n),[e.memoizedState,n]}function Qa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=qt.updateQueue,e===null?(e={lastEffect:null,stores:null},qt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Ix(){return yi().memoizedState}function Tc(n,e,t,i){var r=ki();qt.flags|=n,r.memoizedState=Qa(1|e,t,void 0,i===void 0?null:i)}function Ru(n,e,t,i){var r=yi();i=i===void 0?null:i;var s=void 0;if(an!==null){var o=an.memoizedState;if(s=o.destroy,i!==null&&Lp(i,o.deps)){r.memoizedState=Qa(e,t,s,i);return}}qt.flags|=n,r.memoizedState=Qa(1|e,t,s,i)}function p0(n,e){return Tc(8390656,8,n,e)}function Dp(n,e){return Ru(2048,8,n,e)}function Nx(n,e){return Ru(4,2,n,e)}function Dx(n,e){return Ru(4,4,n,e)}function Ux(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Fx(n,e,t){return t=t!=null?t.concat([n]):null,Ru(4,4,Ux.bind(null,e,n),t)}function Up(){}function Ox(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Lp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function zx(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Lp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function kx(n,e,t){return xs&21?(Ui(t,e)||(t=Wv(),qt.lanes|=t,_s|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,$n=!0),n.memoizedState=t)}function wS(n,e){var t=Rt;Rt=t!==0&&4>t?t:4,n(!0);var i=ch.transition;ch.transition={};try{n(!1),e()}finally{Rt=t,ch.transition=i}}function Bx(){return yi().memoizedState}function ES(n,e,t){var i=Vr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Hx(n))Gx(e,t);else if(t=Sx(n,e,t,i),t!==null){var r=kn();Di(t,n,i,r),Vx(t,e,i)}}function TS(n,e,t){var i=Vr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Hx(n))Gx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ui(a,o)){var l=e.interleaved;l===null?(r.next=r,Ap(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Sx(n,e,r,i),t!==null&&(r=kn(),Di(t,n,i,r),Vx(t,e,i))}}function Hx(n){var e=n.alternate;return n===qt||e!==null&&e===qt}function Gx(n,e){Ca=iu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Vx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,fp(n,t)}}var ru={readContext:_i,useCallback:Tn,useContext:Tn,useEffect:Tn,useImperativeHandle:Tn,useInsertionEffect:Tn,useLayoutEffect:Tn,useMemo:Tn,useReducer:Tn,useRef:Tn,useState:Tn,useDebugValue:Tn,useDeferredValue:Tn,useTransition:Tn,useMutableSource:Tn,useSyncExternalStore:Tn,useId:Tn,unstable_isNewReconciler:!1},AS={readContext:_i,useCallback:function(n,e){return ki().memoizedState=[n,e===void 0?null:e],n},useContext:_i,useEffect:p0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Tc(4194308,4,Ux.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Tc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Tc(4,2,n,e)},useMemo:function(n,e){var t=ki();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ki();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=ES.bind(null,qt,n),[i.memoizedState,n]},useRef:function(n){var e=ki();return n={current:n},e.memoizedState=n},useState:d0,useDebugValue:Up,useDeferredValue:function(n){return ki().memoizedState=n},useTransition:function(){var n=d0(!1),e=n[0];return n=wS.bind(null,n[1]),ki().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=qt,r=ki();if(Vt){if(t===void 0)throw Error(Se(407));t=t()}else{if(t=e(),pn===null)throw Error(Se(349));xs&30||bx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,p0(Rx.bind(null,i,s,n),[n]),i.flags|=2048,Qa(9,Cx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=ki(),e=pn.identifierPrefix;if(Vt){var t=sr,i=rr;t=(i&~(1<<32-Ni(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Za++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=SS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},bS={readContext:_i,useCallback:Ox,useContext:_i,useEffect:Dp,useImperativeHandle:Fx,useInsertionEffect:Nx,useLayoutEffect:Dx,useMemo:zx,useReducer:uh,useRef:Ix,useState:function(){return uh(Ja)},useDebugValue:Up,useDeferredValue:function(n){var e=yi();return kx(e,an.memoizedState,n)},useTransition:function(){var n=uh(Ja)[0],e=yi().memoizedState;return[n,e]},useMutableSource:Tx,useSyncExternalStore:Ax,useId:Bx,unstable_isNewReconciler:!1},CS={readContext:_i,useCallback:Ox,useContext:_i,useEffect:Dp,useImperativeHandle:Fx,useInsertionEffect:Nx,useLayoutEffect:Dx,useMemo:zx,useReducer:hh,useRef:Ix,useState:function(){return hh(Ja)},useDebugValue:Up,useDeferredValue:function(n){var e=yi();return an===null?e.memoizedState=n:kx(e,an.memoizedState,n)},useTransition:function(){var n=hh(Ja)[0],e=yi().memoizedState;return[n,e]},useMutableSource:Tx,useSyncExternalStore:Ax,useId:Bx,unstable_isNewReconciler:!1};function Ci(n,e){if(n&&n.defaultProps){e=Kt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Vf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Kt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Pu={isMounted:function(n){return(n=n._reactInternals)?As(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=kn(),r=Vr(n),s=lr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Hr(n,s,r),e!==null&&(Di(e,n,r,i),wc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=kn(),r=Vr(n),s=lr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Hr(n,s,r),e!==null&&(Di(e,n,r,i),wc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=kn(),i=Vr(n),r=lr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Hr(n,r,i),e!==null&&(Di(e,n,i,t),wc(e,n,i))}};function m0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Wa(t,i)||!Wa(r,s):!0}function Wx(n,e,t){var i=!1,r=Yr,s=e.contextType;return typeof s=="object"&&s!==null?s=_i(s):(r=Jn(e)?gs:Ln.current,i=e.contextTypes,s=(i=i!=null)?To(n,r):Yr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Pu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function g0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Pu.enqueueReplaceState(e,e.state,null)}function Wf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},bp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=_i(s):(s=Jn(e)?gs:Ln.current,r.context=To(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Vf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Pu.enqueueReplaceState(r,r.state,null),tu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Ro(n,e){try{var t="",i=e;do t+=nM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function fh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Xf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var RS=typeof WeakMap=="function"?WeakMap:Map;function Xx(n,e,t){t=lr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ou||(ou=!0,td=i),Xf(n,e)},t}function Yx(n,e,t){t=lr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Xf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Xf(n,e),typeof i!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function v0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new RS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=VS.bind(null,n,e,t),e.then(n,n))}function x0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function _0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=lr(-1,1),e.tag=2,Hr(t,e,1))),t.lanes|=1),n)}var PS=vr.ReactCurrentOwner,$n=!1;function On(n,e,t,i){e.child=n===null?Mx(e,null,t,i):bo(e,n.child,t,i)}function y0(n,e,t,i,r){t=t.render;var s=e.ref;return Mo(e,r),i=Ip(n,e,t,i,s,r),t=Np(),n!==null&&!$n?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,mr(n,e,r)):(Vt&&t&&yp(e),e.flags|=1,On(n,e,i,r),e.child)}function M0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Vp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,$x(n,e,s,i,r)):(n=Rc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Wa,t(o,i)&&n.ref===e.ref)return mr(n,e,r)}return e.flags|=1,n=Wr(s,i),n.ref=e.ref,n.return=e,e.child=n}function $x(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Wa(s,i)&&n.ref===e.ref)if($n=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&($n=!0);else return e.lanes=n.lanes,mr(n,e,r)}return Yf(n,e,t,i,r)}function qx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(po,ni),ni|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ot(po,ni),ni|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ot(po,ni),ni|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ot(po,ni),ni|=i;return On(n,e,r,t),e.child}function Kx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Yf(n,e,t,i,r){var s=Jn(t)?gs:Ln.current;return s=To(e,s),Mo(e,r),t=Ip(n,e,t,i,s,r),i=Np(),n!==null&&!$n?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,mr(n,e,r)):(Vt&&i&&yp(e),e.flags|=1,On(n,e,t,r),e.child)}function S0(n,e,t,i,r){if(Jn(t)){var s=!0;Zc(e)}else s=!1;if(Mo(e,r),e.stateNode===null)Ac(n,e),Wx(e,t,i),Wf(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=_i(c):(c=Jn(t)?gs:Ln.current,c=To(e,c));var u=t.getDerivedStateFromProps,p=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&g0(e,o,i,c),br=!1;var f=e.memoizedState;o.state=f,tu(e,i,o,r),l=e.memoizedState,a!==i||f!==l||Zn.current||br?(typeof u=="function"&&(Vf(e,t,u,i),l=e.memoizedState),(a=br||m0(e,t,a,i,f,l,c))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,wx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ci(e.type,a),o.props=c,p=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=_i(l):(l=Jn(t)?gs:Ln.current,l=To(e,l));var m=t.getDerivedStateFromProps;(u=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||f!==l)&&g0(e,o,i,l),br=!1,f=e.memoizedState,o.state=f,tu(e,i,o,r);var g=e.memoizedState;a!==p||f!==g||Zn.current||br?(typeof m=="function"&&(Vf(e,t,m,i),g=e.memoizedState),(c=br||m0(e,t,c,i,f,g,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return $f(n,e,t,i,s,r)}function $f(n,e,t,i,r,s){Kx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&a0(e,t,!1),mr(n,e,s);i=e.stateNode,PS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=bo(e,n.child,null,s),e.child=bo(e,null,a,s)):On(n,e,a,s),e.memoizedState=i.state,r&&a0(e,t,!0),e.child}function Zx(n){var e=n.stateNode;e.pendingContext?o0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&o0(n,e.context,!1),Cp(n,e.containerInfo)}function w0(n,e,t,i,r){return Ao(),Sp(r),e.flags|=256,On(n,e,t,i),e.child}var qf={dehydrated:null,treeContext:null,retryLane:0};function Kf(n){return{baseLanes:n,cachePool:null,transitions:null}}function Jx(n,e,t){var i=e.pendingProps,r=Xt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ot(Xt,r&1),n===null)return Hf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Nu(o,i,0,null),n=ps(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Kf(t),e.memoizedState=qf,n):Fp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return LS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Wr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Wr(a,s):(s=ps(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Kf(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=qf,i}return s=n.child,n=s.sibling,i=Wr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Fp(n,e){return e=Nu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Rl(n,e,t,i){return i!==null&&Sp(i),bo(e,n.child,null,t),n=Fp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function LS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=fh(Error(Se(422))),Rl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Nu({mode:"visible",children:i.children},r,0,null),s=ps(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&bo(e,n.child,null,o),e.child.memoizedState=Kf(o),e.memoizedState=qf,s);if(!(e.mode&1))return Rl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Se(419)),i=fh(s,i,void 0),Rl(n,e,o,i)}if(a=(o&n.childLanes)!==0,$n||a){if(i=pn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,pr(n,r),Di(i,n,r,-1))}return Gp(),i=fh(Error(Se(421))),Rl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=WS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,si=Br(r.nextSibling),oi=e,Vt=!0,Pi=null,n!==null&&(hi[fi++]=rr,hi[fi++]=sr,hi[fi++]=vs,rr=n.id,sr=n.overflow,vs=e),e=Fp(e,i.children),e.flags|=4096,e)}function E0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Gf(n.return,e,t)}function dh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Qx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(On(n,e,i.children,t),i=Xt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&E0(n,t,e);else if(n.tag===19)E0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ot(Xt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&nu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),dh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&nu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}dh(e,!0,t,null,s);break;case"together":dh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ac(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function mr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),_s|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Se(153));if(e.child!==null){for(n=e.child,t=Wr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Wr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function IS(n,e,t){switch(e.tag){case 3:Zx(e),Ao();break;case 5:Ex(e);break;case 1:Jn(e.type)&&Zc(e);break;case 4:Cp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ot(jc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ot(Xt,Xt.current&1),e.flags|=128,null):t&e.child.childLanes?Jx(n,e,t):(Ot(Xt,Xt.current&1),n=mr(n,e,t),n!==null?n.sibling:null);Ot(Xt,Xt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Qx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ot(Xt,Xt.current),i)break;return null;case 22:case 23:return e.lanes=0,qx(n,e,t)}return mr(n,e,t)}var jx,Zf,e_,t_;jx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Zf=function(){};e_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,hs(Xi.current);var s=null;switch(t){case"input":r=xf(n,r),i=xf(n,i),s=[];break;case"select":r=Kt({},r,{value:void 0}),i=Kt({},i,{value:void 0}),s=[];break;case"textarea":r=Mf(n,r),i=Mf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=qc)}wf(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Oa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Oa.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&zt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};t_=function(n,e,t,i){t!==i&&(e.flags|=4)};function jo(n,e){if(!Vt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function An(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function NS(n,e,t){var i=e.pendingProps;switch(Mp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return An(e),null;case 1:return Jn(e.type)&&Kc(),An(e),null;case 3:return i=e.stateNode,Co(),Ht(Zn),Ht(Ln),Pp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(bl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(rd(Pi),Pi=null))),Zf(n,e),An(e),null;case 5:Rp(e);var r=hs(Ka.current);if(t=e.type,n!==null&&e.stateNode!=null)e_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Se(166));return An(e),null}if(n=hs(Xi.current),bl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Gi]=e,i[$a]=s,n=(e.mode&1)!==0,t){case"dialog":zt("cancel",i),zt("close",i);break;case"iframe":case"object":case"embed":zt("load",i);break;case"video":case"audio":for(r=0;r<ga.length;r++)zt(ga[r],i);break;case"source":zt("error",i);break;case"img":case"image":case"link":zt("error",i),zt("load",i);break;case"details":zt("toggle",i);break;case"input":Nm(i,s),zt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},zt("invalid",i);break;case"textarea":Um(i,s),zt("invalid",i)}wf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,a,n),r=["children",""+a]):Oa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&zt("scroll",i)}switch(t){case"input":xl(i),Dm(i,s,!0);break;case"textarea":xl(i),Fm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=qc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Rv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Gi]=e,n[$a]=i,jx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Ef(t,i),t){case"dialog":zt("cancel",n),zt("close",n),r=i;break;case"iframe":case"object":case"embed":zt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ga.length;r++)zt(ga[r],n);r=i;break;case"source":zt("error",n),r=i;break;case"img":case"image":case"link":zt("error",n),zt("load",n),r=i;break;case"details":zt("toggle",n),r=i;break;case"input":Nm(n,i),r=xf(n,i),zt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Kt({},i,{value:void 0}),zt("invalid",n);break;case"textarea":Um(n,i),r=Mf(n,i),zt("invalid",n);break;default:r=i}wf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Iv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Pv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&za(n,l):typeof l=="number"&&za(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Oa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&zt("scroll",n):l!=null&&op(n,s,l,o))}switch(t){case"input":xl(n),Dm(n,i,!1);break;case"textarea":xl(n),Fm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Xr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?vo(n,!!i.multiple,s,!1):i.defaultValue!=null&&vo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=qc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return An(e),null;case 6:if(n&&e.stateNode!=null)t_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Se(166));if(t=hs(Ka.current),hs(Xi.current),bl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Gi]=e,(s=i.nodeValue!==t)&&(n=oi,n!==null))switch(n.tag){case 3:Al(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Al(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Gi]=e,e.stateNode=i}return An(e),null;case 13:if(Ht(Xt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&si!==null&&e.mode&1&&!(e.flags&128))_x(),Ao(),e.flags|=98560,s=!1;else if(s=bl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Se(317));s[Gi]=e}else Ao(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;An(e),s=!1}else Pi!==null&&(rd(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Xt.current&1?ln===0&&(ln=3):Gp())),e.updateQueue!==null&&(e.flags|=4),An(e),null);case 4:return Co(),Zf(n,e),n===null&&Xa(e.stateNode.containerInfo),An(e),null;case 10:return Tp(e.type._context),An(e),null;case 17:return Jn(e.type)&&Kc(),An(e),null;case 19:if(Ht(Xt),s=e.memoizedState,s===null)return An(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)jo(s,!1);else{if(ln!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=nu(n),o!==null){for(e.flags|=128,jo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ot(Xt,Xt.current&1|2),e.child}n=n.sibling}s.tail!==null&&jt()>Po&&(e.flags|=128,i=!0,jo(s,!1),e.lanes=4194304)}else{if(!i)if(n=nu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),jo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Vt)return An(e),null}else 2*jt()-s.renderingStartTime>Po&&t!==1073741824&&(e.flags|=128,i=!0,jo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=jt(),e.sibling=null,t=Xt.current,Ot(Xt,i?t&1|2:t&1),e):(An(e),null);case 22:case 23:return Hp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ni&1073741824&&(An(e),e.subtreeFlags&6&&(e.flags|=8192)):An(e),null;case 24:return null;case 25:return null}throw Error(Se(156,e.tag))}function DS(n,e){switch(Mp(e),e.tag){case 1:return Jn(e.type)&&Kc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Co(),Ht(Zn),Ht(Ln),Pp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Rp(e),null;case 13:if(Ht(Xt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Se(340));Ao()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ht(Xt),null;case 4:return Co(),null;case 10:return Tp(e.type._context),null;case 22:case 23:return Hp(),null;case 24:return null;default:return null}}var Pl=!1,Rn=!1,US=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function fo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Zt(n,e,i)}else t.current=null}function Jf(n,e,t){try{t()}catch(i){Zt(n,e,i)}}var T0=!1;function FS(n,e){if(Df=Xc,n=ox(),_p(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,p=n,f=null;t:for(;;){for(var m;p!==t||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(l=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(m=p.firstChild)!==null;)f=p,p=m;for(;;){if(p===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(m=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=m}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Uf={focusedElem:n,selectionRange:t},Xc=!1,Oe=e;Oe!==null;)if(e=Oe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Oe=n;else for(;Oe!==null;){e=Oe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,v=g.memoizedState,h=e.stateNode,d=h.getSnapshotBeforeUpdate(e.elementType===e.type?M:Ci(e.type,M),v);h.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Se(163))}}catch(y){Zt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Oe=n;break}Oe=e.return}return g=T0,T0=!1,g}function Ra(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Jf(e,t,s)}r=r.next}while(r!==i)}}function Lu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Qf(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function n_(n){var e=n.alternate;e!==null&&(n.alternate=null,n_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Gi],delete e[$a],delete e[zf],delete e[xS],delete e[_S])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function i_(n){return n.tag===5||n.tag===3||n.tag===4}function A0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||i_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function jf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=qc));else if(i!==4&&(n=n.child,n!==null))for(jf(n,e,t),n=n.sibling;n!==null;)jf(n,e,t),n=n.sibling}function ed(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(ed(n,e,t),n=n.sibling;n!==null;)ed(n,e,t),n=n.sibling}var gn=null,Ri=!1;function _r(n,e,t){for(t=t.child;t!==null;)r_(n,e,t),t=t.sibling}function r_(n,e,t){if(Wi&&typeof Wi.onCommitFiberUnmount=="function")try{Wi.onCommitFiberUnmount(wu,t)}catch{}switch(t.tag){case 5:Rn||fo(t,e);case 6:var i=gn,r=Ri;gn=null,_r(n,e,t),gn=i,Ri=r,gn!==null&&(Ri?(n=gn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):gn.removeChild(t.stateNode));break;case 18:gn!==null&&(Ri?(n=gn,t=t.stateNode,n.nodeType===8?oh(n.parentNode,t):n.nodeType===1&&oh(n,t),Ga(n)):oh(gn,t.stateNode));break;case 4:i=gn,r=Ri,gn=t.stateNode.containerInfo,Ri=!0,_r(n,e,t),gn=i,Ri=r;break;case 0:case 11:case 14:case 15:if(!Rn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Jf(t,e,o),r=r.next}while(r!==i)}_r(n,e,t);break;case 1:if(!Rn&&(fo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Zt(t,e,a)}_r(n,e,t);break;case 21:_r(n,e,t);break;case 22:t.mode&1?(Rn=(i=Rn)||t.memoizedState!==null,_r(n,e,t),Rn=i):_r(n,e,t);break;default:_r(n,e,t)}}function b0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new US),e.forEach(function(i){var r=XS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function wi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:gn=a.stateNode,Ri=!1;break e;case 3:gn=a.stateNode.containerInfo,Ri=!0;break e;case 4:gn=a.stateNode.containerInfo,Ri=!0;break e}a=a.return}if(gn===null)throw Error(Se(160));r_(s,o,r),gn=null,Ri=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Zt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)s_(e,n),e=e.sibling}function s_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(wi(e,n),Fi(n),i&4){try{Ra(3,n,n.return),Lu(3,n)}catch(M){Zt(n,n.return,M)}try{Ra(5,n,n.return)}catch(M){Zt(n,n.return,M)}}break;case 1:wi(e,n),Fi(n),i&512&&t!==null&&fo(t,t.return);break;case 5:if(wi(e,n),Fi(n),i&512&&t!==null&&fo(t,t.return),n.flags&32){var r=n.stateNode;try{za(r,"")}catch(M){Zt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&bv(r,s),Ef(a,o);var c=Ef(a,s);for(o=0;o<l.length;o+=2){var u=l[o],p=l[o+1];u==="style"?Iv(r,p):u==="dangerouslySetInnerHTML"?Pv(r,p):u==="children"?za(r,p):op(r,u,p,c)}switch(a){case"input":_f(r,s);break;case"textarea":Cv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?vo(r,!!s.multiple,m,!1):f!==!!s.multiple&&(s.defaultValue!=null?vo(r,!!s.multiple,s.defaultValue,!0):vo(r,!!s.multiple,s.multiple?[]:"",!1))}r[$a]=s}catch(M){Zt(n,n.return,M)}}break;case 6:if(wi(e,n),Fi(n),i&4){if(n.stateNode===null)throw Error(Se(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Zt(n,n.return,M)}}break;case 3:if(wi(e,n),Fi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ga(e.containerInfo)}catch(M){Zt(n,n.return,M)}break;case 4:wi(e,n),Fi(n);break;case 13:wi(e,n),Fi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(kp=jt())),i&4&&b0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Rn=(c=Rn)||u,wi(e,n),Rn=c):wi(e,n),Fi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Oe=n,u=n.child;u!==null;){for(p=Oe=u;Oe!==null;){switch(f=Oe,m=f.child,f.tag){case 0:case 11:case 14:case 15:Ra(4,f,f.return);break;case 1:fo(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){Zt(i,t,M)}}break;case 5:fo(f,f.return);break;case 22:if(f.memoizedState!==null){R0(p);continue}}m!==null?(m.return=f,Oe=m):R0(p)}u=u.sibling}e:for(u=null,p=n;;){if(p.tag===5){if(u===null){u=p;try{r=p.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,l=p.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Lv("display",o))}catch(M){Zt(n,n.return,M)}}}else if(p.tag===6){if(u===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(M){Zt(n,n.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===n)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break e;for(;p.sibling===null;){if(p.return===null||p.return===n)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:wi(e,n),Fi(n),i&4&&b0(n);break;case 21:break;default:wi(e,n),Fi(n)}}function Fi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(i_(t)){var i=t;break e}t=t.return}throw Error(Se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(za(r,""),i.flags&=-33);var s=A0(n);ed(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=A0(n);jf(n,a,o);break;default:throw Error(Se(161))}}catch(l){Zt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function OS(n,e,t){Oe=n,o_(n)}function o_(n,e,t){for(var i=(n.mode&1)!==0;Oe!==null;){var r=Oe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Pl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Rn;a=Pl;var c=Rn;if(Pl=o,(Rn=l)&&!c)for(Oe=r;Oe!==null;)o=Oe,l=o.child,o.tag===22&&o.memoizedState!==null?P0(r):l!==null?(l.return=o,Oe=l):P0(r);for(;s!==null;)Oe=s,o_(s),s=s.sibling;Oe=r,Pl=a,Rn=c}C0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Oe=s):C0(n)}}function C0(n){for(;Oe!==null;){var e=Oe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Rn||Lu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Rn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ci(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&f0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}f0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var p=u.dehydrated;p!==null&&Ga(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Se(163))}Rn||e.flags&512&&Qf(e)}catch(f){Zt(e,e.return,f)}}if(e===n){Oe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function R0(n){for(;Oe!==null;){var e=Oe;if(e===n){Oe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function P0(n){for(;Oe!==null;){var e=Oe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Lu(4,e)}catch(l){Zt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Zt(e,r,l)}}var s=e.return;try{Qf(e)}catch(l){Zt(e,s,l)}break;case 5:var o=e.return;try{Qf(e)}catch(l){Zt(e,o,l)}}}catch(l){Zt(e,e.return,l)}if(e===n){Oe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Oe=a;break}Oe=e.return}}var zS=Math.ceil,su=vr.ReactCurrentDispatcher,Op=vr.ReactCurrentOwner,vi=vr.ReactCurrentBatchConfig,xt=0,pn=null,rn=null,xn=0,ni=0,po=Kr(0),ln=0,ja=null,_s=0,Iu=0,zp=0,Pa=null,Xn=null,kp=0,Po=1/0,tr=null,ou=!1,td=null,Gr=null,Ll=!1,Nr=null,au=0,La=0,nd=null,bc=-1,Cc=0;function kn(){return xt&6?jt():bc!==-1?bc:bc=jt()}function Vr(n){return n.mode&1?xt&2&&xn!==0?xn&-xn:MS.transition!==null?(Cc===0&&(Cc=Wv()),Cc):(n=Rt,n!==0||(n=window.event,n=n===void 0?16:Jv(n.type)),n):1}function Di(n,e,t,i){if(50<La)throw La=0,nd=null,Error(Se(185));ul(n,t,i),(!(xt&2)||n!==pn)&&(n===pn&&(!(xt&2)&&(Iu|=t),ln===4&&Pr(n,xn)),Qn(n,i),t===1&&xt===0&&!(e.mode&1)&&(Po=jt()+500,Cu&&Zr()))}function Qn(n,e){var t=n.callbackNode;MM(n,e);var i=Wc(n,n===pn?xn:0);if(i===0)t!==null&&km(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&km(t),e===1)n.tag===0?yS(L0.bind(null,n)):gx(L0.bind(null,n)),gS(function(){!(xt&6)&&Zr()}),t=null;else{switch(Xv(i)){case 1:t=hp;break;case 4:t=Gv;break;case 16:t=Vc;break;case 536870912:t=Vv;break;default:t=Vc}t=p_(t,a_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function a_(n,e){if(bc=-1,Cc=0,xt&6)throw Error(Se(327));var t=n.callbackNode;if(So()&&n.callbackNode!==t)return null;var i=Wc(n,n===pn?xn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=lu(n,i);else{e=i;var r=xt;xt|=2;var s=c_();(pn!==n||xn!==e)&&(tr=null,Po=jt()+500,ds(n,e));do try{HS();break}catch(a){l_(n,a)}while(!0);Ep(),su.current=s,xt=r,rn!==null?e=0:(pn=null,xn=0,e=ln)}if(e!==0){if(e===2&&(r=Rf(n),r!==0&&(i=r,e=id(n,r))),e===1)throw t=ja,ds(n,0),Pr(n,i),Qn(n,jt()),t;if(e===6)Pr(n,i);else{if(r=n.current.alternate,!(i&30)&&!kS(r)&&(e=lu(n,i),e===2&&(s=Rf(n),s!==0&&(i=s,e=id(n,s))),e===1))throw t=ja,ds(n,0),Pr(n,i),Qn(n,jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Se(345));case 2:ls(n,Xn,tr);break;case 3:if(Pr(n,i),(i&130023424)===i&&(e=kp+500-jt(),10<e)){if(Wc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){kn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Of(ls.bind(null,n,Xn,tr),e);break}ls(n,Xn,tr);break;case 4:if(Pr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ni(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*zS(i/1960))-i,10<i){n.timeoutHandle=Of(ls.bind(null,n,Xn,tr),i);break}ls(n,Xn,tr);break;case 5:ls(n,Xn,tr);break;default:throw Error(Se(329))}}}return Qn(n,jt()),n.callbackNode===t?a_.bind(null,n):null}function id(n,e){var t=Pa;return n.current.memoizedState.isDehydrated&&(ds(n,e).flags|=256),n=lu(n,e),n!==2&&(e=Xn,Xn=t,e!==null&&rd(e)),n}function rd(n){Xn===null?Xn=n:Xn.push.apply(Xn,n)}function kS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ui(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(n,e){for(e&=~zp,e&=~Iu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ni(e),i=1<<t;n[t]=-1,e&=~i}}function L0(n){if(xt&6)throw Error(Se(327));So();var e=Wc(n,0);if(!(e&1))return Qn(n,jt()),null;var t=lu(n,e);if(n.tag!==0&&t===2){var i=Rf(n);i!==0&&(e=i,t=id(n,i))}if(t===1)throw t=ja,ds(n,0),Pr(n,e),Qn(n,jt()),t;if(t===6)throw Error(Se(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ls(n,Xn,tr),Qn(n,jt()),null}function Bp(n,e){var t=xt;xt|=1;try{return n(e)}finally{xt=t,xt===0&&(Po=jt()+500,Cu&&Zr())}}function ys(n){Nr!==null&&Nr.tag===0&&!(xt&6)&&So();var e=xt;xt|=1;var t=vi.transition,i=Rt;try{if(vi.transition=null,Rt=1,n)return n()}finally{Rt=i,vi.transition=t,xt=e,!(xt&6)&&Zr()}}function Hp(){ni=po.current,Ht(po)}function ds(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,mS(t)),rn!==null)for(t=rn.return;t!==null;){var i=t;switch(Mp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Kc();break;case 3:Co(),Ht(Zn),Ht(Ln),Pp();break;case 5:Rp(i);break;case 4:Co();break;case 13:Ht(Xt);break;case 19:Ht(Xt);break;case 10:Tp(i.type._context);break;case 22:case 23:Hp()}t=t.return}if(pn=n,rn=n=Wr(n.current,null),xn=ni=e,ln=0,ja=null,zp=Iu=_s=0,Xn=Pa=null,us!==null){for(e=0;e<us.length;e++)if(t=us[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}us=null}return n}function l_(n,e){do{var t=rn;try{if(Ep(),Ec.current=ru,iu){for(var i=qt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}iu=!1}if(xs=0,dn=an=qt=null,Ca=!1,Za=0,Op.current=null,t===null||t.return===null){ln=1,ja=e,rn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=xn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,p=u.tag;if(!(u.mode&1)&&(p===0||p===11||p===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var m=x0(o);if(m!==null){m.flags&=-257,_0(m,o,a,s,e),m.mode&1&&v0(s,c,e),e=m,l=c;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){v0(s,c,e),Gp();break e}l=Error(Se(426))}}else if(Vt&&a.mode&1){var v=x0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),_0(v,o,a,s,e),Sp(Ro(l,a));break e}}s=l=Ro(l,a),ln!==4&&(ln=2),Pa===null?Pa=[s]:Pa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=Xx(s,l,e);h0(s,h);break e;case 1:a=l;var d=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof d.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Gr===null||!Gr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=Yx(s,a,e);h0(s,y);break e}}s=s.return}while(s!==null)}h_(t)}catch(T){e=T,rn===t&&t!==null&&(rn=t=t.return);continue}break}while(!0)}function c_(){var n=su.current;return su.current=ru,n===null?ru:n}function Gp(){(ln===0||ln===3||ln===2)&&(ln=4),pn===null||!(_s&268435455)&&!(Iu&268435455)||Pr(pn,xn)}function lu(n,e){var t=xt;xt|=2;var i=c_();(pn!==n||xn!==e)&&(tr=null,ds(n,e));do try{BS();break}catch(r){l_(n,r)}while(!0);if(Ep(),xt=t,su.current=i,rn!==null)throw Error(Se(261));return pn=null,xn=0,ln}function BS(){for(;rn!==null;)u_(rn)}function HS(){for(;rn!==null&&!fM();)u_(rn)}function u_(n){var e=d_(n.alternate,n,ni);n.memoizedProps=n.pendingProps,e===null?h_(n):rn=e,Op.current=null}function h_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=DS(t,e),t!==null){t.flags&=32767,rn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{ln=6,rn=null;return}}else if(t=NS(t,e,ni),t!==null){rn=t;return}if(e=e.sibling,e!==null){rn=e;return}rn=e=n}while(e!==null);ln===0&&(ln=5)}function ls(n,e,t){var i=Rt,r=vi.transition;try{vi.transition=null,Rt=1,GS(n,e,t,i)}finally{vi.transition=r,Rt=i}return null}function GS(n,e,t,i){do So();while(Nr!==null);if(xt&6)throw Error(Se(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Se(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(SM(n,s),n===pn&&(rn=pn=null,xn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ll||(Ll=!0,p_(Vc,function(){return So(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=vi.transition,vi.transition=null;var o=Rt;Rt=1;var a=xt;xt|=4,Op.current=null,FS(n,t),s_(t,n),lS(Uf),Xc=!!Df,Uf=Df=null,n.current=t,OS(t),dM(),xt=a,Rt=o,vi.transition=s}else n.current=t;if(Ll&&(Ll=!1,Nr=n,au=r),s=n.pendingLanes,s===0&&(Gr=null),gM(t.stateNode),Qn(n,jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ou)throw ou=!1,n=td,td=null,n;return au&1&&n.tag!==0&&So(),s=n.pendingLanes,s&1?n===nd?La++:(La=0,nd=n):La=0,Zr(),null}function So(){if(Nr!==null){var n=Xv(au),e=vi.transition,t=Rt;try{if(vi.transition=null,Rt=16>n?16:n,Nr===null)var i=!1;else{if(n=Nr,Nr=null,au=0,xt&6)throw Error(Se(331));var r=xt;for(xt|=4,Oe=n.current;Oe!==null;){var s=Oe,o=s.child;if(Oe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Oe=c;Oe!==null;){var u=Oe;switch(u.tag){case 0:case 11:case 15:Ra(8,u,s)}var p=u.child;if(p!==null)p.return=u,Oe=p;else for(;Oe!==null;){u=Oe;var f=u.sibling,m=u.return;if(n_(u),u===c){Oe=null;break}if(f!==null){f.return=m,Oe=f;break}Oe=m}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Oe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Oe=o;else e:for(;Oe!==null;){if(s=Oe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ra(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Oe=h;break e}Oe=s.return}}var d=n.current;for(Oe=d;Oe!==null;){o=Oe;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Oe=_;else e:for(o=d;Oe!==null;){if(a=Oe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Lu(9,a)}}catch(T){Zt(a,a.return,T)}if(a===o){Oe=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Oe=y;break e}Oe=a.return}}if(xt=r,Zr(),Wi&&typeof Wi.onPostCommitFiberRoot=="function")try{Wi.onPostCommitFiberRoot(wu,n)}catch{}i=!0}return i}finally{Rt=t,vi.transition=e}}return!1}function I0(n,e,t){e=Ro(t,e),e=Xx(n,e,1),n=Hr(n,e,1),e=kn(),n!==null&&(ul(n,1,e),Qn(n,e))}function Zt(n,e,t){if(n.tag===3)I0(n,n,t);else for(;e!==null;){if(e.tag===3){I0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Gr===null||!Gr.has(i))){n=Ro(t,n),n=Yx(e,n,1),e=Hr(e,n,1),n=kn(),e!==null&&(ul(e,1,n),Qn(e,n));break}}e=e.return}}function VS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=kn(),n.pingedLanes|=n.suspendedLanes&t,pn===n&&(xn&t)===t&&(ln===4||ln===3&&(xn&130023424)===xn&&500>jt()-kp?ds(n,0):zp|=t),Qn(n,e)}function f_(n,e){e===0&&(n.mode&1?(e=Ml,Ml<<=1,!(Ml&130023424)&&(Ml=4194304)):e=1);var t=kn();n=pr(n,e),n!==null&&(ul(n,e,t),Qn(n,t))}function WS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),f_(n,t)}function XS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Se(314))}i!==null&&i.delete(e),f_(n,t)}var d_;d_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Zn.current)$n=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return $n=!1,IS(n,e,t);$n=!!(n.flags&131072)}else $n=!1,Vt&&e.flags&1048576&&vx(e,Qc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ac(n,e),n=e.pendingProps;var r=To(e,Ln.current);Mo(e,t),r=Ip(null,e,i,n,r,t);var s=Np();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Jn(i)?(s=!0,Zc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,bp(e),r.updater=Pu,e.stateNode=r,r._reactInternals=e,Wf(e,i,n,t),e=$f(null,e,i,!0,s,t)):(e.tag=0,Vt&&s&&yp(e),On(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Ac(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=$S(i),n=Ci(i,n),r){case 0:e=Yf(null,e,i,n,t);break e;case 1:e=S0(null,e,i,n,t);break e;case 11:e=y0(null,e,i,n,t);break e;case 14:e=M0(null,e,i,Ci(i.type,n),t);break e}throw Error(Se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),Yf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),S0(n,e,i,r,t);case 3:e:{if(Zx(e),n===null)throw Error(Se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,wx(n,e),tu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ro(Error(Se(423)),e),e=w0(n,e,i,t,r);break e}else if(i!==r){r=Ro(Error(Se(424)),e),e=w0(n,e,i,t,r);break e}else for(si=Br(e.stateNode.containerInfo.firstChild),oi=e,Vt=!0,Pi=null,t=Mx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ao(),i===r){e=mr(n,e,t);break e}On(n,e,i,t)}e=e.child}return e;case 5:return Ex(e),n===null&&Hf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Ff(i,r)?o=null:s!==null&&Ff(i,s)&&(e.flags|=32),Kx(n,e),On(n,e,o,t),e.child;case 6:return n===null&&Hf(e),null;case 13:return Jx(n,e,t);case 4:return Cp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=bo(e,null,i,t):On(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),y0(n,e,i,r,t);case 7:return On(n,e,e.pendingProps,t),e.child;case 8:return On(n,e,e.pendingProps.children,t),e.child;case 12:return On(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ot(jc,i._currentValue),i._currentValue=o,s!==null)if(Ui(s.value,o)){if(s.children===r.children&&!Zn.current){e=mr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=lr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Gf(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Se(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Gf(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}On(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Mo(e,t),r=_i(r),i=i(r),e.flags|=1,On(n,e,i,t),e.child;case 14:return i=e.type,r=Ci(i,e.pendingProps),r=Ci(i.type,r),M0(n,e,i,r,t);case 15:return $x(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ci(i,r),Ac(n,e),e.tag=1,Jn(i)?(n=!0,Zc(e)):n=!1,Mo(e,t),Wx(e,i,r),Wf(e,i,r,t),$f(null,e,i,!0,n,t);case 19:return Qx(n,e,t);case 22:return qx(n,e,t)}throw Error(Se(156,e.tag))};function p_(n,e){return Hv(n,e)}function YS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(n,e,t,i){return new YS(n,e,t,i)}function Vp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function $S(n){if(typeof n=="function")return Vp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===lp)return 11;if(n===cp)return 14}return 2}function Wr(n,e){var t=n.alternate;return t===null?(t=gi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Rc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Vp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case io:return ps(t.children,r,s,e);case ap:o=8,r|=8;break;case pf:return n=gi(12,t,e,r|2),n.elementType=pf,n.lanes=s,n;case mf:return n=gi(13,t,e,r),n.elementType=mf,n.lanes=s,n;case gf:return n=gi(19,t,e,r),n.elementType=gf,n.lanes=s,n;case Ev:return Nu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Sv:o=10;break e;case wv:o=9;break e;case lp:o=11;break e;case cp:o=14;break e;case Ar:o=16,i=null;break e}throw Error(Se(130,n==null?n:typeof n,""))}return e=gi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ps(n,e,t,i){return n=gi(7,n,i,e),n.lanes=t,n}function Nu(n,e,t,i){return n=gi(22,n,i,e),n.elementType=Ev,n.lanes=t,n.stateNode={isHidden:!1},n}function ph(n,e,t){return n=gi(6,n,null,e),n.lanes=t,n}function mh(n,e,t){return e=gi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function qS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ku(0),this.expirationTimes=Ku(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ku(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Wp(n,e,t,i,r,s,o,a,l){return n=new qS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=gi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},bp(s),n}function KS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:no,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function m_(n){if(!n)return Yr;n=n._reactInternals;e:{if(As(n)!==n||n.tag!==1)throw Error(Se(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Jn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Se(171))}if(n.tag===1){var t=n.type;if(Jn(t))return mx(n,t,e)}return e}function g_(n,e,t,i,r,s,o,a,l){return n=Wp(t,i,!0,n,r,s,o,a,l),n.context=m_(null),t=n.current,i=kn(),r=Vr(t),s=lr(i,r),s.callback=e??null,Hr(t,s,r),n.current.lanes=r,ul(n,r,i),Qn(n,i),n}function Du(n,e,t,i){var r=e.current,s=kn(),o=Vr(r);return t=m_(t),e.context===null?e.context=t:e.pendingContext=t,e=lr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Hr(r,e,o),n!==null&&(Di(n,r,o,s),wc(n,r,o)),o}function cu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function N0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Xp(n,e){N0(n,e),(n=n.alternate)&&N0(n,e)}function ZS(){return null}var v_=typeof reportError=="function"?reportError:function(n){console.error(n)};function Yp(n){this._internalRoot=n}Uu.prototype.render=Yp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Se(409));Du(n,e,null,null)};Uu.prototype.unmount=Yp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ys(function(){Du(null,n,null,null)}),e[dr]=null}};function Uu(n){this._internalRoot=n}Uu.prototype.unstable_scheduleHydration=function(n){if(n){var e=qv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Rr.length&&e!==0&&e<Rr[t].priority;t++);Rr.splice(t,0,n),t===0&&Zv(n)}};function $p(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Fu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function D0(){}function JS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=cu(o);s.call(c)}}var o=g_(e,i,n,0,null,!1,!1,"",D0);return n._reactRootContainer=o,n[dr]=o.current,Xa(n.nodeType===8?n.parentNode:n),ys(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=cu(l);a.call(c)}}var l=Wp(n,0,!1,null,null,!1,!1,"",D0);return n._reactRootContainer=l,n[dr]=l.current,Xa(n.nodeType===8?n.parentNode:n),ys(function(){Du(e,l,t,i)}),l}function Ou(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=cu(o);a.call(l)}}Du(e,o,n,r)}else o=JS(t,e,n,r,i);return cu(o)}Yv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ma(e.pendingLanes);t!==0&&(fp(e,t|1),Qn(e,jt()),!(xt&6)&&(Po=jt()+500,Zr()))}break;case 13:ys(function(){var i=pr(n,1);if(i!==null){var r=kn();Di(i,n,1,r)}}),Xp(n,1)}};dp=function(n){if(n.tag===13){var e=pr(n,134217728);if(e!==null){var t=kn();Di(e,n,134217728,t)}Xp(n,134217728)}};$v=function(n){if(n.tag===13){var e=Vr(n),t=pr(n,e);if(t!==null){var i=kn();Di(t,n,e,i)}Xp(n,e)}};qv=function(){return Rt};Kv=function(n,e){var t=Rt;try{return Rt=n,e()}finally{Rt=t}};Af=function(n,e,t){switch(e){case"input":if(_f(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=bu(i);if(!r)throw Error(Se(90));Av(i),_f(i,r)}}}break;case"textarea":Cv(n,t);break;case"select":e=t.value,e!=null&&vo(n,!!t.multiple,e,!1)}};Uv=Bp;Fv=ys;var QS={usingClientEntryPoint:!1,Events:[fl,ao,bu,Nv,Dv,Bp]},ea={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},jS={bundleType:ea.bundleType,version:ea.version,rendererPackageName:ea.rendererPackageName,rendererConfig:ea.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=kv(n),n===null?null:n.stateNode},findFiberByHostInstance:ea.findFiberByHostInstance||ZS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{wu=Il.inject(jS),Wi=Il}catch{}}li.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=QS;li.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$p(e))throw Error(Se(200));return KS(n,e,null,t)};li.createRoot=function(n,e){if(!$p(n))throw Error(Se(299));var t=!1,i="",r=v_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Wp(n,1,!1,null,null,t,!1,i,r),n[dr]=e.current,Xa(n.nodeType===8?n.parentNode:n),new Yp(e)};li.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Se(188)):(n=Object.keys(n).join(","),Error(Se(268,n)));return n=kv(e),n=n===null?null:n.stateNode,n};li.flushSync=function(n){return ys(n)};li.hydrate=function(n,e,t){if(!Fu(e))throw Error(Se(200));return Ou(null,n,e,!0,t)};li.hydrateRoot=function(n,e,t){if(!$p(n))throw Error(Se(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=v_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=g_(e,null,n,1,t??null,r,!1,s,o),n[dr]=e.current,Xa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Uu(e)};li.render=function(n,e,t){if(!Fu(e))throw Error(Se(200));return Ou(null,n,e,!1,t)};li.unmountComponentAtNode=function(n){if(!Fu(n))throw Error(Se(40));return n._reactRootContainer?(ys(function(){Ou(null,null,n,!1,function(){n._reactRootContainer=null,n[dr]=null})}),!0):!1};li.unstable_batchedUpdates=Bp;li.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Fu(t))throw Error(Se(200));if(n==null||n._reactInternals===void 0)throw Error(Se(38));return Ou(n,e,t,!1,i)};li.version="18.3.1-next-f1338f8080-20240426";function x_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x_)}catch(n){console.error(n)}}x_(),xv.exports=li;var e1=xv.exports,__,U0=e1;__=U0.createRoot,U0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qp="187",t1=0,F0=1,n1=2,Pc=1,y_=2,va=3,Ms=0,jn=1,zn=2,ms=0,Ia=1,pi=2,O0=3,z0=4,i1=5,to=100,r1=101,s1=102,o1=103,a1=104,l1=200,c1=201,u1=202,h1=203,M_=204,S_=205,f1=206,d1=207,p1=208,m1=209,g1=210,v1=211,x1=212,_1=213,y1=214,sd=0,od=1,ad=2,el=3,ld=4,cd=5,ud=6,hd=7,w_=0,M1=1,S1=2,cr=0,Kp=1,Zp=2,Jp=3,zu=4,Qp=5,jp=6,em=7,E_=300,Lo=301,tl=302,Lc=303,gh=304,uu=1e3,or=1001,fd=1002,vn=1003,w1=1004,Nl=1005,qn=1006,vh=1007,Dr=1008,ri=1009,T_=1010,A_=1011,nl=1012,tm=1013,Yi=1014,Li=1015,Bn=1016,nm=1017,im=1018,Io=1020,b_=35902,C_=35899,R_=1021,P_=1022,Vi=1023,$r=1026,Ur=1027,rm=1028,sm=1029,Ss=1030,om=1031,am=1033,Ic=33776,Nc=33777,Dc=33778,Uc=33779,dd=35840,pd=35841,md=35842,gd=35843,vd=36196,xd=37492,_d=37496,yd=37488,Md=37489,hu=37490,Sd=37491,wd=37808,Ed=37809,Td=37810,Ad=37811,bd=37812,Cd=37813,Rd=37814,Pd=37815,Ld=37816,Id=37817,Nd=37818,Dd=37819,Ud=37820,Fd=37821,Od=36492,zd=36494,kd=36495,Bd=36283,Hd=36284,fu=36285,Gd=36286,E1=3200,Vd=0,T1=1,Lr="",ii="srgb",du="srgb-linear",pu="linear",bt="srgb",xh=7680,A1=519,b1=512,C1=513,R1=514,L_=515,P1=516,L1=517,I_=518,N_=519,D_=35044,_h=35048,k0="300 es",Ii=2e3,il=2001;function I1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function N1(){const n=mu("canvas");return n.style.display="block",n}const B0={};function gu(...n){const e="THREE."+n.shift();console.log(e,...n)}function U_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=U_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Mt(...n){n=U_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fc(...n){const e=n.join(" ");e in B0||(B0[e]=!0,Qe(...n))}function D1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const U1={[sd]:sd,[ad]:ud,[ld]:ld,[el]:cd,[od]:od,[ud]:ad,[hd]:hd,[cd]:el};class bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=Math.PI/180,vu=180/Math.PI;function Jr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function F1(n,e){return(n%e+e)%e}function Mh(n,e,t){return(1-t)*n+t*e}function O1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function F_(n,e){if(e.constructor===Float32Array)return n;const t=ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function O_(n,e){if(e.constructor===Float32Array)return n;const t=ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Mm=class Mm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mm.prototype.isVector2=!0;let Ae=Mm;class Cs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],p=i[r+3],f=s[o+0],m=s[o+1],g=s[o+2],M=s[o+3];if(p!==M||l!==f||c!==m||u!==g){let v=l*f+c*m+u*g+p*M;v<0&&(f=-f,m=-m,g=-g,M=-M,v=-v);let h=1-a;if(v<.9995){const d=Math.acos(v),_=Math.sin(d);h=Math.sin(h*d)/_,a=Math.sin(a*d)/_,l=l*h+f*a,c=c*h+m*a,u=u*h+g*a,p=p*h+M*a}else{l=l*h+f*a,c=c*h+m*a,u=u*h+g*a,p=p*h+M*a;const d=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=d,c*=d,u*=d,p*=d}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],p=s[o],f=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*p+l*m-c*f,e[t+1]=l*g+u*f+c*p-a*m,e[t+2]=c*g+u*m+a*f-l*p,e[t+3]=u*g-a*p-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),p=a(s/2),f=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*p+c*m*g,this._y=c*m*p-f*u*g,this._z=c*u*g+f*m*p,this._w=c*u*p-f*m*g;break;case"YXZ":this._x=f*u*p+c*m*g,this._y=c*m*p-f*u*g,this._z=c*u*g-f*m*p,this._w=c*u*p+f*m*g;break;case"ZXY":this._x=f*u*p-c*m*g,this._y=c*m*p+f*u*g,this._z=c*u*g+f*m*p,this._w=c*u*p-f*m*g;break;case"ZYX":this._x=f*u*p-c*m*g,this._y=c*m*p+f*u*g,this._z=c*u*g-f*m*p,this._w=c*u*p+f*m*g;break;case"YZX":this._x=f*u*p+c*m*g,this._y=c*m*p+f*u*g,this._z=c*u*g-f*m*p,this._w=c*u*p-f*m*g;break;case"XZY":this._x=f*u*p-c*m*g,this._y=c*m*p-f*u*g,this._z=c*u*g+f*m*p,this._w=c*u*p+f*m*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],p=t[10],f=i+a+p;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>p){const m=2*Math.sqrt(1+i-a-p);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>p){const m=2*Math.sqrt(1+a-i-p);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+p-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sm=class Sm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(H0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(H0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),p=2*(s*i-o*t);return this.x=t+l*c+o*p-a*u,this.y=i+l*u+a*c-s*p,this.z=r+l*p+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sm.prototype.isVector3=!0;let z=Sm;const Sh=new z,H0=new Cs,wm=class wm{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],p=i[7],f=i[2],m=i[5],g=i[8],M=r[0],v=r[3],h=r[6],d=r[1],_=r[4],y=r[7],T=r[2],A=r[5],x=r[8];return s[0]=o*M+a*d+l*T,s[3]=o*v+a*_+l*A,s[6]=o*h+a*y+l*x,s[1]=c*M+u*d+p*T,s[4]=c*v+u*_+p*A,s[7]=c*h+u*y+p*x,s[2]=f*M+m*d+g*T,s[5]=f*v+m*_+g*A,s[8]=f*h+m*y+g*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],p=u*o-a*c,f=a*l-u*s,m=c*s-o*l,g=t*p+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=p*M,e[1]=(r*c-u*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=m*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Fc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(e,t)),this}rotate(e){return Fc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-e)),this}translate(e,t){return Fc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wm.prototype.isMatrix3=!0;let tt=wm;const wh=new tt,G0=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),V0=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z1(){const n={enabled:!0,workingColorSpace:du,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=wo(r.r),r.g=wo(r.g),r.b=wo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?pu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[du]:{primaries:e,whitePoint:i,transfer:pu,toXYZ:G0,fromXYZ:V0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:G0,fromXYZ:V0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),n}const ht=z1();function ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Os;class k1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=mu("canvas")),Os.width=e.width,Os.height=e.height;const r=Os.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ur(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ur(t[i]/255)*255):t[i]=ur(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let B1=0;class lm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Eh(r[o].image)):s.push(Eh(r[o]))}else s=Eh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?k1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let H1=0;const Th=new z;class Pn extends bs{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=or,r=or,s=qn,o=Dr,a=Vi,l=ri,c=Pn.DEFAULT_ANISOTROPY,u=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Jr(),this.name="",this.source=new lm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==E_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uu:e.x=e.x-Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case fd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uu:e.y=e.y-Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case fd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=E_;Pn.DEFAULT_ANISOTROPY=1;const Em=class Em{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],p=l[8],f=l[1],m=l[5],g=l[9],M=l[2],v=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-M)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+M)<.1&&Math.abs(g+v)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(m+1)/2,T=(h+1)/2,A=(u+f)/4,x=(p+M)/4,S=(g+v)/4;return _>y&&_>T?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=A/i,s=x/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=x/s,r=S/s),this.set(i,r,s,t),this}let d=Math.sqrt((v-g)*(v-g)+(p-M)*(p-M)+(f-u)*(f-u));return Math.abs(d)<.001&&(d=1),this.x=(v-g)/d,this.y=(p-M)/d,this.z=(f-u)/d,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Em.prototype.isVector4=!0;let Yt=Em;class G1 extends bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Pn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new lm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends G1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class z_ extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class V1 extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Mu=class Mu{constructor(e,t,i,r,s,o,a,l,c,u,p,f,m,g,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,p,f,m,g,M,v)}set(e,t,i,r,s,o,a,l,c,u,p,f,m,g,M,v){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=p,h[14]=f,h[3]=m,h[7]=g,h[11]=M,h[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/zs.setFromMatrixColumn(e,0).length(),s=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const f=o*u,m=o*p,g=a*u,M=a*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=m+g*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*p,g=c*u,M=c*p;t[0]=f+M*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*p,g=c*u,M=c*p;t[0]=f-M*a,t[4]=-o*p,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*p,g=a*u,M=a*p;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+M,t[1]=l*p,t[5]=M*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,g=a*l,M=a*c;t[0]=l*u,t[4]=M-f*p,t[8]=g*p+m,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*p+g,t[10]=f-M*p}else if(e.order==="XZY"){const f=o*l,m=o*c,g=a*l,M=a*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=f*p+M,t[5]=o*u,t[9]=m*p-g,t[2]=g*p-m,t[6]=a*u,t[10]=M*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W1,e,X1)}lookAt(e,t,i){const r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),yr.crossVectors(i,ei),yr.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),yr.crossVectors(i,ei)),yr.normalize(),Dl.crossVectors(ei,yr),r[0]=yr.x,r[4]=Dl.x,r[8]=ei.x,r[1]=yr.y,r[5]=Dl.y,r[9]=ei.y,r[2]=yr.z,r[6]=Dl.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],p=i[5],f=i[9],m=i[13],g=i[2],M=i[6],v=i[10],h=i[14],d=i[3],_=i[7],y=i[11],T=i[15],A=r[0],x=r[4],S=r[8],I=r[12],C=r[1],L=r[5],G=r[9],Y=r[13],F=r[2],$=r[6],J=r[10],B=r[14],R=r[3],P=r[7],V=r[11],Z=r[15];return s[0]=o*A+a*C+l*F+c*R,s[4]=o*x+a*L+l*$+c*P,s[8]=o*S+a*G+l*J+c*V,s[12]=o*I+a*Y+l*B+c*Z,s[1]=u*A+p*C+f*F+m*R,s[5]=u*x+p*L+f*$+m*P,s[9]=u*S+p*G+f*J+m*V,s[13]=u*I+p*Y+f*B+m*Z,s[2]=g*A+M*C+v*F+h*R,s[6]=g*x+M*L+v*$+h*P,s[10]=g*S+M*G+v*J+h*V,s[14]=g*I+M*Y+v*B+h*Z,s[3]=d*A+_*C+y*F+T*R,s[7]=d*x+_*L+y*$+T*P,s[11]=d*S+_*G+y*J+T*V,s[15]=d*I+_*Y+y*B+T*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],p=e[6],f=e[10],m=e[14],g=e[3],M=e[7],v=e[11],h=e[15],d=l*m-c*f,_=a*m-c*p,y=a*f-l*p,T=o*m-c*u,A=o*f-l*u,x=o*p-a*u;return t*(M*d-v*_+h*y)-i*(g*d-v*T+h*A)+r*(g*_-M*T+h*x)-s*(g*y-M*A+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],p=e[9],f=e[10],m=e[11],g=e[12],M=e[13],v=e[14],h=e[15],d=t*a-i*o,_=t*l-r*o,y=t*c-s*o,T=i*l-r*a,A=i*c-s*a,x=r*c-s*l,S=u*M-p*g,I=u*v-f*g,C=u*h-m*g,L=p*v-f*M,G=p*h-m*M,Y=f*h-m*v,F=d*Y-_*G+y*L+T*C-A*I+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/F;return e[0]=(a*Y-l*G+c*L)*$,e[1]=(r*G-i*Y-s*L)*$,e[2]=(M*x-v*A+h*T)*$,e[3]=(f*A-p*x-m*T)*$,e[4]=(l*C-o*Y-c*I)*$,e[5]=(t*Y-r*C+s*I)*$,e[6]=(v*y-g*x-h*_)*$,e[7]=(u*x-f*y+m*_)*$,e[8]=(o*G-a*C+c*S)*$,e[9]=(i*C-t*G-s*S)*$,e[10]=(g*A-M*y+h*d)*$,e[11]=(p*y-u*A-m*d)*$,e[12]=(a*I-o*L-l*S)*$,e[13]=(t*L-i*I+r*S)*$,e[14]=(M*_-g*T-v*d)*$,e[15]=(u*T-p*_+f*d)*$,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,p=a+a,f=s*c,m=s*u,g=s*p,M=o*u,v=o*p,h=a*p,d=l*c,_=l*u,y=l*p,T=i.x,A=i.y,x=i.z;return r[0]=(1-(M+h))*T,r[1]=(m+y)*T,r[2]=(g-_)*T,r[3]=0,r[4]=(m-y)*A,r[5]=(1-(f+h))*A,r[6]=(v+d)*A,r[7]=0,r[8]=(g+_)*x,r[9]=(v-d)*x,r[10]=(1-(f+M))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=zs.set(r[0],r[1],r[2]).length();const a=zs.set(r[4],r[5],r[6]).length(),l=zs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ei.copy(this);const c=1/o,u=1/a,p=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=p,Ei.elements[9]*=p,Ei.elements[10]*=p,t.setFromRotationMatrix(Ei),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ii,l=!1){const c=this.elements,u=2*s/(t-e),p=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r);let g,M;if(l)g=s/(o-s),M=o*s/(o-s);else if(a===Ii)g=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===il)g=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ii,l=!1){const c=this.elements,u=2/(t-e),p=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r);let g,M;if(l)g=1/(o-s),M=o/(o-s);else if(a===Ii)g=-2/(o-s),M=-(o+s)/(o-s);else if(a===il)g=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Mu.prototype.isMatrix4=!0;let St=Mu;const zs=new z,Ei=new St,W1=new z(0,0,0),X1=new z(1,1,1),yr=new z,Dl=new z,ei=new z,W0=new St,X0=new Cs;class gr{constructor(e=0,t=0,i=0,r=gr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],p=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return W0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(W0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return X0.setFromEuler(this),this.setFromQuaternion(X0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gr.DEFAULT_ORDER="XYZ";class k_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Y1=0;const Y0=new z,ks=new Cs,Zi=new St,Ul=new z,ta=new z,$1=new z,q1=new Cs,$0=new z(1,0,0),q0=new z(0,1,0),K0=new z(0,0,1),Z0={type:"added"},K1={type:"removed"},Bs={type:"childadded",child:null},Ah={type:"childremoved",child:null};class Jt extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new z,t=new gr,i=new Cs,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new tt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new k_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis($0,e)}rotateY(e){return this.rotateOnAxis(q0,e)}rotateZ(e){return this.rotateOnAxis(K0,e)}translateOnAxis(e,t){return Y0.copy(e).applyQuaternion(this.quaternion),this.position.add(Y0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($0,e)}translateY(e){return this.translateOnAxis(q0,e)}translateZ(e){return this.translateOnAxis(K0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ul.copy(e):Ul.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ta,Ul,this.up):Zi.lookAt(Ul,ta,this.up),this.quaternion.setFromRotationMatrix(Zi),r&&(Zi.extractRotation(r.matrixWorld),ks.setFromRotationMatrix(Zi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Z0),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K1),Ah.child=e,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Z0),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,$1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,q1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),p=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new z(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class At extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z1={type:"move"};class bh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),h=this._getHandJoint(c,M);v!==null&&(h.matrix.fromArray(v.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=v.radius),h.visible=v!==null}const u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const B_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Ch(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class nt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=F1(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ch(o,s,e+1/3),this.g=Ch(o,s,e),this.b=Ch(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=ii){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){const i=B_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return ht.workingToColorSpace(Cn.copy(this),e),Math.round(ct(Cn.r*255,0,255))*65536+Math.round(ct(Cn.g*255,0,255))*256+Math.round(ct(Cn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=ii){ht.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,r=Cn.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(Fl);const i=Mh(Mr.h,Fl.h,t),r=Mh(Mr.s,Fl.s,t),s=Mh(Mr.l,Fl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new nt;nt.NAMES=B_;class Bu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new Bu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class H_ extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new z,Ji=new z,Rh=new z,Qi=new z,Hs=new z,Gs=new z,J0=new z,Ph=new z,Lh=new z,Ih=new z,Nh=new Yt,Dh=new Yt,Uh=new Yt;class mi{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ti.subVectors(e,t),r.cross(Ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ti.subVectors(r,t),Ji.subVectors(i,t),Rh.subVectors(e,t);const o=Ti.dot(Ti),a=Ti.dot(Ji),l=Ti.dot(Rh),c=Ji.dot(Ji),u=Ji.dot(Rh),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;const f=1/p,m=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Nh.setScalar(0),Dh.setScalar(0),Uh.setScalar(0),Nh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,i),Uh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Nh,s.x),o.addScaledVector(Dh,s.y),o.addScaledVector(Uh,s.z),o}static isFrontFacing(e,t,i,r){return Ti.subVectors(i,t),Ji.subVectors(e,t),Ti.cross(Ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ti.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return mi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Hs.subVectors(r,i),Gs.subVectors(s,i),Ph.subVectors(e,i);const l=Hs.dot(Ph),c=Gs.dot(Ph);if(l<=0&&c<=0)return t.copy(i);Lh.subVectors(e,r);const u=Hs.dot(Lh),p=Gs.dot(Lh);if(u>=0&&p<=u)return t.copy(r);const f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Hs,o);Ih.subVectors(e,s);const m=Hs.dot(Ih),g=Gs.dot(Ih);if(g>=0&&m<=g)return t.copy(s);const M=m*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Gs,a);const v=u*g-m*p;if(v<=0&&p-u>=0&&m-g>=0)return J0.subVectors(s,r),a=(p-u)/(p-u+(m-g)),t.copy(r).addScaledVector(J0,a);const h=1/(v+M+f);return o=M*h,a=f*h,t.copy(i).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Qr{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ol.copy(i.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),zl.subVectors(this.max,na),Vs.subVectors(e.a,na),Ws.subVectors(e.b,na),Xs.subVectors(e.c,na),Sr.subVectors(Ws,Vs),wr.subVectors(Xs,Ws),ts.subVectors(Vs,Xs);let t=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-ts.z,ts.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,ts.z,0,-ts.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-ts.y,ts.x,0];return!Fh(t,Vs,Ws,Xs,zl)||(t=[1,0,0,0,1,0,0,0,1],!Fh(t,Vs,Ws,Xs,zl))?!1:(kl.crossVectors(Sr,wr),t=[kl.x,kl.y,kl.z],Fh(t,Vs,Ws,Xs,zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ji=[new z,new z,new z,new z,new z,new z,new z,new z],Ai=new z,Ol=new Qr,Vs=new z,Ws=new z,Xs=new z,Sr=new z,wr=new z,ts=new z,na=new z,zl=new z,kl=new z,ns=new z;function Fh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ns.fromArray(n,s);const a=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),u=i.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const en=new z,Bl=new Ae;let J1=0;class xi extends bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=D_,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=e!==void 0?ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXY(t,Bl.x,Bl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):F_(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):O_(e,this.array)}}class G_ extends xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class V_ extends xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends xi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Q1=new Qr,ia=new z,Oh=new z;class Ho{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Q1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);const t=ia.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(Oh)),this.expandByPoint(ia.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let j1=0;const ui=new St,zh=new Jt,Ys=new z,ti=new Qr,ra=new Qr,fn=new z;class sn extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I1(e)?V_:G_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(ti.min,ra.min),ti.expandByPoint(fn),fn.addVectors(ti.max,ra.max),ti.expandByPoint(fn)):(ti.expandByPoint(ra.min),ti.expandByPoint(ra.max))}ti.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(fn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fn.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),fn.add(Ys)),r=Math.max(r,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new xi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;const u=new z,p=new z,f=new z,m=new Ae,g=new Ae,M=new Ae,v=new z,h=new z;function d(I,C,L){c[I]=c[C]=c[L]=1,u.fromBufferAttribute(i,I),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,L),m.fromBufferAttribute(s,I),g.fromBufferAttribute(s,C),M.fromBufferAttribute(s,L),p.sub(u),f.sub(u),g.sub(m),M.sub(m);const G=1/(g.x*M.y-M.x*g.y);isFinite(G)&&(v.copy(p).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(G),h.copy(f).multiplyScalar(g.x).addScaledVector(p,-M.x).multiplyScalar(G),a[I].add(v),a[C].add(v),a[L].add(v),l[I].add(h),l[C].add(h),l[L].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,C=_.length;I<C;++I){const L=_[I],G=L.start,Y=L.count;for(let F=G,$=G+Y;F<$;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const y=new z,T=new z,A=new z,x=new z;function S(I){A.fromBufferAttribute(r,I),x.copy(A);const C=a[I];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(x,C);const G=T.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,G)}for(let I=0,C=i.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,p=new z;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,p=a.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*u;for(let h=0;h<u;h++)f[g++]=c[m++]}return new xi(f,u,p)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,p=c.length;u<p;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){const m=c[p];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],p=s[c];for(let f=0,m=p.length;f<m;f++)u.push(p[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ew{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=D_,this.updateRanges=[],this.version=0,this.uuid=Jr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Q0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Q0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Q0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Jr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Nn=new z;class xu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ku(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){gu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):F_(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):O_(e,this.data.array)}}const kh=new z,tw=new z,nw=new tt;class Cr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=kh.subVectors(i,t).cross(tw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(kh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||nw.getNormalMatrix(e),r=this.coplanarPoint(kh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let iw=0;class Rs extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iw++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Ia,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=M_,this.blendDst=S_,this.blendEquation=to,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=el,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xh,this.stencilZFail=xh,this.stencilZPass=xh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class fs extends Rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $s;const sa=new z,qs=new z,Ks=new z,Zs=new Ae,oa=new Ae,W_=new St,Hl=new z,aa=new z,Gl=new z,j0=new Ae,Bh=new Ae,eg=new Ae;class mo extends Jt{constructor(e=new fs){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ew(t,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new xu(i,3,0,!1)),$s.setAttribute("uv",new xu(i,2,3,!1))}this.geometry=$s,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),W_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ks.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Vl(Hl.set(-.5,-.5,0),Ks,o,qs,r,s),Vl(aa.set(.5,-.5,0),Ks,o,qs,r,s),Vl(Gl.set(.5,.5,0),Ks,o,qs,r,s),j0.set(0,0),Bh.set(1,0),eg.set(1,1);let a=e.ray.intersectTriangle(Hl,aa,Gl,!1,sa);if(a===null&&(Vl(aa.set(-.5,.5,0),Ks,o,qs,r,s),Bh.set(0,1),a=e.ray.intersectTriangle(Hl,Gl,aa,!1,sa),a===null))return;const l=e.ray.origin.distanceTo(sa);l<e.near||l>e.far||t.push({distance:l,point:sa.clone(),uv:mi.getInterpolation(sa,Hl,aa,Gl,j0,Bh,eg,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Vl(n,e,t,i,r,s){Zs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(oa.x=s*Zs.x-r*Zs.y,oa.y=r*Zs.x+s*Zs.y):oa.copy(Zs),n.copy(e),n.x+=oa.x,n.y+=oa.y,n.applyMatrix4(W_)}const er=new z,Hh=new z,Wl=new z,Xl=new z;class X_{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Hh.copy(e).add(t).multiplyScalar(.5),Wl.copy(t).sub(e).normalize(),Xl.copy(this.origin).sub(Hh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Wl),a=Xl.dot(this.direction),l=-Xl.dot(Wl),c=Xl.lengthSq(),u=Math.abs(1-o*o);let p,f,m,g;if(u>0)if(p=o*l-a,f=o*a-l,g=s*u,p>=0)if(f>=-g)if(f<=g){const M=1/u;p*=M,f*=M,m=p*(p+o*f+2*a)+f*(o*p+f+2*l)+c}else f=s,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+c;else f=-s,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+c;else f<=-g?(p=Math.max(0,-(-o*s+a)),f=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+f*(f+2*l)+c):f<=g?(p=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(p=Math.max(0,-(o*s+a)),f=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+f*(f+2*l)+c);else f=o>0?-s:s,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Hh).addScaledVector(Wl,f),m}intersectSphere(e,t){if(e.radius<0)return null;er.subVectors(e.center,this.origin);const i=er.dot(this.direction),r=er.dot(er)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,p=e.x-o.x,f=e.y-o.y,m=e.z-o.z,g=t.x-o.x,M=t.y-o.y,v=t.z-o.z,h=i.x-o.x,d=i.y-o.y,_=i.z-o.z,y=Math.abs(l),T=Math.abs(c),A=Math.abs(u);let x,S,I,C,L,G,Y,F,$,J,B,R;if(y>=T&&y>=A?(I=l,G=p,$=g,R=h,l>=0?(x=c,S=u,C=f,L=m,Y=M,F=v,J=d,B=_):(x=u,S=c,C=m,L=f,Y=v,F=M,J=_,B=d)):T>=A?(I=c,G=f,$=M,R=d,c>=0?(x=u,S=l,C=m,L=p,Y=v,F=g,J=_,B=h):(x=l,S=u,C=p,L=m,Y=g,F=v,J=h,B=_)):(I=u,G=m,$=v,R=_,u>=0?(x=l,S=c,C=p,L=f,Y=g,F=M,J=h,B=d):(x=c,S=l,C=f,L=p,Y=M,F=g,J=d,B=h)),I===0)return null;const P=x/I,V=S/I,Z=1/I,ge=C-P*G,Ue=L-V*G,ee=Y-P*$,de=F-V*$,Te=J-P*R,ve=B-V*R,ye=Te*de-ve*ee,De=ge*ve-Ue*Te,lt=ee*Ue-de*ge;if(r){if(ye<0||De<0||lt<0)return null}else if((ye<0||De<0||lt<0)&&(ye>0||De>0||lt>0))return null;const ke=ye+De+lt;if(ke===0)return null;const it=Z*(ye*G+De*$+lt*R);return(ke>0?it<0:it>0)?null:this.at(it/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class di extends Rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=w_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tg=new St,is=new X_,Yl=new Ho,ng=new z,$l=new z,ql=new z,Kl=new z,Gh=new z,Zl=new z,ig=new z,Jl=new z;class me extends Jt{constructor(e=new sn,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Zl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],p=s[l];u!==0&&(Gh.fromBufferAttribute(p,e),o?Zl.addScaledVector(Gh,u):Zl.addScaledVector(Gh.sub(t),u))}t.add(Zl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(Yl.containsPoint(is.origin)===!1&&(is.intersectSphere(Yl,ng)===null||is.origin.distanceToSquared(ng)>(e.far-e.near)**2))&&(tg.copy(s).invert(),is.copy(e.ray).applyMatrix4(tg),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const v=f[g],h=o[v.materialIndex],d=Math.max(v.start,m.start),_=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let y=d,T=_;y<T;y+=3){const A=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);r=Ql(this,h,e,i,c,u,p,A,x,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let v=g,h=M;v<h;v+=3){const d=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);r=Ql(this,o,e,i,c,u,p,d,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const v=f[g],h=o[v.materialIndex],d=Math.max(v.start,m.start),_=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let y=d,T=_;y<T;y+=3){const A=y,x=y+1,S=y+2;r=Ql(this,h,e,i,c,u,p,A,x,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let v=g,h=M;v<h;v+=3){const d=v,_=v+1,y=v+2;r=Ql(this,o,e,i,c,u,p,d,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function rw(n,e,t,i,r,s,o,a){let l;if(e.side===jn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ms,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Jl);return c<t.near||c>t.far?null:{distance:c,point:Jl.clone(),object:n}}function Ql(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,$l),n.getVertexPosition(l,ql),n.getVertexPosition(c,Kl);const u=rw(n,e,t,i,$l,ql,Kl,ig);if(u){const p=new z;mi.getBarycoord(ig,$l,ql,Kl,p),r&&(u.uv=mi.getInterpolatedAttribute(r,a,l,c,p,new Ae)),s&&(u.uv1=mi.getInterpolatedAttribute(s,a,l,c,p,new Ae)),o&&(u.normal=mi.getInterpolatedAttribute(o,a,l,c,p,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new z,materialIndex:0};mi.getNormal($l,ql,Kl,f.normal),u.face=f,u.barycoord=p}return u}class Y_ extends Pn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=vn,u=vn,p,f){super(null,o,a,l,c,u,r,s,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rg extends xi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Js=new St,sg=new St,jl=[],og=new Qr,sw=new St,la=new me,ca=new Ho;class Vh extends me{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,sw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),og.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(og)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),ca.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),e.ray.intersectsSphere(ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Js),sg.multiplyMatrices(i,Js),la.matrixWorld=sg,la.raycast(e,jl);for(let o=0,a=jl.length;o<a;o++){const l=jl[o];l.instanceId=s,l.object=this,t.push(l)}jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Y_(new Float32Array(r*this.count),r,this.count,rm,Li));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rs=new Ho,ow=new Ae(.5,.5),ec=new z;class rl{constructor(e=new Cr,t=new Cr,i=new Cr,r=new Cr,s=new Cr,o=new Cr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],p=s[5],f=s[6],m=s[7],g=s[8],M=s[9],v=s[10],h=s[11],d=s[12],_=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-o,m-u,h-g,T-d).normalize(),r[1].setComponents(c+o,m+u,h+g,T+d).normalize(),r[2].setComponents(c+a,m+p,h+M,T+_).normalize(),r[3].setComponents(c-a,m-p,h-M,T-_).normalize(),i)r[4].setComponents(l,f,v,y).normalize(),r[5].setComponents(c-l,m-f,h-v,T-y).normalize();else if(r[4].setComponents(c-l,m-f,h-v,T-y).normalize(),t===Ii)r[5].setComponents(c+l,m+f,h+v,T+y).normalize();else if(t===il)r[5].setComponents(l,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=ow.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ag=new St;class cm{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];ag.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new rl),i[r].setFromProjectionMatrix(ag,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new cm().copy(this)}}class aw extends Rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lg=new St,Wd=new X_,tc=new Ho,nc=new z;class lw extends Jt{constructor(e=new sn,t=new aw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),tc.radius+=s,e.ray.intersectsSphere(tc)===!1)return;lg.copy(r).invert(),Wd.copy(e.ray).applyMatrix4(lg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,p=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=f,M=m;g<M;g++){const v=c.getX(g);nc.fromBufferAttribute(p,v),cg(nc,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let g=f,M=m;g<M;g++)nc.fromBufferAttribute(p,g),cg(nc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function cg(n,e,t,i,r,s,o){const a=Wd.distanceSqToPoint(n);if(a<t){const l=new z;Wd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class $_ extends Pn{constructor(e=[],t=Lo,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cw extends Pn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class No extends Pn{constructor(e,t,i=Yi,r,s,o,a=vn,l=vn,c,u=$r,p=1){if(u!==$r&&u!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:p};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class q_ extends No{constructor(e,t=Yi,i=Lo,r,s,o=vn,a=vn,l,c=$r){const u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class K_ extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kt extends sn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],p=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2));function g(M,v,h,d,_,y,T,A,x,S,I){const C=y/x,L=T/S,G=y/2,Y=T/2,F=A/2,$=x+1,J=S+1;let B=0,R=0;const P=new z;for(let V=0;V<J;V++){const Z=V*L-Y;for(let ge=0;ge<$;ge++){const Ue=ge*C-G;P[M]=Ue*d,P[v]=Z*_,P[h]=F,c.push(P.x,P.y,P.z),P[M]=0,P[v]=0,P[h]=A>0?1:-1,u.push(P.x,P.y,P.z),p.push(ge/x),p.push(1-V/S),B+=1}}for(let V=0;V<S;V++)for(let Z=0;Z<x;Z++){const ge=f+Z+$*V,Ue=f+Z+$*(V+1),ee=f+(Z+1)+$*(V+1),de=f+(Z+1)+$*V;l.push(ge,Ue,de),l.push(Ue,ee,de),R+=6}a.addGroup(m,R,I),m+=R,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ws extends sn{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,p=Math.PI/2*e,f=t,m=2*p+f,g=i*2+s,M=r+1,v=new z,h=new z;for(let d=0;d<=g;d++){let _=0,y=0,T=0,A=0;if(d<=i){const I=d/i,C=I*Math.PI/2;y=-u-e*Math.cos(C),T=e*Math.sin(C),A=-e*Math.cos(C),_=I*p}else if(d<=i+s){const I=(d-i)/s;y=-u+I*t,T=e,A=0,_=p+I*f}else{const I=(d-i-s)/i,C=I*Math.PI/2;y=u+e*Math.sin(C),T=e*Math.cos(C),A=e*Math.sin(C),_=p+f+I*p}const x=Math.max(0,Math.min(1,_/m));let S=0;d===0?S=.5/r:d===g&&(S=-.5/r);for(let I=0;I<=r;I++){const C=I/r,L=C*Math.PI*2,G=Math.sin(L),Y=Math.cos(L);h.x=-T*Y,h.y=y,h.z=T*G,a.push(h.x,h.y,h.z),v.set(-T*Y,A,T*G),v.normalize(),l.push(v.x,v.y,v.z),c.push(C+S,x)}if(d>0){const I=(d-1)*M;for(let C=0;C<r;C++){const L=I+C,G=I+C+1,Y=d*M+C,F=d*M+C+1;o.push(L,G,Y),o.push(G,F,Y)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ir extends sn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new z,u=new Ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){const m=i+p/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ut extends sn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],p=[],f=[],m=[];let g=0;const M=[],v=i/2;let h=0;d(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function d(){const y=new z,T=new z;let A=0;const x=(t-e)/i;for(let S=0;S<=s;S++){const I=[],C=S/s,L=C*(t-e)+e;for(let G=0;G<=r;G++){const Y=G/r,F=Y*l+a,$=Math.sin(F),J=Math.cos(F);T.x=L*$,T.y=-C*i+v,T.z=L*J,p.push(T.x,T.y,T.z),y.set($,x,J).normalize(),f.push(y.x,y.y,y.z),m.push(Y,1-C),I.push(g++)}M.push(I)}for(let S=0;S<r;S++)for(let I=0;I<s;I++){const C=M[I][S],L=M[I+1][S],G=M[I+1][S+1],Y=M[I][S+1];(e>0||I!==0)&&(u.push(C,L,Y),A+=3),(t>0||I!==s-1)&&(u.push(L,G,Y),A+=3)}c.addGroup(h,A,0),h+=A}function _(y){const T=g,A=new Ae,x=new z;let S=0;const I=y===!0?e:t,C=y===!0?1:-1;for(let G=1;G<=r;G++)p.push(0,v*C,0),f.push(0,C,0),m.push(.5,.5),g++;const L=g;for(let G=0;G<=r;G++){const F=G/r*l+a,$=Math.cos(F),J=Math.sin(F);x.x=I*J,x.y=v*C,x.z=I*$,p.push(x.x,x.y,x.z),f.push(0,C,0),A.x=$*.5+.5,A.y=J*.5*C+.5,m.push(A.x,A.y),g++}for(let G=0;G<r;G++){const Y=T+G,F=L+G;y===!0?u.push(F,F+1,Y):u.push(F+1,F,Y),S+=3}c.addGroup(h,S,y===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Na extends Ut{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Na(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ae:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,r=[],s=[],o=[],a=new z,l=new St;for(let m=0;m<=e;m++){const g=m/e;r[m]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),p=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ct(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(ct(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class um extends $i{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*p+this.aX,c=f*p+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uw extends um{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function hm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,p){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+p)+(l-a)/p;f*=u,m*=u,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const ug=new z,hg=new z,Wh=new hm,Xh=new hm,Yh=new hm;class Z_ extends $i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(hg.subVectors(r[0],r[1]).add(r[0]),c=hg);const p=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ug.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ug),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(p),m),M=Math.pow(p.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(u),m);M<1e-4&&(M=1),g<1e-4&&(g=M),v<1e-4&&(v=M),Wh.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,g,M,v),Xh.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,g,M,v),Yh.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,g,M,v)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),Xh.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),Yh.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return i.set(Wh.calc(l),Xh.calc(l),Yh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function fg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function hw(n,e){const t=1-n;return t*t*e}function fw(n,e){return 2*(1-n)*n*e}function dw(n,e){return n*n*e}function Da(n,e,t,i){return hw(n,e)+fw(n,t)+dw(n,i)}function pw(n,e){const t=1-n;return t*t*t*e}function mw(n,e){const t=1-n;return 3*t*t*n*e}function gw(n,e){return 3*(1-n)*n*n*e}function vw(n,e){return n*n*n*e}function Ua(n,e,t,i,r){return pw(n,e)+mw(n,t)+gw(n,i)+vw(n,r)}class J_ extends $i{constructor(e=new Ae,t=new Ae,i=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ae){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xw extends $i{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ua(e,r.x,s.x,o.x,a.x),Ua(e,r.y,s.y,o.y,a.y),Ua(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Q_ extends $i{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _w extends $i{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class j_ extends $i{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ey extends $i{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Da(e,r.x,s.x,o.x),Da(e,r.y,s.y,o.y),Da(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ty extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],p=r[o>r.length-3?r.length-1:o+2];return i.set(fg(a,l.x,c.x,u.x,p.x),fg(a,l.y,c.y,u.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}}var Xd=Object.freeze({__proto__:null,ArcCurve:uw,CatmullRomCurve3:Z_,CubicBezierCurve:J_,CubicBezierCurve3:xw,EllipseCurve:um,LineCurve:Q_,LineCurve3:_w,QuadraticBezierCurve:j_,QuadraticBezierCurve3:ey,SplineCurve:ty});class yw extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Xd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class dg extends yw{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Q_(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new j_(this.currentPoint.clone(),new Ae(e,t),new Ae(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new J_(this.currentPoint.clone(),new Ae(e,t),new Ae(i,r),new Ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new ty(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new um(e,t,i,r,s,o,a,l);if(this.curves.length>0){const p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ny extends dg{constructor(e){super(e),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new dg().fromJSON(r))}return this}}function Mw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=iy(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Aw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,p=l;for(let f=t;f<r;f+=t){const m=n[f],g=n[f+1];m<a&&(a=m),g<l&&(l=g),m>u&&(u=m),g>p&&(p=g)}c=Math.max(u-a,p-l),c=c!==0?32767/c:0}return sl(s,o,t,a,l,c,0),o}function iy(n,e,t,i,r){let s;if(r===Ow(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=pg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=pg(o/i|0,n[o],n[o+1],s);return s&&Do(s,s.next)&&(al(s),s=s.next),s}function Es(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Do(t,t.next)||$t(t.prev,t,t.next)===0)){if(al(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function sl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Lw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?ww(n,i,r,s):Sw(n)){e.push(l.i,n.i,c.i),al(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ew(Es(n),e),sl(n,e,t,i,r,s,2)):o===2&&Tw(n,e,t,i,r,s):sl(Es(n),e,t,i,r,s,1);break}}}function Sw(n){const e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),p=Math.min(a,l,c),f=Math.max(r,s,o),m=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=p&&g.y<=m&&xa(r,a,s,l,o,c,g.x,g.y)&&$t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ww(n,e,t,i){const r=n.prev,s=n,o=n.next;if($t(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,p=s.y,f=o.y,m=Math.min(a,l,c),g=Math.min(u,p,f),M=Math.max(a,l,c),v=Math.max(u,p,f),h=Yd(m,g,e,t,i),d=Yd(M,v,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=h&&y&&y.z<=d;){if(_.x>=m&&_.x<=M&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&xa(a,u,l,p,c,f,_.x,_.y)&&$t(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&xa(a,u,l,p,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=h;){if(_.x>=m&&_.x<=M&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&xa(a,u,l,p,c,f,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=d;){if(y.x>=m&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&xa(a,u,l,p,c,f,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ew(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Do(i,r)&&sy(i,t,t.next,r)&&ol(i,r)&&ol(r,i)&&(e.push(i.i,t.i,r.i),al(t),al(t.next),t=n=r),t=t.next}while(t!==n);return Es(t)}function Tw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dw(o,a)){let l=oy(o,a);o=Es(o,o.next),l=Es(l,l.next),sl(o,e,t,i,r,s,0),sl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Aw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=iy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Nw(c))}r.sort(bw);for(let s=0;s<r.length;s++)t=Cw(r[s],t);return t}function bw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Cw(n,e){const t=Rw(n,e);if(!t)return e;const i=oy(t,n);return Es(i,i.next),Es(t,t.next)}function Rw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Do(n,t))return t;do{if(Do(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>s&&(s=p,o=t.x<t.next.x?t:t.next,p===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ry(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const p=Math.abs(r-t.y)/(i-t.x);ol(t,n)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&Pw(o,t)))&&(o=t,u=p)}t=t.next}while(t!==a);return o}function Pw(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function Lw(n,e,t,i){let r=n;do r.z===0&&(r.z=Yd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Iw(r)}function Iw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Yd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Nw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ry(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function xa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&ry(n,e,t,i,r,s,o,a)}function Dw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Uw(n,e)&&(ol(n,e)&&ol(e,n)&&Fw(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||Do(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Do(n,e){return n.x===e.x&&n.y===e.y}function sy(n,e,t,i){const r=rc($t(n,e,t)),s=rc($t(n,e,i)),o=rc($t(t,i,n)),a=rc($t(t,i,e));return!!(r!==s&&o!==a||r===0&&ic(n,t,e)||s===0&&ic(n,i,e)||o===0&&ic(t,n,i)||a===0&&ic(t,e,i))}function ic(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function rc(n){return n>0?1:n<0?-1:0}function Uw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ol(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function Fw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function oy(n,e){const t=$d(n.i,n.x,n.y),i=$d(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function pg(n,e,t,i){const r=$d(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function al(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $d(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ow(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class zw{static triangulate(e,t,i=2){return Mw(e,t,i)}}class Fa{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Fa.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];mg(e),gg(i,e);let o=e.length;t.forEach(mg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,gg(i,t[l]);const a=zw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function mg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ar extends sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,p=e/a,f=t/l,m=[],g=[],M=[],v=[];for(let h=0;h<u;h++){const d=h*f-o;for(let _=0;_<c;_++){const y=_*p-s;g.push(y,-d,0),M.push(0,0,1),v.push(_/a),v.push(1-h/l)}}for(let h=0;h<l;h++)for(let d=0;d<a;d++){const _=d+c*h,y=d+c*(h+1),T=d+1+c*(h+1),A=d+1+c*h;m.push(_,y,A),m.push(y,T,A)}this.setIndex(m),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(M,3)),this.setAttribute("uv",new ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.widthSegments,e.heightSegments)}}class fm extends sn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let p=e;const f=(t-e)/r,m=new z,g=new Ae;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const h=s+v/i*o;m.x=p*Math.cos(h),m.y=p*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}p+=f}for(let M=0;M<r;M++){const v=M*(i+1);for(let h=0;h<i;h++){const d=h+v,_=d,y=d+i+1,T=d+i+2,A=d+1;a.push(_,y,A),a.push(y,T,A)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dm extends sn{constructor(e=new ny([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(s,3)),this.setAttribute("uv",new ft(o,2));function c(u){const p=r.length/3,f=u.extractPoints(t);let m=f.shape;const g=f.holes;Fa.isClockWise(m)===!1&&(m=m.reverse());for(let v=0,h=g.length;v<h;v++){const d=g[v];Fa.isClockWise(d)===!0&&(g[v]=d.reverse())}const M=Fa.triangulateShape(m,g);for(let v=0,h=g.length;v<h;v++){const d=g[v];m=m.concat(d)}for(let v=0,h=m.length;v<h;v++){const d=m[v];r.push(d.x,d.y,0),s.push(0,0,1),o.push(d.x,d.y)}for(let v=0,h=M.length;v<h;v++){const d=M[v],_=d[0]+p,y=d[1]+p,T=d[2]+p;i.push(_,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return kw(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new dm(i,e.curveSegments)}}function kw(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Bt extends sn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],p=new z,f=new z,m=[],g=[],M=[],v=[];for(let h=0;h<=i;h++){const d=[],_=h/i,y=o+_*a,T=e*Math.cos(y),A=Math.sqrt(e*e-T*T);let x=0;h===0&&o===0?x=.5/t:h===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const I=S/t,C=r+I*s;p.x=-A*Math.cos(C),p.y=T,p.z=A*Math.sin(C),g.push(p.x,p.y,p.z),f.copy(p).normalize(),M.push(f.x,f.y,f.z),v.push(I+x,1-_),d.push(c++)}u.push(d)}for(let h=0;h<i;h++)for(let d=0;d<t;d++){const _=u[h][d+1],y=u[h][d],T=u[h+1][d],A=u[h+1][d+1];(h!==0||o>0)&&m.push(_,y,A),(h!==i-1||l<Math.PI)&&m.push(y,T,A)}this.setIndex(m),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(M,3)),this.setAttribute("uv",new ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hr extends sn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],p=[],f=new z,m=new z,g=new z;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let h=0;h<=r;h++){const d=h/r*s;m.x=(e+t*Math.cos(v))*Math.cos(d),m.y=(e+t*Math.cos(v))*Math.sin(d),m.z=t*Math.sin(v),c.push(m.x,m.y,m.z),f.x=e*Math.cos(d),f.y=e*Math.sin(d),g.subVectors(m,f).normalize(),u.push(g.x,g.y,g.z),p.push(h/r),p.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const h=(r+1)*M+v-1,d=(r+1)*(M-1)+v-1,_=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(h,d,y),l.push(d,_,y)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class pm extends sn{constructor(e=new ey(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,l=new z,c=new Ae;let u=new z;const p=[],f=[],m=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function M(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),d(),h()}function v(_){u=e.getPointAt(_/t,u);const y=o.normals[_],T=o.binormals[_];for(let A=0;A<=r;A++){const x=A/r*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+S*T.x,l.y=I*y.y+S*T.y,l.z=I*y.z+S*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,p.push(a.x,a.y,a.z)}}function h(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const T=(r+1)*(_-1)+(y-1),A=(r+1)*_+(y-1),x=(r+1)*_+y,S=(r+1)*(_-1)+y;g.push(T,A,S),g.push(A,x,S)}}function d(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)c.x=_/t,c.y=y/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new pm(new Xd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Uo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(vg(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(vg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Un(n){const e={};for(let t=0;t<n.length;t++){const i=Uo(n[t]);for(const r in i)e[r]=i[r]}return e}function vg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Bw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ay(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const ll={clone:Uo,merge:Un};var Hw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends Rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hw,this.fragmentShader=Gw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Uo(e.uniforms),this.uniformsGroups=Bw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new nt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ly extends Kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $e extends Rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vd,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vw extends Rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ww extends Rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hu extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class cy extends Hu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const $h=new St,xg=new z,_g=new z;class mm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;xg.setFromMatrixPosition(e.matrixWorld),t.position.copy(xg),_g.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_g),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($h,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===il||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply($h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sc=new z,oc=new Cs,Oi=new z;class uy extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,oc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,oc,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(sc,oc,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,oc,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Er=new z,yg=new Ae,Mg=new Ae;class Yn extends uy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vu*2*Math.atan(Math.tan(yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,yg,Mg),t.subVectors(Mg,yg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Xw extends mm{constructor(){super(new Yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=vu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class hy extends Hu{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Xw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Yw extends mm{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class _u extends Hu{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Yw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class gm extends uy{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $w extends mm{constructor(){super(new gm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qd extends Hu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new $w}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Qs=-90,js=1;class Kd extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yn(Qs,js,e,t);r.layers=this.layers,this.add(r);const s=new Yn(Qs,js,e,t);s.layers=this.layers,this.add(s);const o=new Yn(Qs,js,e,t);o.layers=this.layers,this.add(o);const a=new Yn(Qs,js,e,t);a.layers=this.layers,this.add(a);const l=new Yn(Qs,js,e,t);l.layers=this.layers,this.add(l);const c=new Yn(Qs,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class qw extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Kw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Zw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Zw(){this._document.hidden===!1&&this.reset()}function Sg(n,e,t,i){const r=Jw(i);switch(t){case R_:return n*e;case rm:return n*e/r.components*r.byteLength;case sm:return n*e/r.components*r.byteLength;case Ss:return n*e*2/r.components*r.byteLength;case om:return n*e*2/r.components*r.byteLength;case P_:return n*e*3/r.components*r.byteLength;case Vi:return n*e*4/r.components*r.byteLength;case am:return n*e*4/r.components*r.byteLength;case Ic:case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pd:case gd:return Math.max(n,16)*Math.max(e,8)/4;case dd:case md:return Math.max(n,8)*Math.max(e,8)/2;case vd:case xd:case yd:case Md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _d:case hu:case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Td:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Fd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Od:case zd:case kd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bd:case Hd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fu:case Gd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jw(n){switch(n){case ri:case T_:return{byteLength:1,components:1};case nl:case A_:case Bn:return{byteLength:2,components:1};case nm:case im:return{byteLength:2,components:4};case Yi:case tm:case Li:return{byteLength:4,components:1};case b_:case C_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Qw(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){const u=l.array,p=l.updateRanges;if(n.bindBuffer(c,a),p.length===0)n.bufferSubData(c,0,u);else{p.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<p.length;m++){const g=p[f],M=p[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,p[f]=M)}p.length=f+1;for(let m=0,g=p.length;m<g;m++){const M=p[m];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var jw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eE=`#ifdef USE_ALPHAHASH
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
#endif`,tE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sE=`#ifdef USE_AOMAP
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
#endif`,oE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aE=`#ifdef USE_BATCHING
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
#endif`,lE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fE=`#ifdef USE_IRIDESCENCE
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
#endif`,dE=`#ifdef USE_BUMPMAP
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
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_E=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ME=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SE=`#define PI 3.141592653589793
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
} // validated`,wE=`vec3 transformedNormal = objectNormal;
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
#endif`,EE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,AE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CE="gl_FragColor = linearToOutputTexel( gl_FragColor );",RE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IE=`#ifdef USE_ENVMAP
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
#endif`,NE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DE=`#ifdef USE_ENVMAP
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
#endif`,UE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kE=`#ifdef USE_GRADIENTMAP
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
}`,BE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VE=`uniform bool receiveShadow;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,WE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,XE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$E=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,ZE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,JE=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,QE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,tT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lT=`#if defined( USE_POINTS_UV )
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
#endif`,cT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pT=`#ifdef USE_MORPHTARGETS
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
#endif`,mT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_T=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,MT=`#ifdef USE_NORMALMAP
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
#endif`,ST=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ET=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,UT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,FT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,OT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,zT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kT=`#ifdef USE_SKINNING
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
#endif`,BT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HT=`#ifdef USE_SKINNING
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
#endif`,GT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YT=`#ifdef USE_TRANSMISSION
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
#endif`,$T=`#ifdef USE_TRANSMISSION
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
#endif`,qT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,KT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ZT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,JT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jT=`uniform sampler2D t2D;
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
}`,eA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rA=`#include <common>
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
}`,sA=`#if DEPTH_PACKING == 3200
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
}`,oA=`#define DISTANCE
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
}`,aA=`#define DISTANCE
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
}`,lA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uA=`uniform float scale;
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
}`,hA=`uniform vec3 diffuse;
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
}`,fA=`#include <common>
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
}`,dA=`uniform vec3 diffuse;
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
}`,pA=`#define LAMBERT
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
}`,mA=`#define LAMBERT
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
}`,gA=`#define MATCAP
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
}`,vA=`#define MATCAP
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
}`,xA=`#define NORMAL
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
}`,_A=`#define NORMAL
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
}`,yA=`#define PHONG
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
}`,MA=`#define PHONG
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
}`,SA=`#define STANDARD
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
}`,wA=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,EA=`#define TOON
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
}`,TA=`#define TOON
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
}`,AA=`uniform float size;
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
}`,bA=`uniform vec3 diffuse;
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
}`,CA=`#include <common>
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
}`,RA=`uniform vec3 color;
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
}`,PA=`uniform float rotation;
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
}`,LA=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:jw,alphahash_pars_fragment:eE,alphamap_fragment:tE,alphamap_pars_fragment:nE,alphatest_fragment:iE,alphatest_pars_fragment:rE,aomap_fragment:sE,aomap_pars_fragment:oE,batching_pars_vertex:aE,batching_vertex:lE,begin_vertex:cE,beginnormal_vertex:uE,bsdfs:hE,iridescence_fragment:fE,bumpmap_pars_fragment:dE,clipping_planes_fragment:pE,clipping_planes_pars_fragment:mE,clipping_planes_pars_vertex:gE,clipping_planes_vertex:vE,color_fragment:xE,color_pars_fragment:_E,color_pars_vertex:yE,color_vertex:ME,common:SE,defaultnormal_vertex:wE,displacementmap_pars_vertex:EE,displacementmap_vertex:TE,emissivemap_fragment:AE,emissivemap_pars_fragment:bE,colorspace_fragment:CE,colorspace_pars_fragment:RE,envmap_fragment:PE,envmap_common_pars_fragment:LE,envmap_pars_fragment:IE,envmap_pars_vertex:NE,envmap_physical_pars_fragment:WE,envmap_vertex:DE,fog_vertex:UE,fog_pars_vertex:FE,fog_fragment:OE,fog_pars_fragment:zE,gradientmap_pars_fragment:kE,lightmap_pars_fragment:BE,lights_lambert_fragment:HE,lights_lambert_pars_fragment:GE,lights_pars_begin:VE,lights_toon_fragment:XE,lights_toon_pars_fragment:YE,lights_phong_fragment:$E,lights_phong_pars_fragment:qE,lights_physical_fragment:KE,lights_physical_pars_fragment:ZE,lights_fragment_begin:JE,lights_fragment_maps:QE,lights_fragment_end:jE,lightprobes_pars_fragment:eT,logdepthbuf_fragment:tT,logdepthbuf_pars_fragment:nT,logdepthbuf_pars_vertex:iT,logdepthbuf_vertex:rT,map_fragment:sT,map_pars_fragment:oT,map_particle_fragment:aT,map_particle_pars_fragment:lT,metalnessmap_fragment:cT,metalnessmap_pars_fragment:uT,morphinstance_vertex:hT,morphcolor_vertex:fT,morphnormal_vertex:dT,morphtarget_pars_vertex:pT,morphtarget_vertex:mT,normal_fragment_begin:gT,normal_fragment_maps:vT,normal_pars_fragment:xT,normal_pars_vertex:_T,normal_vertex:yT,normalmap_pars_fragment:MT,clearcoat_normal_fragment_begin:ST,clearcoat_normal_fragment_maps:wT,clearcoat_pars_fragment:ET,iridescence_pars_fragment:TT,opaque_fragment:AT,packing:bT,premultiplied_alpha_fragment:CT,project_vertex:RT,dithering_fragment:PT,dithering_pars_fragment:LT,roughnessmap_fragment:IT,roughnessmap_pars_fragment:NT,shadowmap_pars_fragment:DT,shadowmap_pars_vertex:UT,shadowmap_vertex:FT,shadowmask_pars_fragment:OT,skinbase_vertex:zT,skinning_pars_vertex:kT,skinning_vertex:BT,skinnormal_vertex:HT,specularmap_fragment:GT,specularmap_pars_fragment:VT,tonemapping_fragment:WT,tonemapping_pars_fragment:XT,transmission_fragment:YT,transmission_pars_fragment:$T,uv_pars_fragment:qT,uv_pars_vertex:KT,uv_vertex:ZT,worldpos_vertex:JT,background_vert:QT,background_frag:jT,backgroundCube_vert:eA,backgroundCube_frag:tA,cube_vert:nA,cube_frag:iA,depth_vert:rA,depth_frag:sA,distance_vert:oA,distance_frag:aA,equirect_vert:lA,equirect_frag:cA,linedashed_vert:uA,linedashed_frag:hA,meshbasic_vert:fA,meshbasic_frag:dA,meshlambert_vert:pA,meshlambert_frag:mA,meshmatcap_vert:gA,meshmatcap_frag:vA,meshnormal_vert:xA,meshnormal_frag:_A,meshphong_vert:yA,meshphong_frag:MA,meshphysical_vert:SA,meshphysical_frag:wA,meshtoon_vert:EA,meshtoon_frag:TA,points_vert:AA,points_frag:bA,shadow_vert:CA,shadow_frag:RA,sprite_vert:PA,sprite_frag:LA},Ne={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Hi={basic:{uniforms:Un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Un([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Un([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Un([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Un([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Un([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Un([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Un([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Un([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Un([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Un([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Un([Ne.lights,Ne.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Hi.physical={uniforms:Un([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const ac={r:0,b:0,g:0},IA=new St,dy=new tt;dy.set(-1,0,0,0,1,0,0,0,1);function NA(n,e,t,i,r,s){const o=new nt(0);let a=r===!0?0:1,l,c,u=null,p=0,f=null;function m(d){let _=d.isScene===!0?d.background:null;if(_&&_.isTexture){const y=d.backgroundBlurriness>0;_=e.get(_,y)}return _}function g(d){let _=!1;const y=m(d);y===null?v(o,a):y&&y.isColor&&(v(y,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(d,_){const y=m(_);y&&y.isCubeTexture?(c===void 0&&(c=new me(new kt(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Uo(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(IA.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dy),c.material.toneMapped=ht.getTransfer(y.colorSpace)!==bt,(u!==y||p!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,p=y.version,f=n.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new ar(2,2),new Kn({name:"BackgroundMaterial",uniforms:Uo(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,p=y.version,f=n.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null))}function v(d,_){d.getRGB(ac,ay(n)),t.buffers.color.setClear(ac.r,ac.g,ac.b,_,s)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(d,_=1){o.set(d),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(d){a=d,v(o,a)},render:g,addToRenderList:M,dispose:h}}function DA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(L,G,Y,F,$){let J=!1;const B=p(L,F,Y,G);s!==B&&(s=B,c(s.object)),J=m(L,F,Y,$),J&&g(L,F,Y,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(L,G,Y,F),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function p(L,G,Y,F){const $=F.wireframe===!0;let J=i[G.id];J===void 0&&(J={},i[G.id]=J);const B=L.isInstancedMesh===!0?L.id:0;let R=J[B];R===void 0&&(R={},J[B]=R);let P=R[Y.id];P===void 0&&(P={},R[Y.id]=P);let V=P[$];return V===void 0&&(V=f(l()),P[$]=V),V}function f(L){const G=[],Y=[],F=[];for(let $=0;$<t;$++)G[$]=0,Y[$]=0,F[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Y,attributeDivisors:F,object:L,attributes:{},index:null}}function m(L,G,Y,F){const $=s.attributes,J=G.attributes;let B=0;const R=Y.getAttributes();for(const P in R)if(R[P].location>=0){const Z=$[P];let ge=J[P];if(ge===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),Z===void 0||Z.attribute!==ge||ge&&Z.data!==ge.data)return!0;B++}return s.attributesNum!==B||s.index!==F}function g(L,G,Y,F){const $={},J=G.attributes;let B=0;const R=Y.getAttributes();for(const P in R)if(R[P].location>=0){let Z=J[P];Z===void 0&&(P==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),P==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));const ge={};ge.attribute=Z,Z&&Z.data&&(ge.data=Z.data),$[P]=ge,B++}s.attributes=$,s.attributesNum=B,s.index=F}function M(){const L=s.newAttributes;for(let G=0,Y=L.length;G<Y;G++)L[G]=0}function v(L){h(L,0)}function h(L,G){const Y=s.newAttributes,F=s.enabledAttributes,$=s.attributeDivisors;Y[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),$[L]!==G&&(n.vertexAttribDivisor(L,G),$[L]=G)}function d(){const L=s.newAttributes,G=s.enabledAttributes;for(let Y=0,F=G.length;Y<F;Y++)G[Y]!==L[Y]&&(n.disableVertexAttribArray(Y),G[Y]=0)}function _(L,G,Y,F,$,J,B){B===!0?n.vertexAttribIPointer(L,G,Y,$,J):n.vertexAttribPointer(L,G,Y,F,$,J)}function y(L,G,Y,F){M();const $=F.attributes,J=Y.getAttributes(),B=G.defaultAttributeValues;for(const R in J){const P=J[R];if(P.location>=0){let V=$[R];if(V===void 0&&(R==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),R==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){const Z=V.normalized,ge=V.itemSize,Ue=e.get(V);if(Ue===void 0)continue;const ee=Ue.buffer,de=Ue.type,Te=Ue.bytesPerElement,ve=de===n.INT||de===n.UNSIGNED_INT||V.gpuType===tm;if(V.isInterleavedBufferAttribute){const ye=V.data,De=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,lt=V.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let ke=0;ke<P.locationSize;ke++)h(P.location+ke,ye.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ke=0;ke<P.locationSize;ke++)v(P.location+ke);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ke=0;ke<P.locationSize;ke++)_(P.location+ke,ge/P.locationSize,de,Z,De*Te,(lt+ge/P.locationSize*ke)*Te,ve)}else{if(V.isInstancedBufferAttribute){for(let ye=0;ye<P.locationSize;ye++)h(P.location+ye,V.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ye=0;ye<P.locationSize;ye++)v(P.location+ye);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ye=0;ye<P.locationSize;ye++)_(P.location+ye,ge/P.locationSize,de,Z,ge*Te,ge/P.locationSize*ye*Te,ve)}}else if(B!==void 0){const Z=B[R];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(P.location,Z);break;case 3:n.vertexAttrib3fv(P.location,Z);break;case 4:n.vertexAttrib4fv(P.location,Z);break;default:n.vertexAttrib1fv(P.location,Z)}}}}d()}function T(){I();for(const L in i){const G=i[L];for(const Y in G){const F=G[Y];for(const $ in F){const J=F[$];for(const B in J)u(J[B].object),delete J[B];delete F[$]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;const G=i[L.id];for(const Y in G){const F=G[Y];for(const $ in F){const J=F[$];for(const B in J)u(J[B].object),delete J[B];delete F[$]}}delete i[L.id]}function x(L){for(const G in i){const Y=i[G];for(const F in Y){const $=Y[F];if($[L.id]===void 0)continue;const J=$[L.id];for(const B in J)u(J[B].object),delete J[B];delete $[L.id]}}}function S(L){for(const G in i){const Y=i[G],F=L.isInstancedMesh===!0?L.id:0,$=Y[F];if($!==void 0){for(const J in $){const B=$[J];for(const R in B)u(B[R].object),delete B[R];delete $[J]}delete Y[F],Object.keys(Y).length===0&&delete i[G]}}}function I(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:v,disableUnusedAttributes:d}}function UA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let m=0;m<u;m++)f+=c[m];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function FA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Vi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ri&&x!==Li&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:d,maxVaryings:_,maxFragmentUniforms:y,maxSamples:T,samples:A}}function OA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Cr,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const m=p.length!==0||f||i!==0||r;return r=f,i=p.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){t=u(p,f,0)},this.setState=function(p,f,m){const g=p.clippingPlanes,M=p.clipIntersection,v=p.clipShadows,h=n.get(p);if(!r||g===null||g.length===0||s&&!v)s?u(null):c();else{const d=s?0:i,_=d*4;let y=h.clippingState||null;l.value=y,y=u(g,f,_,m);for(let T=0;T!==_;++T)y[T]=t[T];h.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=d}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,f,m,g){const M=p!==null?p.length:0;let v=null;if(M!==0){if(v=l.value,g!==!0||v===null){const h=m+M*4,d=f.matrixWorldInverse;a.getNormalMatrix(d),(v===null||v.length<h)&&(v=new Float32Array(h));for(let _=0,y=m;_!==M;++_,y+=4)o.copy(p[_]).applyMatrix4(d,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class vm extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new kt(5,5,5),s=new Kn({name:"CubemapFromEquirect",uniforms:Uo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:ms});s.uniforms.tEquirect.value=t;const o=new me(r,s),a=t.minFilter;return t.minFilter===Dr&&(t.minFilter=qn),new Kd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const wg=256,zA=3,kA=20,py=256,my=16,BA=3,HA=new z,GA=new nt;class yu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kd(1,10,null),this._boxMesh=new me(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=HA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(GA));const v=new Kd(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wg,O1(e))}_fromTexture(e,t){e.mapping===Lo||e.mapping===tl?this._setSize(e.image.length===0?wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Eg(e,!1,!1),i=Math.log2(e)-zA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Eg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Lo||e.mapping===tl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ag()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VA(),this._integrationMaterial=WA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/my);for(let o=0;o<=i;o++){const a=yu.lodToRoughness(o,i);if(o>i-BA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(py*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Eg(n,e,t){return new vm(n,{minFilter:Dr,generateMipmaps:e,type:Bn,colorSpace:du,depthBuffer:t})}function pl(n,e,t){return new Kn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:jn,blending:ms,depthTest:!1,depthWrite:!1})}function VA(){return pl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${py}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function WA(){return pl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:my}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function XA(){return pl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Tg(){return pl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ag(){return pl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function YA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===Lc||m===gh)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const M=new vm(g.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const m=f.mapping,g=m===Lc||m===gh,M=m===Lo||m===tl;if(g||M){let v=t.get(f);const h=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new yu(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const d=f.image;return g&&d&&d.height>0||M&&d&&l(d)?(i===null&&(i=new yu(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function a(f,m){return m===Lc?f.mapping=Lo:m===gh&&(f.mapping=tl),f}function l(f){let m=0;const g=6;for(let M=0;M<g;M++)f[M]!==void 0&&m++;return m===g}function c(f){const m=f.target;m.removeEventListener("dispose",c);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(f){const m=f.target;m.removeEventListener("dispose",u);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function $A(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Fc("WebGLRenderer: "+i+" extension not supported."),r}}}function qA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(g){const M=g.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function p(g){const M=g.index,v=g.attributes.position;let h=0;if(v===void 0)return;const d=M!==null?M.array.length:v.array.length/3-1,_=v.count>=65535?V_:G_,y=new _(Math.ceil(d/3)*6,1),T=y.array;if(M!==null){const x=M.array;h=M.version;for(let S=0,I=0;S<d;S+=3){const C=x[S+0],L=x[S+1],G=x[S+2];T[I++]=C,T[I++]=L,T[I++]=L,T[I++]=G,T[I++]=G,T[I++]=C}}else{h=v.version;for(let x=0,S=0;x<d;x+=3){const I=x+0,C=x+1,L=x+2;T[S++]=I,T[S++]=C,T[S++]=C,T[S++]=L,T[S++]=L,T[S++]=I}}y.version=h;const A=s.get(g);A&&e.remove(A),s.set(g,y)}function f(g){const M=s.get(g);if(M){const v=g.index;v!==null&&M.version<v.version&&p(g)}else p(g);return s.get(g)}function m(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:m}}function KA(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,s,p*o),t.update(f,i,1)}function c(p,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,p*o,m),t.update(f,i,m))}function u(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,m);let M=0;for(let v=0;v<m;v++)M+=f[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ZA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function JA(n,e,t){const i=new WeakMap,r=new Yt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==p){let C=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var m=C;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let T=a.attributes.position.count*y,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const x=new Float32Array(T*A*4*p),S=new z_(x,T,A,p);S.type=Li,S.needsUpdate=!0;const I=y*4;for(let L=0;L<p;L++){const G=h[L],Y=d[L],F=_[L],$=T*A*4*L;for(let J=0;J<G.count;J++){const B=J*I;g===!0&&(r.fromBufferAttribute(G,J),x[$+B+0]=r.x,x[$+B+1]=r.y,x[$+B+2]=r.z,x[$+B+3]=0),M===!0&&(r.fromBufferAttribute(Y,J),x[$+B+4]=r.x,x[$+B+5]=r.y,x[$+B+6]=r.z,x[$+B+7]=0),v===!0&&(r.fromBufferAttribute(F,J),x[$+B+8]=r.x,x[$+B+9]=r.y,x[$+B+10]=r.z,x[$+B+11]=F.itemSize===4?r.w:1)}}f={count:p,texture:S,size:new Ae(T,A)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function QA(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,p=c.geometry,f=e.get(c,p);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const jA={[Kp]:"LINEAR_TONE_MAPPING",[Zp]:"REINHARD_TONE_MAPPING",[Jp]:"CINEON_TONE_MAPPING",[zu]:"ACES_FILMIC_TONE_MAPPING",[jp]:"AGX_TONE_MAPPING",[em]:"NEUTRAL_TONE_MAPPING",[Qp]:"CUSTOM_TONE_MAPPING"};function e2(n,e,t,i,r,s){const o=new Hn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new sn;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));const p=new ly({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new me(u,p),m=new gm(-1,1,1,-1,0,1);let g=null,M=null,v=!1,h,d=null,_=[],y=!1;this.setSize=function(T,A){o.setSize(T,A),a!==null&&a.setSize(T,A),l!==null&&l.setSize(T,A);for(let x=0;x<_.length;x++){const S=_[x];S.setSize&&S.setSize(T,A)}},this.setEffects=function(T){_=T,y=_.length>0&&_[0].isRenderPass===!0;const A=o.width,x=o.height;_.length>0&&a===null&&(a=new Hn(A,x,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(A,x,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(I=>I.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new No(A,x),s===!0&&(c.format=Ur,c.type=Io)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let I=0;I<_.length;I++){const C=_[I];C.setSize&&C.setSize(A,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,A){if(v||T.toneMapping===cr&&_.length===0)return!1;if(d=A,A!==null){const x=A.width,S=A.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&T.setRenderTarget(o),h=T.toneMapping,T.toneMapping=cr,!0},this.hasRenderPass=function(){return y},this.end=function(T,A){T.toneMapping=h,v=!0;let x=o,S=a;for(let I=0;I<_.length;I++){const C=_[I];C.enabled!==!1&&(C.render(T,S,x,A),C.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(g!==T.outputColorSpace||M!==T.toneMapping){g=T.outputColorSpace,M=T.toneMapping,p.defines={},ht.getTransfer(g)===bt&&(p.defines.SRGB_TRANSFER="");const I=jA[M];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(d),T.render(f,m),d=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}const gy=new Pn,vy=new No(1,1),xy=new q_(1),_y=new z_,yy=new V1,My=new $_,bg=[],Cg=[],Rg=new Float32Array(16),Pg=new Float32Array(9),Lg=new Float32Array(4);function Go(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=bg[r];if(s===void 0&&(s=new Float32Array(r),bg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gu(n,e){let t=Cg[e];t===void 0&&(t=new Int32Array(e),Cg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function i2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function r2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function s2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Lg.set(i),n.uniformMatrix2fv(this.addr,!1,Lg),un(t,i)}}function o2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Pg.set(i),n.uniformMatrix3fv(this.addr,!1,Pg),un(t,i)}}function a2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Rg.set(i),n.uniformMatrix4fv(this.addr,!1,Rg),un(t,i)}}function l2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function u2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function h2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function f2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function p2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function m2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function Vu(n){return n.version===0&&(n.compareFunction=N_,n.needsUpdate=!0),n}function g2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Vu(vy):s=gy,t.setTexture2D(e||s,r)}function v2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||yy,r)}function x2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Vu(xy):s=My,t.setTextureCube(e||s,r)}function _2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_y,r)}function y2(n){switch(n){case 5126:return t2;case 35664:return n2;case 35665:return i2;case 35666:return r2;case 35674:return s2;case 35675:return o2;case 35676:return a2;case 5124:case 35670:return l2;case 35667:case 35671:return c2;case 35668:case 35672:return u2;case 35669:case 35673:return h2;case 5125:return f2;case 36294:return d2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return g2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return x2;case 36289:case 36303:case 36311:case 36292:return _2}}function M2(n,e){n.uniform1fv(this.addr,e)}function S2(n,e){const t=Go(e,this.size,2);n.uniform2fv(this.addr,t)}function w2(n,e){const t=Go(e,this.size,3);n.uniform3fv(this.addr,t)}function E2(n,e){const t=Go(e,this.size,4);n.uniform4fv(this.addr,t)}function T2(n,e){const t=Go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function A2(n,e){const t=Go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b2(n,e){const t=Go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function C2(n,e){n.uniform1iv(this.addr,e)}function R2(n,e){n.uniform2iv(this.addr,e)}function P2(n,e){n.uniform3iv(this.addr,e)}function L2(n,e){n.uniform4iv(this.addr,e)}function I2(n,e){n.uniform1uiv(this.addr,e)}function N2(n,e){n.uniform2uiv(this.addr,e)}function D2(n,e){n.uniform3uiv(this.addr,e)}function U2(n,e){n.uniform4uiv(this.addr,e)}function F2(n,e,t){const i=this.cache,r=e.length,s=Gu(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Vu(vy):o=gy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function O2(n,e,t){const i=this.cache,r=e.length,s=Gu(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||yy,s[o])}function z2(n,e,t){const i=this.cache,r=e.length,s=Gu(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Vu(xy):o=My;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function k2(n,e,t){const i=this.cache,r=e.length,s=Gu(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_y,s[o])}function B2(n){switch(n){case 5126:return M2;case 35664:return S2;case 35665:return w2;case 35666:return E2;case 35674:return T2;case 35675:return A2;case 35676:return b2;case 5124:case 35670:return C2;case 35667:case 35671:return R2;case 35668:case 35672:return P2;case 35669:case 35673:return L2;case 5125:return I2;case 36294:return N2;case 36295:return D2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return k2}}class H2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=y2(t.type)}}class G2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B2(t.type)}}class V2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const qh=/(\w+)(\])?(\[|\.)?/g;function Ig(n,e){n.seq.push(e),n.map[e.id]=e}function W2(n,e,t){const i=n.name,r=i.length;for(qh.lastIndex=0;;){const s=qh.exec(i),o=qh.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ig(t,c===void 0?new H2(a,n,e):new G2(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new V2(a),Ig(t,p)),t=p}}}class Oc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);W2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ng(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const X2=37297;let Y2=0;function $2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Dg=new tt;function q2(n){ht._getMatrix(Dg,ht.workingColorSpace,n);const e=`mat3( ${Dg.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case pu:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ug(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+$2(n.getShaderSource(e),a)}else return s}function K2(n,e){const t=q2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Z2={[Kp]:"Linear",[Zp]:"Reinhard",[Jp]:"Cineon",[zu]:"ACESFilmic",[jp]:"AgX",[em]:"Neutral",[Qp]:"Custom"};function J2(n,e){const t=Z2[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lc=new z;function Q2(){ht.getLuminanceCoefficients(lc);const n=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function eb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function _a(n){return n!==""}function Fg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Og(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(n){return n.replace(nb,ib)}function ib(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zd(t)}const rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(n){return n.replace(rb,sb)}function sb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const ob={[Pc]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function ab(n){return ob[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lb={[tl]:"ENVMAP_MODE_REFRACTION"};function cb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ub={[w_]:"ENVMAP_BLENDING_MULTIPLY",[M1]:"ENVMAP_BLENDING_MIX",[S1]:"ENVMAP_BLENDING_ADD"};function hb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ub[n.combine]||"ENVMAP_BLENDING_NONE"}function fb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ab(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cb(t),p=hb(t),f=j2(t),m=eb(s),g=r.createProgram();let M,v,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_a).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_a).join(`
`),v.length>0&&(v+=`
`)):(M=[kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),v=[kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cr?"#define TONE_MAPPING":"",t.toneMapping!==cr?st.tonemapping_pars_fragment:"",t.toneMapping!==cr?J2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,K2("linearToOutputTexel",t.outputColorSpace),Q2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),o=Zd(o),o=Fg(o,t),o=Og(o,t),a=Zd(a),a=Fg(a,t),a=Og(a,t),o=zg(o),a=zg(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===k0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===k0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const d=h+M+o,_=h+v+a,y=Ng(r,r.VERTEX_SHADER,d),T=Ng(r,r.FRAGMENT_SHADER,_);r.attachShader(g,y),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(C){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(g)||"",G=r.getShaderInfoLog(y)||"",Y=r.getShaderInfoLog(T)||"",F=L.trim(),$=G.trim(),J=Y.trim();let B=!0,R=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,T);else{const P=Ug(r,y,"vertex"),V=Ug(r,T,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+P+`
`+V)}else F!==""?Qe("WebGLProgram: Program Info Log:",F):($===""||J==="")&&(R=!1);R&&(C.diagnostics={runnable:B,programLog:F,vertexShader:{log:$,prefix:M},fragmentShader:{log:J,prefix:v}})}r.deleteShader(y),r.deleteShader(T),x=new Oc(r,g),S=tb(r,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(g,X2)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Y2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}let db=0;class pb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mb(e),t.set(e,i)),i}}class mb{constructor(e){this.id=db++,this.code=e,this.usedTimes=0}}function gb(n){return n===Ss||n===hu||n===fu}function vb(n,e,t,i,r,s){const o=new k_,a=new pb,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,I,C,L,G){const Y=C.fog,F=L.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||$,J),R=f[x.type];let P=i.precision;x.precision!==null&&(P=i.getMaxPrecision(x.precision),P!==x.precision&&Qe("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));const V=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Z=V!==void 0?V.length:0;let ge=0;F.morphAttributes.position!==void 0&&(ge=1),F.morphAttributes.normal!==void 0&&(ge=2),F.morphAttributes.color!==void 0&&(ge=3);let Ue,ee,de,Te;if(R){const le=Hi[R];Ue=le.vertexShader,ee=le.fragmentShader}else{Ue=x.vertexShader,ee=x.fragmentShader;const le=a.getVertexShaderStage(x),Ee=a.getFragmentShaderStage(x);a.update(x,le,Ee),de=le.id,Te=Ee.id}const ve=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,lt=L.isBatchedMesh===!0,ke=!!x.map,it=!!x.matcap,je=!!B,Ze=je&&B.isPMREMTexture===!0,Ct=!!x.aoMap,Pt=!!x.lightMap,et=!!x.bumpMap&&x.wireframe===!1,ot=!!x.normalMap,Gt=!!x.displacementMap,dt=!!x.emissiveMap,wt=!!x.metalnessMap,_t=!!x.roughnessMap,Qt=x.anisotropy>0,H=x.clearcoat>0,Lt=x.diffuseRoughness>0,Ge=x.dispersion>0,Ye=x.retroreflectivity>0,we=x.iridescence>0,gt=x.sheen>0,Ie=x.transmission>0,Xe=Qt&&!!x.anisotropyMap,b=H&&!!x.clearcoatMap,w=H&&!!x.clearcoatNormalMap,X=H&&!!x.clearcoatRoughnessMap,he=Lt&&!!x.diffuseRoughnessMap,ce=we&&!!x.iridescenceMap,xe=we&&!!x.iridescenceThicknessMap,_e=gt&&!!x.sheenColorMap,ie=gt&&!!x.sheenRoughnessMap,re=!!x.specularMap,Me=!!x.specularColorMap,D=!!x.specularIntensityMap,se=Ie&&!!x.transmissionMap,te=Ie&&!!x.thicknessMap,O=!!x.gradientMap,W=!!x.alphaMap,j=x.alphaTest>0,ue=!!x.alphaHash,N=!!x.extensions;let U=cr;x.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(U=n.toneMapping);const Q=Ze?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,pe={shaderID:R,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:ee,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:lt,batchingColor:lt&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:it,envMap:je,envMapMode:je&&B.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Q.length-1:null,envMapSize:Ze?Q[0].width:null,aoMap:Ct,lightMap:Pt,bumpMap:et,normalMap:ot,displacementMap:Gt,emissiveMap:dt,normalMapObjectSpace:ot&&x.normalMapType===T1,normalMapTangentSpace:ot&&x.normalMapType===Vd,packedNormalMap:ot&&x.normalMapType===Vd&&gb(x.normalMap.format),metalnessMap:wt,roughnessMap:_t,anisotropy:Qt,anisotropyMap:Xe,clearcoat:H,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Lt,diffuseRoughnessMap:he,dispersion:Ge,retroreflection:Ye,iridescence:we,iridescenceMap:ce,iridescenceThicknessMap:xe,sheen:gt,sheenColorMap:_e,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Me,specularIntensityMap:D,transmission:Ie,transmissionMap:se,thicknessMap:te,gradientMap:O,opaque:x.transparent===!1&&x.blending===Ia&&x.alphaToCoverage===!1,alphaMap:W,alphaTest:j,alphaHash:ue,combine:x.combine,mapUv:ke&&m(x.map.channel),aoMapUv:Ct&&m(x.aoMap.channel),lightMapUv:Pt&&m(x.lightMap.channel),bumpMapUv:et&&m(x.bumpMap.channel),normalMapUv:ot&&m(x.normalMap.channel),displacementMapUv:Gt&&m(x.displacementMap.channel),emissiveMapUv:dt&&m(x.emissiveMap.channel),metalnessMapUv:wt&&m(x.metalnessMap.channel),roughnessMapUv:_t&&m(x.roughnessMap.channel),anisotropyMapUv:Xe&&m(x.anisotropyMap.channel),clearcoatMapUv:b&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&m(x.sheenRoughnessMap.channel),specularMapUv:re&&m(x.specularMap.channel),specularColorMapUv:Me&&m(x.specularColorMap.channel),specularIntensityMapUv:D&&m(x.specularIntensityMap.channel),transmissionMapUv:se&&m(x.transmissionMap.channel),thicknessMapUv:te&&m(x.thicknessMap.channel),alphaMapUv:W&&m(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ot||Qt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(ke||W),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ge,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.filter(le=>le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:U,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:dt&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zn,flipSided:x.side===jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:N&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(N&&x.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function M(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(v(S,x),h(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function h(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function d(x){const S=f[x.type];let I;if(S){const C=Hi[S];I=ll.clone(C.uniforms)}else I=x.uniforms;return I}function _(x,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new fb(n,S,x,r),c.push(I),u.set(S,I)),I}function y(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:d,acquireProgram:_,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function xb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function _b(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Bg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,g,M,v,h){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:m,material:g,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:h},n[e]=d):(d.id=f.id,d.object=f,d.geometry=m,d.material=g,d.materialVariant=o(f),d.groupOrder=M,d.renderOrder=f.renderOrder,d.z=v,d.group=h),e++,d}function l(f,m,g,M,v,h,d){d.reversedDepth===!0&&(v=-v);const _=a(f,m,g,M,v,h);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):t.push(_)}function c(f,m,g,M,v,h){const d=a(f,m,g,M,v,h);g.transmission>0?i.unshift(d):g.transparent===!0?r.unshift(d):t.unshift(d)}function u(f,m){t.length>1&&t.sort(f||_b),i.length>1&&i.sort(m||Bg),r.length>1&&r.sort(m||Bg)}function p(){for(let f=e,m=n.length;f<m;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:u}}function yb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Hg,n.set(i,[o])):r>=s.length?(o=new Hg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Mb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new nt};break;case"SpotLight":t={position:new z,direction:new z,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Sb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let wb=0;function Eb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tb(n){const e=new Mb,t=Sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new St,o=new St;function a(c){let u=0,p=0,f=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let m=0,g=0,M=0,v=0,h=0,d=0,_=0,y=0,T=0,A=0,x=0,S=0,I=0,C=0;c.sort(Eb);for(let G=0,Y=c.length;G<Y;G++){const F=c[G],$=F.color,J=F.intensity,B=F.distance;let R=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ss?R=F.shadow.map.texture:R=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=$.r*J,p+=$.g*J,f+=$.b*J;else if(F.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(F.sh.coefficients[P],J);C++}else if(F.isSunLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const V=F.shadow,Z=t.get(F);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=R;const ge=V.getViewportCount();for(let Ue=0;Ue<ge;Ue++)i.sunShadowMatrix[M+Ue]=V.getMatrix(Ue),i.sunShadowCascade[M+Ue]=V._cascadeData[Ue];M+=ge,g++}i.sun[m]=P,m++}else if(F.isDirectionalLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const V=F.shadow,Z=t.get(F);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[v]=Z,i.directionalShadowMap[v]=R,i.directionalShadowMatrix[v]=F.shadow.matrix,T++}i.directional[v]=P,v++}else if(F.isSpotLight){const P=e.get(F);P.position.setFromMatrixPosition(F.matrixWorld),P.color.copy($).multiplyScalar(J),P.distance=B,P.coneCos=Math.cos(F.angle),P.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),P.decay=F.decay,i.spot[d]=P;const V=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,V.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[d]=V.matrix,F.castShadow){const Z=t.get(F);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[d]=Z,i.spotShadowMap[d]=R,x++}d++}else if(F.isRectAreaLight){const P=e.get(F);P.color.copy($).multiplyScalar(J),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),i.rectArea[_]=P,_++}else if(F.isPointLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),P.distance=F.distance,P.decay=F.decay,F.castShadow){const V=F.shadow,Z=t.get(F);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[h]=Z,i.pointShadowMap[h]=R,i.pointShadowMatrix[h]=F.shadow.matrix,A++}i.point[h]=P,h++}else if(F.isHemisphereLight){const P=e.get(F);P.skyColor.copy(F.color).multiplyScalar(J),P.groundColor.copy(F.groundColor).multiplyScalar(J),i.hemi[y]=P,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;const L=i.hash;(L.sunLength!==m||L.directionalLength!==v||L.pointLength!==h||L.spotLength!==d||L.rectAreaLength!==_||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==T||L.numPointShadows!==A||L.numSpotShadows!==x||L.numSpotMaps!==S||L.numLightProbes!==C)&&(i.sun.length=m,i.directional.length=v,i.spot.length=d,i.rectArea.length=_,i.point.length=h,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,L.sunLength=m,L.directionalLength=v,L.pointLength=h,L.spotLength=d,L.rectAreaLength=_,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=T,L.numPointShadows=A,L.numSpotShadows=x,L.numSpotMaps=S,L.numLightProbes=C,i.version=wb++)}function l(c,u){let p=0,f=0,m=0,g=0,M=0,v=0;const h=u.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){const y=c[d];if(y.isSunLight){const T=i.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(h),p++}else if(y.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),f++}else if(y.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(h),g++}else if(y.isRectAreaLight){const T=i.rectArea[M];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),o.identity(),s.copy(y.matrixWorld),s.premultiply(h),o.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const T=i.point[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),m++}else if(y.isHemisphereLight){const T=i.hemi[v];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(h),v++}}}return{setup:a,setupView:l,state:i}}function Gg(n){const e=new Tb(n),t=[],i=[],r=[];function s(p){u.camera=p,t.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){i.push(p)}function l(){e.setup(t),r.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ab(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Gg(n),e.set(r,[a])):s>=o.length?(a=new Gg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cb=`uniform sampler2D shadow_pass;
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
}`,Rb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Pb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Vg=new St,ua=new z,Kh=new z;function Lb(n,e,t){let i=new rl;const r=new Ae,s=new Ae,o=new Yt,a=new Vw,l=new Ww,c={},u=t.maxTextureSize,p={[Ms]:jn,[jn]:Ms,[zn]:zn},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:bb,fragmentShader:Cb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new me(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let h=this.type;this.render=function(A,x,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===y_&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pc);const I=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ms),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const Y=h!==this.type;Y&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach($=>$.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,$=A.length;F<$;F++){const J=A[F],B=J.shadow;if(B===void 0){Qe("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const R=B.getFrameExtents();r.multiply(R),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/R.x),r.x=s.x*R.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/R.y),r.y=s.y*R.y,B.mapSize.y=s.y));const P=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=P,B.map===null||Y===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===va){if(J.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Hn(r.x,r.y,{format:Ss,type:Bn,minFilter:qn,magFilter:qn,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new No(r.x,r.y,Li),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=$r,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn}else J.isPointLight?(B.map=new vm(r.x),B.map.depthTexture=new q_(r.x,Yi)):(B.map=new Hn(r.x,r.y),B.map.depthTexture=new No(r.x,r.y,Yi)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=$r,this.type===Pc?(B.map.depthTexture.compareFunction=P?I_:L_,B.map.depthTexture.minFilter=qn,B.map.depthTexture.magFilter=qn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vn,B.map.depthTexture.magFilter=vn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const V=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,S);const Z=B.camera.layers.mask&4294967294?B.camera.layers:S.layers;for(let ge=0;ge<V;ge++){const Ue=B.getCamera(ge);if(J.isPointLight){const ee=B.camera,de=B.matrix,Te=J.distance||ee.far;Te!==ee.far&&(ee.far=Te,ee.updateProjectionMatrix()),ua.setFromMatrixPosition(J.matrixWorld),ee.position.copy(ua),Kh.copy(ee.position),Kh.add(Rb[ge]),ee.up.copy(Pb[ge]),ee.lookAt(Kh),ee.updateMatrixWorld(),de.makeTranslation(-ua.x,-ua.y,-ua.z),Vg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Vg,ee.coordinateSystem,ee.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(B.map),n.clear());const ee=B.getViewport(ge);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),G.viewport(o)}i=B.getFrustum(ge),y(x,S,Ue,J,Z,this.type)}B.isPointLightShadow!==!0&&this.type===va&&d(B,S),B.needsUpdate=!1}h=this.type,v.needsUpdate=!1,n.setRenderTarget(I,C,L)};function d(A,x){const S=e.update(M);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new Hn(r.x,r.y,{format:Ss,type:Bn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,M,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,S,m,M,null)}function _(A,x,S,I){let C=null;const L=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const G=C.uuid,Y=x.uuid;let F=c[G];F===void 0&&(F={},c[G]=F);let $=F[Y];$===void 0&&($=C.clone(),F[Y]=$,x.addEventListener("dispose",T)),C=$}if(C.visible=x.visible,C.wireframe=x.wireframe,I===va?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:p[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const G=n.properties.get(C);G.light=S}return C}function y(A,x,S,I,C,L){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===va)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const F=e.update(A),$=A.material;if(Array.isArray($)){const J=F.groups;for(let B=0,R=J.length;B<R;B++){const P=J[B],V=$[P.materialIndex];if(V&&V.visible){const Z=_(A,V,I,L);A.onBeforeShadow(n,A,x,S,F,Z,P),n.renderBufferDirect(S,null,F,Z,A,P),A.onAfterShadow(n,A,x,S,F,Z,P)}}}else if($.visible){const J=_(A,$,I,L);A.onBeforeShadow(n,A,x,S,F,J,null),n.renderBufferDirect(S,null,F,J,A,null),A.onAfterShadow(n,A,x,S,F,J,null)}}const Y=A.children;for(let F=0,$=Y.length;F<$;F++)y(Y[F],x,S,I,C,L)}function T(A){A.target.removeEventListener("dispose",T);for(const S in c){const I=c[S],C=A.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Ib(n,e){function t(){let D=!1;const se=new Yt;let te=null;const O=new Yt(0,0,0,0);return{setMask:function(W){te!==W&&!D&&(n.colorMask(W,W,W,W),te=W)},setLocked:function(W){D=W},setClear:function(W,j,ue,N,U){U===!0&&(W*=N,j*=N,ue*=N),se.set(W,j,ue,N),O.equals(se)===!1&&(n.clearColor(W,j,ue,N),O.copy(se))},reset:function(){D=!1,te=null,O.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,te=null,O=null,W=null;return{setReversed:function(j){if(se!==j){const ue=e.get("EXT_clip_control");j?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),se=j;const N=W;W=null,this.setClear(N)}},getReversed:function(){return se},setTest:function(j){j?ye(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(j){te!==j&&!D&&(n.depthMask(j),te=j)},setFunc:function(j){if(se&&(j=U1[j]),O!==j){switch(j){case sd:n.depthFunc(n.NEVER);break;case od:n.depthFunc(n.ALWAYS);break;case ad:n.depthFunc(n.LESS);break;case el:n.depthFunc(n.LEQUAL);break;case ld:n.depthFunc(n.EQUAL);break;case cd:n.depthFunc(n.GEQUAL);break;case ud:n.depthFunc(n.GREATER);break;case hd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=j}},setLocked:function(j){D=j},setClear:function(j){W!==j&&(W=j,se&&(j=1-j),n.clearDepth(j))},reset:function(){D=!1,te=null,O=null,W=null,se=!1}}}function r(){let D=!1,se=null,te=null,O=null,W=null,j=null,ue=null,N=null,U=null;return{setTest:function(Q){D||(Q?ye(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Q){se!==Q&&!D&&(n.stencilMask(Q),se=Q)},setFunc:function(Q,pe,le){(te!==Q||O!==pe||W!==le)&&(n.stencilFunc(Q,pe,le),te=Q,O=pe,W=le)},setOp:function(Q,pe,le){(j!==Q||ue!==pe||N!==le)&&(n.stencilOp(Q,pe,le),j=Q,ue=pe,N=le)},setLocked:function(Q){D=Q},setClear:function(Q){U!==Q&&(n.clearStencil(Q),U=Q)},reset:function(){D=!1,se=null,te=null,O=null,W=null,j=null,ue=null,N=null,U=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},p={},f={},m=new WeakMap,g=[],M=null,v=!1,h=null,d=null,_=null,y=null,T=null,A=null,x=null,S=new nt(0,0,0),I=0,C=!1,L=null,G=null,Y=null,F=null,$=null;const J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,R=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(P)[1]),B=R>=1):P.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),B=R>=2);let V=null,Z={};const ge=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),ee=new Yt().fromArray(ge),de=new Yt().fromArray(Ue);function Te(D,se,te,O){const W=new Uint8Array(4),j=n.createTexture();n.bindTexture(D,j),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<te;ue++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,W):n.texImage2D(se+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,W);return j}const ve={};ve[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc(el),et(!1),ot(F0),ye(n.CULL_FACE),Ct(ms);function ye(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function De(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function lt(D,se){return f[D]!==se?(n.bindFramebuffer(D,se),f[D]=se,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function ke(D,se){let te=g,O=!1;if(D){te=m.get(se),te===void 0&&(te=[],m.set(se,te));const W=D.textures;if(te.length!==W.length||te[0]!==n.COLOR_ATTACHMENT0){for(let j=0,ue=W.length;j<ue;j++)te[j]=n.COLOR_ATTACHMENT0+j;te.length=W.length,O=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,O=!0);O&&n.drawBuffers(te)}function it(D){return M!==D?(n.useProgram(D),M=D,!0):!1}const je={[to]:n.FUNC_ADD,[r1]:n.FUNC_SUBTRACT,[s1]:n.FUNC_REVERSE_SUBTRACT};je[o1]=n.MIN,je[a1]=n.MAX;const Ze={[l1]:n.ZERO,[c1]:n.ONE,[u1]:n.SRC_COLOR,[M_]:n.SRC_ALPHA,[g1]:n.SRC_ALPHA_SATURATE,[p1]:n.DST_COLOR,[f1]:n.DST_ALPHA,[h1]:n.ONE_MINUS_SRC_COLOR,[S_]:n.ONE_MINUS_SRC_ALPHA,[m1]:n.ONE_MINUS_DST_COLOR,[d1]:n.ONE_MINUS_DST_ALPHA,[v1]:n.CONSTANT_COLOR,[x1]:n.ONE_MINUS_CONSTANT_COLOR,[_1]:n.CONSTANT_ALPHA,[y1]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(D,se,te,O,W,j,ue,N,U,Q){if(D===ms){v===!0&&(De(n.BLEND),v=!1);return}if(v===!1&&(ye(n.BLEND),v=!0),D!==i1){if(D!==h||Q!==C){if((d!==to||T!==to)&&(n.blendEquation(n.FUNC_ADD),d=to,T=to),Q)switch(D){case Ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pi:n.blendFunc(n.ONE,n.ONE);break;case O0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case z0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Mt("WebGLState: Invalid blending: ",D);break}else switch(D){case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case O0:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",D);break}_=null,y=null,A=null,x=null,S.set(0,0,0),I=0,h=D,C=Q}return}W=W||se,j=j||te,ue=ue||O,(se!==d||W!==T)&&(n.blendEquationSeparate(je[se],je[W]),d=se,T=W),(te!==_||O!==y||j!==A||ue!==x)&&(n.blendFuncSeparate(Ze[te],Ze[O],Ze[j],Ze[ue]),_=te,y=O,A=j,x=ue),(N.equals(S)===!1||U!==I)&&(n.blendColor(N.r,N.g,N.b,U),S.copy(N),I=U),h=D,C=!1}function Pt(D,se){D.side===zn?De(n.CULL_FACE):ye(n.CULL_FACE);let te=D.side===jn;se&&(te=!te),et(te),D.blending===Ia&&D.transparent===!1?Ct(ms):Ct(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const O=D.stencilWrite;a.setTest(O),O&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function ot(D){D!==t1?(ye(n.CULL_FACE),D!==G&&(D===F0?n.cullFace(n.BACK):D===n1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),G=D}function Gt(D){D!==Y&&(B&&n.lineWidth(D),Y=D)}function dt(D,se,te){D?(ye(n.POLYGON_OFFSET_FILL),(F!==se||$!==te)&&(F=se,$=te,o.getReversed()&&(se=-se,te=-te),n.polygonOffset(se,te))):De(n.POLYGON_OFFSET_FILL)}function wt(D){D?ye(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function _t(D){D===void 0&&(D=n.TEXTURE0+J-1),V!==D&&(n.activeTexture(D),V=D)}function Qt(D,se,te){te===void 0&&(V===null?te=n.TEXTURE0+J-1:te=V);let O=Z[te];O===void 0&&(O={type:void 0,texture:void 0},Z[te]=O),(O.type!==D||O.texture!==se)&&(V!==te&&(n.activeTexture(te),V=te),n.bindTexture(D,se||ve[D]),O.type=D,O.texture=se)}function H(){const D=Z[V];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function Ye(){try{n.texSubImage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function we(){try{n.texSubImage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function gt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function Xe(){try{n.texStorage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function b(){try{n.texStorage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function w(){try{n.texImage2D(...arguments)}catch(D){Mt("WebGLState:",D)}}function X(){try{n.texImage3D(...arguments)}catch(D){Mt("WebGLState:",D)}}function he(D){return p[D]!==void 0?p[D]:n.getParameter(D)}function ce(D,se){p[D]!==se&&(n.pixelStorei(D,se),p[D]=se)}function xe(D){ee.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ee.copy(D))}function _e(D){de.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function ie(D,se){let te=c.get(se);te===void 0&&(te=new WeakMap,c.set(se,te));let O=te.get(D);O===void 0&&(O=n.getUniformBlockIndex(se,D.name),n.uniformBlockBinding(se,O,O),te.set(D,O))}function re(D,se,te){const W=c.get(se).get(D);l[W]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,W,te),l[W]=te)}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},V=null,Z={},f={},l={},m=new WeakMap,g=[],M=null,v=!1,h=null,d=null,_=null,y=null,T=null,A=null,x=null,S=new nt(0,0,0),I=0,C=!1,L=null,G=null,Y=null,F=null,$=null,ee.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:De,bindFramebuffer:lt,drawBuffers:ke,useProgram:it,setBlending:Ct,setMaterial:Pt,setFlipSided:et,setCullFace:ot,setLineWidth:Gt,setPolygonOffset:dt,setScissorTest:wt,activeTexture:_t,bindTexture:Qt,unbindTexture:H,compressedTexImage2D:Lt,compressedTexImage3D:Ge,texImage2D:w,texImage3D:X,pixelStorei:ce,getParameter:he,updateUBOMapping:ie,uniformBlockBinding:re,texStorage2D:Xe,texStorage3D:b,texSubImage2D:Ye,texSubImage3D:we,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ie,scissor:xe,viewport:_e,reset:Me}}function Nb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,p=new Set;let f;const m=new WeakMap,g=new Set,M=new FinalizationRegistry(b=>g.delete(b));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(b,w){return v?new OffscreenCanvas(b,w):mu("canvas")}function d(b,w,X){let he=1;const ce=Xe(b);if((ce.width>X||ce.height>X)&&(he=X/Math.max(ce.width,ce.height)),he<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const xe=Math.floor(he*ce.width),_e=Math.floor(he*ce.height);f===void 0&&(f=h(xe,_e));const ie=w?h(xe,_e):f;return ie.width=xe,ie.height=_e,ie.getContext("2d").drawImage(b,0,0,xe,_e),Qe("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+xe+"x"+_e+")."),ie}else return"data"in b&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),b;return b}function _(b){return b.generateMipmaps}function y(b){n.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(b,w,X,he,ce,xe=!1){if(b!==null){if(n[b]!==void 0)return n[b];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let _e;he&&(_e=e.get("EXT_texture_norm16"),_e||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===n.RED&&(X===n.FLOAT&&(ie=n.R32F),X===n.HALF_FLOAT&&(ie=n.R16F),X===n.UNSIGNED_BYTE&&(ie=n.R8),X===n.UNSIGNED_SHORT&&_e&&(ie=_e.R16_EXT),X===n.SHORT&&_e&&(ie=_e.R16_SNORM_EXT)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.R8UI),X===n.UNSIGNED_SHORT&&(ie=n.R16UI),X===n.UNSIGNED_INT&&(ie=n.R32UI),X===n.BYTE&&(ie=n.R8I),X===n.SHORT&&(ie=n.R16I),X===n.INT&&(ie=n.R32I)),w===n.RG&&(X===n.FLOAT&&(ie=n.RG32F),X===n.HALF_FLOAT&&(ie=n.RG16F),X===n.UNSIGNED_BYTE&&(ie=n.RG8),X===n.UNSIGNED_SHORT&&_e&&(ie=_e.RG16_EXT),X===n.SHORT&&_e&&(ie=_e.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RG8UI),X===n.UNSIGNED_SHORT&&(ie=n.RG16UI),X===n.UNSIGNED_INT&&(ie=n.RG32UI),X===n.BYTE&&(ie=n.RG8I),X===n.SHORT&&(ie=n.RG16I),X===n.INT&&(ie=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),X===n.UNSIGNED_INT&&(ie=n.RGB32UI),X===n.BYTE&&(ie=n.RGB8I),X===n.SHORT&&(ie=n.RGB16I),X===n.INT&&(ie=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),X===n.UNSIGNED_INT&&(ie=n.RGBA32UI),X===n.BYTE&&(ie=n.RGBA8I),X===n.SHORT&&(ie=n.RGBA16I),X===n.INT&&(ie=n.RGBA32I)),w===n.RGB&&(X===n.UNSIGNED_SHORT&&_e&&(ie=_e.RGB16_EXT),X===n.SHORT&&_e&&(ie=_e.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),w===n.RGBA){const re=xe?pu:ht.getTransfer(ce);X===n.FLOAT&&(ie=n.RGBA32F),X===n.HALF_FLOAT&&(ie=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ie=re===bt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&_e&&(ie=_e.RGBA16_EXT),X===n.SHORT&&_e&&(ie=_e.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(b,w){let X;return b?w===null||w===Yi||w===Io?X=n.DEPTH24_STENCIL8:w===Li?X=n.DEPTH32F_STENCIL8:w===nl&&(X=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===Io?X=n.DEPTH_COMPONENT24:w===Li?X=n.DEPTH_COMPONENT32F:w===nl&&(X=n.DEPTH_COMPONENT16),X}function S(b,w){return _(b)===!0||b.isFramebufferTexture&&b.minFilter!==vn&&b.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function I(b){const w=new WeakRef(b);i.get(b).__ref=w,g.add(w),M.register(b,w,w)}function C(b){const w=i.get(b).__ref;w!==void 0&&(g.delete(w),M.unregister(w))}function L(b){Y(b.target)}function G(b){F(b.target)}function Y(b){b.removeEventListener("dispose",L),C(b),J(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&p.delete(b)}function F(b){b.removeEventListener("dispose",G),C(b),R(b)}function $(){for(const b of g){const w=b.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):Y(w))}g.clear(),p.clear()}function J(b){const w=i.get(b);if(w.__webglInit===void 0)return;const X=b.source,he=m.get(X);if(he){const ce=he[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&B(b),Object.keys(he).length===0&&m.delete(X)}i.remove(b)}function B(b){const w=i.get(b);n.deleteTexture(w.__webglTexture);const X=b.source,he=m.get(X);delete he[w.__cacheKey],o.memory.textures--}function R(b){const w=i.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();const X=b.depthTexture;if(X&&X.renderTarget===b&&Y(X),b.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let xe=0;xe<w.__webglFramebuffer[ce].length;xe++)n.deleteFramebuffer(w.__webglFramebuffer[ce][xe]);else n.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)n.deleteFramebuffer(w.__webglFramebuffer[ce]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const he=b.textures;for(let ce=0,xe=he.length;ce<xe;ce++){const _e=i.get(he[ce]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(he[ce])}i.remove(b)}let P=0;function V(){P=0}function Z(){return P}function ge(b){P=b}function Ue(){const b=P;return b>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),P+=1,b}function ee(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function de(b,w){const X=i.get(b);if(b.isVideoTexture&&gt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&X.__version!==b.version){const he=b.image;if(he===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(X,b,w);return}}else b.isExternalTexture&&(X.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function Te(b,w){const X=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&X.__version!==b.version){Pt(X,b,w);return}else b.isExternalTexture&&(X.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function ve(b,w){const X=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&X.__version!==b.version){Pt(X,b,w);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function ye(b,w){const X=i.get(b);if(b.version>0&&X.__version!==b.version){et(X,b,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}const De={[uu]:n.REPEAT,[or]:n.CLAMP_TO_EDGE,[fd]:n.MIRRORED_REPEAT},lt={[vn]:n.NEAREST,[w1]:n.NEAREST_MIPMAP_NEAREST,[Nl]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[vh]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},ke={[b1]:n.NEVER,[N_]:n.ALWAYS,[C1]:n.LESS,[L_]:n.LEQUAL,[R1]:n.EQUAL,[I_]:n.GEQUAL,[P1]:n.GREATER,[L1]:n.NOTEQUAL};function it(b,w){if(w.type===Li&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===qn||w.magFilter===vh||w.magFilter===Nl||w.magFilter===Dr||w.minFilter===qn||w.minFilter===vh||w.minFilter===Nl||w.minFilter===Dr)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,De[w.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,De[w.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,De[w.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,lt[w.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,lt[w.minFilter]),w.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==Nl&&w.minFilter!==Dr||w.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function je(b,w){let X=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",L),I(w));const he=w.source;let ce=m.get(he);ce===void 0&&(ce={},m.set(he,ce));const xe=ee(w);if(xe!==b.__cacheKey){ce[xe]===void 0&&(ce[xe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ce[xe].usedTimes++;const _e=ce[b.__cacheKey];_e!==void 0&&(ce[b.__cacheKey].usedTimes--,_e.usedTimes===0&&B(w)),b.__cacheKey=xe,b.__webglTexture=ce[xe].texture}return X}function Ze(b,w,X){return Math.floor(Math.floor(b/X)/w)}function Ct(b,w,X,he){const xe=b.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,X,he,w.data);else{xe.sort((D,se)=>D.start-se.start);let _e=0;for(let D=1;D<xe.length;D++){const se=xe[_e],te=xe[D],O=se.start+se.count,W=Ze(te.start,w.width,4),j=Ze(se.start,w.width,4);te.start<=O+1&&W===j&&Ze(te.start+te.count-1,w.width,4)===W?se.count=Math.max(se.count,te.start+te.count-se.start):(++_e,xe[_e]=te)}xe.length=_e+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),Me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let D=0,se=xe.length;D<se;D++){const te=xe[D],O=Math.floor(te.start/4),W=Math.ceil(te.count/4),j=O%w.width,ue=Math.floor(O/w.width),N=W,U=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(n.TEXTURE_2D,0,j,ue,N,U,X,he,w.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function Pt(b,w,X){let he=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=n.TEXTURE_3D);const ce=je(b,w),xe=w.source;t.bindTexture(he,b.__webglTexture,n.TEXTURE0+X);const _e=i.get(xe);if(xe.version!==_e.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const U=ht.getPrimaries(ht.workingColorSpace),Q=w.colorSpace===Lr?null:ht.getPrimaries(w.colorSpace),pe=w.colorSpace===Lr||U===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let re=d(w.image,!1,r.maxTextureSize);re=Ie(w,re);const Me=s.convert(w.format,w.colorSpace),D=s.convert(w.type);let se=A(w.internalFormat,Me,D,w.normalized,w.colorSpace,w.isVideoTexture);it(he,w);let te;const O=w.mipmaps,W=w.isVideoTexture!==!0,j=_e.__version===void 0||ce===!0,ue=xe.dataReady,N=S(w,re);if(w.isDepthTexture)se=x(w.format===Ur,w.type),j&&(W?t.texStorage2D(n.TEXTURE_2D,1,se,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,se,re.width,re.height,0,Me,D,null));else if(w.isDataTexture)if(O.length>0){W&&j&&t.texStorage2D(n.TEXTURE_2D,N,se,O[0].width,O[0].height);for(let U=0,Q=O.length;U<Q;U++)te=O[U],W?ue&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,te.width,te.height,Me,D,te.data):t.texImage2D(n.TEXTURE_2D,U,se,te.width,te.height,0,Me,D,te.data);w.generateMipmaps=!1}else W?(j&&t.texStorage2D(n.TEXTURE_2D,N,se,re.width,re.height),ue&&Ct(w,re,Me,D)):t.texImage2D(n.TEXTURE_2D,0,se,re.width,re.height,0,Me,D,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){W&&j&&t.texStorage3D(n.TEXTURE_2D_ARRAY,N,se,O[0].width,O[0].height,re.depth);for(let U=0,Q=O.length;U<Q;U++)if(te=O[U],w.format!==Vi)if(Me!==null)if(W){if(ue)if(w.layerUpdates.size>0){const pe=Sg(te.width,te.height,w.format,w.type);for(const le of w.layerUpdates){const Ee=te.data.subarray(le*pe/te.data.BYTES_PER_ELEMENT,(le+1)*pe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,le,te.width,te.height,1,Me,Ee)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,te.width,te.height,re.depth,Me,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,U,se,te.width,te.height,re.depth,0,te.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,te.width,te.height,re.depth,Me,D,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,U,se,te.width,te.height,re.depth,0,Me,D,te.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{W&&j&&t.texStorage2D(n.TEXTURE_2D,N,se,O[0].width,O[0].height);for(let U=0,Q=O.length;U<Q;U++)te=O[U],w.format!==Vi?Me!==null?W?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,U,0,0,te.width,te.height,Me,te.data):t.compressedTexImage2D(n.TEXTURE_2D,U,se,te.width,te.height,0,te.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?ue&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,te.width,te.height,Me,D,te.data):t.texImage2D(n.TEXTURE_2D,U,se,te.width,te.height,0,Me,D,te.data)}else if(w.isDataArrayTexture)if(W){if(j&&t.texStorage3D(n.TEXTURE_2D_ARRAY,N,se,re.width,re.height,re.depth),ue)if(w.layerUpdates.size>0){const U=Sg(re.width,re.height,w.format,w.type);for(const Q of w.layerUpdates){const pe=re.data.subarray(Q*U/re.data.BYTES_PER_ELEMENT,(Q+1)*U/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,Me,D,pe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,D,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,re.width,re.height,re.depth,0,Me,D,re.data);else if(w.isData3DTexture)W?(j&&t.texStorage3D(n.TEXTURE_3D,N,se,re.width,re.height,re.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,D,re.data)):t.texImage3D(n.TEXTURE_3D,0,se,re.width,re.height,re.depth,0,Me,D,re.data);else if(w.isFramebufferTexture){if(j)if(W)t.texStorage2D(n.TEXTURE_2D,N,se,re.width,re.height);else{let U=re.width,Q=re.height;for(let pe=0;pe<N;pe++)t.texImage2D(n.TEXTURE_2D,pe,se,U,Q,0,Me,D,null),U>>=1,Q>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const U=n.canvas;if(U.hasAttribute("layoutsubtree")||U.setAttribute("layoutsubtree","true"),re.parentNode!==U){U.appendChild(re),p.add(w),U.onpaint=Q=>{const pe=Q.changedElements;for(const le of p)pe.includes(le.image)&&(le.needsUpdate=!0)},U.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,re);else{const pe=n.RGBA,le=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pe,le,Ee,re)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(O.length>0){if(W&&j){const U=Xe(O[0]);t.texStorage2D(n.TEXTURE_2D,N,se,U.width,U.height)}for(let U=0,Q=O.length;U<Q;U++)te=O[U],W?ue&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,Me,D,te):t.texImage2D(n.TEXTURE_2D,U,se,Me,D,te);w.generateMipmaps=!1}else if(W){if(j){const U=Xe(re);t.texStorage2D(n.TEXTURE_2D,N,se,U.width,U.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,D,re)}else t.texImage2D(n.TEXTURE_2D,0,se,Me,D,re);_(w)&&w.mipmapsAutoUpdate===!0&&y(he),_e.__version=xe.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function et(b,w,X){if(w.image.length!==6)return;const he=je(b,w),ce=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+X);const xe=i.get(ce);if(ce.version!==xe.__version||he===!0){t.activeTexture(n.TEXTURE0+X);const _e=ht.getPrimaries(ht.workingColorSpace),ie=w.colorSpace===Lr?null:ht.getPrimaries(w.colorSpace),re=w.colorSpace===Lr||_e===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Me=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,se=[];for(let le=0;le<6;le++)!Me&&!D?se[le]=d(w.image[le],!0,r.maxCubemapSize):se[le]=D?w.image[le].image:w.image[le],se[le]=Ie(w,se[le]);const te=se[0],O=s.convert(w.format,w.colorSpace),W=s.convert(w.type);let j=A(w.internalFormat,O,W,w.normalized,w.colorSpace);const ue=w.isVideoTexture!==!0,N=xe.__version===void 0||he===!0,U=ce.dataReady;let Q=S(w,te);it(n.TEXTURE_CUBE_MAP,w);let pe;if(w.isDepthTexture){if(j=x(w.format===Ur,w.type),N)if(ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,j,te.width,te.height);else for(let le=0;le<6;le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,j,te.width,te.height,0,O,W,null)}else if(Me){ue&&N&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Q,j,te.width,te.height);for(let le=0;le<6;le++){pe=se[le].mipmaps;for(let Ee=0;Ee<pe.length;Ee++){const Ve=pe[Ee];w.format!==Vi?O!==null?ue?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee,0,0,Ve.width,Ve.height,O,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee,j,Ve.width,Ve.height,0,Ve.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee,0,0,Ve.width,Ve.height,O,W,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee,j,Ve.width,Ve.height,0,O,W,Ve.data)}}}else{if(pe=w.mipmaps,ue&&N){pe.length>0&&Q++;const le=Xe(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Q,j,le.width,le.height)}for(let le=0;le<6;le++)if(D){ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,se[le].width,se[le].height,O,W,se[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,j,se[le].width,se[le].height,0,O,W,se[le].data);for(let Ee=0;Ee<pe.length;Ee++){const rt=pe[Ee].image[le].image;ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee+1,0,0,rt.width,rt.height,O,W,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee+1,j,rt.width,rt.height,0,O,W,rt.data)}}else{ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,O,W,se[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,j,O,W,se[le]);for(let Ee=0;Ee<pe.length;Ee++){const Ve=pe[Ee];ue?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee+1,0,0,O,W,Ve.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee+1,j,O,W,Ve.image[le])}}}_(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),xe.__version=ce.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function ot(b,w,X,he,ce,xe){const _e=s.convert(X.format,X.colorSpace),ie=s.convert(X.type),re=A(X.internalFormat,_e,ie,X.normalized,X.colorSpace),Me=i.get(w),D=i.get(X);if(D.__renderTarget=w,!Me.__hasExternalTextures){const se=Math.max(1,w.width>>xe),te=Math.max(1,w.height>>xe);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,xe,re,se,te,w.depth,0,_e,ie,null):t.texImage2D(ce,xe,re,se,te,0,_e,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ce,D.__webglTexture,0,Ye(w)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ce,D.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(b,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,b),w.depthBuffer){const he=w.depthTexture,ce=he&&he.isDepthTexture?he.type:null,xe=x(w.stencilBuffer,ce),_e=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(w),xe,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(w),xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,b)}else{const he=w.textures;for(let ce=0;ce<he.length;ce++){const xe=he[ce],_e=s.convert(xe.format,xe.colorSpace),ie=s.convert(xe.type),re=A(xe.internalFormat,_e,ie,xe.normalized,xe.colorSpace);we(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(w),re,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(w),re,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,re,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(b,w,X){const he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=i.get(w.depthTexture);ce.__renderTarget=w;const xe=he?w.depthTexture.image[0]:w.depthTexture.image;(!ce.__webglTexture||xe.width!==w.width||xe.height!==w.height)&&(xe.width=w.width,xe.height=w.height,w.depthTexture.needsUpdate=!0),he?ye(w.depthTexture,0):de(w.depthTexture,0);const _e=ce.__webglTexture,ie=Ye(w),re=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,Me=w.depthTexture.format===Ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===$r)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,re,_e,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Me,re,_e,0);else if(w.depthTexture.format===Ur)we(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,re,_e,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,Me,re,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(b){const w=i.get(b),X=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const he=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){const ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",ce)};he.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=he}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let he=0;he<6;he++)dt(w.__webglFramebuffer[he],b,he);else b.texture.mipmaps.length>0?dt(w.__webglFramebuffer[0],b,0):dt(w.__webglFramebuffer,b,0);else if(X){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=n.createRenderbuffer(),Gt(w.__webglDepthbuffer[he],b,!1);else{const ce=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,xe)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Gt(w.__webglDepthbuffer,b,!1);else{const ce=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(b,w,X){const he=i.get(b);w!==void 0&&ot(he.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&wt(b)}function Qt(b){const w=b.texture,X=i.get(b),he=i.get(w);b.addEventListener("dispose",G),I(b);const ce=b.textures,xe=b.isWebGLCubeRenderTarget===!0,_e=ce.length>1;if(_e||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=w.version,o.memory.textures++),xe){X.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){X.__webglFramebuffer[ie]=[];for(let re=0;re<w.mipmaps.length;re++)X.__webglFramebuffer[ie][re]=n.createFramebuffer()}else X.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)X.__webglFramebuffer[ie]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ie=0,re=ce.length;ie<re;ie++){const Me=i.get(ce[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&we(b)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){const re=ce[ie];X.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ie]);const Me=s.convert(re.format,re.colorSpace),D=s.convert(re.type),se=A(re.internalFormat,Me,D,re.normalized,re.colorSpace,b.isXRRenderTarget===!0),te=Ye(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,se,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,X.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(X.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),it(n.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)ot(X.__webglFramebuffer[ie][re],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else ot(X.__webglFramebuffer[ie],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ie=0,re=ce.length;ie<re;ie++){const Me=ce[ie],D=i.get(Me);let se=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,D.__webglTexture),it(se,Me),ot(X.__webglFramebuffer,b,Me,n.COLOR_ATTACHMENT0+ie,se,0),_(Me)&&y(se)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ie=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,he.__webglTexture),it(ie,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)ot(X.__webglFramebuffer[re],b,w,n.COLOR_ATTACHMENT0,ie,re);else ot(X.__webglFramebuffer,b,w,n.COLOR_ATTACHMENT0,ie,0);_(w)?y(ie):w.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&wt(b)}function H(b){const w=b.textures;for(let X=0,he=w.length;X<he;X++){const ce=w[X];if(_(ce)&&ce.mipmapsAutoUpdate===!0){const xe=T(b),_e=i.get(ce).__webglTexture;t.bindTexture(xe,_e),y(xe),t.unbindTexture()}}}const Lt=[];function Ge(b){if(b.samples>0){if(we(b)===!1){const w=b.textures,X=b.width,he=b.height;let ce=n.COLOR_BUFFER_BIT;const xe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(b),ie=w.length>1;if(ie)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);const D=i.get(w[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,X,he,0,0,X,he,ce,n.NEAREST),l===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+Me),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Lt.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);const D=i.get(w[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const w=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ye(b){return Math.min(r.maxSamples,b.samples)}function we(b){const w=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function gt(b){const w=o.render.frame;u.get(b)!==w&&(u.set(b,w),b.update())}function Ie(b,w){const X=b.colorSpace,he=b.format,ce=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||X!==du&&X!==Lr&&(ht.getTransfer(X)===bt?(he!==Vi||ce!==ri)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",X)),w}function Xe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=V,this.getTextureUnits=Z,this.setTextureUnits=ge,this.setTexture2D=de,this.setTexture2DArray=Te,this.setTexture3D=ve,this.setTextureCube=ye,this.rebindTextures=_t,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=we,this.dispose=$}function Db(n,e){function t(i,r=Lr){let s;const o=ht.getTransfer(r);if(i===ri)return n.UNSIGNED_BYTE;if(i===nm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===im)return n.UNSIGNED_SHORT_5_5_5_1;if(i===b_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===C_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===T_)return n.BYTE;if(i===A_)return n.SHORT;if(i===nl)return n.UNSIGNED_SHORT;if(i===tm)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Li)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===R_)return n.ALPHA;if(i===P_)return n.RGB;if(i===Vi)return n.RGBA;if(i===$r)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===rm)return n.RED;if(i===sm)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===om)return n.RG_INTEGER;if(i===am)return n.RGBA_INTEGER;if(i===Ic||i===Nc||i===Dc||i===Uc)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Dc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dd||i===pd||i===md||i===gd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===dd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===md)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vd||i===xd||i===_d||i===yd||i===Md||i===hu||i===Sd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vd||i===xd)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_d)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===yd)return s.COMPRESSED_R11_EAC;if(i===Md)return s.COMPRESSED_SIGNED_R11_EAC;if(i===hu)return s.COMPRESSED_RG11_EAC;if(i===Sd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Cd||i===Rd||i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud||i===Fd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wd)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ed)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Td)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ad)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bd)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cd)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rd)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pd)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ld)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Id)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nd)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dd)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ud)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fd)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Od||i===zd||i===kd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Od)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bd||i===Hd||i===fu||i===Gd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Bd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fb=`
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

}`;class Ob{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new K_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Kn({vertexShader:Ub,fragmentShader:Fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zb extends bs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,f=null,m=null,g=null;const M=typeof XRWebGLBinding<"u",v=new Ob,h={},d=t.getContextAttributes();let _=null,y=null;const T=[],A=[],x=new Ae;let S=null,I=null;const C=new Yn;C.viewport=new Yt;const L=new Yn;L.viewport=new Yt;const G=[C,L],Y=new qw;let F=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let de=T[ee];return de===void 0&&(de=new bh,T[ee]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ee){let de=T[ee];return de===void 0&&(de=new bh,T[ee]=de),de.getGripSpace()},this.getHand=function(ee){let de=T[ee];return de===void 0&&(de=new bh,T[ee]=de),de.getHandSpace()};function J(ee){const de=A.indexOf(ee.inputSource);if(de===-1)return;const Te=T[de];Te!==void 0&&(Te.update(ee.inputSource,ee.frame,c||o),Te.dispatchEvent({type:ee.type,data:ee.inputSource}))}function B(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",R);for(let ee=0;ee<T.length;ee++){const de=A[ee];de!==null&&(A[ee]=null,T[ee].disconnect(de))}F=null,$=null,v.reset();for(const ee in h)delete h[ee];if(e.setRenderTarget(_),m=null,f=null,p=null,r=null,y=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){const ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",B),r.addEventListener("inputsourceschange",R),d.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ve=null,ye=null;d.depth&&(ye=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=d.stencil?Ur:$r,ve=d.stencil?Io:Yi);const De={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(De),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Hn(f.textureWidth,f.textureHeight,{format:Vi,type:ri,depthTexture:new No(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Te={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Hn(m.framebufferWidth,m.framebufferHeight,{format:Vi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function R(ee){for(let de=0;de<ee.removed.length;de++){const Te=ee.removed[de],ve=A.indexOf(Te);ve>=0&&(A[ve]=null,T[ve].disconnect(Te))}for(let de=0;de<ee.added.length;de++){const Te=ee.added[de];let ve=A.indexOf(Te);if(ve===-1){for(let De=0;De<T.length;De++)if(De>=A.length){A.push(Te),ve=De;break}else if(A[De]===null){A[De]=Te,ve=De;break}if(ve===-1)break}const ye=T[ve];ye&&ye.connect(Te)}}function P(ee,de){de===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(de.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let de=ee.near,Te=ee.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(Te=v.depthFar)),Y.near=L.near=C.near=de,Y.far=L.far=C.far=Te,(F!==Y.near||$!==Y.far)&&(r.updateRenderState({depthNear:Y.near,depthFar:Y.far}),F=Y.near,$=Y.far),Y.layers.mask=ee.layers.mask|6,C.layers.mask=Y.layers.mask&-5,L.layers.mask=Y.layers.mask&-3;const ve=ee.parent,ye=Y.cameras;P(Y,ve);for(let De=0;De<ye.length;De++)P(ye[De],ve);Y.projectionMatrix.copy(C.projectionMatrix),Y.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),V(ee,Y,ve)};function V(ee,de,Te){Te===null?ee.matrix.copy(de.matrixWorld):(ee.matrix.copy(Te.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(de.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(de.projectionMatrix),ee.projectionMatrixInverse.copy(de.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=vu*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(Y)},this.getCameraTexture=function(ee){return h[ee]};let Z=null;function ge(ee,de){if(u=de.getViewerPose(c||o),g=de,u!==null){const Te=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ve=!1;Te.length!==Y.cameras.length&&(Y.cameras.length=0,ve=!0);for(let ke=0;ke<Te.length;ke++){const it=Te[ke];let je=null;if(m!==null)je=m.getViewport(it);else{const Ct=p.getViewSubImage(f,it);je=Ct.viewport,ke===0&&(e.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(y))}let Ze=G[ke];Ze===void 0&&(Ze=new Yn,Ze.layers.enable(ke),Ze.viewport=new Yt,G[ke]=Ze),Ze.matrix.fromArray(it.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(it.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(je.x,je.y,je.width,je.height),ke===0&&(Y.matrix.copy(Ze.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),ve===!0&&Y.cameras.push(Ze)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const ke=p.getDepthInformation(Te[0]);ke&&ke.isValid&&ke.texture&&v.init(ke,r.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let ke=0;ke<Te.length;ke++){const it=Te[ke].camera;if(it){let je=h[it];je||(je=new K_,h[it]=je);const Ze=p.getCameraImage(it);je.sourceTexture=Ze}}}}for(let Te=0;Te<T.length;Te++){const ve=A[Te],ye=T[Te];ve!==null&&ye!==void 0&&ye.update(ve,de,c||o)}Z&&Z(ee,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),g=null}const Ue=new fy;Ue.setAnimationLoop(ge),this.setAnimationLoop=function(ee){Z=ee},this.dispose=function(){}}}const kb=new St,Sy=new tt;Sy.set(-1,0,0,0,1,0,0,0,1);function Bb(n,e){function t(v,h){v.matrixAutoUpdate===!0&&v.updateMatrix(),h.value.copy(v.matrix)}function i(v,h){h.color.getRGB(v.fogColor.value,ay(n)),h.isFog?(v.fogNear.value=h.near,v.fogFar.value=h.far):h.isFogExp2&&(v.fogDensity.value=h.density)}function r(v,h,d,_,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(v,h):h.isMeshLambertMaterial?(s(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(v,h),p(v,h)):h.isMeshPhongMaterial?(s(v,h),u(v,h),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(v,h),f(v,h),h.isMeshPhysicalMaterial&&m(v,h,y)):h.isMeshMatcapMaterial?(s(v,h),g(v,h)):h.isMeshDepthMaterial?s(v,h):h.isMeshDistanceMaterial?(s(v,h),M(v,h)):h.isMeshNormalMaterial?s(v,h):h.isLineBasicMaterial?(o(v,h),h.isLineDashedMaterial&&a(v,h)):h.isPointsMaterial?l(v,h,d,_):h.isSpriteMaterial?c(v,h):h.isShadowMaterial?(v.color.value.copy(h.color),v.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(v,h){v.opacity.value=h.opacity,h.color&&v.diffuse.value.copy(h.color),h.emissive&&v.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.bumpMap&&(v.bumpMap.value=h.bumpMap,t(h.bumpMap,v.bumpMapTransform),v.bumpScale.value=h.bumpScale,h.side===jn&&(v.bumpScale.value*=-1)),h.normalMap&&(v.normalMap.value=h.normalMap,t(h.normalMap,v.normalMapTransform),v.normalScale.value.copy(h.normalScale),h.side===jn&&v.normalScale.value.negate()),h.displacementMap&&(v.displacementMap.value=h.displacementMap,t(h.displacementMap,v.displacementMapTransform),v.displacementScale.value=h.displacementScale,v.displacementBias.value=h.displacementBias),h.emissiveMap&&(v.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,v.emissiveMapTransform)),h.specularMap&&(v.specularMap.value=h.specularMap,t(h.specularMap,v.specularMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest);const d=e.get(h),_=d.envMap,y=d.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(kb.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Sy),v.reflectivity.value=h.reflectivity,v.ior.value=h.ior,v.refractionRatio.value=h.refractionRatio),h.lightMap&&(v.lightMap.value=h.lightMap,v.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,v.lightMapTransform)),h.aoMap&&(v.aoMap.value=h.aoMap,v.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,v.aoMapTransform))}function o(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform))}function a(v,h){v.dashSize.value=h.dashSize,v.totalSize.value=h.dashSize+h.gapSize,v.scale.value=h.scale}function l(v,h,d,_){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.size.value=h.size*d,v.scale.value=_*.5,h.map&&(v.map.value=h.map,t(h.map,v.uvTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function c(v,h){v.diffuse.value.copy(h.color),v.opacity.value=h.opacity,v.rotation.value=h.rotation,h.map&&(v.map.value=h.map,t(h.map,v.mapTransform)),h.alphaMap&&(v.alphaMap.value=h.alphaMap,t(h.alphaMap,v.alphaMapTransform)),h.alphaTest>0&&(v.alphaTest.value=h.alphaTest)}function u(v,h){v.specular.value.copy(h.specular),v.shininess.value=Math.max(h.shininess,1e-4)}function p(v,h){h.gradientMap&&(v.gradientMap.value=h.gradientMap)}function f(v,h){v.metalness.value=h.metalness,h.metalnessMap&&(v.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,v.metalnessMapTransform)),v.roughness.value=h.roughness,h.roughnessMap&&(v.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,v.roughnessMapTransform)),h.envMap&&(v.envMapIntensity.value=h.envMapIntensity)}function m(v,h,d){v.ior.value=h.ior,h.diffuseRoughness>0&&(v.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),h.sheen>0&&(v.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),v.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(v.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,v.sheenColorMapTransform)),h.sheenRoughnessMap&&(v.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,v.sheenRoughnessMapTransform))),h.clearcoat>0&&(v.clearcoat.value=h.clearcoat,v.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(v.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,v.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(v.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===jn&&v.clearcoatNormalScale.value.negate())),h.dispersion>0&&(v.dispersion.value=h.dispersion),h.retroreflectivity>0&&(v.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(v.iridescence.value=h.iridescence,v.iridescenceIOR.value=h.iridescenceIOR,v.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(v.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,v.iridescenceMapTransform)),h.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),h.transmission>0&&(v.transmission.value=h.transmission,v.transmissionSamplerMap.value=d.texture,v.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(v.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,v.transmissionMapTransform)),v.thickness.value=h.thickness,h.thicknessMap&&(v.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=h.attenuationDistance,v.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(v.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(v.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=h.specularIntensity,v.specularColor.value.copy(h.specularColor),h.specularColorMap&&(v.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,v.specularColorMapTransform)),h.specularIntensityMap&&(v.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,h){h.matcap&&(v.matcap.value=h.matcap)}function M(v,h){const d=e.get(h).light;v.referencePosition.value.setFromMatrixPosition(d.matrixWorld),v.nearDistance.value=d.shadow.camera.near,v.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Hb(n,e,t,i){let r={},s={};function o(d,_){const y=_.program;i.uniformBlockBinding(d,y,r[d.id])}function a(d,_){let y=r[d.id];y===void 0&&(g(d),y=l(d),r[d.id]=y,d.addEventListener("dispose",v));const T=_.program;i.updateUBOMapping(d,T);const A=e.render.frame;s[d.id]!==A&&(c(d),s[d.id]=A)}function l(d){const _=n.createBuffer(),y=d.__size,T=d.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(d){const _=r[d.id],y=d.uniforms,T=d.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,x=y.length;A<x;A++){const S=y[A];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)u(S[I],A,I,T);else u(S,A,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(d,_,y,T){if(f(d,_,y,T)===!0){const A=d.__offset,x=d.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){const C=x[I],L=M(C,!0);p(C,d.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,d.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,d.__data)}}function p(d,_,y){typeof d=="number"||typeof d=="boolean"?_[y]=d:d.isMatrix3?(_[y]=d.elements[0],_[y+1]=d.elements[1],_[y+2]=d.elements[2],_[y+3]=0,_[y+4]=d.elements[3],_[y+5]=d.elements[4],_[y+6]=d.elements[5],_[y+7]=0,_[y+8]=d.elements[6],_[y+9]=d.elements[7],_[y+10]=d.elements[8],_[y+11]=0):ArrayBuffer.isView(d)?_.set(d.subarray(0,_.length-y),y):d.toArray(_,y)}function f(d,_,y,T){const A=d.value,x=_+"_"+y;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);const S=T[x];let I=!1;for(let C=0;C<A.length;C++)m(A[C],S,C)===!0&&(I=!0);return I}return m(A,T,x)}function m(d,_,y){if(_[y]===void 0)return typeof d=="number"||typeof d=="boolean"?_[y]=d:ArrayBuffer.isView(d)?_[y]=d.slice():_[y]=d.clone(),!0;{const T=_[y];if(typeof d=="number"||typeof d=="boolean"){if(T!==d)return _[y]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(T.equals(d)===!1)return T.copy(d),!0}}return!1}function g(d){const _=d.uniforms;let y=0;const T=16;for(let x=0,S=_.length;x<S;x++){const I=Array.isArray(_[x])?_[x]:[_[x]];for(let C=0,L=I.length;C<L;C++){const G=I[C],Y=Array.isArray(G.value)?G.value:[G.value],F=Array.isArray(_[x])||Array.isArray(G.value);let $=y;for(let B=0,R=Y.length;B<R;B++){const P=Y[B],V=M(P,F),Z=y%T,ge=Z%V.boundary,Ue=Z+ge;y+=ge,Ue!==0&&T-Ue<V.storage&&(y+=T-Ue),B===0&&($=y),y+=V.storage}const J=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new J((y-$)/Float32Array.BYTES_PER_ELEMENT),G.__offset=$}}const A=y%T;return A>0&&(y+=T-A),d.__size=y,d.__cache={},this}function M(d,_){const y={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(y.boundary=4,y.storage=4):d.isVector2?(y.boundary=8,y.storage=8):d.isVector3||d.isColor?(y.boundary=16,y.storage=12):d.isVector4?(y.boundary=16,y.storage=16):d.isMatrix3?(y.boundary=16,y.storage=48):d.isMatrix4?(y.boundary=16,y.storage=64):d.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(d)?(y.boundary=16,y.storage=d.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",d),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(d){const _=d.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function h(){for(const d in r)n.deleteBuffer(r[d]);r={},s={}}return{bind:o,update:a,dispose:h}}const Gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function Vb(){return zi===null&&(zi=new Y_(Gb,16,16,Ss,Bn),zi.name="DFG_LUT",zi.minFilter=qn,zi.magFilter=qn,zi.wrapS=or,zi.wrapT=or,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class Wb{constructor(e={}){const{canvas:t=N1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=ri}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const M=m,v=new Set([am,om,sm]),h=new Set([ri,Yi,nl,Io,nm,im]),d=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,A=null;const x=[],S=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let L=!1,G=null,Y=null,F=null,$=null;this._outputColorSpace=ii;let J=0,B=0,R=null,P=-1,V=null;const Z=new Yt,ge=new Yt;let Ue=null;const ee=new nt(0);let de=0,Te=t.width,ve=t.height,ye=1,De=null,lt=null;const ke=new Yt(0,0,Te,ve),it=new Yt(0,0,Te,ve);let je=!1;const Ze=new rl,Ct=new cm;let Pt=!1,et=!1;const ot=new St,Gt=new z,dt=new Yt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function Qt(){return R===null?ye:1}let H=i;function Lt(E,k){return t.getContext(E,k)}let Ge,Ye,we,gt,Ie,Xe,b,w,X,he,ce,xe,_e,ie,re,Me,D,se,te,O,W,j,ue;try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qp}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",le,!1),H===null){const k="webgl2";if(H=Lt(k,E),H===null)throw Lt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}N()}catch(E){throw t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Mt("WebGLRenderer: "+E.message),E}function N(){Ge=new $A(H),Ge.init(),W=new Db(H,Ge),Ye=new FA(H,Ge,e,W),we=new Ib(H,Ge),Ye.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Y=H.createFramebuffer(),F=H.createFramebuffer(),$=H.createFramebuffer(),gt=new ZA(H),Ie=new xb,Xe=new Nb(H,Ge,we,Ie,Ye,W,gt),b=new YA(C),w=new Qw(H),j=new DA(H,w),X=new qA(H,w,gt,j),he=new QA(H,X,w,j,gt),se=new JA(H,Ye,Xe),re=new OA(Ie),ce=new vb(C,b,Ge,Ye,j,re),xe=new Bb(C,Ie),_e=new yb,ie=new Ab(Ge),D=new NA(C,b,we,he,g,l),Me=new Lb(C,he,Ye),ue=new Hb(H,gt,Ye,we),te=new UA(H,Ge,gt),O=new KA(H,Ge,gt),gt.programs=ce.programs,C.capabilities=Ye,C.extensions=Ge,C.properties=Ie,C.renderLists=_e,C.shadowMap=Me,C.state=we,C.info=gt}M!==ri&&(I=new e2(M,t.width,t.height,a,r,s));const U=new zb(C,H);this.xr=U,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const E=Ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(E){E!==void 0&&(ye=E,this.setSize(Te,ve,!1))},this.getSize=function(E){return E.set(Te,ve)},this.setSize=function(E,k,ne=!0){if(U.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=E,ve=k,t.width=Math.floor(E*ye),t.height=Math.floor(k*ye),ne===!0&&(t.style.width=E+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Te*ye,ve*ye).floor()},this.setDrawingBufferSize=function(E,k,ne){Te=E,ve=k,ye=ne,t.width=Math.floor(E*ne),t.height=Math.floor(k*ne),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(M===ri){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(ke)},this.setViewport=function(E,k,ne,q){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,k,ne,q),we.viewport(Z.copy(ke).multiplyScalar(Qt()).round())},this.getScissor=function(E){return E.copy(it)},this.setScissor=function(E,k,ne,q){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,k,ne,q),we.scissor(ge.copy(it).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(E){we.setScissorTest(je=E)},this.setOpaqueSort=function(E){De=E},this.setTransparentSort=function(E){lt=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,ne=!0){let q=0;if(E){let K=!1;if(R!==null){const Pe=R.texture.format;K=v.has(Pe)}if(K){const Pe=R.texture.type,Fe=h.has(Pe),be=D.getClearColor(),Ce=D.getClearAlpha(),Be=be.r,Je=be.g,at=be.b;Fe?(d[0]=Be,d[1]=Je,d[2]=at,d[3]=Ce,H.clearBufferuiv(H.COLOR,0,d)):(_[0]=Be,_[1]=Je,_[2]=at,_[3]=Ce,H.clearBufferiv(H.COLOR,0,_))}else q|=H.COLOR_BUFFER_BIT}k&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),G=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",le,!1),D.dispose(),_e.dispose(),ie.dispose(),Xe.dispose(),Ie.dispose(),b.dispose(),he.dispose(),X.dispose(),j.dispose(),ue.dispose(),ce.dispose(),U.dispose(),U.removeEventListener("sessionstart",Re),U.removeEventListener("sessionend",qe),Ke.stop()};function Q(E){E.preventDefault(),gu("WebGLRenderer: Context Lost."),L=!0}function pe(){gu("WebGLRenderer: Context Restored."),L=!1;const E=gt.autoReset,k=Me.enabled,ne=Me.autoUpdate,q=Me.needsUpdate,K=Me.type;N(),gt.autoReset=E,Me.enabled=k,Me.autoUpdate=ne,Me.needsUpdate=q,Me.type=K}function le(E){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ee(E){const k=E.target;k.removeEventListener("dispose",Ee),Ve(k)}function Ve(E){rt(E),Ie.remove(E)}function rt(E){const k=Ie.get(E).programs;k!==void 0&&(k.forEach(function(ne){ce.releaseProgram(ne)}),E.isShaderMaterial&&ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,ne,q,K,Pe){k===null&&(k=wt);const Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,be=It(E,k,ne,q,K);we.setMaterial(q,Fe);let Ce=ne.index,Be=1;if(q.wireframe===!0){if(Ce=X.getWireframeAttribute(ne),Ce===void 0)return;Be=2}const Je=ne.drawRange,at=ne.attributes.position;let ze=Je.start*Be,fe=(Je.start+Je.count)*Be;Pe!==null&&(ze=Math.max(ze,Pe.start*Be),fe=Math.min(fe,(Pe.start+Pe.count)*Be)),Ce!==null?(ze=Math.max(ze,0),fe=Math.min(fe,Ce.count)):at!=null&&(ze=Math.max(ze,0),fe=Math.min(fe,at.count));const We=fe-ze;if(We<0||We===1/0)return;j.setup(K,q,be,ne,Ce);let yt,Nt=te;if(Ce!==null&&(yt=w.get(Ce),Nt=O,Nt.setIndex(yt)),K.isMesh)q.wireframe===!0?(we.setLineWidth(q.wireframeLinewidth*Qt()),Nt.setMode(H.LINES)):Nt.setMode(H.TRIANGLES);else if(K.isLine){let Sn=q.linewidth;Sn===void 0&&(Sn=1),we.setLineWidth(Sn*Qt()),K.isLineSegments?Nt.setMode(H.LINES):K.isLineLoop?Nt.setMode(H.LINE_LOOP):Nt.setMode(H.LINE_STRIP)}else K.isPoints?Nt.setMode(H.POINTS):K.isSprite&&Nt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Nt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Sn=K._multiDrawStarts,He=K._multiDrawCounts,In=K._multiDrawCount,Tt=Ce?w.get(Ce).bytesPerElement:1,jr=Ie.get(q).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)jr.setValue(H,"_gl_DrawID",wn),Nt.render(Sn[wn]/Tt,He[wn])}else if(K.isInstancedMesh)Nt.renderInstances(ze,We,K.count);else if(ne.isInstancedBufferGeometry){const Sn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,He=Math.min(ne.instanceCount,Sn);Nt.renderInstances(ze,We,He)}else Nt.render(ze,We)};function Et(E,k,ne,q){G!==null&&E.isNodeMaterial&&G.setObject(q,E),Pt===!0&&re.setState(E,ne,!1),E.transparent===!0&&E.side===zn&&E.forceSinglePass===!1?(E.side=jn,E.needsUpdate=!0,yn(E,k,q),E.side=Ms,E.needsUpdate=!0,yn(E,k,q),E.side=zn):yn(E,k,q)}this.compile=function(E,k,ne=null){ne===null&&(ne=E),G!==null&&G.renderStart(E,k,ne),A=ie.get(ne),A.init(k),S.push(A),ne.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),E!==ne&&E.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights(),G!==null&&G.updateLights(A.state.lightsArray),et=this.localClippingEnabled,Pt=re.init(this.clippingPlanes,et),Pt===!0&&re.setGlobalState(this.clippingPlanes,k),G!==null&&Me.render(A.state.shadowsArray,ne,k);const q=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let Fe=0;Fe<Pe.length;Fe++){const be=Pe[Fe];Et(be,ne,k,K),q.add(be)}else Et(Pe,ne,k,K),q.add(Pe)}),A=S.pop(),G!==null&&G.renderEnd(),q},this.compileAsync=function(E,k,ne=null){const q=this.compile(E,k,ne);return new Promise(K=>{function Pe(){if(q.forEach(function(Fe){const Ce=Ie.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&q.delete(Fe)}),q.size===0){K(E);return}setTimeout(Pe,10)}Ge.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let oe=null;function ae(E){oe&&oe(E)}function Re(){Ke.stop()}function qe(){Ke.start()}const Ke=new fy;Ke.setAnimationLoop(ae),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(E){oe=E,U.setAnimationLoop(E),E===null?Ke.stop():Ke.start()},U.addEventListener("sessionstart",Re),U.addEventListener("sessionend",qe),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;G!==null&&G.renderStart(E,k);const ne=U.enabled===!0&&U.isPresenting===!0,q=I!==null&&(R===null||ne)&&I.begin(C,R);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(k),k=U.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,k,R),A=ie.get(E,S.length),A.init(k),A.state.textureUnits=Xe.getTextureUnits(),S.push(A),ot.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ct.setFromArrayCamera(k):Ze.setFromProjectionMatrix(ot,Ii,k.reversedDepth),et=this.localClippingEnabled,Pt=re.init(this.clippingPlanes,et),T=_e.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){const Fe=C.xr.getDepthSensingMesh();Fe!==null&&pt(Fe,k,-1/0,C.sortObjects)}pt(E,k,0,C.sortObjects),T.finish(),G!==null&&G.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(De,lt),_t=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,_t&&D.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&re.beginShadows();const K=A.state.shadowsArray;if(Me.render(K,E,k),Pt===!0&&re.endShadows(),(q&&I.hasRenderPass())===!1){const Fe=T.opaque,be=T.transmissive;if(A.setupLights(),k.isArrayCamera){const Ce=k.cameras;if(be.length>0)for(let Be=0,Je=Ce.length;Be<Je;Be++){const at=Ce[Be];Wn(Fe,be,E,at)}_t&&D.render(E);for(let Be=0,Je=Ce.length;Be<Je;Be++){const at=Ce[Be];Dt(T,E,at,at.viewport)}}else be.length>0&&Wn(Fe,be,E,k),_t&&D.render(E),Dt(T,E,k)}R!==null&&B===0&&(Xe.updateMultisampleRenderTarget(R),Xe.updateRenderTargetMipmap(R)),q&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,k),j.resetDefaultState(),P=-1,V=null,S.pop(),S.length>0?(A=S[S.length-1],Xe.setTextureUnits(A.state.textureUnits),Pt===!0&&re.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,G!==null&&G.renderEnd()};function pt(E,k,ne,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)ne=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const Fe=k.isArrayCamera?Ct:Ze;if(!E.frustumCulled||E.intersectsFrustum(Fe)){q&&dt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ot);const be=he.update(E),Ce=E.material;Ce.visible&&T.push(E,be,Ce,ne,dt.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){const Fe=k.isArrayCamera?Ct:Ze;if(!E.frustumCulled||E.intersectsFrustum(Fe)){const be=he.update(E),Ce=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),dt.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),dt.copy(be.boundingSphere.center)),dt.applyMatrix4(E.matrixWorld).applyMatrix4(ot)),Array.isArray(Ce)){const Be=be.groups;for(let Je=0,at=Be.length;Je<at;Je++){const ze=Be[Je],fe=Ce[ze.materialIndex];fe&&fe.visible&&T.push(E,be,fe,ne,dt.z,ze,k)}}else Ce.visible&&T.push(E,be,Ce,ne,dt.z,null,k)}}}const Pe=E.children;for(let Fe=0,be=Pe.length;Fe<be;Fe++)pt(Pe[Fe],k,ne,q)}function Dt(E,k,ne,q){const{opaque:K,transmissive:Pe,transparent:Fe}=E;A.setupLightsView(ne),Pt===!0&&re.setGlobalState(C.clippingPlanes,ne),q&&we.viewport(Z.copy(q)),K.length>0&&Mi(K,k,ne),Pe.length>0&&Mi(Pe,k,ne),Fe.length>0&&Mi(Fe,k,ne),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Wn(E,k,ne,q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){const ze=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Hn(1,1,{generateMipmaps:!0,type:ze?Bn:ri,minFilter:Dr,samples:Math.max(4,Ye.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Pe=A.state.transmissionRenderTarget[q.id],Fe=q.viewport||Z;Pe.setSize(Fe.z*C.transmissionResolutionScale,Fe.w*C.transmissionResolutionScale);const be=C.getRenderTarget(),Ce=C.getActiveCubeFace(),Be=C.getActiveMipmapLevel();C.setRenderTarget(Pe),C.getClearColor(ee),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),_t&&D.render(ne);const Je=C.toneMapping;C.toneMapping=cr;const at=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),Pt===!0&&re.setGlobalState(C.clippingPlanes,q),Mi(E,ne,q),Xe.updateMultisampleRenderTarget(Pe),Xe.updateRenderTargetMipmap(Pe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let fe=0,We=k.length;fe<We;fe++){const yt=k[fe],{object:Nt,geometry:Sn,material:He,group:In}=yt;if(He.side===zn&&Nt.layers.test(q.layers)){const Tt=He.side;He.side=jn,He.needsUpdate=!0,Ns(Nt,ne,q,Sn,He,In),He.side=Tt,He.needsUpdate=!0,ze=!0}}ze===!0&&(Xe.updateMultisampleRenderTarget(Pe),Xe.updateRenderTargetMipmap(Pe))}C.setRenderTarget(be,Ce,Be),C.setClearColor(ee,de),at!==void 0&&(q.viewport=at),C.toneMapping=Je}function Mi(E,k,ne){const q=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Pe=E.length;K<Pe;K++){const Fe=E[K],{object:be,geometry:Ce,group:Be}=Fe;let Je=Fe.material;Je.allowOverride===!0&&q!==null&&(Je=q),be.layers.test(ne.layers)&&Ns(be,k,ne,Ce,Je,Be)}}function Ns(E,k,ne,q,K,Pe){G!==null&&K.isNodeMaterial&&G.setObject(E,K),E.onBeforeRender(C,k,ne,q,K,Pe),E.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(C,k,ne,q,E,Pe),K.transparent===!0&&K.side===zn&&K.forceSinglePass===!1?(K.side=jn,K.needsUpdate=!0,C.renderBufferDirect(ne,k,q,K,E,Pe),K.side=Ms,K.needsUpdate=!0,C.renderBufferDirect(ne,k,q,K,E,Pe),K.side=zn):C.renderBufferDirect(ne,k,q,K,E,Pe),E.onAfterRender(C,k,ne,q,K,Pe)}function Wo(E){let k=0;for(const ne of E)ne.texture!==null&&k++;return k}function yn(E,k,ne){k.isScene!==!0&&(k=wt);const q=Ie.get(E),K=A.state.lights,Pe=A.state.shadowsArray,Fe=K.state.version,be=ce.getParameters(E,K.state,Pe,k,ne,A.state.lightProbeGridArray),Ce=ce.getProgramCacheKey(be);let Be=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;const Je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=b.get(E.envMap||q.environment,Je),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",Ee),Be=new Map,q.programs=Be,q.programVariants=new Map);let at=Be.get(Ce);if(at!==void 0){if(q.currentProgram===at&&q.lightsStateVersion===Fe)return qi(E,be),at}else be.uniforms=ce.getUniforms(E),G!==null&&E.isNodeMaterial&&G.build(E,ne,be),E.onBeforeCompile(be,C),at=ce.acquireProgram(be,Ce),Be.set(Ce,at),q.uniforms=be.uniforms;const ze=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=re.uniform),qi(E,be),q.needsLights=Xo(E),q.lightsStateVersion=Fe,q.needsLights&&(ze.ambientLightColor.value=K.state.ambient,ze.lightProbe.value=K.state.probe,ze.sunLights.value=K.state.sun,ze.sunLightShadows.value=K.state.sunShadow,ze.directionalLights.value=K.state.directional,ze.directionalLightShadows.value=K.state.directionalShadow,ze.spotLights.value=K.state.spot,ze.spotLightShadows.value=K.state.spotShadow,ze.rectAreaLights.value=K.state.rectArea,ze.ltc_1.value=K.state.rectAreaLTC1,ze.ltc_2.value=K.state.rectAreaLTC2,ze.pointLights.value=K.state.point,ze.pointLightShadows.value=K.state.pointShadow,ze.hemisphereLights.value=K.state.hemi,ze.sunShadowMatrix.value=K.state.sunShadowMatrix,ze.sunShadowCascade.value=K.state.sunShadowCascade,ze.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ze.spotLightMatrix.value=K.state.spotLightMatrix,ze.spotLightMap.value=K.state.spotLightMap,ze.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=Wo(A.state.lightProbeGridArray),q.currentProgram=at,q.uniformsList=null,at}function Ds(E,k,ne,q,K){const Pe=Ie.get(E),Fe=Pe.currentProgram.id+","+q+","+K;let be=Pe.programVariants.get(Fe);return be===void 0?(be=yn(E,k,ne),Pe.programVariants.set(Fe,be)):(Pe.currentProgram=be,Pe.uniformsList=null,Pe.outputColorSpace=q,Pe.toneMapping=K),be}function Us(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Oc.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function qi(E,k){const ne=Ie.get(E);ne.outputColorSpace=k.outputColorSpace,ne.batching=k.batching,ne.batchingColor=k.batchingColor,ne.instancing=k.instancing,ne.instancingColor=k.instancingColor,ne.instancingMorph=k.instancingMorph,ne.skinning=k.skinning,ne.morphTargets=k.morphTargets,ne.morphNormals=k.morphNormals,ne.morphColors=k.morphColors,ne.morphTargetsCount=k.morphTargetsCount,ne.numClippingPlanes=k.numClippingPlanes,ne.numIntersection=k.numClipIntersection,ne.vertexAlphas=k.vertexAlphas,ne.vertexTangents=k.vertexTangents,ne.toneMapping=k.toneMapping}function It(E,k,ne,q,K){k.isScene!==!0&&(k=wt),Xe.resetTextureUnits();const Pe=k.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,be=R===null?C.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ht.workingColorSpace,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Be=b.get(q.envMap||Fe,Ce),Je=q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,at=!!ne.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ze=!!ne.morphAttributes.position,fe=!!ne.morphAttributes.normal,We=!!ne.morphAttributes.color;let yt=cr;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=C.toneMapping);const Nt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Sn=Nt!==void 0?Nt.length:0,He=Ie.get(q),In=A.state.lights;if(Pt===!0&&(et===!0||E!==V)){const Wt=E===V&&q.id===P;re.setState(q,E,Wt)}let Tt=!1,jr=!1;q.version===He.__version?He.needsLights&&He.lightsStateVersion!==In.state.version||K.isBatchedMesh&&He.batching===!1||!K.isBatchedMesh&&He.batching===!0||K.isBatchedMesh&&He.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&He.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&He.instancing===!1||!K.isInstancedMesh&&He.instancing===!0||K.isSkinnedMesh&&He.skinning===!1||!K.isSkinnedMesh&&He.skinning===!0||K.isInstancedMesh&&He.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&He.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&He.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&He.instancingMorph===!1&&K.morphTexture!==null||He.envMap!==Be||q.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==re.numPlanes||He.numIntersection!==re.numIntersection)||He.vertexAlphas!==Je||He.vertexTangents!==at||He.morphTargets!==ze||He.morphNormals!==fe||He.morphColors!==We||He.morphTargetsCount!==Sn||He.numLightProbeGrids!==Wo(A.state.lightProbeGridArray)?Tt=!0:(He.outputColorSpace!==be||He.toneMapping!==yt)&&(jr=!0):(Tt=!0,He.__version=q.version);let wn=He.currentProgram;(Tt===!0||jr===!0)&&(wn=jr===!0?Ds(q,k,K,be,yt):yn(q,k,K),G&&q.isNodeMaterial&&G.onUpdateProgram(q,wn,He));let ml=!1,xr=!1,es=!1;const vt=wn.getUniforms(),mn=He.uniforms;if(we.useProgram(wn.program)&&(ml=!0,xr=!0,es=!0),q.id!==P&&(P=q.id,xr=!0),ml||V!==E){we.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(H,"projectionMatrix",E.projectionMatrix),vt.setValue(H,"viewMatrix",E.matrixWorldInverse);const hn=vt.map.cameraPosition;hn!==void 0&&hn.setValue(H,Gt.setFromMatrixPosition(E.matrixWorld)),Ye.logarithmicDepthBuffer&&vt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&vt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),V!==E&&(V=E,xr=!0,es=!0)}if(He.needsLights&&(In.state.sunShadowMap.length>0&&vt.setValue(H,"sunShadowMap",In.state.sunShadowMap,Xe),In.state.directionalShadowMap.length>0&&vt.setValue(H,"directionalShadowMap",In.state.directionalShadowMap,Xe),In.state.spotShadowMap.length>0&&vt.setValue(H,"spotShadowMap",In.state.spotShadowMap,Xe),In.state.pointShadowMap.length>0&&vt.setValue(H,"pointShadowMap",In.state.pointShadowMap,Xe)),K.isSkinnedMesh){vt.setOptional(H,K,"bindMatrix"),vt.setOptional(H,K,"bindMatrixInverse");const Wt=K.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),vt.setValue(H,"boneTexture",Wt.boneTexture,Xe))}K.isBatchedMesh&&(vt.setOptional(H,K,"batchingTexture"),vt.setValue(H,"batchingTexture",K._matricesTexture,Xe),vt.setOptional(H,K,"batchingIdTexture"),vt.setValue(H,"batchingIdTexture",K._indirectTexture,Xe),vt.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&vt.setValue(H,"batchingColorTexture",K._colorsTexture,Xe));const Si=ne.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&se.update(K,ne,wn),(xr||He.receiveShadow!==K.receiveShadow)&&(He.receiveShadow=K.receiveShadow,vt.setValue(H,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=Vb()),xr){if(vt.setValue(H,"toneMappingExposure",C.toneMappingExposure),He.needsLights&&Mn(mn,es),Pe&&q.fog===!0&&xe.refreshFogUniforms(mn,Pe),xe.refreshMaterialUniforms(mn,q,ye,ve,A.state.transmissionRenderTarget[E.id]),He.needsLights&&He.numLightProbeGrids>0){const Wt=y;let hn=0;for(const Ki of A.state.lightProbeGridArray)Ki.texture!==null&&(Wt.textures[hn]=Ki.texture,Wt.min[hn]=Ki.boundingBox.min,Wt.max[hn]=Ki.boundingBox.max,Wt.resolution[hn]=Ki.resolution,hn++);for(const Ki in Wt)Wt[Ki].length=hn;mn.probesSH.value=Wt.textures,mn.probesMin.value=Wt.min,mn.probesMax.value=Wt.max,mn.probesResolution.value=Wt.resolution}Oc.upload(H,Us(He),mn,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Oc.upload(H,Us(He),mn,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&vt.setValue(H,"center",K.center),vt.setValue(H,"modelViewMatrix",K.modelViewMatrix),vt.setValue(H,"normalMatrix",K.normalMatrix),vt.setValue(H,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){const Wt=q.uniformsGroups;for(let hn=0,Ki=Wt.length;hn<Ki;hn++){const Tm=Wt[hn];ue.update(Tm,wn),ue.bind(Tm,wn)}}return wn}function Mn(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Xo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,k,ne){const q=Ie.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ie.get(E.texture).__webglTexture=k,Ie.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ne,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const ne=Ie.get(E);ne.__webglFramebuffer=k,ne.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,ne=0){R=E,J=k,B=ne;let q=null,K=!1,Pe=!1;if(E){const be=Ie.get(E);if(be.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(H.FRAMEBUFFER,be.__webglFramebuffer),Z.copy(E.viewport),ge.copy(E.scissor),Ue=E.scissorTest,we.viewport(Z),we.scissor(ge),we.setScissorTest(Ue),P=-1;return}else if(be.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(be.__hasExternalTextures)Xe.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Je=E.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&Ie.has(Je)&&(E.width!==Je.image.width||E.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}const Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Pe=!0);const Be=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Be[k])?q=Be[k][ne]:q=Be[k],K=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?q=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray(Be)?q=Be[ne]:q=Be,Z.copy(E.viewport),ge.copy(E.scissor),Ue=E.scissorTest}else Z.copy(ke).multiplyScalar(ye).floor(),ge.copy(it).multiplyScalar(ye).floor(),Ue=je;if(ne!==0&&(q=Y),we.bindFramebuffer(H.FRAMEBUFFER,q)&&we.drawBuffers(E,q),we.viewport(Z),we.scissor(ge),we.setScissorTest(Ue),K){const be=Ie.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,be.__webglTexture,ne)}else if(Pe){const be=k;for(let Ce=0;Ce<E.textures.length;Ce++){const Be=Ie.get(E.textures[Ce]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ce,Be.__webglTexture,ne,be)}}else if(E!==null&&ne!==0){const be=Ie.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,be.__webglTexture,ne)}P=-1};function Yo(E){const k=Ie.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Ye.textureFormatReadable(E.format),k.__typeReadable=Ye.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,ne,q,K,Pe,Fe,be=0){if(!(E&&E.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){we.bindFramebuffer(H.FRAMEBUFFER,Ce);try{const Be=E.textures[be],Je=Be.format,at=Be.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+be);const ze=Yo(Be);if(ze.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&ne>=0&&ne<=E.height-K&&H.readPixels(k,ne,q,K,W.convert(Je),W.convert(at),Pe)}finally{const Be=R!==null?Ie.get(R).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,k,ne,q,K,Pe,Fe,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(k>=0&&k<=E.width-q&&ne>=0&&ne<=E.height-K){we.bindFramebuffer(H.FRAMEBUFFER,Ce);const Be=E.textures[be],Je=Be.format,at=Be.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+be);const ze=Yo(Be);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,fe),H.bufferData(H.PIXEL_PACK_BUFFER,Pe.byteLength,H.STREAM_READ),H.readPixels(k,ne,q,K,W.convert(Je),W.convert(at),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const We=R!==null?Ie.get(R).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,We);const yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await D1(H,yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,fe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Pe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(fe),H.deleteSync(yt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,ne=0){const q=Math.pow(2,-ne),K=Math.floor(E.image.width*q),Pe=Math.floor(E.image.height*q),Fe=k!==null?k.x:0,be=k!==null?k.y:0;Xe.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,Fe,be,K,Pe),we.unbindTexture()},this.copyTextureToTexture=function(E,k,ne=null,q=null,K=0,Pe=0){let Fe,be,Ce,Be,Je,at,ze,fe,We;const yt=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(ne!==null)Fe=ne.max.x-ne.min.x,be=ne.max.y-ne.min.y,Ce=ne.isBox3?ne.max.z-ne.min.z:1,Be=ne.min.x,Je=ne.min.y,at=ne.isBox3?ne.min.z:0;else{const vt=Math.pow(2,-K);Fe=Math.floor(yt.width*vt),be=Math.floor(yt.height*vt),E.isDataArrayTexture?Ce=yt.depth:E.isData3DTexture?Ce=Math.floor(yt.depth*vt):Ce=1,Be=0,Je=0,at=0}q!==null?(ze=q.x,fe=q.y,We=q.z):(ze=0,fe=0,We=0);const Nt=W.convert(k.format),Sn=W.convert(k.type);let He;k.isData3DTexture?(Xe.setTexture3D(k,0),He=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xe.setTexture2DArray(k,0),He=H.TEXTURE_2D_ARRAY):(Xe.setTexture2D(k,0),He=H.TEXTURE_2D),we.activeTexture(H.TEXTURE0),we.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),we.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),we.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);const In=we.getParameter(H.UNPACK_ROW_LENGTH),Tt=we.getParameter(H.UNPACK_IMAGE_HEIGHT),jr=we.getParameter(H.UNPACK_SKIP_PIXELS),wn=we.getParameter(H.UNPACK_SKIP_ROWS),ml=we.getParameter(H.UNPACK_SKIP_IMAGES);we.pixelStorei(H.UNPACK_ROW_LENGTH,yt.width),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yt.height),we.pixelStorei(H.UNPACK_SKIP_PIXELS,Be),we.pixelStorei(H.UNPACK_SKIP_ROWS,Je),we.pixelStorei(H.UNPACK_SKIP_IMAGES,at);const xr=E.isDataArrayTexture||E.isData3DTexture,es=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const vt=Ie.get(E),mn=Ie.get(k),Si=Ie.get(vt.__renderTarget),Wt=Ie.get(mn.__renderTarget);we.bindFramebuffer(H.READ_FRAMEBUFFER,Si.__webglFramebuffer),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let hn=0;hn<Ce;hn++)xr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,K,at+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,Pe,We+hn)),H.blitFramebuffer(Be,Je,Be+Fe,Je+be,ze,fe,ze+Fe,fe+be,H.DEPTH_BUFFER_BIT,H.NEAREST);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Ie.has(E)){const vt=Ie.get(E),mn=Ie.get(k);we.bindFramebuffer(H.READ_FRAMEBUFFER,F),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,$);for(let Si=0;Si<Ce;Si++)xr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,K,at+Si):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,K),es?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mn.__webglTexture,Pe,We+Si):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mn.__webglTexture,Pe),K!==0?H.blitFramebuffer(Be,Je,Be+Fe,Je+be,ze,fe,ze+Fe,fe+be,H.COLOR_BUFFER_BIT,H.NEAREST):es?H.copyTexSubImage3D(He,Pe,ze,fe,We+Si,Be,Je,Fe,be):H.copyTexSubImage2D(He,Pe,ze,fe,Be,Je,Fe,be);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else es?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(He,Pe,ze,fe,We,Fe,be,Ce,Nt,Sn,yt.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(He,Pe,ze,fe,We,Fe,be,Ce,Nt,yt.data):H.texSubImage3D(He,Pe,ze,fe,We,Fe,be,Ce,Nt,Sn,yt):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Pe,ze,fe,Fe,be,Nt,Sn,yt.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Pe,ze,fe,yt.width,yt.height,Nt,yt.data):H.texSubImage2D(H.TEXTURE_2D,Pe,ze,fe,Fe,be,Nt,Sn,yt);we.pixelStorei(H.UNPACK_ROW_LENGTH,In),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt),we.pixelStorei(H.UNPACK_SKIP_PIXELS,jr),we.pixelStorei(H.UNPACK_SKIP_ROWS,wn),we.pixelStorei(H.UNPACK_SKIP_IMAGES,ml),Pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(He),we.unbindTexture()},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){J=0,B=0,R=null,we.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const zc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Vo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Xb=new gm(-1,1,1,-1,0,1);class Yb extends sn{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const $b=new Yb;class xm{constructor(e){this._mesh=new me($b,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class qb extends Vo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Kn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ll.clone(e.uniforms),this.material=new Kn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Wg extends Vo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Kb extends Vo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Zb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ae);this._width=i.width,this._height=i.height,t=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qb(zc),this.copyPass.material.blending=ms,this.timer=new Kw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wg!==void 0&&(o instanceof Wg?i=!0:o instanceof Kb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Jb extends Vo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new nt}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Qb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new nt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fo extends Vo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new nt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(s,o,{type:Bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const p=new Hn(s,o,{type:Bn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const f=new Hn(s,o,{type:Bn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=Qb;this.highPassUniforms=ll.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ae(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ll.clone(zc.uniforms),this.blendMaterial=new Kn({uniforms:this.copyUniforms,vertexShader:zc.vertexShader,fragmentShader:zc.fragmentShader,premultipliedAlpha:!0,blending:pi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new nt,this._oldClearAlpha=1,this._basic=new di,this._fsQuad=new xm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ae(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Kn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Kn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Fo.BlurDirectionX=new Ae(1,0);Fo.BlurDirectionY=new Ae(0,1);const cc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class jb extends Vo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ll.clone(cc.uniforms),this.material=new ly({name:cc.name,uniforms:this.uniforms,vertexShader:cc.vertexShader,fragmentShader:cc.fragmentShader}),this._fsQuad=new xm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===bt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===em?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const eC=110,tn=n=>eC*Math.pow(2,n/12),Zh=[[0,7,12,15],[-4,3,8,12],[-2,5,10,14],[-5,2,7,10]];function tC(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let B=0;B<2;B+=1){const R=s.getChannelData(B);for(let P=0;P<R.length;P+=1)R[P]=(Math.random()*2-1)*Math.pow(1-P/R.length,3)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.35,o.connect(a).connect(t);const l=e.createGain();l.connect(o);const c=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=c.getChannelData(0);for(let B=0;B<u.length;B+=1)u[B]=Math.random()*2-1;const p=B=>{const R=e.createBufferSource();return R.buffer=c,R.loop=B,R},f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=600,f.Q.value=.5;const m=e.createGain();m.gain.value=.05;const g=p(!0);g.connect(f).connect(m).connect(i),g.start();const M=e.createBiquadFilter();M.type="highpass",M.frequency.value=2500;const v=e.createGain();v.gain.value=0;const h=p(!0);h.connect(M).connect(v).connect(i),v.connect(l),h.start();const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=500,d.Q.value=2;const _=e.createGain();_.gain.value=.05,d.connect(_).connect(i),_.connect(l);const y=[];for(let B=0;B<4;B+=1){const R=e.createOscillator();R.type=B%2===0?"triangle":"sawtooth",R.frequency.value=tn(Zh[0][B]),R.detune.value=(B-1.5)*6;const P=e.createGain();P.gain.value=B%2===0?.5:.12,R.connect(P).connect(d),R.start(),y.push(R)}const T=e.createOscillator();T.type="sine",T.frequency.value=55;const A=e.createGain();A.gain.value=0,T.connect(A).connect(i),T.start();const x=(B,R,P,V,Z)=>{B.gain.setValueAtTime(1e-4,R),B.gain.exponentialRampToValueAtTime(V,R+P),B.gain.exponentialRampToValueAtTime(1e-4,R+P+Z)},S=(B,R,P,V,Z,ge,Ue,ee=.3)=>{const de=e.createOscillator();de.type=B,de.frequency.setValueAtTime(R,V),P!==R&&de.frequency.exponentialRampToValueAtTime(P,V+Z+Ue);const Te=e.createGain();if(x(Te,V,Z,ge,Ue),de.connect(Te).connect(i),ee>0){const ve=e.createGain();ve.gain.value=ee,Te.connect(ve).connect(l)}de.start(V),de.stop(V+Z+Ue+.05)},I=(B,R,P,V,Z,ge,Ue,ee=R,de=.2)=>{const Te=p(!1),ve=e.createBiquadFilter();ve.type=B,ve.frequency.setValueAtTime(R,V),ee!==R&&ve.frequency.exponentialRampToValueAtTime(ee,V+Z+Ue),ve.Q.value=P;const ye=e.createGain();if(x(ye,V,Z,ge,Ue),Te.connect(ve).connect(ye).connect(i),de>0){const De=e.createGain();De.gain.value=de,ye.connect(De).connect(l)}Te.start(V,Math.random()*1.5),Te.stop(V+Z+Ue+.05)},C=B=>{const R=e.currentTime+.005;switch(B){case"step":I("lowpass",500+Math.random()*200,1,R,.005,.05,.07,500,.05);break;case"crunch":for(let P=0;P<6;P+=1)I("highpass",3e3+Math.random()*3e3,2,R+P*.025+Math.random()*.02,.002,.25,.05+Math.random()*.06,6e3,.5);S("sine",4200,3800,R,.002,.04,.4,.6);break;case"splash":I("bandpass",1200,.8,R,.01,.16,.18,500,.3);break;case"rustle":I("bandpass",2400,.6,R,.03,.05,.22,1600,.05);break;case"throw":I("bandpass",900,2,R,.02,.12,.2,2400,.1);break;case"pop":S("sine",380,140,R,.003,.35,.18,.5),I("bandpass",1600,1.5,R,.002,.25,.1,800,.5),S("triangle",900,700,R+.05,.003,.06,.25,.8);break;case"pickup":S("triangle",tn(19),tn(19),R,.005,.08,.18),S("triangle",tn(24),tn(24),R+.07,.005,.08,.25);break;case"empty":S("square",160,120,R,.005,.04,.12,0);break;case"fuse":I("lowpass",900,3,R,.002,.5,.12,300,.4),S("sawtooth",120,30,R+.05,.01,.12,.9,.3);for(let P=0;P<5;P+=1)I("highpass",5e3,1,R+.02+Math.random()*.15,.001,.12,.03,5e3,.2);break;case"lightsOn":S("sawtooth",50,120,R,.2,.07,.8,.2),I("highpass",4e3,1,R+.1,.001,.1,.05,4e3,.3);break;case"huh":S("triangle",196,262,R,.03,.14,.3,.3),S("sine",98,98,R,.02,.06,.3,0);break;case"spotted":S("sawtooth",tn(15),tn(15),R,.01,.12,.6,.4),S("sawtooth",tn(16),tn(16),R,.01,.1,.6,.4),S("sine",2200,2600,R+.05,.02,.1,.5,.5),S("sine",2200,2600,R+.35,.02,.1,.5,.5);break;case"caught":S("square",220,60,R,.005,.2,.6,.4),I("lowpass",300,1,R,.005,.5,.4,100,.4),S("sine",tn(-12),tn(-13),R+.1,.02,.25,1.4,.6);break;case"orchid":[0,4,7,12,16,19].forEach((P,V)=>S("sine",tn(24+P),tn(24+P),R+V*.08,.005,.1,1.2,.8));break;case"alarm":for(let P=0;P<6;P+=1)S("square",880,880,R+P*.22,.005,.05,.16,.3),S("square",660,660,R+P*.22+.11,.005,.05,.1,.3);break;case"searchlight":S("sawtooth",300,700,R,.3,.06,.5,.5),S("sawtooth",700,300,R+.8,.05,.05,.6,.5);break;case"climb":for(let P=0;P<4;P+=1)S("triangle",520+P*15,500,R+P*.25,.002,.1,.15,.4);break;case"bark":S("sawtooth",190+Math.random()*30,95,R,.01,.2,.2,.6),I("bandpass",700,1.4,R,.008,.45,.16,300,.6),S("square",120,80,R+.02,.01,.06,.15,.4);break;case"howl":S("sawtooth",300,520,R,.4,.07,1.4,.8),S("sine",600,1040,R,.4,.05,1.4,.8);break;case"whine":S("sine",900,600,R,.05,.05,.5,.4),S("sine",820,560,R+.35,.05,.04,.4,.4);break;case"snip":I("highpass",5e3,3,R,.001,.3,.04,5e3,.2),I("highpass",4200,3,R+.09,.001,.25,.05,4200,.2),[7,12,19].forEach((P,V)=>S("sine",tn(24+P),tn(24+P),R+.12+V*.07,.005,.07,.8,.8));break;case"wash":I("lowpass",1800,.7,R,.05,.1,.5,400,.4),S("sine",1400,2200,R+.1,.02,.03,.3,.6);break;case"bell":for(let P=0;P<3;P+=1)[1,2.76,5.4].forEach((V,Z)=>S("sine",440*V,440*V,R+P*.5,.002,.12/(Z+1),1.2-Z*.3,.9));break;case"locked":S("square",220,220,R,.003,.05,.08,0),S("square",165,165,R+.1,.003,.05,.14,0);break;case"win":[0,7,12,16,19,24].forEach((P,V)=>S("triangle",tn(12+P),tn(12+P),R+V*.12,.01,.09,1.6,.7));break;case"lose":[12,8,5,0].forEach((P,V)=>S("sawtooth",tn(P),tn(P-.3),R+V*.3,.02,.07,.9,.5));break}};let L=0,G=0,Y=0,F=0,$=0,J=0;return{play:C,update(B,R){const P=e.currentTime;if(J+=(R.tension-J)*Math.min(1,B*3),G-=B,G<=0){G=R.alarm?4.5:8,L=(L+1)%Zh.length;const V=R.alarm?2:0;y.forEach((Z,ge)=>Z.frequency.setTargetAtTime(tn(Zh[L][ge]+V),P,.9))}if(d.frequency.setTargetAtTime(380+J*1300+(R.alarm?300:0),P,.2),_.gain.setTargetAtTime(.045+J*.03,P,.3),A.gain.setTargetAtTime(J*.09*(.5+.5*Math.sin(P*9)),P,.03),v.gain.setTargetAtTime(R.spray*.09,P,.15),Y-=B,Y<=0){Y=.4+Math.random()*1.6;const V=3800+Math.random()*900,Z=3+Math.floor(Math.random()*4);for(let ge=0;ge<Z;ge+=1)S("sine",V,V,P+ge*.045,.004,.012*(1-J*.7),.03,.2)}if(F-=B,F<=0){F=.6+Math.random()*2.4;const V=900+Math.random()*1400;S("sine",V,V*.5,P,.002,.03,.12,.8)}J>.25&&($-=B,$<=0&&($=.95-J*.45,S("sine",62,45,P,.01,.12*J,.15,0),S("sine",58,42,P+.18,.01,.09*J,.15,0)))}}}const nC=[{x:1.6,z:37.2,name:"night jasmine",hue:16773824},{x:0,z:4.3,name:"ghost lily",hue:10479871},{x:22.6,z:-15.2,name:"blue vanda",hue:8363263},{x:16.2,z:-38.4,name:"moon cactus",hue:16748496}];function iC(n,e){const t=new $e({color:9062960,roughness:.85}),i=new $e({color:3103280,roughness:.8}),r=new Ut(.32,.22,.45,14),s=new hr(.32,.04,6,18).rotateX(Math.PI/2),o=new Ut(.025,.035,.7,6),a=new Bt(.16,8,6).scale(1,.18,.45),l=new Bt(.1,8,6).scale(1,.3,.55);return nC.map(c=>{const u=new At;u.position.set(c.x,0,c.z);const p=new me(r,t);p.position.y=.22;const f=new me(s,t);f.position.y=.45;const m=new me(o,i);m.position.y=.8,u.add(p,f,m);for(let v=0;v<4;v+=1){const h=new me(a,i),d=v/4*Math.PI*2;h.position.set(Math.cos(d)*.14,.6+v*.07,Math.sin(d)*.14),h.rotation.y=-d,h.rotation.z=.4,u.add(h)}const g=new $e({color:c.hue,emissive:c.hue,emissiveIntensity:1.4,roughness:.4});for(let v=0;v<5;v+=1){const h=new me(l,g),d=v/5*Math.PI*2;h.position.set(Math.cos(d)*.09,1.18,Math.sin(d)*.09),h.rotation.y=-d,h.rotation.z=.5,u.add(h)}u.traverse(v=>{v.castShadow=!0});const M=new mo(new fs({map:e,color:c.hue,transparent:!0,opacity:.5,depthWrite:!1,blending:pi}));return M.scale.setScalar(1.3),M.position.y=1.18,u.add(M),n.add(u),{...c,taken:!1,group:u,bloom:g,halo:M}})}function rC(n){for(const e of n)e.taken=!1,e.group.visible=!0,e.group.scale.setScalar(1)}function sC(n,e,t){for(const i of n){if(i.taken){if(i.group.visible){const s=Math.max(0,i.group.scale.x-e*3);i.group.scale.setScalar(s),s<=0&&(i.group.visible=!1)}continue}const r=.5+Math.sin(t*2.2+i.x)*.5;i.bloom.emissiveIntensity=1+r*.9,i.halo.material.opacity=.35+r*.3}}function Fr(n,e,t){const i=new At,r=new me(new ws(t,e,4,8),n);return r.position.y=-e/2,r.castShadow=!0,i.add(r),{pivot:i,mesh:r}}function oC(){const n=new At,e=new At;n.add(e);const t=new $e({color:2830138,roughness:.9}),i=new $e({color:1382173,roughness:.95}),r=new $e({color:9070160,roughness:.7}),s=new $e({color:4156250,roughness:.8}),o=new me(new ws(.26,.5,4,10),t);o.position.y=1.05,o.castShadow=!0,e.add(o);const a=new me(new hr(.2,.07,6,14),s);a.rotation.x=Math.PI/2,a.position.y=1.42,e.add(a);const l=new At;l.position.y=1.62,e.add(l);const c=new me(new Bt(.17,14,10),r);l.add(c);const u=new me(new Bt(.22,14,10,0,Math.PI*2,0,Math.PI*.62),i);u.position.set(0,.02,-.03),u.rotation.x=-.35,u.castShadow=!0,l.add(u);const p=new me(new kt(.3,.07,.08),i);p.position.set(0,.02,.13),l.add(p);for(const _ of[-1,1]){const y=new me(new Bt(.022,6,4),new di({color:13625599}));y.position.set(_*.06,.03,.17),l.add(y)}const f=new me(new kt(.3,.26,.12),new $e({color:5914408,roughness:.8}));f.position.set(.24,.8,.12),f.rotation.y=.4,e.add(f);const m=new At;m.position.set(0,1.15,-.32),e.add(m);const g=[Fr(i,.5,.09),Fr(i,.5,.09)];g.forEach((_,y)=>{_.pivot.position.set(y===0?-.12:.12,.78,0),e.add(_.pivot)});const M=[Fr(t,.45,.075),Fr(t,.45,.075)];M.forEach((_,y)=>{_.pivot.position.set(y===0?-.33:.33,1.36,0),e.add(_.pivot)});const v=new Jt;v.position.y=-.6,M[1].pivot.add(v);let h=0,d=0;return{group:n,pack:m,hand:v,throwPose(){d=1},animate(_,y,T){h+=_*(2.2+y*2.1);const A=Math.min(1,y/3.5)*.75;g[0].pivot.rotation.x=Math.sin(h)*A,g[1].pivot.rotation.x=-Math.sin(h)*A,M[0].pivot.rotation.x=-Math.sin(h)*A*.8,d=Math.max(0,d-_*3),M[1].pivot.rotation.x=d>0?-2.6*Math.sin(d*Math.PI):Math.sin(h)*A*.8,e.position.y=Math.abs(Math.sin(h))*.05*A-T*.32,e.rotation.x=T*.35+A*.12,g.forEach(x=>{x.pivot.rotation.x-=T*.6})}}}function aC(n){const e=new At,t=new At;e.add(t);const i=new $e({color:n,roughness:.75}),r=new $e({color:1777450,roughness:.85}),s=new $e({color:11831918,roughness:.7}),o=new $e({color:11569722,metalness:.9,roughness:.35}),a=new me(new ws(.32,.62,4,10),i);a.position.y=1.15,a.castShadow=!0,t.add(a);for(let A=0;A<3;A+=1){const x=new me(new Bt(.03,6,4),o);x.position.set(0,1+A*.16,.31),t.add(x)}const l=new me(new hr(.31,.04,6,18),new $e({color:2365970,roughness:.6}));l.rotation.x=Math.PI/2,l.position.y=.92,t.add(l);const c=new At;c.position.y=1.82,t.add(c);const u=new me(new Bt(.19,14,10),s);u.castShadow=!0,c.add(u);const p=new me(new Ut(.2,.21,.14,16),i);p.position.y=.14,c.add(p);const f=new me(new kt(.3,.03,.16),r);f.position.set(0,.08,.18),c.add(f);const m=new me(new ir(.035,10),o);m.position.set(0,.15,.211),c.add(m);const g=new me(new kt(.14,.03,.04),new $e({color:3811870}));g.position.set(0,-.05,.18),c.add(g);const M=[Fr(r,.55,.11),Fr(r,.55,.11)];M.forEach((A,x)=>{A.pivot.position.set(x===0?-.15:.15,.85,0),t.add(A.pivot)});const v=[Fr(i,.5,.09),Fr(i,.5,.09)];v.forEach((A,x)=>{A.pivot.position.set(x===0?-.42:.42,1.5,0),t.add(A.pivot)}),v[1].pivot.rotation.x=-1.1;const h=new At;h.position.set(0,-.62,.05),v[1].pivot.add(h);const d=new me(new Ut(.1,.12,.26,8,1,!0),o);d.rotation.x=1.1,h.add(d);const _=new $e({color:3351040,emissive:16756816,emissiveIntensity:4}),y=new me(new Bt(.07,10,8),_);h.add(y);let T=Math.random()*6;return{group:e,lantern:h,lanternMat:_,head:c,animate(A,x){T+=A*(1.6+x*2.2);const S=Math.min(1,x/3)*.6;M[0].pivot.rotation.x=Math.sin(T)*S,M[1].pivot.rotation.x=-Math.sin(T)*S,v[0].pivot.rotation.x=-Math.sin(T)*S*.7,v[1].pivot.rotation.x=-1.1+Math.sin(T*2)*.05,t.position.y=Math.abs(Math.sin(T))*.04*S}}}const mt=28,nn=46,on=5,ss=8,bi={x:0,z:42.5},Ft={x:0,z:-40},Fn={x:26.4,z:-8},Jh={south:"South hall",dome:"Fountain dome",north:"Orchid house"},wy=[{x0:-23,x1:-7,z0:19,z1:27},{x0:7,x1:23,z0:19,z1:27},{x0:-23,x1:-7,z0:31,z1:40},{x0:7,x1:23,z0:31,z1:40},{x0:-23,x1:-14,z0:3,z1:11},{x0:14,x1:23,z0:3,z1:11},{x0:-23,x1:-14,z0:-12,z1:-3},{x0:14,x1:22,z0:-13,z1:-3},{x0:-22,x1:-7,z0:-29,z1:-20},{x0:7,x1:22,z0:-29,z1:-20},{x0:-14,x1:-5,z0:-42,z1:-33},{x0:5,x1:14,z0:-42,z1:-33}],lC=[{x:0,z:37,zone:"south"},{x:-14,z:29,zone:"south"},{x:14,z:29,zone:"south"},{x:-9,z:0,zone:"dome"},{x:9,z:0,zone:"dome"},{x:0,z:-27,zone:"north"},{x:-9,z:-38,zone:"north"},{x:9,z:-38,zone:"north"}],Bi=[{x:-26.2,z:16,zone:"south",wallX:-mt},{x:26.2,z:13,zone:"dome",wallX:mt},{x:-26.2,z:-17,zone:"north",wallX:-mt}],cC=[{x:-5.6,z:30},{x:5.6,z:22},{x:-12.5,z:1.5},{x:12.5,z:-14.5},{x:-5.2,z:-24},{x:16,z:-31}],kc=[{x:.5,z:29,r:1.6},{x:-3.5,z:15.5,r:1.4},{x:4,z:13,r:1.3},{x:-25.5,z:4,r:1.5},{x:0,z:-13,r:1.7},{x:25,z:-1,r:1.4},{x:-1.5,z:-31.5,r:1.5},{x:3.5,z:-45,r:1.2},{x:24.5,z:-18,r:1.3},{x:-18,z:-31,r:1.2}],uC=[{x:0,z:25,r:3.4,phase:0},{x:-15,z:15,r:3.2,phase:5},{x:15,z:15.5,r:3.2,phase:9},{x:0,z:-16,r:3.6,phase:3},{x:-15,z:-16,r:3.2,phase:11},{x:16,z:-17,r:3.2,phase:7},{x:0,z:-33,r:3.4,phase:1}],Oo=[];for(let n=-40;n<=40;n+=10)Oo.push({x:-mt+.6,z:n,r:.35}),Oo.push({x:mt-.6,z:n,r:.35});for(let n=0;n<6;n+=1){const e=n/6*Math.PI*2+Math.PI/6;Oo.push({x:Math.cos(e)*10.5,z:Math.sin(e)*10.5,r:.4})}const ya={x:0,z:0,r:3.4},hC={x:Ft.x,z:Ft.z,r:1.1},Ey=[{x0:-26.5,x1:-24.5,z0:26,z1:33},{x0:24.5,x1:26.5,z0:26,z1:33},{x0:-26.5,x1:-24.5,z0:-40,z1:-33},{x0:24.5,x1:26.5,z0:2,z1:8},{x0:-4,x1:4,z0:44.6,z1:45.4}];function fC(n,e,t,i=0){return e>n.x0-i&&e<n.x1+i&&t>n.z0-i&&t<n.z1+i}function Jd(n,e){for(const t of wy)if(fC(t,n,e,-.3))return!0;return!1}function _m(n,e){n.x=Math.max(-mt+e+.2,Math.min(mt-e-.2,n.x)),n.z=Math.max(-nn+e+.2,Math.min(nn-e-.2,n.z));const t=[ya,hC];for(const i of Oo)t.push(i);for(const i of t){const r=n.x-i.x,s=n.z-i.z,o=Math.hypot(r,s),a=i.r+e;o<a&&o>1e-4&&(n.x=i.x+r/o*a,n.z=i.z+s/o*a)}for(const i of Ey){const r=Math.max(i.x0,Math.min(i.x1,n.x)),s=Math.max(i.z0,Math.min(i.z1,n.z)),o=n.x-r,a=n.z-s,l=Math.hypot(o,a);if(l<e)if(l>1e-4)n.x=r+o/l*e,n.z=s+a/l*e;else{const c=n.x-i.x0,u=i.x1-n.x,p=n.z-i.z0,f=i.z1-n.z,m=Math.min(c,u,p,f);m===c?n.x=i.x0-e:m===u?n.x=i.x1+e:m===p?n.z=i.z0-e:n.z=i.z1+e}}}const eo={x:-25.2,z:-1},Xg=[{x:-20,z:-1},{x:-11,z:13},{x:0,z:13},{x:11,z:13},{x:20,z:0},{x:11,z:-15},{x:0,z:-24},{x:-3,z:-31},{x:3,z:-31},{x:0,z:-18},{x:-11,z:-15}];class dC{constructor(){this.points=[],this.nextId=1,this.lastX=1e9,this.lastZ=1e9,this.life=45}drop(e,t){Math.hypot(e-this.lastX,t-this.lastZ)<.9||(this.lastX=e,this.lastZ=t,this.points.push({id:this.nextId,x:e,z:t,age:0}),this.nextId+=1,this.points.length>220&&this.points.shift())}update(e){for(const t of this.points)t.age+=e;for(;this.points.length>0&&this.points[0].age>this.life;)this.points.shift()}wash(e,t,i){const r=this.points.length;for(let s=this.points.length-1;s>=0;s-=1){const o=this.points[s];Math.hypot(o.x-e,o.z-t)<i&&this.points.splice(s,1)}return this.points.length===0&&(this.lastX=1e9,this.lastZ=1e9),r-this.points.length}clear(){this.points.length=0,this.lastX=1e9,this.lastZ=1e9}freshestNear(e,t,i){let r=null;for(const s of this.points)Math.hypot(s.x-e,s.z-t)<i&&(!r||s.id>r.id)&&(r=s);return r}after(e){for(const t of this.points)if(t.id>e)return t;return null}find(e){for(const t of this.points)if(t.id===e)return t;return null}}function pC(){const n=new At,e=new At;n.add(e);const t=new $e({color:3812386,roughness:.85}),i=new $e({color:1840400,roughness:.9}),r=new $e({color:9054752,roughness:.5,metalness:.2}),s=new $e({color:13213760,roughness:.3,metalness:.9}),o=new me(new ws(.2,.62,4,10).rotateX(Math.PI/2),t);o.position.y=.6,o.castShadow=!0,e.add(o);const a=new me(new Bt(.24,12,10),t);a.position.set(0,.62,.3),a.castShadow=!0,e.add(a);const l=new At;l.position.set(0,.86,.5),e.add(l);const c=new me(new Bt(.15,12,10),t);c.scale.set(1,.95,1.15),l.add(c);const u=new me(new Ut(.07,.09,.24,10).rotateX(Math.PI/2),t);u.position.set(0,-.04,.2),l.add(u);const p=new me(new Bt(.045,8,6),i);p.position.set(0,-.02,.33),l.add(p);for(const d of[-1,1]){const _=new me(new kt(.06,.2,.1),i);_.position.set(d*.13,-.02,-.02),_.rotation.z=d*.3,l.add(_)}const f=new di({color:10289088});for(const d of[-1,1]){const _=new me(new Bt(.022,6,5),f);_.position.set(d*.07,.04,.14),l.add(_)}const m=new me(new hr(.15,.025,6,16),r);m.position.set(0,.74,.4),m.rotation.x=Math.PI/2-.5,e.add(m);const g=new me(new Bt(.04,8,6),s);g.position.set(0,.6,.5),e.add(g);const M=new At;M.position.set(0,.72,-.48),e.add(M);const v=new me(new Ut(.02,.045,.42,6),t);v.position.y=.2,M.add(v),M.rotation.x=-.7;const h=[];for(const[d,_]of[[-.12,.3],[.12,.3],[-.12,-.32],[.12,-.32]]){const y=new At;y.position.set(d,.52,_);const T=new me(new ws(.05,.38,3,6),t);T.position.y=-.26,T.castShadow=!0,y.add(T),e.add(y),h.push(y)}return{group:n,head:l,tail:M,legs:h,body:e,eyes:f}}class mC{constructor(e){this.figure=pC(),this.scent=new dC,this.state="kennel",this.x=eo.x,this.z=eo.z,this.facing=Math.PI/2,this.speed=0,this.leg=0,this.wait=0,this.trailId=0,this.barkIn=0,this.bayFor=0,this.ignore=0,this.sniffIn=0,this.gait=0,this.barkPose=0,this.target=new Ae,this.glow=new _u(8060848,0,3.5,2),e.add(this.figure.group,this.glow);const t=new $e({color:4863268,roughness:.9}),i=new At,r=new me(new kt(1.3,.9,1.5),t);r.position.y=.45;const s=new me(new Ut(.01,1.05,.55,4,1).rotateY(Math.PI/4),t);s.scale.set(1,1,1.15),s.position.y=1.17;const o=new me(new ar(.6,.6),new di({color:328707}));o.position.set(.66,.36,0),o.rotation.y=Math.PI/2,i.add(r,s,o),i.traverse(a=>{a.castShadow=!0,a.receiveShadow=!0}),i.position.set(eo.x-1.6,0,eo.z),e.add(i),this.reset()}reset(){this.state="kennel",this.x=eo.x,this.z=eo.z,this.facing=Math.PI/2,this.speed=0,this.leg=0,this.wait=0,this.ignore=0,this.bayFor=0,this.scent.clear(),this.place(0,0)}get loose(){return this.state!=="kennel"}release(){this.state==="kennel"&&(this.state="roam",this.leg=0,this.wait=.6)}calm(){this.state!=="kennel"&&(this.scent.clear(),this.state="settle",this.wait=5)}setOnTrail(){this.state==="kennel"&&this.release();const e=this.scent.after(0);if(!e)return;const t=this.scent.points[Math.max(0,this.scent.points.length-12)];this.trailId=t?t.id:e.id,this.state="track",this.ignore=0}pod(e,t){return this.state==="kennel"||this.state==="worry"||Math.hypot(e-this.x,t-this.z)>16?!1:(this.state="worry",this.target.set(e,t),this.wait=0,this.bayFor=0,!0)}update(e,t,i,r,s,o,a){this.ignore=Math.max(0,this.ignore-e),this.barkPose=Math.max(0,this.barkPose-e*4);const l=Math.hypot(i-this.x,r-this.z);let c=this.x,u=this.z,p=0;if(this.wait>0&&this.state!=="bay")this.wait-=e,this.wait<=0&&this.state==="settle"&&(this.state="roam",this.ignore=3);else if(this.state==="roam"){const f=Xg[this.leg];if(c=f.x,u=f.z,p=2.4,Math.hypot(f.x-this.x,f.z-this.z)<.6&&(this.leg=(this.leg+1)%Xg.length,this.wait=.8),this.sniffIn-=e,this.sniffIn<=0&&this.ignore<=0&&s)if(this.sniffIn=.25,l<o.nose*.6)this.startBay(a);else{const m=this.scent.freshestNear(this.x,this.z,o.nose);m&&(this.trailId=m.id,this.state="track",a.found())}}else if(this.state==="track"){let f=this.scent.find(this.trailId);if(!f){const m=this.scent.freshestNear(this.x,this.z,o.nose);m&&(this.trailId=m.id,f=m)}if(!f||!s)this.state="settle",this.wait=3.5,a.lost();else{if(c=f.x,u=f.z,p=o.track,Math.hypot(f.x-this.x,f.z-this.z)<.7){const m=this.scent.after(f.id);m&&(this.trailId=m.id)}l<2.6&&this.startBay(a)}}else if(this.state==="bay")if(this.bayFor+=e,l>1.9&&(c=i,u=r,p=Math.min(o.track*1.05,(l-1.6)*3)),this.barkIn-=e,this.barkIn<=0&&(this.barkIn=.85,this.barkPose=1,a.bark(this.x,this.z)),!s||l>8){const f=this.scent.freshestNear(this.x,this.z,o.nose);f&&s?(this.trailId=f.id,this.state="track"):(this.state="settle",this.wait=3)}else this.bayFor>6.5&&(this.state="settle",this.wait=7,this.scent.clear());else this.state==="worry"&&(c=this.target.x,u=this.target.y,p=5.2,Math.hypot(this.target.x-this.x,this.target.y-this.z)<.6&&(this.state="settle",this.wait=8));if(p>0){const f=c-this.x,m=u-this.z,g=Math.hypot(f,m);if(g>.05){const v=Math.min(g,p*e);this.x+=f/g*v,this.z+=m/g*v;let h=Math.atan2(f,m)-this.facing;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;this.facing+=h*Math.min(1,e*8)}const M={x:this.x,z:this.z};_m(M,.35),this.x=M.x,this.z=M.z}else if(this.state==="bay"){let f=Math.atan2(i-this.x,r-this.z)-this.facing;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.facing+=f*Math.min(1,e*8)}this.speed+=(p-this.speed)*Math.min(1,e*8),this.place(e,t)}startBay(e){this.state!=="bay"&&(this.bayFor=0,this.barkIn=.15),this.state="bay"}place(e,t){const i=this.figure;i.group.position.set(this.x,0,this.z),i.group.rotation.y=this.facing,this.gait+=e*(2+this.speed*3.2);const r=Math.min(1,this.speed/3)*.7;i.legs.forEach((c,u)=>{c.rotation.x=Math.sin(this.gait+(u===0||u===3?0:Math.PI))*r});const s=this.state==="kennel"||this.state==="settle";i.body.position.y+=((s?-.18:0)-i.body.position.y)*Math.min(1,e*6),i.body.rotation.x+=((s?-.25:0)-i.body.rotation.x)*Math.min(1,e*6);const a=this.state==="track"||this.state==="roam"?.55+Math.sin(t*9)*.08:this.state==="bay"?-.35-this.barkPose*.3:0;i.head.rotation.x+=(a-i.head.rotation.x)*Math.min(1,e*10),i.tail.rotation.z=Math.sin(t*(this.state==="bay"?18:6))*(this.state==="worry"||this.state==="bay"?.6:.25);const l=this.state==="bay"?1:this.state==="track"?.7:.25;i.eyes.color.setRGB(.4+l*.6,1-l*.45,.6-l*.45),this.glow.position.set(this.x+Math.sin(this.facing)*.6,.9,this.z+Math.cos(this.facing)*.6),this.glow.color.setRGB(.5+l*.5,1-l*.5,.7-l*.5),this.glow.intensity=this.state==="kennel"?.3:1+l*2+this.barkPose*4}}const gC=[[{x:0,z:17},{x:4.5,z:30},{x:0,z:41},{x:-4.5,z:30}],[{x:6.5,z:0},{x:4.5,z:7},{x:-4.5,z:7},{x:-6.5,z:0},{x:-4.5,z:-7},{x:4.5,z:-7}],[{x:-3,z:-19},{x:-3,z:-31},{x:-18,z:-31},{x:-18,z:-44.5},{x:18,z:-44.5},{x:18,z:-31},{x:3,z:-31},{x:3,z:-19}],[{x:11,z:14},{x:24,z:14},{x:24,z:-16},{x:11,z:-16},{x:-11,z:-16},{x:-24,z:-16},{x:-24,z:14},{x:-11,z:14}]],vC=[2767450,3811914,2771514,4860458];class xC{constructor(e,t){this.guards=[],this.forward=new Ae,gC.forEach((i,r)=>{const s=aC(vC[r]);e.add(s.group);const o=new hy(16760944,55,16,.52,.55,1.4);o.castShadow=t==="high"&&r<2,o.shadow.mapSize.set(512,512),e.add(o,o.target),this.guards.push({figure:s,beam:o,x:i[0].x,z:i[0].z,facing:0,look:0,state:"patrol",suspicion:0,route:i,leg:1,wait:0,target:new Ae,searchFor:0,lostFor:0,fixIndex:-1,active:!0,speed:0})})}reset(e){this.guards.forEach((t,i)=>{t.x=t.route[0].x,t.z=t.route[0].z,t.leg=1,t.state="patrol",t.suspicion=0,t.wait=0,t.searchFor=0,t.lostFor=0,t.fixIndex=-1,t.facing=Math.atan2(t.route[1].x-t.x,t.route[1].z-t.z),t.look=0,t.speed=0,this.setActive(t,i<e)})}setActive(e,t){e.active=t,e.figure.group.visible=t,e.beam.visible=!0,e.beam.intensity=t?55:0}calm(){for(const e of this.guards)e.active&&(e.suspicion=0,(e.state==="chase"||e.state==="investigate")&&(e.state="return"),e.lostFor=0)}hear(e,t,i,r){let s=0;for(const o of this.guards)!o.active||o.state==="chase"||Math.hypot(o.x-e,o.z-t)>i||(s+=1,o.state!=="fix"&&(o.state="investigate",o.target.set(e,t),o.searchFor=4.5,o.wait=.6,r.suspicious(o)));return s}sendToFix(e){const t=Bi[e];let i=null,r=1/0;for(const s of this.guards){if(!s.active||s.state==="chase"||s.state==="fix")continue;const o=Math.hypot(s.x-t.x,s.z-t.z);o<r&&(r=o,i=s)}return i&&(i.state="fix",i.fixIndex=e,i.target.set(t.x+(t.wallX>0?-1.2:1.2),t.z),i.wait=1.5),i}update(e,t,i,r,s){for(const o of this.guards){if(!o.active)continue;this.think(o,e,t,i,r,s),o.figure.group.position.set(o.x,0,o.z),o.figure.group.rotation.y=o.facing,o.figure.head.rotation.y=o.look,o.figure.animate(e,o.speed,0);const a=o.facing+o.look*.8;o.beam.position.set(o.x+Math.sin(o.facing)*.5,1.6,o.z+Math.cos(o.facing)*.5),o.beam.target.position.set(o.x+Math.sin(a)*9,0,o.z+Math.cos(a)*9);const l=.92+Math.sin(t*17+o.x)*.05+Math.sin(t*31)*.03;o.beam.intensity=(o.state==="chase"?80:55)*l,o.beam.color.setHex(o.state==="chase"?16751200:16760944)}}think(e,t,i,r,s,o){const a=r.x-e.x,l=r.z-e.z,c=Math.hypot(a,l),u=e.facing+e.look*.8;this.forward.set(Math.sin(u),Math.cos(u));const p=c>.001?(a*this.forward.x+l*this.forward.y)/c:1,f=s.sight*Math.min(1.25,.35+r.visibility*.75);let m=0;r.catchable&&r.visibility>.02&&(c<f&&p>Math.cos(.62)?m=(1.25-c/f)*(.4+r.visibility):c<2.2&&!(Jd(r.x,r.z)&&r.visibility<.25)&&(m=1.4)),m>0?(e.suspicion=Math.min(1.2,e.suspicion+m*s.keen*t*(e.state==="investigate"?1.4:1)),e.lostFor=0):e.suspicion=Math.max(0,e.suspicion-t*(e.state==="chase"?.12:.22)),e.state!=="chase"&&e.suspicion>=1?(e.state="chase",e.lostFor=0,o.spotted(e)):(e.state==="patrol"||e.state==="return")&&e.suspicion>.4?(e.state="investigate",e.target.set(r.x,r.z),e.searchFor=3.5,e.wait=.8,o.suspicious(e)):e.state==="investigate"&&m>0&&e.target.set(r.x,r.z);let g=e.x,M=e.z,v=0;if(e.wait>0)e.wait-=t,e.look=Math.sin(i*1.4+e.x)*.9;else if(e.state==="patrol"||e.state==="return"){const h=e.route[e.leg];g=h.x,M=h.z,v=s.walk,e.look*=1-Math.min(1,t*2),Math.hypot(h.x-e.x,h.z-e.z)<.4&&(e.state="patrol",e.leg=(e.leg+1)%e.route.length,e.wait=1.4)}else e.state==="investigate"?(g=e.target.x,M=e.target.y,v=s.walk*1.35,e.look=Math.sin(i*2.2)*.25,Math.hypot(e.target.x-e.x,e.target.y-e.z)<.9&&(v=0,e.searchFor-=t,e.look=Math.sin(i*1.8+e.z)*1.1,e.searchFor<=0&&this.backToRound(e))):e.state==="chase"?(m>0||c<4?e.target.set(r.x,r.z):e.lostFor+=t,g=e.target.x,M=e.target.y,v=s.run,e.look=0,(e.lostFor>3.5||!r.catchable)&&(e.state="investigate",e.searchFor=4,e.suspicion=.6),c<1.05&&r.catchable&&o.caught(e)):e.state==="fix"&&(g=e.target.x,M=e.target.y,v=s.walk*1.2,Math.hypot(e.target.x-e.x,e.target.y-e.z)<.5?(v=0,e.searchFor+=t,e.facing+=(Math.atan2(Bi[e.fixIndex].wallX-e.x,0)-e.facing)*Math.min(1,t*4),e.searchFor>3&&(o.fixed(e.fixIndex),e.searchFor=0,this.backToRound(e))):e.searchFor=0);if(v>0){const h=g-e.x,d=M-e.z,_=Math.hypot(h,d);if(_>.05){const T=Jd(e.x,e.z)?.7:1,A=Math.min(_,v*T*t);e.x+=h/_*A,e.z+=d/_*A;let x=Math.atan2(h,d)-e.facing;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;e.facing+=x*Math.min(1,t*6)}const y={x:e.x,z:e.z};_m(y,.4),e.x=y.x,e.z=y.z}e.speed+=(v-e.speed)*Math.min(1,t*8)}backToRound(e){let t=0,i=1/0;e.route.forEach((r,s)=>{const o=Math.hypot(r.x-e.x,r.z-e.z);o<i&&(i=o,t=s)}),e.leg=t,e.state="return",e.fixIndex=-1}}function Qh(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Yg=null,uc=null;function _C(n){if(uc&&n===Yg)return uc;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,o=Qh(n.objective,i.left,i.top),a=Qh(n.pause,s,i.top),l=Qh(n.actions,s,t-i.bottom);let c=s;for(const p of[n.pause,n.counters])p&&p.top+p.bottom<t&&p.left>o.r&&(c=Math.min(c,p.left));const u=n.shape==="upright";return Yg=n,uc={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!u&&n.shape==="short"&&r.bottom-r.top<150},uc}function yC(n,e){const t=e.free,i=_C(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const hc=new z,MC="700 22px system-ui, -apple-system, Segoe UI, sans-serif",$g="600 13px system-ui, -apple-system, Segoe UI, sans-serif";function SC(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function qg(n,e,t,i,r,s){hc.set(e,t,i).project(n);const o=hc.z>1;return{sx:(hc.x*.5+.5)*r,sy:(-hc.y*.5+.5)*s,behind:o}}function wC(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.56);if(o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,`rgba(${Math.round(60*t.exposure)}, 8, 10, ${(.45+t.exposure*.25).toFixed(3)})`),i.fillStyle=o,i.fillRect(0,0,r,s),t.caught>.01&&!t.reducedMotion&&(i.fillStyle=`rgba(200, 40, 30, ${(t.caught*.35).toFixed(3)})`,i.fillRect(0,0,r,s)),t.alert>.01&&!t.reducedMotion){const m=Math.abs(Math.sin(t.alert*Math.PI*2)),g=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);g.addColorStop(0,"rgba(0, 0, 0, 0)"),g.addColorStop(1,`rgba(255, 150, 40, ${(m*t.alert*.4).toFixed(3)})`),i.fillStyle=g,i.fillRect(0,0,r,s)}const a=e.free,l=18,c=a.left+l,u=a.right-l,p=a.top+l,f=a.bottom-l;if(!(u-c<40||f-p<40)){if(i.save(),yC(i,e),i.textAlign="center",i.textBaseline="middle",t.goal){const m=qg(t.camera,t.goal.x,t.goal.y,t.goal.z,r,s);let g=m.sx,M=m.sy;m.behind&&(g=r-g,M=f),g=Math.max(c+10,Math.min(u-10,g)),M=Math.max(p+10,Math.min(f-26,M));const v=t.reducedMotion?1:.85+Math.sin(t.time*3)*.15;i.fillStyle=`rgba(190, 140, 255, ${(.9*v).toFixed(3)})`,i.beginPath(),i.moveTo(g,M-9),i.lineTo(g+7,M),i.lineTo(g,M+9),i.lineTo(g-7,M),i.closePath(),i.fill();const h=Math.round(Math.hypot(t.goal.x-t.playerX,t.goal.z-t.playerZ));i.font=$g;const d=`${t.goal.label} ${h} m`,_=i.measureText(d).width,y=Math.max(c+_/2+4,Math.min(u-_/2-4,g));i.fillStyle="rgba(8, 10, 16, 0.6)",i.fillRect(y-_/2-6,M+13,_+12,19),i.fillStyle="#efe6ff",i.fillText(d,y,M+23)}i.font=MC;for(const m of t.guards){if(m.suspicion<.08&&!m.chasing)continue;const g=qg(t.camera,m.x,2.6,m.z,r,s),M=!g.behind&&g.sx>c&&g.sx<u&&g.sy>p&&g.sy<f,v=m.hound?m.chasing?"#ff9a40":"#7fe8c8":m.chasing?"#ff5a4a":"#ffd166",h=m.hound?m.chasing?"!!":"~":m.chasing?"!":"?";if(M)i.lineWidth=3,i.strokeStyle="rgba(10, 10, 14, 0.55)",i.beginPath(),i.arc(g.sx,g.sy,15,0,Math.PI*2),i.stroke(),i.strokeStyle=v,i.beginPath(),i.arc(g.sx,g.sy,15,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,m.chasing?1:m.suspicion)),i.stroke(),i.fillStyle=v,i.fillText(h,g.sx,g.sy+1);else{const d=Math.atan2(m.x-t.playerX,m.z-t.playerZ),_=new z;t.camera.getWorldDirection(_);const y=Math.atan2(_.x,_.z);let T=d-y;for(;T>Math.PI;)T-=Math.PI*2;for(;T<-Math.PI;)T+=Math.PI*2;const A=(c+u)/2,x=(p+f)/2,S=(u-c)/2-16,I=(f-p)/2-16,C=A-Math.sin(T)*S,L=x-Math.cos(T)*I;i.save(),i.translate(C,L),i.rotate(-T),i.fillStyle=v,i.globalAlpha=.4+.6*Math.min(1,m.chasing?1:m.suspicion),i.beginPath(),i.moveTo(0,-12),i.lineTo(9,6),i.lineTo(-9,6),i.closePath(),i.fill(),i.restore()}}if(t.hold){const m=(c+u)/2,g=Math.max(p+30,Math.min(f-40,s*.42));i.lineWidth=5,i.strokeStyle="rgba(10, 10, 14, 0.6)",i.beginPath(),i.arc(m,g,24,0,Math.PI*2),i.stroke(),i.strokeStyle="#c99bff",i.beginPath(),i.arc(m,g,24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.hold.progress)),i.stroke(),i.font=$g;const M=i.measureText(t.hold.label).width;i.fillStyle="rgba(8, 10, 16, 0.6)",i.fillRect(m-M/2-6,g+32,M+12,19),i.fillStyle="#f2ecff",i.fillText(t.hold.label,m,g+42)}i.restore()}}const EC=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00055 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,TC=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,go=class go{constructor(e){this.count=0,this.geometry=new sn,this.capacity=e,this.data=new Float32Array(e*go.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new xi(this.positions,3).setUsage(_h)),this.geometry.setAttribute("aColor",new xi(this.colors,4).setUsage(_h)),this.geometry.setAttribute("aSize",new xi(this.sizes,1).setUsage(_h)),this.material=new Kn({vertexShader:EC,fragmentShader:TC,uniforms:{uScale:{value:600}},blending:pi,depthWrite:!1,transparent:!0}),this.points=new lw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*go.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,l,c,u,p=0){for(let f=0;f<r;f+=1){const m=Math.random()*Math.PI*2,g=Math.random()*2-1,M=Math.sqrt(1-g*g),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(m)*M*v,vy:g*v*.6+s*.2,vz:Math.sin(m)*M*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:u,lift:p,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=go.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const p=this.count*s;if(p!==a)for(let f=0;f<s;f+=1)r[a+f]=r[p+f];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const c=r[a+6]/r[a+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=u,this.sizes[o]=r[a+8]*(.6+.4*c),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};go.STRIDE=14;let Qd=go;function Ps(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ls(n,e,t){const i=new cw(n);return e&&(i.wrapS=i.wrapT=uu),t&&(i.colorSpace=ii),i.anisotropy=4,i.needsUpdate=!0,i}function Is(n){const e=n.getContext("2d");if(!e)throw new Error("2D canvas unavailable");return e}function AC(n){const t=n.canvas2d(512,512),i=Is(t),r=Ps(11);i.fillStyle="#2b3130",i.fillRect(0,0,512,512);const s=4,o=512/s;for(let a=0;a<s;a+=1)for(let l=0;l<s;l+=1){const c=70+Math.floor(r()*30);i.fillStyle=`rgb(${c}, ${c+4}, ${c-2})`,i.fillRect(l*o+4,a*o+4,o-8,o-8);for(let u=0;u<260;u+=1){const p=Math.floor(r()*40)-20;i.fillStyle=`rgba(${c+p}, ${c+p+3}, ${c+p-4}, 0.35)`,i.fillRect(l*o+4+r()*(o-10),a*o+4+r()*(o-10),2+r()*6,2+r()*6)}if(r()<.4){i.strokeStyle="rgba(20, 24, 22, 0.6)",i.lineWidth=1.2,i.beginPath();let u=l*o+r()*o,p=a*o+6;i.moveTo(u,p);for(let f=0;f<6;f+=1)u+=(r()-.5)*24,p+=o/7,i.lineTo(u,p);i.stroke()}}for(let a=0;a<900;a+=1){const l=r()<.5,c=Math.floor(r()*s)*o,u=r()*512;i.fillStyle=`rgba(${40+r()*30}, ${80+r()*50}, ${40+r()*20}, ${.25+r()*.4})`;const p=1+r()*4;i.beginPath(),i.arc(l?c+(r()-.5)*10:u,l?u:c+(r()-.5)*10,p,0,Math.PI*2),i.fill()}return Ls(t,!0,!0)}function bC(n){const t=n.canvas2d(256,256),i=Is(t),r=Ps(23);i.fillStyle="#2a1d14",i.fillRect(0,0,256,256);for(let s=0;s<3e3;s+=1){const o=Math.floor(r()*40);i.fillStyle=`rgba(${40+o}, ${28+o*.7}, ${18+o*.5}, 0.6)`,i.fillRect(r()*256,r()*256,1+r()*3,1+r()*3)}return Ls(t,!0,!0)}function CC(n){const i=n.canvas2d(256,128),r=Is(i),s=Ps(5);r.fillStyle="#3a2c27",r.fillRect(0,0,256,128);const o=8,a=128/o;for(let l=0;l<o;l+=1){const c=l%2===0?0:16;for(let u=-32+c;u<256;u+=32){const p=80+s()*40;r.fillStyle=`rgb(${p+30}, ${p*.55}, ${p*.45})`,r.fillRect(u+1.5,l*a+1.5,29,a-3)}}return Ls(i,!0,!0)}function jh(n,e,t){const r=n.canvas2d(256,256),s=Is(r),o=Ps(e);s.clearRect(0,0,256,256);for(let l=0;l<26;l+=1){const c=128+(o()-.5)*30,u=256,p=-Math.PI/2+(o()-.5)*2.2,f=90+o()*140,m=14+o()*22,g=c+Math.cos(p)*f,M=u+Math.sin(p)*f,v=(c+g)/2,h=(u+M)/2,d=-Math.sin(p)*m,_=Math.cos(p)*m,y=22+o()*22;s.fillStyle=`hsl(${t+(o()-.5)*18}, ${45+o()*25}%, ${y}%)`,s.beginPath(),s.moveTo(c,u),s.quadraticCurveTo(v+d,h+_,g,M),s.quadraticCurveTo(v-d,h-_,c,u),s.fill(),s.strokeStyle=`hsla(${t}, 40%, ${y+18}%, 0.55)`,s.lineWidth=1.5,s.beginPath(),s.moveTo(c,u),s.lineTo(g,M),s.stroke()}const a=Ls(r,!1,!0);return a.premultiplyAlpha=!1,a}function RC(n){const t=n.canvas2d(256,256),i=Is(t),r=Ps(77);i.fillStyle="rgb(40, 40, 40)",i.fillRect(0,0,256,256);for(let s=0;s<60;s+=1){const o=r()*256,a=i.createLinearGradient(o,0,o,256);a.addColorStop(0,"rgba(120, 120, 120, 0)"),a.addColorStop(1,`rgba(150, 150, 150, ${.2+r()*.3})`),i.fillStyle=a,i.fillRect(o,r()*256*.5,1+r()*4,256)}return i.strokeStyle="rgba(170, 170, 170, 0.6)",i.lineWidth=6,i.strokeRect(0,0,256,256),Ls(t,!0,!1)}function PC(n){const i=n.canvas2d(1024,512),r=Is(i),s=Ps(3),o=r.createLinearGradient(0,0,0,512);o.addColorStop(0,"#02040b"),o.addColorStop(.45,"#0a1426"),o.addColorStop(.62,"#1a2a3a"),o.addColorStop(1,"#05070a"),r.fillStyle=o,r.fillRect(0,0,1024,512);for(let l=0;l<900;l+=1){const c=s()*512*.6,u=.25+s()*.75;r.fillStyle=`rgba(220, 230, 255, ${u*(1-c/(512*.6))})`;const p=s()<.05?2:1;r.fillRect(s()*1024,c,p,p)}const a=Ls(i,!1,!0);return a.mapping=Lc,a}function Ty(n){const t=n.canvas2d(128,128),i=Is(t),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.45)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Ls(t,!1,!1)}const ef=new nt(16761978),Kg=70,LC=40;function tf(n,e){const t=new $e({map:n,alphaTest:.45,side:zn,roughness:.85,metalness:0});return t.onBeforeCompile=i=>{i.uniforms.uTime=e,i.vertexShader=`uniform float uTime;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float seed = instanceMatrix[3][0] * 0.37 + instanceMatrix[3][2] * 0.61;
      #else
        float seed = 0.0;
      #endif
      float bend = max(0.0, position.y);
      transformed.x += sin(uTime * 1.3 + seed) * 0.06 * bend;
      transformed.z += cos(uTime * 1.1 + seed * 1.7) * 0.05 * bend;`)},t}function IC(n,e){const t=Ps(42),i=n.quality==="high",r=n.quality==="low",s={value:0};e.background=PC(n),e.fog=new Bu(726048,.018);const o=new cy(5929128,1053711,.55);e.add(o);const a=new qd(10336511,1.15);a.position.set(-30,60,25),a.target.position.set(0,0,0),a.castShadow=!r;const l=i?2048:1024;a.shadow.mapSize.set(l,l),a.shadow.camera.left=-52,a.shadow.camera.right=52,a.shadow.camera.top=52,a.shadow.camera.bottom=-52,a.shadow.camera.near=10,a.shadow.camera.far=140,a.shadow.bias=-6e-4,a.shadow.normalBias=.04,e.add(a,a.target);const c=Ty(n),u=new mo(new fs({map:c,color:14477055,depthWrite:!1,fog:!1}));u.position.set(-140,120,90),u.scale.setScalar(40),e.add(u);const p=new me(new ir(4.2,32),new di({color:15922431,fog:!1}));p.position.copy(u.position),p.lookAt(0,0,0),e.add(p);const f=AC(n);f.repeat.set(mt/3,nn/3);const m=new me(new ar(mt*2,nn*2),new $e({map:f,roughness:.8,metalness:.05,color:12174267}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,e.add(m);const g=new me(new ir(7,48),new $e({color:857112,roughness:.08,metalness:.4,transparent:!0,opacity:.55,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.01,e.add(g);const M=new me(new ar(400,400),new $e({color:726029,roughness:1}));M.rotation.x=-Math.PI/2,M.position.y=-.02,M.receiveShadow=!0,e.add(M);const v=new $e({color:1910306,roughness:.55,metalness:.75}),h=RC(n),d=new $e({color:10471616,roughness:.06,metalness:.2,transparent:!0,opacity:.16,alphaMap:h,side:zn,depthWrite:!1}),_=CC(n);_.repeat.set(nn/2,1);const y=new $e({map:_,roughness:.9}),T=new At;for(const N of[-1,1]){const U=new me(new kt(.6,.9,nn*2),y);U.position.set(N*(mt+.1),.45,0),U.castShadow=U.receiveShadow=!0,e.add(U);const Q=new me(new ar(nn*2,on-.9),d);Q.rotation.y=Math.PI/2,Q.position.set(N*(mt+.1),.9+(on-.9)/2,0),e.add(Q)}for(const N of[-1,1]){const U=new me(new kt(mt*2,.9,.6),y);U.position.set(0,.45,N*(nn+.1)),U.castShadow=U.receiveShadow=!0,e.add(U);const Q=new ny;Q.moveTo(-mt,.9),Q.lineTo(-mt,on),Q.absellipse(0,on,mt,ss,Math.PI,0,!0,0),Q.lineTo(mt,.9),Q.lineTo(-mt,.9);const pe=new me(new dm(Q,24),d);pe.position.z=N*(nn+.1),e.add(pe)}const A=new me(new Ut(mt,mt,nn*2,40,1,!0,-Math.PI/2,Math.PI),d);A.rotation.x=Math.PI/2,A.scale.set(1,1,ss/mt),A.position.y=on,e.add(A);const x=N=>{const U=[];U.push(new z(-mt,.9,N));for(let Q=0;Q<=24;Q+=1){const pe=Math.PI-Q/24*Math.PI;U.push(new z(Math.cos(pe)*mt,on+Math.sin(pe)*ss,N))}return U.push(new z(mt,.9,N)),new Z_(U,!1,"catmullrom",.05)};for(let N=-nn;N<=nn+.01;N+=4){const U=Math.abs(N)%8<.01,Q=new me(new pm(x(N),80,U?.12:.06,5,!1),v);Q.castShadow=!0,T.add(Q)}for(let N=1;N<12;N+=1){const U=N/12*Math.PI,Q=new me(new kt(.07,.07,nn*2),v);Q.position.set(Math.cos(U)*mt,on+Math.sin(U)*ss,0),Q.castShadow=!0,T.add(Q)}for(const N of[-1,1])for(const U of[.95,3,on]){const Q=new me(new kt(.08,.08,nn*2),v);Q.position.set(N*mt,U,0),T.add(Q)}e.add(T);const S=new Ut(.22,.3,1,10),I=new Vh(S,v,Oo.length),C=new St,L=new Cs,G=new z,Y=new z;Oo.forEach((N,U)=>{const pe=Math.abs(N.x)<20?11.6:on;C.compose(Y.set(N.x,pe/2,N.z),L.identity(),G.set(1,pe,1)),I.setMatrixAt(U,C)}),I.castShadow=!0,e.add(I);const F=on+ss-1.2,$=new me(new hr(10.5,.16,8,64),v);$.rotation.x=Math.PI/2,$.position.y=11.6,e.add($);const J=new me(new Ut(7,7,3,32,1,!0),d);J.position.y=F+1.5,e.add(J);const B=new me(new Bt(7,32,12,0,Math.PI*2,0,Math.PI/2),d);B.position.y=F+3,e.add(B);for(let N=0;N<12;N+=1){const U=N/12*Math.PI*2,Q=new me(new hr(7,.07,5,24,Math.PI/2),v);Q.position.y=F+3,Q.rotation.y=U,e.add(Q)}const R=new $e({color:8226176,roughness:.7,map:f}),P=new me(new Ut(ya.r,ya.r+.2,.7,40,1,!0),R);P.position.y=.35,P.castShadow=P.receiveShadow=!0,e.add(P);const V=new me(new hr(ya.r,.15,8,48),R);V.rotation.x=Math.PI/2,V.position.y=.7,e.add(V);const Z=new me(new ir(ya.r-.05,40),new $e({color:1454136,roughness:.05,metalness:.6,transparent:!0,opacity:.85}));Z.rotation.x=-Math.PI/2,Z.position.y=.55,e.add(Z);const ge=new me(new Ut(.25,.5,2.2,12),R);ge.position.y=1.1,ge.castShadow=!0,e.add(ge);const Ue=new me(new Bt(1.1,20,8,0,Math.PI*2,Math.PI/2,Math.PI/2),R);Ue.position.y=2.4,Ue.castShadow=!0,e.add(Ue);const ee=bC(n),de=new $e({map:ee,roughness:1}),Te=new $e({color:6051920,roughness:.85,map:f}),ve=[tf(jh(n,1,110),s),tf(jh(n,2,140),s),tf(jh(n,3,90),s)],ye=new ar(1,1);ye.translate(0,.5,0);const De=r?.55:i?1.2:.85,lt=[[],[],[]],ke=new gr,it=(N,U,Q,pe,le)=>{const Ee=t()*Math.PI;for(let Ve=0;Ve<2;Ve+=1)ke.set((t()-.5)*.25,Ee+Ve*(Math.PI/2),(t()-.5)*.25),L.setFromEuler(ke),lt[le].push(new St().compose(new z(N,.2,U),L.clone(),new z(pe,Q,pe)))};for(const N of wy){const U=N.x1-N.x0,Q=N.z1-N.z0,pe=(N.x0+N.x1)/2,le=(N.z0+N.z1)/2,Ee=new me(new kt(U,.3,Q),de);Ee.position.set(pe,.15,le),Ee.receiveShadow=!0,e.add(Ee);for(const[Et,oe,ae,Re]of[[pe,N.z0,U+.3,.3],[pe,N.z1,U+.3,.3],[N.x0,le,.3,Q],[N.x1,le,.3,Q]]){const qe=new me(new kt(ae,.4,Re),Te);qe.position.set(Et,.2,oe),qe.castShadow=qe.receiveShadow=!0,e.add(qe)}const Ve=Math.floor(U*Q*.32*De);for(let Et=0;Et<Ve;Et+=1){const oe=N.x0+.5+t()*(U-1),ae=N.z0+.5+t()*(Q-1);it(oe,ae,1.1+t()*1.6,1.2+t()*1.4,Math.floor(t()*3))}const rt=Math.max(1,Math.floor(U*Q/45));for(let Et=0;Et<rt;Et+=1){const oe=N.x0+1.5+t()*(U-3),ae=N.z0+1.5+t()*(Q-3),Re=3.5+t()*3,qe=new me(new Ut(.12,.22,Re,7),new $e({color:4864554,roughness:.95}));qe.position.set(oe,Re/2,ae),qe.rotation.z=(t()-.5)*.15,qe.castShadow=!0,e.add(qe);for(let Ke=0;Ke<6;Ke+=1)ke.set(-.9-t()*.5,Ke/6*Math.PI*2,0,"YXZ"),L.setFromEuler(ke),lt[1].push(new St().compose(new z(oe,Re-.2,ae),L.clone(),new z(1.4,2.6,1.4)))}}lt.forEach((N,U)=>{const Q=new Vh(ye,ve[U],N.length);N.forEach((pe,le)=>Q.setMatrixAt(le,pe)),Q.castShadow=!r,Q.receiveShadow=!0,e.add(Q)});const je=new $e({color:5915440,roughness:.9}),Ze=new $e({color:10114358,roughness:.8});for(const N of Ey){const U=new me(new kt(N.x1-N.x0,.1,N.z1-N.z0),je);U.position.set((N.x0+N.x1)/2,.9,(N.z0+N.z1)/2),U.castShadow=U.receiveShadow=!0,e.add(U);for(const[pe,le]of[[N.x0+.1,N.z0+.1],[N.x1-.1,N.z0+.1],[N.x0+.1,N.z1-.1],[N.x1-.1,N.z1-.1]]){const Ee=new me(new kt(.1,.9,.1),je);Ee.position.set(pe,.45,le),e.add(Ee)}const Q=Math.floor((N.z1-N.z0+N.x1-N.x0)*.8);for(let pe=0;pe<Q;pe+=1){const le=new me(new Ut(.18,.12,.3,10),Ze);le.position.set(N.x0+.2+t()*(N.x1-N.x0-.4),1.1,N.z0+.2+t()*(N.z1-N.z0-.4)),le.castShadow=!0,e.add(le)}}const Ct=new sn;Ct.setAttribute("position",new ft([0,0,0,.18,0,.05,.05,0,.22],3)),Ct.computeVertexNormals();const Pt=new $e({color:13625855,roughness:.02,metalness:.9,emissive:1715256,side:zn}),et=26,ot=new Vh(Ct,Pt,kc.length*et);kc.forEach((N,U)=>{for(let Q=0;Q<et;Q+=1){const pe=t()*Math.PI*2,le=Math.sqrt(t())*N.r;ke.set((t()-.5)*.3,t()*Math.PI*2,(t()-.5)*.3),L.setFromEuler(ke);const Ee=.6+t()*1.6;C.compose(Y.set(N.x+Math.cos(pe)*le,.02,N.z+Math.sin(pe)*le),L,G.set(Ee,Ee,Ee)),ot.setMatrixAt(U*et+Q,C)}}),e.add(ot);for(const N of kc){const U=new me(new kt(.9,.04,.6),v);U.position.set(N.x+N.r*.6,.03,N.z-N.r*.4),U.rotation.y=t()*Math.PI,e.add(U)}const Gt=lC.map(N=>{const U=new At;U.position.set(N.x,6.2,N.z);const Q=new me(new Ut(.02,.02,on+ss-6.2-Math.abs(N.x)/mt*3,4),v);Q.position.y=(on+ss-6.2)/2,U.add(Q);const pe=new me(new Na(.55,.45,16,1,!0),new $e({color:2898483,metalness:.7,roughness:.4,side:zn}));pe.position.y=.15,U.add(pe);const le=new $e({color:3351057,emissive:ef,emissiveIntensity:3}),Ee=new me(new Bt(.16,12,8),le);Ee.position.y=-.02,U.add(Ee);const Ve=new mo(new fs({map:c,color:ef,transparent:!0,opacity:.55,depthWrite:!1,blending:pi}));Ve.scale.setScalar(2.4),U.add(Ve);const rt=new _u(ef,Kg,17,1.6);return rt.position.y=-.3,U.add(rt),e.add(U),{x:N.x,z:N.z,zone:N.zone,light:rt,bulb:le,halo:Ve,level:1}}),dt=Bi.map(N=>{const U=new At,Q=Math.sign(N.wallX);U.position.set(N.wallX-Q*.45,1.5,N.z),U.rotation.y=Q>0?-Math.PI/2:Math.PI/2;const pe=new me(new kt(.8,1,.3),new $e({color:4872764,roughness:.5,metalness:.6}));pe.castShadow=!0,U.add(pe);const le=new At,Ee=new me(new kt(.08,.45,.08),new $e({color:11549216,roughness:.5}));Ee.position.y=.2,le.add(Ee),le.position.set(.2,0,.18),U.add(le);const Ve=new di({color:6750088}),rt=new me(new Bt(.05,8,6),Ve);rt.position.set(-.22,.32,.16),U.add(rt);const Et=new me(new Ut(.04,.04,on-2),v);return Et.position.y=(on-2)/2+.5,U.add(Et),e.add(U),{x:N.x,z:N.z,zone:N.zone,off:0,lever:le,led:Ve}}),wt=new di({map:c,color:10470616,transparent:!0,opacity:0,depthWrite:!1,blending:pi}),_t=uC.map(N=>{const U=new At,Q=new me(new Ut(.04,.04,.5,6),v);Q.position.y=.25,U.add(Q);const pe=new me(new Ut(.09,.06,.1,8),new $e({color:10127962,metalness:.9,roughness:.3}));pe.position.y=.52,U.add(pe),U.position.set(N.x,0,N.z),e.add(U);const le=new me(new ir(N.r,32),wt.clone());return le.rotation.x=-Math.PI/2,le.position.set(N.x,.04,N.z),e.add(le),{x:N.x,z:N.z,r:N.r,phase:N.phase,on:!1,head:U,mist:le}}),Qt=new $e({color:8018464,emissive:13142554,emissiveIntensity:.9,roughness:.5}),H=new $e({color:4020778,roughness:.8}),Lt=cC.map(N=>{const U=new At;U.position.set(N.x,0,N.z);const Q=[];for(let le=0;le<3;le+=1){const Ee=le/3*Math.PI*2,Ve=new me(new Ut(.03,.05,1.3,5),H);Ve.position.set(Math.cos(Ee)*.2,.6,Math.sin(Ee)*.2),Ve.rotation.set(Math.sin(Ee)*.3,0,-Math.cos(Ee)*.3),U.add(Ve);const rt=new me(new Bt(.16,10,8),Qt);rt.scale.set(1,1.4,1),rt.position.set(Math.cos(Ee)*.42,1.25,Math.sin(Ee)*.42),U.add(rt),Q.push(rt)}const pe=new me(new Na(.6,.6,7),H);return pe.position.y=.3,U.add(pe),e.add(U),{x:N.x,z:N.z,pods:3,regrow:0,pods3d:Q}}),Ge=new me(new Ut(.8,1,1.1,24),new $e({color:14209732,roughness:.35,metalness:.1}));Ge.position.set(Ft.x,.55,Ft.z),Ge.castShadow=Ge.receiveShadow=!0,e.add(Ge);const Ye=new At,we=new $e({color:15251711,emissive:11550975,emissiveIntensity:1.4,roughness:.4,side:zn}),gt=new $e({color:16773824,emissive:16760896,emissiveIntensity:1.2,roughness:.4}),Ie=new $e({color:3828282,roughness:.6}),Xe=new me(new Ut(.22,.16,.3,14),new $e({color:15130838,roughness:.3}));Xe.position.y=.15,Ye.add(Xe);const b=new me(new Ut(.015,.02,.7,5),Ie);b.position.y=.6,Ye.add(b);for(const N of[-1,1]){const U=new me(new Bt(.2,10,6),Ie);U.scale.set(1,.15,.45),U.position.set(N*.16,.34,0),U.rotation.z=N*.3,Ye.add(U)}for(let N=0;N<5;N+=1){const U=N/5*Math.PI*2,Q=new me(new Bt(.11,10,6),we);Q.scale.set(1,.25,.55),Q.position.set(Math.cos(U)*.11,.98+Math.sin(U)*.11,.02),Q.rotation.z=U,Q.rotation.x=Math.PI/2,Ye.add(Q)}const w=new me(new Bt(.06,10,8),gt);w.position.set(0,.95,.06),Ye.add(w);const X=new _u(12611839,6,6,2);X.position.y=1,Ye.add(X);const he=new mo(new fs({map:c,color:12611839,transparent:!0,opacity:.7,depthWrite:!1,blending:pi}));he.position.y=.98,he.scale.setScalar(1.3),Ye.add(he),Ye.position.set(Ft.x,1.1,Ft.z),e.add(Ye);const ce=new me(new Bt(.6,24,12,0,Math.PI*2,0,Math.PI/2),new $e({color:13625599,transparent:!0,opacity:.2,roughness:.02,metalness:.3,depthWrite:!1}));ce.scale.set(1,2.1,1),ce.position.set(Ft.x,1.1,Ft.z),e.add(ce);const xe=new At;for(const N of[-.3,.3]){const U=new me(new kt(.06,on+1.2,.06),v);U.position.set(0,(on+1.2)/2,N),xe.add(U)}for(let N=.35;N<on+1;N+=.4){const U=new me(new kt(.05,.05,.6),v);U.position.set(0,N,0),xe.add(U)}xe.position.set(mt-.5,0,Fn.z),e.add(xe);const _e=new me(new kt(1.6,.12,1.4),new $e({color:3029552,metalness:.7,roughness:.4,emissive:993816}));_e.position.set(mt-1.4,on+1.35,Fn.z),_e.rotation.z=.25,e.add(_e);const ie=new mo(new fs({map:c,color:10477744,transparent:!0,opacity:.35,depthWrite:!1,blending:pi}));ie.position.set(mt-1.4,on+1.2,Fn.z),ie.scale.setScalar(2.2),e.add(ie);const re=new At;re.position.set(0,F+.6,0);const Me=new me(new Ut(.35,.45,.8,16),new $e({color:3818560,metalness:.8,roughness:.3}));Me.rotation.x=Math.PI/2,re.add(Me);const D=new me(new ir(.33,20),new di({color:15398143}));D.position.z=.41,re.add(D),e.add(re);const se=new hy(14675711,900,40,.13,.4,1.6);se.position.copy(re.position),e.add(se,se.target);const te=new Na(1,1,24,1,!0);te.translate(0,-.5,0),te.rotateX(-Math.PI/2);const O=new me(te,new di({color:12572927,transparent:!0,opacity:.07,depthWrite:!1,blending:pi,side:zn}));O.position.copy(re.position),e.add(O);const W={light:se,beam:O,head:re,spot:new z(0,0,14),angle:0,off:0},j=N=>{for(const U of dt)if(U.zone===N)return U.off>0;return!1};return{lamps:Gt,fuses:dt,sprinklers:_t,plants:Lt,orchid:Ye,bellJar:ce,searchlight:W,lightAt(N,U){let Q=0;for(const pe of Gt){if(pe.level<.05)continue;const le=Math.hypot(pe.x-N,pe.z-U);le<12&&(Q+=pe.level*Math.pow(1-le/12,1.3))}if(W.off<=0){const pe=Math.hypot(W.spot.x-N,W.spot.z-U);pe<3.4&&(Q+=1.6*(1-pe/3.4)+.6)}return Q},zoneDark:j,cutFuse(N,U){const Q=dt[N];Q.off=U,Q.zone==="dome"&&(W.off=U)},resetFuse(N){const U=dt[N];U.off=0,U.zone==="dome"&&(W.off=0)},reset(){for(const N of dt)N.off=0;W.off=0;for(const N of Lt)N.pods=3,N.regrow=0;Ye.position.set(Ft.x,1.1,Ft.z),Ye.rotation.set(0,0,0),Ye.scale.setScalar(1),e.add(Ye),ce.position.set(Ft.x,1.1,Ft.z),ce.rotation.set(0,0,0)},update(N,U,Q,pe,le){s.value=U;for(const ae of dt)ae.off>0&&(ae.off=Math.max(0,ae.off-N)),ae.lever.rotation.z+=((ae.off>0?-2.2:0)-ae.lever.rotation.z)*Math.min(1,N*12),ae.led.color.setHex(ae.off>0?Math.floor(U*4)%2===0?16729122:3346696:6750088);W.off>0&&(W.off=Math.max(0,W.off-N));for(const ae of Gt){const Re=j(ae.zone)?0:1,qe=ae.level;ae.level+=(Re-ae.level)*Math.min(1,N*(Re>ae.level?2.5:8));const Ke=Re>0&&qe<.9?Math.sin(U*70)>0?1:.3:1,pt=ae.level*Ke*(.97+Math.sin(U*9+ae.x)*.03);ae.light.intensity=Kg*pt,ae.bulb.emissiveIntensity=.05+3*pt,ae.halo.material.opacity=.55*pt}const Ee=W,Ve=Ee.off<=0;Ee.angle+=N*(.32+Q*.22);const rt=13+Math.sin(U*.23)*9;Ee.spot.set(Math.cos(Ee.angle)*rt,0,Math.sin(Ee.angle)*rt*1.4),Ee.light.target.position.copy(Ee.spot),Ee.light.intensity=Ve?900:0,Ee.head.lookAt(Ee.spot),Ee.beam.visible=Ve;const Et=Ee.head.position.distanceTo(Ee.spot);Ee.beam.lookAt(Ee.spot),Ee.beam.scale.set(Et*Math.tan(.13)*1.15,Et*Math.tan(.13)*1.15,Et);const oe=22-Q*8;for(const ae of _t){const Re=(U+ae.phase*2)%oe;ae.on=Re<6+Q*2;const qe=ae.mist.material;if(qe instanceof di&&(qe.opacity+=((ae.on?.22:0)-qe.opacity)*Math.min(1,N*4)),ae.head.rotation.y+=N*(ae.on?9:0),ae.on&&le.position.distanceTo(ae.head.position)<45){const Ke=r?3:7;for(let pt=0;pt<Ke;pt+=1){const Dt=ae.head.rotation.y+pt/Ke*Math.PI*2+Math.random()*.4,Wn=ae.r*(.9+Math.random()*.5);pe.emit({x:ae.x,y:.6,z:ae.z,vx:Math.cos(Dt)*Wn,vy:2.6+Math.random(),vz:Math.sin(Dt)*Wn,life:.9,size:.07,r:.45,g:.6,b:.75,lift:-6,drag:.4})}}}for(const ae of Lt)ae.pods<3&&(ae.regrow+=N,ae.regrow>18&&(ae.regrow=0,ae.pods+=1)),ae.pods3d.forEach((Re,qe)=>{Re.visible=qe<ae.pods,Re.position.y=1.25+Math.sin(U*1.6+qe*2+ae.x)*.04});ie.material.opacity=.25+Math.sin(U*2)*.1,he.material.opacity=.55+Math.sin(U*2.5)*.15,Math.random()<N*20&&pe.emit({x:(Math.random()-.5)*.4,y:2.7,z:(Math.random()-.5)*.4,vx:(Math.random()-.5)*2.2,vy:1.2,vz:(Math.random()-.5)*2.2,life:.9,size:.05,r:.35,g:.5,b:.6,lift:-7})}}}const NC=.35,Zg=3.6,Jg=1.8,Qg=6.2,nf=14,fc=3,Tr=3,DC=1.2,UC=2,FC=1.4,OC=.9,zC={x:-14.5,z:-24.5},dc=2,kC=["Calm","Uneasy","Roused","Lockdown"],rf=[.25,.55,.85],jg=.56,BC={kennel:"Chained",roam:"Roaming",track:"On your trail",bay:"Barking",worry:"After a pod",settle:"Resting"};function sf(n){const e=Math.max(0,Math.ceil(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function HC(n){const e=new H_,t=new Yn(58,16/9,.1,600);n.renderer.toneMappingExposure=1.1;const i=IC(n,e),r=new Qd(n.quality==="low"?900:2200);e.add(r.points);const s=new xC(e,n.quality),o=tC(n),a=oC();a.group.traverse(oe=>{oe.castShadow=!0}),e.add(a.group);const l=Ty(n),c=new mC(e),u=iC(e,l),p=new di({color:16761690,transparent:!0,opacity:.6,depthWrite:!1,blending:pi}),f=new me(new fm(.42,.55,32).rotateX(-Math.PI/2),p);f.position.y=.05,e.add(f);const m=new $e({color:8018464,emissive:16752672,emissiveIntensity:1.6}),g=new Bt(.12,10,8),M=[];for(let oe=0;oe<4;oe+=1){const ae=new me(g,m);ae.visible=!1,e.add(ae),M.push({mesh:ae,vx:0,vy:0,vz:0,live:!1})}const v=[];for(let oe=0;oe<4;oe+=1){const ae=new mo(new fs({map:l,color:16756800,transparent:!0,opacity:0,depthWrite:!1,blending:pi}));ae.scale.setScalar(1.6),ae.visible=!1,e.add(ae),v.push({sprite:ae,life:0})}const h=new _u(8036607,4,5,2);e.add(h);const d=new z(bi.x,0,bi.z),_=new z,y=new z(bi.x,1.4,bi.z),T=new Ae,A=new z;let x=Math.PI,S=0,I=.32,C=0,L="steal",G=!1,Y={walk:1.7,run:4.4,sight:13,keen:1.15},F=480,$=0,J=0,B=0,R=0,P=0,V=0,Z=0,ge=0,Ue=0,ee=2,de=1,Te=!1,ve=0,ye=0,De=0,lt="",ke=-1,it="",je=0,Ze=0,Ct=0,Pt=0,et=0,ot=0,Gt=0,dt=0,wt=0,_t=!1,Qt=!1,H=bi;const Lt=[];let Ge=0,Ye=0,we=0,gt=80,Ie={track:3.9,nose:3.6},Xe=0,b=0,w=0,X=0,he=0;const ce=()=>({walk:Y.walk*(1+Ge*.22),run:Y.run*(1+Ge*.1),sight:Y.sight*(1+Ge*.15),keen:Y.keen*(1+Ge*.6)}),xe=oe=>oe>=rf[2]?3:oe>=rf[1]?2:oe>=rf[0]?1:0,_e=oe=>{if(_t)return;Ge=Math.min(1,Ge+oe*(G?1.3:1));const ae=xe(Ge);if(!(ae<=Ye))if(Ye=ae,we=1,o.play("bell"),ae===1)n.hud.say("The watch is uneasy. They walk quicker now, and look harder.",3.5);else if(ae===2){const Re=s.guards[3];Re.active||s.setActive(Re,!0),n.hud.say(c.loose?"The watch is roused. A fourth watchman takes the cross walk.":"The watch is roused. The hound is let loose, and a fourth watchman takes the cross walk.",4.5),c.loose||(c.release(),o.play("howl"))}else n.hud.say("Lockdown! The whole watch is hunting. Lights cut now come back fast.",4.5)},ie={bark(oe,ae){o.play("bark"),n.reducedMotion||(C=Math.max(C,.08)),r.burst(oe+Math.sin(c.facing)*.7,.85,ae+Math.cos(c.facing)*.7,10,1.4,.2,.08,.9,.9,.95),_e(.025),s.hear(oe,ae,18,se),b<=0&&(b=6,n.hud.say("The hound has found you, and every bark brings the watch. Throw a pod to pull it off, or soak your trail in a sprinkler.",4.5))},found(){o.play("whine"),b<=0&&(b=6,n.hud.say("The hound has your scent. Water washes it off; a pod pulls it away.",3.5))},lost(){b<=0&&(b=4,n.hud.say("The hound has lost your trail.",2.5))}},re=oe=>oe.device==="touch"?"Hold Use":oe.device==="gamepad"?"Hold X":"Hold E",Me=()=>{d.set(H.x,0,H.z),_.set(0,0,0),x=H===bi?Math.PI:Math.PI/2,S=H===bi?0:-Math.PI/2,ve=3,ot=0,De=0},D=(oe,ae,Re)=>{_t=!0,L="done";const qe=[{label:"Time inside",value:sf($)},{label:"Times caught",value:`${P} of ${Tr}`},{label:"Rare cuttings",value:`${X} of ${u.length}`},{label:"Times spotted",value:String(V)},{label:"Lights cut",value:String(Z)},{label:"Decoyed",value:`${Ue} watch, hound ${Xe}`}],Ke=G?"bestFullWatch":"best";n.store.set(Ke,Math.max(Math.floor(B),Number(n.store.get(Ke))||0)),o.play(oe?"win":"lose"),n.end({won:oe,title:ae,reason:Re,results:qe})},se={spotted(oe){V+=1,o.play("spotted"),_e(.15),n.hud.say(ve>0?"He is after you.":"Spotted! Run, break his line of sight, or hide.",3),s.hear(oe.x,oe.z,16,se)},suspicious(){o.play("huh")},caught(){if(!(ve>0||_t||L==="climbing")){if(P+=1,ye=1,n.reducedMotion||(C=.4),o.play("caught"),r.burst(d.x,1.2,d.z,30,4,.8,.25,1.6,.5,.3),P>=Tr){D(!1,"Caught red-handed",L==="steal"?"The night watch caught you a third time, before you ever reached the orchid.":"The night watch caught you a third time, orchid and all, short of the roof hatch.");return}_e(.06),s.calm(),c.calm(),Me(),n.hud.say(`Caught! You twisted free and fled back to ${H===bi?"the south door":"the ferns in the orchid house"}. ${Tr-P} more and it is over.`,5)}},fixed(oe){i.fuses[oe].off>0&&(i.resetFuse(oe),o.play("lightsOn"),n.hud.say(`The lights in the ${Jh[i.fuses[oe].zone].toLowerCase()} are back on.`,3))}},te=(oe,ae,Re)=>s.hear(oe,ae,Re,se),O=()=>{const oe=M.find(Ke=>!Ke.live);if(!oe)return;a.throwPose(),a.hand.getWorldPosition(A);const ae=-Math.sin(S),Re=-Math.cos(S),qe=15-I*8;oe.vx=ae*qe,oe.vz=Re*qe,oe.vy=5,oe.mesh.position.set(d.x+ae*.4,1.6,d.z+Re*.4),oe.mesh.visible=!0,oe.live=!0,ee-=1,ge+=1,o.play("throw")},W=oe=>{const ae=15-I*8,Re=(5+Math.sqrt(25+2*nf*1.6))/nf;oe.set(d.x-Math.sin(S)*ae*Re,.05,d.z-Math.cos(S)*ae*Re),oe.x=Math.max(-mt+.5,Math.min(mt-.5,oe.x)),oe.z=Math.max(-nn+.5,Math.min(nn-.5,oe.z))},j=oe=>{for(const ae of M){if(!ae.live)continue;ae.vy-=nf*oe;const Re=ae.mesh.position;if(Re.x+=ae.vx*oe,Re.y+=ae.vy*oe,Re.z+=ae.vz*oe,Math.abs(Re.x)>mt-.4&&(Re.x=Math.sign(Re.x)*(mt-.4),ae.vx*=-.3),Math.abs(Re.z)>nn-.4&&(Re.z=Math.sign(Re.z)*(nn-.4),ae.vz*=-.3),Re.y<=.1){ae.live=!1,ae.mesh.visible=!1,o.play("pop"),r.burst(Re.x,.3,Re.z,40,3.5,.9,.22,2.2,1.3,.3,.6);const qe=v.find(Dt=>Dt.life<=0);if(qe&&(qe.life=6,qe.sprite.position.set(Re.x,.4,Re.z),qe.sprite.visible=!0),_t)continue;const Ke=te(Re.x,Re.z,15);Ke>0&&(Ue+=Ke,B+=Ke*40,n.hud.say(Ke>1?`${Ke} watchmen go to see what that was.`:"A watchman goes to see what that was.",2.5));const pt=c.state==="track"||c.state==="bay";c.pod(Re.x,Re.z)&&(Xe+=1,B+=pt?120:30,o.play("whine"),pt&&(b=5,n.hud.say("The hound bounds off after the pod. It will worry at it a good while.",3)))}}for(const ae of v)ae.life<=0||(ae.life-=oe,ae.sprite.material.opacity=Math.min(1,ae.life/2)*(.7+Math.sin(J*8)*.2),ae.life<=0&&(ae.sprite.visible=!1))},ue=(oe,ae,Re=0)=>{const qe=new z(d.x,1.4+Re,d.z);ae?y.copy(qe):y.lerp(qe,1-Math.exp(-oe*10));const Ke=6.4,pt=Math.cos(I)*Ke;t.position.set(y.x+Math.sin(S)*pt,y.y+Math.sin(I)*Ke,y.z+Math.cos(S)*pt),t.position.x=Math.max(-mt+.6,Math.min(mt-.6,t.position.x)),t.position.z=Math.max(-nn+.6,Math.min(nn-.6,t.position.z)),t.position.y=Math.max(.6,t.position.y),C>.001&&(t.position.x+=(Math.random()-.5)*C,t.position.y+=(Math.random()-.5)*C,C*=Math.max(0,1-oe*6)),t.lookAt(y.x,y.y+.5,y.z)},N=()=>{const oe=s.guards.filter(ae=>ae.active).map(ae=>({x:ae.x,z:ae.z,suspicion:ae.suspicion,chasing:ae.state==="chase"}));return(c.state==="track"||c.state==="bay")&&oe.push({x:c.x,z:c.z,suspicion:1,chasing:c.state==="bay",hound:!0}),oe},U=()=>Math.min(1,Math.max((L==="steal"?0:.5)+$/F*.5,Ge*.85)),Q=(oe,ae,Re)=>{J+=oe,a.group.position.set(d.x,d.y,d.z),a.group.rotation.y=x,a.animate(oe,ae,Re),a.group.visible=!(ve>0&&!_t&&!n.reducedMotion&&Math.floor(J*12)%2===0),h.position.set(d.x,d.y+2.2,d.z),i.update(oe,J,U(),r,t),sC(u,oe,J),j(oe);const qe=c.scent.points;if(c.loose&&qe.length>0&&Math.random()<oe*14){const Dt=qe[Math.floor(Math.random()*qe.length)],Wn=1-Dt.age/c.scent.life;r.emit({x:Dt.x+(Math.random()-.5)*.4,y:.15,z:Dt.z+(Math.random()-.5)*.4,vx:0,vy:.25,vz:0,life:1.6,size:.07,r:.25*Wn,g:.75*Wn,b:.45*Wn})}if(n.renderer.getDrawingBufferSize(T),r.update(oe,T.y,t.fov),Math.random()<oe*8){const Dt=Math.random()*Math.PI*2,Wn=2+Math.random()*10;r.emit({x:d.x+Math.cos(Dt)*Wn,y:.4+Math.random()*3,z:d.z+Math.sin(Dt)*Wn,vx:.15,vy:.05,vz:.1,life:4,size:.06,r:.35,g:.42,b:.35})}const Ke=Math.max(0,Math.min(1,($/F-.55)/.45)),pt=e.fog;pt instanceof Bu&&pt.color.setRGB(.043+Ke*.12,.078+Ke*.08,.125+Ke*.06)};let pe=null;const le=new Ae;let Ee="";const Ve=oe=>{if(n.quality==="low"){oe.render(e,t);return}if(oe.getDrawingBufferSize(le),!pe){const Re=new Hn(le.x,le.y,{type:Bn,samples:n.quality==="high"?4:0});pe=new Zb(oe,Re),pe.addPass(new Jb(e,t)),pe.addPass(new Fo(new Ae(le.x/2,le.y/2),.55,.6,.92)),pe.addPass(new jb)}const ae=`${le.x}x${le.y}`;ae!==Ee&&(Ee=ae,pe.setSize(le.x,le.y)),pe.render()},rt=new z,Et={scene:e,camera:t,render:Ve,start(oe){G=oe.difficulty==="watch",Y=G?{walk:2,run:4.9,sight:15,keen:1.6}:{walk:1.7,run:4.4,sight:13,keen:1.15},F=G?390:480,gt=G?45:80,Ie=G?{track:4.4,nose:4.4}:{track:3.9,nose:3.6},c.reset(),c.scent.life=G?60:40,rC(u),Ge=0,Ye=0,we=0,Xe=0,b=0,w=0,X=0,he=0,L="steal",H=bi,$=0,B=0,R=0,P=0,V=0,Z=0,ge=0,Ue=0,ee=2,de=1,Te=!1,ye=0,De=0,lt="",ke=-1,it="",je=0,ot=0,Gt=0,wt=0,dt=0,_t=!1,Qt=!0,Lt.length=0,i.reset(),s.reset(G?4:3),r.clear();for(const Re of M)Re.live=!1,Re.mesh.visible=!1;for(const Re of v)Re.life=0,Re.sprite.visible=!1;Me(),ve=0,ue(0,!0);const ae=Number(n.store.get(G?"bestFullWatch":"best"))||0;n.hud.say(`A watchman is coming down the south hall. Get into the foliage.${ae>0?` Best haul: ${ae}.`:""}`,6)},update(oe,ae){$+=oe,ve=Math.max(0,ve-oe),ye=Math.max(0,ye-oe*1.5),we=Math.max(0,we-oe*.8),b=Math.max(0,b-oe),w=Math.max(0,w-oe),he===0&&$>16?(he=1,n.hud.say("Sneak to move quietly. Broken glass and running sprinklers carry a long way.",4)):he===1&&$>34?(he=2,i.fuses[dc].off<=0&&L==="steal"&&n.hud.say("The bell jar is wired to the orchid house lights. Cut them at the fuse box on the west wall first.",5)):he===2&&$>gt-8&&!c.loose&&(he=3,n.hud.say("A dog whines in the dome. The head gardener is waking.",3.5)),!c.loose&&$>=gt&&L!=="climbing"&&(c.release(),o.play("howl"),n.hud.say("The hound is off its chain. It follows your scent, not your light: foliage will not hide your trail.",5)),S-=ae.look.x,I=Math.max(.05,Math.min(1.2,I-ae.look.y));const Re=ae.held("secondary"),qe=ae.held("dash")&&!Re,Ke=Jd(d.x,d.z);let pt=-Math.sin(S)*ae.move.y+Math.cos(S)*ae.move.x,Dt=-Math.cos(S)*ae.move.y-Math.sin(S)*ae.move.x;const Wn=Math.min(1,Math.hypot(pt,Dt)),Mi=qe&&!Te&&Wn>.3;Mi?(de=Math.max(0,de-oe*.22),de<=0&&(Te=!0)):(de=Math.min(1,de+oe*.14),de>.35&&(Te=!1));let Ns=Mi?Qg:Re?Jg:Zg;Ke&&(Ns*=.72),L==="climbing"&&(pt=0,Dt=0),lt!==""&&ae.held("use")&&(pt*=.2,Dt*=.2);const Wo=Math.min(1,oe*11);_.x+=(pt*Ns-_.x)*Wo,_.z+=(Dt*Ns-_.z)*Wo,L!=="climbing"&&(d.x+=_.x*oe,d.z+=_.z*oe,_m(d,NC));const yn=Math.hypot(_.x,_.z);if(yn>.3){let fe=Math.atan2(_.x,_.z)-x;for(;fe>Math.PI;)fe-=Math.PI*2;for(;fe<-Math.PI;)fe+=Math.PI*2;x+=fe*Math.min(1,oe*12)}if(Ze-=oe*yn,yn>.5&&Ze<=0&&(Ze=.75,Ke||o.play("step"),Mi?te(d.x,d.z,8.5):!Re&&yn>2.5&&te(d.x,d.z,2.6)),Ct-=oe,yn>.6&&Ct<=0){for(const fe of kc)if(Math.hypot(fe.x-d.x,fe.z-d.z)<fe.r){Ct=Re?.9:.45,o.play("crunch"),te(d.x,d.z,Re?7:Mi?18:13),_e(Re?.005:.02),r.burst(d.x,.1,d.z,8,1.5,.3,.06,1.4,1.6,1.9);break}}let Ds=!1,Us=0;for(const fe of i.sprinklers){const We=Math.hypot(fe.x-d.x,fe.z-d.z);fe.on&&(Us=Math.max(Us,1-Math.min(1,We/14))),fe.on&&We<fe.r&&(Ds=!0)}Pt-=oe,Ds&&yn>.6&&Pt<=0&&(Pt=.5,o.play("splash"),te(d.x,d.z,Re?4:8),r.burst(d.x,.1,d.z,10,2,.4,.08,.5,.7,.9));for(const fe of i.sprinklers)fe.on&&c.scent.wash(fe.x,fe.z,fe.r+.6);Ds&&(w<=0&&c.loose&&c.scent.wash(d.x,d.z,14)>3&&(o.play("wash"),r.burst(d.x,1,d.z,24,1.6,.6,.1,.6,1.4,1.2),(b<=0||c.state==="track"||c.state==="bay")&&(b=5,n.hud.say("Soaked through: the water has washed your trail away.",3))),w=7),w<=0&&L!=="climbing"&&c.scent.drop(d.x,d.z),et-=oe,Ke&&yn>.8&&et<=0&&(et=.5,o.play("rustle"),Mi&&te(d.x,d.z,6));let qi=.24+i.lightAt(d.x,d.z);L!=="steal"&&(qi+=.15),Re&&(qi*=.75),Mi&&(qi*=1.35),Ds&&(qi+=.5),Ke&&(qi*=yn>2.5?.45:.15),dt=qi;for(const fe of i.plants)if(fe.pods>0&&ee<fc&&Math.hypot(fe.x-d.x,fe.z-d.z)<1.3){const We=Math.min(fe.pods,fc-ee);fe.pods-=We,fe.regrow=0,ee+=We,o.play("pickup"),n.hud.say(`Picked ${We} seed pod${We>1?"s":""}. Throw one to draw a watchman away.`,3)}ae.pressed("primary")&&L!=="climbing"&&(ee>0?O():(o.play("empty"),n.hud.say("No seed pods. Brush past a glowing pod plant.",2.5))),W(rt),f.visible=ee>0&&L!=="climbing",f.position.set(rt.x,.05,rt.z),p.opacity=.45+Math.sin(J*5)*.15;let It="",Mn=-1;L==="steal"&&Math.hypot(Ft.x-d.x,Ft.z-d.z)<2.1?It="orchid":L==="escape"&&Math.hypot(Fn.x-d.x,Fn.z-d.z)<2.2?It="hatch":(Bi.forEach((fe,We)=>{i.fuses[We].off<=0&&Math.hypot(fe.x-d.x,fe.z-d.z)<1.9&&(It="fuse",Mn=We)}),u.forEach((fe,We)=>{It===""&&!fe.taken&&Math.hypot(fe.x-d.x,fe.z-d.z)<1.5&&(It="cutting",Mn=We)}));const Xo=It==="orchid"&&i.fuses[dc].off<=0,Yo="The bell jar is wired to the orchid house lights. Cut them at the fuse box on the west wall first.";Xo&&ae.pressed("use")&&(o.play("locked"),De=0,n.hud.say(Yo,4)),L==="steal"&&It===""&&Math.hypot(Fn.x-d.x,Fn.z-d.z)<2.2&&it!=="hatchEarly"&&(it="hatchEarly",n.hud.say("The roof hatch. Not without the orchid.",2.5)),(It!==lt||Mn!==ke)&&(lt=It,ke=Mn,De=0);const E=`${It}${Mn}`;if(It!==""&&E!==it){it=E;const fe=re(ae);Xo?n.hud.say(Yo,4):It==="orchid"?n.hud.say(`${fe} to lift the bell jar and take the orchid`,3):It==="hatch"?n.hud.say(`${fe} to climb out through the hatch`,3):It==="cutting"?n.hud.say(`${fe} to take a cutting of the ${u[Mn].name}`,3):n.hud.say(`${fe} to cut the lights in the ${Jh[Bi[Mn].zone].toLowerCase()}`,3)}It===""&&it!=="hatchEarly"&&(it="");const k=It==="orchid"?UC:It==="hatch"?FC:It==="cutting"?OC:DC,ne=It!==""&&!Xo&&ae.held("use")&&L!=="climbing";if(ne){if(De+=oe,It==="orchid"&&(i.bellJar.position.y=1.1+Math.min(1,De/k)*.9),De>=k)if(De=0,It==="fuse")i.cutFuse(Mn,LC),Z+=1,B+=50,o.play("fuse"),r.burst(Bi[Mn].x,1.6,Bi[Mn].z,30,3,.5,.1,2.5,2.2,1.2),Lt.push({index:Mn,in:(G?7:12)*(Ye>=3?.6:1-Ge*.4)}),_e(.06),n.hud.say(`The ${Jh[Bi[Mn].zone].toLowerCase()} goes dark${Bi[Mn].zone==="dome"?", searchlight and all":""}. Someone will come to fix it.`,4);else if(It==="orchid"){L="escape",H=zC,B+=1e3,o.play("orchid"),o.play("alarm"),i.bellJar.position.y=2.2,i.bellJar.rotation.z=.5,a.pack.add(i.orchid),i.orchid.position.set(0,-.2,0),i.orchid.rotation.set(-.3,0,0),i.orchid.scale.setScalar(.7);const fe=s.guards[3];fe.active||s.setActive(fe,!0),Y={walk:Y.walk*1.12,run:Y.run*1.08,sight:Y.sight*1.1,keen:Y.keen*1.15},te(Ft.x,Ft.z,12),we=1,Ge=Math.max(Ge,jg),Ye=Math.max(Ye,xe(Ge)),c.setOnTrail(),r.burst(Ft.x,1.6,Ft.z,60,4,1.2,.2,2.2,1.2,2.6),n.hud.say("The orchid is yours, the bell is ringing and the hound is on your trail. Get to the roof hatch on the east wall.",6)}else if(It==="cutting"){const fe=u[Mn];fe.taken=!0,X+=1,B+=300,o.play("snip");const We=new nt(fe.hue);r.burst(fe.x,1.2,fe.z,36,2.4,.8,.12,We.r*2,We.g*2,We.b*2),n.hud.say(X===1?`A cutting of the ${fe.name}, worth a fortune. But the sap clings: the hound will smell you from further off.`:`A cutting of the ${fe.name}. ${X} of ${u.length}, and your scent grows stronger.`,4.5)}else It==="hatch"&&(L="climbing",je=0,o.play("climb"),d.set(Fn.x+.3,0,Fn.z),x=Math.PI/2)}else It==="orchid"?(De=Math.max(0,De-oe*2),i.bellJar.position.y=1.1+Math.min(1,De/k)*.9):De=Math.max(0,De-oe*2);for(let fe=Lt.length-1;fe>=0;fe-=1)if(Lt[fe].in-=oe,Lt[fe].in<=0){const We=Lt[fe].index;Lt.splice(fe,1),i.fuses[We].off>0&&s.sendToFix(We)&&o.play("huh")}Gt=Math.max(0,Gt-oe);const q=i.searchlight;if(q.off<=0&&Gt<=0&&ve<=0&&L!=="climbing"&&Math.hypot(q.spot.x-d.x,q.spot.z-d.z)<3&&!(Ke&&yn<2.5)&&(Gt=6,o.play("searchlight"),s.guards.filter(We=>We.active&&We.state!=="chase").sort((We,yt)=>Math.hypot(We.x-d.x,We.z-d.z)-Math.hypot(yt.x-d.x,yt.z-d.z)).slice(0,2).forEach(We=>{We.state="investigate",We.target.set(d.x,d.z),We.searchFor=5,We.suspicion=Math.max(We.suspicion,.6)}),n.hud.say("The searchlight found you. Watchmen are on their way.",3),_e(.08)),Math.hypot(d.x-H.x,d.z-H.z)<7?ot+=oe:ot=0,ot>22){ot=0;const fe=s.guards.filter(We=>We.active&&We.state!=="chase").sort((We,yt)=>Math.hypot(We.x-d.x,We.z-d.z)-Math.hypot(yt.x-d.x,yt.z-d.z))[0];fe&&(fe.state="investigate",fe.target.set(d.x,d.z),fe.searchFor=6,fe.suspicion=Math.max(fe.suspicion,.5),o.play("huh"))}const K=ve<=0&&L!=="climbing"&&!_t;if(s.update(oe,J,{x:d.x,z:d.z,visibility:dt,catchable:K},ce(),se),_t){ue(oe,!1),Q(oe,0,0);return}if(c.update(oe,J,d.x,d.z,K,{track:Ie.track*(1+Ge*.08),nose:Ie.nose+X*1.3},ie),_t){ue(oe,!1),Q(oe,0,0);return}c.state==="bay"||s.guards.some(fe=>fe.active&&fe.state==="chase")||(Ge=Math.max(L==="steal"?0:jg,Ge-oe*(G?.0035:.006)),Ye=Math.min(Ye,Math.max(xe(Ge),L==="steal"?0:2)));let Fe=0;if(L==="climbing"&&(je+=oe,d.y=Math.min(5.8,je*3.6),Fe=d.y*.6,je>1.9)){R=1,B+=Math.round(1500+Math.max(0,F-$)*3+(Tr-P)*400+(V===0?1e3:0)+ge*10),G&&(B=Math.round(B*1.3)),D(!0,"Out through the roof",V===0?"You took the orchid and slipped out over the glass without a single watchman seeing you.":"You took the orchid from under the watch and slipped out over the glass before dawn.");return}if($>=F&&L!=="climbing"){D(!1,"Dawn broke","The sun came up over the glass and the gardeners arrived with you still inside.");return}let be=0;if(L==="steal"){const fe=Math.hypot(bi.x-Ft.x,bi.z-Ft.z);be=.45*Math.max(0,1-Math.hypot(d.x-Ft.x,d.z-Ft.z)/fe)}else if(L==="escape"){const fe=Math.hypot(Ft.x-Fn.x,Ft.z-Fn.z);be=.5+.45*Math.max(0,1-Math.hypot(d.x-Fn.x,d.z-Fn.z)/fe)}else be=.97;R=Math.max(R,be),wt=0;for(const fe of s.guards)fe.active&&(wt=Math.max(wt,fe.state==="chase"?1:Math.min(1,fe.suspicion)));ue(oe,!1,Fe),Q(oe,yn,Re?1:0),c.state==="bay"?wt=Math.max(wt,.8):c.state==="track"&&(wt=Math.max(wt,.35)),o.update(oe,{tension:wt,spray:Us,alarm:L!=="steal"||Ye>=3});const Ce=n.hud,Be=i.fuses[dc].off<=0;L==="steal"?Ce.objective(Be?"Cut the orchid house lights, then steal the orchid":"Lift the bell jar and steal the orchid"):Ce.objective("Climb out through the roof hatch on the east wall"),Ce.meter("seen","Noticed",wt),Ce.meter("light","In the light",Math.min(1,dt/1.2)),Ce.meter("alarm",`Alarm: ${kC[Ye]}`,Ge),Ce.meter("breath","Breath",de<.99?de:null),Ce.counter("pods","Seed pods",`${ee} / ${fc}`),Ce.counter("caught","Caught",`${P} / ${Tr}`),Ce.counter("hound","Hound",c.loose?BC[c.state]:`Out in ${sf(gt-$)}`),Ce.counter("cuttings","Cuttings",X>0?`${X} / ${u.length}`:null),Ce.counter("dawn","Dawn in",sf(F-$));const Je=Bi[dc],at=L==="steal"?Be?{x:Je.x-1.2,y:2.4,z:Je.z,label:"Fuse box"}:{x:Ft.x,y:2.4,z:Ft.z,label:"Orchid"}:{x:Fn.x,y:6.4,z:Fn.z,label:"Roof hatch"},ze=lt==="orchid"?"Lifting the bell jar":lt==="hatch"?"Climbing":lt==="cutting"?"Taking a cutting":"Cutting the lights";wC(Ce.canvas,Ce.layout(),{camera:t,guards:N(),goal:L==="climbing"?null:at,playerX:d.x,playerZ:d.z,exposure:wt,caught:ye,alert:we,hold:ne&&De>0?{progress:De/k,label:ze}:null,reducedMotion:n.reducedMotion,time:J})},idle(oe){_t&&R>=1||(S+=oe*(Qt?.1:.06)),ye=Math.max(0,ye-oe),_.set(0,0,0),s.update(oe,J,{x:d.x,z:d.z,visibility:0,catchable:!1},Y,se),c.update(oe,J,d.x,d.z,!1,Ie,ie),we=Math.max(0,we-oe),ue(oe,!1,d.y*.6),Q(oe,0,0),f.visible=!1,o.update(oe,{tension:0,spray:0,alarm:!1}),SC(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(B)),progress:R,health:Math.max(0,(Tr-P)/Tr),stats:{walkSpeed:Zg,sprintSpeed:Qg,sneakSpeed:Jg,podCapacity:fc,podsHeld:ee,catchesLeft:Tr-P,breath:Math.round(de*100)/100,visibility:Math.round(dt*100)/100,alarm:Math.round(Ge*100)/100,alarmLevel:Ye,houndLoose:c.loose?1:0,houndNose:Ie.nose+X*1.3,cuttings:X,scentPoints:c.scent.points.length}}}};return S=.6,ue(0,!0),Et}const GC={title:"Glass House Heist",tagline:"Steal a rare orchid from a guarded glasshouse at night",briefing:"A rare orchid sits under a bell jar in the north house of a vast glasshouse. The night watch walks its rounds with lanterns. Cut the lights, hide in the foliage, throw seed pods as decoys, and climb out through the roof hatch before dawn.",theme:{accent:"#c99bff",ink:"#eef2ea",surface:"#0b1214"},actions:{primary:"Throw pod",secondary:"Sneak",dash:"Sprint",use:"Use"},options:[{id:"difficulty",label:"Night",choices:[{id:"quiet",label:"Quiet night"},{id:"watch",label:"Full watch"}]}],setup:HC},VC=["primary","secondary","jump","dash","use"],ev=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],tv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},pc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},WC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},of=56,XC=.16;class YC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,of);this.stickVector={x:s/a*(l/of),y:-o/a*(l/of)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,m;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)pc[g]&&a.add(pc[g]);for(const g of this.tapped)pc[g]&&a.add(pc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const M=T=>Math.abs(g.axes[T]??0)>XC?g.axes[T]:0,v=M(0),h=M(1),d=M(2),_=M(3);let y=v!==0||h!==0||d!==0||_!==0;i+=v,r-=h,s+=d*2.6*e,o-=_*1.8*e;for(const[T,A]of Object.entries(WC))(f=g.buttons[Number(T)])!=null&&f.pressed&&(a.add(A),y=!0);(m=g.buttons[9])!=null&&m.pressed&&(c=!0),y&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:o*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const $C=[],af={items:$C},nv=af==null?void 0:af.items,ym=(Array.isArray(nv)?nv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),qC=new Set(ym.map(n=>n.id)),iv=ym.some(n=>n.kind==="coin"),mc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},KC={low:1,medium:1.5,high:2},ZC={low:1e6,medium:16e5,high:16e5},jd=new Set,Dn=n=>(n&&jd.size<4e3&&jd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...jd],writable:!1,configurable:!1});function Le(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function JC(n,e){var te;await Ky();let t={...mc},i={},r=0;try{const O=JSON.parse(En.loadSaved()||"{}");if(O&&typeof O=="object"){const W=O.settings||{};t={volume:typeof W.volume=="number"?Math.min(1,Math.max(0,W.volume)):mc.volume,sensitivity:typeof W.sensitivity=="number"?Math.min(3,Math.max(.2,W.sensitivity)):mc.sensitivity,invertY:W.invertY===!0,quality:["low","medium","high"].includes(W.quality)?W.quality:mc.quality,reducedMotion:typeof W.reducedMotion=="boolean"?W.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>En.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Le("canvas",{id:"toki-view",tabindex:0}),u=Le("canvas",{id:"toki-hud-canvas"}),p=Le("div",{class:"toki-objective"}),f=Le("div",{class:"toki-meters"}),m=Le("div",{class:"toki-counters"}),g=Le("div",{class:"toki-say",role:"status"}),M=Le("div",{class:"toki-crosshair",hidden:!0}),v=Le("div",{class:"toki-say-room"},[g]),h=Le("div",{id:"toki-hud"},[p,f,m,v,M]),d=Le("div",{class:"toki-safe"}),_=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),y=Le("div",{class:"toki-touch-buttons",hidden:!0}),T=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>_t()}),A=Le("div",{id:"toki-screen",hidden:!0}),x=Le("div",{id:"toki-shell"},[c,u,h,_,y,T,A,d]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const S=new Wb({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=y_,S.toneMapping=zu,S.info.autoReset=!1;let I=1,C=0,L=!1;const G=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),W=Math.sqrt(ZC[t.quality]/O),j=Math.min(window.devicePixelRatio||1,KC[t.quality],W)*I;Math.abs(j-S.getPixelRatio())>.01&&S.setPixelRatio(j)};G();const Y=new AudioContext,F=Y.createGain(),$=Y.createAnalyser();$.fftSize=512,F.gain.value=t.volume,F.connect($),$.connect(Y.destination);const J=new Float32Array($.fftSize);let B=0;const R=new Map,P=new Map;let V=0,Z=null,ge=!1;const Ue=[],ee=()=>{const O=x.getBoundingClientRect(),W=e.clientWidth||1,j=e.clientHeight||1,ue=pt=>{const Dt=pt.getBoundingClientRect();return Dt.width<1||Dt.height<1?null:Object.freeze({left:Math.floor(Dt.left-O.left),top:Math.floor(Dt.top-O.top),right:Math.ceil(Dt.right-O.left),bottom:Math.ceil(Dt.bottom-O.top)})},N=window.getComputedStyle(d),U=pt=>Math.max(0,Math.round(parseFloat(pt)||0)),Q=Object.freeze({top:U(N.paddingTop),right:U(N.paddingRight),bottom:U(N.paddingBottom),left:U(N.paddingLeft)}),pe=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),le=ue(p),Ee=ue(f),Ve=ue(m),rt=ue(v),Et=ue(y),oe=ue(T);let ae=Q.left,Re=Q.top,qe=W-Q.right,Ke=j-Q.bottom;for(const pt of[le,oe,Ve,Ee,rt])pt&&(pt.top+pt.bottom<j?Re=Math.max(Re,pt.bottom):Ke=Math.min(Ke,pt.top));return Et&&Et.top<Ke&&Et.bottom>Re&&((Et.left-ae)*(Ke-Re)>=(qe-ae)*(Et.top-Re)?qe=Math.min(qe,Et.left):Ke=Et.top),qe=Math.max(ae,qe),Ke=Math.max(Re,Ke),Object.freeze({width:W,height:j,shape:pe==="upright"||pe==="short"?pe:"wide",touch:!T.hidden,inset:Q,objective:le,meters:Ee,counters:Ve,say:rt,actions:Et,pause:oe,free:Object.freeze({left:ae,top:Re,right:qe,bottom:Ke})})},de={layout(){return Z??(Z=ee())},onLayout(O){typeof O=="function"&&Ue.length<8&&Ue.push(O)},objective(O){p.textContent!==O&&(Z=null),p.textContent=Dn(O),p.hidden=!O},meter(O,W,j){let ue=R.get(O);if(j===null){ue==null||ue.row.remove(),R.delete(O),Z=null;return}if(!ue){Z=null;const N=Le("div",{class:"toki-meter-fill"}),U=Le("div",{class:"toki-meter"},[Le("span",{text:Dn(W)}),Le("div",{class:"toki-meter-track"},[N])]);f.append(U),ue={row:U,fill:N},R.set(O,ue)}ue.fill.style.width=`${Math.round(Math.min(1,Math.max(0,j))*100)}%`},counter(O,W,j){let ue=P.get(O);if(j===null){ue==null||ue.row.remove(),P.delete(O),Z=null;return}if(!ue){Z=null;const N=Le("strong"),U=Le("div",{class:"toki-counter"},[Le("span",{text:Dn(W)}),N]);m.append(U),ue={row:U,value:N},P.set(O,ue)}ue.value.textContent!==j&&((ue.value.textContent||"").length!==j.length&&(Z=null),ue.value.textContent=Dn(j))},say(O,W=4){g.textContent=Dn(O),g.hidden=!O,Z=null,window.clearTimeout(V),O&&(V=window.setTimeout(()=>{g.hidden=!0,Z=null},W*1e3))},crosshair(O){M.hidden=!O},canvas:u},Te=()=>{var O;de.objective("");for(const W of[...R.keys()])de.meter(W,"",null);for(const W of[...P.keys()])de.counter(W,"",null);de.say(""),de.crosshair(!1),(O=u.getContext("2d"))==null||O.clearRect(0,0,u.width,u.height)};let ve=a?"preview":"title",ye=!1,De={title:"",reason:"",results:[],newBest:!1};const lt=(O,W)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,W):"",ke={renderer:S,audio:{ctx:Y,out:F},hud:de,owns:O=>qC.has(O)&&En.owns(O),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(O,W){const j=document.createElement("canvas");return j.width=Math.max(1,Math.min(4096,Math.floor(O))),j.height=Math.max(1,Math.min(4096,Math.floor(W))),j},end(O){if(ve!=="playing")return;ve="ended",ye=!!(O!=null&&O.won),je.releaseAll(),Pt();const W=Math.max(0,Math.floor(et.snapshot().score||0)),j=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(N=>({label:lt(N==null?void 0:N.label,24),value:lt(N==null?void 0:N.value,24)})).filter(N=>N.label&&N.value),ue=W>r;ue&&(r=W,s()),De={title:lt(O==null?void 0:O.title,40),reason:lt(O==null?void 0:O.reason,160),results:j,newBest:ue},En.gameOver(W,ye),he("ended")},store:{get:O=>i[O],set(O,W){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof W=="string"?W.slice(0,120):W,s())}}};if(a){const O=(o.get("preview")||"").split(",").filter(Boolean);En.setOwnedForPreview(O),h.hidden=!0;const W=new H_;W.background=new nt(1645345),W.add(new cy(14673663,2105898,1.1));const j=new qd(16777215,2.4);j.position.set(3,5,4),j.castShadow=!0,W.add(j);const ue=new qd(10467327,1.2);ue.position.set(-4,2,-3),W.add(ue);const N=new me(new ir(1.6,48),new $e({color:2369070,roughness:.9}));N.rotation.x=-Math.PI/2,N.receiveShadow=!0,W.add(N);const U=n.preview?n.preview(ke,O):new At,Q=new Qr().setFromObject(U),pe=Q.getSize(new z),le=Q.getCenter(new z),Ee=1.5/Math.max(pe.x,pe.y,pe.z,.001),Ve=new At;U.position.sub(le),Ve.add(U),Ve.scale.setScalar(Ee),Ve.position.y=pe.y*Ee/2+.02,W.add(Ve);const rt=new Yn(38,1,.1,50);rt.position.set(2.1,1.5,2.6),rt.lookAt(0,.7,0);const Et=()=>{const Re=e.clientWidth||1,qe=e.clientHeight||1;S.setSize(Re,qe,!1),rt.aspect=Re/qe,rt.updateProjectionMatrix()};new ResizeObserver(Et).observe(e),Et();let oe=0;const ae=Re=>{l||(Ve.rotation.y=Re*6e-4),S.info.reset(),S.render(W,rt),oe+=1,En.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:oe,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,audioPeak:0,camera:[rt.position.x,rt.position.y,rt.position.z],yaw:0,pitch:0,device:"keyboard"}),oe===3&&En.ready(),window.requestAnimationFrame(ae)};window.requestAnimationFrame(ae);return}const it=VC.filter(O=>typeof n.actions[O]=="string"),je=new YC({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{ve==="playing"?_t():ve==="paused"&&Ge==="pause"&&Qt()},onTouch:()=>{Ye=!0,we()},onStick:O=>{_.hidden=!O,O&&(_.style.left=`${O.x}px`,_.style.top=`${O.y}px`,_.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of it){const W=Le("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:Dn(n.actions[O])}),j=ue=>N=>{N.preventDefault(),je.setTouchAction(O,ue)};W.addEventListener("pointerdown",j(!0));for(const ue of["pointerup","pointercancel","pointerleave"])W.addEventListener(ue,j(!1));y.append(W)}let Ze=!1;const Ct=()=>{var O;if(je.device==="keyboard")try{const W=c.requestPointerLock();(O=W==null?void 0:W.catch)==null||O.call(W,()=>{})}catch{}},Pt=()=>{document.pointerLockElement&&document.exitPointerLock(),Ze=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Ze=!0:Ze&&ve==="playing"&&(Ze=!1,_t())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ve==="playing"&&_t()}),c.addEventListener("pointerdown",O=>{window.focus(),ve==="playing"&&O.pointerType==="mouse"&&Ct()});const et=n.setup(ke),ot={};for(const O of n.options||[])ot[O.id]=((te=O.choices[0])==null?void 0:te.id)??"";let Gt=0,dt=0;const wt=()=>{Te(),je.releaseAll(),et.start({...ot}),Gt=0,dt=0,B=0,ve="playing",he(null),Y.resume(),En.gameplayStart(),Ct(),L=!1,C=0},_t=()=>{ve==="playing"&&(ve="paused",je.releaseAll(),Pt(),Y.suspend(),he("pause"))},Qt=()=>{ve==="paused"&&(ve="playing",he(null),Y.resume(),Ct())},H=()=>{Te(),ve="title",Y.resume(),he("title")};En.onPause(()=>_t()),En.onContinue(()=>{ve!=="ended"||ye||!iv||!et.resume||(je.releaseAll(),et.resume(),ve="playing",he(null),Y.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||Ge!=="title"&&Ge!=="ended"&&Ge!=="pause"||(O.preventDefault(),Ge==="pause"?Qt():wt())});const Lt=O=>{var W;O&&(window.parent===window||(W=navigator.userActivation)!=null&&W.hasBeenActive)&&O.focus({preventScroll:!0})};let Ge=null,Ye=!1;function we(){const O=Ye&&Ge===null;y.hidden===O&&(Z=null,ge=!0),y.hidden=!O,T.hidden=!O}let gt="title";const Ie=(O,W,j,ue=!1)=>Le("button",{id:O,type:"button",class:ue?"toki-button toki-primary":"toki-button",text:W,onclick:j}),Xe=(O,W,j,ue)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:O}),Le("div",{class:"toki-segmented",role:"group","aria-label":O},W.map(N=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(j()===N.id),text:N.label,onclick:()=>{ue(N.id),he(Ge)}})))]),b=(O,W,j,ue,N,U)=>{const Q=Le("input",{type:"range",min:W,max:j,step:ue,value:N,"aria-label":O,oninput:()=>{U(Number(Q.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:O}),Q])},w=(O,W,j)=>{const ue=Le("input",{type:"checkbox","aria-label":O,oninput:()=>{j(ue.checked),s()}});return ue.checked=W,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:O}),ue])},X=()=>ym.length>0&&En.hasStore()?Ie("toki-store","Store",()=>En.openStore()):null;function he(O){if(Ge=O,we(),A.hidden=O===null,A.dataset.screen=O??"",h.hidden=ve!=="playing"&&ve!=="paused",Z=null,O===null){A.replaceChildren(),Lt(c);return}let W;if(O==="title")W=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:Dn(n.title)}),Le("p",{class:"toki-tagline",text:Dn(n.tagline)}),Le("p",{class:"toki-briefing",text:Dn(n.briefing)}),...(n.options||[]).map(j=>Xe(Dn(j.label),j.choices.map(ue=>({id:ue.id,label:Dn(ue.label)})),()=>ot[j.id],ue=>{ot[j.id]=ue})),Le("div",{class:"toki-row"},[Ie("toki-play","Play",wt,!0),X(),Ie("toki-settings","Settings",()=>{gt="title",he("settings")}),Ie("toki-controls","Controls",()=>{gt="title",he("controls")})])]);else if(O==="pause")W=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[Ie("toki-resume","Resume",Qt,!0),X(),Ie("toki-settings","Settings",()=>{gt="pause",he("settings")}),Ie("toki-controls","Controls",()=>{gt="pause",he("controls")}),Ie("toki-restart","Restart",wt),Ie("toki-title","Quit to title",H)])]);else if(O==="ended"){const j=Math.max(0,Math.floor(et.snapshot().score||0)),ue=N=>N.toLocaleString("en-US");W=Le("div",{class:`toki-panel toki-ended ${ye?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:ye?"Run complete":"Run over"}),Le("h2",{text:Dn(De.title)||(ye?"You made it":"Not this time")}),De.reason?Le("p",{class:"toki-briefing",text:Dn(De.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:ue(j)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:De.newBest?"New best":"Best"}),Le("strong",{text:ue(Math.max(r,j))})])]),De.results.length?Le("dl",{class:"toki-results"},De.results.flatMap(N=>[Le("dt",{text:Dn(N.label)}),Le("dd",{text:Dn(N.value)})])):null,Le("div",{class:"toki-row"},[Ie("toki-again","Play again",wt,!0),!ye&&iv&&et.resume&&En.hasContinue()?Ie("toki-continue","Continue",()=>En.offerContinue()):null,X(),Ie("toki-title","Title",H)])])}else if(O==="settings")W=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),b("Volume",0,1,.05,t.volume,j=>{t.volume=j,F.gain.value=j}),b("Look sensitivity",.2,3,.1,t.sensitivity,j=>{t.sensitivity=j}),w("Invert look up and down",t.invertY,j=>{t.invertY=j}),Xe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,j=>{t.quality=j,S.shadowMap.enabled=j!=="low",I=1,L=!1,C=0,G(),s()}),w("Reduce motion",t.reducedMotion,j=>{t.reducedMotion=j}),Le("div",{class:"toki-row"},[Ie("toki-back","Back",()=>he(gt),!0)])]);else{const j=[["Move",ev[0][1],"Left stick"],["Look",ev[1][1],"Right stick"],...it.map(ue=>[n.actions[ue],tv[ue].keyboard,tv[ue].controller]),["Pause","Esc or P","Start"]];W=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},j.map(([ue,N,U])=>Le("tr",{},[Le("th",{text:ue}),Le("td",{text:N}),Le("td",{text:U})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[Ie("toki-back","Back",()=>he(gt),!0)])])}A.replaceChildren(W),A.scrollTop=0,Lt(W.querySelector(".toki-primary"))}const ce=()=>{var j;const O=e.clientWidth||1,W=e.clientHeight||1;G(),S.setSize(O,W,!1),et.camera.aspect=O/W,et.camera.updateProjectionMatrix(),u.width=O,u.height=W,Z=null,ge=!0,(j=et.resize)==null||j.call(et,O,W)};new ResizeObserver(ce).observe(e),ce();const xe=new z,_e=new z,ie=[];let re=performance.now(),Me=0,D=0;const se=O=>{var le;const W=(O-re)/1e3;re=O;const j=Math.min(Math.max(W,0),1/20);if(D+=1,ge){ge=!1;const Ee=de.layout();for(const Ve of Ue)Ve(Ee)}ve==="playing"?(je.beginFrame(j),et.update(j,je),Gt+=1,dt+=j):(ve==="title"||ve==="ended")&&((le=et.idle)==null||le.call(et,j)),S.info.reset(),et.render?et.render(S):S.render(et.scene,et.camera);const ue=W>.25;ve!=="paused"&&!ue&&(ie.push(W),ie.length>90&&ie.shift());const N=ie.reduce((Ee,Ve)=>Ee+Ve,0)/Math.max(1,ie.length),U=N>0?1/N:0;if(D%6===0&&Y.state==="running"){$.getFloatTimeDomainData(J);let Ee=0;for(let Ve=0;Ve<J.length;Ve+=1)Ee+=J[Ve]*J[Ve];B=Math.max(B,Math.sqrt(Ee/J.length))}if(ue)Me=0;else if(ve!=="paused"&&ie.length>=45&&!L){if(C>0)U<C*1.1&&(L=!0,I=1,G(),ie.length=0),C=0,Me=0;else if(Me=U<50?Me+W:0,Me>1.5&&I>.5){const Ee=I===1;Ee&&(C=U),I=Math.max(.5,I*(Ee?.7:.85)),G(),Me=0,ie.length=0}}const Q=et.snapshot();et.camera.getWorldPosition(_e),et.camera.getWorldDirection(xe);const pe={phase:ve,score:Math.max(0,Math.floor(Q.score||0)),progress:Math.min(1,Math.max(0,Q.progress||0)),health:Math.min(1,Math.max(0,Q.health??1)),stats:Q.stats||{},tick:Gt,runSeconds:dt,fps:U,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,audioPeak:B,camera:[_e.x,_e.y,_e.z],yaw:Math.atan2(xe.x,xe.z),pitch:Math.asin(Math.max(-1,Math.min(1,xe.y))),device:je.device};En.report(pe),D===2&&En.ready(),window.requestAnimationFrame(se)};he("title"),window.requestAnimationFrame(se)}function QC(){const n=Ma.useRef(null),e=Ma.useRef(!1);return Ma.useEffect(()=>{e.current||!n.current||(e.current=!0,JC(GC,n.current))},[]),mv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}__(document.getElementById("root")).render(mv.jsx(QC,{}));
