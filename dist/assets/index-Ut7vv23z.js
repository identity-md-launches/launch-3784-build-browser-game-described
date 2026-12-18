(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Kg={exports:{}},dc={},Zg={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var el=Symbol.for("react.element"),Sy=Symbol.for("react.portal"),My=Symbol.for("react.fragment"),wy=Symbol.for("react.strict_mode"),Ey=Symbol.for("react.profiler"),Ty=Symbol.for("react.provider"),Ay=Symbol.for("react.context"),Cy=Symbol.for("react.forward_ref"),Ry=Symbol.for("react.suspense"),by=Symbol.for("react.memo"),Py=Symbol.for("react.lazy"),_m=Symbol.iterator;function Ly(n){return n===null||typeof n!="object"?null:(n=_m&&n[_m]||n["@@iterator"],typeof n=="function"?n:null)}var Jg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Qg=Object.assign,jg={};function Lo(n,e,t){this.props=n,this.context=e,this.refs=jg,this.updater=t||Jg}Lo.prototype.isReactComponent={};Lo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Lo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function ev(){}ev.prototype=Lo.prototype;function Wd(n,e,t){this.props=n,this.context=e,this.refs=jg,this.updater=t||Jg}var Xd=Wd.prototype=new ev;Xd.constructor=Wd;Qg(Xd,Lo.prototype);Xd.isPureReactComponent=!0;var xm=Array.isArray,tv=Object.prototype.hasOwnProperty,Yd={current:null},nv={key:!0,ref:!0,__self:!0,__source:!0};function iv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)tv.call(e,i)&&!nv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:el,type:n,key:s,ref:o,props:r,_owner:Yd.current}}function Ny(n,e){return{$$typeof:el,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function qd(n){return typeof n=="object"&&n!==null&&n.$$typeof===el}function Iy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var ym=/\/+/g;function Uc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Iy(""+n.key):e.toString(36)}function lu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case el:case Sy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Uc(o,0):i,xm(r)?(t="",n!=null&&(t=n.replace(ym,"$&/")+"/"),lu(r,e,t,"",function(u){return u})):r!=null&&(qd(r)&&(r=Ny(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(ym,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",xm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Uc(s,a);o+=lu(s,e,t,l,r)}else if(l=Ly(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Uc(s,a++),o+=lu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ul(n,e,t){if(n==null)return n;var i=[],r=0;return lu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Dy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Gn={current:null},uu={transition:null},Uy={ReactCurrentDispatcher:Gn,ReactCurrentBatchConfig:uu,ReactCurrentOwner:Yd};function rv(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:ul,forEach:function(n,e,t){ul(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return ul(n,function(){e++}),e},toArray:function(n){return ul(n,function(e){return e})||[]},only:function(n){if(!qd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};at.Component=Lo;at.Fragment=My;at.Profiler=Ey;at.PureComponent=Wd;at.StrictMode=wy;at.Suspense=Ry;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Uy;at.act=rv;at.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Qg({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Yd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)tv.call(e,l)&&!nv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:el,type:n.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(n){return n={$$typeof:Ay,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Ty,_context:n},n.Consumer=n};at.createElement=iv;at.createFactory=function(n){var e=iv.bind(null,n);return e.type=n,e};at.createRef=function(){return{current:null}};at.forwardRef=function(n){return{$$typeof:Cy,render:n}};at.isValidElement=qd;at.lazy=function(n){return{$$typeof:Py,_payload:{_status:-1,_result:n},_init:Dy}};at.memo=function(n,e){return{$$typeof:by,type:n,compare:e===void 0?null:e}};at.startTransition=function(n){var e=uu.transition;uu.transition={};try{n()}finally{uu.transition=e}};at.unstable_act=rv;at.useCallback=function(n,e){return Gn.current.useCallback(n,e)};at.useContext=function(n){return Gn.current.useContext(n)};at.useDebugValue=function(){};at.useDeferredValue=function(n){return Gn.current.useDeferredValue(n)};at.useEffect=function(n,e){return Gn.current.useEffect(n,e)};at.useId=function(){return Gn.current.useId()};at.useImperativeHandle=function(n,e,t){return Gn.current.useImperativeHandle(n,e,t)};at.useInsertionEffect=function(n,e){return Gn.current.useInsertionEffect(n,e)};at.useLayoutEffect=function(n,e){return Gn.current.useLayoutEffect(n,e)};at.useMemo=function(n,e){return Gn.current.useMemo(n,e)};at.useReducer=function(n,e,t){return Gn.current.useReducer(n,e,t)};at.useRef=function(n){return Gn.current.useRef(n)};at.useState=function(n){return Gn.current.useState(n)};at.useSyncExternalStore=function(n,e,t){return Gn.current.useSyncExternalStore(n,e,t)};at.useTransition=function(){return Gn.current.useTransition()};at.version="18.3.1";Zg.exports=at;var ha=Zg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fy=ha,Oy=Symbol.for("react.element"),zy=Symbol.for("react.fragment"),By=Object.prototype.hasOwnProperty,ky=Fy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Hy={key:!0,ref:!0,__self:!0,__source:!0};function sv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)By.call(e,i)&&!Hy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Oy,type:n,key:s,ref:o,props:r,_owner:ky.current}}dc.Fragment=zy;dc.jsx=sv;dc.jsxs=sv;Kg.exports=dc;var ov=Kg.exports;const Gy="arcade-sdk",Vy="arcade-host",av=2,Jf=/^[a-z][a-z0-9-]{1,23}$/,lv=4096;let cu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Sm=!1,Qf=new Set,jf="",eh=null,da=!1,th=null,ta=!1,fu="",na=null;function is(n){window.parent!==window&&window.parent.postMessage({ns:Gy,v:av,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Vy||e.v!==av||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Qf=new Set(e.owned.filter(t=>typeof t=="string"&&Jf.test(t))),typeof e.saved=="string"&&e.saved.length<=lv&&(jf=e.saved),ta=e.store===!0,fu=typeof e.coin=="string"&&Jf.test(e.coin)?e.coin:"",na==null||na(),na=null):e.type==="continue"&&da&&eh?(da=!1,eh()):e.type==="pause"&&th&&th())});function Wy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);na=()=>{window.clearTimeout(t),e()},is({type:"hello"})})}const En={ready(){Sm||(Sm=!0,is({type:"ready"}))},gameplayStart(){da=!1,is({type:"gameplayStart"})},gameOver(n,e){da=!e,is({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){cu=n},owns(n){return Qf.has(n)},setOwnedForPreview(n){Qf=new Set(n.filter(e=>Jf.test(e)))},onContinue(n){eh=n},onPause(n){th=n},hasStore(){return ta},hasContinue(){return ta&&fu!==""},openStore(){ta&&is({type:"store"})},offerContinue(){ta&&fu&&da&&is({type:"store",item:fu})},loadSaved(){return jf},save(n){n.length>lv||(jf=n,is({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...cu,stats:{...cu.stats},camera:[...cu.camera]}),writable:!1,configurable:!1});var uv={exports:{}},ai={},cv={exports:{}},fv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(L,N){var X=L.length;L.push(N);e:for(;0<X;){var j=X-1>>>1,ce=L[j];if(0<r(ce,N))L[j]=N,L[X]=ce,X=j;else break e}}function t(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var N=L[0],X=L.pop();if(X!==N){L[0]=X;e:for(var j=0,ce=L.length,Ce=ce>>>1;j<Ce;){var ne=2*(j+1)-1,fe=L[ne],xe=ne+1,he=L[xe];if(0>r(fe,X))xe<ce&&0>r(he,fe)?(L[j]=he,L[xe]=X,j=xe):(L[j]=fe,L[ne]=X,j=ne);else if(xe<ce&&0>r(he,X))L[j]=he,L[xe]=X,j=xe;else break e}}return N}function r(L,N){var X=L.sortIndex-N.sortIndex;return X!==0?X:L.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],f=1,d=null,h=3,m=!1,v=!1,S=!1,p=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(L){for(var N=t(u);N!==null;){if(N.callback===null)i(u);else if(N.startTime<=L)i(u),N.sortIndex=N.expirationTime,e(l,N);else break;N=t(u)}}function y(L){if(S=!1,x(L),!v)if(t(l)!==null)v=!0,te(A);else{var N=t(u);N!==null&&B(y,N.startTime-L)}}function A(L,N){v=!1,S&&(S=!1,c(M),M=-1),m=!0;var X=h;try{for(x(N),d=t(l);d!==null&&(!(d.expirationTime>N)||L&&!O());){var j=d.callback;if(typeof j=="function"){d.callback=null,h=d.priorityLevel;var ce=j(d.expirationTime<=N);N=n.unstable_now(),typeof ce=="function"?d.callback=ce:d===t(l)&&i(l),x(N)}else i(l);d=t(l)}if(d!==null)var Ce=!0;else{var ne=t(u);ne!==null&&B(y,ne.startTime-N),Ce=!1}return Ce}finally{d=null,h=X,m=!1}}var E=!1,_=null,M=-1,P=5,b=-1;function O(){return!(n.unstable_now()-b<P)}function V(){if(_!==null){var L=n.unstable_now();b=L;var N=!0;try{N=_(!0,L)}finally{N?q():(E=!1,_=null)}}else E=!1}var q;if(typeof g=="function")q=function(){g(V)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,K=F.port2;F.port1.onmessage=V,q=function(){K.postMessage(null)}}else q=function(){p(V,0)};function te(L){_=L,E||(E=!0,q())}function B(L,N){M=p(function(){L(n.unstable_now())},N)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(L){L.callback=null},n.unstable_continueExecution=function(){v||m||(v=!0,te(A))},n.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<L?Math.floor(1e3/L):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(L){switch(h){case 1:case 2:case 3:var N=3;break;default:N=h}var X=h;h=N;try{return L()}finally{h=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(L,N){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var X=h;h=L;try{return N()}finally{h=X}},n.unstable_scheduleCallback=function(L,N,X){var j=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?j+X:j):X=j,L){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=X+ce,L={id:f++,callback:N,priorityLevel:L,startTime:X,expirationTime:ce,sortIndex:-1},X>j?(L.sortIndex=X,e(u,L),t(l)===null&&L===t(u)&&(S?(c(M),M=-1):S=!0,B(y,X-j))):(L.sortIndex=ce,e(l,L),v||m||(v=!0,te(A))),L},n.unstable_shouldYield=O,n.unstable_wrapCallback=function(L){var N=h;return function(){var X=h;h=N;try{return L.apply(this,arguments)}finally{h=X}}}})(fv);cv.exports=fv;var Xy=cv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yy=ha,oi=Xy;function _e(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var hv=new Set,Ra={};function Ss(n,e){vo(n,e),vo(n+"Capture",e)}function vo(n,e){for(Ra[n]=e,n=0;n<e.length;n++)hv.add(e[n])}var ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nh=Object.prototype.hasOwnProperty,qy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Mm={},wm={};function $y(n){return nh.call(wm,n)?!0:nh.call(Mm,n)?!1:qy.test(n)?wm[n]=!0:(Mm[n]=!0,!1)}function Ky(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Zy(n,e,t,i){if(e===null||typeof e>"u"||Ky(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Vn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var yn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){yn[n]=new Vn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];yn[e]=new Vn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){yn[n]=new Vn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){yn[n]=new Vn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){yn[n]=new Vn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){yn[n]=new Vn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){yn[n]=new Vn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){yn[n]=new Vn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){yn[n]=new Vn(n,5,!1,n.toLowerCase(),null,!1,!1)});var $d=/[\-:]([a-z])/g;function Kd(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace($d,Kd);yn[e]=new Vn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace($d,Kd);yn[e]=new Vn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace($d,Kd);yn[e]=new Vn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){yn[n]=new Vn(n,1,!1,n.toLowerCase(),null,!1,!1)});yn.xlinkHref=new Vn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){yn[n]=new Vn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Zd(n,e,t,i){var r=yn.hasOwnProperty(e)?yn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Zy(e,t,r,i)&&(t=null),i||r===null?$y(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var hr=Yy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,cl=Symbol.for("react.element"),Ks=Symbol.for("react.portal"),Zs=Symbol.for("react.fragment"),Jd=Symbol.for("react.strict_mode"),ih=Symbol.for("react.profiler"),dv=Symbol.for("react.provider"),pv=Symbol.for("react.context"),Qd=Symbol.for("react.forward_ref"),rh=Symbol.for("react.suspense"),sh=Symbol.for("react.suspense_list"),jd=Symbol.for("react.memo"),Sr=Symbol.for("react.lazy"),mv=Symbol.for("react.offscreen"),Em=Symbol.iterator;function Oo(n){return n===null||typeof n!="object"?null:(n=Em&&n[Em]||n["@@iterator"],typeof n=="function"?n:null)}var Xt=Object.assign,Fc;function ia(n){if(Fc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Fc=e&&e[1]||""}return`
`+Fc+n}var Oc=!1;function zc(n,e){if(!n||Oc)return"";Oc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Oc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ia(n):""}function Jy(n){switch(n.tag){case 5:return ia(n.type);case 16:return ia("Lazy");case 13:return ia("Suspense");case 19:return ia("SuspenseList");case 0:case 2:case 15:return n=zc(n.type,!1),n;case 11:return n=zc(n.type.render,!1),n;case 1:return n=zc(n.type,!0),n;default:return""}}function oh(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Zs:return"Fragment";case Ks:return"Portal";case ih:return"Profiler";case Jd:return"StrictMode";case rh:return"Suspense";case sh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case pv:return(n.displayName||"Context")+".Consumer";case dv:return(n._context.displayName||"Context")+".Provider";case Qd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case jd:return e=n.displayName||null,e!==null?e:oh(n.type)||"Memo";case Sr:e=n._payload,n=n._init;try{return oh(n(e))}catch{}}return null}function Qy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return oh(e);case 8:return e===Jd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Hr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function gv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function jy(n){var e=gv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function fl(n){n._valueTracker||(n._valueTracker=jy(n))}function vv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=gv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Nu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ah(n,e){var t=e.checked;return Xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Tm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Hr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function _v(n,e){e=e.checked,e!=null&&Zd(n,"checked",e,!1)}function lh(n,e){_v(n,e);var t=Hr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?uh(n,e.type,t):e.hasOwnProperty("defaultValue")&&uh(n,e.type,Hr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Am(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function uh(n,e,t){(e!=="number"||Nu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ra=Array.isArray;function uo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Hr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function ch(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return Xt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Cm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(_e(92));if(ra(t)){if(1<t.length)throw Error(_e(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Hr(t)}}function xv(n,e){var t=Hr(e.value),i=Hr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Rm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function yv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function fh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?yv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var hl,Sv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(hl=hl||document.createElement("div"),hl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=hl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function ba(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var pa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},eS=["Webkit","ms","Moz","O"];Object.keys(pa).forEach(function(n){eS.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),pa[e]=pa[n]})});function Mv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||pa.hasOwnProperty(n)&&pa[n]?(""+e).trim():e+"px"}function wv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Mv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var tS=Xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function hh(n,e){if(e){if(tS[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function dh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ph=null;function ep(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var mh=null,co=null,fo=null;function bm(n){if(n=il(n)){if(typeof mh!="function")throw Error(_e(280));var e=n.stateNode;e&&(e=_c(e),mh(n.stateNode,n.type,e))}}function Ev(n){co?fo?fo.push(n):fo=[n]:co=n}function Tv(){if(co){var n=co,e=fo;if(fo=co=null,bm(n),e)for(n=0;n<e.length;n++)bm(e[n])}}function Av(n,e){return n(e)}function Cv(){}var Bc=!1;function Rv(n,e,t){if(Bc)return n(e,t);Bc=!0;try{return Av(n,e,t)}finally{Bc=!1,(co!==null||fo!==null)&&(Cv(),Tv())}}function Pa(n,e){var t=n.stateNode;if(t===null)return null;var i=_c(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(_e(231,e,typeof t));return t}var gh=!1;if(ar)try{var zo={};Object.defineProperty(zo,"passive",{get:function(){gh=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{gh=!1}function nS(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(f){this.onError(f)}}var ma=!1,Iu=null,Du=!1,vh=null,iS={onError:function(n){ma=!0,Iu=n}};function rS(n,e,t,i,r,s,o,a,l){ma=!1,Iu=null,nS.apply(iS,arguments)}function sS(n,e,t,i,r,s,o,a,l){if(rS.apply(this,arguments),ma){if(ma){var u=Iu;ma=!1,Iu=null}else throw Error(_e(198));Du||(Du=!0,vh=u)}}function Ms(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function bv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Pm(n){if(Ms(n)!==n)throw Error(_e(188))}function oS(n){var e=n.alternate;if(!e){if(e=Ms(n),e===null)throw Error(_e(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Pm(r),n;if(s===i)return Pm(r),e;s=s.sibling}throw Error(_e(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(_e(189))}}if(t.alternate!==i)throw Error(_e(190))}if(t.tag!==3)throw Error(_e(188));return t.stateNode.current===t?n:e}function Pv(n){return n=oS(n),n!==null?Lv(n):null}function Lv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Lv(n);if(e!==null)return e;n=n.sibling}return null}var Nv=oi.unstable_scheduleCallback,Lm=oi.unstable_cancelCallback,aS=oi.unstable_shouldYield,lS=oi.unstable_requestPaint,Jt=oi.unstable_now,uS=oi.unstable_getCurrentPriorityLevel,tp=oi.unstable_ImmediatePriority,Iv=oi.unstable_UserBlockingPriority,Uu=oi.unstable_NormalPriority,cS=oi.unstable_LowPriority,Dv=oi.unstable_IdlePriority,pc=null,Hi=null;function fS(n){if(Hi&&typeof Hi.onCommitFiberRoot=="function")try{Hi.onCommitFiberRoot(pc,n,void 0,(n.current.flags&128)===128)}catch{}}var Pi=Math.clz32?Math.clz32:pS,hS=Math.log,dS=Math.LN2;function pS(n){return n>>>=0,n===0?32:31-(hS(n)/dS|0)|0}var dl=64,pl=4194304;function sa(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Fu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=sa(a):(s&=o,s!==0&&(i=sa(s)))}else o=t&~r,o!==0?i=sa(o):s!==0&&(i=sa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Pi(e),r=1<<t,i|=n[t],e&=~r;return i}function mS(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gS(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Pi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=mS(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function _h(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Uv(){var n=dl;return dl<<=1,!(dl&4194240)&&(dl=64),n}function kc(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function tl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Pi(e),n[e]=t}function vS(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Pi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function np(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Pi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Ct=0;function Fv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Ov,ip,zv,Bv,kv,xh=!1,ml=[],Ir=null,Dr=null,Ur=null,La=new Map,Na=new Map,Er=[],_S="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Nm(n,e){switch(n){case"focusin":case"focusout":Ir=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Ur=null;break;case"pointerover":case"pointerout":La.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Na.delete(e.pointerId)}}function Bo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=il(e),e!==null&&ip(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function xS(n,e,t,i,r){switch(e){case"focusin":return Ir=Bo(Ir,n,e,t,i,r),!0;case"dragenter":return Dr=Bo(Dr,n,e,t,i,r),!0;case"mouseover":return Ur=Bo(Ur,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return La.set(s,Bo(La.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Na.set(s,Bo(Na.get(s)||null,n,e,t,i,r)),!0}return!1}function Hv(n){var e=os(n.target);if(e!==null){var t=Ms(e);if(t!==null){if(e=t.tag,e===13){if(e=bv(t),e!==null){n.blockedOn=e,kv(n.priority,function(){zv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function hu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=yh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);ph=i,t.target.dispatchEvent(i),ph=null}else return e=il(t),e!==null&&ip(e),n.blockedOn=t,!1;e.shift()}return!0}function Im(n,e,t){hu(n)&&t.delete(e)}function yS(){xh=!1,Ir!==null&&hu(Ir)&&(Ir=null),Dr!==null&&hu(Dr)&&(Dr=null),Ur!==null&&hu(Ur)&&(Ur=null),La.forEach(Im),Na.forEach(Im)}function ko(n,e){n.blockedOn===e&&(n.blockedOn=null,xh||(xh=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,yS)))}function Ia(n){function e(r){return ko(r,n)}if(0<ml.length){ko(ml[0],n);for(var t=1;t<ml.length;t++){var i=ml[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Ir!==null&&ko(Ir,n),Dr!==null&&ko(Dr,n),Ur!==null&&ko(Ur,n),La.forEach(e),Na.forEach(e),t=0;t<Er.length;t++)i=Er[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Er.length&&(t=Er[0],t.blockedOn===null);)Hv(t),t.blockedOn===null&&Er.shift()}var ho=hr.ReactCurrentBatchConfig,Ou=!0;function SS(n,e,t,i){var r=Ct,s=ho.transition;ho.transition=null;try{Ct=1,rp(n,e,t,i)}finally{Ct=r,ho.transition=s}}function MS(n,e,t,i){var r=Ct,s=ho.transition;ho.transition=null;try{Ct=4,rp(n,e,t,i)}finally{Ct=r,ho.transition=s}}function rp(n,e,t,i){if(Ou){var r=yh(n,e,t,i);if(r===null)Zc(n,e,i,zu,t),Nm(n,i);else if(xS(r,n,e,t,i))i.stopPropagation();else if(Nm(n,i),e&4&&-1<_S.indexOf(n)){for(;r!==null;){var s=il(r);if(s!==null&&Ov(s),s=yh(n,e,t,i),s===null&&Zc(n,e,i,zu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Zc(n,e,i,null,t)}}var zu=null;function yh(n,e,t,i){if(zu=null,n=ep(i),n=os(n),n!==null)if(e=Ms(n),e===null)n=null;else if(t=e.tag,t===13){if(n=bv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return zu=n,null}function Gv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uS()){case tp:return 1;case Iv:return 4;case Uu:case cS:return 16;case Dv:return 536870912;default:return 16}default:return 16}}var Cr=null,sp=null,du=null;function Vv(){if(du)return du;var n,e=sp,t=e.length,i,r="value"in Cr?Cr.value:Cr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return du=r.slice(n,1<i?1-i:void 0)}function pu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function gl(){return!0}function Dm(){return!1}function li(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?gl:Dm,this.isPropagationStopped=Dm,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=gl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=gl)},persist:function(){},isPersistent:gl}),e}var No={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},op=li(No),nl=Xt({},No,{view:0,detail:0}),wS=li(nl),Hc,Gc,Ho,mc=Xt({},nl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ap,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ho&&(Ho&&n.type==="mousemove"?(Hc=n.screenX-Ho.screenX,Gc=n.screenY-Ho.screenY):Gc=Hc=0,Ho=n),Hc)},movementY:function(n){return"movementY"in n?n.movementY:Gc}}),Um=li(mc),ES=Xt({},mc,{dataTransfer:0}),TS=li(ES),AS=Xt({},nl,{relatedTarget:0}),Vc=li(AS),CS=Xt({},No,{animationName:0,elapsedTime:0,pseudoElement:0}),RS=li(CS),bS=Xt({},No,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),PS=li(bS),LS=Xt({},No,{data:0}),Fm=li(LS),NS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},DS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function US(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=DS[n])?!!e[n]:!1}function ap(){return US}var FS=Xt({},nl,{key:function(n){if(n.key){var e=NS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=pu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?IS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ap,charCode:function(n){return n.type==="keypress"?pu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?pu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),OS=li(FS),zS=Xt({},mc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Om=li(zS),BS=Xt({},nl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ap}),kS=li(BS),HS=Xt({},No,{propertyName:0,elapsedTime:0,pseudoElement:0}),GS=li(HS),VS=Xt({},mc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),WS=li(VS),XS=[9,13,27,32],lp=ar&&"CompositionEvent"in window,ga=null;ar&&"documentMode"in document&&(ga=document.documentMode);var YS=ar&&"TextEvent"in window&&!ga,Wv=ar&&(!lp||ga&&8<ga&&11>=ga),zm=" ",Bm=!1;function Xv(n,e){switch(n){case"keyup":return XS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Yv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Js=!1;function qS(n,e){switch(n){case"compositionend":return Yv(e);case"keypress":return e.which!==32?null:(Bm=!0,zm);case"textInput":return n=e.data,n===zm&&Bm?null:n;default:return null}}function $S(n,e){if(Js)return n==="compositionend"||!lp&&Xv(n,e)?(n=Vv(),du=sp=Cr=null,Js=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Wv&&e.locale!=="ko"?null:e.data;default:return null}}var KS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function km(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!KS[n.type]:e==="textarea"}function qv(n,e,t,i){Ev(i),e=Bu(e,"onChange"),0<e.length&&(t=new op("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var va=null,Da=null;function ZS(n){r_(n,0)}function gc(n){var e=eo(n);if(vv(e))return n}function JS(n,e){if(n==="change")return e}var $v=!1;if(ar){var Wc;if(ar){var Xc="oninput"in document;if(!Xc){var Hm=document.createElement("div");Hm.setAttribute("oninput","return;"),Xc=typeof Hm.oninput=="function"}Wc=Xc}else Wc=!1;$v=Wc&&(!document.documentMode||9<document.documentMode)}function Gm(){va&&(va.detachEvent("onpropertychange",Kv),Da=va=null)}function Kv(n){if(n.propertyName==="value"&&gc(Da)){var e=[];qv(e,Da,n,ep(n)),Rv(ZS,e)}}function QS(n,e,t){n==="focusin"?(Gm(),va=e,Da=t,va.attachEvent("onpropertychange",Kv)):n==="focusout"&&Gm()}function jS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return gc(Da)}function eM(n,e){if(n==="click")return gc(e)}function tM(n,e){if(n==="input"||n==="change")return gc(e)}function nM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ni=typeof Object.is=="function"?Object.is:nM;function Ua(n,e){if(Ni(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!nh.call(e,r)||!Ni(n[r],e[r]))return!1}return!0}function Vm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Wm(n,e){var t=Vm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Vm(t)}}function Zv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Zv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Jv(){for(var n=window,e=Nu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Nu(n.document)}return e}function up(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function iM(n){var e=Jv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Zv(t.ownerDocument.documentElement,t)){if(i!==null&&up(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Wm(t,s);var o=Wm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var rM=ar&&"documentMode"in document&&11>=document.documentMode,Qs=null,Sh=null,_a=null,Mh=!1;function Xm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Mh||Qs==null||Qs!==Nu(i)||(i=Qs,"selectionStart"in i&&up(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),_a&&Ua(_a,i)||(_a=i,i=Bu(Sh,"onSelect"),0<i.length&&(e=new op("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Qs)))}function vl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var js={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionend:vl("Transition","TransitionEnd")},Yc={},Qv={};ar&&(Qv=document.createElement("div").style,"AnimationEvent"in window||(delete js.animationend.animation,delete js.animationiteration.animation,delete js.animationstart.animation),"TransitionEvent"in window||delete js.transitionend.transition);function vc(n){if(Yc[n])return Yc[n];if(!js[n])return n;var e=js[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Qv)return Yc[n]=e[t];return n}var jv=vc("animationend"),e_=vc("animationiteration"),t_=vc("animationstart"),n_=vc("transitionend"),i_=new Map,Ym="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wr(n,e){i_.set(n,e),Ss(e,[n])}for(var qc=0;qc<Ym.length;qc++){var $c=Ym[qc],sM=$c.toLowerCase(),oM=$c[0].toUpperCase()+$c.slice(1);Wr(sM,"on"+oM)}Wr(jv,"onAnimationEnd");Wr(e_,"onAnimationIteration");Wr(t_,"onAnimationStart");Wr("dblclick","onDoubleClick");Wr("focusin","onFocus");Wr("focusout","onBlur");Wr(n_,"onTransitionEnd");vo("onMouseEnter",["mouseout","mouseover"]);vo("onMouseLeave",["mouseout","mouseover"]);vo("onPointerEnter",["pointerout","pointerover"]);vo("onPointerLeave",["pointerout","pointerover"]);Ss("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ss("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ss("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ss("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aM=new Set("cancel close invalid load scroll toggle".split(" ").concat(oa));function qm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,sS(i,e,void 0,n),n.currentTarget=null}function r_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;qm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;qm(r,a,u),s=l}}}if(Du)throw n=vh,Du=!1,vh=null,n}function It(n,e){var t=e[Ch];t===void 0&&(t=e[Ch]=new Set);var i=n+"__bubble";t.has(i)||(s_(e,n,2,!1),t.add(i))}function Kc(n,e,t){var i=0;e&&(i|=4),s_(t,n,i,e)}var _l="_reactListening"+Math.random().toString(36).slice(2);function Fa(n){if(!n[_l]){n[_l]=!0,hv.forEach(function(t){t!=="selectionchange"&&(aM.has(t)||Kc(t,!1,n),Kc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[_l]||(e[_l]=!0,Kc("selectionchange",!1,e))}}function s_(n,e,t,i){switch(Gv(e)){case 1:var r=SS;break;case 4:r=MS;break;default:r=rp}t=r.bind(null,e,t,n),r=void 0,!gh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Zc(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=os(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Rv(function(){var u=s,f=ep(t),d=[];e:{var h=i_.get(n);if(h!==void 0){var m=op,v=n;switch(n){case"keypress":if(pu(t)===0)break e;case"keydown":case"keyup":m=OS;break;case"focusin":v="focus",m=Vc;break;case"focusout":v="blur",m=Vc;break;case"beforeblur":case"afterblur":m=Vc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=TS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=kS;break;case jv:case e_:case t_:m=RS;break;case n_:m=GS;break;case"scroll":m=wS;break;case"wheel":m=WS;break;case"copy":case"cut":case"paste":m=PS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Om}var S=(e&4)!==0,p=!S&&n==="scroll",c=S?h!==null?h+"Capture":null:h;S=[];for(var g=u,x;g!==null;){x=g;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,c!==null&&(y=Pa(g,c),y!=null&&S.push(Oa(g,y,x)))),p)break;g=g.return}0<S.length&&(h=new m(h,v,null,t,f),d.push({event:h,listeners:S}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",m=n==="mouseout"||n==="pointerout",h&&t!==ph&&(v=t.relatedTarget||t.fromElement)&&(os(v)||v[lr]))break e;if((m||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,m?(v=t.relatedTarget||t.toElement,m=u,v=v?os(v):null,v!==null&&(p=Ms(v),v!==p||v.tag!==5&&v.tag!==6)&&(v=null)):(m=null,v=u),m!==v)){if(S=Um,y="onMouseLeave",c="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(S=Om,y="onPointerLeave",c="onPointerEnter",g="pointer"),p=m==null?h:eo(m),x=v==null?h:eo(v),h=new S(y,g+"leave",m,t,f),h.target=p,h.relatedTarget=x,y=null,os(f)===u&&(S=new S(c,g+"enter",v,t,f),S.target=x,S.relatedTarget=p,y=S),p=y,m&&v)t:{for(S=m,c=v,g=0,x=S;x;x=Ps(x))g++;for(x=0,y=c;y;y=Ps(y))x++;for(;0<g-x;)S=Ps(S),g--;for(;0<x-g;)c=Ps(c),x--;for(;g--;){if(S===c||c!==null&&S===c.alternate)break t;S=Ps(S),c=Ps(c)}S=null}else S=null;m!==null&&$m(d,h,m,S,!1),v!==null&&p!==null&&$m(d,p,v,S,!0)}}e:{if(h=u?eo(u):window,m=h.nodeName&&h.nodeName.toLowerCase(),m==="select"||m==="input"&&h.type==="file")var A=JS;else if(km(h))if($v)A=tM;else{A=jS;var E=QS}else(m=h.nodeName)&&m.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(A=eM);if(A&&(A=A(n,u))){qv(d,A,t,f);break e}E&&E(n,h,u),n==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&uh(h,"number",h.value)}switch(E=u?eo(u):window,n){case"focusin":(km(E)||E.contentEditable==="true")&&(Qs=E,Sh=u,_a=null);break;case"focusout":_a=Sh=Qs=null;break;case"mousedown":Mh=!0;break;case"contextmenu":case"mouseup":case"dragend":Mh=!1,Xm(d,t,f);break;case"selectionchange":if(rM)break;case"keydown":case"keyup":Xm(d,t,f)}var _;if(lp)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Js?Xv(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(Wv&&t.locale!=="ko"&&(Js||M!=="onCompositionStart"?M==="onCompositionEnd"&&Js&&(_=Vv()):(Cr=f,sp="value"in Cr?Cr.value:Cr.textContent,Js=!0)),E=Bu(u,M),0<E.length&&(M=new Fm(M,n,null,t,f),d.push({event:M,listeners:E}),_?M.data=_:(_=Yv(t),_!==null&&(M.data=_)))),(_=YS?qS(n,t):$S(n,t))&&(u=Bu(u,"onBeforeInput"),0<u.length&&(f=new Fm("onBeforeInput","beforeinput",null,t,f),d.push({event:f,listeners:u}),f.data=_))}r_(d,e)})}function Oa(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Bu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Pa(n,t),s!=null&&i.unshift(Oa(n,s,r)),s=Pa(n,e),s!=null&&i.push(Oa(n,s,r))),n=n.return}return i}function Ps(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function $m(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Pa(t,s),l!=null&&o.unshift(Oa(t,l,a))):r||(l=Pa(t,s),l!=null&&o.push(Oa(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var lM=/\r\n?/g,uM=/\u0000|\uFFFD/g;function Km(n){return(typeof n=="string"?n:""+n).replace(lM,`
`).replace(uM,"")}function xl(n,e,t){if(e=Km(e),Km(n)!==e&&t)throw Error(_e(425))}function ku(){}var wh=null,Eh=null;function Th(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ah=typeof setTimeout=="function"?setTimeout:void 0,cM=typeof clearTimeout=="function"?clearTimeout:void 0,Zm=typeof Promise=="function"?Promise:void 0,fM=typeof queueMicrotask=="function"?queueMicrotask:typeof Zm<"u"?function(n){return Zm.resolve(null).then(n).catch(hM)}:Ah;function hM(n){setTimeout(function(){throw n})}function Jc(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ia(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ia(e)}function Fr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Jm(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Io=Math.random().toString(36).slice(2),Bi="__reactFiber$"+Io,za="__reactProps$"+Io,lr="__reactContainer$"+Io,Ch="__reactEvents$"+Io,dM="__reactListeners$"+Io,pM="__reactHandles$"+Io;function os(n){var e=n[Bi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[lr]||t[Bi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Jm(n);n!==null;){if(t=n[Bi])return t;n=Jm(n)}return e}n=t,t=n.parentNode}return null}function il(n){return n=n[Bi]||n[lr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function eo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(_e(33))}function _c(n){return n[za]||null}var Rh=[],to=-1;function Xr(n){return{current:n}}function Dt(n){0>to||(n.current=Rh[to],Rh[to]=null,to--)}function Nt(n,e){to++,Rh[to]=n.current,n.current=e}var Gr={},Ln=Xr(Gr),Kn=Xr(!1),ds=Gr;function _o(n,e){var t=n.type.contextTypes;if(!t)return Gr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Zn(n){return n=n.childContextTypes,n!=null}function Hu(){Dt(Kn),Dt(Ln)}function Qm(n,e,t){if(Ln.current!==Gr)throw Error(_e(168));Nt(Ln,e),Nt(Kn,t)}function o_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,Qy(n)||"Unknown",r));return Xt({},t,i)}function Gu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Gr,ds=Ln.current,Nt(Ln,n),Nt(Kn,Kn.current),!0}function jm(n,e,t){var i=n.stateNode;if(!i)throw Error(_e(169));t?(n=o_(n,e,ds),i.__reactInternalMemoizedMergedChildContext=n,Dt(Kn),Dt(Ln),Nt(Ln,n)):Dt(Kn),Nt(Kn,t)}var Qi=null,xc=!1,Qc=!1;function a_(n){Qi===null?Qi=[n]:Qi.push(n)}function mM(n){xc=!0,a_(n)}function Yr(){if(!Qc&&Qi!==null){Qc=!0;var n=0,e=Ct;try{var t=Qi;for(Ct=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Qi=null,xc=!1}catch(r){throw Qi!==null&&(Qi=Qi.slice(n+1)),Nv(tp,Yr),r}finally{Ct=e,Qc=!1}}return null}var no=[],io=0,Vu=null,Wu=0,ci=[],fi=0,ps=null,tr=1,nr="";function rs(n,e){no[io++]=Wu,no[io++]=Vu,Vu=n,Wu=e}function l_(n,e,t){ci[fi++]=tr,ci[fi++]=nr,ci[fi++]=ps,ps=n;var i=tr;n=nr;var r=32-Pi(i)-1;i&=~(1<<r),t+=1;var s=32-Pi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,tr=1<<32-Pi(e)+r|t<<r|i,nr=s+n}else tr=1<<s|t<<r|i,nr=n}function cp(n){n.return!==null&&(rs(n,1),l_(n,1,0))}function fp(n){for(;n===Vu;)Vu=no[--io],no[io]=null,Wu=no[--io],no[io]=null;for(;n===ps;)ps=ci[--fi],ci[fi]=null,nr=ci[--fi],ci[fi]=null,tr=ci[--fi],ci[fi]=null}var si=null,ri=null,zt=!1,Ai=null;function u_(n,e){var t=di(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function e0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,si=n,ri=Fr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,si=n,ri=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ps!==null?{id:tr,overflow:nr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=di(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,si=n,ri=null,!0):!1;default:return!1}}function bh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ph(n){if(zt){var e=ri;if(e){var t=e;if(!e0(n,e)){if(bh(n))throw Error(_e(418));e=Fr(t.nextSibling);var i=si;e&&e0(n,e)?u_(i,t):(n.flags=n.flags&-4097|2,zt=!1,si=n)}}else{if(bh(n))throw Error(_e(418));n.flags=n.flags&-4097|2,zt=!1,si=n}}}function t0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;si=n}function yl(n){if(n!==si)return!1;if(!zt)return t0(n),zt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Th(n.type,n.memoizedProps)),e&&(e=ri)){if(bh(n))throw c_(),Error(_e(418));for(;e;)u_(n,e),e=Fr(e.nextSibling)}if(t0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(_e(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ri=Fr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ri=null}}else ri=si?Fr(n.stateNode.nextSibling):null;return!0}function c_(){for(var n=ri;n;)n=Fr(n.nextSibling)}function xo(){ri=si=null,zt=!1}function hp(n){Ai===null?Ai=[n]:Ai.push(n)}var gM=hr.ReactCurrentBatchConfig;function Go(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(_e(309));var i=t.stateNode}if(!i)throw Error(_e(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(_e(284));if(!t._owner)throw Error(_e(290,n))}return n}function Sl(n,e){throw n=Object.prototype.toString.call(e),Error(_e(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function n0(n){var e=n._init;return e(n._payload)}function f_(n){function e(c,g){if(n){var x=c.deletions;x===null?(c.deletions=[g],c.flags|=16):x.push(g)}}function t(c,g){if(!n)return null;for(;g!==null;)e(c,g),g=g.sibling;return null}function i(c,g){for(c=new Map;g!==null;)g.key!==null?c.set(g.key,g):c.set(g.index,g),g=g.sibling;return c}function r(c,g){return c=kr(c,g),c.index=0,c.sibling=null,c}function s(c,g,x){return c.index=x,n?(x=c.alternate,x!==null?(x=x.index,x<g?(c.flags|=2,g):x):(c.flags|=2,g)):(c.flags|=1048576,g)}function o(c){return n&&c.alternate===null&&(c.flags|=2),c}function a(c,g,x,y){return g===null||g.tag!==6?(g=of(x,c.mode,y),g.return=c,g):(g=r(g,x),g.return=c,g)}function l(c,g,x,y){var A=x.type;return A===Zs?f(c,g,x.props.children,y,x.key):g!==null&&(g.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Sr&&n0(A)===g.type)?(y=r(g,x.props),y.ref=Go(c,g,x),y.return=c,y):(y=Su(x.type,x.key,x.props,null,c.mode,y),y.ref=Go(c,g,x),y.return=c,y)}function u(c,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=af(x,c.mode,y),g.return=c,g):(g=r(g,x.children||[]),g.return=c,g)}function f(c,g,x,y,A){return g===null||g.tag!==7?(g=cs(x,c.mode,y,A),g.return=c,g):(g=r(g,x),g.return=c,g)}function d(c,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=of(""+g,c.mode,x),g.return=c,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case cl:return x=Su(g.type,g.key,g.props,null,c.mode,x),x.ref=Go(c,null,g),x.return=c,x;case Ks:return g=af(g,c.mode,x),g.return=c,g;case Sr:var y=g._init;return d(c,y(g._payload),x)}if(ra(g)||Oo(g))return g=cs(g,c.mode,x,null),g.return=c,g;Sl(c,g)}return null}function h(c,g,x,y){var A=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return A!==null?null:a(c,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case cl:return x.key===A?l(c,g,x,y):null;case Ks:return x.key===A?u(c,g,x,y):null;case Sr:return A=x._init,h(c,g,A(x._payload),y)}if(ra(x)||Oo(x))return A!==null?null:f(c,g,x,y,null);Sl(c,x)}return null}function m(c,g,x,y,A){if(typeof y=="string"&&y!==""||typeof y=="number")return c=c.get(x)||null,a(g,c,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case cl:return c=c.get(y.key===null?x:y.key)||null,l(g,c,y,A);case Ks:return c=c.get(y.key===null?x:y.key)||null,u(g,c,y,A);case Sr:var E=y._init;return m(c,g,x,E(y._payload),A)}if(ra(y)||Oo(y))return c=c.get(x)||null,f(g,c,y,A,null);Sl(g,y)}return null}function v(c,g,x,y){for(var A=null,E=null,_=g,M=g=0,P=null;_!==null&&M<x.length;M++){_.index>M?(P=_,_=null):P=_.sibling;var b=h(c,_,x[M],y);if(b===null){_===null&&(_=P);break}n&&_&&b.alternate===null&&e(c,_),g=s(b,g,M),E===null?A=b:E.sibling=b,E=b,_=P}if(M===x.length)return t(c,_),zt&&rs(c,M),A;if(_===null){for(;M<x.length;M++)_=d(c,x[M],y),_!==null&&(g=s(_,g,M),E===null?A=_:E.sibling=_,E=_);return zt&&rs(c,M),A}for(_=i(c,_);M<x.length;M++)P=m(_,c,M,x[M],y),P!==null&&(n&&P.alternate!==null&&_.delete(P.key===null?M:P.key),g=s(P,g,M),E===null?A=P:E.sibling=P,E=P);return n&&_.forEach(function(O){return e(c,O)}),zt&&rs(c,M),A}function S(c,g,x,y){var A=Oo(x);if(typeof A!="function")throw Error(_e(150));if(x=A.call(x),x==null)throw Error(_e(151));for(var E=A=null,_=g,M=g=0,P=null,b=x.next();_!==null&&!b.done;M++,b=x.next()){_.index>M?(P=_,_=null):P=_.sibling;var O=h(c,_,b.value,y);if(O===null){_===null&&(_=P);break}n&&_&&O.alternate===null&&e(c,_),g=s(O,g,M),E===null?A=O:E.sibling=O,E=O,_=P}if(b.done)return t(c,_),zt&&rs(c,M),A;if(_===null){for(;!b.done;M++,b=x.next())b=d(c,b.value,y),b!==null&&(g=s(b,g,M),E===null?A=b:E.sibling=b,E=b);return zt&&rs(c,M),A}for(_=i(c,_);!b.done;M++,b=x.next())b=m(_,c,M,b.value,y),b!==null&&(n&&b.alternate!==null&&_.delete(b.key===null?M:b.key),g=s(b,g,M),E===null?A=b:E.sibling=b,E=b);return n&&_.forEach(function(V){return e(c,V)}),zt&&rs(c,M),A}function p(c,g,x,y){if(typeof x=="object"&&x!==null&&x.type===Zs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case cl:e:{for(var A=x.key,E=g;E!==null;){if(E.key===A){if(A=x.type,A===Zs){if(E.tag===7){t(c,E.sibling),g=r(E,x.props.children),g.return=c,c=g;break e}}else if(E.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Sr&&n0(A)===E.type){t(c,E.sibling),g=r(E,x.props),g.ref=Go(c,E,x),g.return=c,c=g;break e}t(c,E);break}else e(c,E);E=E.sibling}x.type===Zs?(g=cs(x.props.children,c.mode,y,x.key),g.return=c,c=g):(y=Su(x.type,x.key,x.props,null,c.mode,y),y.ref=Go(c,g,x),y.return=c,c=y)}return o(c);case Ks:e:{for(E=x.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(c,g.sibling),g=r(g,x.children||[]),g.return=c,c=g;break e}else{t(c,g);break}else e(c,g);g=g.sibling}g=af(x,c.mode,y),g.return=c,c=g}return o(c);case Sr:return E=x._init,p(c,g,E(x._payload),y)}if(ra(x))return v(c,g,x,y);if(Oo(x))return S(c,g,x,y);Sl(c,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(c,g.sibling),g=r(g,x),g.return=c,c=g):(t(c,g),g=of(x,c.mode,y),g.return=c,c=g),o(c)):t(c,g)}return p}var yo=f_(!0),h_=f_(!1),Xu=Xr(null),Yu=null,ro=null,dp=null;function pp(){dp=ro=Yu=null}function mp(n){var e=Xu.current;Dt(Xu),n._currentValue=e}function Lh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function po(n,e){Yu=n,dp=ro=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Yn=!0),n.firstContext=null)}function gi(n){var e=n._currentValue;if(dp!==n)if(n={context:n,memoizedValue:e,next:null},ro===null){if(Yu===null)throw Error(_e(308));ro=n,Yu.dependencies={lanes:0,firstContext:n}}else ro=ro.next=n;return e}var as=null;function gp(n){as===null?as=[n]:as.push(n)}function d_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,gp(e)):(t.next=r.next,r.next=t),e.interleaved=t,ur(n,i)}function ur(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Mr=!1;function vp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function p_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function rr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Or(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,gt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ur(n,t)}return r=i.interleaved,r===null?(e.next=e,gp(i)):(e.next=r.next,r.next=e),i.interleaved=e,ur(n,t)}function mu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,np(n,t)}}function i0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function qu(n,e,t,i){var r=n.updateQueue;Mr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var f=n.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=u:a.next=u,f.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,f=u=l=null,a=s;do{var h=a.lane,m=a.eventTime;if((i&h)===h){f!==null&&(f=f.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=n,S=a;switch(h=e,m=t,S.tag){case 1:if(v=S.payload,typeof v=="function"){d=v.call(m,d,h);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,h=typeof v=="function"?v.call(m,d,h):v,h==null)break e;d=Xt({},d,h);break e;case 2:Mr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else m={eventTime:m,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(u=f=m,l=d):f=f.next=m,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(f===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);gs|=o,n.lanes=o,n.memoizedState=d}}function r0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var rl={},Gi=Xr(rl),Ba=Xr(rl),ka=Xr(rl);function ls(n){if(n===rl)throw Error(_e(174));return n}function _p(n,e){switch(Nt(ka,e),Nt(Ba,n),Nt(Gi,rl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:fh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=fh(e,n)}Dt(Gi),Nt(Gi,e)}function So(){Dt(Gi),Dt(Ba),Dt(ka)}function m_(n){ls(ka.current);var e=ls(Gi.current),t=fh(e,n.type);e!==t&&(Nt(Ba,n),Nt(Gi,t))}function xp(n){Ba.current===n&&(Dt(Gi),Dt(Ba))}var Ht=Xr(0);function $u(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var jc=[];function yp(){for(var n=0;n<jc.length;n++)jc[n]._workInProgressVersionPrimary=null;jc.length=0}var gu=hr.ReactCurrentDispatcher,ef=hr.ReactCurrentBatchConfig,ms=0,Wt=null,sn=null,dn=null,Ku=!1,xa=!1,Ha=0,vM=0;function Tn(){throw Error(_e(321))}function Sp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ni(n[t],e[t]))return!1;return!0}function Mp(n,e,t,i,r,s){if(ms=s,Wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,gu.current=n===null||n.memoizedState===null?SM:MM,n=t(i,r),xa){s=0;do{if(xa=!1,Ha=0,25<=s)throw Error(_e(301));s+=1,dn=sn=null,e.updateQueue=null,gu.current=wM,n=t(i,r)}while(xa)}if(gu.current=Zu,e=sn!==null&&sn.next!==null,ms=0,dn=sn=Wt=null,Ku=!1,e)throw Error(_e(300));return n}function wp(){var n=Ha!==0;return Ha=0,n}function Fi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?Wt.memoizedState=dn=n:dn=dn.next=n,dn}function vi(){if(sn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=sn.next;var e=dn===null?Wt.memoizedState:dn.next;if(e!==null)dn=e,sn=n;else{if(n===null)throw Error(_e(310));sn=n,n={memoizedState:sn.memoizedState,baseState:sn.baseState,baseQueue:sn.baseQueue,queue:sn.queue,next:null},dn===null?Wt.memoizedState=dn=n:dn=dn.next=n}return dn}function Ga(n,e){return typeof e=="function"?e(n):e}function tf(n){var e=vi(),t=e.queue;if(t===null)throw Error(_e(311));t.lastRenderedReducer=n;var i=sn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var f=u.lane;if((ms&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Wt.lanes|=f,gs|=f}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ni(i,e.memoizedState)||(Yn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Wt.lanes|=s,gs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function nf(n){var e=vi(),t=e.queue;if(t===null)throw Error(_e(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ni(s,e.memoizedState)||(Yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function g_(){}function v_(n,e){var t=Wt,i=vi(),r=e(),s=!Ni(i.memoizedState,r);if(s&&(i.memoizedState=r,Yn=!0),i=i.queue,Ep(y_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||dn!==null&&dn.memoizedState.tag&1){if(t.flags|=2048,Va(9,x_.bind(null,t,i,r,e),void 0,null),pn===null)throw Error(_e(349));ms&30||__(t,e,r)}return r}function __(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function x_(n,e,t,i){e.value=t,e.getSnapshot=i,S_(e)&&M_(n)}function y_(n,e,t){return t(function(){S_(e)&&M_(n)})}function S_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ni(n,t)}catch{return!0}}function M_(n){var e=ur(n,1);e!==null&&Li(e,n,1,-1)}function s0(n){var e=Fi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:n},e.queue=n,n=n.dispatch=yM.bind(null,Wt,n),[e.memoizedState,n]}function Va(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function w_(){return vi().memoizedState}function vu(n,e,t,i){var r=Fi();Wt.flags|=n,r.memoizedState=Va(1|e,t,void 0,i===void 0?null:i)}function yc(n,e,t,i){var r=vi();i=i===void 0?null:i;var s=void 0;if(sn!==null){var o=sn.memoizedState;if(s=o.destroy,i!==null&&Sp(i,o.deps)){r.memoizedState=Va(e,t,s,i);return}}Wt.flags|=n,r.memoizedState=Va(1|e,t,s,i)}function o0(n,e){return vu(8390656,8,n,e)}function Ep(n,e){return yc(2048,8,n,e)}function E_(n,e){return yc(4,2,n,e)}function T_(n,e){return yc(4,4,n,e)}function A_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function C_(n,e,t){return t=t!=null?t.concat([n]):null,yc(4,4,A_.bind(null,e,n),t)}function Tp(){}function R_(n,e){var t=vi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Sp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function b_(n,e){var t=vi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Sp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function P_(n,e,t){return ms&21?(Ni(t,e)||(t=Uv(),Wt.lanes|=t,gs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Yn=!0),n.memoizedState=t)}function _M(n,e){var t=Ct;Ct=t!==0&&4>t?t:4,n(!0);var i=ef.transition;ef.transition={};try{n(!1),e()}finally{Ct=t,ef.transition=i}}function L_(){return vi().memoizedState}function xM(n,e,t){var i=Br(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},N_(n))I_(e,t);else if(t=d_(n,e,t,i),t!==null){var r=Bn();Li(t,n,i,r),D_(t,e,i)}}function yM(n,e,t){var i=Br(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(N_(n))I_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ni(a,o)){var l=e.interleaved;l===null?(r.next=r,gp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=d_(n,e,r,i),t!==null&&(r=Bn(),Li(t,n,i,r),D_(t,e,i))}}function N_(n){var e=n.alternate;return n===Wt||e!==null&&e===Wt}function I_(n,e){xa=Ku=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function D_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,np(n,t)}}var Zu={readContext:gi,useCallback:Tn,useContext:Tn,useEffect:Tn,useImperativeHandle:Tn,useInsertionEffect:Tn,useLayoutEffect:Tn,useMemo:Tn,useReducer:Tn,useRef:Tn,useState:Tn,useDebugValue:Tn,useDeferredValue:Tn,useTransition:Tn,useMutableSource:Tn,useSyncExternalStore:Tn,useId:Tn,unstable_isNewReconciler:!1},SM={readContext:gi,useCallback:function(n,e){return Fi().memoizedState=[n,e===void 0?null:e],n},useContext:gi,useEffect:o0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,vu(4194308,4,A_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return vu(4194308,4,n,e)},useInsertionEffect:function(n,e){return vu(4,2,n,e)},useMemo:function(n,e){var t=Fi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Fi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=xM.bind(null,Wt,n),[i.memoizedState,n]},useRef:function(n){var e=Fi();return n={current:n},e.memoizedState=n},useState:s0,useDebugValue:Tp,useDeferredValue:function(n){return Fi().memoizedState=n},useTransition:function(){var n=s0(!1),e=n[0];return n=_M.bind(null,n[1]),Fi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Wt,r=Fi();if(zt){if(t===void 0)throw Error(_e(407));t=t()}else{if(t=e(),pn===null)throw Error(_e(349));ms&30||__(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,o0(y_.bind(null,i,s,n),[n]),i.flags|=2048,Va(9,x_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Fi(),e=pn.identifierPrefix;if(zt){var t=nr,i=tr;t=(i&~(1<<32-Pi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ha++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=vM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},MM={readContext:gi,useCallback:R_,useContext:gi,useEffect:Ep,useImperativeHandle:C_,useInsertionEffect:E_,useLayoutEffect:T_,useMemo:b_,useReducer:tf,useRef:w_,useState:function(){return tf(Ga)},useDebugValue:Tp,useDeferredValue:function(n){var e=vi();return P_(e,sn.memoizedState,n)},useTransition:function(){var n=tf(Ga)[0],e=vi().memoizedState;return[n,e]},useMutableSource:g_,useSyncExternalStore:v_,useId:L_,unstable_isNewReconciler:!1},wM={readContext:gi,useCallback:R_,useContext:gi,useEffect:Ep,useImperativeHandle:C_,useInsertionEffect:E_,useLayoutEffect:T_,useMemo:b_,useReducer:nf,useRef:w_,useState:function(){return nf(Ga)},useDebugValue:Tp,useDeferredValue:function(n){var e=vi();return sn===null?e.memoizedState=n:P_(e,sn.memoizedState,n)},useTransition:function(){var n=nf(Ga)[0],e=vi().memoizedState;return[n,e]},useMutableSource:g_,useSyncExternalStore:v_,useId:L_,unstable_isNewReconciler:!1};function Ei(n,e){if(n&&n.defaultProps){e=Xt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Nh(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Xt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Sc={isMounted:function(n){return(n=n._reactInternals)?Ms(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Bn(),r=Br(n),s=rr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Or(n,s,r),e!==null&&(Li(e,n,r,i),mu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Bn(),r=Br(n),s=rr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Or(n,s,r),e!==null&&(Li(e,n,r,i),mu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Bn(),i=Br(n),r=rr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Or(n,r,i),e!==null&&(Li(e,n,i,t),mu(e,n,i))}};function a0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ua(t,i)||!Ua(r,s):!0}function U_(n,e,t){var i=!1,r=Gr,s=e.contextType;return typeof s=="object"&&s!==null?s=gi(s):(r=Zn(e)?ds:Ln.current,i=e.contextTypes,s=(i=i!=null)?_o(n,r):Gr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Sc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function l0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Sc.enqueueReplaceState(e,e.state,null)}function Ih(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},vp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=gi(s):(s=Zn(e)?ds:Ln.current,r.context=_o(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Nh(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Sc.enqueueReplaceState(r,r.state,null),qu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Mo(n,e){try{var t="",i=e;do t+=Jy(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function rf(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Dh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var EM=typeof WeakMap=="function"?WeakMap:Map;function F_(n,e,t){t=rr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Qu||(Qu=!0,Wh=i),Dh(n,e)},t}function O_(n,e,t){t=rr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Dh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Dh(n,e),typeof i!="function"&&(zr===null?zr=new Set([this]):zr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function u0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new EM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=zM.bind(null,n,e,t),e.then(n,n))}function c0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function f0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=rr(-1,1),e.tag=2,Or(t,e,1))),t.lanes|=1),n)}var TM=hr.ReactCurrentOwner,Yn=!1;function On(n,e,t,i){e.child=n===null?h_(e,null,t,i):yo(e,n.child,t,i)}function h0(n,e,t,i,r){t=t.render;var s=e.ref;return po(e,r),i=Mp(n,e,t,i,s,r),t=wp(),n!==null&&!Yn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,cr(n,e,r)):(zt&&t&&cp(e),e.flags|=1,On(n,e,i,r),e.child)}function d0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Ip(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,z_(n,e,s,i,r)):(n=Su(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ua,t(o,i)&&n.ref===e.ref)return cr(n,e,r)}return e.flags|=1,n=kr(s,i),n.ref=e.ref,n.return=e,e.child=n}function z_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ua(s,i)&&n.ref===e.ref)if(Yn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Yn=!0);else return e.lanes=n.lanes,cr(n,e,r)}return Uh(n,e,t,i,r)}function B_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Nt(oo,ti),ti|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Nt(oo,ti),ti|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Nt(oo,ti),ti|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Nt(oo,ti),ti|=i;return On(n,e,r,t),e.child}function k_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Uh(n,e,t,i,r){var s=Zn(t)?ds:Ln.current;return s=_o(e,s),po(e,r),t=Mp(n,e,t,i,s,r),i=wp(),n!==null&&!Yn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,cr(n,e,r)):(zt&&i&&cp(e),e.flags|=1,On(n,e,t,r),e.child)}function p0(n,e,t,i,r){if(Zn(t)){var s=!0;Gu(e)}else s=!1;if(po(e,r),e.stateNode===null)_u(n,e),U_(e,t,i),Ih(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=gi(u):(u=Zn(t)?ds:Ln.current,u=_o(e,u));var f=t.getDerivedStateFromProps,d=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&l0(e,o,i,u),Mr=!1;var h=e.memoizedState;o.state=h,qu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Kn.current||Mr?(typeof f=="function"&&(Nh(e,t,f,i),l=e.memoizedState),(a=Mr||a0(e,t,a,i,h,l,u))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,p_(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ei(e.type,a),o.props=u,d=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=gi(l):(l=Zn(t)?ds:Ln.current,l=_o(e,l));var m=t.getDerivedStateFromProps;(f=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||h!==l)&&l0(e,o,i,l),Mr=!1,h=e.memoizedState,o.state=h,qu(e,i,o,r);var v=e.memoizedState;a!==d||h!==v||Kn.current||Mr?(typeof m=="function"&&(Nh(e,t,m,i),v=e.memoizedState),(u=Mr||a0(e,t,u,i,h,v,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return Fh(n,e,t,i,s,r)}function Fh(n,e,t,i,r,s){k_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&jm(e,t,!1),cr(n,e,s);i=e.stateNode,TM.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=yo(e,n.child,null,s),e.child=yo(e,null,a,s)):On(n,e,a,s),e.memoizedState=i.state,r&&jm(e,t,!0),e.child}function H_(n){var e=n.stateNode;e.pendingContext?Qm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Qm(n,e.context,!1),_p(n,e.containerInfo)}function m0(n,e,t,i,r){return xo(),hp(r),e.flags|=256,On(n,e,t,i),e.child}var Oh={dehydrated:null,treeContext:null,retryLane:0};function zh(n){return{baseLanes:n,cachePool:null,transitions:null}}function G_(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Nt(Ht,r&1),n===null)return Ph(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Ec(o,i,0,null),n=cs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=zh(t),e.memoizedState=Oh,n):Ap(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return AM(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=kr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=kr(a,s):(s=cs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?zh(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Oh,i}return s=n.child,n=s.sibling,i=kr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Ap(n,e){return e=Ec({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Ml(n,e,t,i){return i!==null&&hp(i),yo(e,n.child,null,t),n=Ap(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function AM(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=rf(Error(_e(422))),Ml(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ec({mode:"visible",children:i.children},r,0,null),s=cs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&yo(e,n.child,null,o),e.child.memoizedState=zh(o),e.memoizedState=Oh,s);if(!(e.mode&1))return Ml(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(_e(419)),i=rf(s,i,void 0),Ml(n,e,o,i)}if(a=(o&n.childLanes)!==0,Yn||a){if(i=pn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ur(n,r),Li(i,n,r,-1))}return Np(),i=rf(Error(_e(421))),Ml(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=BM.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ri=Fr(r.nextSibling),si=e,zt=!0,Ai=null,n!==null&&(ci[fi++]=tr,ci[fi++]=nr,ci[fi++]=ps,tr=n.id,nr=n.overflow,ps=e),e=Ap(e,i.children),e.flags|=4096,e)}function g0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Lh(n.return,e,t)}function sf(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function V_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(On(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&g0(n,t,e);else if(n.tag===19)g0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Nt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&$u(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),sf(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&$u(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}sf(e,!0,t,null,s);break;case"together":sf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function _u(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function cr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),gs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(_e(153));if(e.child!==null){for(n=e.child,t=kr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=kr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function CM(n,e,t){switch(e.tag){case 3:H_(e),xo();break;case 5:m_(e);break;case 1:Zn(e.type)&&Gu(e);break;case 4:_p(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Nt(Xu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Nt(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?G_(n,e,t):(Nt(Ht,Ht.current&1),n=cr(n,e,t),n!==null?n.sibling:null);Nt(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return V_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Nt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,B_(n,e,t)}return cr(n,e,t)}var W_,Bh,X_,Y_;W_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Bh=function(){};X_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ls(Gi.current);var s=null;switch(t){case"input":r=ah(n,r),i=ah(n,i),s=[];break;case"select":r=Xt({},r,{value:void 0}),i=Xt({},i,{value:void 0}),s=[];break;case"textarea":r=ch(n,r),i=ch(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=ku)}hh(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ra.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ra.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&It("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Y_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Vo(n,e){if(!zt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function An(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function RM(n,e,t){var i=e.pendingProps;switch(fp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return An(e),null;case 1:return Zn(e.type)&&Hu(),An(e),null;case 3:return i=e.stateNode,So(),Dt(Kn),Dt(Ln),yp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(yl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ai!==null&&(qh(Ai),Ai=null))),Bh(n,e),An(e),null;case 5:xp(e);var r=ls(ka.current);if(t=e.type,n!==null&&e.stateNode!=null)X_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return An(e),null}if(n=ls(Gi.current),yl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Bi]=e,i[za]=s,n=(e.mode&1)!==0,t){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(r=0;r<oa.length;r++)It(oa[r],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":Tm(i,s),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},It("invalid",i);break;case"textarea":Cm(i,s),It("invalid",i)}hh(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&xl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&xl(i.textContent,a,n),r=["children",""+a]):Ra.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&It("scroll",i)}switch(t){case"input":fl(i),Am(i,s,!0);break;case"textarea":fl(i),Rm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ku)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=yv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Bi]=e,n[za]=i,W_(n,e,!1,!1),e.stateNode=n;e:{switch(o=dh(t,i),t){case"dialog":It("cancel",n),It("close",n),r=i;break;case"iframe":case"object":case"embed":It("load",n),r=i;break;case"video":case"audio":for(r=0;r<oa.length;r++)It(oa[r],n);r=i;break;case"source":It("error",n),r=i;break;case"img":case"image":case"link":It("error",n),It("load",n),r=i;break;case"details":It("toggle",n),r=i;break;case"input":Tm(n,i),r=ah(n,i),It("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Xt({},i,{value:void 0}),It("invalid",n);break;case"textarea":Cm(n,i),r=ch(n,i),It("invalid",n);break;default:r=i}hh(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?wv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Sv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&ba(n,l):typeof l=="number"&&ba(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ra.hasOwnProperty(s)?l!=null&&s==="onScroll"&&It("scroll",n):l!=null&&Zd(n,s,l,o))}switch(t){case"input":fl(n),Am(n,i,!1);break;case"textarea":fl(n),Rm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Hr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?uo(n,!!i.multiple,s,!1):i.defaultValue!=null&&uo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=ku)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return An(e),null;case 6:if(n&&e.stateNode!=null)Y_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(t=ls(ka.current),ls(Gi.current),yl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Bi]=e,(s=i.nodeValue!==t)&&(n=si,n!==null))switch(n.tag){case 3:xl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&xl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Bi]=e,e.stateNode=i}return An(e),null;case 13:if(Dt(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(zt&&ri!==null&&e.mode&1&&!(e.flags&128))c_(),xo(),e.flags|=98560,s=!1;else if(s=yl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[Bi]=e}else xo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;An(e),s=!1}else Ai!==null&&(qh(Ai),Ai=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?on===0&&(on=3):Np())),e.updateQueue!==null&&(e.flags|=4),An(e),null);case 4:return So(),Bh(n,e),n===null&&Fa(e.stateNode.containerInfo),An(e),null;case 10:return mp(e.type._context),An(e),null;case 17:return Zn(e.type)&&Hu(),An(e),null;case 19:if(Dt(Ht),s=e.memoizedState,s===null)return An(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Vo(s,!1);else{if(on!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=$u(n),o!==null){for(e.flags|=128,Vo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Nt(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&Jt()>wo&&(e.flags|=128,i=!0,Vo(s,!1),e.lanes=4194304)}else{if(!i)if(n=$u(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Vo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!zt)return An(e),null}else 2*Jt()-s.renderingStartTime>wo&&t!==1073741824&&(e.flags|=128,i=!0,Vo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,t=Ht.current,Nt(Ht,i?t&1|2:t&1),e):(An(e),null);case 22:case 23:return Lp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ti&1073741824&&(An(e),e.subtreeFlags&6&&(e.flags|=8192)):An(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function bM(n,e){switch(fp(e),e.tag){case 1:return Zn(e.type)&&Hu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return So(),Dt(Kn),Dt(Ln),yp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return xp(e),null;case 13:if(Dt(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));xo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Dt(Ht),null;case 4:return So(),null;case 10:return mp(e.type._context),null;case 22:case 23:return Lp(),null;case 24:return null;default:return null}}var wl=!1,bn=!1,PM=typeof WeakSet=="function"?WeakSet:Set,Le=null;function so(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){$t(n,e,i)}else t.current=null}function kh(n,e,t){try{t()}catch(i){$t(n,e,i)}}var v0=!1;function LM(n,e){if(wh=Ou,n=Jv(),up(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,f=0,d=n,h=null;t:for(;;){for(var m;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(m=d.firstChild)!==null;)h=d,d=m;for(;;){if(d===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++f===i&&(l=o),(m=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=m}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Eh={focusedElem:n,selectionRange:t},Ou=!1,Le=e;Le!==null;)if(e=Le,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Le=n;else for(;Le!==null;){e=Le;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var S=v.memoizedProps,p=v.memoizedState,c=e.stateNode,g=c.getSnapshotBeforeUpdate(e.elementType===e.type?S:Ei(e.type,S),p);c.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(y){$t(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Le=n;break}Le=e.return}return v=v0,v0=!1,v}function ya(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&kh(e,t,s)}r=r.next}while(r!==i)}}function Mc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Hh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function q_(n){var e=n.alternate;e!==null&&(n.alternate=null,q_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Bi],delete e[za],delete e[Ch],delete e[dM],delete e[pM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function $_(n){return n.tag===5||n.tag===3||n.tag===4}function _0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||$_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ku));else if(i!==4&&(n=n.child,n!==null))for(Gh(n,e,t),n=n.sibling;n!==null;)Gh(n,e,t),n=n.sibling}function Vh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Vh(n,e,t),n=n.sibling;n!==null;)Vh(n,e,t),n=n.sibling}var vn=null,Ti=!1;function pr(n,e,t){for(t=t.child;t!==null;)K_(n,e,t),t=t.sibling}function K_(n,e,t){if(Hi&&typeof Hi.onCommitFiberUnmount=="function")try{Hi.onCommitFiberUnmount(pc,t)}catch{}switch(t.tag){case 5:bn||so(t,e);case 6:var i=vn,r=Ti;vn=null,pr(n,e,t),vn=i,Ti=r,vn!==null&&(Ti?(n=vn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):vn.removeChild(t.stateNode));break;case 18:vn!==null&&(Ti?(n=vn,t=t.stateNode,n.nodeType===8?Jc(n.parentNode,t):n.nodeType===1&&Jc(n,t),Ia(n)):Jc(vn,t.stateNode));break;case 4:i=vn,r=Ti,vn=t.stateNode.containerInfo,Ti=!0,pr(n,e,t),vn=i,Ti=r;break;case 0:case 11:case 14:case 15:if(!bn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&kh(t,e,o),r=r.next}while(r!==i)}pr(n,e,t);break;case 1:if(!bn&&(so(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){$t(t,e,a)}pr(n,e,t);break;case 21:pr(n,e,t);break;case 22:t.mode&1?(bn=(i=bn)||t.memoizedState!==null,pr(n,e,t),bn=i):pr(n,e,t);break;default:pr(n,e,t)}}function x0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new PM),e.forEach(function(i){var r=kM.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function xi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:vn=a.stateNode,Ti=!1;break e;case 3:vn=a.stateNode.containerInfo,Ti=!0;break e;case 4:vn=a.stateNode.containerInfo,Ti=!0;break e}a=a.return}if(vn===null)throw Error(_e(160));K_(s,o,r),vn=null,Ti=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){$t(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Z_(e,n),e=e.sibling}function Z_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(xi(e,n),Ii(n),i&4){try{ya(3,n,n.return),Mc(3,n)}catch(S){$t(n,n.return,S)}try{ya(5,n,n.return)}catch(S){$t(n,n.return,S)}}break;case 1:xi(e,n),Ii(n),i&512&&t!==null&&so(t,t.return);break;case 5:if(xi(e,n),Ii(n),i&512&&t!==null&&so(t,t.return),n.flags&32){var r=n.stateNode;try{ba(r,"")}catch(S){$t(n,n.return,S)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&_v(r,s),dh(a,o);var u=dh(a,s);for(o=0;o<l.length;o+=2){var f=l[o],d=l[o+1];f==="style"?wv(r,d):f==="dangerouslySetInnerHTML"?Sv(r,d):f==="children"?ba(r,d):Zd(r,f,d,u)}switch(a){case"input":lh(r,s);break;case"textarea":xv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?uo(r,!!s.multiple,m,!1):h!==!!s.multiple&&(s.defaultValue!=null?uo(r,!!s.multiple,s.defaultValue,!0):uo(r,!!s.multiple,s.multiple?[]:"",!1))}r[za]=s}catch(S){$t(n,n.return,S)}}break;case 6:if(xi(e,n),Ii(n),i&4){if(n.stateNode===null)throw Error(_e(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(S){$t(n,n.return,S)}}break;case 3:if(xi(e,n),Ii(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ia(e.containerInfo)}catch(S){$t(n,n.return,S)}break;case 4:xi(e,n),Ii(n);break;case 13:xi(e,n),Ii(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(bp=Jt())),i&4&&x0(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(bn=(u=bn)||f,xi(e,n),bn=u):xi(e,n),Ii(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!f&&n.mode&1)for(Le=n,f=n.child;f!==null;){for(d=Le=f;Le!==null;){switch(h=Le,m=h.child,h.tag){case 0:case 11:case 14:case 15:ya(4,h,h.return);break;case 1:so(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(S){$t(i,t,S)}}break;case 5:so(h,h.return);break;case 22:if(h.memoizedState!==null){S0(d);continue}}m!==null?(m.return=h,Le=m):S0(d)}f=f.sibling}e:for(f=null,d=n;;){if(d.tag===5){if(f===null){f=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Mv("display",o))}catch(S){$t(n,n.return,S)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(S){$t(n,n.return,S)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:xi(e,n),Ii(n),i&4&&x0(n);break;case 21:break;default:xi(e,n),Ii(n)}}function Ii(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if($_(t)){var i=t;break e}t=t.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ba(r,""),i.flags&=-33);var s=_0(n);Vh(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=_0(n);Gh(n,a,o);break;default:throw Error(_e(161))}}catch(l){$t(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function NM(n,e,t){Le=n,J_(n)}function J_(n,e,t){for(var i=(n.mode&1)!==0;Le!==null;){var r=Le,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||wl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||bn;a=wl;var u=bn;if(wl=o,(bn=l)&&!u)for(Le=r;Le!==null;)o=Le,l=o.child,o.tag===22&&o.memoizedState!==null?M0(r):l!==null?(l.return=o,Le=l):M0(r);for(;s!==null;)Le=s,J_(s),s=s.sibling;Le=r,wl=a,bn=u}y0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Le=s):y0(n)}}function y0(n){for(;Le!==null;){var e=Le;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:bn||Mc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!bn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ei(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&r0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}r0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&Ia(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}bn||e.flags&512&&Hh(e)}catch(h){$t(e,e.return,h)}}if(e===n){Le=null;break}if(t=e.sibling,t!==null){t.return=e.return,Le=t;break}Le=e.return}}function S0(n){for(;Le!==null;){var e=Le;if(e===n){Le=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Le=t;break}Le=e.return}}function M0(n){for(;Le!==null;){var e=Le;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Mc(4,e)}catch(l){$t(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){$t(e,r,l)}}var s=e.return;try{Hh(e)}catch(l){$t(e,s,l)}break;case 5:var o=e.return;try{Hh(e)}catch(l){$t(e,o,l)}}}catch(l){$t(e,e.return,l)}if(e===n){Le=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Le=a;break}Le=e.return}}var IM=Math.ceil,Ju=hr.ReactCurrentDispatcher,Cp=hr.ReactCurrentOwner,pi=hr.ReactCurrentBatchConfig,gt=0,pn=null,tn=null,xn=0,ti=0,oo=Xr(0),on=0,Wa=null,gs=0,wc=0,Rp=0,Sa=null,Wn=null,bp=0,wo=1/0,Ji=null,Qu=!1,Wh=null,zr=null,El=!1,Rr=null,ju=0,Ma=0,Xh=null,xu=-1,yu=0;function Bn(){return gt&6?Jt():xu!==-1?xu:xu=Jt()}function Br(n){return n.mode&1?gt&2&&xn!==0?xn&-xn:gM.transition!==null?(yu===0&&(yu=Uv()),yu):(n=Ct,n!==0||(n=window.event,n=n===void 0?16:Gv(n.type)),n):1}function Li(n,e,t,i){if(50<Ma)throw Ma=0,Xh=null,Error(_e(185));tl(n,t,i),(!(gt&2)||n!==pn)&&(n===pn&&(!(gt&2)&&(wc|=t),on===4&&Tr(n,xn)),Jn(n,i),t===1&&gt===0&&!(e.mode&1)&&(wo=Jt()+500,xc&&Yr()))}function Jn(n,e){var t=n.callbackNode;gS(n,e);var i=Fu(n,n===pn?xn:0);if(i===0)t!==null&&Lm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Lm(t),e===1)n.tag===0?mM(w0.bind(null,n)):a_(w0.bind(null,n)),fM(function(){!(gt&6)&&Yr()}),t=null;else{switch(Fv(i)){case 1:t=tp;break;case 4:t=Iv;break;case 16:t=Uu;break;case 536870912:t=Dv;break;default:t=Uu}t=sx(t,Q_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Q_(n,e){if(xu=-1,yu=0,gt&6)throw Error(_e(327));var t=n.callbackNode;if(mo()&&n.callbackNode!==t)return null;var i=Fu(n,n===pn?xn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=ec(n,i);else{e=i;var r=gt;gt|=2;var s=ex();(pn!==n||xn!==e)&&(Ji=null,wo=Jt()+500,us(n,e));do try{FM();break}catch(a){j_(n,a)}while(!0);pp(),Ju.current=s,gt=r,tn!==null?e=0:(pn=null,xn=0,e=on)}if(e!==0){if(e===2&&(r=_h(n),r!==0&&(i=r,e=Yh(n,r))),e===1)throw t=Wa,us(n,0),Tr(n,i),Jn(n,Jt()),t;if(e===6)Tr(n,i);else{if(r=n.current.alternate,!(i&30)&&!DM(r)&&(e=ec(n,i),e===2&&(s=_h(n),s!==0&&(i=s,e=Yh(n,s))),e===1))throw t=Wa,us(n,0),Tr(n,i),Jn(n,Jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:ss(n,Wn,Ji);break;case 3:if(Tr(n,i),(i&130023424)===i&&(e=bp+500-Jt(),10<e)){if(Fu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Bn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Ah(ss.bind(null,n,Wn,Ji),e);break}ss(n,Wn,Ji);break;case 4:if(Tr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Pi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*IM(i/1960))-i,10<i){n.timeoutHandle=Ah(ss.bind(null,n,Wn,Ji),i);break}ss(n,Wn,Ji);break;case 5:ss(n,Wn,Ji);break;default:throw Error(_e(329))}}}return Jn(n,Jt()),n.callbackNode===t?Q_.bind(null,n):null}function Yh(n,e){var t=Sa;return n.current.memoizedState.isDehydrated&&(us(n,e).flags|=256),n=ec(n,e),n!==2&&(e=Wn,Wn=t,e!==null&&qh(e)),n}function qh(n){Wn===null?Wn=n:Wn.push.apply(Wn,n)}function DM(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ni(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tr(n,e){for(e&=~Rp,e&=~wc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Pi(e),i=1<<t;n[t]=-1,e&=~i}}function w0(n){if(gt&6)throw Error(_e(327));mo();var e=Fu(n,0);if(!(e&1))return Jn(n,Jt()),null;var t=ec(n,e);if(n.tag!==0&&t===2){var i=_h(n);i!==0&&(e=i,t=Yh(n,i))}if(t===1)throw t=Wa,us(n,0),Tr(n,e),Jn(n,Jt()),t;if(t===6)throw Error(_e(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ss(n,Wn,Ji),Jn(n,Jt()),null}function Pp(n,e){var t=gt;gt|=1;try{return n(e)}finally{gt=t,gt===0&&(wo=Jt()+500,xc&&Yr())}}function vs(n){Rr!==null&&Rr.tag===0&&!(gt&6)&&mo();var e=gt;gt|=1;var t=pi.transition,i=Ct;try{if(pi.transition=null,Ct=1,n)return n()}finally{Ct=i,pi.transition=t,gt=e,!(gt&6)&&Yr()}}function Lp(){ti=oo.current,Dt(oo)}function us(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,cM(t)),tn!==null)for(t=tn.return;t!==null;){var i=t;switch(fp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Hu();break;case 3:So(),Dt(Kn),Dt(Ln),yp();break;case 5:xp(i);break;case 4:So();break;case 13:Dt(Ht);break;case 19:Dt(Ht);break;case 10:mp(i.type._context);break;case 22:case 23:Lp()}t=t.return}if(pn=n,tn=n=kr(n.current,null),xn=ti=e,on=0,Wa=null,Rp=wc=gs=0,Wn=Sa=null,as!==null){for(e=0;e<as.length;e++)if(t=as[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}as=null}return n}function j_(n,e){do{var t=tn;try{if(pp(),gu.current=Zu,Ku){for(var i=Wt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ku=!1}if(ms=0,dn=sn=Wt=null,xa=!1,Ha=0,Cp.current=null,t===null||t.return===null){on=1,Wa=e,tn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=xn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=a,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var m=c0(o);if(m!==null){m.flags&=-257,f0(m,o,a,s,e),m.mode&1&&u0(s,u,e),e=m,l=u;var v=e.updateQueue;if(v===null){var S=new Set;S.add(l),e.updateQueue=S}else v.add(l);break e}else{if(!(e&1)){u0(s,u,e),Np();break e}l=Error(_e(426))}}else if(zt&&a.mode&1){var p=c0(o);if(p!==null){!(p.flags&65536)&&(p.flags|=256),f0(p,o,a,s,e),hp(Mo(l,a));break e}}s=l=Mo(l,a),on!==4&&(on=2),Sa===null?Sa=[s]:Sa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var c=F_(s,l,e);i0(s,c);break e;case 1:a=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(zr===null||!zr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=O_(s,a,e);i0(s,y);break e}}s=s.return}while(s!==null)}nx(t)}catch(A){e=A,tn===t&&t!==null&&(tn=t=t.return);continue}break}while(!0)}function ex(){var n=Ju.current;return Ju.current=Zu,n===null?Zu:n}function Np(){(on===0||on===3||on===2)&&(on=4),pn===null||!(gs&268435455)&&!(wc&268435455)||Tr(pn,xn)}function ec(n,e){var t=gt;gt|=2;var i=ex();(pn!==n||xn!==e)&&(Ji=null,us(n,e));do try{UM();break}catch(r){j_(n,r)}while(!0);if(pp(),gt=t,Ju.current=i,tn!==null)throw Error(_e(261));return pn=null,xn=0,on}function UM(){for(;tn!==null;)tx(tn)}function FM(){for(;tn!==null&&!aS();)tx(tn)}function tx(n){var e=rx(n.alternate,n,ti);n.memoizedProps=n.pendingProps,e===null?nx(n):tn=e,Cp.current=null}function nx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=bM(t,e),t!==null){t.flags&=32767,tn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{on=6,tn=null;return}}else if(t=RM(t,e,ti),t!==null){tn=t;return}if(e=e.sibling,e!==null){tn=e;return}tn=e=n}while(e!==null);on===0&&(on=5)}function ss(n,e,t){var i=Ct,r=pi.transition;try{pi.transition=null,Ct=1,OM(n,e,t,i)}finally{pi.transition=r,Ct=i}return null}function OM(n,e,t,i){do mo();while(Rr!==null);if(gt&6)throw Error(_e(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(_e(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(vS(n,s),n===pn&&(tn=pn=null,xn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||El||(El=!0,sx(Uu,function(){return mo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=pi.transition,pi.transition=null;var o=Ct;Ct=1;var a=gt;gt|=4,Cp.current=null,LM(n,t),Z_(t,n),iM(Eh),Ou=!!wh,Eh=wh=null,n.current=t,NM(t),lS(),gt=a,Ct=o,pi.transition=s}else n.current=t;if(El&&(El=!1,Rr=n,ju=r),s=n.pendingLanes,s===0&&(zr=null),fS(t.stateNode),Jn(n,Jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Qu)throw Qu=!1,n=Wh,Wh=null,n;return ju&1&&n.tag!==0&&mo(),s=n.pendingLanes,s&1?n===Xh?Ma++:(Ma=0,Xh=n):Ma=0,Yr(),null}function mo(){if(Rr!==null){var n=Fv(ju),e=pi.transition,t=Ct;try{if(pi.transition=null,Ct=16>n?16:n,Rr===null)var i=!1;else{if(n=Rr,Rr=null,ju=0,gt&6)throw Error(_e(331));var r=gt;for(gt|=4,Le=n.current;Le!==null;){var s=Le,o=s.child;if(Le.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Le=u;Le!==null;){var f=Le;switch(f.tag){case 0:case 11:case 15:ya(8,f,s)}var d=f.child;if(d!==null)d.return=f,Le=d;else for(;Le!==null;){f=Le;var h=f.sibling,m=f.return;if(q_(f),f===u){Le=null;break}if(h!==null){h.return=m,Le=h;break}Le=m}}}var v=s.alternate;if(v!==null){var S=v.child;if(S!==null){v.child=null;do{var p=S.sibling;S.sibling=null,S=p}while(S!==null)}}Le=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Le=o;else e:for(;Le!==null;){if(s=Le,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ya(9,s,s.return)}var c=s.sibling;if(c!==null){c.return=s.return,Le=c;break e}Le=s.return}}var g=n.current;for(Le=g;Le!==null;){o=Le;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Le=x;else e:for(o=g;Le!==null;){if(a=Le,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Mc(9,a)}}catch(A){$t(a,a.return,A)}if(a===o){Le=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Le=y;break e}Le=a.return}}if(gt=r,Yr(),Hi&&typeof Hi.onPostCommitFiberRoot=="function")try{Hi.onPostCommitFiberRoot(pc,n)}catch{}i=!0}return i}finally{Ct=t,pi.transition=e}}return!1}function E0(n,e,t){e=Mo(t,e),e=F_(n,e,1),n=Or(n,e,1),e=Bn(),n!==null&&(tl(n,1,e),Jn(n,e))}function $t(n,e,t){if(n.tag===3)E0(n,n,t);else for(;e!==null;){if(e.tag===3){E0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(zr===null||!zr.has(i))){n=Mo(t,n),n=O_(e,n,1),e=Or(e,n,1),n=Bn(),e!==null&&(tl(e,1,n),Jn(e,n));break}}e=e.return}}function zM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Bn(),n.pingedLanes|=n.suspendedLanes&t,pn===n&&(xn&t)===t&&(on===4||on===3&&(xn&130023424)===xn&&500>Jt()-bp?us(n,0):Rp|=t),Jn(n,e)}function ix(n,e){e===0&&(n.mode&1?(e=pl,pl<<=1,!(pl&130023424)&&(pl=4194304)):e=1);var t=Bn();n=ur(n,e),n!==null&&(tl(n,e,t),Jn(n,t))}function BM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),ix(n,t)}function kM(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),ix(n,t)}var rx;rx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Kn.current)Yn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Yn=!1,CM(n,e,t);Yn=!!(n.flags&131072)}else Yn=!1,zt&&e.flags&1048576&&l_(e,Wu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;_u(n,e),n=e.pendingProps;var r=_o(e,Ln.current);po(e,t),r=Mp(null,e,i,n,r,t);var s=wp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Zn(i)?(s=!0,Gu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,vp(e),r.updater=Sc,e.stateNode=r,r._reactInternals=e,Ih(e,i,n,t),e=Fh(null,e,i,!0,s,t)):(e.tag=0,zt&&s&&cp(e),On(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(_u(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=GM(i),n=Ei(i,n),r){case 0:e=Uh(null,e,i,n,t);break e;case 1:e=p0(null,e,i,n,t);break e;case 11:e=h0(null,e,i,n,t);break e;case 14:e=d0(null,e,i,Ei(i.type,n),t);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),Uh(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),p0(n,e,i,r,t);case 3:e:{if(H_(e),n===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,p_(n,e),qu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Mo(Error(_e(423)),e),e=m0(n,e,i,t,r);break e}else if(i!==r){r=Mo(Error(_e(424)),e),e=m0(n,e,i,t,r);break e}else for(ri=Fr(e.stateNode.containerInfo.firstChild),si=e,zt=!0,Ai=null,t=h_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(xo(),i===r){e=cr(n,e,t);break e}On(n,e,i,t)}e=e.child}return e;case 5:return m_(e),n===null&&Ph(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Th(i,r)?o=null:s!==null&&Th(i,s)&&(e.flags|=32),k_(n,e),On(n,e,o,t),e.child;case 6:return n===null&&Ph(e),null;case 13:return G_(n,e,t);case 4:return _p(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=yo(e,null,i,t):On(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),h0(n,e,i,r,t);case 7:return On(n,e,e.pendingProps,t),e.child;case 8:return On(n,e,e.pendingProps.children,t),e.child;case 12:return On(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Nt(Xu,i._currentValue),i._currentValue=o,s!==null)if(Ni(s.value,o)){if(s.children===r.children&&!Kn.current){e=cr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=rr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Lh(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(_e(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Lh(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}On(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,po(e,t),r=gi(r),i=i(r),e.flags|=1,On(n,e,i,t),e.child;case 14:return i=e.type,r=Ei(i,e.pendingProps),r=Ei(i.type,r),d0(n,e,i,r,t);case 15:return z_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),_u(n,e),e.tag=1,Zn(i)?(n=!0,Gu(e)):n=!1,po(e,t),U_(e,i,r),Ih(e,i,r,t),Fh(null,e,i,!0,n,t);case 19:return V_(n,e,t);case 22:return B_(n,e,t)}throw Error(_e(156,e.tag))};function sx(n,e){return Nv(n,e)}function HM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(n,e,t,i){return new HM(n,e,t,i)}function Ip(n){return n=n.prototype,!(!n||!n.isReactComponent)}function GM(n){if(typeof n=="function")return Ip(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Qd)return 11;if(n===jd)return 14}return 2}function kr(n,e){var t=n.alternate;return t===null?(t=di(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Su(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Ip(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Zs:return cs(t.children,r,s,e);case Jd:o=8,r|=8;break;case ih:return n=di(12,t,e,r|2),n.elementType=ih,n.lanes=s,n;case rh:return n=di(13,t,e,r),n.elementType=rh,n.lanes=s,n;case sh:return n=di(19,t,e,r),n.elementType=sh,n.lanes=s,n;case mv:return Ec(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case dv:o=10;break e;case pv:o=9;break e;case Qd:o=11;break e;case jd:o=14;break e;case Sr:o=16,i=null;break e}throw Error(_e(130,n==null?n:typeof n,""))}return e=di(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function cs(n,e,t,i){return n=di(7,n,i,e),n.lanes=t,n}function Ec(n,e,t,i){return n=di(22,n,i,e),n.elementType=mv,n.lanes=t,n.stateNode={isHidden:!1},n}function of(n,e,t){return n=di(6,n,null,e),n.lanes=t,n}function af(n,e,t){return e=di(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function VM(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=kc(0),this.expirationTimes=kc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=kc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Dp(n,e,t,i,r,s,o,a,l){return n=new VM(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=di(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},vp(s),n}function WM(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ks,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function ox(n){if(!n)return Gr;n=n._reactInternals;e:{if(Ms(n)!==n||n.tag!==1)throw Error(_e(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Zn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(n.tag===1){var t=n.type;if(Zn(t))return o_(n,t,e)}return e}function ax(n,e,t,i,r,s,o,a,l){return n=Dp(t,i,!0,n,r,s,o,a,l),n.context=ox(null),t=n.current,i=Bn(),r=Br(t),s=rr(i,r),s.callback=e??null,Or(t,s,r),n.current.lanes=r,tl(n,r,i),Jn(n,i),n}function Tc(n,e,t,i){var r=e.current,s=Bn(),o=Br(r);return t=ox(t),e.context===null?e.context=t:e.pendingContext=t,e=rr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Or(r,e,o),n!==null&&(Li(n,r,o,s),mu(n,r,o)),o}function tc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function T0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Up(n,e){T0(n,e),(n=n.alternate)&&T0(n,e)}function XM(){return null}var lx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Fp(n){this._internalRoot=n}Ac.prototype.render=Fp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(_e(409));Tc(n,e,null,null)};Ac.prototype.unmount=Fp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;vs(function(){Tc(null,n,null,null)}),e[lr]=null}};function Ac(n){this._internalRoot=n}Ac.prototype.unstable_scheduleHydration=function(n){if(n){var e=Bv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Er.length&&e!==0&&e<Er[t].priority;t++);Er.splice(t,0,n),t===0&&Hv(n)}};function Op(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Cc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function A0(){}function YM(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=tc(o);s.call(u)}}var o=ax(e,i,n,0,null,!1,!1,"",A0);return n._reactRootContainer=o,n[lr]=o.current,Fa(n.nodeType===8?n.parentNode:n),vs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=tc(l);a.call(u)}}var l=Dp(n,0,!1,null,null,!1,!1,"",A0);return n._reactRootContainer=l,n[lr]=l.current,Fa(n.nodeType===8?n.parentNode:n),vs(function(){Tc(e,l,t,i)}),l}function Rc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=tc(o);a.call(l)}}Tc(e,o,n,r)}else o=YM(t,e,n,r,i);return tc(o)}Ov=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=sa(e.pendingLanes);t!==0&&(np(e,t|1),Jn(e,Jt()),!(gt&6)&&(wo=Jt()+500,Yr()))}break;case 13:vs(function(){var i=ur(n,1);if(i!==null){var r=Bn();Li(i,n,1,r)}}),Up(n,1)}};ip=function(n){if(n.tag===13){var e=ur(n,134217728);if(e!==null){var t=Bn();Li(e,n,134217728,t)}Up(n,134217728)}};zv=function(n){if(n.tag===13){var e=Br(n),t=ur(n,e);if(t!==null){var i=Bn();Li(t,n,e,i)}Up(n,e)}};Bv=function(){return Ct};kv=function(n,e){var t=Ct;try{return Ct=n,e()}finally{Ct=t}};mh=function(n,e,t){switch(e){case"input":if(lh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=_c(i);if(!r)throw Error(_e(90));vv(i),lh(i,r)}}}break;case"textarea":xv(n,t);break;case"select":e=t.value,e!=null&&uo(n,!!t.multiple,e,!1)}};Av=Pp;Cv=vs;var qM={usingClientEntryPoint:!1,Events:[il,eo,_c,Ev,Tv,Pp]},Wo={findFiberByHostInstance:os,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},$M={bundleType:Wo.bundleType,version:Wo.version,rendererPackageName:Wo.rendererPackageName,rendererConfig:Wo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:hr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Pv(n),n===null?null:n.stateNode},findFiberByHostInstance:Wo.findFiberByHostInstance||XM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tl.isDisabled&&Tl.supportsFiber)try{pc=Tl.inject($M),Hi=Tl}catch{}}ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qM;ai.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Op(e))throw Error(_e(200));return WM(n,e,null,t)};ai.createRoot=function(n,e){if(!Op(n))throw Error(_e(299));var t=!1,i="",r=lx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Dp(n,1,!1,null,null,t,!1,i,r),n[lr]=e.current,Fa(n.nodeType===8?n.parentNode:n),new Fp(e)};ai.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(_e(188)):(n=Object.keys(n).join(","),Error(_e(268,n)));return n=Pv(e),n=n===null?null:n.stateNode,n};ai.flushSync=function(n){return vs(n)};ai.hydrate=function(n,e,t){if(!Cc(e))throw Error(_e(200));return Rc(null,n,e,!0,t)};ai.hydrateRoot=function(n,e,t){if(!Op(n))throw Error(_e(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=lx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=ax(e,null,n,1,t??null,r,!1,s,o),n[lr]=e.current,Fa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Ac(e)};ai.render=function(n,e,t){if(!Cc(e))throw Error(_e(200));return Rc(null,n,e,!1,t)};ai.unmountComponentAtNode=function(n){if(!Cc(n))throw Error(_e(40));return n._reactRootContainer?(vs(function(){Rc(null,null,n,!1,function(){n._reactRootContainer=null,n[lr]=null})}),!0):!1};ai.unstable_batchedUpdates=Pp;ai.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Cc(t))throw Error(_e(200));if(n==null||n._reactInternals===void 0)throw Error(_e(38));return Rc(n,e,t,!1,i)};ai.version="18.3.1-next-f1338f8080-20240426";function ux(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ux)}catch(n){console.error(n)}}ux(),uv.exports=ai;var KM=uv.exports,cx,C0=KM;cx=C0.createRoot,C0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zp="187",ZM=0,R0=1,JM=2,Mu=1,fx=2,aa=3,_s=0,Qn=1,zn=2,fs=0,wa=1,Ci=2,b0=3,P0=4,QM=5,$s=100,jM=101,e1=102,t1=103,n1=104,i1=200,r1=201,s1=202,o1=203,hx=204,dx=205,a1=206,l1=207,u1=208,c1=209,f1=210,h1=211,d1=212,p1=213,m1=214,$h=0,Kh=1,Zh=2,Xa=3,Jh=4,Qh=5,jh=6,ed=7,px=0,g1=1,v1=2,sr=0,Bp=1,kp=2,Hp=3,bc=4,Gp=5,Vp=6,Wp=7,mx=300,Eo=301,Ya=302,wu=303,lf=304,nc=1e3,ir=1001,td=1002,_n=1003,_1=1004,Al=1005,qn=1006,uf=1007,br=1008,ii=1009,gx=1010,vx=1011,qa=1012,Xp=1013,Vi=1014,Ri=1015,kn=1016,Yp=1017,qp=1018,To=1020,_x=35902,xx=35899,yx=1021,Sx=1022,ki=1023,Vr=1026,Pr=1027,$p=1028,Kp=1029,xs=1030,Zp=1031,Jp=1033,Eu=33776,Tu=33777,Au=33778,Cu=33779,nd=35840,id=35841,rd=35842,sd=35843,od=36196,ad=37492,ld=37496,ud=37488,cd=37489,ic=37490,fd=37491,hd=37808,dd=37809,pd=37810,md=37811,gd=37812,vd=37813,_d=37814,xd=37815,yd=37816,Sd=37817,Md=37818,wd=37819,Ed=37820,Td=37821,Ad=36492,Cd=36494,Rd=36495,bd=36283,Pd=36284,rc=36285,Ld=36286,x1=3200,Nd=0,y1=1,Ar="",ni="srgb",sc="srgb-linear",oc="linear",Et="srgb",cf=7680,S1=519,M1=512,w1=513,E1=514,Mx=515,T1=516,A1=517,wx=518,Ex=519,Tx=35044,ff=35048,L0="300 es",bi=2e3,$a=2001;function C1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ac(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function R1(){const n=ac("canvas");return n.style.display="block",n}const N0={};function lc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ax(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Ax(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function vt(...n){n=Ax(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ru(...n){const e=n.join(" ");e in N0||(N0[e]=!0,Ye(...n))}function b1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const P1={[$h]:$h,[Zh]:jh,[Jh]:Jh,[Xa]:Qh,[Kh]:Kh,[jh]:Zh,[ed]:ed,[Qh]:Xa};class ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=Math.PI/180,uc=180/Math.PI;function qr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function L1(n,e){return(n%e+e)%e}function df(n,e,t){return(1-t)*n+t*e}function N1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cx(n,e){if(e.constructor===Float32Array)return n;const t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Rx(n,e){if(e.constructor===Float32Array)return n;const t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const cm=class cm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cm.prototype.isVector2=!0;let Me=cm;class Es{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],f=i[r+2],d=i[r+3],h=s[o+0],m=s[o+1],v=s[o+2],S=s[o+3];if(d!==S||l!==h||u!==m||f!==v){let p=l*h+u*m+f*v+d*S;p<0&&(h=-h,m=-m,v=-v,S=-S,p=-p);let c=1-a;if(p<.9995){const g=Math.acos(p),x=Math.sin(g);c=Math.sin(c*g)/x,a=Math.sin(a*g)/x,l=l*c+h*a,u=u*c+m*a,f=f*c+v*a,d=d*c+S*a}else{l=l*c+h*a,u=u*c+m*a,f=f*c+v*a,d=d*c+S*a;const g=1/Math.sqrt(l*l+u*u+f*f+d*d);l*=g,u*=g,f*=g,d*=g}}e[t]=l,e[t+1]=u,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],f=i[r+3],d=s[o],h=s[o+1],m=s[o+2],v=s[o+3];return e[t]=a*v+f*d+l*m-u*h,e[t+1]=l*v+f*h+u*d-a*m,e[t+2]=u*v+f*m+a*h-l*d,e[t+3]=f*v-a*d-l*h-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),f=a(r/2),d=a(s/2),h=l(i/2),m=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=h*f*d+u*m*v,this._y=u*m*d-h*f*v,this._z=u*f*v+h*m*d,this._w=u*f*d-h*m*v;break;case"YXZ":this._x=h*f*d+u*m*v,this._y=u*m*d-h*f*v,this._z=u*f*v-h*m*d,this._w=u*f*d+h*m*v;break;case"ZXY":this._x=h*f*d-u*m*v,this._y=u*m*d+h*f*v,this._z=u*f*v+h*m*d,this._w=u*f*d-h*m*v;break;case"ZYX":this._x=h*f*d-u*m*v,this._y=u*m*d+h*f*v,this._z=u*f*v-h*m*d,this._w=u*f*d+h*m*v;break;case"YZX":this._x=h*f*d+u*m*v,this._y=u*m*d+h*f*v,this._z=u*f*v-h*m*d,this._w=u*f*d-h*m*v;break;case"XZY":this._x=h*f*d-u*m*v,this._y=u*m*d-h*f*v,this._z=u*f*v+h*m*d,this._w=u*f*d+h*m*v;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],f=t[6],d=t[10],h=i+a+d;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-u)*m,this._z=(o-r)*m}else if(i>a&&i>d){const m=2*Math.sqrt(1+i-a-d);this._w=(f-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+u)/m}else if(a>d){const m=2*Math.sqrt(1+a-i-d);this._w=(s-u)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+d-i-a);this._w=(o-r)/m,this._x=(s+u)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,f=t._w;return this._x=i*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-i*u,this._z=s*f+o*u+i*l-r*a,this._w=o*f-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),f=Math.sin(u);l=Math.sin(l*u)/f,t=Math.sin(t*u)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fm=class fm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(I0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(I0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),f=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*u+o*d-a*f,this.y=i+l*f+a*u-s*d,this.z=r+l*d+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fm.prototype.isVector3=!0;let z=fm;const pf=new z,I0=new Es,hm=class hm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],f=i[4],d=i[7],h=i[2],m=i[5],v=i[8],S=r[0],p=r[3],c=r[6],g=r[1],x=r[4],y=r[7],A=r[2],E=r[5],_=r[8];return s[0]=o*S+a*g+l*A,s[3]=o*p+a*x+l*E,s[6]=o*c+a*y+l*_,s[1]=u*S+f*g+d*A,s[4]=u*p+f*x+d*E,s[7]=u*c+f*y+d*_,s[2]=h*S+m*g+v*A,s[5]=h*p+m*x+v*E,s[8]=h*c+m*y+v*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8];return t*o*f-t*a*u-i*s*f+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],d=f*o-a*u,h=a*l-f*s,m=u*s-o*l,v=t*d+i*h+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/v;return e[0]=d*S,e[1]=(r*u-f*i)*S,e[2]=(a*i-r*o)*S,e[3]=h*S,e[4]=(f*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=m*S,e[7]=(i*l-u*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ru("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mf.makeScale(e,t)),this}rotate(e){return Ru("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mf.makeRotation(-e)),this}translate(e,t){return Ru("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hm.prototype.isMatrix3=!0;let qe=hm;const mf=new qe,D0=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U0=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I1(){const n={enabled:!0,workingColorSpace:sc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=go(r.r),r.g=go(r.g),r.b=go(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ar?oc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sc]:{primaries:e,whitePoint:i,transfer:oc,toXYZ:D0,fromXYZ:U0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:D0,fromXYZ:U0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}const ct=I1();function or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function go(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ls;class D1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=ac("canvas")),Ls.width=e.width,Ls.height=e.height;const r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ac("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=or(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(or(t[i]/255)*255):t[i]=or(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let U1=0;class Qp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gf(r[o].image)):s.push(gf(r[o]))}else s=gf(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?D1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let F1=0;const vf=new z;class Pn extends ws{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,i=ir,r=ir,s=qn,o=br,a=ki,l=ii,u=Pn.DEFAULT_ANISOTROPY,f=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=qr(),this.name="",this.source=new Qp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vf).x}get height(){return this.source.getSize(vf).y}get depth(){return this.source.getSize(vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nc:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nc:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=mx;Pn.DEFAULT_ANISOTROPY=1;const dm=class dm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],f=l[4],d=l[8],h=l[1],m=l[5],v=l[9],S=l[2],p=l[6],c=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-S)<.01&&Math.abs(v-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+S)<.1&&Math.abs(v+p)<.1&&Math.abs(u+m+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,y=(m+1)/2,A=(c+1)/2,E=(f+h)/4,_=(d+S)/4,M=(v+p)/4;return x>y&&x>A?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=_/i):y>A?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=M/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=_/s,r=M/s),this.set(i,r,s,t),this}let g=Math.sqrt((p-v)*(p-v)+(d-S)*(d-S)+(h-f)*(h-f));return Math.abs(g)<.001&&(g=1),this.x=(p-v)/g,this.y=(d-S)/g,this.z=(h-f)/g,this.w=Math.acos((u+m+c-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dm.prototype.isVector4=!0;let Gt=dm;class O1 extends ws{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Pn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends O1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class bx extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class z1 extends Pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const hc=class hc{constructor(e,t,i,r,s,o,a,l,u,f,d,h,m,v,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,f,d,h,m,v,S,p)}set(e,t,i,r,s,o,a,l,u,f,d,h,m,v,S,p){const c=this.elements;return c[0]=e,c[4]=t,c[8]=i,c[12]=r,c[1]=s,c[5]=o,c[9]=a,c[13]=l,c[2]=u,c[6]=f,c[10]=d,c[14]=h,c[3]=m,c[7]=v,c[11]=S,c[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*f,m=o*d,v=a*f,S=a*d;t[0]=l*f,t[4]=-l*d,t[8]=u,t[1]=m+v*u,t[5]=h-S*u,t[9]=-a*l,t[2]=S-h*u,t[6]=v+m*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*f,m=l*d,v=u*f,S=u*d;t[0]=h+S*a,t[4]=v*a-m,t[8]=o*u,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=m*a-v,t[6]=S+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*f,m=l*d,v=u*f,S=u*d;t[0]=h-S*a,t[4]=-o*d,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*f,t[9]=S-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*f,m=o*d,v=a*f,S=a*d;t[0]=l*f,t[4]=v*u-m,t[8]=h*u+S,t[1]=l*d,t[5]=S*u+h,t[9]=m*u-v,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*u,v=a*l,S=a*u;t[0]=l*f,t[4]=S-h*d,t[8]=v*d+m,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-u*f,t[6]=m*d+v,t[10]=h-S*d}else if(e.order==="XZY"){const h=o*l,m=o*u,v=a*l,S=a*u;t[0]=l*f,t[4]=-d,t[8]=u*f,t[1]=h*d+S,t[5]=o*f,t[9]=m*d-v,t[2]=v*d-m,t[6]=a*f,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B1,e,k1)}lookAt(e,t,i){const r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),mr.crossVectors(i,jn),mr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),mr.crossVectors(i,jn)),mr.normalize(),Cl.crossVectors(jn,mr),r[0]=mr.x,r[4]=Cl.x,r[8]=jn.x,r[1]=mr.y,r[5]=Cl.y,r[9]=jn.y,r[2]=mr.z,r[6]=Cl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],f=i[1],d=i[5],h=i[9],m=i[13],v=i[2],S=i[6],p=i[10],c=i[14],g=i[3],x=i[7],y=i[11],A=i[15],E=r[0],_=r[4],M=r[8],P=r[12],b=r[1],O=r[5],V=r[9],q=r[13],F=r[2],K=r[6],te=r[10],B=r[14],L=r[3],N=r[7],X=r[11],j=r[15];return s[0]=o*E+a*b+l*F+u*L,s[4]=o*_+a*O+l*K+u*N,s[8]=o*M+a*V+l*te+u*X,s[12]=o*P+a*q+l*B+u*j,s[1]=f*E+d*b+h*F+m*L,s[5]=f*_+d*O+h*K+m*N,s[9]=f*M+d*V+h*te+m*X,s[13]=f*P+d*q+h*B+m*j,s[2]=v*E+S*b+p*F+c*L,s[6]=v*_+S*O+p*K+c*N,s[10]=v*M+S*V+p*te+c*X,s[14]=v*P+S*q+p*B+c*j,s[3]=g*E+x*b+y*F+A*L,s[7]=g*_+x*O+y*K+A*N,s[11]=g*M+x*V+y*te+A*X,s[15]=g*P+x*q+y*B+A*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],f=e[2],d=e[6],h=e[10],m=e[14],v=e[3],S=e[7],p=e[11],c=e[15],g=l*m-u*h,x=a*m-u*d,y=a*h-l*d,A=o*m-u*f,E=o*h-l*f,_=o*d-a*f;return t*(S*g-p*x+c*y)-i*(v*g-p*A+c*E)+r*(v*x-S*A+c*_)-s*(v*y-S*E+p*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],f=e[10];return t*(o*f-a*u)-i*(s*f-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],f=e[8],d=e[9],h=e[10],m=e[11],v=e[12],S=e[13],p=e[14],c=e[15],g=t*a-i*o,x=t*l-r*o,y=t*u-s*o,A=i*l-r*a,E=i*u-s*a,_=r*u-s*l,M=f*S-d*v,P=f*p-h*v,b=f*c-m*v,O=d*p-h*S,V=d*c-m*S,q=h*c-m*p,F=g*q-x*V+y*O+A*b-E*P+_*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/F;return e[0]=(a*q-l*V+u*O)*K,e[1]=(r*V-i*q-s*O)*K,e[2]=(S*_-p*E+c*A)*K,e[3]=(h*E-d*_-m*A)*K,e[4]=(l*b-o*q-u*P)*K,e[5]=(t*q-r*b+s*P)*K,e[6]=(p*y-v*_-c*x)*K,e[7]=(f*_-h*y+m*x)*K,e[8]=(o*V-a*b+u*M)*K,e[9]=(i*b-t*V-s*M)*K,e[10]=(v*E-S*y+c*g)*K,e[11]=(d*y-f*E-m*g)*K,e[12]=(a*P-o*O-l*M)*K,e[13]=(t*O-i*P+r*M)*K,e[14]=(S*x-v*A-p*g)*K,e[15]=(f*A-d*x+h*g)*K,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,f=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+i,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,f=o+o,d=a+a,h=s*u,m=s*f,v=s*d,S=o*f,p=o*d,c=a*d,g=l*u,x=l*f,y=l*d,A=i.x,E=i.y,_=i.z;return r[0]=(1-(S+c))*A,r[1]=(m+y)*A,r[2]=(v-x)*A,r[3]=0,r[4]=(m-y)*E,r[5]=(1-(h+c))*E,r[6]=(p+g)*E,r[7]=0,r[8]=(v+x)*_,r[9]=(p-g)*_,r[10]=(1-(h+S))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ns.set(r[0],r[1],r[2]).length();const a=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(o=-o),yi.copy(this);const u=1/o,f=1/a,d=1/l;return yi.elements[0]*=u,yi.elements[1]*=u,yi.elements[2]*=u,yi.elements[4]*=f,yi.elements[5]*=f,yi.elements[6]*=f,yi.elements[8]*=d,yi.elements[9]*=d,yi.elements[10]*=d,t.setFromRotationMatrix(yi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=bi,l=!1){const u=this.elements,f=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),m=(i+r)/(i-r);let v,S;if(l)v=s/(o-s),S=o*s/(o-s);else if(a===bi)v=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===$a)v=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=bi,l=!1){const u=this.elements,f=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),m=-(i+r)/(i-r);let v,S;if(l)v=1/(o-s),S=o/(o-s);else if(a===bi)v=-2/(o-s),S=-(o+s)/(o-s);else if(a===$a)v=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=v,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};hc.prototype.isMatrix4=!0;let _t=hc;const Ns=new z,yi=new _t,B1=new z(0,0,0),k1=new z(1,1,1),mr=new z,Cl=new z,jn=new z,F0=new _t,O0=new Es;class fr{constructor(e=0,t=0,i=0,r=fr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],d=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return F0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(F0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return O0.setFromEuler(this),this.setFromQuaternion(O0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}fr.DEFAULT_ORDER="XYZ";class Px{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let H1=0;const z0=new z,Is=new Es,Yi=new _t,Rl=new z,Xo=new z,G1=new z,V1=new Es,B0=new z(1,0,0),k0=new z(0,1,0),H0=new z(0,0,1),G0={type:"added"},W1={type:"removed"},Ds={type:"childadded",child:null},_f={type:"childremoved",child:null};class Kt extends ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new z,t=new fr,i=new Es,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new qe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Px,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(B0,e)}rotateY(e){return this.rotateOnAxis(k0,e)}rotateZ(e){return this.rotateOnAxis(H0,e)}translateOnAxis(e,t){return z0.copy(e).applyQuaternion(this.quaternion),this.position.add(z0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(B0,e)}translateY(e){return this.translateOnAxis(k0,e)}translateZ(e){return this.translateOnAxis(H0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rl.copy(e):Rl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Xo,Rl,this.up):Yi.lookAt(Rl,Xo,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(Yi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G0),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W1),_f.child=e,this.dispatchEvent(_f),_f.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G0),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,G1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,V1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),f=o(e.images),d=o(e.shapes),h=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new z(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ot extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const X1={type:"move"};class xf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const S of e.hand.values()){const p=t.getJointPose(S,i),c=this._getHandJoint(u,S);p!==null&&(c.matrix.fromArray(p.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=p.radius),c.visible=p!==null}const f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=f.position.distanceTo(d.position),m=.02,v=.005;u.inputState.pinching&&h>m+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=m-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},bl={h:0,s:0,l:0};function yf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ct.workingColorSpace){if(e=L1(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=yf(o,s,e+1/3),this.g=yf(o,s,e),this.b=yf(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function i(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const i=Lx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return ct.workingToColorSpace(Rn.copy(this),e),Math.round(ot(Rn.r*255,0,255))*65536+Math.round(ot(Rn.g*255,0,255))*256+Math.round(ot(Rn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Rn.copy(this),t);const i=Rn.r,r=Rn.g,s=Rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const d=o-a;switch(u=f<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=f,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ni){ct.workingToColorSpace(Rn.copy(this),e);const t=Rn.r,i=Rn.g,r=Rn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(bl);const i=df(gr.h,bl.h,t),r=df(gr.s,bl.s,t),s=df(gr.l,bl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Qe;Qe.NAMES=Lx;class Lc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new Lc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nx extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Si=new z,qi=new z,Sf=new z,$i=new z,Us=new z,Fs=new z,V0=new z,Mf=new z,wf=new z,Ef=new z,Tf=new Gt,Af=new Gt,Cf=new Gt;class hi{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Si.subVectors(e,t),r.cross(Si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Si.subVectors(r,t),qi.subVectors(i,t),Sf.subVectors(e,t);const o=Si.dot(Si),a=Si.dot(qi),l=Si.dot(Sf),u=qi.dot(qi),f=qi.dot(Sf),d=o*u-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,m=(u*l-a*f)*h,v=(o*f-a*l)*h;return s.set(1-m-v,v,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Tf.setScalar(0),Af.setScalar(0),Cf.setScalar(0),Tf.fromBufferAttribute(e,t),Af.fromBufferAttribute(e,i),Cf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Tf,s.x),o.addScaledVector(Af,s.y),o.addScaledVector(Cf,s.z),o}static isFrontFacing(e,t,i,r){return Si.subVectors(i,t),qi.subVectors(e,t),Si.cross(qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),Si.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return hi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Us.subVectors(r,i),Fs.subVectors(s,i),Mf.subVectors(e,i);const l=Us.dot(Mf),u=Fs.dot(Mf);if(l<=0&&u<=0)return t.copy(i);wf.subVectors(e,r);const f=Us.dot(wf),d=Fs.dot(wf);if(f>=0&&d<=f)return t.copy(r);const h=l*d-f*u;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),t.copy(i).addScaledVector(Us,o);Ef.subVectors(e,s);const m=Us.dot(Ef),v=Fs.dot(Ef);if(v>=0&&m<=v)return t.copy(s);const S=m*u-l*v;if(S<=0&&u>=0&&v<=0)return a=u/(u-v),t.copy(i).addScaledVector(Fs,a);const p=f*v-m*d;if(p<=0&&d-f>=0&&m-v>=0)return V0.subVectors(s,r),a=(d-f)/(d-f+(m-v)),t.copy(r).addScaledVector(V0,a);const c=1/(p+S+h);return o=S*c,a=h*c,t.copy(i).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $r{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),Ll.subVectors(this.max,Yo),Os.subVectors(e.a,Yo),zs.subVectors(e.b,Yo),Bs.subVectors(e.c,Yo),vr.subVectors(zs,Os),_r.subVectors(Bs,zs),Qr.subVectors(Os,Bs);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Qr.z,Qr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Qr.z,0,-Qr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Qr.y,Qr.x,0];return!Rf(t,Os,zs,Bs,Ll)||(t=[1,0,0,0,1,0,0,0,1],!Rf(t,Os,zs,Bs,Ll))?!1:(Nl.crossVectors(vr,_r),t=[Nl.x,Nl.y,Nl.z],Rf(t,Os,zs,Bs,Ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new z,new z,new z,new z,new z,new z,new z,new z],Mi=new z,Pl=new $r,Os=new z,zs=new z,Bs=new z,vr=new z,_r=new z,Qr=new z,Yo=new z,Ll=new z,Nl=new z,jr=new z;function Rf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){jr.fromArray(n,s);const a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),u=t.dot(jr),f=i.dot(jr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const jt=new z,Il=new Me;let Y1=0;class mi extends ws{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tx,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rx(e,this.array)}}class Ix extends mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Dx extends mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends mi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const q1=new $r,qo=new z,bf=new z;class Do{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):q1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);const t=qo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(bf)),this.expandByPoint(qo.copy(e.center).sub(bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $1=0;const ui=new _t,Pf=new Kt,ks=new z,ei=new $r,$o=new $r,cn=new z;class nn extends ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C1(e)?Dx:Ix)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Do);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(ei.min,$o.min),ei.expandByPoint(cn),cn.addVectors(ei.max,$o.max),ei.expandByPoint(cn)):(ei.expandByPoint($o.min),ei.expandByPoint($o.max))}ei.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(cn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)cn.fromBufferAttribute(a,u),l&&(ks.fromBufferAttribute(e,u),cn.add(ks)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new z,l[P]=new z;const f=new z,d=new z,h=new z,m=new Me,v=new Me,S=new Me,p=new z,c=new z;function g(P,b,O){u[P]=u[b]=u[O]=1,f.fromBufferAttribute(i,P),d.fromBufferAttribute(i,b),h.fromBufferAttribute(i,O),m.fromBufferAttribute(s,P),v.fromBufferAttribute(s,b),S.fromBufferAttribute(s,O),d.sub(f),h.sub(f),v.sub(m),S.sub(m);const V=1/(v.x*S.y-S.x*v.y);isFinite(V)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(h,-v.y).multiplyScalar(V),c.copy(h).multiplyScalar(v.x).addScaledVector(d,-S.x).multiplyScalar(V),a[P].add(p),a[b].add(p),a[O].add(p),l[P].add(c),l[b].add(c),l[O].add(c))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){const O=x[P],V=O.start,q=O.count;for(let F=V,K=V+q;F<K;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const y=new z,A=new z,E=new z,_=new z;function M(P){E.fromBufferAttribute(r,P),_.copy(E);const b=a[P];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),A.crossVectors(_,b);const V=A.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,V)}for(let P=0,b=i.count;P<b;++P)u[P]&&M(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,u=new z,f=new z,d=new z;if(e)for(let h=0,m=e.count;h<m;h+=3){const v=e.getX(h+0),S=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,p),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,p),a.add(f),l.add(f),u.add(f),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){const u=a.array,f=a.itemSize,d=a.normalized,h=new u.constructor(l.length*f);let m=0,v=0;for(let S=0,p=l.length;S<p;S++){a.isInterleavedBufferAttribute?m=l[S]*a.data.stride+a.offset:m=l[S]*f;for(let c=0;c<f;c++)h[v++]=u[m++]}return new mi(h,f,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,d=u.length;f<d;f++){const h=u[f],m=e(h,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let d=0,h=u.length;d<h;d++){const m=u[d];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(t))}const s=e.morphAttributes;for(const u in s){const f=[],d=s[u];for(let h=0,m=d.length;h<m;h++)f.push(d[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class K1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tx,this.updateRanges=[],this.version=0,this.uuid=qr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=W0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=W0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function W0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=qr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const In=new z;class cc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){lc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new mi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new cc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Cx(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rx(e,this.data.array)}}const Lf=new z,Z1=new z,J1=new qe;class wr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Lf.subVectors(i,t).cross(Z1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Lf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||J1.getNormalMatrix(e),r=this.coplanarPoint(Lf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Q1=0;class Ts extends ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=wa,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hx,this.blendDst=dx,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cf,this.stencilZFail=cf,this.stencilZPass=cf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ao extends Ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const Ko=new z,Gs=new z,Vs=new z,Ws=new Me,Zo=new Me,Ux=new _t,Dl=new z,Jo=new z,Ul=new z,X0=new Me,Nf=new Me,Y0=new Me;class la extends Kt{constructor(e=new ao){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new nn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new K1(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new cc(i,3,0,!1)),Hs.setAttribute("uv",new cc(i,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Ux.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Fl(Dl.set(-.5,-.5,0),Vs,o,Gs,r,s),Fl(Jo.set(.5,-.5,0),Vs,o,Gs,r,s),Fl(Ul.set(.5,.5,0),Vs,o,Gs,r,s),X0.set(0,0),Nf.set(1,0),Y0.set(1,1);let a=e.ray.intersectTriangle(Dl,Jo,Ul,!1,Ko);if(a===null&&(Fl(Jo.set(-.5,.5,0),Vs,o,Gs,r,s),Nf.set(0,1),a=e.ray.intersectTriangle(Dl,Ul,Jo,!1,Ko),a===null))return;const l=e.ray.origin.distanceTo(Ko);l<e.near||l>e.far||t.push({distance:l,point:Ko.clone(),uv:hi.getInterpolation(Ko,Dl,Jo,Ul,X0,Nf,Y0,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Fl(n,e,t,i,r,s){Ws.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Zo.x=s*Ws.x-r*Ws.y,Zo.y=r*Ws.x+s*Ws.y):Zo.copy(Ws),n.copy(e),n.x+=Zo.x,n.y+=Zo.y,n.applyMatrix4(Ux)}const Zi=new z,If=new z,Ol=new z,zl=new z;class Fx{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){If.copy(e).add(t).multiplyScalar(.5),Ol.copy(t).sub(e).normalize(),zl.copy(this.origin).sub(If);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ol),a=zl.dot(this.direction),l=-zl.dot(Ol),u=zl.lengthSq(),f=Math.abs(1-o*o);let d,h,m,v;if(f>0)if(d=o*l-a,h=o*a-l,v=s*f,d>=0)if(h>=-v)if(h<=v){const S=1/f;d*=S,h*=S,m=d*(d+o*h+2*a)+h*(o*d+h+2*l)+u}else h=s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+u;else h=-s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+u;else h<=-v?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+h*(h+2*l)+u):h<=v?(d=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+u):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+h*(h+2*l)+u);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(If).addScaledVector(Ol,h),m}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(s=(e.min.y-h.y)*f,o=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,o=(e.min.y-h.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,f=a.z,d=e.x-o.x,h=e.y-o.y,m=e.z-o.z,v=t.x-o.x,S=t.y-o.y,p=t.z-o.z,c=i.x-o.x,g=i.y-o.y,x=i.z-o.z,y=Math.abs(l),A=Math.abs(u),E=Math.abs(f);let _,M,P,b,O,V,q,F,K,te,B,L;if(y>=A&&y>=E?(P=l,V=d,K=v,L=c,l>=0?(_=u,M=f,b=h,O=m,q=S,F=p,te=g,B=x):(_=f,M=u,b=m,O=h,q=p,F=S,te=x,B=g)):A>=E?(P=u,V=h,K=S,L=g,u>=0?(_=f,M=l,b=m,O=d,q=p,F=v,te=x,B=c):(_=l,M=f,b=d,O=m,q=v,F=p,te=c,B=x)):(P=f,V=m,K=p,L=x,f>=0?(_=l,M=u,b=d,O=h,q=v,F=S,te=c,B=g):(_=u,M=l,b=h,O=d,q=S,F=v,te=g,B=c)),P===0)return null;const N=_/P,X=M/P,j=1/P,ce=b-N*V,Ce=O-X*V,ne=q-N*K,fe=F-X*K,xe=te-N*L,he=B-X*L,me=xe*fe-he*ne,Oe=ce*he-Ce*xe,it=ne*Ce-fe*ce;if(r){if(me<0||Oe<0||it<0)return null}else if((me<0||Oe<0||it<0)&&(me>0||Oe>0||it>0))return null;const Ne=me+Oe+it;if(Ne===0)return null;const tt=j*(me*V+Oe*K+it*L);return(Ne>0?tt<0:tt>0)?null:this.at(tt/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oi extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=px,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const q0=new _t,es=new Fx,Bl=new Do,$0=new z,kl=new z,Hl=new z,Gl=new z,Df=new z,Vl=new z,K0=new z,Wl=new z;class we extends Kt{constructor(e=new nn,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Vl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],d=s[l];f!==0&&(Df.fromBufferAttribute(d,e),o?Vl.addScaledVector(Df,f):Vl.addScaledVector(Df.sub(t),f))}t.add(Vl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Bl.containsPoint(es.origin)===!1&&(es.intersectSphere(Bl,$0)===null||es.origin.distanceToSquared($0)>(e.far-e.near)**2))&&(q0.copy(s).invert(),es.copy(e.ray).applyMatrix4(q0),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,S=h.length;v<S;v++){const p=h[v],c=o[p.materialIndex],g=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=g,A=x;y<A;y+=3){const E=a.getX(y),_=a.getX(y+1),M=a.getX(y+2);r=Xl(this,c,e,i,u,f,d,E,_,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),S=Math.min(a.count,m.start+m.count);for(let p=v,c=S;p<c;p+=3){const g=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);r=Xl(this,o,e,i,u,f,d,g,x,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,S=h.length;v<S;v++){const p=h[v],c=o[p.materialIndex],g=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=g,A=x;y<A;y+=3){const E=y,_=y+1,M=y+2;r=Xl(this,c,e,i,u,f,d,E,_,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let p=v,c=S;p<c;p+=3){const g=p,x=p+1,y=p+2;r=Xl(this,o,e,i,u,f,d,g,x,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function j1(n,e,t,i,r,s,o,a){let l;if(e.side===Qn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===_s,a),l===null)return null;Wl.copy(a),Wl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Wl);return u<t.near||u>t.far?null:{distance:u,point:Wl.clone(),object:n}}function Xl(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,kl),n.getVertexPosition(l,Hl),n.getVertexPosition(u,Gl);const f=j1(n,e,t,i,kl,Hl,Gl,K0);if(f){const d=new z;hi.getBarycoord(K0,kl,Hl,Gl,d),r&&(f.uv=hi.getInterpolatedAttribute(r,a,l,u,d,new Me)),s&&(f.uv1=hi.getInterpolatedAttribute(s,a,l,u,d,new Me)),o&&(f.normal=hi.getInterpolatedAttribute(o,a,l,u,d,new z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new z,materialIndex:0};hi.getNormal(kl,Hl,Gl,h.normal),f.face=h,f.barycoord=d}return f}class Ox extends Pn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=_n,f=_n,d,h){super(null,o,a,l,u,f,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Z0 extends mi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xs=new _t,J0=new _t,Yl=[],Q0=new $r,ew=new _t,Qo=new we,jo=new Do;class Uf extends we{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Z0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ew)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $r),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),Q0.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Q0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Do),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Xs),jo.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),e.ray.intersectsSphere(jo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),J0.multiplyMatrices(i,Xs),Qo.matrixWorld=J0,Qo.raycast(e,Yl);for(let o=0,a=Yl.length;o<a;o++){const l=Yl[o];l.instanceId=s,l.object=this,t.push(l)}Yl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Z0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ox(new Float32Array(r*this.count),r,this.count,$p,Ri));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ts=new Do,tw=new Me(.5,.5),ql=new z;class Ka{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],f=s[4],d=s[5],h=s[6],m=s[7],v=s[8],S=s[9],p=s[10],c=s[11],g=s[12],x=s[13],y=s[14],A=s[15];if(r[0].setComponents(u-o,m-f,c-v,A-g).normalize(),r[1].setComponents(u+o,m+f,c+v,A+g).normalize(),r[2].setComponents(u+a,m+d,c+S,A+x).normalize(),r[3].setComponents(u-a,m-d,c-S,A-x).normalize(),i)r[4].setComponents(l,h,p,y).normalize(),r[5].setComponents(u-l,m-h,c-p,A-y).normalize();else if(r[4].setComponents(u-l,m-h,c-p,A-y).normalize(),t===bi)r[5].setComponents(u+l,m+h,c+p,A+y).normalize();else if(t===$a)r[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const t=tw.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ql.x=r.normal.x>0?e.max.x:e.min.x,ql.y=r.normal.y>0?e.max.y:e.min.y,ql.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const j0=new _t;class jp{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];j0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ka),i[r].setFromProjectionMatrix(j0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ka),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new jp().copy(this)}}class nw extends Ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const eg=new _t,Id=new Fx,$l=new Do,Kl=new z;class iw extends Kt{constructor(e=new nn,t=new nw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$l.copy(i.boundingSphere),$l.applyMatrix4(r),$l.radius+=s,e.ray.intersectsSphere($l)===!1)return;eg.copy(r).invert(),Id.copy(e.ray).applyMatrix4(eg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,d=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=h,S=m;v<S;v++){const p=u.getX(v);Kl.fromBufferAttribute(d,p),tg(Kl,p,l,r,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=h,S=m;v<S;v++)Kl.fromBufferAttribute(d,v),tg(Kl,v,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function tg(n,e,t,i,r,s,o){const a=Id.distanceSqToPoint(n);if(a<t){const l=new z;Id.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class zx extends Pn{constructor(e=[],t=Eo,i,r,s,o,a,l,u,f){super(e,t,i,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rw extends Pn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ao extends Pn{constructor(e,t,i=Vi,r,s,o,a=_n,l=_n,u,f=Vr,d=1){if(f!==Vr&&f!==Pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,l,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Bx extends Ao{constructor(e,t=Vi,i=Eo,r,s,o=_n,a=_n,l,u=Vr){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,o,a,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class kx extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kt extends nn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],d=[];let h=0,m=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2));function v(S,p,c,g,x,y,A,E,_,M,P){const b=y/_,O=A/M,V=y/2,q=A/2,F=E/2,K=_+1,te=M+1;let B=0,L=0;const N=new z;for(let X=0;X<te;X++){const j=X*O-q;for(let ce=0;ce<K;ce++){const Ce=ce*b-V;N[S]=Ce*g,N[p]=j*x,N[c]=F,u.push(N.x,N.y,N.z),N[S]=0,N[p]=0,N[c]=E>0?1:-1,f.push(N.x,N.y,N.z),d.push(ce/_),d.push(1-X/M),B+=1}}for(let X=0;X<M;X++)for(let j=0;j<_;j++){const ce=h+j+K*X,Ce=h+j+K*(X+1),ne=h+(j+1)+K*(X+1),fe=h+(j+1)+K*X;l.push(ce,Ce,fe),l.push(Ce,ne,fe),L+=6}a.addGroup(m,L,P),m+=L,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sl extends nn{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],f=t/2,d=Math.PI/2*e,h=t,m=2*d+h,v=i*2+s,S=r+1,p=new z,c=new z;for(let g=0;g<=v;g++){let x=0,y=0,A=0,E=0;if(g<=i){const P=g/i,b=P*Math.PI/2;y=-f-e*Math.cos(b),A=e*Math.sin(b),E=-e*Math.cos(b),x=P*d}else if(g<=i+s){const P=(g-i)/s;y=-f+P*t,A=e,E=0,x=d+P*h}else{const P=(g-i-s)/i,b=P*Math.PI/2;y=f+e*Math.sin(b),A=e*Math.cos(b),E=e*Math.sin(b),x=d+h+P*d}const _=Math.max(0,Math.min(1,x/m));let M=0;g===0?M=.5/r:g===v&&(M=-.5/r);for(let P=0;P<=r;P++){const b=P/r,O=b*Math.PI*2,V=Math.sin(O),q=Math.cos(O);c.x=-A*q,c.y=y,c.z=A*V,a.push(c.x,c.y,c.z),p.set(-A*q,E,A*V),p.normalize(),l.push(p.x,p.y,p.z),u.push(b+M,_)}if(g>0){const P=(g-1)*S;for(let b=0;b<r;b++){const O=P+b,V=P+b+1,q=g*S+b,F=g*S+b+1;o.push(O,V,q),o.push(V,F,q)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class er extends nn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new z,f=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const m=i+d/t*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),o.push(u.x,u.y,u.z),a.push(0,0,1),f.x=(o[h]/e+1)/2,f.y=(o[h+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zt extends nn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const f=[],d=[],h=[],m=[];let v=0;const S=[],p=i/2;let c=0;g(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(m,2));function g(){const y=new z,A=new z;let E=0;const _=(t-e)/i;for(let M=0;M<=s;M++){const P=[],b=M/s,O=b*(t-e)+e;for(let V=0;V<=r;V++){const q=V/r,F=q*l+a,K=Math.sin(F),te=Math.cos(F);A.x=O*K,A.y=-b*i+p,A.z=O*te,d.push(A.x,A.y,A.z),y.set(K,_,te).normalize(),h.push(y.x,y.y,y.z),m.push(q,1-b),P.push(v++)}S.push(P)}for(let M=0;M<r;M++)for(let P=0;P<s;P++){const b=S[P][M],O=S[P+1][M],V=S[P+1][M+1],q=S[P][M+1];(e>0||P!==0)&&(f.push(b,O,q),E+=3),(t>0||P!==s-1)&&(f.push(O,V,q),E+=3)}u.addGroup(c,E,0),c+=E}function x(y){const A=v,E=new Me,_=new z;let M=0;const P=y===!0?e:t,b=y===!0?1:-1;for(let V=1;V<=r;V++)d.push(0,p*b,0),h.push(0,b,0),m.push(.5,.5),v++;const O=v;for(let V=0;V<=r;V++){const F=V/r*l+a,K=Math.cos(F),te=Math.sin(F);_.x=P*te,_.y=p*b,_.z=P*K,d.push(_.x,_.y,_.z),h.push(0,b,0),E.x=K*.5+.5,E.y=te*.5*b+.5,m.push(E.x,E.y),v++}for(let V=0;V<r;V++){const q=A+V,F=O+V;y===!0?f.push(F,F+1,q):f.push(F+1,F,q),M+=3}u.addGroup(c,M,y===!0?1:2),c+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ea extends Zt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ea(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const f=i[r],h=i[r+1]-f,m=(o-f)/h;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Me:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,r=[],s=[],o=[],a=new z,l=new _t;for(let m=0;m<=e;m++){const v=m/e;r[m]=this.getTangentAt(v,new z)}s[0]=new z,o[0]=new z;let u=Number.MAX_VALUE;const f=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=u&&(u=f,i.set(1,0,0)),d<=u&&(u=d,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(ot(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,v))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(ot(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],m*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class em extends Wi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,m=u-this.aY;l=h*f-m*d+this.aX,u=h*d+m*f+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class sw extends em{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,f,d){let h=(o-s)/u-(a-s)/(u+f)+(a-o)/f,m=(a-o)/f-(l-o)/(f+d)+(l-a)/d;h*=f,m*=f,r(o,a,h,m)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const ng=new z,ig=new z,Ff=new tm,Of=new tm,zf=new tm;class Hx extends Wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,f;this.closed||a>0?u=r[(a-1)%s]:(ig.subVectors(r[0],r[1]).add(r[0]),u=ig);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(ng.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=ng),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(u.distanceToSquared(d),m),S=Math.pow(d.distanceToSquared(h),m),p=Math.pow(h.distanceToSquared(f),m);S<1e-4&&(S=1),v<1e-4&&(v=S),p<1e-4&&(p=S),Ff.initNonuniformCatmullRom(u.x,d.x,h.x,f.x,v,S,p),Of.initNonuniformCatmullRom(u.y,d.y,h.y,f.y,v,S,p),zf.initNonuniformCatmullRom(u.z,d.z,h.z,f.z,v,S,p)}else this.curveType==="catmullrom"&&(Ff.initCatmullRom(u.x,d.x,h.x,f.x,this.tension),Of.initCatmullRom(u.y,d.y,h.y,f.y,this.tension),zf.initCatmullRom(u.z,d.z,h.z,f.z,this.tension));return i.set(Ff.calc(l),Of.calc(l),zf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function rg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function ow(n,e){const t=1-n;return t*t*e}function aw(n,e){return 2*(1-n)*n*e}function lw(n,e){return n*n*e}function Ta(n,e,t,i){return ow(n,e)+aw(n,t)+lw(n,i)}function uw(n,e){const t=1-n;return t*t*t*e}function cw(n,e){const t=1-n;return 3*t*t*n*e}function fw(n,e){return 3*(1-n)*n*n*e}function hw(n,e){return n*n*n*e}function Aa(n,e,t,i,r){return uw(n,e)+cw(n,t)+fw(n,i)+hw(n,r)}class Gx extends Wi{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Aa(e,r.x,s.x,o.x,a.x),Aa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dw extends Wi{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Aa(e,r.x,s.x,o.x,a.x),Aa(e,r.y,s.y,o.y,a.y),Aa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vx extends Wi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pw extends Wi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wx extends Wi{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ta(e,r.x,s.x,o.x),Ta(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xx extends Wi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ta(e,r.x,s.x,o.x),Ta(e,r.y,s.y,o.y),Ta(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yx extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],f=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(rg(a,l.x,u.x,f.x,d.x),rg(a,l.y,u.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Me().fromArray(r))}return this}}var Dd=Object.freeze({__proto__:null,ArcCurve:sw,CatmullRomCurve3:Hx,CubicBezierCurve:Gx,CubicBezierCurve3:dw,EllipseCurve:em,LineCurve:Vx,LineCurve3:pw,QuadraticBezierCurve:Wx,QuadraticBezierCurve3:Xx,SplineCurve:Yx});class mw extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const f=l[u];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Dd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class sg extends mw{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Vx(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Wx(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new Gx(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Yx(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new em(e,t,i,r,s,o,a,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qx extends sg{constructor(e){super(e),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new sg().fromJSON(r))}return this}}function gw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=$x(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=Sw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let f=a,d=l;for(let h=t;h<r;h+=t){const m=n[h],v=n[h+1];m<a&&(a=m),v<l&&(l=v),m>f&&(f=m),v>d&&(d=v)}u=Math.max(f-a,d-l),u=u!==0?32767/u:0}return Za(s,o,t,a,l,u,0),o}function $x(n,e,t,i,r){let s;if(r===Nw(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=og(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=og(o/i|0,n[o],n[o+1],s);return s&&Co(s,s.next)&&(Qa(s),s=s.next),s}function ys(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Co(t,t.next)||Vt(t.prev,t,t.next)===0)){if(Qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Za(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Aw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?_w(n,i,r,s):vw(n)){e.push(l.i,n.i,u.i),Qa(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=xw(ys(n),e),Za(n,e,t,i,r,s,2)):o===2&&yw(n,e,t,i,r,s):Za(ys(n),e,t,i,r,s,1);break}}}function vw(n){const e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,f=Math.min(r,s,o),d=Math.min(a,l,u),h=Math.max(r,s,o),m=Math.max(a,l,u);let v=i.next;for(;v!==e;){if(v.x>=f&&v.x<=h&&v.y>=d&&v.y<=m&&ua(r,a,s,l,o,u,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function _w(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Vt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,f=r.y,d=s.y,h=o.y,m=Math.min(a,l,u),v=Math.min(f,d,h),S=Math.max(a,l,u),p=Math.max(f,d,h),c=Ud(m,v,e,t,i),g=Ud(S,p,e,t,i);let x=n.prevZ,y=n.nextZ;for(;x&&x.z>=c&&y&&y.z<=g;){if(x.x>=m&&x.x<=S&&x.y>=v&&x.y<=p&&x!==r&&x!==o&&ua(a,f,l,d,u,h,x.x,x.y)&&Vt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=m&&y.x<=S&&y.y>=v&&y.y<=p&&y!==r&&y!==o&&ua(a,f,l,d,u,h,y.x,y.y)&&Vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=c;){if(x.x>=m&&x.x<=S&&x.y>=v&&x.y<=p&&x!==r&&x!==o&&ua(a,f,l,d,u,h,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=g;){if(y.x>=m&&y.x<=S&&y.y>=v&&y.y<=p&&y!==r&&y!==o&&ua(a,f,l,d,u,h,y.x,y.y)&&Vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Co(i,r)&&Zx(i,t,t.next,r)&&Ja(i,r)&&Ja(r,i)&&(e.push(i.i,t.i,r.i),Qa(t),Qa(t.next),t=n=r),t=t.next}while(t!==n);return ys(t)}function yw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bw(o,a)){let l=Jx(o,a);o=ys(o,o.next),l=ys(l,l.next),Za(o,e,t,i,r,s,0),Za(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Sw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=$x(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(Rw(u))}r.sort(Mw);for(let s=0;s<r.length;s++)t=ww(r[s],t);return t}function Mw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function ww(n,e){const t=Ew(n,e);if(!t)return e;const i=Jx(t,n);return ys(i,i.next),ys(t,t.next)}function Ew(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Co(n,t))return t;do{if(Co(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let f=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Kx(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Ja(t,n)&&(d<f||d===f&&(t.x>o.x||t.x===o.x&&Tw(o,t)))&&(o=t,f=d)}t=t.next}while(t!==a);return o}function Tw(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function Aw(n,e,t,i){let r=n;do r.z===0&&(r.z=Ud(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Cw(r)}function Cw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Ud(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Rw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Kx(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ua(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Kx(n,e,t,i,r,s,o,a)}function bw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Pw(n,e)&&(Ja(n,e)&&Ja(e,n)&&Lw(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||Co(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Co(n,e){return n.x===e.x&&n.y===e.y}function Zx(n,e,t,i){const r=Jl(Vt(n,e,t)),s=Jl(Vt(n,e,i)),o=Jl(Vt(t,i,n)),a=Jl(Vt(t,i,e));return!!(r!==s&&o!==a||r===0&&Zl(n,t,e)||s===0&&Zl(n,i,e)||o===0&&Zl(t,n,i)||a===0&&Zl(t,e,i))}function Zl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Jl(n){return n>0?1:n<0?-1:0}function Pw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Zx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ja(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function Lw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Jx(n,e){const t=Fd(n.i,n.x,n.y),i=Fd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function og(n,e,t,i){const r=Fd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nw(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Iw{static triangulate(e,t,i=2){return gw(e,t,i)}}class Ca{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ca.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];ag(e),lg(i,e);let o=e.length;t.forEach(ag);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,lg(i,t[l]);const a=Iw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function ag(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function lg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Lr extends nn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,f=l+1,d=e/a,h=t/l,m=[],v=[],S=[],p=[];for(let c=0;c<f;c++){const g=c*h-o;for(let x=0;x<u;x++){const y=x*d-s;v.push(y,-g,0),S.push(0,0,1),p.push(x/a),p.push(1-c/l)}}for(let c=0;c<l;c++)for(let g=0;g<a;g++){const x=g+u*c,y=g+u*(c+1),A=g+1+u*(c+1),E=g+1+u*c;m.push(x,y,E),m.push(y,A,E)}this.setIndex(m),this.setAttribute("position",new ft(v,3)),this.setAttribute("normal",new ft(S,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.width,e.height,e.widthSegments,e.heightSegments)}}class nm extends nn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],f=[];let d=e;const h=(t-e)/r,m=new z,v=new Me;for(let S=0;S<=r;S++){for(let p=0;p<=i;p++){const c=s+p/i*o;m.x=d*Math.cos(c),m.y=d*Math.sin(c),l.push(m.x,m.y,m.z),u.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,f.push(v.x,v.y)}d+=h}for(let S=0;S<r;S++){const p=S*(i+1);for(let c=0;c<i;c++){const g=c+p,x=g,y=g+i+1,A=g+i+2,E=g+1;a.push(x,y,E),a.push(y,A,E)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class im extends nn{constructor(e=new qx([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let f=0;f<e.length;f++)u(e[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(s,3)),this.setAttribute("uv",new ft(o,2));function u(f){const d=r.length/3,h=f.extractPoints(t);let m=h.shape;const v=h.holes;Ca.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,c=v.length;p<c;p++){const g=v[p];Ca.isClockWise(g)===!0&&(v[p]=g.reverse())}const S=Ca.triangulateShape(m,v);for(let p=0,c=v.length;p<c;p++){const g=v[p];m=m.concat(g)}for(let p=0,c=m.length;p<c;p++){const g=m[p];r.push(g.x,g.y,0),s.push(0,0,1),o.push(g.x,g.y)}for(let p=0,c=S.length;p<c;p++){const g=S[p],x=g[0]+d,y=g[1]+d,A=g[2]+d;i.push(x,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Dw(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new im(i,e.curveSegments)}}function Dw(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class hn extends nn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const f=[],d=new z,h=new z,m=[],v=[],S=[],p=[];for(let c=0;c<=i;c++){const g=[],x=c/i,y=o+x*a,A=e*Math.cos(y),E=Math.sqrt(e*e-A*A);let _=0;c===0&&o===0?_=.5/t:c===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){const P=M/t,b=r+P*s;d.x=-E*Math.cos(b),d.y=A,d.z=E*Math.sin(b),v.push(d.x,d.y,d.z),h.copy(d).normalize(),S.push(h.x,h.y,h.z),p.push(P+_,1-x),g.push(u++)}f.push(g)}for(let c=0;c<i;c++)for(let g=0;g<t;g++){const x=f[c][g+1],y=f[c][g],A=f[c+1][g],E=f[c+1][g+1];(c!==0||o>0)&&m.push(x,y,E),(c!==i-1||l<Math.PI)&&m.push(y,A,E)}this.setIndex(m),this.setAttribute("position",new ft(v,3)),this.setAttribute("normal",new ft(S,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hs extends nn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],d=[],h=new z,m=new z,v=new z;for(let S=0;S<=i;S++){const p=o+S/i*a;for(let c=0;c<=r;c++){const g=c/r*s;m.x=(e+t*Math.cos(p))*Math.cos(g),m.y=(e+t*Math.cos(p))*Math.sin(g),m.z=t*Math.sin(p),u.push(m.x,m.y,m.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),v.subVectors(m,h).normalize(),f.push(v.x,v.y,v.z),d.push(c/r),d.push(S/i)}}for(let S=1;S<=i;S++)for(let p=1;p<=r;p++){const c=(r+1)*S+p-1,g=(r+1)*(S-1)+p-1,x=(r+1)*(S-1)+p,y=(r+1)*S+p;l.push(c,g,y),l.push(g,x,y)}this.setIndex(l),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class rm extends nn{constructor(e=new Xx(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,l=new z,u=new Me;let f=new z;const d=[],h=[],m=[],v=[];S(),this.setIndex(v),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(m,2));function S(){for(let x=0;x<t;x++)p(x);p(s===!1?t:0),g(),c()}function p(x){f=e.getPointAt(x/t,f);const y=o.normals[x],A=o.binormals[x];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,M=Math.sin(_),P=-Math.cos(_);l.x=P*y.x+M*A.x,l.y=P*y.y+M*A.y,l.z=P*y.z+M*A.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,d.push(a.x,a.y,a.z)}}function c(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){const A=(r+1)*(x-1)+(y-1),E=(r+1)*x+(y-1),_=(r+1)*x+y,M=(r+1)*(x-1)+y;v.push(A,E,M),v.push(E,_,M)}}function g(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)u.x=x/t,u.y=y/r,m.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rm(new Dd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ro(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(ug(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ug(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Un(n){const e={};for(let t=0;t<n.length;t++){const i=Ro(n[t]);for(const r in i)e[r]=i[r]}return e}function ug(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Uw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const ja={clone:Ro,merge:Un};var Fw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ow=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fw,this.fragmentShader=Ow,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=Uw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class jx extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Je extends Ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nd,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zw extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bw extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Nc extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ey extends Nc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Bf=new _t,cg=new z,fg=new z;class sm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(cg),fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Bf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===$a||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(Bf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ql=new z,jl=new Es,Di=new z;class ty extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ql,jl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,jl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ql,jl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,jl,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xr=new z,hg=new Me,dg=new Me;class Xn extends ty{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=uc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uc*2*Math.atan(Math.tan(hf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,hg,dg),t.subVectors(dg,hg)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class kw extends sm{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=uc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ny extends Nc{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new kw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Hw extends sm{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}}class Od extends Nc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Hw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class om extends ty{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Gw extends sm{constructor(){super(new om(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zd extends Nc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Gw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ys=-90,qs=1;class Bd extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xn(Ys,qs,e,t);r.layers=this.layers,this.add(r);const s=new Xn(Ys,qs,e,t);s.layers=this.layers,this.add(s);const o=new Xn(Ys,qs,e,t);o.layers=this.layers,this.add(o);const a=new Xn(Ys,qs,e,t);a.layers=this.layers,this.add(a);const l=new Xn(Ys,qs,e,t);l.layers=this.layers,this.add(l);const u=new Xn(Ys,qs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,h,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Vw extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Ww{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Xw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Xw(){this._document.hidden===!1&&this.reset()}function pg(n,e,t,i){const r=Yw(i);switch(t){case yx:return n*e;case $p:return n*e/r.components*r.byteLength;case Kp:return n*e/r.components*r.byteLength;case xs:return n*e*2/r.components*r.byteLength;case Zp:return n*e*2/r.components*r.byteLength;case Sx:return n*e*3/r.components*r.byteLength;case ki:return n*e*4/r.components*r.byteLength;case Jp:return n*e*4/r.components*r.byteLength;case Eu:case Tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Au:case Cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case id:case sd:return Math.max(n,16)*Math.max(e,8)/4;case nd:case rd:return Math.max(n,8)*Math.max(e,8)/2;case od:case ad:case ud:case cd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ld:case ic:case fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case md:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _d:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Md:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ed:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Td:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ad:case Cd:case Rd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bd:case Pd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rc:case Ld:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yw(n){switch(n){case ii:case gx:return{byteLength:1,components:1};case qa:case vx:case kn:return{byteLength:2,components:1};case Yp:case qp:return{byteLength:2,components:4};case Vi:case Xp:case Ri:return{byteLength:4,components:1};case _x:case xx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zp}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function iy(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function qw(n){const e=new WeakMap;function t(a,l){const u=a.array,f=a.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,f),a.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){const f=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,f);else{d.sort((m,v)=>m.start-v.start);let h=0;for(let m=1;m<d.length;m++){const v=d[h],S=d[m];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++h,d[h]=S)}d.length=h+1;for(let m=0,v=d.length;m<v;m++){const S=d[m];n.bufferSubData(u,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var $w=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kw=`#ifdef USE_ALPHAHASH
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
#endif`,Zw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eE=`#ifdef USE_AOMAP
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
#endif`,tE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nE=`#ifdef USE_BATCHING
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
#endif`,iE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aE=`#ifdef USE_IRIDESCENCE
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
#endif`,lE=`#ifdef USE_BUMPMAP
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
#endif`,uE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vE=`#define PI 3.141592653589793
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
} // validated`,_E=`vec3 transformedNormal = objectNormal;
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
#endif`,xE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ME=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wE="gl_FragColor = linearToOutputTexel( gl_FragColor );",EE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TE=`#ifdef USE_ENVMAP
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
#endif`,AE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,CE=`#ifdef USE_ENVMAP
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
#endif`,RE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bE=`#ifdef USE_ENVMAP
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
#endif`,PE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DE=`#ifdef USE_GRADIENTMAP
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
}`,UE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,BE=`#ifdef USE_ENVMAP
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
#endif`,kE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WE=`PhysicalMaterial material;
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
#endif`,XE=`uniform sampler2D dfgLUT;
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
}`,YE=`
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
#endif`,qE=`#if defined( RE_IndirectDiffuse )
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
#endif`,$E=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iT=`#if defined( USE_POINTS_UV )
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
#endif`,rT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aT=`#if defined( USE_MORPHCOLORS )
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
#endif`,lT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uT=`#ifdef USE_MORPHTARGETS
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
#endif`,cT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gT=`#ifdef USE_NORMALMAP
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
#endif`,vT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_T=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ST=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ET=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NT=`float getShadowMask() {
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
}`,IT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DT=`#ifdef USE_SKINNING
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
#endif`,UT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FT=`#ifdef USE_SKINNING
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
#endif`,OT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HT=`#ifdef USE_TRANSMISSION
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
#endif`,GT=`#ifdef USE_TRANSMISSION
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
#endif`,VT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$T=`uniform sampler2D t2D;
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
}`,KT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZT=`uniform float backgroundBlurriness;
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
}`,JT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jT=`#include <common>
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
}`,eA=`#if DEPTH_PACKING == 3200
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
}`,tA=`#define DISTANCE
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
}`,nA=`#define DISTANCE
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
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sA=`uniform float scale;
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
}`,oA=`uniform vec3 diffuse;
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
}`,aA=`#include <common>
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
}`,lA=`uniform vec3 diffuse;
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
}`,uA=`#define LAMBERT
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
}`,cA=`#define LAMBERT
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
}`,fA=`#define MATCAP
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
}`,hA=`#define MATCAP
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
}`,dA=`#define NORMAL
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
}`,pA=`#define NORMAL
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
}`,mA=`#define PHONG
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
}`,gA=`#define PHONG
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
}`,vA=`#define STANDARD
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
}`,_A=`#define STANDARD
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
}`,xA=`#define TOON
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
}`,yA=`#define TOON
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
}`,SA=`uniform float size;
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
}`,MA=`uniform vec3 diffuse;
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
}`,wA=`#include <common>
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
}`,EA=`uniform vec3 color;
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
}`,TA=`uniform float rotation;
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
}`,AA=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:$w,alphahash_pars_fragment:Kw,alphamap_fragment:Zw,alphamap_pars_fragment:Jw,alphatest_fragment:Qw,alphatest_pars_fragment:jw,aomap_fragment:eE,aomap_pars_fragment:tE,batching_pars_vertex:nE,batching_vertex:iE,begin_vertex:rE,beginnormal_vertex:sE,bsdfs:oE,iridescence_fragment:aE,bumpmap_pars_fragment:lE,clipping_planes_fragment:uE,clipping_planes_pars_fragment:cE,clipping_planes_pars_vertex:fE,clipping_planes_vertex:hE,color_fragment:dE,color_pars_fragment:pE,color_pars_vertex:mE,color_vertex:gE,common:vE,defaultnormal_vertex:_E,displacementmap_pars_vertex:xE,displacementmap_vertex:yE,emissivemap_fragment:SE,emissivemap_pars_fragment:ME,colorspace_fragment:wE,colorspace_pars_fragment:EE,envmap_fragment:TE,envmap_common_pars_fragment:AE,envmap_pars_fragment:CE,envmap_pars_vertex:RE,envmap_physical_pars_fragment:BE,envmap_vertex:bE,fog_vertex:PE,fog_pars_vertex:LE,fog_fragment:NE,fog_pars_fragment:IE,gradientmap_pars_fragment:DE,lightmap_pars_fragment:UE,lights_lambert_fragment:FE,lights_lambert_pars_fragment:OE,lights_pars_begin:zE,lights_toon_fragment:kE,lights_toon_pars_fragment:HE,lights_phong_fragment:GE,lights_phong_pars_fragment:VE,lights_physical_fragment:WE,lights_physical_pars_fragment:XE,lights_fragment_begin:YE,lights_fragment_maps:qE,lights_fragment_end:$E,lightprobes_pars_fragment:KE,logdepthbuf_fragment:ZE,logdepthbuf_pars_fragment:JE,logdepthbuf_pars_vertex:QE,logdepthbuf_vertex:jE,map_fragment:eT,map_pars_fragment:tT,map_particle_fragment:nT,map_particle_pars_fragment:iT,metalnessmap_fragment:rT,metalnessmap_pars_fragment:sT,morphinstance_vertex:oT,morphcolor_vertex:aT,morphnormal_vertex:lT,morphtarget_pars_vertex:uT,morphtarget_vertex:cT,normal_fragment_begin:fT,normal_fragment_maps:hT,normal_pars_fragment:dT,normal_pars_vertex:pT,normal_vertex:mT,normalmap_pars_fragment:gT,clearcoat_normal_fragment_begin:vT,clearcoat_normal_fragment_maps:_T,clearcoat_pars_fragment:xT,iridescence_pars_fragment:yT,opaque_fragment:ST,packing:MT,premultiplied_alpha_fragment:wT,project_vertex:ET,dithering_fragment:TT,dithering_pars_fragment:AT,roughnessmap_fragment:CT,roughnessmap_pars_fragment:RT,shadowmap_pars_fragment:bT,shadowmap_pars_vertex:PT,shadowmap_vertex:LT,shadowmask_pars_fragment:NT,skinbase_vertex:IT,skinning_pars_vertex:DT,skinning_vertex:UT,skinnormal_vertex:FT,specularmap_fragment:OT,specularmap_pars_fragment:zT,tonemapping_fragment:BT,tonemapping_pars_fragment:kT,transmission_fragment:HT,transmission_pars_fragment:GT,uv_pars_fragment:VT,uv_pars_vertex:WT,uv_vertex:XT,worldpos_vertex:YT,background_vert:qT,background_frag:$T,backgroundCube_vert:KT,backgroundCube_frag:ZT,cube_vert:JT,cube_frag:QT,depth_vert:jT,depth_frag:eA,distance_vert:tA,distance_frag:nA,equirect_vert:iA,equirect_frag:rA,linedashed_vert:sA,linedashed_frag:oA,meshbasic_vert:aA,meshbasic_frag:lA,meshlambert_vert:uA,meshlambert_frag:cA,meshmatcap_vert:fA,meshmatcap_frag:hA,meshnormal_vert:dA,meshnormal_frag:pA,meshphong_vert:mA,meshphong_frag:gA,meshphysical_vert:vA,meshphysical_frag:_A,meshtoon_vert:xA,meshtoon_frag:yA,points_vert:SA,points_frag:MA,shadow_vert:wA,shadow_frag:EA,sprite_vert:TA,sprite_frag:AA},Re={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},zi={basic:{uniforms:Un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Un([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Un([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Un([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Un([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Un([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Un([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Un([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Un([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Un([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:Un([Re.common,Re.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:Un([Re.lights,Re.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};zi.physical={uniforms:Un([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const eu={r:0,b:0,g:0},CA=new _t,ry=new qe;ry.set(-1,0,0,0,1,0,0,0,1);function RA(n,e,t,i,r,s){const o=new Qe(0);let a=r===!0?0:1,l,u,f=null,d=0,h=null;function m(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const y=g.backgroundBlurriness>0;x=e.get(x,y)}return x}function v(g){let x=!1;const y=m(g);y===null?p(o,a):y&&y.isColor&&(p(y,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(g,x){const y=m(x);y&&y.isCubeTexture?(u===void 0&&(u=new we(new kt(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Ro(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(CA.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ry),u.material.toneMapped=ct.getTransfer(y.colorSpace)!==Et,(f!==y||d!==y.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,h=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new Lr(2,2),new $n({name:"BackgroundMaterial",uniforms:Ro(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,h=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function p(g,x){g.getRGB(eu,Qx(n)),t.buffers.color.setClear(eu.r,eu.g,eu.b,x,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),a=x,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,p(o,a)},render:v,addToRenderList:S,dispose:c}}function bA(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(O,V,q,F,K){let te=!1;const B=d(O,F,q,V);s!==B&&(s=B,u(s.object)),te=m(O,F,q,K),te&&v(O,F,q,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,y(O,V,q,F),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function u(O){return n.bindVertexArray(O)}function f(O){return n.deleteVertexArray(O)}function d(O,V,q,F){const K=F.wireframe===!0;let te=i[V.id];te===void 0&&(te={},i[V.id]=te);const B=O.isInstancedMesh===!0?O.id:0;let L=te[B];L===void 0&&(L={},te[B]=L);let N=L[q.id];N===void 0&&(N={},L[q.id]=N);let X=N[K];return X===void 0&&(X=h(l()),N[K]=X),X}function h(O){const V=[],q=[],F=[];for(let K=0;K<t;K++)V[K]=0,q[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:q,attributeDivisors:F,object:O,attributes:{},index:null}}function m(O,V,q,F){const K=s.attributes,te=V.attributes;let B=0;const L=q.getAttributes();for(const N in L)if(L[N].location>=0){const j=K[N];let ce=te[N];if(ce===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(ce=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(ce=O.instanceColor)),j===void 0||j.attribute!==ce||ce&&j.data!==ce.data)return!0;B++}return s.attributesNum!==B||s.index!==F}function v(O,V,q,F){const K={},te=V.attributes;let B=0;const L=q.getAttributes();for(const N in L)if(L[N].location>=0){let j=te[N];j===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(j=O.instanceColor));const ce={};ce.attribute=j,j&&j.data&&(ce.data=j.data),K[N]=ce,B++}s.attributes=K,s.attributesNum=B,s.index=F}function S(){const O=s.newAttributes;for(let V=0,q=O.length;V<q;V++)O[V]=0}function p(O){c(O,0)}function c(O,V){const q=s.newAttributes,F=s.enabledAttributes,K=s.attributeDivisors;q[O]=1,F[O]===0&&(n.enableVertexAttribArray(O),F[O]=1),K[O]!==V&&(n.vertexAttribDivisor(O,V),K[O]=V)}function g(){const O=s.newAttributes,V=s.enabledAttributes;for(let q=0,F=V.length;q<F;q++)V[q]!==O[q]&&(n.disableVertexAttribArray(q),V[q]=0)}function x(O,V,q,F,K,te,B){B===!0?n.vertexAttribIPointer(O,V,q,K,te):n.vertexAttribPointer(O,V,q,F,K,te)}function y(O,V,q,F){S();const K=F.attributes,te=q.getAttributes(),B=V.defaultAttributeValues;for(const L in te){const N=te[L];if(N.location>=0){let X=K[L];if(X===void 0&&(L==="instanceMatrix"&&O.instanceMatrix&&(X=O.instanceMatrix),L==="instanceColor"&&O.instanceColor&&(X=O.instanceColor)),X!==void 0){const j=X.normalized,ce=X.itemSize,Ce=e.get(X);if(Ce===void 0)continue;const ne=Ce.buffer,fe=Ce.type,xe=Ce.bytesPerElement,he=fe===n.INT||fe===n.UNSIGNED_INT||X.gpuType===Xp;if(X.isInterleavedBufferAttribute){const me=X.data,Oe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,it=X.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ne=0;Ne<N.locationSize;Ne++)c(N.location+Ne,me.meshPerAttribute);O.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ne=0;Ne<N.locationSize;Ne++)p(N.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Ne=0;Ne<N.locationSize;Ne++)x(N.location+Ne,ce/N.locationSize,fe,j,Oe*xe,(it+ce/N.locationSize*Ne)*xe,he)}else{if(X.isInstancedBufferAttribute){for(let me=0;me<N.locationSize;me++)c(N.location+me,X.meshPerAttribute);O.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let me=0;me<N.locationSize;me++)p(N.location+me);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let me=0;me<N.locationSize;me++)x(N.location+me,ce/N.locationSize,fe,j,ce*xe,ce/N.locationSize*me*xe,he)}}else if(B!==void 0){const j=B[L];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(N.location,j);break;case 3:n.vertexAttrib3fv(N.location,j);break;case 4:n.vertexAttrib4fv(N.location,j);break;default:n.vertexAttrib1fv(N.location,j)}}}}g()}function A(){P();for(const O in i){const V=i[O];for(const q in V){const F=V[q];for(const K in F){const te=F[K];for(const B in te)f(te[B].object),delete te[B];delete F[K]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;const V=i[O.id];for(const q in V){const F=V[q];for(const K in F){const te=F[K];for(const B in te)f(te[B].object),delete te[B];delete F[K]}}delete i[O.id]}function _(O){for(const V in i){const q=i[V];for(const F in q){const K=q[F];if(K[O.id]===void 0)continue;const te=K[O.id];for(const B in te)f(te[B].object),delete te[B];delete K[O.id]}}}function M(O){for(const V in i){const q=i[V],F=O.isInstancedMesh===!0?O.id:0,K=q[F];if(K!==void 0){for(const te in K){const B=K[te];for(const L in B)f(B[L].object),delete B[L];delete K[te]}delete q[F],Object.keys(q).length===0&&delete i[V]}}}function P(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:p,disableUnusedAttributes:g}}function PA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let m=0;m<f;m++)h+=u[m];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function LA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==ki&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const M=_===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==ii&&_!==Ri&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const f=l(u);f!==u&&(Ye("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),c=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:p,maxAttributes:c,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,maxSamples:A,samples:E}}function NA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new wr,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const m=d.length!==0||h||i!==0||r;return r=h,i=d.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,m){const v=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,c=n.get(d);if(!r||v===null||v.length===0||s&&!p)s?f(null):u();else{const g=s?0:i,x=g*4;let y=c.clippingState||null;l.value=y,y=f(v,h,x,m);for(let A=0;A!==x;++A)y[A]=t[A];c.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,h,m,v){const S=d!==null?d.length:0;let p=null;if(S!==0){if(p=l.value,v!==!0||p===null){const c=m+S*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(p===null||p.length<c)&&(p=new Float32Array(c));for(let x=0,y=m;x!==S;++x,y+=4)o.copy(d[x]).applyMatrix4(g,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}class am extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new zx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new kt(5,5,5),s=new $n({name:"CubemapFromEquirect",uniforms:Ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qn,blending:fs});s.uniforms.tEquirect.value=t;const o=new we(r,s),a=t.minFilter;return t.minFilter===br&&(t.minFilter=qn),new Bd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const mg=256,IA=3,DA=20,sy=256,oy=16,UA=3,FA=new z,OA=new Qe;class fc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bd(1,10,null),this._boxMesh=new we(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=FA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(OA));const p=new Bd(i,r,f);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=v,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_g(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mg,N1(e))}_fromTexture(e,t){e.mapping===Eo||e.mapping===Ya?this._setSize(e.image.length===0?mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=gg(e,!1,!1),i=Math.log2(e)-IA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Eo||e.mapping===Ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=_g()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zA(),this._integrationMaterial=BA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/oy);for(let o=0;o<=i;o++){const a=fc.lodToRoughness(o,i);if(o>i-UA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(sy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function gg(n,e,t){return new am(n,{minFilter:br,generateMipmaps:e,type:kn,colorSpace:sc,depthBuffer:t})}function ol(n,e,t){return new $n({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Qn,blending:fs,depthTest:!1,depthWrite:!1})}function zA(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sy}u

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
	`)}function BA(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oy}},`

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
	`)}function kA(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DA}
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
	`)}function vg(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _g(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function HA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,m=!1){return h==null?null:m?o(h):s(h)}function s(h){if(h&&h.isTexture){const m=h.mapping;if(m===wu||m===lf)if(e.has(h)){const v=e.get(h).texture;return a(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const S=new am(v.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",u),a(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const m=h.mapping,v=m===wu||m===lf,S=m===Eo||m===Ya;if(v||S){let p=t.get(h);const c=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==c)return i===null&&(i=new fc(n)),p=v?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const g=h.image;return v&&g&&g.height>0||S&&g&&l(g)?(i===null&&(i=new fc(n)),p=v?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function a(h,m){return m===wu?h.mapping=Eo:m===lf&&(h.mapping=Ya),h}function l(h){let m=0;const v=6;for(let S=0;S<v;S++)h[S]!==void 0&&m++;return m===v}function u(h){const m=h.target;m.removeEventListener("dispose",u);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function f(h){const m=h.target;m.removeEventListener("dispose",f);const v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function GA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ru("WebGLRenderer: "+i+" extension not supported."),r}}}function VA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const S=s.get(v);S&&(e.remove(S),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(v,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function f(v){const S=v.attributes;for(const p in S)e.update(S[p],n.ARRAY_BUFFER)}function d(v){const S=v.index,p=v.attributes.position;let c=0;if(p===void 0)return;const g=S!==null?S.array.length:p.array.length/3-1,x=p.count>=65535?Dx:Ix,y=new x(Math.ceil(g/3)*6,1),A=y.array;if(S!==null){const _=S.array;c=S.version;for(let M=0,P=0;M<g;M+=3){const b=_[M+0],O=_[M+1],V=_[M+2];A[P++]=b,A[P++]=O,A[P++]=O,A[P++]=V,A[P++]=V,A[P++]=b}}else{c=p.version;for(let _=0,M=0;_<g;_+=3){const P=_+0,b=_+1,O=_+2;A[M++]=P,A[M++]=b,A[M++]=b,A[M++]=O,A[M++]=O,A[M++]=P}}y.version=c;const E=s.get(v);E&&e.remove(E),s.set(v,y)}function h(v){const S=s.get(v);if(S){const p=v.index;p!==null&&S.version<p.version&&d(v)}else d(v);return s.get(v)}function m(){for(const v in r){const S=r[v].deref();S!==void 0&&l(S)}}return{get:u,update:f,getWireframeAttribute:h,dispose:m}}function WA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function u(d,h,m){m!==0&&(n.drawElementsInstanced(i,h,s,d*o,m),t.update(h,i,m))}function f(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,m);let S=0;for(let p=0;p<m;p++)S+=h[p];t.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function XA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function YA(n,e,t){const i=new WeakMap,r=new Gt;function s(o,a,l){const u=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let b=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var m=b;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),S===!0&&(y=2),p===!0&&(y=3);let A=a.attributes.position.count*y,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const _=new Float32Array(A*E*4*d),M=new bx(_,A,E,d);M.type=Ri,M.needsUpdate=!0;const P=y*4;for(let O=0;O<d;O++){const V=c[O],q=g[O],F=x[O],K=A*E*4*O;for(let te=0;te<V.count;te++){const B=te*P;v===!0&&(r.fromBufferAttribute(V,te),_[K+B+0]=r.x,_[K+B+1]=r.y,_[K+B+2]=r.z,_[K+B+3]=0),S===!0&&(r.fromBufferAttribute(q,te),_[K+B+4]=r.x,_[K+B+5]=r.y,_[K+B+6]=r.z,_[K+B+7]=0),p===!0&&(r.fromBufferAttribute(F,te),_[K+B+8]=r.x,_[K+B+9]=r.y,_[K+B+10]=r.z,_[K+B+11]=F.itemSize===4?r.w:1)}}h={count:d,texture:M,size:new Me(A,E)},i.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let v=0;for(let p=0;p<u.length;p++)v+=u[p];const S=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function qA(n,e,t,i,r){let s=new WeakMap;function o(u){const f=r.render.frame,d=u.geometry,h=e.get(u,d);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==f&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return h}function a(){s=new WeakMap}function l(u){const f=u.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const $A={[Bp]:"LINEAR_TONE_MAPPING",[kp]:"REINHARD_TONE_MAPPING",[Hp]:"CINEON_TONE_MAPPING",[bc]:"ACES_FILMIC_TONE_MAPPING",[Vp]:"AGX_TONE_MAPPING",[Wp]:"NEUTRAL_TONE_MAPPING",[Gp]:"CUSTOM_TONE_MAPPING"};function KA(n,e,t,i,r,s){const o=new Hn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const f=new nn;f.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ft([0,2,0,0,2,0],2));const d=new jx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new we(f,d),m=new om(-1,1,1,-1,0,1);let v=null,S=null,p=!1,c,g=null,x=[],y=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let _=0;_<x.length;_++){const M=x[_];M.setSize&&M.setSize(A,E)}},this.setEffects=function(A){x=A,y=x.length>0&&x[0].isRenderPass===!0;const E=o.width,_=o.height;x.length>0&&a===null&&(a=new Hn(E,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(E,_,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&x.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new Ao(E,_),s===!0&&(u.format=Pr,u.type=To)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<x.length;P++){const b=x[P];b.setSize&&b.setSize(E,_),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(A,E){if(p||A.toneMapping===sr&&x.length===0)return!1;if(g=E,E!==null){const _=E.width,M=E.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return y===!1&&A.setRenderTarget(o),c=A.toneMapping,A.toneMapping=sr,!0},this.hasRenderPass=function(){return y},this.end=function(A,E){A.toneMapping=c,p=!0;let _=o,M=a;for(let P=0;P<x.length;P++){const b=x[P];b.enabled!==!1&&(b.render(A,M,_,E),b.needsSwap!==!1&&(_=M,M=M===a?l:a))}if(v!==A.outputColorSpace||S!==A.toneMapping){v=A.outputColorSpace,S=A.toneMapping,d.defines={},ct.getTransfer(v)===Et&&(d.defines.SRGB_TRANSFER="");const P=$A[S];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(g),A.render(h,m),g=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),d.dispose()}}const ay=new Pn,ly=new Ao(1,1),uy=new Bx(1),cy=new bx,fy=new z1,hy=new zx,xg=[],yg=[],Sg=new Float32Array(16),Mg=new Float32Array(9),wg=new Float32Array(4);function Uo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=xg[r];if(s===void 0&&(s=new Float32Array(r),xg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ic(n,e){let t=yg[e];t===void 0&&(t=new Int32Array(e),yg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function JA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function QA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function jA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function e2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;wg.set(i),n.uniformMatrix2fv(this.addr,!1,wg),ln(t,i)}}function t2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Mg.set(i),n.uniformMatrix3fv(this.addr,!1,Mg),ln(t,i)}}function n2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Sg.set(i),n.uniformMatrix4fv(this.addr,!1,Sg),ln(t,i)}}function i2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function r2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function s2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function o2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function a2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function l2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function u2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function c2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function Dc(n){return n.version===0&&(n.compareFunction=Ex,n.needsUpdate=!0),n}function f2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Dc(ly):s=ay,t.setTexture2D(e||s,r)}function h2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fy,r)}function d2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Dc(uy):s=hy,t.setTextureCube(e||s,r)}function p2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||cy,r)}function m2(n){switch(n){case 5126:return ZA;case 35664:return JA;case 35665:return QA;case 35666:return jA;case 35674:return e2;case 35675:return t2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return r2;case 35668:case 35672:return s2;case 35669:case 35673:return o2;case 5125:return a2;case 36294:return l2;case 36295:return u2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return f2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}function g2(n,e){n.uniform1fv(this.addr,e)}function v2(n,e){const t=Uo(e,this.size,2);n.uniform2fv(this.addr,t)}function _2(n,e){const t=Uo(e,this.size,3);n.uniform3fv(this.addr,t)}function x2(n,e){const t=Uo(e,this.size,4);n.uniform4fv(this.addr,t)}function y2(n,e){const t=Uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function S2(n,e){const t=Uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function M2(n,e){const t=Uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function w2(n,e){n.uniform1iv(this.addr,e)}function E2(n,e){n.uniform2iv(this.addr,e)}function T2(n,e){n.uniform3iv(this.addr,e)}function A2(n,e){n.uniform4iv(this.addr,e)}function C2(n,e){n.uniform1uiv(this.addr,e)}function R2(n,e){n.uniform2uiv(this.addr,e)}function b2(n,e){n.uniform3uiv(this.addr,e)}function P2(n,e){n.uniform4uiv(this.addr,e)}function L2(n,e,t){const i=this.cache,r=e.length,s=Ic(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Dc(ly):o=ay;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function N2(n,e,t){const i=this.cache,r=e.length,s=Ic(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fy,s[o])}function I2(n,e,t){const i=this.cache,r=e.length,s=Ic(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Dc(uy):o=hy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function D2(n,e,t){const i=this.cache,r=e.length,s=Ic(t,r);an(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cy,s[o])}function U2(n){switch(n){case 5126:return g2;case 35664:return v2;case 35665:return _2;case 35666:return x2;case 35674:return y2;case 35675:return S2;case 35676:return M2;case 5124:case 35670:return w2;case 35667:case 35671:return E2;case 35668:case 35672:return T2;case 35669:case 35673:return A2;case 5125:return C2;case 36294:return R2;case 36295:return b2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return N2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return D2}}class F2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=m2(t.type)}}class O2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U2(t.type)}}class z2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const kf=/(\w+)(\])?(\[|\.)?/g;function Eg(n,e){n.seq.push(e),n.map[e.id]=e}function B2(n,e,t){const i=n.name,r=i.length;for(kf.lastIndex=0;;){const s=kf.exec(i),o=kf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Eg(t,u===void 0?new F2(a,n,e):new O2(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new z2(a),Eg(t,d)),t=d}}}class bu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);B2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Tg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const k2=37297;let H2=0;function G2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ag=new qe;function V2(n){ct._getMatrix(Ag,ct.workingColorSpace,n);const e=`mat3( ${Ag.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case oc:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+G2(n.getShaderSource(e),a)}else return s}function W2(n,e){const t=V2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const X2={[Bp]:"Linear",[kp]:"Reinhard",[Hp]:"Cineon",[bc]:"ACESFilmic",[Vp]:"AgX",[Wp]:"Neutral",[Gp]:"Custom"};function Y2(n,e){const t=X2[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const tu=new z;function q2(){ct.getLuminanceCoefficients(tu);const n=tu.x.toFixed(4),e=tu.y.toFixed(4),t=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function K2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Z2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ca(n){return n!==""}function Rg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J2=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(n){return n.replace(J2,Q2)}function Q2(n,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kd(t)}const j2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pg(n){return n.replace(j2,eC)}function eC(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const tC={[Mu]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function nC(n){return tC[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const iC={[Ya]:"ENVMAP_MODE_REFRACTION"};function rC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sC={[px]:"ENVMAP_BLENDING_MULTIPLY",[g1]:"ENVMAP_BLENDING_MIX",[v1]:"ENVMAP_BLENDING_ADD"};function oC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sC[n.combine]||"ENVMAP_BLENDING_NONE"}function aC(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=nC(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=rC(t),d=oC(t),h=$2(t),m=K2(s),v=r.createProgram();let S,p,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(S=[Lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[Lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?et.tonemapping_pars_fragment:"",t.toneMapping!==sr?Y2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,W2("linearToOutputTexel",t.outputColorSpace),q2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=kd(o),o=Rg(o,t),o=bg(o,t),a=kd(a),a=Rg(a,t),a=bg(a,t),o=Pg(o),a=Pg(a),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===L0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===L0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const g=c+S+o,x=c+p+a,y=Tg(r,r.VERTEX_SHADER,g),A=Tg(r,r.FRAGMENT_SHADER,x);r.attachShader(v,y),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(b){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(v)||"",V=r.getShaderInfoLog(y)||"",q=r.getShaderInfoLog(A)||"",F=O.trim(),K=V.trim(),te=q.trim();let B=!0,L=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,y,A);else{const N=Cg(r,y,"vertex"),X=Cg(r,A,"fragment");vt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+N+`
`+X)}else F!==""?Ye("WebGLProgram: Program Info Log:",F):(K===""||te==="")&&(L=!1);L&&(b.diagnostics={runnable:B,programLog:F,vertexShader:{log:K,prefix:S},fragmentShader:{log:te,prefix:p}})}r.deleteShader(y),r.deleteShader(A),_=new bu(r,v),M=Z2(r,v)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(v,k2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=A,this}let lC=0;class uC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new cC(e),t.set(e,i)),i}}class cC{constructor(e){this.id=lC++,this.code=e,this.usedTimes=0}}function fC(n){return n===xs||n===ic||n===rc}function hC(n,e,t,i,r,s){const o=new Px,a=new uC,l=new Set,u=[],f=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,M,P,b,O,V){const q=b.fog,F=O.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,te=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||K,te),L=h[_.type];let N=i.precision;_.precision!==null&&(N=i.getMaxPrecision(_.precision),N!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));const X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=X!==void 0?X.length:0;let ce=0;F.morphAttributes.position!==void 0&&(ce=1),F.morphAttributes.normal!==void 0&&(ce=2),F.morphAttributes.color!==void 0&&(ce=3);let Ce,ne,fe,xe;if(L){const ae=zi[L];Ce=ae.vertexShader,ne=ae.fragmentShader}else{Ce=_.vertexShader,ne=_.fragmentShader;const ae=a.getVertexShaderStage(_),ye=a.getFragmentShaderStage(_);a.update(_,ae,ye),fe=ae.id,xe=ye.id}const he=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Oe=O.isInstancedMesh===!0,it=O.isBatchedMesh===!0,Ne=!!_.map,tt=!!_.matcap,$e=!!B,Ve=$e&&B.isPMREMTexture===!0,Tt=!!_.aoMap,xt=!!_.lightMap,We=!!_.bumpMap&&_.wireframe===!1,rt=!!_.normalMap,bt=!!_.displacementMap,nt=!!_.emissiveMap,Yt=!!_.metalnessMap,yt=!!_.roughnessMap,Pt=_.anisotropy>0,G=_.clearcoat>0,qt=_.diffuseRoughness>0,je=_.dispersion>0,Xe=_.retroreflectivity>0,Se=_.iridescence>0,wt=_.sheen>0,Pe=_.transmission>0,He=Pt&&!!_.anisotropyMap,R=G&&!!_.clearcoatMap,w=G&&!!_.clearcoatNormalMap,$=G&&!!_.clearcoatRoughnessMap,ue=qt&&!!_.diffuseRoughnessMap,oe=Se&&!!_.iridescenceMap,de=Se&&!!_.iridescenceThicknessMap,ve=wt&&!!_.sheenColorMap,re=wt&&!!_.sheenRoughnessMap,se=!!_.specularMap,ge=!!_.specularColorMap,C=!!_.specularIntensityMap,W=Pe&&!!_.transmissionMap,Y=Pe&&!!_.thicknessMap,I=!!_.gradientMap,k=!!_.alphaMap,Z=_.alphaTest>0,le=!!_.alphaHash,D=!!_.extensions;let U=sr;_.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(U=n.toneMapping);const ee=Ve?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,pe={shaderID:L,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:ne,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:it,batchingColor:it&&O._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&O.instanceColor!==null,instancingMorph:Oe&&O.morphTexture!==null,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:tt,envMap:$e,envMapMode:$e&&B.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?ee.length-1:null,envMapSize:Ve?ee[0].width:null,aoMap:Tt,lightMap:xt,bumpMap:We,normalMap:rt,displacementMap:bt,emissiveMap:nt,normalMapObjectSpace:rt&&_.normalMapType===y1,normalMapTangentSpace:rt&&_.normalMapType===Nd,packedNormalMap:rt&&_.normalMapType===Nd&&fC(_.normalMap.format),metalnessMap:Yt,roughnessMap:yt,anisotropy:Pt,anisotropyMap:He,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:qt,diffuseRoughnessMap:ue,dispersion:je,retroreflection:Xe,iridescence:Se,iridescenceMap:oe,iridescenceThicknessMap:de,sheen:wt,sheenColorMap:ve,sheenRoughnessMap:re,specularMap:se,specularColorMap:ge,specularIntensityMap:C,transmission:Pe,transmissionMap:W,thicknessMap:Y,gradientMap:I,opaque:_.transparent===!1&&_.blending===wa&&_.alphaToCoverage===!1,alphaMap:k,alphaTest:Z,alphaHash:le,combine:_.combine,mapUv:Ne&&m(_.map.channel),aoMapUv:Tt&&m(_.aoMap.channel),lightMapUv:xt&&m(_.lightMap.channel),bumpMapUv:We&&m(_.bumpMap.channel),normalMapUv:rt&&m(_.normalMap.channel),displacementMapUv:bt&&m(_.displacementMap.channel),emissiveMapUv:nt&&m(_.emissiveMap.channel),metalnessMapUv:Yt&&m(_.metalnessMap.channel),roughnessMapUv:yt&&m(_.roughnessMap.channel),anisotropyMapUv:He&&m(_.anisotropyMap.channel),clearcoatMapUv:R&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(_.sheenRoughnessMap.channel),specularMapUv:se&&m(_.specularMap.channel),specularColorMapUv:ge&&m(_.specularColorMap.channel),specularIntensityMapUv:C&&m(_.specularIntensityMap.channel),transmissionMapUv:W&&m(_.transmissionMap.channel),thicknessMapUv:Y&&m(_.thicknessMap.channel),alphaMapUv:k&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(rt||Pt),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Ne||k),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&rt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:V.filter(ae=>ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:U,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===Et,decodeVideoTextureEmissive:nt&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===Et,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zn,flipSided:_.side===Qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:D&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(D&&_.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function S(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(M,_),c(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function c(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function g(_){const M=h[_.type];let P;if(M){const b=zi[M];P=ja.clone(b.uniforms)}else P=_.uniforms;return P}function x(_,M){let P=f.get(M);return P!==void 0?++P.usedTimes:(P=new aC(n,M,_,r),u.push(P),f.set(M,P)),P}function y(_){if(--_.usedTimes===0){const M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),f.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function E(){a.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:g,acquireProgram:x,releaseProgram:y,releaseShaderCache:A,programs:u,dispose:E}}function dC(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function pC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ng(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ig(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function a(h,m,v,S,p,c){let g=n[e];return g===void 0?(g={id:h.id,object:h,geometry:m,material:v,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:p,group:c},n[e]=g):(g.id=h.id,g.object=h,g.geometry=m,g.material=v,g.materialVariant=o(h),g.groupOrder=S,g.renderOrder=h.renderOrder,g.z=p,g.group=c),e++,g}function l(h,m,v,S,p,c,g){g.reversedDepth===!0&&(p=-p);const x=a(h,m,v,S,p,c);v.transmission>0?i.push(x):v.transparent===!0?r.push(x):t.push(x)}function u(h,m,v,S,p,c){const g=a(h,m,v,S,p,c);v.transmission>0?i.unshift(g):v.transparent===!0?r.unshift(g):t.unshift(g)}function f(h,m){t.length>1&&t.sort(h||pC),i.length>1&&i.sort(m||Ng),r.length>1&&r.sort(m||Ng)}function d(){for(let h=e,m=n.length;h<m;h++){const v=n[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:f}}function mC(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Ig,n.set(i,[o])):r>=s.length?(o=new Ig,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Qe};break;case"SpotLight":t={position:new z,direction:new z,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function vC(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let _C=0;function xC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yC(n){const e=new gC,t=vC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new _t,o=new _t;function a(u){let f=0,d=0,h=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let m=0,v=0,S=0,p=0,c=0,g=0,x=0,y=0,A=0,E=0,_=0,M=0,P=0,b=0;u.sort(xC);for(let V=0,q=u.length;V<q;V++){const F=u[V],K=F.color,te=F.intensity,B=F.distance;let L=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===xs?L=F.shadow.map.texture:L=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=K.r*te,d+=K.g*te,h+=K.b*te;else if(F.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(F.sh.coefficients[N],te);b++}else if(F.isSunLight){const N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const X=F.shadow,j=t.get(F);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[v]=j,i.sunShadowMap[v]=L;const ce=X.getViewportCount();for(let Ce=0;Ce<ce;Ce++)i.sunShadowMatrix[S+Ce]=X.getMatrix(Ce),i.sunShadowCascade[S+Ce]=X._cascadeData[Ce];S+=ce,v++}i.sun[m]=N,m++}else if(F.isDirectionalLight){const N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const X=F.shadow,j=t.get(F);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=F.shadow.matrix,A++}i.directional[p]=N,p++}else if(F.isSpotLight){const N=e.get(F);N.position.setFromMatrixPosition(F.matrixWorld),N.color.copy(K).multiplyScalar(te),N.distance=B,N.coneCos=Math.cos(F.angle),N.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),N.decay=F.decay,i.spot[g]=N;const X=F.shadow;if(F.map&&(i.spotLightMap[M]=F.map,M++,X.updateMatrices(F),F.castShadow&&P++),i.spotLightMatrix[g]=X.matrix,F.castShadow){const j=t.get(F);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[g]=j,i.spotShadowMap[g]=L,_++}g++}else if(F.isRectAreaLight){const N=e.get(F);N.color.copy(K).multiplyScalar(te),N.halfWidth.set(F.width*.5,0,0),N.halfHeight.set(0,F.height*.5,0),i.rectArea[x]=N,x++}else if(F.isPointLight){const N=e.get(F);if(N.color.copy(F.color).multiplyScalar(F.intensity),N.distance=F.distance,N.decay=F.decay,F.castShadow){const X=F.shadow,j=t.get(F);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[c]=j,i.pointShadowMap[c]=L,i.pointShadowMatrix[c]=F.shadow.matrix,E++}i.point[c]=N,c++}else if(F.isHemisphereLight){const N=e.get(F);N.skyColor.copy(F.color).multiplyScalar(te),N.groundColor.copy(F.groundColor).multiplyScalar(te),i.hemi[y]=N,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;const O=i.hash;(O.sunLength!==m||O.directionalLength!==p||O.pointLength!==c||O.spotLength!==g||O.rectAreaLength!==x||O.hemiLength!==y||O.numSunShadows!==v||O.numDirectionalShadows!==A||O.numPointShadows!==E||O.numSpotShadows!==_||O.numSpotMaps!==M||O.numLightProbes!==b)&&(i.sun.length=m,i.directional.length=p,i.spot.length=g,i.rectArea.length=x,i.point.length=c,i.hemi.length=y,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=b,O.sunLength=m,O.directionalLength=p,O.pointLength=c,O.spotLength=g,O.rectAreaLength=x,O.hemiLength=y,O.numSunShadows=v,O.numDirectionalShadows=A,O.numPointShadows=E,O.numSpotShadows=_,O.numSpotMaps=M,O.numLightProbes=b,i.version=_C++)}function l(u,f){let d=0,h=0,m=0,v=0,S=0,p=0;const c=f.matrixWorldInverse;for(let g=0,x=u.length;g<x;g++){const y=u[g];if(y.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(c),d++}else if(y.isDirectionalLight){const A=i.directional[h];A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(c),h++}else if(y.isSpotLight){const A=i.spot[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(c),A.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(c),v++}else if(y.isRectAreaLight){const A=i.rectArea[S];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(c),o.identity(),s.copy(y.matrixWorld),s.premultiply(c),o.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),S++}else if(y.isPointLight){const A=i.point[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(c),m++}else if(y.isHemisphereLight){const A=i.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(c),p++}}}return{setup:a,setupView:l,state:i}}function Dg(n){const e=new yC(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function SC(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Dg(n),e.set(r,[a])):s>=o.length?(a=new Dg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const MC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wC=`uniform sampler2D shadow_pass;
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
}`,EC=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],TC=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Ug=new _t,ea=new z,Hf=new z;function AC(n,e,t){let i=new Ka;const r=new Me,s=new Me,o=new Gt,a=new zw,l=new Bw,u={},f=t.maxTextureSize,d={[_s]:Qn,[Qn]:_s,[zn]:zn},h=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:MC,fragmentShader:wC}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const v=new nn;v.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new we(v,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let c=this.type;this.render=function(E,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===fx&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mu);const P=n.getRenderTarget(),b=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),V=n.state;V.setBlending(fs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const q=c!==this.type;q&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(K=>K.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,K=E.length;F<K;F++){const te=E[F],B=te.shadow;if(B===void 0){Ye("WebGLShadowMap:",te,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const L=B.getFrameExtents();r.multiply(L),s.copy(B.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/L.x),r.x=s.x*L.x,B.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/L.y),r.y=s.y*L.y,B.mapSize.y=s.y));const N=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=N,B.map===null||q===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===aa){if(te.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Hn(r.x,r.y,{format:xs,type:kn,minFilter:qn,magFilter:qn,generateMipmaps:!1}),B.map.texture.name=te.name+".shadowMap",B.map.depthTexture=new Ao(r.x,r.y,Ri),B.map.depthTexture.name=te.name+".shadowMapDepth",B.map.depthTexture.format=Vr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n}else te.isPointLight?(B.map=new am(r.x),B.map.depthTexture=new Bx(r.x,Vi)):(B.map=new Hn(r.x,r.y),B.map.depthTexture=new Ao(r.x,r.y,Vi)),B.map.depthTexture.name=te.name+".shadowMap",B.map.depthTexture.format=Vr,this.type===Mu?(B.map.depthTexture.compareFunction=N?wx:Mx,B.map.depthTexture.minFilter=qn,B.map.depthTexture.magFilter=qn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();te.isPointLight!==!0&&B.updateMatrices(te,M);const j=B.camera.layers.mask&4294967294?B.camera.layers:M.layers;for(let ce=0;ce<X;ce++){const Ce=B.getCamera(ce);if(te.isPointLight){const ne=B.camera,fe=B.matrix,xe=te.distance||ne.far;xe!==ne.far&&(ne.far=xe,ne.updateProjectionMatrix()),ea.setFromMatrixPosition(te.matrixWorld),ne.position.copy(ea),Hf.copy(ne.position),Hf.add(EC[ce]),ne.up.copy(TC[ce]),ne.lookAt(Hf),ne.updateMatrixWorld(),fe.makeTranslation(-ea.x,-ea.y,-ea.z),Ug.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ug,ne.coordinateSystem,ne.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(B.map),n.clear());const ne=B.getViewport(ce);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),V.viewport(o)}i=B.getFrustum(ce),y(_,M,Ce,te,j,this.type)}B.isPointLightShadow!==!0&&this.type===aa&&g(B,M),B.needsUpdate=!1}c=this.type,p.needsUpdate=!1,n.setRenderTarget(P,b,O)};function g(E,_){const M=e.update(S);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Hn(r.x,r.y,{format:xs,type:kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,M,h,S,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,M,m,S,null)}function x(E,_,M,P){let b=null;const O=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)b=O;else if(b=M.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const V=b.uuid,q=_.uuid;let F=u[V];F===void 0&&(F={},u[V]=F);let K=F[q];K===void 0&&(K=b.clone(),F[q]=K,_.addEventListener("dispose",A)),b=K}if(b.visible=_.visible,b.wireframe=_.wireframe,P===aa?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:d[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const V=n.properties.get(b);V.light=M}return b}function y(E,_,M,P,b,O){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===aa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);const F=e.update(E),K=E.material;if(Array.isArray(K)){const te=F.groups;for(let B=0,L=te.length;B<L;B++){const N=te[B],X=K[N.materialIndex];if(X&&X.visible){const j=x(E,X,P,O);E.onBeforeShadow(n,E,_,M,F,j,N),n.renderBufferDirect(M,null,F,j,E,N),E.onAfterShadow(n,E,_,M,F,j,N)}}}else if(K.visible){const te=x(E,K,P,O);E.onBeforeShadow(n,E,_,M,F,te,null),n.renderBufferDirect(M,null,F,te,E,null),E.onAfterShadow(n,E,_,M,F,te,null)}}const q=E.children;for(let F=0,K=q.length;F<K;F++)y(q[F],_,M,P,b,O)}function A(E){E.target.removeEventListener("dispose",A);for(const M in u){const P=u[M],b=E.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function CC(n,e){function t(){let C=!1;const W=new Gt;let Y=null;const I=new Gt(0,0,0,0);return{setMask:function(k){Y!==k&&!C&&(n.colorMask(k,k,k,k),Y=k)},setLocked:function(k){C=k},setClear:function(k,Z,le,D,U){U===!0&&(k*=D,Z*=D,le*=D),W.set(k,Z,le,D),I.equals(W)===!1&&(n.clearColor(k,Z,le,D),I.copy(W))},reset:function(){C=!1,Y=null,I.set(-1,0,0,0)}}}function i(){let C=!1,W=!1,Y=null,I=null,k=null;return{setReversed:function(Z){if(W!==Z){const le=e.get("EXT_clip_control");Z?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),W=Z;const D=k;k=null,this.setClear(D)}},getReversed:function(){return W},setTest:function(Z){Z?me(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(Z){Y!==Z&&!C&&(n.depthMask(Z),Y=Z)},setFunc:function(Z){if(W&&(Z=P1[Z]),I!==Z){switch(Z){case $h:n.depthFunc(n.NEVER);break;case Kh:n.depthFunc(n.ALWAYS);break;case Zh:n.depthFunc(n.LESS);break;case Xa:n.depthFunc(n.LEQUAL);break;case Jh:n.depthFunc(n.EQUAL);break;case Qh:n.depthFunc(n.GEQUAL);break;case jh:n.depthFunc(n.GREATER);break;case ed:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}I=Z}},setLocked:function(Z){C=Z},setClear:function(Z){k!==Z&&(k=Z,W&&(Z=1-Z),n.clearDepth(Z))},reset:function(){C=!1,Y=null,I=null,k=null,W=!1}}}function r(){let C=!1,W=null,Y=null,I=null,k=null,Z=null,le=null,D=null,U=null;return{setTest:function(ee){C||(ee?me(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(ee){W!==ee&&!C&&(n.stencilMask(ee),W=ee)},setFunc:function(ee,pe,ae){(Y!==ee||I!==pe||k!==ae)&&(n.stencilFunc(ee,pe,ae),Y=ee,I=pe,k=ae)},setOp:function(ee,pe,ae){(Z!==ee||le!==pe||D!==ae)&&(n.stencilOp(ee,pe,ae),Z=ee,le=pe,D=ae)},setLocked:function(ee){C=ee},setClear:function(ee){U!==ee&&(n.clearStencil(ee),U=ee)},reset:function(){C=!1,W=null,Y=null,I=null,k=null,Z=null,le=null,D=null,U=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let f={},d={},h={},m=new WeakMap,v=[],S=null,p=!1,c=null,g=null,x=null,y=null,A=null,E=null,_=null,M=new Qe(0,0,0),P=0,b=!1,O=null,V=null,q=null,F=null,K=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,L=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=L>=1):N.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=L>=2);let X=null,j={};const ce=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),ne=new Gt().fromArray(ce),fe=new Gt().fromArray(Ce);function xe(C,W,Y,I){const k=new Uint8Array(4),Z=n.createTexture();n.bindTexture(C,Z),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<Y;le++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(W,0,n.RGBA,1,1,I,0,n.RGBA,n.UNSIGNED_BYTE,k):n.texImage2D(W+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,k);return Z}const he={};he[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(Xa),We(!1),rt(R0),me(n.CULL_FACE),Tt(fs);function me(C){f[C]!==!0&&(n.enable(C),f[C]=!0)}function Oe(C){f[C]!==!1&&(n.disable(C),f[C]=!1)}function it(C,W){return h[C]!==W?(n.bindFramebuffer(C,W),h[C]=W,C===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=W),C===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=W),!0):!1}function Ne(C,W){let Y=v,I=!1;if(C){Y=m.get(W),Y===void 0&&(Y=[],m.set(W,Y));const k=C.textures;if(Y.length!==k.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,le=k.length;Z<le;Z++)Y[Z]=n.COLOR_ATTACHMENT0+Z;Y.length=k.length,I=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,I=!0);I&&n.drawBuffers(Y)}function tt(C){return S!==C?(n.useProgram(C),S=C,!0):!1}const $e={[$s]:n.FUNC_ADD,[jM]:n.FUNC_SUBTRACT,[e1]:n.FUNC_REVERSE_SUBTRACT};$e[t1]=n.MIN,$e[n1]=n.MAX;const Ve={[i1]:n.ZERO,[r1]:n.ONE,[s1]:n.SRC_COLOR,[hx]:n.SRC_ALPHA,[f1]:n.SRC_ALPHA_SATURATE,[u1]:n.DST_COLOR,[a1]:n.DST_ALPHA,[o1]:n.ONE_MINUS_SRC_COLOR,[dx]:n.ONE_MINUS_SRC_ALPHA,[c1]:n.ONE_MINUS_DST_COLOR,[l1]:n.ONE_MINUS_DST_ALPHA,[h1]:n.CONSTANT_COLOR,[d1]:n.ONE_MINUS_CONSTANT_COLOR,[p1]:n.CONSTANT_ALPHA,[m1]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(C,W,Y,I,k,Z,le,D,U,ee){if(C===fs){p===!0&&(Oe(n.BLEND),p=!1);return}if(p===!1&&(me(n.BLEND),p=!0),C!==QM){if(C!==c||ee!==b){if((g!==$s||A!==$s)&&(n.blendEquation(n.FUNC_ADD),g=$s,A=$s),ee)switch(C){case wa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ci:n.blendFunc(n.ONE,n.ONE);break;case b0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case P0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:vt("WebGLState: Invalid blending: ",C);break}else switch(C){case wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case b0:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P0:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",C);break}x=null,y=null,E=null,_=null,M.set(0,0,0),P=0,c=C,b=ee}return}k=k||W,Z=Z||Y,le=le||I,(W!==g||k!==A)&&(n.blendEquationSeparate($e[W],$e[k]),g=W,A=k),(Y!==x||I!==y||Z!==E||le!==_)&&(n.blendFuncSeparate(Ve[Y],Ve[I],Ve[Z],Ve[le]),x=Y,y=I,E=Z,_=le),(D.equals(M)===!1||U!==P)&&(n.blendColor(D.r,D.g,D.b,U),M.copy(D),P=U),c=C,b=!1}function xt(C,W){C.side===zn?Oe(n.CULL_FACE):me(n.CULL_FACE);let Y=C.side===Qn;W&&(Y=!Y),We(Y),C.blending===wa&&C.transparent===!1?Tt(fs):Tt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),s.setMask(C.colorWrite);const I=C.stencilWrite;a.setTest(I),I&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),nt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(C){O!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),O=C)}function rt(C){C!==ZM?(me(n.CULL_FACE),C!==V&&(C===R0?n.cullFace(n.BACK):C===JM?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),V=C}function bt(C){C!==q&&(B&&n.lineWidth(C),q=C)}function nt(C,W,Y){C?(me(n.POLYGON_OFFSET_FILL),(F!==W||K!==Y)&&(F=W,K=Y,o.getReversed()&&(W=-W,Y=-Y),n.polygonOffset(W,Y))):Oe(n.POLYGON_OFFSET_FILL)}function Yt(C){C?me(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function yt(C){C===void 0&&(C=n.TEXTURE0+te-1),X!==C&&(n.activeTexture(C),X=C)}function Pt(C,W,Y){Y===void 0&&(X===null?Y=n.TEXTURE0+te-1:Y=X);let I=j[Y];I===void 0&&(I={type:void 0,texture:void 0},j[Y]=I),(I.type!==C||I.texture!==W)&&(X!==Y&&(n.activeTexture(Y),X=Y),n.bindTexture(C,W||he[C]),I.type=C,I.texture=W)}function G(){const C=j[X];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(C){vt("WebGLState:",C)}}function je(){try{n.compressedTexImage3D(...arguments)}catch(C){vt("WebGLState:",C)}}function Xe(){try{n.texSubImage2D(...arguments)}catch(C){vt("WebGLState:",C)}}function Se(){try{n.texSubImage3D(...arguments)}catch(C){vt("WebGLState:",C)}}function wt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){vt("WebGLState:",C)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(C){vt("WebGLState:",C)}}function He(){try{n.texStorage2D(...arguments)}catch(C){vt("WebGLState:",C)}}function R(){try{n.texStorage3D(...arguments)}catch(C){vt("WebGLState:",C)}}function w(){try{n.texImage2D(...arguments)}catch(C){vt("WebGLState:",C)}}function $(){try{n.texImage3D(...arguments)}catch(C){vt("WebGLState:",C)}}function ue(C){return d[C]!==void 0?d[C]:n.getParameter(C)}function oe(C,W){d[C]!==W&&(n.pixelStorei(C,W),d[C]=W)}function de(C){ne.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),ne.copy(C))}function ve(C){fe.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),fe.copy(C))}function re(C,W){let Y=u.get(W);Y===void 0&&(Y=new WeakMap,u.set(W,Y));let I=Y.get(C);I===void 0&&(I=n.getUniformBlockIndex(W,C.name),n.uniformBlockBinding(W,I,I),Y.set(C,I))}function se(C,W,Y){const k=u.get(W).get(C);l[k]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,k,Y),l[k]=Y)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},X=null,j={},h={},l={},m=new WeakMap,v=[],S=null,p=!1,c=null,g=null,x=null,y=null,A=null,E=null,_=null,M=new Qe(0,0,0),P=0,b=!1,O=null,V=null,q=null,F=null,K=null,ne.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Oe,bindFramebuffer:it,drawBuffers:Ne,useProgram:tt,setBlending:Tt,setMaterial:xt,setFlipSided:We,setCullFace:rt,setLineWidth:bt,setPolygonOffset:nt,setScissorTest:Yt,activeTexture:yt,bindTexture:Pt,unbindTexture:G,compressedTexImage2D:qt,compressedTexImage3D:je,texImage2D:w,texImage3D:$,pixelStorei:oe,getParameter:ue,updateUBOMapping:re,uniformBlockBinding:se,texStorage2D:He,texStorage3D:R,texSubImage2D:Xe,texSubImage3D:Se,compressedTexSubImage2D:wt,compressedTexSubImage3D:Pe,scissor:de,viewport:ve,reset:ge}}function RC(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Me,f=new WeakMap,d=new Set;let h;const m=new WeakMap,v=new Set,S=new FinalizationRegistry(R=>v.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(R,w){return p?new OffscreenCanvas(R,w):ac("canvas")}function g(R,w,$){let ue=1;const oe=He(R);if((oe.width>$||oe.height>$)&&(ue=$/Math.max(oe.width,oe.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const de=Math.floor(ue*oe.width),ve=Math.floor(ue*oe.height);h===void 0&&(h=c(de,ve));const re=w?c(de,ve):h;return re.width=de,re.height=ve,re.getContext("2d").drawImage(R,0,0,de,ve),Ye("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+de+"x"+ve+")."),re}else return"data"in R&&Ye("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function x(R){return R.generateMipmaps}function y(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,w,$,ue,oe,de=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;ue&&(ve=e.get("EXT_texture_norm16"),ve||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=w;if(w===n.RED&&($===n.FLOAT&&(re=n.R32F),$===n.HALF_FLOAT&&(re=n.R16F),$===n.UNSIGNED_BYTE&&(re=n.R8),$===n.UNSIGNED_SHORT&&ve&&(re=ve.R16_EXT),$===n.SHORT&&ve&&(re=ve.R16_SNORM_EXT)),w===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.R8UI),$===n.UNSIGNED_SHORT&&(re=n.R16UI),$===n.UNSIGNED_INT&&(re=n.R32UI),$===n.BYTE&&(re=n.R8I),$===n.SHORT&&(re=n.R16I),$===n.INT&&(re=n.R32I)),w===n.RG&&($===n.FLOAT&&(re=n.RG32F),$===n.HALF_FLOAT&&(re=n.RG16F),$===n.UNSIGNED_BYTE&&(re=n.RG8),$===n.UNSIGNED_SHORT&&ve&&(re=ve.RG16_EXT),$===n.SHORT&&ve&&(re=ve.RG16_SNORM_EXT)),w===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RG8UI),$===n.UNSIGNED_SHORT&&(re=n.RG16UI),$===n.UNSIGNED_INT&&(re=n.RG32UI),$===n.BYTE&&(re=n.RG8I),$===n.SHORT&&(re=n.RG16I),$===n.INT&&(re=n.RG32I)),w===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RGB8UI),$===n.UNSIGNED_SHORT&&(re=n.RGB16UI),$===n.UNSIGNED_INT&&(re=n.RGB32UI),$===n.BYTE&&(re=n.RGB8I),$===n.SHORT&&(re=n.RGB16I),$===n.INT&&(re=n.RGB32I)),w===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),$===n.UNSIGNED_INT&&(re=n.RGBA32UI),$===n.BYTE&&(re=n.RGBA8I),$===n.SHORT&&(re=n.RGBA16I),$===n.INT&&(re=n.RGBA32I)),w===n.RGB&&($===n.UNSIGNED_SHORT&&ve&&(re=ve.RGB16_EXT),$===n.SHORT&&ve&&(re=ve.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),w===n.RGBA){const se=de?oc:ct.getTransfer(oe);$===n.FLOAT&&(re=n.RGBA32F),$===n.HALF_FLOAT&&(re=n.RGBA16F),$===n.UNSIGNED_BYTE&&(re=se===Et?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&ve&&(re=ve.RGBA16_EXT),$===n.SHORT&&ve&&(re=ve.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(R,w){let $;return R?w===null||w===Vi||w===To?$=n.DEPTH24_STENCIL8:w===Ri?$=n.DEPTH32F_STENCIL8:w===qa&&($=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vi||w===To?$=n.DEPTH_COMPONENT24:w===Ri?$=n.DEPTH_COMPONENT32F:w===qa&&($=n.DEPTH_COMPONENT16),$}function M(R,w){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){const w=new WeakRef(R);i.get(R).__ref=w,v.add(w),S.register(R,w,w)}function b(R){const w=i.get(R).__ref;w!==void 0&&(v.delete(w),S.unregister(w))}function O(R){q(R.target)}function V(R){F(R.target)}function q(R){R.removeEventListener("dispose",O),b(R),te(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&d.delete(R)}function F(R){R.removeEventListener("dispose",V),b(R),L(R)}function K(){for(const R of v){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):q(w))}v.clear(),d.clear()}function te(R){const w=i.get(R);if(w.__webglInit===void 0)return;const $=R.source,ue=m.get($);if(ue){const oe=ue[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&B(R),Object.keys(ue).length===0&&m.delete($)}i.remove(R)}function B(R){const w=i.get(R);n.deleteTexture(w.__webglTexture);const $=R.source,ue=m.get($);delete ue[w.__cacheKey],o.memory.textures--}function L(R){const w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const $=R.depthTexture;if($&&$.renderTarget===R&&q($),R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(w.__webglFramebuffer[oe]))for(let de=0;de<w.__webglFramebuffer[oe].length;de++)n.deleteFramebuffer(w.__webglFramebuffer[oe][de]);else n.deleteFramebuffer(w.__webglFramebuffer[oe]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[oe])}else{if(Array.isArray(w.__webglFramebuffer))for(let oe=0;oe<w.__webglFramebuffer.length;oe++)n.deleteFramebuffer(w.__webglFramebuffer[oe]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let oe=0;oe<w.__webglColorRenderbuffer.length;oe++)w.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[oe]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ue=R.textures;for(let oe=0,de=ue.length;oe<de;oe++){const ve=i.get(ue[oe]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(ue[oe])}i.remove(R)}let N=0;function X(){N=0}function j(){return N}function ce(R){N=R}function Ce(){const R=N;return R>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,R}function ne(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function fe(R,w){const $=i.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){const ue=R.image;if(ue===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{xt($,R,w);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+w)}function xe(R,w){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){xt($,R,w);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+w)}function he(R,w){const $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){xt($,R,w);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+w)}function me(R,w){const $=i.get(R);if(R.version>0&&$.__version!==R.version){We($,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+w)}const Oe={[nc]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[td]:n.MIRRORED_REPEAT},it={[_n]:n.NEAREST,[_1]:n.NEAREST_MIPMAP_NEAREST,[Al]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[uf]:n.LINEAR_MIPMAP_NEAREST,[br]:n.LINEAR_MIPMAP_LINEAR},Ne={[M1]:n.NEVER,[Ex]:n.ALWAYS,[w1]:n.LESS,[Mx]:n.LEQUAL,[E1]:n.EQUAL,[wx]:n.GEQUAL,[T1]:n.GREATER,[A1]:n.NOTEQUAL};function tt(R,w){if(w.type===Ri&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===qn||w.magFilter===uf||w.magFilter===Al||w.magFilter===br||w.minFilter===qn||w.minFilter===uf||w.minFilter===Al||w.minFilter===br)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Oe[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Oe[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Oe[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,it[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==Al&&w.minFilter!==br||w.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function $e(R,w){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",O),P(w));const ue=w.source;let oe=m.get(ue);oe===void 0&&(oe={},m.set(ue,oe));const de=ne(w);if(de!==R.__cacheKey){oe[de]===void 0&&(oe[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),oe[de].usedTimes++;const ve=oe[R.__cacheKey];ve!==void 0&&(oe[R.__cacheKey].usedTimes--,ve.usedTimes===0&&B(w)),R.__cacheKey=de,R.__webglTexture=oe[de].texture}return $}function Ve(R,w,$){return Math.floor(Math.floor(R/$)/w)}function Tt(R,w,$,ue){const de=R.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,$,ue,w.data);else{de.sort((C,W)=>C.start-W.start);let ve=0;for(let C=1;C<de.length;C++){const W=de[ve],Y=de[C],I=W.start+W.count,k=Ve(Y.start,w.width,4),Z=Ve(W.start,w.width,4);Y.start<=I+1&&k===Z&&Ve(Y.start+Y.count-1,w.width,4)===k?W.count=Math.max(W.count,Y.start+Y.count-W.start):(++ve,de[ve]=Y)}de.length=ve+1;const re=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let C=0,W=de.length;C<W;C++){const Y=de[C],I=Math.floor(Y.start/4),k=Math.ceil(Y.count/4),Z=I%w.width,le=Math.floor(I/w.width),D=k,U=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,le),t.texSubImage2D(n.TEXTURE_2D,0,Z,le,D,U,$,ue,w.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function xt(R,w,$){let ue=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ue=n.TEXTURE_3D);const oe=$e(R,w),de=w.source;t.bindTexture(ue,R.__webglTexture,n.TEXTURE0+$);const ve=i.get(de);if(de.version!==ve.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const U=ct.getPrimaries(ct.workingColorSpace),ee=w.colorSpace===Ar?null:ct.getPrimaries(w.colorSpace),pe=w.colorSpace===Ar||U===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let se=g(w.image,!1,r.maxTextureSize);se=Pe(w,se);const ge=s.convert(w.format,w.colorSpace),C=s.convert(w.type);let W=E(w.internalFormat,ge,C,w.normalized,w.colorSpace,w.isVideoTexture);tt(ue,w);let Y;const I=w.mipmaps,k=w.isVideoTexture!==!0,Z=ve.__version===void 0||oe===!0,le=de.dataReady,D=M(w,se);if(w.isDepthTexture)W=_(w.format===Pr,w.type),Z&&(k?t.texStorage2D(n.TEXTURE_2D,1,W,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,W,se.width,se.height,0,ge,C,null));else if(w.isDataTexture)if(I.length>0){k&&Z&&t.texStorage2D(n.TEXTURE_2D,D,W,I[0].width,I[0].height);for(let U=0,ee=I.length;U<ee;U++)Y=I[U],k?le&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,Y.width,Y.height,ge,C,Y.data):t.texImage2D(n.TEXTURE_2D,U,W,Y.width,Y.height,0,ge,C,Y.data);w.generateMipmaps=!1}else k?(Z&&t.texStorage2D(n.TEXTURE_2D,D,W,se.width,se.height),le&&Tt(w,se,ge,C)):t.texImage2D(n.TEXTURE_2D,0,W,se.width,se.height,0,ge,C,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,D,W,I[0].width,I[0].height,se.depth);for(let U=0,ee=I.length;U<ee;U++)if(Y=I[U],w.format!==ki)if(ge!==null)if(k){if(le)if(w.layerUpdates.size>0){const pe=pg(Y.width,Y.height,w.format,w.type);for(const ae of w.layerUpdates){const ye=Y.data.subarray(ae*pe/Y.data.BYTES_PER_ELEMENT,(ae+1)*pe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,ae,Y.width,Y.height,1,ge,ye)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,Y.width,Y.height,se.depth,ge,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,U,W,Y.width,Y.height,se.depth,0,Y.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,Y.width,Y.height,se.depth,ge,C,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,U,W,Y.width,Y.height,se.depth,0,ge,C,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{k&&Z&&t.texStorage2D(n.TEXTURE_2D,D,W,I[0].width,I[0].height);for(let U=0,ee=I.length;U<ee;U++)Y=I[U],w.format!==ki?ge!==null?k?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,U,0,0,Y.width,Y.height,ge,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,U,W,Y.width,Y.height,0,Y.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?le&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,Y.width,Y.height,ge,C,Y.data):t.texImage2D(n.TEXTURE_2D,U,W,Y.width,Y.height,0,ge,C,Y.data)}else if(w.isDataArrayTexture)if(k){if(Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,D,W,se.width,se.height,se.depth),le)if(w.layerUpdates.size>0){const U=pg(se.width,se.height,w.format,w.type);for(const ee of w.layerUpdates){const pe=se.data.subarray(ee*U/se.data.BYTES_PER_ELEMENT,(ee+1)*U/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,ge,C,pe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,C,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,W,se.width,se.height,se.depth,0,ge,C,se.data);else if(w.isData3DTexture)k?(Z&&t.texStorage3D(n.TEXTURE_3D,D,W,se.width,se.height,se.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,C,se.data)):t.texImage3D(n.TEXTURE_3D,0,W,se.width,se.height,se.depth,0,ge,C,se.data);else if(w.isFramebufferTexture){if(Z)if(k)t.texStorage2D(n.TEXTURE_2D,D,W,se.width,se.height);else{let U=se.width,ee=se.height;for(let pe=0;pe<D;pe++)t.texImage2D(n.TEXTURE_2D,pe,W,U,ee,0,ge,C,null),U>>=1,ee>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const U=n.canvas;if(U.hasAttribute("layoutsubtree")||U.setAttribute("layoutsubtree","true"),se.parentNode!==U){U.appendChild(se),d.add(w),U.onpaint=ee=>{const pe=ee.changedElements;for(const ae of d)pe.includes(ae.image)&&(ae.needsUpdate=!0)},U.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,se);else{const pe=n.RGBA,ae=n.RGBA,ye=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,pe,ae,ye,se)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(I.length>0){if(k&&Z){const U=He(I[0]);t.texStorage2D(n.TEXTURE_2D,D,W,U.width,U.height)}for(let U=0,ee=I.length;U<ee;U++)Y=I[U],k?le&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,ge,C,Y):t.texImage2D(n.TEXTURE_2D,U,W,ge,C,Y);w.generateMipmaps=!1}else if(k){if(Z){const U=He(se);t.texStorage2D(n.TEXTURE_2D,D,W,U.width,U.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,C,se)}else t.texImage2D(n.TEXTURE_2D,0,W,ge,C,se);x(w)&&w.mipmapsAutoUpdate===!0&&y(ue),ve.__version=de.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function We(R,w,$){if(w.image.length!==6)return;const ue=$e(R,w),oe=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);const de=i.get(oe);if(oe.version!==de.__version||ue===!0){t.activeTexture(n.TEXTURE0+$);const ve=ct.getPrimaries(ct.workingColorSpace),re=w.colorSpace===Ar?null:ct.getPrimaries(w.colorSpace),se=w.colorSpace===Ar||ve===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ge=w.isCompressedTexture||w.image[0].isCompressedTexture,C=w.image[0]&&w.image[0].isDataTexture,W=[];for(let ae=0;ae<6;ae++)!ge&&!C?W[ae]=g(w.image[ae],!0,r.maxCubemapSize):W[ae]=C?w.image[ae].image:w.image[ae],W[ae]=Pe(w,W[ae]);const Y=W[0],I=s.convert(w.format,w.colorSpace),k=s.convert(w.type);let Z=E(w.internalFormat,I,k,w.normalized,w.colorSpace);const le=w.isVideoTexture!==!0,D=de.__version===void 0||ue===!0,U=oe.dataReady;let ee=M(w,Y);tt(n.TEXTURE_CUBE_MAP,w);let pe;if(w.isDepthTexture){if(Z=_(w.format===Pr,w.type),D)if(le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Z,Y.width,Y.height);else for(let ae=0;ae<6;ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Z,Y.width,Y.height,0,I,k,null)}else if(ge){le&&D&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ee,Z,Y.width,Y.height);for(let ae=0;ae<6;ae++){pe=W[ae].mipmaps;for(let ye=0;ye<pe.length;ye++){const ze=pe[ye];w.format!==ki?I!==null?le?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,0,0,ze.width,ze.height,I,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,Z,ze.width,ze.height,0,ze.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,0,0,ze.width,ze.height,I,k,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,Z,ze.width,ze.height,0,I,k,ze.data)}}}else{if(pe=w.mipmaps,le&&D){pe.length>0&&ee++;const ae=He(W[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ee,Z,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(C){le?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,W[ae].width,W[ae].height,I,k,W[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Z,W[ae].width,W[ae].height,0,I,k,W[ae].data);for(let ye=0;ye<pe.length;ye++){const Ke=pe[ye].image[ae].image;le?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,0,0,Ke.width,Ke.height,I,k,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,Z,Ke.width,Ke.height,0,I,k,Ke.data)}}else{le?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,I,k,W[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Z,I,k,W[ae]);for(let ye=0;ye<pe.length;ye++){const ze=pe[ye];le?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,0,0,I,k,ze.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,Z,I,k,ze.image[ae])}}}x(w)&&w.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),de.__version=oe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function rt(R,w,$,ue,oe,de){const ve=s.convert($.format,$.colorSpace),re=s.convert($.type),se=E($.internalFormat,ve,re,$.normalized,$.colorSpace),ge=i.get(w),C=i.get($);if(C.__renderTarget=w,!ge.__hasExternalTextures){const W=Math.max(1,w.width>>de),Y=Math.max(1,w.height>>de);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,de,se,W,Y,w.depth,0,ve,re,null):t.texImage2D(oe,de,se,W,Y,0,ve,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,oe,C.__webglTexture,0,Xe(w)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,oe,C.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(R,w,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){const ue=w.depthTexture,oe=ue&&ue.isDepthTexture?ue.type:null,de=_(w.stencilBuffer,oe),ve=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(w),de,w.width,w.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(w),de,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,de,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,R)}else{const ue=w.textures;for(let oe=0;oe<ue.length;oe++){const de=ue[oe],ve=s.convert(de.format,de.colorSpace),re=s.convert(de.type),se=E(de.internalFormat,ve,re,de.normalized,de.colorSpace);Se(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(w),se,w.width,w.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(w),se,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,se,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(R,w,$){const ue=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=i.get(w.depthTexture);oe.__renderTarget=w;const de=ue?w.depthTexture.image[0]:w.depthTexture.image;(!oe.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),ue?me(w.depthTexture,0):fe(w.depthTexture,0);const ve=oe.__webglTexture,re=Xe(w),se=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,ge=w.depthTexture.format===Pr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Vr)Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,se,ve,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ge,se,ve,0);else if(w.depthTexture.format===Pr)Se(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,se,ve,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ge,se,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(R){const w=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ue=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ue){const oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ue.removeEventListener("dispose",oe)};ue.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=ue}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let ue=0;ue<6;ue++)nt(w.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?nt(w.__webglFramebuffer[0],R,0):nt(w.__webglFramebuffer,R,0);else if($){w.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ue]),w.__webglDepthbuffer[ue]===void 0)w.__webglDepthbuffer[ue]=n.createRenderbuffer(),bt(w.__webglDepthbuffer[ue],R,!1);else{const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),bt(w.__webglDepthbuffer,R,!1);else{const oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(R,w,$){const ue=i.get(R);w!==void 0&&rt(ue.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Yt(R)}function Pt(R){const w=R.texture,$=i.get(R),ue=i.get(w);R.addEventListener("dispose",V),P(R);const oe=R.textures,de=R.isWebGLCubeRenderTarget===!0,ve=oe.length>1;if(ve||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=w.version,o.memory.textures++),de){$.__webglFramebuffer=[];for(let re=0;re<6;re++)if(w.mipmaps.length>0){$.__webglFramebuffer[re]=[];for(let se=0;se<w.mipmaps.length;se++)$.__webglFramebuffer[re][se]=n.createFramebuffer()}else $.__webglFramebuffer[re]=n.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let re=0;re<w.mipmaps.length;re++)$.__webglFramebuffer[re]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(ve)for(let re=0,se=oe.length;re<se;re++){const ge=i.get(oe[re]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Se(R)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let re=0;re<oe.length;re++){const se=oe[re];$.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[re]);const ge=s.convert(se.format,se.colorSpace),C=s.convert(se.type),W=E(se.internalFormat,ge,C,se.normalized,se.colorSpace,R.isXRRenderTarget===!0),Y=Xe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,W,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,$.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),bt($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),tt(n.TEXTURE_CUBE_MAP,w);for(let re=0;re<6;re++)if(w.mipmaps.length>0)for(let se=0;se<w.mipmaps.length;se++)rt($.__webglFramebuffer[re][se],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else rt($.__webglFramebuffer[re],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);x(w)?y(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let re=0,se=oe.length;re<se;re++){const ge=oe[re],C=i.get(ge);let W=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(W=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,C.__webglTexture),tt(W,ge),rt($.__webglFramebuffer,R,ge,n.COLOR_ATTACHMENT0+re,W,0),x(ge)&&y(W)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ue.__webglTexture),tt(re,w),w.mipmaps.length>0)for(let se=0;se<w.mipmaps.length;se++)rt($.__webglFramebuffer[se],R,w,n.COLOR_ATTACHMENT0,re,se);else rt($.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,re,0);x(w)?y(re):w.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Yt(R)}function G(R){const w=R.textures;for(let $=0,ue=w.length;$<ue;$++){const oe=w[$];if(x(oe)&&oe.mipmapsAutoUpdate===!0){const de=A(R),ve=i.get(oe).__webglTexture;t.bindTexture(de,ve),y(de),t.unbindTexture()}}}const qt=[];function je(R){if(R.samples>0){if(Se(R)===!1){const w=R.textures,$=R.width,ue=R.height;let oe=n.COLOR_BUFFER_BIT;const de=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(R),re=w.length>1;if(re)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);const C=i.get(w[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,$,ue,0,0,$,ue,oe,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&qt.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);const C=i.get(w[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Xe(R){return Math.min(r.maxSamples,R.samples)}function Se(R){const w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(R){const w=o.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function Pe(R,w){const $=R.colorSpace,ue=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==sc&&$!==Ar&&(ct.getTransfer($)===Et?(ue!==ki||oe!==ii)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",$)),w}function He(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Ce,this.resetTextureUnits=X,this.getTextureUnits=j,this.setTextureUnits=ce,this.setTexture2D=fe,this.setTexture2DArray=xe,this.setTexture3D=he,this.setTextureCube=me,this.rebindTextures=yt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Se,this.dispose=K}function bC(n,e){function t(i,r=Ar){let s;const o=ct.getTransfer(r);if(i===ii)return n.UNSIGNED_BYTE;if(i===Yp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_x)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gx)return n.BYTE;if(i===vx)return n.SHORT;if(i===qa)return n.UNSIGNED_SHORT;if(i===Xp)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===yx)return n.ALPHA;if(i===Sx)return n.RGB;if(i===ki)return n.RGBA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===Pr)return n.DEPTH_STENCIL;if(i===$p)return n.RED;if(i===Kp)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===Zp)return n.RG_INTEGER;if(i===Jp)return n.RGBA_INTEGER;if(i===Eu||i===Tu||i===Au||i===Cu)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Eu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Au)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Eu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Au)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nd||i===id||i===rd||i===sd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===id)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===od||i===ad||i===ld||i===ud||i===cd||i===ic||i===fd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===od||i===ad)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ld)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ud)return s.COMPRESSED_R11_EAC;if(i===cd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ic)return s.COMPRESSED_RG11_EAC;if(i===fd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hd||i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd||i===yd||i===Sd||i===Md||i===wd||i===Ed||i===Td)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===md)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_d)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Md)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ed)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Td)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ad||i===Cd||i===Rd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ad)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bd||i===Pd||i===rc||i===Ld)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ld)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const PC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LC=`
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

}`;class NC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new kx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new $n({vertexShader:PC,fragmentShader:LC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new Lr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IC extends ws{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,d=null,h=null,m=null,v=null;const S=typeof XRWebGLBinding<"u",p=new NC,c={},g=t.getContextAttributes();let x=null,y=null;const A=[],E=[],_=new Me;let M=null,P=null;const b=new Xn;b.viewport=new Gt;const O=new Xn;O.viewport=new Gt;const V=[b,O],q=new Vw;let F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let fe=A[ne];return fe===void 0&&(fe=new xf,A[ne]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ne){let fe=A[ne];return fe===void 0&&(fe=new xf,A[ne]=fe),fe.getGripSpace()},this.getHand=function(ne){let fe=A[ne];return fe===void 0&&(fe=new xf,A[ne]=fe),fe.getHandSpace()};function te(ne){const fe=E.indexOf(ne.inputSource);if(fe===-1)return;const xe=A[fe];xe!==void 0&&(xe.update(ne.inputSource,ne.frame,u||o),xe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function B(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",L);for(let ne=0;ne<A.length;ne++){const fe=E[ne];fe!==null&&(E[ne]=null,A[ne].disconnect(fe))}F=null,K=null,p.reset();for(const ne in c)delete c[ne];if(e.setRenderTarget(x),m=null,h=null,d=null,r=null,y=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),P!==null){const ne=P.camera;ne.fov=P.fov,ne.zoom=P.zoom,ne.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ne){u=ne},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",B),r.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,he=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=g.stencil?Pr:Vr,he=g.stencil?To:Vi);const Oe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Oe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Hn(h.textureWidth,h.textureHeight,{format:ki,type:ii,depthTexture:new Ao(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Hn(m.framebufferWidth,m.framebufferHeight,{format:ki,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function L(ne){for(let fe=0;fe<ne.removed.length;fe++){const xe=ne.removed[fe],he=E.indexOf(xe);he>=0&&(E[he]=null,A[he].disconnect(xe))}for(let fe=0;fe<ne.added.length;fe++){const xe=ne.added[fe];let he=E.indexOf(xe);if(he===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=E.length){E.push(xe),he=Oe;break}else if(E[Oe]===null){E[Oe]=xe,he=Oe;break}if(he===-1)break}const me=A[he];me&&me.connect(xe)}}function N(ne,fe){fe===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(fe.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let fe=ne.near,xe=ne.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),q.near=O.near=b.near=fe,q.far=O.far=b.far=xe,(F!==q.near||K!==q.far)&&(r.updateRenderState({depthNear:q.near,depthFar:q.far}),F=q.near,K=q.far),q.layers.mask=ne.layers.mask|6,b.layers.mask=q.layers.mask&-5,O.layers.mask=q.layers.mask&-3;const he=ne.parent,me=q.cameras;N(q,he);for(let Oe=0;Oe<me.length;Oe++)N(me[Oe],he);q.projectionMatrix.copy(b.projectionMatrix),q.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&ne.isPerspectiveCamera&&(P={camera:ne,fov:ne.fov,zoom:ne.zoom}),X(ne,q,he)};function X(ne,fe,xe){xe===null?ne.matrix.copy(fe.matrixWorld):(ne.matrix.copy(xe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(fe.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(fe.projectionMatrix),ne.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=uc*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(ne){l=ne,h!==null&&(h.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(ne){return c[ne]};let j=null;function ce(ne,fe){if(f=fe.getViewerPose(u||o),v=fe,f!==null){const xe=f.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let he=!1;xe.length!==q.cameras.length&&(q.cameras.length=0,he=!0);for(let Ne=0;Ne<xe.length;Ne++){const tt=xe[Ne];let $e=null;if(m!==null)$e=m.getViewport(tt);else{const Tt=d.getViewSubImage(h,tt);$e=Tt.viewport,Ne===0&&(e.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(y))}let Ve=V[Ne];Ve===void 0&&(Ve=new Xn,Ve.layers.enable(Ne),Ve.viewport=new Gt,V[Ne]=Ve),Ve.matrix.fromArray(tt.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(tt.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set($e.x,$e.y,$e.width,$e.height),Ne===0&&(q.matrix.copy(Ve.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),he===!0&&q.cameras.push(Ve)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=i.getBinding();const Ne=d.getDepthInformation(xe[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,r.renderState)}if(me&&me.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Ne=0;Ne<xe.length;Ne++){const tt=xe[Ne].camera;if(tt){let $e=c[tt];$e||($e=new kx,c[tt]=$e);const Ve=d.getCameraImage(tt);$e.sourceTexture=Ve}}}}for(let xe=0;xe<A.length;xe++){const he=E[xe],me=A[xe];he!==null&&me!==void 0&&me.update(he,fe,u||o)}j&&j(ne,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),v=null}const Ce=new iy;Ce.setAnimationLoop(ce),this.setAnimationLoop=function(ne){j=ne},this.dispose=function(){}}}const DC=new _t,dy=new qe;dy.set(-1,0,0,0,1,0,0,0,1);function UC(n,e){function t(p,c){p.matrixAutoUpdate===!0&&p.updateMatrix(),c.value.copy(p.matrix)}function i(p,c){c.color.getRGB(p.fogColor.value,Qx(n)),c.isFog?(p.fogNear.value=c.near,p.fogFar.value=c.far):c.isFogExp2&&(p.fogDensity.value=c.density)}function r(p,c,g,x,y){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(p,c):c.isMeshLambertMaterial?(s(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(p,c),d(p,c)):c.isMeshPhongMaterial?(s(p,c),f(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(p,c),h(p,c),c.isMeshPhysicalMaterial&&m(p,c,y)):c.isMeshMatcapMaterial?(s(p,c),v(p,c)):c.isMeshDepthMaterial?s(p,c):c.isMeshDistanceMaterial?(s(p,c),S(p,c)):c.isMeshNormalMaterial?s(p,c):c.isLineBasicMaterial?(o(p,c),c.isLineDashedMaterial&&a(p,c)):c.isPointsMaterial?l(p,c,g,x):c.isSpriteMaterial?u(p,c):c.isShadowMaterial?(p.color.value.copy(c.color),p.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(p,c){p.opacity.value=c.opacity,c.color&&p.diffuse.value.copy(c.color),c.emissive&&p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.bumpMap&&(p.bumpMap.value=c.bumpMap,t(c.bumpMap,p.bumpMapTransform),p.bumpScale.value=c.bumpScale,c.side===Qn&&(p.bumpScale.value*=-1)),c.normalMap&&(p.normalMap.value=c.normalMap,t(c.normalMap,p.normalMapTransform),p.normalScale.value.copy(c.normalScale),c.side===Qn&&p.normalScale.value.negate()),c.displacementMap&&(p.displacementMap.value=c.displacementMap,t(c.displacementMap,p.displacementMapTransform),p.displacementScale.value=c.displacementScale,p.displacementBias.value=c.displacementBias),c.emissiveMap&&(p.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,p.emissiveMapTransform)),c.specularMap&&(p.specularMap.value=c.specularMap,t(c.specularMap,p.specularMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest);const g=e.get(c),x=g.envMap,y=g.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(DC.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(dy),p.reflectivity.value=c.reflectivity,p.ior.value=c.ior,p.refractionRatio.value=c.refractionRatio),c.lightMap&&(p.lightMap.value=c.lightMap,p.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,p.lightMapTransform)),c.aoMap&&(p.aoMap.value=c.aoMap,p.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,p.aoMapTransform))}function o(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform))}function a(p,c){p.dashSize.value=c.dashSize,p.totalSize.value=c.dashSize+c.gapSize,p.scale.value=c.scale}function l(p,c,g,x){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.size.value=c.size*g,p.scale.value=x*.5,c.map&&(p.map.value=c.map,t(c.map,p.uvTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function u(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.rotation.value=c.rotation,c.map&&(p.map.value=c.map,t(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,t(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function f(p,c){p.specular.value.copy(c.specular),p.shininess.value=Math.max(c.shininess,1e-4)}function d(p,c){c.gradientMap&&(p.gradientMap.value=c.gradientMap)}function h(p,c){p.metalness.value=c.metalness,c.metalnessMap&&(p.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,p.metalnessMapTransform)),p.roughness.value=c.roughness,c.roughnessMap&&(p.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,p.roughnessMapTransform)),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)}function m(p,c,g){p.ior.value=c.ior,c.diffuseRoughness>0&&(p.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),c.sheen>0&&(p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),p.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(p.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,p.sheenColorMapTransform)),c.sheenRoughnessMap&&(p.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,p.sheenRoughnessMapTransform))),c.clearcoat>0&&(p.clearcoat.value=c.clearcoat,p.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(p.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,p.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(p.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Qn&&p.clearcoatNormalScale.value.negate())),c.dispersion>0&&(p.dispersion.value=c.dispersion),c.retroreflectivity>0&&(p.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(p.iridescence.value=c.iridescence,p.iridescenceIOR.value=c.iridescenceIOR,p.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(p.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,p.iridescenceMapTransform)),c.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),c.transmission>0&&(p.transmission.value=c.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(p.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,p.transmissionMapTransform)),p.thickness.value=c.thickness,c.thicknessMap&&(p.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=c.attenuationDistance,p.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(p.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(p.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=c.specularIntensity,p.specularColor.value.copy(c.specularColor),c.specularColorMap&&(p.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,p.specularColorMapTransform)),c.specularIntensityMap&&(p.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,c){c.matcap&&(p.matcap.value=c.matcap)}function S(p,c){const g=e.get(c).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function FC(n,e,t,i){let r={},s={};function o(g,x){const y=x.program;i.uniformBlockBinding(g,y,r[g.id])}function a(g,x){let y=r[g.id];y===void 0&&(v(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",p));const A=x.program;i.updateUBOMapping(g,A);const E=e.render.frame;s[g.id]!==E&&(u(g),s[g.id]=E)}function l(g){const x=n.createBuffer(),y=g.__size,A=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function u(g){const x=r[g.id],y=g.uniforms,A=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,_=y.length;E<_;E++){const M=y[E];if(Array.isArray(M))for(let P=0,b=M.length;P<b;P++)f(M[P],E,P,A);else f(M,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(g,x,y,A){if(h(g,x,y,A)===!0){const E=g.__offset,_=g.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){const b=_[P],O=S(b,!0);d(b,g.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,g.__data)}}function d(g,x,y){typeof g=="number"||typeof g=="boolean"?x[y]=g:g.isMatrix3?(x[y]=g.elements[0],x[y+1]=g.elements[1],x[y+2]=g.elements[2],x[y+3]=0,x[y+4]=g.elements[3],x[y+5]=g.elements[4],x[y+6]=g.elements[5],x[y+7]=0,x[y+8]=g.elements[6],x[y+9]=g.elements[7],x[y+10]=g.elements[8],x[y+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-y),y):g.toArray(x,y)}function h(g,x,y,A){const E=g.value,_=x+"_"+y;if(Array.isArray(E)){A[_]===void 0&&(A[_]=[]);const M=A[_];let P=!1;for(let b=0;b<E.length;b++)m(E[b],M,b)===!0&&(P=!0);return P}return m(E,A,_)}function m(g,x,y){if(x[y]===void 0)return typeof g=="number"||typeof g=="boolean"?x[y]=g:ArrayBuffer.isView(g)?x[y]=g.slice():x[y]=g.clone(),!0;{const A=x[y];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return x[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function v(g){const x=g.uniforms;let y=0;const A=16;for(let _=0,M=x.length;_<M;_++){const P=Array.isArray(x[_])?x[_]:[x[_]];for(let b=0,O=P.length;b<O;b++){const V=P[b],q=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(x[_])||Array.isArray(V.value);let K=y;for(let B=0,L=q.length;B<L;B++){const N=q[B],X=S(N,F),j=y%A,ce=j%X.boundary,Ce=j+ce;y+=ce,Ce!==0&&A-Ce<X.storage&&(y+=A-Ce),B===0&&(K=y),y+=X.storage}const te=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new te((y-K)/Float32Array.BYTES_PER_ELEMENT),V.__offset=K}}const E=y%A;return E>0&&(y+=A-E),g.__size=y,g.__cache={},this}function S(g,x){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(g){const x=g.target;x.removeEventListener("dispose",p),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function c(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:c}}const OC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function zC(){return Ui===null&&(Ui=new Ox(OC,16,16,xs,kn),Ui.name="DFG_LUT",Ui.minFilter=qn,Ui.magFilter=qn,Ui.wrapS=ir,Ui.wrapT=ir,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class BC{constructor(e={}){const{canvas:t=R1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=ii}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const S=m,p=new Set([Jp,Zp,Kp]),c=new Set([ii,Vi,qa,To,Yp,qp]),g=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let A=null,E=null;const _=[],M=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let O=!1,V=null,q=null,F=null,K=null;this._outputColorSpace=ni;let te=0,B=0,L=null,N=-1,X=null;const j=new Gt,ce=new Gt;let Ce=null;const ne=new Qe(0);let fe=0,xe=t.width,he=t.height,me=1,Oe=null,it=null;const Ne=new Gt(0,0,xe,he),tt=new Gt(0,0,xe,he);let $e=!1;const Ve=new Ka,Tt=new jp;let xt=!1,We=!1;const rt=new _t,bt=new z,nt=new Gt,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function Pt(){return L===null?me:1}let G=i;function qt(T,H){return t.getContext(T,H)}let je,Xe,Se,wt,Pe,He,R,w,$,ue,oe,de,ve,re,se,ge,C,W,Y,I,k,Z,le;try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zp}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ae,!1),G===null){const H="webgl2";if(G=qt(H,T),G===null)throw qt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}D()}catch(T){throw t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),vt("WebGLRenderer: "+T.message),T}function D(){je=new GA(G),je.init(),k=new bC(G,je),Xe=new LA(G,je,e,k),Se=new CC(G,je),Xe.reversedDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),q=G.createFramebuffer(),F=G.createFramebuffer(),K=G.createFramebuffer(),wt=new XA(G),Pe=new dC,He=new RC(G,je,Se,Pe,Xe,k,wt),R=new HA(b),w=new qw(G),Z=new bA(G,w),$=new VA(G,w,wt,Z),ue=new qA(G,$,w,Z,wt),W=new YA(G,Xe,He),se=new NA(Pe),oe=new hC(b,R,je,Xe,Z,se),de=new UC(b,Pe),ve=new mC,re=new SC(je),C=new RA(b,R,Se,ue,v,l),ge=new AC(b,ue,Xe),le=new FC(G,wt,Xe,Se),Y=new PA(G,je,wt),I=new WA(G,je,wt),wt.programs=oe.programs,b.capabilities=Xe,b.extensions=je,b.properties=Pe,b.renderLists=ve,b.shadowMap=ge,b.state=Se,b.info=wt}S!==ii&&(P=new KA(S,t.width,t.height,a,r,s));const U=new IC(b,G);this.xr=U,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const T=je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(xe,he,!1))},this.getSize=function(T){return T.set(xe,he)},this.setSize=function(T,H,ie=!0){if(U.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=T,he=H,t.width=Math.floor(T*me),t.height=Math.floor(H*me),ie===!0&&(t.style.width=T+"px",t.style.height=H+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(xe*me,he*me).floor()},this.setDrawingBufferSize=function(T,H,ie){xe=T,he=H,me=ie,t.width=Math.floor(T*ie),t.height=Math.floor(H*ie),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(S===ii){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(Ne)},this.setViewport=function(T,H,ie,J){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,H,ie,J),Se.viewport(j.copy(Ne).multiplyScalar(Pt()).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,H,ie,J){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,H,ie,J),Se.scissor(ce.copy(tt).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){Se.setScissorTest($e=T)},this.setOpaqueSort=function(T){Oe=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,ie=!0){let J=0;if(T){let Q=!1;if(L!==null){const Te=L.texture.format;Q=p.has(Te)}if(Q){const Te=L.texture.type,Ie=c.has(Te),Ee=C.getClearColor(),be=C.getClearAlpha(),Be=Ee.r,Ze=Ee.g,lt=Ee.b;Ie?(g[0]=Be,g[1]=Ze,g[2]=lt,g[3]=be,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=Be,x[1]=Ze,x[2]=lt,x[3]=be,G.clearBufferiv(G.COLOR,0,x))}else J|=G.COLOR_BUFFER_BIT}H&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),C.dispose(),ve.dispose(),re.dispose(),He.dispose(),Pe.dispose(),R.dispose(),ue.dispose(),$.dispose(),Z.dispose(),le.dispose(),oe.dispose(),U.dispose(),U.removeEventListener("sessionstart",ht),U.removeEventListener("sessionend",pt),At.stop()};function ee(T){T.preventDefault(),lc("WebGLRenderer: Context Lost."),O=!0}function pe(){lc("WebGLRenderer: Context Restored."),O=!1;const T=wt.autoReset,H=ge.enabled,ie=ge.autoUpdate,J=ge.needsUpdate,Q=ge.type;D(),wt.autoReset=T,ge.enabled=H,ge.autoUpdate=ie,ge.needsUpdate=J,ge.type=Q}function ae(T){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ye(T){const H=T.target;H.removeEventListener("dispose",ye),ze(H)}function ze(T){Ke(T),Pe.remove(T)}function Ke(T){const H=Pe.get(T).programs;H!==void 0&&(H.forEach(function(ie){oe.releaseProgram(ie)}),T.isShaderMaterial&&oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,ie,J,Q,Te){H===null&&(H=Yt);const Ie=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ee=_y(T,H,ie,J,Q);Se.setMaterial(J,Ie);let be=ie.index,Be=1;if(J.wireframe===!0){if(be=$.getWireframeAttribute(ie),be===void 0)return;Be=2}const Ze=ie.drawRange,lt=ie.attributes.position;let De=Ze.start*Be,ut=(Ze.start+Ze.count)*Be;Te!==null&&(De=Math.max(De,Te.start*Be),ut=Math.min(ut,(Te.start+Te.count)*Be)),be!==null?(De=Math.max(De,0),ut=Math.min(ut,be.count)):lt!=null&&(De=Math.max(De,0),ut=Math.min(ut,lt.count));const Qt=ut-De;if(Qt<0||Qt===1/0)return;Z.setup(Q,J,Ee,ie,be);let Lt,Rt=Y;if(be!==null&&(Lt=w.get(be),Rt=I,Rt.setIndex(Lt)),Q.isMesh)J.wireframe===!0?(Se.setLineWidth(J.wireframeLinewidth*Pt()),Rt.setMode(G.LINES)):Rt.setMode(G.TRIANGLES);else if(Q.isLine){let Mn=J.linewidth;Mn===void 0&&(Mn=1),Se.setLineWidth(Mn*Pt()),Q.isLineSegments?Rt.setMode(G.LINES):Q.isLineLoop?Rt.setMode(G.LINE_LOOP):Rt.setMode(G.LINE_STRIP)}else Q.isPoints?Rt.setMode(G.POINTS):Q.isSprite&&Rt.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Mn=Q._multiDrawStarts,Ue=Q._multiDrawCounts,Nn=Q._multiDrawCount,Mt=be?w.get(be).bytesPerElement:1,Zr=Pe.get(J).currentProgram.getUniforms();for(let wn=0;wn<Nn;wn++)Zr.setValue(G,"_gl_DrawID",wn),Rt.render(Mn[wn]/Mt,Ue[wn])}else if(Q.isInstancedMesh)Rt.renderInstances(De,Qt,Q.count);else if(ie.isInstancedBufferGeometry){const Mn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ue=Math.min(ie.instanceCount,Mn);Rt.renderInstances(De,Qt,Ue)}else Rt.render(De,Qt)};function Ge(T,H,ie,J){V!==null&&T.isNodeMaterial&&V.setObject(J,T),xt===!0&&se.setState(T,ie,!1),T.transparent===!0&&T.side===zn&&T.forceSinglePass===!1?(T.side=Qn,T.needsUpdate=!0,st(T,H,J),T.side=_s,T.needsUpdate=!0,st(T,H,J),T.side=zn):st(T,H,J)}this.compile=function(T,H,ie=null){ie===null&&(ie=T),V!==null&&V.renderStart(T,H,ie),E=re.get(ie),E.init(H),M.push(E),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),T!==ie&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),We=this.localClippingEnabled,xt=se.init(this.clippingPlanes,We),xt===!0&&se.setGlobalState(this.clippingPlanes,H),V!==null&&ge.render(E.state.shadowsArray,ie,H);const J=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Te=Q.material;if(Te)if(Array.isArray(Te))for(let Ie=0;Ie<Te.length;Ie++){const Ee=Te[Ie];Ge(Ee,ie,H,Q),J.add(Ee)}else Ge(Te,ie,H,Q),J.add(Te)}),E=M.pop(),V!==null&&V.renderEnd(),J},this.compileAsync=function(T,H,ie=null){const J=this.compile(T,H,ie);return new Promise(Q=>{function Te(){if(J.forEach(function(Ie){const be=Pe.get(Ie).currentProgram;(be===void 0||be.isReady())&&J.delete(Ie)}),J.size===0){Q(T);return}setTimeout(Te,10)}je.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let St=null;function Fe(T){St&&St(T)}function ht(){At.stop()}function pt(){At.start()}const At=new iy;At.setAnimationLoop(Fe),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(T){St=T,U.setAnimationLoop(T),T===null?At.stop():At.start()},U.addEventListener("sessionstart",ht),U.addEventListener("sessionend",pt),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(T,H);const ie=U.enabled===!0&&U.isPresenting===!0,J=P!==null&&(L===null||ie)&&P.begin(b,L);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(H),H=U.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,H,L),E=re.get(T,M.length),E.init(H),E.state.textureUnits=He.getTextureUnits(),M.push(E),rt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Tt.setFromArrayCamera(H):Ve.setFromProjectionMatrix(rt,bi,H.reversedDepth),We=this.localClippingEnabled,xt=se.init(this.clippingPlanes,We),A=ve.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,U.enabled===!0&&U.isPresenting===!0){const Ie=b.xr.getDepthSensingMesh();Ie!==null&&Ut(Ie,H,-1/0,b.sortObjects)}Ut(T,H,0,b.sortObjects),A.finish(),V!==null&&V.updateLights(E.state.lightsArray),b.sortObjects===!0&&A.sort(Oe,it),yt=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,yt&&C.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),xt===!0&&se.beginShadows();const Q=E.state.shadowsArray;if(ge.render(Q,T,H),xt===!0&&se.endShadows(),(J&&P.hasRenderPass())===!1){const Ie=A.opaque,Ee=A.transmissive;if(E.setupLights(),H.isArrayCamera){const be=H.cameras;if(Ee.length>0)for(let Be=0,Ze=be.length;Be<Ze;Be++){const lt=be[Be];Sn(Ie,Ee,T,lt)}yt&&C.render(T);for(let Be=0,Ze=be.length;Be<Ze;Be++){const lt=be[Be];mn(A,T,lt,lt.viewport)}}else Ee.length>0&&Sn(Ie,Ee,T,H),yt&&C.render(T),mn(A,T,H)}L!==null&&B===0&&(He.updateMultisampleRenderTarget(L),He.updateRenderTargetMipmap(L)),J&&P.end(b),T.isScene===!0&&T.onAfterRender(b,T,H),Z.resetDefaultState(),N=-1,X=null,M.pop(),M.length>0?(E=M[M.length-1],He.setTextureUnits(E.state.textureUnits),xt===!0&&se.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,V!==null&&V.renderEnd()};function Ut(T,H,ie,J){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){const Ie=H.isArrayCamera?Tt:Ve;if(!T.frustumCulled||T.intersectsFrustum(Ie)){J&&nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(rt);const Ee=ue.update(T),be=T.material;be.visible&&A.push(T,Ee,be,ie,nt.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){const Ie=H.isArrayCamera?Tt:Ve;if(!T.frustumCulled||T.intersectsFrustum(Ie)){const Ee=ue.update(T),be=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),nt.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),nt.copy(Ee.boundingSphere.center)),nt.applyMatrix4(T.matrixWorld).applyMatrix4(rt)),Array.isArray(be)){const Be=Ee.groups;for(let Ze=0,lt=Be.length;Ze<lt;Ze++){const De=Be[Ze],ut=be[De.materialIndex];ut&&ut.visible&&A.push(T,Ee,ut,ie,nt.z,De,H)}}else be.visible&&A.push(T,Ee,be,ie,nt.z,null,H)}}}const Te=T.children;for(let Ie=0,Ee=Te.length;Ie<Ee;Ie++)Ut(Te[Ie],H,ie,J)}function mn(T,H,ie,J){const{opaque:Q,transmissive:Te,transparent:Ie}=T;E.setupLightsView(ie),xt===!0&&se.setGlobalState(b.clippingPlanes,ie),J&&Se.viewport(j.copy(J)),Q.length>0&&bs(Q,H,ie),Te.length>0&&bs(Te,H,ie),Ie.length>0&&bs(Ie,H,ie),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Sn(T,H,ie,J){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){const De=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new Hn(1,1,{generateMipmaps:!0,type:De?kn:ii,minFilter:br,samples:Math.max(4,Xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Te=E.state.transmissionRenderTarget[J.id],Ie=J.viewport||j;Te.setSize(Ie.z*b.transmissionResolutionScale,Ie.w*b.transmissionResolutionScale);const Ee=b.getRenderTarget(),be=b.getActiveCubeFace(),Be=b.getActiveMipmapLevel();b.setRenderTarget(Te),b.getClearColor(ne),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),yt&&C.render(ie);const Ze=b.toneMapping;b.toneMapping=sr;const lt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),xt===!0&&se.setGlobalState(b.clippingPlanes,J),bs(T,ie,J),He.updateMultisampleRenderTarget(Te),He.updateRenderTargetMipmap(Te),je.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ut=0,Qt=H.length;ut<Qt;ut++){const Lt=H[ut],{object:Rt,geometry:Mn,material:Ue,group:Nn}=Lt;if(Ue.side===zn&&Rt.layers.test(J.layers)){const Mt=Ue.side;Ue.side=Qn,Ue.needsUpdate=!0,al(Rt,ie,J,Mn,Ue,Nn),Ue.side=Mt,Ue.needsUpdate=!0,De=!0}}De===!0&&(He.updateMultisampleRenderTarget(Te),He.updateRenderTargetMipmap(Te))}b.setRenderTarget(Ee,be,Be),b.setClearColor(ne,fe),lt!==void 0&&(J.viewport=lt),b.toneMapping=Ze}function bs(T,H,ie){const J=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Te=T.length;Q<Te;Q++){const Ie=T[Q],{object:Ee,geometry:be,group:Be}=Ie;let Ze=Ie.material;Ze.allowOverride===!0&&J!==null&&(Ze=J),Ee.layers.test(ie.layers)&&al(Ee,H,ie,be,Ze,Be)}}function al(T,H,ie,J,Q,Te){V!==null&&Q.isNodeMaterial&&V.setObject(T,Q),T.onBeforeRender(b,H,ie,J,Q,Te),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(b,H,ie,J,T,Te),Q.transparent===!0&&Q.side===zn&&Q.forceSinglePass===!1?(Q.side=Qn,Q.needsUpdate=!0,b.renderBufferDirect(ie,H,J,Q,T,Te),Q.side=_s,Q.needsUpdate=!0,b.renderBufferDirect(ie,H,J,Q,T,Te),Q.side=zn):b.renderBufferDirect(ie,H,J,Q,T,Te),T.onAfterRender(b,H,ie,J,Q,Te)}function ke(T){let H=0;for(const ie of T)ie.texture!==null&&H++;return H}function st(T,H,ie){H.isScene!==!0&&(H=Yt);const J=Pe.get(T),Q=E.state.lights,Te=E.state.shadowsArray,Ie=Q.state.version,Ee=oe.getParameters(T,Q.state,Te,H,ie,E.state.lightProbeGridArray),be=oe.getProgramCacheKey(Ee);let Be=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,J.fog=H.fog;const Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;J.envMap=R.get(T.envMap||J.environment,Ze),J.envMapRotation=J.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",ye),Be=new Map,J.programs=Be,J.programVariants=new Map);let lt=Be.get(be);if(lt!==void 0){if(J.currentProgram===lt&&J.lightsStateVersion===Ie)return mm(T,Ee),lt}else Ee.uniforms=oe.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,ie,Ee),T.onBeforeCompile(Ee,b),lt=oe.acquireProgram(Ee,be),Be.set(be,lt),J.uniforms=Ee.uniforms;const De=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=se.uniform),mm(T,Ee),J.needsLights=yy(T),J.lightsStateVersion=Ie,J.needsLights&&(De.ambientLightColor.value=Q.state.ambient,De.lightProbe.value=Q.state.probe,De.sunLights.value=Q.state.sun,De.sunLightShadows.value=Q.state.sunShadow,De.directionalLights.value=Q.state.directional,De.directionalLightShadows.value=Q.state.directionalShadow,De.spotLights.value=Q.state.spot,De.spotLightShadows.value=Q.state.spotShadow,De.rectAreaLights.value=Q.state.rectArea,De.ltc_1.value=Q.state.rectAreaLTC1,De.ltc_2.value=Q.state.rectAreaLTC2,De.pointLights.value=Q.state.point,De.pointLightShadows.value=Q.state.pointShadow,De.hemisphereLights.value=Q.state.hemi,De.sunShadowMatrix.value=Q.state.sunShadowMatrix,De.sunShadowCascade.value=Q.state.sunShadowCascade,De.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,De.spotLightMatrix.value=Q.state.spotLightMatrix,De.spotLightMap.value=Q.state.spotLightMap,De.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=ke(E.state.lightProbeGridArray),J.currentProgram=lt,J.uniformsList=null,lt}function Kr(T,H,ie,J,Q){const Te=Pe.get(T),Ie=Te.currentProgram.id+","+J+","+Q;let Ee=Te.programVariants.get(Ie);return Ee===void 0?(Ee=st(T,H,ie),Te.programVariants.set(Ie,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=Q),Ee}function pm(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=bu.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function mm(T,H){const ie=Pe.get(T);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function _y(T,H,ie,J,Q){H.isScene!==!0&&(H=Yt),He.resetTextureUnits();const Te=H.fog,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?H.environment:null,Ee=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ct.workingColorSpace,be=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Be=R.get(J.envMap||Ie,be),Ze=J.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,lt=!!ie.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),De=!!ie.morphAttributes.position,ut=!!ie.morphAttributes.normal,Qt=!!ie.morphAttributes.color;let Lt=sr;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Lt=b.toneMapping);const Rt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Mn=Rt!==void 0?Rt.length:0,Ue=Pe.get(J),Nn=E.state.lights;if(xt===!0&&(We===!0||T!==X)){const Bt=T===X&&J.id===N;se.setState(J,T,Bt)}let Mt=!1,Zr=!1;J.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Nn.state.version||Q.isBatchedMesh&&Ue.batching===!1||!Q.isBatchedMesh&&Ue.batching===!0||Q.isBatchedMesh&&Ue.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ue.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ue.instancing===!1||!Q.isInstancedMesh&&Ue.instancing===!0||Q.isSkinnedMesh&&Ue.skinning===!1||!Q.isSkinnedMesh&&Ue.skinning===!0||Q.isInstancedMesh&&Ue.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ue.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ue.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ue.instancingMorph===!1&&Q.morphTexture!==null||Ue.envMap!==Be||J.fog===!0&&Ue.fog!==Te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==se.numPlanes||Ue.numIntersection!==se.numIntersection)||Ue.vertexAlphas!==Ze||Ue.vertexTangents!==lt||Ue.morphTargets!==De||Ue.morphNormals!==ut||Ue.morphColors!==Qt||Ue.morphTargetsCount!==Mn||Ue.numLightProbeGrids!==ke(E.state.lightProbeGridArray)?Mt=!0:(Ue.outputColorSpace!==Ee||Ue.toneMapping!==Lt)&&(Zr=!0):(Mt=!0,Ue.__version=J.version);let wn=Ue.currentProgram;(Mt===!0||Zr===!0)&&(wn=Zr===!0?Kr(J,H,Q,Ee,Lt):st(J,H,Q),V&&J.isNodeMaterial&&V.onUpdateProgram(J,wn,Ue));let ll=!1,dr=!1,Jr=!1;const mt=wn.getUniforms(),gn=Ue.uniforms;if(Se.useProgram(wn.program)&&(ll=!0,dr=!0,Jr=!0),J.id!==N&&(N=J.id,dr=!0),ll||X!==T){Se.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(G,"projectionMatrix",T.projectionMatrix),mt.setValue(G,"viewMatrix",T.matrixWorldInverse);const un=mt.map.cameraPosition;un!==void 0&&un.setValue(G,bt.setFromMatrixPosition(T.matrixWorld)),Xe.logarithmicDepthBuffer&&mt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&mt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,dr=!0,Jr=!0)}if(Ue.needsLights&&(Nn.state.sunShadowMap.length>0&&mt.setValue(G,"sunShadowMap",Nn.state.sunShadowMap,He),Nn.state.directionalShadowMap.length>0&&mt.setValue(G,"directionalShadowMap",Nn.state.directionalShadowMap,He),Nn.state.spotShadowMap.length>0&&mt.setValue(G,"spotShadowMap",Nn.state.spotShadowMap,He),Nn.state.pointShadowMap.length>0&&mt.setValue(G,"pointShadowMap",Nn.state.pointShadowMap,He)),Q.isSkinnedMesh){mt.setOptional(G,Q,"bindMatrix"),mt.setOptional(G,Q,"bindMatrixInverse");const Bt=Q.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),mt.setValue(G,"boneTexture",Bt.boneTexture,He))}Q.isBatchedMesh&&(mt.setOptional(G,Q,"batchingTexture"),mt.setValue(G,"batchingTexture",Q._matricesTexture,He),mt.setOptional(G,Q,"batchingIdTexture"),mt.setValue(G,"batchingIdTexture",Q._indirectTexture,He),mt.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&mt.setValue(G,"batchingColorTexture",Q._colorsTexture,He));const _i=ie.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&W.update(Q,ie,wn),(dr||Ue.receiveShadow!==Q.receiveShadow)&&(Ue.receiveShadow=Q.receiveShadow,mt.setValue(G,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&H.environment!==null&&(gn.envMapIntensity.value=H.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=zC()),dr){if(mt.setValue(G,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights&&xy(gn,Jr),Te&&J.fog===!0&&de.refreshFogUniforms(gn,Te),de.refreshMaterialUniforms(gn,J,me,he,E.state.transmissionRenderTarget[T.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Bt=y;let un=0;for(const Xi of E.state.lightProbeGridArray)Xi.texture!==null&&(Bt.textures[un]=Xi.texture,Bt.min[un]=Xi.boundingBox.min,Bt.max[un]=Xi.boundingBox.max,Bt.resolution[un]=Xi.resolution,un++);for(const Xi in Bt)Bt[Xi].length=un;gn.probesSH.value=Bt.textures,gn.probesMin.value=Bt.min,gn.probesMax.value=Bt.max,gn.probesResolution.value=Bt.resolution}bu.upload(G,pm(Ue),gn,He)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(bu.upload(G,pm(Ue),gn,He),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&mt.setValue(G,"center",Q.center),mt.setValue(G,"modelViewMatrix",Q.modelViewMatrix),mt.setValue(G,"normalMatrix",Q.normalMatrix),mt.setValue(G,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const Bt=J.uniformsGroups;for(let un=0,Xi=Bt.length;un<Xi;un++){const vm=Bt[un];le.update(vm,wn),le.bind(vm,wn)}}return wn}function xy(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function yy(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,H,ie){const J=Pe.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Pe.get(T.texture).__webglTexture=H,Pe.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ie,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){const ie=Pe.get(T);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,ie=0){L=T,te=H,B=ie;let J=null,Q=!1,Te=!1;if(T){const Ee=Pe.get(T);if(Ee.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(G.FRAMEBUFFER,Ee.__webglFramebuffer),j.copy(T.viewport),ce.copy(T.scissor),Ce=T.scissorTest,Se.viewport(j),Se.scissor(ce),Se.setScissorTest(Ce),N=-1;return}else if(Ee.__webglFramebuffer===void 0)He.setupRenderTarget(T);else if(Ee.__hasExternalTextures)He.rebindTextures(T,Pe.get(T.texture).__webglTexture,Pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ze=T.depthTexture;if(Ee.__boundDepthTexture!==Ze){if(Ze!==null&&Pe.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(T)}}const be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Te=!0);const Be=Pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[H])?J=Be[H][ie]:J=Be[H],Q=!0):T.samples>0&&He.useMultisampledRTT(T)===!1?J=Pe.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?J=Be[ie]:J=Be,j.copy(T.viewport),ce.copy(T.scissor),Ce=T.scissorTest}else j.copy(Ne).multiplyScalar(me).floor(),ce.copy(tt).multiplyScalar(me).floor(),Ce=$e;if(ie!==0&&(J=q),Se.bindFramebuffer(G.FRAMEBUFFER,J)&&Se.drawBuffers(T,J),Se.viewport(j),Se.scissor(ce),Se.setScissorTest(Ce),Q){const Ee=Pe.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,ie)}else if(Te){const Ee=H;for(let be=0;be<T.textures.length;be++){const Be=Pe.get(T.textures[be]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+be,Be.__webglTexture,ie,Ee)}}else if(T!==null&&ie!==0){const Ee=Pe.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,ie)}N=-1};function gm(T){const H=Pe.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=Xe.textureFormatReadable(T.format),H.__typeReadable=Xe.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,ie,J,Q,Te,Ie,Ee=0){if(!(T&&T.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(be=be[Ie],Array.isArray(be)&&(be=be[0])),be){Se.bindFramebuffer(G.FRAMEBUFFER,be);try{const Be=T.textures[Ee],Ze=Be.format,lt=Be.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);const De=gm(Be);if(De.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-J&&ie>=0&&ie<=T.height-Q&&G.readPixels(H,ie,J,Q,k.convert(Ze),k.convert(lt),Te)}finally{const Be=L!==null?Pe.get(L).__webglFramebuffer:null;Se.bindFramebuffer(G.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,H,ie,J,Q,Te,Ie,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(be=be[Ie],Array.isArray(be)&&(be=be[0])),be)if(H>=0&&H<=T.width-J&&ie>=0&&ie<=T.height-Q){Se.bindFramebuffer(G.FRAMEBUFFER,be);const Be=T.textures[Ee],Ze=Be.format,lt=Be.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);const De=gm(Be);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ut),G.bufferData(G.PIXEL_PACK_BUFFER,Te.byteLength,G.STREAM_READ),G.readPixels(H,ie,J,Q,k.convert(Ze),k.convert(lt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Qt=L!==null?Pe.get(L).__webglFramebuffer:null;Se.bindFramebuffer(G.FRAMEBUFFER,Qt);const Lt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await b1(G,Lt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ut),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Te),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ut),G.deleteSync(Lt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,ie=0){const J=Math.pow(2,-ie),Q=Math.floor(T.image.width*J),Te=Math.floor(T.image.height*J),Ie=H!==null?H.x:0,Ee=H!==null?H.y:0;He.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,ie,0,0,Ie,Ee,Q,Te),Se.unbindTexture()},this.copyTextureToTexture=function(T,H,ie=null,J=null,Q=0,Te=0){let Ie,Ee,be,Be,Ze,lt,De,ut,Qt;const Lt=T.isCompressedTexture?T.mipmaps[Te]:T.image;if(ie!==null)Ie=ie.max.x-ie.min.x,Ee=ie.max.y-ie.min.y,be=ie.isBox3?ie.max.z-ie.min.z:1,Be=ie.min.x,Ze=ie.min.y,lt=ie.isBox3?ie.min.z:0;else{const mt=Math.pow(2,-Q);Ie=Math.floor(Lt.width*mt),Ee=Math.floor(Lt.height*mt),T.isDataArrayTexture?be=Lt.depth:T.isData3DTexture?be=Math.floor(Lt.depth*mt):be=1,Be=0,Ze=0,lt=0}J!==null?(De=J.x,ut=J.y,Qt=J.z):(De=0,ut=0,Qt=0);const Rt=k.convert(H.format),Mn=k.convert(H.type);let Ue;H.isData3DTexture?(He.setTexture3D(H,0),Ue=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(He.setTexture2DArray(H,0),Ue=G.TEXTURE_2D_ARRAY):(He.setTexture2D(H,0),Ue=G.TEXTURE_2D),Se.activeTexture(G.TEXTURE0),Se.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),Se.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Se.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);const Nn=Se.getParameter(G.UNPACK_ROW_LENGTH),Mt=Se.getParameter(G.UNPACK_IMAGE_HEIGHT),Zr=Se.getParameter(G.UNPACK_SKIP_PIXELS),wn=Se.getParameter(G.UNPACK_SKIP_ROWS),ll=Se.getParameter(G.UNPACK_SKIP_IMAGES);Se.pixelStorei(G.UNPACK_ROW_LENGTH,Lt.width),Se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt.height),Se.pixelStorei(G.UNPACK_SKIP_PIXELS,Be),Se.pixelStorei(G.UNPACK_SKIP_ROWS,Ze),Se.pixelStorei(G.UNPACK_SKIP_IMAGES,lt);const dr=T.isDataArrayTexture||T.isData3DTexture,Jr=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){const mt=Pe.get(T),gn=Pe.get(H),_i=Pe.get(mt.__renderTarget),Bt=Pe.get(gn.__renderTarget);Se.bindFramebuffer(G.READ_FRAMEBUFFER,_i.__webglFramebuffer),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let un=0;un<be;un++)dr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.get(T).__webglTexture,Q,lt+un),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.get(H).__webglTexture,Te,Qt+un)),G.blitFramebuffer(Be,Ze,Be+Ie,Ze+Ee,De,ut,De+Ie,ut+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);Se.bindFramebuffer(G.READ_FRAMEBUFFER,null),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||Pe.has(T)){const mt=Pe.get(T),gn=Pe.get(H);Se.bindFramebuffer(G.READ_FRAMEBUFFER,F),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,K);for(let _i=0;_i<be;_i++)dr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mt.__webglTexture,Q,lt+_i):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mt.__webglTexture,Q),Jr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gn.__webglTexture,Te,Qt+_i):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gn.__webglTexture,Te),Q!==0?G.blitFramebuffer(Be,Ze,Be+Ie,Ze+Ee,De,ut,De+Ie,ut+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):Jr?G.copyTexSubImage3D(Ue,Te,De,ut,Qt+_i,Be,Ze,Ie,Ee):G.copyTexSubImage2D(Ue,Te,De,ut,Be,Ze,Ie,Ee);Se.bindFramebuffer(G.READ_FRAMEBUFFER,null),Se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Jr?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Ue,Te,De,ut,Qt,Ie,Ee,be,Rt,Mn,Lt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Ue,Te,De,ut,Qt,Ie,Ee,be,Rt,Lt.data):G.texSubImage3D(Ue,Te,De,ut,Qt,Ie,Ee,be,Rt,Mn,Lt):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Te,De,ut,Ie,Ee,Rt,Mn,Lt.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Te,De,ut,Lt.width,Lt.height,Rt,Lt.data):G.texSubImage2D(G.TEXTURE_2D,Te,De,ut,Ie,Ee,Rt,Mn,Lt);Se.pixelStorei(G.UNPACK_ROW_LENGTH,Nn),Se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Mt),Se.pixelStorei(G.UNPACK_SKIP_PIXELS,Zr),Se.pixelStorei(G.UNPACK_SKIP_ROWS,wn),Se.pixelStorei(G.UNPACK_SKIP_IMAGES,ll),Te===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(Ue),Se.unbindTexture()},this.initRenderTarget=function(T){Pe.get(T).__webglFramebuffer===void 0&&He.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?He.setTextureCube(T,0):T.isData3DTexture?He.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?He.setTexture2DArray(T,0):He.setTexture2D(T,0),Se.unbindTexture()},this.resetState=function(){te=0,B=0,L=null,Se.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Pu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const kC=new om(-1,1,1,-1,0,1);class HC extends nn{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}}const GC=new HC;class lm{constructor(e){this._mesh=new we(GC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,kC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class VC extends Fo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $n?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ja.clone(e.uniforms),this.material=new $n({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new lm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Fg extends Fo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class WC extends Fo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class XC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Me);this._width=i.width,this._height=i.height,t=new Hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new VC(Pu),this.copyPass.material.blending=fs,this.timer=new Ww}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fg!==void 0&&(o instanceof Fg?i=!0:o instanceof WC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class YC extends Fo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const qC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class bo extends Fo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new Qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Hn(s,o,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Hn(s,o,{type:kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Hn(s,o,{type:kn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=qC;this.highPassUniforms=ja.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $n({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Me(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ja.clone(Pu.uniforms),this.blendMaterial=new $n({uniforms:this.copyUniforms,vertexShader:Pu.vertexShader,fragmentShader:Pu.fragmentShader,premultipliedAlpha:!0,blending:Ci,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qe,this._oldClearAlpha=1,this._basic=new Oi,this._fsQuad=new lm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Me(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=bo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new $n({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new $n({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}bo.BlurDirectionX=new Me(1,0);bo.BlurDirectionY=new Me(0,1);const nu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class $C extends Fo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ja.clone(nu.uniforms),this.material=new jx({name:nu.name,uniforms:this.uniforms,vertexShader:nu.vertexShader,fragmentShader:nu.fragmentShader}),this._fsQuad=new lm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const KC=110,fn=n=>KC*Math.pow(2,n/12),Gf=[[0,7,12,15],[-4,3,8,12],[-2,5,10,14],[-5,2,7,10]];function ZC(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let B=0;B<2;B+=1){const L=s.getChannelData(B);for(let N=0;N<L.length;N+=1)L[N]=(Math.random()*2-1)*Math.pow(1-N/L.length,3)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.35,o.connect(a).connect(t);const l=e.createGain();l.connect(o);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),f=u.getChannelData(0);for(let B=0;B<f.length;B+=1)f[B]=Math.random()*2-1;const d=B=>{const L=e.createBufferSource();return L.buffer=u,L.loop=B,L},h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=600,h.Q.value=.5;const m=e.createGain();m.gain.value=.05;const v=d(!0);v.connect(h).connect(m).connect(i),v.start();const S=e.createBiquadFilter();S.type="highpass",S.frequency.value=2500;const p=e.createGain();p.gain.value=0;const c=d(!0);c.connect(S).connect(p).connect(i),p.connect(l),c.start();const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=500,g.Q.value=2;const x=e.createGain();x.gain.value=.05,g.connect(x).connect(i),x.connect(l);const y=[];for(let B=0;B<4;B+=1){const L=e.createOscillator();L.type=B%2===0?"triangle":"sawtooth",L.frequency.value=fn(Gf[0][B]),L.detune.value=(B-1.5)*6;const N=e.createGain();N.gain.value=B%2===0?.5:.12,L.connect(N).connect(g),L.start(),y.push(L)}const A=e.createOscillator();A.type="sine",A.frequency.value=55;const E=e.createGain();E.gain.value=0,A.connect(E).connect(i),A.start();const _=(B,L,N,X,j)=>{B.gain.setValueAtTime(1e-4,L),B.gain.exponentialRampToValueAtTime(X,L+N),B.gain.exponentialRampToValueAtTime(1e-4,L+N+j)},M=(B,L,N,X,j,ce,Ce,ne=.3)=>{const fe=e.createOscillator();fe.type=B,fe.frequency.setValueAtTime(L,X),N!==L&&fe.frequency.exponentialRampToValueAtTime(N,X+j+Ce);const xe=e.createGain();if(_(xe,X,j,ce,Ce),fe.connect(xe).connect(i),ne>0){const he=e.createGain();he.gain.value=ne,xe.connect(he).connect(l)}fe.start(X),fe.stop(X+j+Ce+.05)},P=(B,L,N,X,j,ce,Ce,ne=L,fe=.2)=>{const xe=d(!1),he=e.createBiquadFilter();he.type=B,he.frequency.setValueAtTime(L,X),ne!==L&&he.frequency.exponentialRampToValueAtTime(ne,X+j+Ce),he.Q.value=N;const me=e.createGain();if(_(me,X,j,ce,Ce),xe.connect(he).connect(me).connect(i),fe>0){const Oe=e.createGain();Oe.gain.value=fe,me.connect(Oe).connect(l)}xe.start(X,Math.random()*1.5),xe.stop(X+j+Ce+.05)},b=B=>{const L=e.currentTime+.005;switch(B){case"step":P("lowpass",500+Math.random()*200,1,L,.005,.05,.07,500,.05);break;case"crunch":for(let N=0;N<6;N+=1)P("highpass",3e3+Math.random()*3e3,2,L+N*.025+Math.random()*.02,.002,.25,.05+Math.random()*.06,6e3,.5);M("sine",4200,3800,L,.002,.04,.4,.6);break;case"splash":P("bandpass",1200,.8,L,.01,.16,.18,500,.3);break;case"rustle":P("bandpass",2400,.6,L,.03,.05,.22,1600,.05);break;case"throw":P("bandpass",900,2,L,.02,.12,.2,2400,.1);break;case"pop":M("sine",380,140,L,.003,.35,.18,.5),P("bandpass",1600,1.5,L,.002,.25,.1,800,.5),M("triangle",900,700,L+.05,.003,.06,.25,.8);break;case"pickup":M("triangle",fn(19),fn(19),L,.005,.08,.18),M("triangle",fn(24),fn(24),L+.07,.005,.08,.25);break;case"empty":M("square",160,120,L,.005,.04,.12,0);break;case"fuse":P("lowpass",900,3,L,.002,.5,.12,300,.4),M("sawtooth",120,30,L+.05,.01,.12,.9,.3);for(let N=0;N<5;N+=1)P("highpass",5e3,1,L+.02+Math.random()*.15,.001,.12,.03,5e3,.2);break;case"lightsOn":M("sawtooth",50,120,L,.2,.07,.8,.2),P("highpass",4e3,1,L+.1,.001,.1,.05,4e3,.3);break;case"huh":M("triangle",196,262,L,.03,.14,.3,.3),M("sine",98,98,L,.02,.06,.3,0);break;case"spotted":M("sawtooth",fn(15),fn(15),L,.01,.12,.6,.4),M("sawtooth",fn(16),fn(16),L,.01,.1,.6,.4),M("sine",2200,2600,L+.05,.02,.1,.5,.5),M("sine",2200,2600,L+.35,.02,.1,.5,.5);break;case"caught":M("square",220,60,L,.005,.2,.6,.4),P("lowpass",300,1,L,.005,.5,.4,100,.4),M("sine",fn(-12),fn(-13),L+.1,.02,.25,1.4,.6);break;case"orchid":[0,4,7,12,16,19].forEach((N,X)=>M("sine",fn(24+N),fn(24+N),L+X*.08,.005,.1,1.2,.8));break;case"alarm":for(let N=0;N<6;N+=1)M("square",880,880,L+N*.22,.005,.05,.16,.3),M("square",660,660,L+N*.22+.11,.005,.05,.1,.3);break;case"searchlight":M("sawtooth",300,700,L,.3,.06,.5,.5),M("sawtooth",700,300,L+.8,.05,.05,.6,.5);break;case"climb":for(let N=0;N<4;N+=1)M("triangle",520+N*15,500,L+N*.25,.002,.1,.15,.4);break;case"win":[0,7,12,16,19,24].forEach((N,X)=>M("triangle",fn(12+N),fn(12+N),L+X*.12,.01,.09,1.6,.7));break;case"lose":[12,8,5,0].forEach((N,X)=>M("sawtooth",fn(N),fn(N-.3),L+X*.3,.02,.07,.9,.5));break}};let O=0,V=0,q=0,F=0,K=0,te=0;return{play:b,update(B,L){const N=e.currentTime;if(te+=(L.tension-te)*Math.min(1,B*3),V-=B,V<=0){V=L.alarm?4.5:8,O=(O+1)%Gf.length;const X=L.alarm?2:0;y.forEach((j,ce)=>j.frequency.setTargetAtTime(fn(Gf[O][ce]+X),N,.9))}if(g.frequency.setTargetAtTime(380+te*1300+(L.alarm?300:0),N,.2),x.gain.setTargetAtTime(.045+te*.03,N,.3),E.gain.setTargetAtTime(te*.09*(.5+.5*Math.sin(N*9)),N,.03),p.gain.setTargetAtTime(L.spray*.09,N,.15),q-=B,q<=0){q=.4+Math.random()*1.6;const X=3800+Math.random()*900,j=3+Math.floor(Math.random()*4);for(let ce=0;ce<j;ce+=1)M("sine",X,X,N+ce*.045,.004,.012*(1-te*.7),.03,.2)}if(F-=B,F<=0){F=.6+Math.random()*2.4;const X=900+Math.random()*1400;M("sine",X,X*.5,N,.002,.03,.12,.8)}te>.25&&(K-=B,K<=0&&(K=.95-te*.45,M("sine",62,45,N,.01,.12*te,.15,0),M("sine",58,42,N+.18,.01,.09*te,.15,0)))}}}function Nr(n,e,t){const i=new Ot,r=new we(new sl(t,e,4,8),n);return r.position.y=-e/2,r.castShadow=!0,i.add(r),{pivot:i,mesh:r}}function JC(){const n=new Ot,e=new Ot;n.add(e);const t=new Je({color:2830138,roughness:.9}),i=new Je({color:1382173,roughness:.95}),r=new Je({color:9070160,roughness:.7}),s=new Je({color:4156250,roughness:.8}),o=new we(new sl(.26,.5,4,10),t);o.position.y=1.05,o.castShadow=!0,e.add(o);const a=new we(new hs(.2,.07,6,14),s);a.rotation.x=Math.PI/2,a.position.y=1.42,e.add(a);const l=new Ot;l.position.y=1.62,e.add(l);const u=new we(new hn(.17,14,10),r);l.add(u);const f=new we(new hn(.22,14,10,0,Math.PI*2,0,Math.PI*.62),i);f.position.set(0,.02,-.03),f.rotation.x=-.35,f.castShadow=!0,l.add(f);const d=new we(new kt(.3,.07,.08),i);d.position.set(0,.02,.13),l.add(d);for(const x of[-1,1]){const y=new we(new hn(.022,6,4),new Oi({color:13625599}));y.position.set(x*.06,.03,.17),l.add(y)}const h=new we(new kt(.3,.26,.12),new Je({color:5914408,roughness:.8}));h.position.set(.24,.8,.12),h.rotation.y=.4,e.add(h);const m=new Ot;m.position.set(0,1.15,-.32),e.add(m);const v=[Nr(i,.5,.09),Nr(i,.5,.09)];v.forEach((x,y)=>{x.pivot.position.set(y===0?-.12:.12,.78,0),e.add(x.pivot)});const S=[Nr(t,.45,.075),Nr(t,.45,.075)];S.forEach((x,y)=>{x.pivot.position.set(y===0?-.33:.33,1.36,0),e.add(x.pivot)});const p=new Kt;p.position.y=-.6,S[1].pivot.add(p);let c=0,g=0;return{group:n,pack:m,hand:p,throwPose(){g=1},animate(x,y,A){c+=x*(2.2+y*2.1);const E=Math.min(1,y/3.5)*.75;v[0].pivot.rotation.x=Math.sin(c)*E,v[1].pivot.rotation.x=-Math.sin(c)*E,S[0].pivot.rotation.x=-Math.sin(c)*E*.8,g=Math.max(0,g-x*3),S[1].pivot.rotation.x=g>0?-2.6*Math.sin(g*Math.PI):Math.sin(c)*E*.8,e.position.y=Math.abs(Math.sin(c))*.05*E-A*.32,e.rotation.x=A*.35+E*.12,v.forEach(_=>{_.pivot.rotation.x-=A*.6})}}}function QC(n){const e=new Ot,t=new Ot;e.add(t);const i=new Je({color:n,roughness:.75}),r=new Je({color:1777450,roughness:.85}),s=new Je({color:11831918,roughness:.7}),o=new Je({color:11569722,metalness:.9,roughness:.35}),a=new we(new sl(.32,.62,4,10),i);a.position.y=1.15,a.castShadow=!0,t.add(a);for(let E=0;E<3;E+=1){const _=new we(new hn(.03,6,4),o);_.position.set(0,1+E*.16,.31),t.add(_)}const l=new we(new hs(.31,.04,6,18),new Je({color:2365970,roughness:.6}));l.rotation.x=Math.PI/2,l.position.y=.92,t.add(l);const u=new Ot;u.position.y=1.82,t.add(u);const f=new we(new hn(.19,14,10),s);f.castShadow=!0,u.add(f);const d=new we(new Zt(.2,.21,.14,16),i);d.position.y=.14,u.add(d);const h=new we(new kt(.3,.03,.16),r);h.position.set(0,.08,.18),u.add(h);const m=new we(new er(.035,10),o);m.position.set(0,.15,.211),u.add(m);const v=new we(new kt(.14,.03,.04),new Je({color:3811870}));v.position.set(0,-.05,.18),u.add(v);const S=[Nr(r,.55,.11),Nr(r,.55,.11)];S.forEach((E,_)=>{E.pivot.position.set(_===0?-.15:.15,.85,0),t.add(E.pivot)});const p=[Nr(i,.5,.09),Nr(i,.5,.09)];p.forEach((E,_)=>{E.pivot.position.set(_===0?-.42:.42,1.5,0),t.add(E.pivot)}),p[1].pivot.rotation.x=-1.1;const c=new Ot;c.position.set(0,-.62,.05),p[1].pivot.add(c);const g=new we(new Zt(.1,.12,.26,8,1,!0),o);g.rotation.x=1.1,c.add(g);const x=new Je({color:3351040,emissive:16756816,emissiveIntensity:4}),y=new we(new hn(.07,10,8),x);c.add(y);let A=Math.random()*6;return{group:e,lantern:c,lanternMat:x,head:u,animate(E,_){A+=E*(1.6+_*2.2);const M=Math.min(1,_/3)*.6;S[0].pivot.rotation.x=Math.sin(A)*M,S[1].pivot.rotation.x=-Math.sin(A)*M,p[0].pivot.rotation.x=-Math.sin(A)*M*.7,p[1].pivot.rotation.x=-1.1+Math.sin(A*2)*.05,t.position.y=Math.abs(Math.sin(A))*.04*M}}}const dt=28,en=46,rn=5,ns=8,wi={x:0,z:42.5},Ft={x:0,z:-40},Fn={x:26.4,z:-8},Vf={south:"South hall",dome:"Fountain dome",north:"Orchid house"},py=[{x0:-23,x1:-7,z0:19,z1:27},{x0:7,x1:23,z0:19,z1:27},{x0:-23,x1:-7,z0:31,z1:40},{x0:7,x1:23,z0:31,z1:40},{x0:-23,x1:-14,z0:3,z1:11},{x0:14,x1:23,z0:3,z1:11},{x0:-23,x1:-14,z0:-12,z1:-3},{x0:14,x1:22,z0:-13,z1:-3},{x0:-22,x1:-7,z0:-29,z1:-20},{x0:7,x1:22,z0:-29,z1:-20},{x0:-14,x1:-5,z0:-42,z1:-33},{x0:5,x1:14,z0:-42,z1:-33}],jC=[{x:0,z:37,zone:"south"},{x:-14,z:29,zone:"south"},{x:14,z:29,zone:"south"},{x:-9,z:0,zone:"dome"},{x:9,z:0,zone:"dome"},{x:0,z:-27,zone:"north"},{x:-9,z:-38,zone:"north"},{x:9,z:-38,zone:"north"}],ji=[{x:-26.2,z:16,zone:"south",wallX:-dt},{x:26.2,z:13,zone:"dome",wallX:dt},{x:-26.2,z:-17,zone:"north",wallX:-dt}],eR=[{x:-5.6,z:30},{x:5.6,z:22},{x:-12.5,z:1.5},{x:12.5,z:-14.5},{x:-5.2,z:-24},{x:16,z:-31}],Lu=[{x:.5,z:29,r:1.6},{x:-3.5,z:15.5,r:1.4},{x:4,z:13,r:1.3},{x:-25.5,z:4,r:1.5},{x:0,z:-13,r:1.7},{x:25,z:-1,r:1.4},{x:-1.5,z:-31.5,r:1.5},{x:3.5,z:-45,r:1.2},{x:24.5,z:-18,r:1.3},{x:-18,z:-31,r:1.2}],tR=[{x:0,z:25,r:3.4,phase:0},{x:-15,z:15,r:3.2,phase:5},{x:15,z:15.5,r:3.2,phase:9},{x:0,z:-16,r:3.6,phase:3},{x:-15,z:-16,r:3.2,phase:11},{x:16,z:-17,r:3.2,phase:7},{x:0,z:-33,r:3.4,phase:1}],Po=[];for(let n=-40;n<=40;n+=10)Po.push({x:-dt+.6,z:n,r:.35}),Po.push({x:dt-.6,z:n,r:.35});for(let n=0;n<6;n+=1){const e=n/6*Math.PI*2+Math.PI/6;Po.push({x:Math.cos(e)*10.5,z:Math.sin(e)*10.5,r:.4})}const fa={x:0,z:0,r:3.4},nR={x:Ft.x,z:Ft.z,r:1.1},my=[{x0:-26.5,x1:-24.5,z0:26,z1:33},{x0:24.5,x1:26.5,z0:26,z1:33},{x0:-26.5,x1:-24.5,z0:-40,z1:-33},{x0:24.5,x1:26.5,z0:2,z1:8},{x0:-4,x1:4,z0:44.6,z1:45.4}];function iR(n,e,t,i=0){return e>n.x0-i&&e<n.x1+i&&t>n.z0-i&&t<n.z1+i}function Hd(n,e){for(const t of py)if(iR(t,n,e,-.3))return!0;return!1}function gy(n,e){n.x=Math.max(-dt+e+.2,Math.min(dt-e-.2,n.x)),n.z=Math.max(-en+e+.2,Math.min(en-e-.2,n.z));const t=[fa,nR];for(const i of Po)t.push(i);for(const i of t){const r=n.x-i.x,s=n.z-i.z,o=Math.hypot(r,s),a=i.r+e;o<a&&o>1e-4&&(n.x=i.x+r/o*a,n.z=i.z+s/o*a)}for(const i of my){const r=Math.max(i.x0,Math.min(i.x1,n.x)),s=Math.max(i.z0,Math.min(i.z1,n.z)),o=n.x-r,a=n.z-s,l=Math.hypot(o,a);if(l<e)if(l>1e-4)n.x=r+o/l*e,n.z=s+a/l*e;else{const u=n.x-i.x0,f=i.x1-n.x,d=n.z-i.z0,h=i.z1-n.z,m=Math.min(u,f,d,h);m===u?n.x=i.x0-e:m===f?n.x=i.x1+e:m===d?n.z=i.z0-e:n.z=i.z1+e}}}const rR=[[{x:0,z:17},{x:4.5,z:30},{x:0,z:41},{x:-4.5,z:30}],[{x:6.5,z:0},{x:4.5,z:7},{x:-4.5,z:7},{x:-6.5,z:0},{x:-4.5,z:-7},{x:4.5,z:-7}],[{x:-3,z:-19},{x:-3,z:-31},{x:-18,z:-31},{x:-18,z:-44.5},{x:18,z:-44.5},{x:18,z:-31},{x:3,z:-31},{x:3,z:-19}],[{x:11,z:14},{x:24,z:14},{x:24,z:-16},{x:11,z:-16},{x:-11,z:-16},{x:-24,z:-16},{x:-24,z:14},{x:-11,z:14}]],sR=[2767450,3811914,2771514,4860458];class oR{constructor(e,t){this.guards=[],this.forward=new Me,rR.forEach((i,r)=>{const s=QC(sR[r]);e.add(s.group);const o=new ny(16760944,55,16,.52,.55,1.4);o.castShadow=t==="high"&&r<2,o.shadow.mapSize.set(512,512),e.add(o,o.target),this.guards.push({figure:s,beam:o,x:i[0].x,z:i[0].z,facing:0,look:0,state:"patrol",suspicion:0,route:i,leg:1,wait:0,target:new Me,searchFor:0,lostFor:0,fixIndex:-1,active:!0,speed:0})})}reset(e){this.guards.forEach((t,i)=>{t.x=t.route[0].x,t.z=t.route[0].z,t.leg=1,t.state="patrol",t.suspicion=0,t.wait=0,t.searchFor=0,t.lostFor=0,t.fixIndex=-1,t.facing=Math.atan2(t.route[1].x-t.x,t.route[1].z-t.z),t.look=0,t.speed=0,this.setActive(t,i<e)})}setActive(e,t){e.active=t,e.figure.group.visible=t,e.beam.visible=!0,e.beam.intensity=t?55:0}calm(){for(const e of this.guards)e.active&&(e.suspicion=0,(e.state==="chase"||e.state==="investigate")&&(e.state="return"),e.lostFor=0)}hear(e,t,i,r){let s=0;for(const o of this.guards)!o.active||o.state==="chase"||Math.hypot(o.x-e,o.z-t)>i||(s+=1,o.state!=="fix"&&(o.state="investigate",o.target.set(e,t),o.searchFor=4.5,o.wait=.6,r.suspicious(o)));return s}sendToFix(e){const t=ji[e];let i=null,r=1/0;for(const s of this.guards){if(!s.active||s.state==="chase"||s.state==="fix")continue;const o=Math.hypot(s.x-t.x,s.z-t.z);o<r&&(r=o,i=s)}return i&&(i.state="fix",i.fixIndex=e,i.target.set(t.x+(t.wallX>0?-1.2:1.2),t.z),i.wait=1.5),i}update(e,t,i,r,s){for(const o of this.guards){if(!o.active)continue;this.think(o,e,t,i,r,s),o.figure.group.position.set(o.x,0,o.z),o.figure.group.rotation.y=o.facing,o.figure.head.rotation.y=o.look,o.figure.animate(e,o.speed,0);const a=o.facing+o.look*.8;o.beam.position.set(o.x+Math.sin(o.facing)*.5,1.6,o.z+Math.cos(o.facing)*.5),o.beam.target.position.set(o.x+Math.sin(a)*9,0,o.z+Math.cos(a)*9);const l=.92+Math.sin(t*17+o.x)*.05+Math.sin(t*31)*.03;o.beam.intensity=(o.state==="chase"?80:55)*l,o.beam.color.setHex(o.state==="chase"?16751200:16760944)}}think(e,t,i,r,s,o){const a=r.x-e.x,l=r.z-e.z,u=Math.hypot(a,l),f=e.facing+e.look*.8;this.forward.set(Math.sin(f),Math.cos(f));const d=u>.001?(a*this.forward.x+l*this.forward.y)/u:1,h=s.sight*Math.min(1.25,.35+r.visibility*.75);let m=0;r.catchable&&r.visibility>.02&&(u<h&&d>Math.cos(.62)?m=(1.25-u/h)*(.4+r.visibility):u<2.2&&!(Hd(r.x,r.z)&&r.visibility<.25)&&(m=1.4)),m>0?(e.suspicion=Math.min(1.2,e.suspicion+m*s.keen*t*(e.state==="investigate"?1.4:1)),e.lostFor=0):e.suspicion=Math.max(0,e.suspicion-t*(e.state==="chase"?.12:.22)),e.state!=="chase"&&e.suspicion>=1?(e.state="chase",e.lostFor=0,o.spotted(e)):(e.state==="patrol"||e.state==="return")&&e.suspicion>.4?(e.state="investigate",e.target.set(r.x,r.z),e.searchFor=3.5,e.wait=.8,o.suspicious(e)):e.state==="investigate"&&m>0&&e.target.set(r.x,r.z);let v=e.x,S=e.z,p=0;if(e.wait>0)e.wait-=t,e.look=Math.sin(i*1.4+e.x)*.9;else if(e.state==="patrol"||e.state==="return"){const c=e.route[e.leg];v=c.x,S=c.z,p=s.walk,e.look*=1-Math.min(1,t*2),Math.hypot(c.x-e.x,c.z-e.z)<.4&&(e.state="patrol",e.leg=(e.leg+1)%e.route.length,e.wait=1.4)}else e.state==="investigate"?(v=e.target.x,S=e.target.y,p=s.walk*1.35,e.look=Math.sin(i*2.2)*.25,Math.hypot(e.target.x-e.x,e.target.y-e.z)<.9&&(p=0,e.searchFor-=t,e.look=Math.sin(i*1.8+e.z)*1.1,e.searchFor<=0&&this.backToRound(e))):e.state==="chase"?(m>0||u<4?e.target.set(r.x,r.z):e.lostFor+=t,v=e.target.x,S=e.target.y,p=s.run,e.look=0,(e.lostFor>3.5||!r.catchable)&&(e.state="investigate",e.searchFor=4,e.suspicion=.6),u<1.05&&r.catchable&&o.caught(e)):e.state==="fix"&&(v=e.target.x,S=e.target.y,p=s.walk*1.2,Math.hypot(e.target.x-e.x,e.target.y-e.z)<.5?(p=0,e.searchFor+=t,e.facing+=(Math.atan2(ji[e.fixIndex].wallX-e.x,0)-e.facing)*Math.min(1,t*4),e.searchFor>3&&(o.fixed(e.fixIndex),e.searchFor=0,this.backToRound(e))):e.searchFor=0);if(p>0){const c=v-e.x,g=S-e.z,x=Math.hypot(c,g);if(x>.05){const A=Hd(e.x,e.z)?.7:1,E=Math.min(x,p*A*t);e.x+=c/x*E,e.z+=g/x*E;let _=Math.atan2(c,g)-e.facing;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;e.facing+=_*Math.min(1,t*6)}const y={x:e.x,z:e.z};gy(y,.4),e.x=y.x,e.z=y.z}e.speed+=(p-e.speed)*Math.min(1,t*8)}backToRound(e){let t=0,i=1/0;e.route.forEach((r,s)=>{const o=Math.hypot(r.x-e.x,r.z-e.z);o<i&&(i=o,t=s)}),e.leg=t,e.state="return",e.fixIndex=-1}}function Wf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Og=null,iu=null;function aR(n){if(iu&&n===Og)return iu;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,o=Wf(n.objective,i.left,i.top),a=Wf(n.pause,s,i.top),l=Wf(n.actions,s,t-i.bottom);let u=s;for(const d of[n.pause,n.counters])d&&d.top+d.bottom<t&&d.left>o.r&&(u=Math.min(u,d.left));const f=n.shape==="upright";return Og=n,iu={shape:f?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(f?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:u-8,b:Math.max(i.top+8,r.top)},tight:!f&&n.shape==="short"&&r.bottom-r.top<150},iu}function lR(n,e){const t=e.free,i=aR(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const ru=new z,uR="700 22px system-ui, -apple-system, Segoe UI, sans-serif",zg="600 13px system-ui, -apple-system, Segoe UI, sans-serif";function cR(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function Bg(n,e,t,i,r,s){ru.set(e,t,i).project(n);const o=ru.z>1;return{sx:(ru.x*.5+.5)*r,sy:(-ru.y*.5+.5)*s,behind:o}}function fR(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.56);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,`rgba(${Math.round(60*t.exposure)}, 8, 10, ${(.45+t.exposure*.25).toFixed(3)})`),i.fillStyle=o,i.fillRect(0,0,r,s),t.caught>.01&&!t.reducedMotion&&(i.fillStyle=`rgba(200, 40, 30, ${(t.caught*.35).toFixed(3)})`,i.fillRect(0,0,r,s));const a=e.free,l=18,u=a.left+l,f=a.right-l,d=a.top+l,h=a.bottom-l;if(!(f-u<40||h-d<40)){if(i.save(),lR(i,e),i.textAlign="center",i.textBaseline="middle",t.goal){const m=Bg(t.camera,t.goal.x,t.goal.y,t.goal.z,r,s);let v=m.sx,S=m.sy;m.behind&&(v=r-v,S=h),v=Math.max(u+10,Math.min(f-10,v)),S=Math.max(d+10,Math.min(h-26,S));const p=t.reducedMotion?1:.85+Math.sin(t.time*3)*.15;i.fillStyle=`rgba(190, 140, 255, ${(.9*p).toFixed(3)})`,i.beginPath(),i.moveTo(v,S-9),i.lineTo(v+7,S),i.lineTo(v,S+9),i.lineTo(v-7,S),i.closePath(),i.fill();const c=Math.round(Math.hypot(t.goal.x-t.playerX,t.goal.z-t.playerZ));i.font=zg;const g=`${t.goal.label} ${c} m`,x=i.measureText(g).width,y=Math.max(u+x/2+4,Math.min(f-x/2-4,v));i.fillStyle="rgba(8, 10, 16, 0.6)",i.fillRect(y-x/2-6,S+13,x+12,19),i.fillStyle="#efe6ff",i.fillText(g,y,S+23)}i.font=uR;for(const m of t.guards){if(m.suspicion<.08&&!m.chasing)continue;const v=Bg(t.camera,m.x,2.6,m.z,r,s),S=!v.behind&&v.sx>u&&v.sx<f&&v.sy>d&&v.sy<h,p=m.chasing?"#ff5a4a":"#ffd166";if(S)i.lineWidth=3,i.strokeStyle="rgba(10, 10, 14, 0.55)",i.beginPath(),i.arc(v.sx,v.sy,15,0,Math.PI*2),i.stroke(),i.strokeStyle=p,i.beginPath(),i.arc(v.sx,v.sy,15,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,m.chasing?1:m.suspicion)),i.stroke(),i.fillStyle=p,i.fillText(m.chasing?"!":"?",v.sx,v.sy+1);else{const c=Math.atan2(m.x-t.playerX,m.z-t.playerZ),g=new z;t.camera.getWorldDirection(g);const x=Math.atan2(g.x,g.z);let y=c-x;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;const A=(u+f)/2,E=(d+h)/2,_=(f-u)/2-16,M=(h-d)/2-16,P=A-Math.sin(y)*_,b=E-Math.cos(y)*M;i.save(),i.translate(P,b),i.rotate(-y),i.fillStyle=p,i.globalAlpha=.4+.6*Math.min(1,m.chasing?1:m.suspicion),i.beginPath(),i.moveTo(0,-12),i.lineTo(9,6),i.lineTo(-9,6),i.closePath(),i.fill(),i.restore()}}if(t.hold){const m=(u+f)/2,v=Math.max(d+30,Math.min(h-40,s*.42));i.lineWidth=5,i.strokeStyle="rgba(10, 10, 14, 0.6)",i.beginPath(),i.arc(m,v,24,0,Math.PI*2),i.stroke(),i.strokeStyle="#c99bff",i.beginPath(),i.arc(m,v,24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.hold.progress)),i.stroke(),i.font=zg;const S=i.measureText(t.hold.label).width;i.fillStyle="rgba(8, 10, 16, 0.6)",i.fillRect(m-S/2-6,v+32,S+12,19),i.fillStyle="#f2ecff",i.fillText(t.hold.label,m,v+42)}i.restore()}}const hR=`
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
}`,dR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,lo=class lo{constructor(e){this.count=0,this.geometry=new nn,this.capacity=e,this.data=new Float32Array(e*lo.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new mi(this.positions,3).setUsage(ff)),this.geometry.setAttribute("aColor",new mi(this.colors,4).setUsage(ff)),this.geometry.setAttribute("aSize",new mi(this.sizes,1).setUsage(ff)),this.material=new $n({vertexShader:hR,fragmentShader:dR,uniforms:{uScale:{value:600}},blending:Ci,depthWrite:!1,transparent:!0}),this.points=new iw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*lo.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,l,u,f,d=0){for(let h=0;h<r;h+=1){const m=Math.random()*Math.PI*2,v=Math.random()*2-1,S=Math.sqrt(1-v*v),p=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(m)*S*p,vy:v*p*.6+s*.2,vz:Math.sin(m)*S*p,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:u,b:f,lift:d,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=lo.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const d=this.count*s;if(d!==a)for(let h=0;h<s;h+=1)r[a+h]=r[d+h];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const u=r[a+6]/r[a+7],f=Math.min(1,u*2.5)*Math.min(1,(1-u)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=f,this.sizes[o]=r[a+8]*(.6+.4*u),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};lo.STRIDE=14;let Gd=lo;function As(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Cs(n,e,t){const i=new rw(n);return e&&(i.wrapS=i.wrapT=nc),t&&(i.colorSpace=ni),i.anisotropy=4,i.needsUpdate=!0,i}function Rs(n){const e=n.getContext("2d");if(!e)throw new Error("2D canvas unavailable");return e}function pR(n){const t=n.canvas2d(512,512),i=Rs(t),r=As(11);i.fillStyle="#2b3130",i.fillRect(0,0,512,512);const s=4,o=512/s;for(let a=0;a<s;a+=1)for(let l=0;l<s;l+=1){const u=70+Math.floor(r()*30);i.fillStyle=`rgb(${u}, ${u+4}, ${u-2})`,i.fillRect(l*o+4,a*o+4,o-8,o-8);for(let f=0;f<260;f+=1){const d=Math.floor(r()*40)-20;i.fillStyle=`rgba(${u+d}, ${u+d+3}, ${u+d-4}, 0.35)`,i.fillRect(l*o+4+r()*(o-10),a*o+4+r()*(o-10),2+r()*6,2+r()*6)}if(r()<.4){i.strokeStyle="rgba(20, 24, 22, 0.6)",i.lineWidth=1.2,i.beginPath();let f=l*o+r()*o,d=a*o+6;i.moveTo(f,d);for(let h=0;h<6;h+=1)f+=(r()-.5)*24,d+=o/7,i.lineTo(f,d);i.stroke()}}for(let a=0;a<900;a+=1){const l=r()<.5,u=Math.floor(r()*s)*o,f=r()*512;i.fillStyle=`rgba(${40+r()*30}, ${80+r()*50}, ${40+r()*20}, ${.25+r()*.4})`;const d=1+r()*4;i.beginPath(),i.arc(l?u+(r()-.5)*10:f,l?f:u+(r()-.5)*10,d,0,Math.PI*2),i.fill()}return Cs(t,!0,!0)}function mR(n){const t=n.canvas2d(256,256),i=Rs(t),r=As(23);i.fillStyle="#2a1d14",i.fillRect(0,0,256,256);for(let s=0;s<3e3;s+=1){const o=Math.floor(r()*40);i.fillStyle=`rgba(${40+o}, ${28+o*.7}, ${18+o*.5}, 0.6)`,i.fillRect(r()*256,r()*256,1+r()*3,1+r()*3)}return Cs(t,!0,!0)}function gR(n){const i=n.canvas2d(256,128),r=Rs(i),s=As(5);r.fillStyle="#3a2c27",r.fillRect(0,0,256,128);const o=8,a=128/o;for(let l=0;l<o;l+=1){const u=l%2===0?0:16;for(let f=-32+u;f<256;f+=32){const d=80+s()*40;r.fillStyle=`rgb(${d+30}, ${d*.55}, ${d*.45})`,r.fillRect(f+1.5,l*a+1.5,29,a-3)}}return Cs(i,!0,!0)}function Xf(n,e,t){const r=n.canvas2d(256,256),s=Rs(r),o=As(e);s.clearRect(0,0,256,256);for(let l=0;l<26;l+=1){const u=128+(o()-.5)*30,f=256,d=-Math.PI/2+(o()-.5)*2.2,h=90+o()*140,m=14+o()*22,v=u+Math.cos(d)*h,S=f+Math.sin(d)*h,p=(u+v)/2,c=(f+S)/2,g=-Math.sin(d)*m,x=Math.cos(d)*m,y=22+o()*22;s.fillStyle=`hsl(${t+(o()-.5)*18}, ${45+o()*25}%, ${y}%)`,s.beginPath(),s.moveTo(u,f),s.quadraticCurveTo(p+g,c+x,v,S),s.quadraticCurveTo(p-g,c-x,u,f),s.fill(),s.strokeStyle=`hsla(${t}, 40%, ${y+18}%, 0.55)`,s.lineWidth=1.5,s.beginPath(),s.moveTo(u,f),s.lineTo(v,S),s.stroke()}const a=Cs(r,!1,!0);return a.premultiplyAlpha=!1,a}function vR(n){const t=n.canvas2d(256,256),i=Rs(t),r=As(77);i.fillStyle="rgb(40, 40, 40)",i.fillRect(0,0,256,256);for(let s=0;s<60;s+=1){const o=r()*256,a=i.createLinearGradient(o,0,o,256);a.addColorStop(0,"rgba(120, 120, 120, 0)"),a.addColorStop(1,`rgba(150, 150, 150, ${.2+r()*.3})`),i.fillStyle=a,i.fillRect(o,r()*256*.5,1+r()*4,256)}return i.strokeStyle="rgba(170, 170, 170, 0.6)",i.lineWidth=6,i.strokeRect(0,0,256,256),Cs(t,!0,!1)}function _R(n){const i=n.canvas2d(1024,512),r=Rs(i),s=As(3),o=r.createLinearGradient(0,0,0,512);o.addColorStop(0,"#02040b"),o.addColorStop(.45,"#0a1426"),o.addColorStop(.62,"#1a2a3a"),o.addColorStop(1,"#05070a"),r.fillStyle=o,r.fillRect(0,0,1024,512);for(let l=0;l<900;l+=1){const u=s()*512*.6,f=.25+s()*.75;r.fillStyle=`rgba(220, 230, 255, ${f*(1-u/(512*.6))})`;const d=s()<.05?2:1;r.fillRect(s()*1024,u,d,d)}const a=Cs(i,!1,!0);return a.mapping=wu,a}function vy(n){const t=n.canvas2d(128,128),i=Rs(t),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.45)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Cs(t,!1,!1)}const Yf=new Qe(16761978),kg=70,xR=40;function qf(n,e){const t=new Je({map:n,alphaTest:.45,side:zn,roughness:.85,metalness:0});return t.onBeforeCompile=i=>{i.uniforms.uTime=e,i.vertexShader=`uniform float uTime;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float seed = instanceMatrix[3][0] * 0.37 + instanceMatrix[3][2] * 0.61;
      #else
        float seed = 0.0;
      #endif
      float bend = max(0.0, position.y);
      transformed.x += sin(uTime * 1.3 + seed) * 0.06 * bend;
      transformed.z += cos(uTime * 1.1 + seed * 1.7) * 0.05 * bend;`)},t}function yR(n,e){const t=As(42),i=n.quality==="high",r=n.quality==="low",s={value:0};e.background=_R(n),e.fog=new Lc(726048,.018);const o=new ey(5929128,1053711,.55);e.add(o);const a=new zd(10336511,1.15);a.position.set(-30,60,25),a.target.position.set(0,0,0),a.castShadow=!r;const l=i?2048:1024;a.shadow.mapSize.set(l,l),a.shadow.camera.left=-52,a.shadow.camera.right=52,a.shadow.camera.top=52,a.shadow.camera.bottom=-52,a.shadow.camera.near=10,a.shadow.camera.far=140,a.shadow.bias=-6e-4,a.shadow.normalBias=.04,e.add(a,a.target);const u=vy(n),f=new la(new ao({map:u,color:14477055,depthWrite:!1,fog:!1}));f.position.set(-140,120,90),f.scale.setScalar(40),e.add(f);const d=new we(new er(4.2,32),new Oi({color:15922431,fog:!1}));d.position.copy(f.position),d.lookAt(0,0,0),e.add(d);const h=pR(n);h.repeat.set(dt/3,en/3);const m=new we(new Lr(dt*2,en*2),new Je({map:h,roughness:.8,metalness:.05,color:12174267}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,e.add(m);const v=new we(new er(7,48),new Je({color:857112,roughness:.08,metalness:.4,transparent:!0,opacity:.55,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.y=.01,e.add(v);const S=new we(new Lr(400,400),new Je({color:726029,roughness:1}));S.rotation.x=-Math.PI/2,S.position.y=-.02,S.receiveShadow=!0,e.add(S);const p=new Je({color:1910306,roughness:.55,metalness:.75}),c=vR(n),g=new Je({color:10471616,roughness:.06,metalness:.2,transparent:!0,opacity:.16,alphaMap:c,side:zn,depthWrite:!1}),x=gR(n);x.repeat.set(en/2,1);const y=new Je({map:x,roughness:.9}),A=new Ot;for(const D of[-1,1]){const U=new we(new kt(.6,.9,en*2),y);U.position.set(D*(dt+.1),.45,0),U.castShadow=U.receiveShadow=!0,e.add(U);const ee=new we(new Lr(en*2,rn-.9),g);ee.rotation.y=Math.PI/2,ee.position.set(D*(dt+.1),.9+(rn-.9)/2,0),e.add(ee)}for(const D of[-1,1]){const U=new we(new kt(dt*2,.9,.6),y);U.position.set(0,.45,D*(en+.1)),U.castShadow=U.receiveShadow=!0,e.add(U);const ee=new qx;ee.moveTo(-dt,.9),ee.lineTo(-dt,rn),ee.absellipse(0,rn,dt,ns,Math.PI,0,!0,0),ee.lineTo(dt,.9),ee.lineTo(-dt,.9);const pe=new we(new im(ee,24),g);pe.position.z=D*(en+.1),e.add(pe)}const E=new we(new Zt(dt,dt,en*2,40,1,!0,-Math.PI/2,Math.PI),g);E.rotation.x=Math.PI/2,E.scale.set(1,1,ns/dt),E.position.y=rn,e.add(E);const _=D=>{const U=[];U.push(new z(-dt,.9,D));for(let ee=0;ee<=24;ee+=1){const pe=Math.PI-ee/24*Math.PI;U.push(new z(Math.cos(pe)*dt,rn+Math.sin(pe)*ns,D))}return U.push(new z(dt,.9,D)),new Hx(U,!1,"catmullrom",.05)};for(let D=-en;D<=en+.01;D+=4){const U=Math.abs(D)%8<.01,ee=new we(new rm(_(D),80,U?.12:.06,5,!1),p);ee.castShadow=!0,A.add(ee)}for(let D=1;D<12;D+=1){const U=D/12*Math.PI,ee=new we(new kt(.07,.07,en*2),p);ee.position.set(Math.cos(U)*dt,rn+Math.sin(U)*ns,0),ee.castShadow=!0,A.add(ee)}for(const D of[-1,1])for(const U of[.95,3,rn]){const ee=new we(new kt(.08,.08,en*2),p);ee.position.set(D*dt,U,0),A.add(ee)}e.add(A);const M=new Zt(.22,.3,1,10),P=new Uf(M,p,Po.length),b=new _t,O=new Es,V=new z,q=new z;Po.forEach((D,U)=>{const pe=Math.abs(D.x)<20?11.6:rn;b.compose(q.set(D.x,pe/2,D.z),O.identity(),V.set(1,pe,1)),P.setMatrixAt(U,b)}),P.castShadow=!0,e.add(P);const F=rn+ns-1.2,K=new we(new hs(10.5,.16,8,64),p);K.rotation.x=Math.PI/2,K.position.y=11.6,e.add(K);const te=new we(new Zt(7,7,3,32,1,!0),g);te.position.y=F+1.5,e.add(te);const B=new we(new hn(7,32,12,0,Math.PI*2,0,Math.PI/2),g);B.position.y=F+3,e.add(B);for(let D=0;D<12;D+=1){const U=D/12*Math.PI*2,ee=new we(new hs(7,.07,5,24,Math.PI/2),p);ee.position.y=F+3,ee.rotation.y=U,e.add(ee)}const L=new Je({color:8226176,roughness:.7,map:h}),N=new we(new Zt(fa.r,fa.r+.2,.7,40,1,!0),L);N.position.y=.35,N.castShadow=N.receiveShadow=!0,e.add(N);const X=new we(new hs(fa.r,.15,8,48),L);X.rotation.x=Math.PI/2,X.position.y=.7,e.add(X);const j=new we(new er(fa.r-.05,40),new Je({color:1454136,roughness:.05,metalness:.6,transparent:!0,opacity:.85}));j.rotation.x=-Math.PI/2,j.position.y=.55,e.add(j);const ce=new we(new Zt(.25,.5,2.2,12),L);ce.position.y=1.1,ce.castShadow=!0,e.add(ce);const Ce=new we(new hn(1.1,20,8,0,Math.PI*2,Math.PI/2,Math.PI/2),L);Ce.position.y=2.4,Ce.castShadow=!0,e.add(Ce);const ne=mR(n),fe=new Je({map:ne,roughness:1}),xe=new Je({color:6051920,roughness:.85,map:h}),he=[qf(Xf(n,1,110),s),qf(Xf(n,2,140),s),qf(Xf(n,3,90),s)],me=new Lr(1,1);me.translate(0,.5,0);const Oe=r?.55:i?1.2:.85,it=[[],[],[]],Ne=new fr,tt=(D,U,ee,pe,ae)=>{const ye=t()*Math.PI;for(let ze=0;ze<2;ze+=1)Ne.set((t()-.5)*.25,ye+ze*(Math.PI/2),(t()-.5)*.25),O.setFromEuler(Ne),it[ae].push(new _t().compose(new z(D,.2,U),O.clone(),new z(pe,ee,pe)))};for(const D of py){const U=D.x1-D.x0,ee=D.z1-D.z0,pe=(D.x0+D.x1)/2,ae=(D.z0+D.z1)/2,ye=new we(new kt(U,.3,ee),fe);ye.position.set(pe,.15,ae),ye.receiveShadow=!0,e.add(ye);for(const[Ge,St,Fe,ht]of[[pe,D.z0,U+.3,.3],[pe,D.z1,U+.3,.3],[D.x0,ae,.3,ee],[D.x1,ae,.3,ee]]){const pt=new we(new kt(Fe,.4,ht),xe);pt.position.set(Ge,.2,St),pt.castShadow=pt.receiveShadow=!0,e.add(pt)}const ze=Math.floor(U*ee*.32*Oe);for(let Ge=0;Ge<ze;Ge+=1){const St=D.x0+.5+t()*(U-1),Fe=D.z0+.5+t()*(ee-1);tt(St,Fe,1.1+t()*1.6,1.2+t()*1.4,Math.floor(t()*3))}const Ke=Math.max(1,Math.floor(U*ee/45));for(let Ge=0;Ge<Ke;Ge+=1){const St=D.x0+1.5+t()*(U-3),Fe=D.z0+1.5+t()*(ee-3),ht=3.5+t()*3,pt=new we(new Zt(.12,.22,ht,7),new Je({color:4864554,roughness:.95}));pt.position.set(St,ht/2,Fe),pt.rotation.z=(t()-.5)*.15,pt.castShadow=!0,e.add(pt);for(let At=0;At<6;At+=1)Ne.set(-.9-t()*.5,At/6*Math.PI*2,0,"YXZ"),O.setFromEuler(Ne),it[1].push(new _t().compose(new z(St,ht-.2,Fe),O.clone(),new z(1.4,2.6,1.4)))}}it.forEach((D,U)=>{const ee=new Uf(me,he[U],D.length);D.forEach((pe,ae)=>ee.setMatrixAt(ae,pe)),ee.castShadow=!r,ee.receiveShadow=!0,e.add(ee)});const $e=new Je({color:5915440,roughness:.9}),Ve=new Je({color:10114358,roughness:.8});for(const D of my){const U=new we(new kt(D.x1-D.x0,.1,D.z1-D.z0),$e);U.position.set((D.x0+D.x1)/2,.9,(D.z0+D.z1)/2),U.castShadow=U.receiveShadow=!0,e.add(U);for(const[pe,ae]of[[D.x0+.1,D.z0+.1],[D.x1-.1,D.z0+.1],[D.x0+.1,D.z1-.1],[D.x1-.1,D.z1-.1]]){const ye=new we(new kt(.1,.9,.1),$e);ye.position.set(pe,.45,ae),e.add(ye)}const ee=Math.floor((D.z1-D.z0+D.x1-D.x0)*.8);for(let pe=0;pe<ee;pe+=1){const ae=new we(new Zt(.18,.12,.3,10),Ve);ae.position.set(D.x0+.2+t()*(D.x1-D.x0-.4),1.1,D.z0+.2+t()*(D.z1-D.z0-.4)),ae.castShadow=!0,e.add(ae)}}const Tt=new nn;Tt.setAttribute("position",new ft([0,0,0,.18,0,.05,.05,0,.22],3)),Tt.computeVertexNormals();const xt=new Je({color:13625855,roughness:.02,metalness:.9,emissive:1715256,side:zn}),We=26,rt=new Uf(Tt,xt,Lu.length*We);Lu.forEach((D,U)=>{for(let ee=0;ee<We;ee+=1){const pe=t()*Math.PI*2,ae=Math.sqrt(t())*D.r;Ne.set((t()-.5)*.3,t()*Math.PI*2,(t()-.5)*.3),O.setFromEuler(Ne);const ye=.6+t()*1.6;b.compose(q.set(D.x+Math.cos(pe)*ae,.02,D.z+Math.sin(pe)*ae),O,V.set(ye,ye,ye)),rt.setMatrixAt(U*We+ee,b)}}),e.add(rt);for(const D of Lu){const U=new we(new kt(.9,.04,.6),p);U.position.set(D.x+D.r*.6,.03,D.z-D.r*.4),U.rotation.y=t()*Math.PI,e.add(U)}const bt=jC.map(D=>{const U=new Ot;U.position.set(D.x,6.2,D.z);const ee=new we(new Zt(.02,.02,rn+ns-6.2-Math.abs(D.x)/dt*3,4),p);ee.position.y=(rn+ns-6.2)/2,U.add(ee);const pe=new we(new Ea(.55,.45,16,1,!0),new Je({color:2898483,metalness:.7,roughness:.4,side:zn}));pe.position.y=.15,U.add(pe);const ae=new Je({color:3351057,emissive:Yf,emissiveIntensity:3}),ye=new we(new hn(.16,12,8),ae);ye.position.y=-.02,U.add(ye);const ze=new la(new ao({map:u,color:Yf,transparent:!0,opacity:.55,depthWrite:!1,blending:Ci}));ze.scale.setScalar(2.4),U.add(ze);const Ke=new Od(Yf,kg,17,1.6);return Ke.position.y=-.3,U.add(Ke),e.add(U),{x:D.x,z:D.z,zone:D.zone,light:Ke,bulb:ae,halo:ze,level:1}}),nt=ji.map(D=>{const U=new Ot,ee=Math.sign(D.wallX);U.position.set(D.wallX-ee*.45,1.5,D.z),U.rotation.y=ee>0?-Math.PI/2:Math.PI/2;const pe=new we(new kt(.8,1,.3),new Je({color:4872764,roughness:.5,metalness:.6}));pe.castShadow=!0,U.add(pe);const ae=new Ot,ye=new we(new kt(.08,.45,.08),new Je({color:11549216,roughness:.5}));ye.position.y=.2,ae.add(ye),ae.position.set(.2,0,.18),U.add(ae);const ze=new Oi({color:6750088}),Ke=new we(new hn(.05,8,6),ze);Ke.position.set(-.22,.32,.16),U.add(Ke);const Ge=new we(new Zt(.04,.04,rn-2),p);return Ge.position.y=(rn-2)/2+.5,U.add(Ge),e.add(U),{x:D.x,z:D.z,zone:D.zone,off:0,lever:ae,led:ze}}),Yt=new Oi({map:u,color:10470616,transparent:!0,opacity:0,depthWrite:!1,blending:Ci}),yt=tR.map(D=>{const U=new Ot,ee=new we(new Zt(.04,.04,.5,6),p);ee.position.y=.25,U.add(ee);const pe=new we(new Zt(.09,.06,.1,8),new Je({color:10127962,metalness:.9,roughness:.3}));pe.position.y=.52,U.add(pe),U.position.set(D.x,0,D.z),e.add(U);const ae=new we(new er(D.r,32),Yt.clone());return ae.rotation.x=-Math.PI/2,ae.position.set(D.x,.04,D.z),e.add(ae),{x:D.x,z:D.z,r:D.r,phase:D.phase,on:!1,head:U,mist:ae}}),Pt=new Je({color:8018464,emissive:13142554,emissiveIntensity:.9,roughness:.5}),G=new Je({color:4020778,roughness:.8}),qt=eR.map(D=>{const U=new Ot;U.position.set(D.x,0,D.z);const ee=[];for(let ae=0;ae<3;ae+=1){const ye=ae/3*Math.PI*2,ze=new we(new Zt(.03,.05,1.3,5),G);ze.position.set(Math.cos(ye)*.2,.6,Math.sin(ye)*.2),ze.rotation.set(Math.sin(ye)*.3,0,-Math.cos(ye)*.3),U.add(ze);const Ke=new we(new hn(.16,10,8),Pt);Ke.scale.set(1,1.4,1),Ke.position.set(Math.cos(ye)*.42,1.25,Math.sin(ye)*.42),U.add(Ke),ee.push(Ke)}const pe=new we(new Ea(.6,.6,7),G);return pe.position.y=.3,U.add(pe),e.add(U),{x:D.x,z:D.z,pods:3,regrow:0,pods3d:ee}}),je=new we(new Zt(.8,1,1.1,24),new Je({color:14209732,roughness:.35,metalness:.1}));je.position.set(Ft.x,.55,Ft.z),je.castShadow=je.receiveShadow=!0,e.add(je);const Xe=new Ot,Se=new Je({color:15251711,emissive:11550975,emissiveIntensity:1.4,roughness:.4,side:zn}),wt=new Je({color:16773824,emissive:16760896,emissiveIntensity:1.2,roughness:.4}),Pe=new Je({color:3828282,roughness:.6}),He=new we(new Zt(.22,.16,.3,14),new Je({color:15130838,roughness:.3}));He.position.y=.15,Xe.add(He);const R=new we(new Zt(.015,.02,.7,5),Pe);R.position.y=.6,Xe.add(R);for(const D of[-1,1]){const U=new we(new hn(.2,10,6),Pe);U.scale.set(1,.15,.45),U.position.set(D*.16,.34,0),U.rotation.z=D*.3,Xe.add(U)}for(let D=0;D<5;D+=1){const U=D/5*Math.PI*2,ee=new we(new hn(.11,10,6),Se);ee.scale.set(1,.25,.55),ee.position.set(Math.cos(U)*.11,.98+Math.sin(U)*.11,.02),ee.rotation.z=U,ee.rotation.x=Math.PI/2,Xe.add(ee)}const w=new we(new hn(.06,10,8),wt);w.position.set(0,.95,.06),Xe.add(w);const $=new Od(12611839,6,6,2);$.position.y=1,Xe.add($);const ue=new la(new ao({map:u,color:12611839,transparent:!0,opacity:.7,depthWrite:!1,blending:Ci}));ue.position.y=.98,ue.scale.setScalar(1.3),Xe.add(ue),Xe.position.set(Ft.x,1.1,Ft.z),e.add(Xe);const oe=new we(new hn(.6,24,12,0,Math.PI*2,0,Math.PI/2),new Je({color:13625599,transparent:!0,opacity:.2,roughness:.02,metalness:.3,depthWrite:!1}));oe.scale.set(1,2.1,1),oe.position.set(Ft.x,1.1,Ft.z),e.add(oe);const de=new Ot;for(const D of[-.3,.3]){const U=new we(new kt(.06,rn+1.2,.06),p);U.position.set(0,(rn+1.2)/2,D),de.add(U)}for(let D=.35;D<rn+1;D+=.4){const U=new we(new kt(.05,.05,.6),p);U.position.set(0,D,0),de.add(U)}de.position.set(dt-.5,0,Fn.z),e.add(de);const ve=new we(new kt(1.6,.12,1.4),new Je({color:3029552,metalness:.7,roughness:.4,emissive:993816}));ve.position.set(dt-1.4,rn+1.35,Fn.z),ve.rotation.z=.25,e.add(ve);const re=new la(new ao({map:u,color:10477744,transparent:!0,opacity:.35,depthWrite:!1,blending:Ci}));re.position.set(dt-1.4,rn+1.2,Fn.z),re.scale.setScalar(2.2),e.add(re);const se=new Ot;se.position.set(0,F+.6,0);const ge=new we(new Zt(.35,.45,.8,16),new Je({color:3818560,metalness:.8,roughness:.3}));ge.rotation.x=Math.PI/2,se.add(ge);const C=new we(new er(.33,20),new Oi({color:15398143}));C.position.z=.41,se.add(C),e.add(se);const W=new ny(14675711,900,40,.13,.4,1.6);W.position.copy(se.position),e.add(W,W.target);const Y=new Ea(1,1,24,1,!0);Y.translate(0,-.5,0),Y.rotateX(-Math.PI/2);const I=new we(Y,new Oi({color:12572927,transparent:!0,opacity:.07,depthWrite:!1,blending:Ci,side:zn}));I.position.copy(se.position),e.add(I);const k={light:W,beam:I,head:se,spot:new z(0,0,14),angle:0,off:0},Z=D=>{for(const U of nt)if(U.zone===D)return U.off>0;return!1};return{lamps:bt,fuses:nt,sprinklers:yt,plants:qt,orchid:Xe,bellJar:oe,searchlight:k,lightAt(D,U){let ee=0;for(const pe of bt){if(pe.level<.05)continue;const ae=Math.hypot(pe.x-D,pe.z-U);ae<12&&(ee+=pe.level*Math.pow(1-ae/12,1.3))}if(k.off<=0){const pe=Math.hypot(k.spot.x-D,k.spot.z-U);pe<3.4&&(ee+=1.6*(1-pe/3.4)+.6)}return ee},zoneDark:Z,cutFuse(D,U){const ee=nt[D];ee.off=U,ee.zone==="dome"&&(k.off=U)},resetFuse(D){const U=nt[D];U.off=0,U.zone==="dome"&&(k.off=0)},reset(){for(const D of nt)D.off=0;k.off=0;for(const D of qt)D.pods=3,D.regrow=0;Xe.position.set(Ft.x,1.1,Ft.z),Xe.rotation.set(0,0,0),Xe.scale.setScalar(1),e.add(Xe),oe.position.set(Ft.x,1.1,Ft.z),oe.rotation.set(0,0,0)},update(D,U,ee,pe,ae){s.value=U;for(const Fe of nt)Fe.off>0&&(Fe.off=Math.max(0,Fe.off-D)),Fe.lever.rotation.z+=((Fe.off>0?-2.2:0)-Fe.lever.rotation.z)*Math.min(1,D*12),Fe.led.color.setHex(Fe.off>0?Math.floor(U*4)%2===0?16729122:3346696:6750088);k.off>0&&(k.off=Math.max(0,k.off-D));for(const Fe of bt){const ht=Z(Fe.zone)?0:1,pt=Fe.level;Fe.level+=(ht-Fe.level)*Math.min(1,D*(ht>Fe.level?2.5:8));const At=ht>0&&pt<.9?Math.sin(U*70)>0?1:.3:1,Ut=Fe.level*At*(.97+Math.sin(U*9+Fe.x)*.03);Fe.light.intensity=kg*Ut,Fe.bulb.emissiveIntensity=.05+3*Ut,Fe.halo.material.opacity=.55*Ut}const ye=k,ze=ye.off<=0;ye.angle+=D*(.32+ee*.22);const Ke=13+Math.sin(U*.23)*9;ye.spot.set(Math.cos(ye.angle)*Ke,0,Math.sin(ye.angle)*Ke*1.4),ye.light.target.position.copy(ye.spot),ye.light.intensity=ze?900:0,ye.head.lookAt(ye.spot),ye.beam.visible=ze;const Ge=ye.head.position.distanceTo(ye.spot);ye.beam.lookAt(ye.spot),ye.beam.scale.set(Ge*Math.tan(.13)*1.15,Ge*Math.tan(.13)*1.15,Ge);const St=22-ee*8;for(const Fe of yt){const ht=(U+Fe.phase*2)%St;Fe.on=ht<6+ee*2;const pt=Fe.mist.material;if(pt instanceof Oi&&(pt.opacity+=((Fe.on?.22:0)-pt.opacity)*Math.min(1,D*4)),Fe.head.rotation.y+=D*(Fe.on?9:0),Fe.on&&ae.position.distanceTo(Fe.head.position)<45){const At=r?3:7;for(let Ut=0;Ut<At;Ut+=1){const mn=Fe.head.rotation.y+Ut/At*Math.PI*2+Math.random()*.4,Sn=Fe.r*(.9+Math.random()*.5);pe.emit({x:Fe.x,y:.6,z:Fe.z,vx:Math.cos(mn)*Sn,vy:2.6+Math.random(),vz:Math.sin(mn)*Sn,life:.9,size:.07,r:.45,g:.6,b:.75,lift:-6,drag:.4})}}}for(const Fe of qt)Fe.pods<3&&(Fe.regrow+=D,Fe.regrow>18&&(Fe.regrow=0,Fe.pods+=1)),Fe.pods3d.forEach((ht,pt)=>{ht.visible=pt<Fe.pods,ht.position.y=1.25+Math.sin(U*1.6+pt*2+Fe.x)*.04});re.material.opacity=.25+Math.sin(U*2)*.1,ue.material.opacity=.55+Math.sin(U*2.5)*.15,Math.random()<D*20&&pe.emit({x:(Math.random()-.5)*.4,y:2.7,z:(Math.random()-.5)*.4,vx:(Math.random()-.5)*2.2,vy:1.2,vz:(Math.random()-.5)*2.2,life:.9,size:.05,r:.35,g:.5,b:.6,lift:-7})}}}const SR=.35,Hg=3.6,Gg=1.8,Vg=6.2,$f=14,su=3,yr=3,MR=1.2,wR=2,ER=1.4,TR={x:-14.5,z:-24.5};function Wg(n){const e=Math.max(0,Math.ceil(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function AR(n){const e=new Nx,t=new Xn(58,16/9,.1,600);n.renderer.toneMappingExposure=1.1;const i=yR(n,e),r=new Gd(n.quality==="low"?900:2200);e.add(r.points);const s=new oR(e,n.quality),o=ZC(n),a=JC();a.group.traverse(C=>{C.castShadow=!0}),e.add(a.group);const l=vy(n),u=new Oi({color:16761690,transparent:!0,opacity:.6,depthWrite:!1,blending:Ci}),f=new we(new nm(.42,.55,32).rotateX(-Math.PI/2),u);f.position.y=.05,e.add(f);const d=new Je({color:8018464,emissive:16752672,emissiveIntensity:1.6}),h=new hn(.12,10,8),m=[];for(let C=0;C<4;C+=1){const W=new we(h,d);W.visible=!1,e.add(W),m.push({mesh:W,vx:0,vy:0,vz:0,live:!1})}const v=[];for(let C=0;C<4;C+=1){const W=new la(new ao({map:l,color:16756800,transparent:!0,opacity:0,depthWrite:!1,blending:Ci}));W.scale.setScalar(1.6),W.visible=!1,e.add(W),v.push({sprite:W,life:0})}const S=new Od(8036607,4,5,2);e.add(S);const p=new z(wi.x,0,wi.z),c=new z,g=new z(wi.x,1.4,wi.z),x=new Me,y=new z;let A=Math.PI,E=0,_=.32,M=0,P="steal",b=!1,O={walk:1.7,run:4.4,sight:13,keen:1.15},V=480,q=0,F=0,K=0,te=0,B=0,L=0,N=0,X=0,j=0,ce=2,Ce=1,ne=!1,fe=0,xe=0,he=0,me="",Oe=-1,it="",Ne=0,tt=0,$e=0,Ve=0,Tt=0,xt=0,We=0,rt=0,bt=0,nt=!1,Yt=!1,yt=wi;const Pt=[],G=C=>C.device==="touch"?"Hold Use":C.device==="gamepad"?"Hold X":"Hold E",qt=()=>{p.set(yt.x,0,yt.z),c.set(0,0,0),A=yt===wi?Math.PI:Math.PI/2,E=yt===wi?0:-Math.PI/2,fe=3,xt=0,he=0},je=(C,W,Y)=>{nt=!0,P="done";const I=[{label:"Time inside",value:Wg(q)},{label:"Times caught",value:`${B} of ${yr}`},{label:"Times spotted",value:String(L)},{label:"Lights cut",value:String(N)},{label:"Guards decoyed",value:String(j)}],k=b?"bestFullWatch":"best";n.store.set(k,Math.max(Math.floor(K),Number(n.store.get(k))||0)),o.play(C?"win":"lose"),n.end({won:C,title:W,reason:Y,results:I})},Xe={spotted(C){L+=1,o.play("spotted"),n.hud.say(fe>0?"He is after you.":"Spotted! Run, break his line of sight, or hide.",3),s.hear(C.x,C.z,16,Xe)},suspicious(){o.play("huh")},caught(){if(!(fe>0||nt||P==="climbing")){if(B+=1,xe=1,n.reducedMotion||(M=.4),o.play("caught"),r.burst(p.x,1.2,p.z,30,4,.8,.25,1.6,.5,.3),B>=yr){je(!1,"Caught red-handed",P==="steal"?"The night watch caught you a third time, before you ever reached the orchid.":"The night watch caught you a third time, orchid and all, short of the roof hatch.");return}s.calm(),qt(),n.hud.say(`Caught! You twisted free and fled back to ${yt===wi?"the south door":"the ferns in the orchid house"}. ${yr-B} more and it is over.`,5)}},fixed(C){i.fuses[C].off>0&&(i.resetFuse(C),o.play("lightsOn"),n.hud.say(`The lights in the ${Vf[i.fuses[C].zone].toLowerCase()} are back on.`,3))}},Se=(C,W,Y)=>s.hear(C,W,Y,Xe),wt=()=>{const C=m.find(k=>!k.live);if(!C)return;a.throwPose(),a.hand.getWorldPosition(y);const W=-Math.sin(E),Y=-Math.cos(E),I=15-_*8;C.vx=W*I,C.vz=Y*I,C.vy=5,C.mesh.position.set(p.x+W*.4,1.6,p.z+Y*.4),C.mesh.visible=!0,C.live=!0,ce-=1,X+=1,o.play("throw")},Pe=C=>{const W=15-_*8,Y=(5+Math.sqrt(25+2*$f*1.6))/$f;C.set(p.x-Math.sin(E)*W*Y,.05,p.z-Math.cos(E)*W*Y),C.x=Math.max(-dt+.5,Math.min(dt-.5,C.x)),C.z=Math.max(-en+.5,Math.min(en-.5,C.z))},He=C=>{for(const W of m){if(!W.live)continue;W.vy-=$f*C;const Y=W.mesh.position;if(Y.x+=W.vx*C,Y.y+=W.vy*C,Y.z+=W.vz*C,Math.abs(Y.x)>dt-.4&&(Y.x=Math.sign(Y.x)*(dt-.4),W.vx*=-.3),Math.abs(Y.z)>en-.4&&(Y.z=Math.sign(Y.z)*(en-.4),W.vz*=-.3),Y.y<=.1){W.live=!1,W.mesh.visible=!1,o.play("pop"),r.burst(Y.x,.3,Y.z,40,3.5,.9,.22,2.2,1.3,.3,.6);const I=v.find(Z=>Z.life<=0);if(I&&(I.life=6,I.sprite.position.set(Y.x,.4,Y.z),I.sprite.visible=!0),nt)continue;const k=Se(Y.x,Y.z,15);k>0&&(j+=k,K+=k*40,n.hud.say(k>1?`${k} watchmen go to see what that was.`:"A watchman goes to see what that was.",2.5))}}for(const W of v)W.life<=0||(W.life-=C,W.sprite.material.opacity=Math.min(1,W.life/2)*(.7+Math.sin(F*8)*.2),W.life<=0&&(W.sprite.visible=!1))},R=(C,W,Y=0)=>{const I=new z(p.x,1.4+Y,p.z);W?g.copy(I):g.lerp(I,1-Math.exp(-C*10));const k=6.4,Z=Math.cos(_)*k;t.position.set(g.x+Math.sin(E)*Z,g.y+Math.sin(_)*k,g.z+Math.cos(E)*Z),t.position.x=Math.max(-dt+.6,Math.min(dt-.6,t.position.x)),t.position.z=Math.max(-en+.6,Math.min(en-.6,t.position.z)),t.position.y=Math.max(.6,t.position.y),M>.001&&(t.position.x+=(Math.random()-.5)*M,t.position.y+=(Math.random()-.5)*M,M*=Math.max(0,1-C*6)),t.lookAt(g.x,g.y+.5,g.z)},w=()=>s.guards.filter(C=>C.active).map(C=>({x:C.x,z:C.z,suspicion:C.suspicion,chasing:C.state==="chase"})),$=()=>Math.min(1,(P==="steal"?0:.5)+q/V*.5),ue=(C,W,Y)=>{if(F+=C,a.group.position.set(p.x,p.y,p.z),a.group.rotation.y=A,a.animate(C,W,Y),a.group.visible=!(fe>0&&!nt&&!n.reducedMotion&&Math.floor(F*12)%2===0),S.position.set(p.x,p.y+2.2,p.z),i.update(C,F,$(),r,t),He(C),n.renderer.getDrawingBufferSize(x),r.update(C,x.y,t.fov),Math.random()<C*8){const Z=Math.random()*Math.PI*2,le=2+Math.random()*10;r.emit({x:p.x+Math.cos(Z)*le,y:.4+Math.random()*3,z:p.z+Math.sin(Z)*le,vx:.15,vy:.05,vz:.1,life:4,size:.06,r:.35,g:.42,b:.35})}const I=Math.max(0,Math.min(1,(q/V-.55)/.45)),k=e.fog;k instanceof Lc&&k.color.setRGB(.043+I*.12,.078+I*.08,.125+I*.06)};let oe=null;const de=new Me;let ve="";const re=C=>{if(n.quality==="low"){C.render(e,t);return}if(C.getDrawingBufferSize(de),!oe){const Y=new Hn(de.x,de.y,{type:kn,samples:n.quality==="high"?4:0});oe=new XC(C,Y),oe.addPass(new YC(e,t)),oe.addPass(new bo(new Me(de.x/2,de.y/2),.55,.6,.92)),oe.addPass(new $C)}const W=`${de.x}x${de.y}`;W!==ve&&(ve=W,oe.setSize(de.x,de.y)),oe.render()},se=new z,ge={scene:e,camera:t,render:re,start(C){b=C.difficulty==="watch",O=b?{walk:2,run:4.9,sight:15,keen:1.6}:{walk:1.7,run:4.4,sight:13,keen:1.15},V=b?390:480,P="steal",yt=wi,q=0,K=0,te=0,B=0,L=0,N=0,X=0,j=0,ce=2,Ce=1,ne=!1,xe=0,he=0,me="",Oe=-1,it="",Ne=0,xt=0,We=0,bt=0,rt=0,nt=!1,Yt=!0,Pt.length=0,i.reset(),s.reset(b?4:3),r.clear();for(const Y of m)Y.live=!1,Y.mesh.visible=!1;for(const Y of v)Y.life=0,Y.sprite.visible=!1;qt(),fe=0,R(0,!0);const W=Number(n.store.get(b?"bestFullWatch":"best"))||0;n.hud.say(`A watchman is coming down the south hall. Get into the foliage.${W>0?` Best haul: ${W}.`:""}`,6)},update(C,W){q+=C,fe=Math.max(0,fe-C),xe=Math.max(0,xe-C*1.5),E-=W.look.x,_=Math.max(.05,Math.min(1.2,_-W.look.y));const Y=W.held("secondary"),I=W.held("dash")&&!Y,k=Hd(p.x,p.z);let Z=-Math.sin(E)*W.move.y+Math.cos(E)*W.move.x,le=-Math.cos(E)*W.move.y-Math.sin(E)*W.move.x;const D=Math.min(1,Math.hypot(Z,le)),U=I&&!ne&&D>.3;U?(Ce=Math.max(0,Ce-C*.22),Ce<=0&&(ne=!0)):(Ce=Math.min(1,Ce+C*.14),Ce>.35&&(ne=!1));let ee=U?Vg:Y?Gg:Hg;k&&(ee*=.72),P==="climbing"&&(Z=0,le=0),me!==""&&W.held("use")&&(Z*=.2,le*=.2);const pe=Math.min(1,C*11);c.x+=(Z*ee-c.x)*pe,c.z+=(le*ee-c.z)*pe,P!=="climbing"&&(p.x+=c.x*C,p.z+=c.z*C,gy(p,SR));const ae=Math.hypot(c.x,c.z);if(ae>.3){let ke=Math.atan2(c.x,c.z)-A;for(;ke>Math.PI;)ke-=Math.PI*2;for(;ke<-Math.PI;)ke+=Math.PI*2;A+=ke*Math.min(1,C*12)}if(tt-=C*ae,ae>.5&&tt<=0&&(tt=.75,k||o.play("step"),U?Se(p.x,p.z,8.5):!Y&&ae>2.5&&Se(p.x,p.z,2.6)),$e-=C,ae>.6&&$e<=0){for(const ke of Lu)if(Math.hypot(ke.x-p.x,ke.z-p.z)<ke.r){$e=Y?.9:.45,o.play("crunch"),Se(p.x,p.z,Y?7:U?18:13),r.burst(p.x,.1,p.z,8,1.5,.3,.06,1.4,1.6,1.9);break}}let ye=!1,ze=0;for(const ke of i.sprinklers){const st=Math.hypot(ke.x-p.x,ke.z-p.z);ke.on&&(ze=Math.max(ze,1-Math.min(1,st/14))),ke.on&&st<ke.r&&(ye=!0)}Ve-=C,ye&&ae>.6&&Ve<=0&&(Ve=.5,o.play("splash"),Se(p.x,p.z,Y?4:8),r.burst(p.x,.1,p.z,10,2,.4,.08,.5,.7,.9)),Tt-=C,k&&ae>.8&&Tt<=0&&(Tt=.5,o.play("rustle"),U&&Se(p.x,p.z,6));let Ke=.24+i.lightAt(p.x,p.z);P!=="steal"&&(Ke+=.15),Y&&(Ke*=.75),U&&(Ke*=1.35),ye&&(Ke+=.5),k&&(Ke*=ae>2.5?.45:.15),rt=Ke;for(const ke of i.plants)if(ke.pods>0&&ce<su&&Math.hypot(ke.x-p.x,ke.z-p.z)<1.3){const st=Math.min(ke.pods,su-ce);ke.pods-=st,ke.regrow=0,ce+=st,o.play("pickup"),n.hud.say(`Picked ${st} seed pod${st>1?"s":""}. Throw one to draw a watchman away.`,3)}W.pressed("primary")&&P!=="climbing"&&(ce>0?wt():(o.play("empty"),n.hud.say("No seed pods. Brush past a glowing pod plant.",2.5))),Pe(se),f.visible=ce>0&&P!=="climbing",f.position.set(se.x,.05,se.z),u.opacity=.45+Math.sin(F*5)*.15;let Ge="",St=-1;P==="steal"&&Math.hypot(Ft.x-p.x,Ft.z-p.z)<2.1?Ge="orchid":P==="escape"&&Math.hypot(Fn.x-p.x,Fn.z-p.z)<2.2?Ge="hatch":ji.forEach((ke,st)=>{i.fuses[st].off<=0&&Math.hypot(ke.x-p.x,ke.z-p.z)<1.9&&(Ge="fuse",St=st)}),P==="steal"&&Ge===""&&Math.hypot(Fn.x-p.x,Fn.z-p.z)<2.2&&it!=="hatchEarly"&&(it="hatchEarly",n.hud.say("The roof hatch. Not without the orchid.",2.5)),(Ge!==me||St!==Oe)&&(me=Ge,Oe=St,he=0);const Fe=`${Ge}${St}`;if(Ge!==""&&Fe!==it){it=Fe;const ke=G(W);Ge==="orchid"?n.hud.say(`${ke} to lift the bell jar and take the orchid`,3):Ge==="hatch"?n.hud.say(`${ke} to climb out through the hatch`,3):n.hud.say(`${ke} to cut the lights in the ${Vf[ji[St].zone].toLowerCase()}`,3)}Ge===""&&it!=="hatchEarly"&&(it="");const ht=Ge==="orchid"?wR:Ge==="hatch"?ER:MR,pt=Ge!==""&&W.held("use")&&P!=="climbing";if(pt){if(he+=C,Ge==="orchid"&&(i.bellJar.position.y=1.1+Math.min(1,he/ht)*.9),he>=ht)if(he=0,Ge==="fuse")i.cutFuse(St,xR),N+=1,K+=50,o.play("fuse"),r.burst(ji[St].x,1.6,ji[St].z,30,3,.5,.1,2.5,2.2,1.2),Pt.push({index:St,in:b?4:6}),n.hud.say(`The ${Vf[ji[St].zone].toLowerCase()} goes dark${ji[St].zone==="dome"?", searchlight and all":""}. Someone will come to fix it.`,4);else if(Ge==="orchid"){P="escape",yt=TR,K+=1e3,o.play("orchid"),o.play("alarm"),i.bellJar.position.y=2.2,i.bellJar.rotation.z=.5,a.pack.add(i.orchid),i.orchid.position.set(0,-.2,0),i.orchid.rotation.set(-.3,0,0),i.orchid.scale.setScalar(.7);const ke=s.guards[3];ke.active||s.setActive(ke,!0),O={walk:O.walk*1.12,run:O.run*1.08,sight:O.sight*1.1,keen:O.keen*1.15},Se(Ft.x,Ft.z,12),n.hud.say("The orchid is yours, and the alarm bell is ringing. Get to the roof hatch on the east wall.",6)}else Ge==="hatch"&&(P="climbing",Ne=0,o.play("climb"),p.set(Fn.x+.3,0,Fn.z),A=Math.PI/2)}else Ge==="orchid"?(he=Math.max(0,he-C*2),i.bellJar.position.y=1.1+Math.min(1,he/ht)*.9):he=Math.max(0,he-C*2);for(let ke=Pt.length-1;ke>=0;ke-=1)if(Pt[ke].in-=C,Pt[ke].in<=0){const st=Pt[ke].index;Pt.splice(ke,1),i.fuses[st].off>0&&s.sendToFix(st)&&o.play("huh")}We=Math.max(0,We-C);const At=i.searchlight;if(At.off<=0&&We<=0&&fe<=0&&P!=="climbing"&&Math.hypot(At.spot.x-p.x,At.spot.z-p.z)<3&&!(k&&ae<2.5)&&(We=6,o.play("searchlight"),s.guards.filter(st=>st.active&&st.state!=="chase").sort((st,Kr)=>Math.hypot(st.x-p.x,st.z-p.z)-Math.hypot(Kr.x-p.x,Kr.z-p.z)).slice(0,2).forEach(st=>{st.state="investigate",st.target.set(p.x,p.z),st.searchFor=5,st.suspicion=Math.max(st.suspicion,.6)}),n.hud.say("The searchlight found you. Watchmen are on their way.",3)),Math.hypot(p.x-yt.x,p.z-yt.z)<7?xt+=C:xt=0,xt>22){xt=0;const ke=s.guards.filter(st=>st.active&&st.state!=="chase").sort((st,Kr)=>Math.hypot(st.x-p.x,st.z-p.z)-Math.hypot(Kr.x-p.x,Kr.z-p.z))[0];ke&&(ke.state="investigate",ke.target.set(p.x,p.z),ke.searchFor=6,ke.suspicion=Math.max(ke.suspicion,.5),o.play("huh"))}if(s.update(C,F,{x:p.x,z:p.z,visibility:rt,catchable:fe<=0&&P!=="climbing"&&!nt},O,Xe),nt){R(C,!1),ue(C,0,0);return}let Ut=0;if(P==="climbing"&&(Ne+=C,p.y=Math.min(5.8,Ne*3.6),Ut=p.y*.6,Ne>1.9)){te=1,K+=Math.round(1500+Math.max(0,V-q)*3+(yr-B)*400+(L===0?1e3:0)+X*10),b&&(K=Math.round(K*1.3)),je(!0,"Out through the roof",L===0?"You took the orchid and slipped out over the glass without a single watchman seeing you.":"You took the orchid from under the watch and slipped out over the glass before dawn.");return}if(q>=V&&P!=="climbing"){je(!1,"Dawn broke","The sun came up over the glass and the gardeners arrived with you still inside.");return}let mn=0;if(P==="steal"){const ke=Math.hypot(wi.x-Ft.x,wi.z-Ft.z);mn=.45*Math.max(0,1-Math.hypot(p.x-Ft.x,p.z-Ft.z)/ke)}else if(P==="escape"){const ke=Math.hypot(Ft.x-Fn.x,Ft.z-Fn.z);mn=.5+.45*Math.max(0,1-Math.hypot(p.x-Fn.x,p.z-Fn.z)/ke)}else mn=.97;te=Math.max(te,mn),bt=0;for(const ke of s.guards)ke.active&&(bt=Math.max(bt,ke.state==="chase"?1:Math.min(1,ke.suspicion)));R(C,!1,Ut),ue(C,ae,Y?1:0),o.update(C,{tension:bt,spray:ze,alarm:P!=="steal"});const Sn=n.hud;P==="steal"?Sn.objective("Steal the orchid from the north house"):Sn.objective("Climb out through the roof hatch on the east wall"),Sn.meter("seen","Noticed",bt),Sn.meter("light","In the light",Math.min(1,rt/1.2)),Sn.meter("breath","Breath",Ce),Sn.counter("pods","Seed pods",`${ce} / ${su}`),Sn.counter("caught","Caught",`${B} / ${yr}`),Sn.counter("dawn","Dawn in",Wg(V-q));const bs=P==="steal"?{x:Ft.x,y:2.4,z:Ft.z,label:"Orchid"}:{x:Fn.x,y:6.4,z:Fn.z,label:"Roof hatch"},al=me==="orchid"?"Lifting the bell jar":me==="hatch"?"Climbing":"Cutting the lights";fR(Sn.canvas,Sn.layout(),{camera:t,guards:w(),goal:P==="climbing"?null:bs,playerX:p.x,playerZ:p.z,exposure:bt,caught:xe,hold:pt&&he>0?{progress:he/ht,label:al}:null,reducedMotion:n.reducedMotion,time:F})},idle(C){nt&&te>=1||(E+=C*(Yt?.1:.06)),xe=Math.max(0,xe-C),c.set(0,0,0),s.update(C,F,{x:p.x,z:p.z,visibility:0,catchable:!1},O,Xe),R(C,!1,p.y*.6),ue(C,0,0),f.visible=!1,o.update(C,{tension:0,spray:0,alarm:!1}),cR(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(K)),progress:te,health:Math.max(0,(yr-B)/yr),stats:{walkSpeed:Hg,sprintSpeed:Vg,sneakSpeed:Gg,podCapacity:su,podsHeld:ce,catchesLeft:yr-B,breath:Math.round(Ce*100)/100,visibility:Math.round(rt*100)/100}}}};return E=.6,R(0,!0),ge}const CR={title:"Glass House Heist",tagline:"Steal a rare orchid from a guarded glasshouse at night",briefing:"A rare orchid sits under a bell jar in the north house of a vast glasshouse. The night watch walks its rounds with lanterns. Cut the lights, hide in the foliage, throw seed pods as decoys, and climb out through the roof hatch before dawn.",theme:{accent:"#c99bff",ink:"#eef2ea",surface:"#0b1214"},actions:{primary:"Throw pod",secondary:"Sneak",dash:"Sprint",use:"Use"},options:[{id:"difficulty",label:"Night",choices:[{id:"quiet",label:"Quiet night"},{id:"watch",label:"Full watch"}]}],setup:AR},RR=["primary","secondary","jump","dash","use"],Xg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Yg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},ou={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},bR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Kf=56,PR=.16;class LR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Kf);this.stickVector={x:s/a*(l/Kf),y:-o/a*(l/Kf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,m;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of t)ou[v]&&a.add(ou[v]);for(const v of this.tapped)ou[v]&&a.add(ou[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const v of l){if(!v||!v.connected)continue;const S=A=>Math.abs(v.axes[A]??0)>PR?v.axes[A]:0,p=S(0),c=S(1),g=S(2),x=S(3);let y=p!==0||c!==0||g!==0||x!==0;i+=p,r-=c,s+=g*2.6*e,o-=x*1.8*e;for(const[A,E]of Object.entries(bR))(h=v.buttons[Number(A)])!=null&&h.pressed&&(a.add(E),y=!0);(m=v.buttons[9])!=null&&m.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const NR=[],Zf={items:NR},qg=Zf==null?void 0:Zf.items,um=(Array.isArray(qg)?qg:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),IR=new Set(um.map(n=>n.id)),$g=um.some(n=>n.kind==="coin"),au={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},DR={low:1,medium:1.5,high:2},UR={low:1e6,medium:16e5,high:16e5},Vd=new Set,Dn=n=>(n&&Vd.size<4e3&&Vd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Vd],writable:!1,configurable:!1});function Ae(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function FR(n,e){var Y;await Wy();let t={...au},i={},r=0;try{const I=JSON.parse(En.loadSaved()||"{}");if(I&&typeof I=="object"){const k=I.settings||{};t={volume:typeof k.volume=="number"?Math.min(1,Math.max(0,k.volume)):au.volume,sensitivity:typeof k.sensitivity=="number"?Math.min(3,Math.max(.2,k.sensitivity)):au.sensitivity,invertY:k.invertY===!0,quality:["low","medium","high"].includes(k.quality)?k.quality:au.quality,reducedMotion:typeof k.reducedMotion=="boolean"?k.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},I.store&&typeof I.store=="object"&&(i=I.store),typeof I.best=="number"&&Number.isFinite(I.best)&&(r=Math.max(0,Math.floor(I.best)))}}catch{}const s=()=>En.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ae("canvas",{id:"toki-view",tabindex:0}),f=Ae("canvas",{id:"toki-hud-canvas"}),d=Ae("div",{class:"toki-objective"}),h=Ae("div",{class:"toki-meters"}),m=Ae("div",{class:"toki-counters"}),v=Ae("div",{class:"toki-say",role:"status"}),S=Ae("div",{class:"toki-crosshair",hidden:!0}),p=Ae("div",{class:"toki-say-room"},[v]),c=Ae("div",{id:"toki-hud"},[d,h,m,p,S]),g=Ae("div",{class:"toki-safe"}),x=Ae("div",{class:"toki-stick",hidden:!0},[Ae("div",{class:"toki-knob"})]),y=Ae("div",{class:"toki-touch-buttons",hidden:!0}),A=Ae("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>yt()}),E=Ae("div",{id:"toki-screen",hidden:!0}),_=Ae("div",{id:"toki-shell"},[u,f,c,x,y,A,E,g]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const M=new BC({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=t.quality!=="low",M.shadowMap.type=fx,M.toneMapping=bc,M.info.autoReset=!1;let P=1,b=0,O=!1;const V=()=>{const I=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),k=Math.sqrt(UR[t.quality]/I),Z=Math.min(window.devicePixelRatio||1,DR[t.quality],k)*P;Math.abs(Z-M.getPixelRatio())>.01&&M.setPixelRatio(Z)};V();const q=new AudioContext,F=q.createGain(),K=q.createAnalyser();K.fftSize=512,F.gain.value=t.volume,F.connect(K),K.connect(q.destination);const te=new Float32Array(K.fftSize);let B=0;const L=new Map,N=new Map;let X=0,j=null,ce=!1;const Ce=[],ne=()=>{const I=_.getBoundingClientRect(),k=e.clientWidth||1,Z=e.clientHeight||1,le=Ut=>{const mn=Ut.getBoundingClientRect();return mn.width<1||mn.height<1?null:Object.freeze({left:Math.floor(mn.left-I.left),top:Math.floor(mn.top-I.top),right:Math.ceil(mn.right-I.left),bottom:Math.ceil(mn.bottom-I.top)})},D=window.getComputedStyle(g),U=Ut=>Math.max(0,Math.round(parseFloat(Ut)||0)),ee=Object.freeze({top:U(D.paddingTop),right:U(D.paddingRight),bottom:U(D.paddingBottom),left:U(D.paddingLeft)}),pe=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),ae=le(d),ye=le(h),ze=le(m),Ke=le(p),Ge=le(y),St=le(A);let Fe=ee.left,ht=ee.top,pt=k-ee.right,At=Z-ee.bottom;for(const Ut of[ae,St,ze,ye,Ke])Ut&&(Ut.top+Ut.bottom<Z?ht=Math.max(ht,Ut.bottom):At=Math.min(At,Ut.top));return Ge&&Ge.top<At&&Ge.bottom>ht&&((Ge.left-Fe)*(At-ht)>=(pt-Fe)*(Ge.top-ht)?pt=Math.min(pt,Ge.left):At=Ge.top),pt=Math.max(Fe,pt),At=Math.max(ht,At),Object.freeze({width:k,height:Z,shape:pe==="upright"||pe==="short"?pe:"wide",touch:!A.hidden,inset:ee,objective:ae,meters:ye,counters:ze,say:Ke,actions:Ge,pause:St,free:Object.freeze({left:Fe,top:ht,right:pt,bottom:At})})},fe={layout(){return j??(j=ne())},onLayout(I){typeof I=="function"&&Ce.length<8&&Ce.push(I)},objective(I){d.textContent!==I&&(j=null),d.textContent=Dn(I),d.hidden=!I},meter(I,k,Z){let le=L.get(I);if(Z===null){le==null||le.row.remove(),L.delete(I),j=null;return}if(!le){j=null;const D=Ae("div",{class:"toki-meter-fill"}),U=Ae("div",{class:"toki-meter"},[Ae("span",{text:Dn(k)}),Ae("div",{class:"toki-meter-track"},[D])]);h.append(U),le={row:U,fill:D},L.set(I,le)}le.fill.style.width=`${Math.round(Math.min(1,Math.max(0,Z))*100)}%`},counter(I,k,Z){let le=N.get(I);if(Z===null){le==null||le.row.remove(),N.delete(I),j=null;return}if(!le){j=null;const D=Ae("strong"),U=Ae("div",{class:"toki-counter"},[Ae("span",{text:Dn(k)}),D]);m.append(U),le={row:U,value:D},N.set(I,le)}le.value.textContent!==Z&&((le.value.textContent||"").length!==Z.length&&(j=null),le.value.textContent=Dn(Z))},say(I,k=4){v.textContent=Dn(I),v.hidden=!I,j=null,window.clearTimeout(X),I&&(X=window.setTimeout(()=>{v.hidden=!0,j=null},k*1e3))},crosshair(I){S.hidden=!I},canvas:f},xe=()=>{var I;fe.objective("");for(const k of[...L.keys()])fe.meter(k,"",null);for(const k of[...N.keys()])fe.counter(k,"",null);fe.say(""),fe.crosshair(!1),(I=f.getContext("2d"))==null||I.clearRect(0,0,f.width,f.height)};let he=a?"preview":"title",me=!1,Oe={title:"",reason:"",results:[],newBest:!1};const it=(I,k)=>typeof I=="string"||typeof I=="number"?String(I).replace(/\s+/g," ").trim().slice(0,k):"",Ne={renderer:M,audio:{ctx:q,out:F},hud:fe,owns:I=>IR.has(I)&&En.owns(I),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(I,k){const Z=document.createElement("canvas");return Z.width=Math.max(1,Math.min(4096,Math.floor(I))),Z.height=Math.max(1,Math.min(4096,Math.floor(k))),Z},end(I){if(he!=="playing")return;he="ended",me=!!(I!=null&&I.won),$e.releaseAll(),xt();const k=Math.max(0,Math.floor(We.snapshot().score||0)),Z=(Array.isArray(I==null?void 0:I.results)?I.results:[]).slice(0,6).map(D=>({label:it(D==null?void 0:D.label,24),value:it(D==null?void 0:D.value,24)})).filter(D=>D.label&&D.value),le=k>r;le&&(r=k,s()),Oe={title:it(I==null?void 0:I.title,40),reason:it(I==null?void 0:I.reason,160),results:Z,newBest:le},En.gameOver(k,me),ue("ended")},store:{get:I=>i[I],set(I,k){I.length>32||Object.keys(i).length>=16&&!(I in i)||(i[I]=typeof k=="string"?k.slice(0,120):k,s())}}};if(a){const I=(o.get("preview")||"").split(",").filter(Boolean);En.setOwnedForPreview(I),c.hidden=!0;const k=new Nx;k.background=new Qe(1645345),k.add(new ey(14673663,2105898,1.1));const Z=new zd(16777215,2.4);Z.position.set(3,5,4),Z.castShadow=!0,k.add(Z);const le=new zd(10467327,1.2);le.position.set(-4,2,-3),k.add(le);const D=new we(new er(1.6,48),new Je({color:2369070,roughness:.9}));D.rotation.x=-Math.PI/2,D.receiveShadow=!0,k.add(D);const U=n.preview?n.preview(Ne,I):new Ot,ee=new $r().setFromObject(U),pe=ee.getSize(new z),ae=ee.getCenter(new z),ye=1.5/Math.max(pe.x,pe.y,pe.z,.001),ze=new Ot;U.position.sub(ae),ze.add(U),ze.scale.setScalar(ye),ze.position.y=pe.y*ye/2+.02,k.add(ze);const Ke=new Xn(38,1,.1,50);Ke.position.set(2.1,1.5,2.6),Ke.lookAt(0,.7,0);const Ge=()=>{const ht=e.clientWidth||1,pt=e.clientHeight||1;M.setSize(ht,pt,!1),Ke.aspect=ht/pt,Ke.updateProjectionMatrix()};new ResizeObserver(Ge).observe(e),Ge();let St=0;const Fe=ht=>{l||(ze.rotation.y=ht*6e-4),M.info.reset(),M.render(k,Ke),St+=1,En.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:St,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,audioPeak:0,camera:[Ke.position.x,Ke.position.y,Ke.position.z],yaw:0,pitch:0,device:"keyboard"}),St===3&&En.ready(),window.requestAnimationFrame(Fe)};window.requestAnimationFrame(Fe);return}const tt=RR.filter(I=>typeof n.actions[I]=="string"),$e=new LR({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{he==="playing"?yt():he==="paused"&&je==="pause"&&Pt()},onTouch:()=>{Xe=!0,Se()},onStick:I=>{x.hidden=!I,I&&(x.style.left=`${I.x}px`,x.style.top=`${I.y}px`,x.firstElementChild.style.transform=`translate(${I.dx}px, ${I.dy}px)`)}});for(const I of tt){const k=Ae("button",{type:"button",class:`toki-touch toki-touch-${I}`,text:Dn(n.actions[I])}),Z=le=>D=>{D.preventDefault(),$e.setTouchAction(I,le)};k.addEventListener("pointerdown",Z(!0));for(const le of["pointerup","pointercancel","pointerleave"])k.addEventListener(le,Z(!1));y.append(k)}let Ve=!1;const Tt=()=>{var I;if($e.device==="keyboard")try{const k=u.requestPointerLock();(I=k==null?void 0:k.catch)==null||I.call(k,()=>{})}catch{}},xt=()=>{document.pointerLockElement&&document.exitPointerLock(),Ve=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Ve=!0:Ve&&he==="playing"&&(Ve=!1,yt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&he==="playing"&&yt()}),u.addEventListener("pointerdown",I=>{window.focus(),he==="playing"&&I.pointerType==="mouse"&&Tt()});const We=n.setup(Ne),rt={};for(const I of n.options||[])rt[I.id]=((Y=I.choices[0])==null?void 0:Y.id)??"";let bt=0,nt=0;const Yt=()=>{xe(),$e.releaseAll(),We.start({...rt}),bt=0,nt=0,B=0,he="playing",ue(null),q.resume(),En.gameplayStart(),Tt(),O=!1,b=0},yt=()=>{he==="playing"&&(he="paused",$e.releaseAll(),xt(),q.suspend(),ue("pause"))},Pt=()=>{he==="paused"&&(he="playing",ue(null),q.resume(),Tt())},G=()=>{xe(),he="title",q.resume(),ue("title")};En.onPause(()=>yt()),En.onContinue(()=>{he!=="ended"||me||!$g||!We.resume||($e.releaseAll(),We.resume(),he="playing",ue(null),q.resume())}),window.addEventListener("keydown",I=>{I.code!=="Enter"||I.repeat||je!=="title"&&je!=="ended"&&je!=="pause"||(I.preventDefault(),je==="pause"?Pt():Yt())});const qt=I=>{var k;I&&(window.parent===window||(k=navigator.userActivation)!=null&&k.hasBeenActive)&&I.focus({preventScroll:!0})};let je=null,Xe=!1;function Se(){const I=Xe&&je===null;y.hidden===I&&(j=null,ce=!0),y.hidden=!I,A.hidden=!I}let wt="title";const Pe=(I,k,Z,le=!1)=>Ae("button",{id:I,type:"button",class:le?"toki-button toki-primary":"toki-button",text:k,onclick:Z}),He=(I,k,Z,le)=>Ae("div",{class:"toki-field"},[Ae("span",{class:"toki-label",text:I}),Ae("div",{class:"toki-segmented",role:"group","aria-label":I},k.map(D=>Ae("button",{type:"button",class:"toki-segment","aria-pressed":String(Z()===D.id),text:D.label,onclick:()=>{le(D.id),ue(je)}})))]),R=(I,k,Z,le,D,U)=>{const ee=Ae("input",{type:"range",min:k,max:Z,step:le,value:D,"aria-label":I,oninput:()=>{U(Number(ee.value)),s()}});return Ae("label",{class:"toki-field"},[Ae("span",{class:"toki-label",text:I}),ee])},w=(I,k,Z)=>{const le=Ae("input",{type:"checkbox","aria-label":I,oninput:()=>{Z(le.checked),s()}});return le.checked=k,Ae("label",{class:"toki-field toki-toggle"},[Ae("span",{class:"toki-label",text:I}),le])},$=()=>um.length>0&&En.hasStore()?Pe("toki-store","Store",()=>En.openStore()):null;function ue(I){if(je=I,Se(),E.hidden=I===null,E.dataset.screen=I??"",c.hidden=he!=="playing"&&he!=="paused",j=null,I===null){E.replaceChildren(),qt(u);return}let k;if(I==="title")k=Ae("div",{class:"toki-panel toki-title"},[Ae("h1",{text:Dn(n.title)}),Ae("p",{class:"toki-tagline",text:Dn(n.tagline)}),Ae("p",{class:"toki-briefing",text:Dn(n.briefing)}),...(n.options||[]).map(Z=>He(Dn(Z.label),Z.choices.map(le=>({id:le.id,label:Dn(le.label)})),()=>rt[Z.id],le=>{rt[Z.id]=le})),Ae("div",{class:"toki-row"},[Pe("toki-play","Play",Yt,!0),$(),Pe("toki-settings","Settings",()=>{wt="title",ue("settings")}),Pe("toki-controls","Controls",()=>{wt="title",ue("controls")})])]);else if(I==="pause")k=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Paused"}),Ae("div",{class:"toki-column"},[Pe("toki-resume","Resume",Pt,!0),$(),Pe("toki-settings","Settings",()=>{wt="pause",ue("settings")}),Pe("toki-controls","Controls",()=>{wt="pause",ue("controls")}),Pe("toki-restart","Restart",Yt),Pe("toki-title","Quit to title",G)])]);else if(I==="ended"){const Z=Math.max(0,Math.floor(We.snapshot().score||0)),le=D=>D.toLocaleString("en-US");k=Ae("div",{class:`toki-panel toki-ended ${me?"toki-won":"toki-lost"}`},[Ae("p",{class:"toki-tagline",text:me?"Run complete":"Run over"}),Ae("h2",{text:Dn(Oe.title)||(me?"You made it":"Not this time")}),Oe.reason?Ae("p",{class:"toki-briefing",text:Dn(Oe.reason)}):null,Ae("div",{class:"toki-scoreline"},[Ae("div",{class:"toki-score"},[Ae("span",{class:"toki-label",text:"Score"}),Ae("strong",{text:le(Z)})]),Ae("div",{class:"toki-score toki-best"},[Ae("span",{class:"toki-label",text:Oe.newBest?"New best":"Best"}),Ae("strong",{text:le(Math.max(r,Z))})])]),Oe.results.length?Ae("dl",{class:"toki-results"},Oe.results.flatMap(D=>[Ae("dt",{text:Dn(D.label)}),Ae("dd",{text:Dn(D.value)})])):null,Ae("div",{class:"toki-row"},[Pe("toki-again","Play again",Yt,!0),!me&&$g&&We.resume&&En.hasContinue()?Pe("toki-continue","Continue",()=>En.offerContinue()):null,$(),Pe("toki-title","Title",G)])])}else if(I==="settings")k=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Settings"}),R("Volume",0,1,.05,t.volume,Z=>{t.volume=Z,F.gain.value=Z}),R("Look sensitivity",.2,3,.1,t.sensitivity,Z=>{t.sensitivity=Z}),w("Invert look up and down",t.invertY,Z=>{t.invertY=Z}),He("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,Z=>{t.quality=Z,M.shadowMap.enabled=Z!=="low",P=1,O=!1,b=0,V(),s()}),w("Reduce motion",t.reducedMotion,Z=>{t.reducedMotion=Z}),Ae("div",{class:"toki-row"},[Pe("toki-back","Back",()=>ue(wt),!0)])]);else{const Z=[["Move",Xg[0][1],"Left stick"],["Look",Xg[1][1],"Right stick"],...tt.map(le=>[n.actions[le],Yg[le].keyboard,Yg[le].controller]),["Pause","Esc or P","Start"]];k=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Controls"}),Ae("table",{class:"toki-table"},[Ae("thead",{},[Ae("tr",{},[Ae("th",{text:""}),Ae("th",{text:"Keyboard and mouse"}),Ae("th",{text:"Controller"})])]),Ae("tbody",{},Z.map(([le,D,U])=>Ae("tr",{},[Ae("th",{text:le}),Ae("td",{text:D}),Ae("td",{text:U})])))]),Ae("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ae("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ae("div",{class:"toki-row"},[Pe("toki-back","Back",()=>ue(wt),!0)])])}E.replaceChildren(k),E.scrollTop=0,qt(k.querySelector(".toki-primary"))}const oe=()=>{var Z;const I=e.clientWidth||1,k=e.clientHeight||1;V(),M.setSize(I,k,!1),We.camera.aspect=I/k,We.camera.updateProjectionMatrix(),f.width=I,f.height=k,j=null,ce=!0,(Z=We.resize)==null||Z.call(We,I,k)};new ResizeObserver(oe).observe(e),oe();const de=new z,ve=new z,re=[];let se=performance.now(),ge=0,C=0;const W=I=>{var ae;const k=(I-se)/1e3;se=I;const Z=Math.min(Math.max(k,0),1/20);if(C+=1,ce){ce=!1;const ye=fe.layout();for(const ze of Ce)ze(ye)}he==="playing"?($e.beginFrame(Z),We.update(Z,$e),bt+=1,nt+=Z):(he==="title"||he==="ended")&&((ae=We.idle)==null||ae.call(We,Z)),M.info.reset(),We.render?We.render(M):M.render(We.scene,We.camera);const le=k>.25;he!=="paused"&&!le&&(re.push(k),re.length>90&&re.shift());const D=re.reduce((ye,ze)=>ye+ze,0)/Math.max(1,re.length),U=D>0?1/D:0;if(C%6===0&&q.state==="running"){K.getFloatTimeDomainData(te);let ye=0;for(let ze=0;ze<te.length;ze+=1)ye+=te[ze]*te[ze];B=Math.max(B,Math.sqrt(ye/te.length))}if(le)ge=0;else if(he!=="paused"&&re.length>=45&&!O){if(b>0)U<b*1.1&&(O=!0,P=1,V(),re.length=0),b=0,ge=0;else if(ge=U<50?ge+k:0,ge>1.5&&P>.5){const ye=P===1;ye&&(b=U),P=Math.max(.5,P*(ye?.7:.85)),V(),ge=0,re.length=0}}const ee=We.snapshot();We.camera.getWorldPosition(ve),We.camera.getWorldDirection(de);const pe={phase:he,score:Math.max(0,Math.floor(ee.score||0)),progress:Math.min(1,Math.max(0,ee.progress||0)),health:Math.min(1,Math.max(0,ee.health??1)),stats:ee.stats||{},tick:bt,runSeconds:nt,fps:U,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,audioPeak:B,camera:[ve.x,ve.y,ve.z],yaw:Math.atan2(de.x,de.z),pitch:Math.asin(Math.max(-1,Math.min(1,de.y))),device:$e.device};En.report(pe),C===2&&En.ready(),window.requestAnimationFrame(W)};ue("title"),window.requestAnimationFrame(W)}function OR(){const n=ha.useRef(null),e=ha.useRef(!1);return ha.useEffect(()=>{e.current||!n.current||(e.current=!0,FR(CR,n.current))},[]),ov.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}cx(document.getElementById("root")).render(ov.jsx(OR,{}));
