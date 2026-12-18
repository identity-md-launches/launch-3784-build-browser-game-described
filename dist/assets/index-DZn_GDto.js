(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var wv={exports:{}},Ic={},Ev={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pl=Symbol.for("react.element"),Xy=Symbol.for("react.portal"),$y=Symbol.for("react.fragment"),qy=Symbol.for("react.strict_mode"),Yy=Symbol.for("react.profiler"),Ky=Symbol.for("react.provider"),Zy=Symbol.for("react.context"),Jy=Symbol.for("react.forward_ref"),Qy=Symbol.for("react.suspense"),jy=Symbol.for("react.memo"),eM=Symbol.for("react.lazy"),Om=Symbol.iterator;function tM(n){return n===null||typeof n!="object"?null:(n=Om&&n[Om]||n["@@iterator"],typeof n=="function"?n:null)}var Tv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Av=Object.assign,bv={};function Xo(n,e,t){this.props=n,this.context=e,this.refs=bv,this.updater=t||Tv}Xo.prototype.isReactComponent={};Xo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Xo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Rv(){}Rv.prototype=Xo.prototype;function cp(n,e,t){this.props=n,this.context=e,this.refs=bv,this.updater=t||Tv}var hp=cp.prototype=new Rv;hp.constructor=cp;Av(hp,Xo.prototype);hp.isPureReactComponent=!0;var zm=Array.isArray,Cv=Object.prototype.hasOwnProperty,fp={current:null},Pv={key:!0,ref:!0,__self:!0,__source:!0};function Lv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Cv.call(e,i)&&!Pv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:pl,type:n,key:s,ref:o,props:r,_owner:fp.current}}function nM(n,e){return{$$typeof:pl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function dp(n){return typeof n=="object"&&n!==null&&n.$$typeof===pl}function iM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var km=/\/+/g;function eh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?iM(""+n.key):e.toString(36)}function wu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case pl:case Xy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+eh(o,0):i,zm(r)?(t="",n!=null&&(t=n.replace(km,"$&/")+"/"),wu(r,e,t,"",function(u){return u})):r!=null&&(dp(r)&&(r=nM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(km,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",zm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+eh(s,a);o+=wu(s,e,t,l,r)}else if(l=tM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+eh(s,a++),o+=wu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function yl(n,e,t){if(n==null)return n;var i=[],r=0;return wu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function rM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ei={current:null},Eu={transition:null},sM={ReactCurrentDispatcher:ei,ReactCurrentBatchConfig:Eu,ReactCurrentOwner:fp};function Iv(){throw Error("act(...) is not supported in production builds of React.")}St.Children={map:yl,forEach:function(n,e,t){yl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return yl(n,function(){e++}),e},toArray:function(n){return yl(n,function(e){return e})||[]},only:function(n){if(!dp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};St.Component=Xo;St.Fragment=$y;St.Profiler=Yy;St.PureComponent=cp;St.StrictMode=qy;St.Suspense=Qy;St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sM;St.act=Iv;St.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Av({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=fp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Cv.call(e,l)&&!Pv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:pl,type:n.type,key:r,ref:s,props:i,_owner:o}};St.createContext=function(n){return n={$$typeof:Zy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Ky,_context:n},n.Consumer=n};St.createElement=Lv;St.createFactory=function(n){var e=Lv.bind(null,n);return e.type=n,e};St.createRef=function(){return{current:null}};St.forwardRef=function(n){return{$$typeof:Jy,render:n}};St.isValidElement=dp;St.lazy=function(n){return{$$typeof:eM,_payload:{_status:-1,_result:n},_init:rM}};St.memo=function(n,e){return{$$typeof:jy,type:n,compare:e===void 0?null:e}};St.startTransition=function(n){var e=Eu.transition;Eu.transition={};try{n()}finally{Eu.transition=e}};St.unstable_act=Iv;St.useCallback=function(n,e){return ei.current.useCallback(n,e)};St.useContext=function(n){return ei.current.useContext(n)};St.useDebugValue=function(){};St.useDeferredValue=function(n){return ei.current.useDeferredValue(n)};St.useEffect=function(n,e){return ei.current.useEffect(n,e)};St.useId=function(){return ei.current.useId()};St.useImperativeHandle=function(n,e,t){return ei.current.useImperativeHandle(n,e,t)};St.useInsertionEffect=function(n,e){return ei.current.useInsertionEffect(n,e)};St.useLayoutEffect=function(n,e){return ei.current.useLayoutEffect(n,e)};St.useMemo=function(n,e){return ei.current.useMemo(n,e)};St.useReducer=function(n,e,t){return ei.current.useReducer(n,e,t)};St.useRef=function(n){return ei.current.useRef(n)};St.useState=function(n){return ei.current.useState(n)};St.useSyncExternalStore=function(n,e,t){return ei.current.useSyncExternalStore(n,e,t)};St.useTransition=function(){return ei.current.useTransition()};St.version="18.3.1";Ev.exports=St;var Aa=Ev.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oM=Aa,aM=Symbol.for("react.element"),lM=Symbol.for("react.fragment"),uM=Object.prototype.hasOwnProperty,cM=oM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,hM={key:!0,ref:!0,__self:!0,__source:!0};function Nv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)uM.call(e,i)&&!hM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:aM,type:n,key:s,ref:o,props:r,_owner:cM.current}}Ic.Fragment=lM;Ic.jsx=Nv;Ic.jsxs=Nv;wv.exports=Ic;var Dv=wv.exports;const fM="arcade-sdk",dM="arcade-host",Uv=2,xf=/^[a-z][a-z0-9-]{1,23}$/,Fv=4096;let Tu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Bm=!1,_f=new Set,yf="",Mf=null,ba=!1,Sf=null,ga=!1,Au="",va=null;function vs(n){window.parent!==window&&window.parent.postMessage({ns:fM,v:Uv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==dM||e.v!==Uv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(_f=new Set(e.owned.filter(t=>typeof t=="string"&&xf.test(t))),typeof e.saved=="string"&&e.saved.length<=Fv&&(yf=e.saved),ga=e.store===!0,Au=typeof e.coin=="string"&&xf.test(e.coin)?e.coin:"",va==null||va(),va=null):e.type==="continue"&&ba&&Mf?(ba=!1,Mf()):e.type==="pause"&&Sf&&Sf())});function pM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);va=()=>{window.clearTimeout(t),e()},vs({type:"hello"})})}const Nn={ready(){Bm||(Bm=!0,vs({type:"ready"}))},gameplayStart(){ba=!1,vs({type:"gameplayStart"})},gameOver(n,e){ba=!e,vs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Tu=n},owns(n){return _f.has(n)},setOwnedForPreview(n){_f=new Set(n.filter(e=>xf.test(e)))},onContinue(n){Mf=n},onPause(n){Sf=n},hasStore(){return ga},hasContinue(){return ga&&Au!==""},openStore(){ga&&vs({type:"store"})},offerContinue(){ga&&Au&&ba&&vs({type:"store",item:Au})},loadSaved(){return yf},save(n){n.length>Fv||(yf=n,vs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Tu,stats:{...Tu.stats},camera:[...Tu.camera]}),writable:!1,configurable:!1});var Ov={exports:{}},xi={},zv={exports:{}},kv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(W,k){var q=W.length;W.push(k);e:for(;0<q;){var G=q-1>>>1,ie=W[G];if(0<r(ie,k))W[G]=k,W[q]=ie,q=G;else break e}}function t(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var k=W[0],q=W.pop();if(q!==k){W[0]=q;e:for(var G=0,ie=W.length,Ae=ie>>>1;G<Ae;){var O=2*(G+1)-1,de=W[O],Me=O+1,xe=W[Me];if(0>r(de,q))Me<ie&&0>r(xe,de)?(W[G]=xe,W[Me]=q,G=Me):(W[G]=de,W[O]=q,G=O);else if(Me<ie&&0>r(xe,q))W[G]=xe,W[Me]=q,G=Me;else break e}}return k}function r(W,k){var q=W.sortIndex-k.sortIndex;return q!==0?q:W.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,d=null,h=3,p=!1,m=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(W){for(var k=t(u);k!==null;){if(k.callback===null)i(u);else if(k.startTime<=W)i(u),k.sortIndex=k.expirationTime,e(l,k);else break;k=t(u)}}function y(W){if(M=!1,_(W),!m)if(t(l)!==null)m=!0,Z(S);else{var k=t(u);k!==null&&Y(y,k.startTime-W)}}function S(W,k){m=!1,M&&(M=!1,f(w),w=-1),p=!0;var q=h;try{for(_(k),d=t(l);d!==null&&(!(d.expirationTime>k)||W&&!I());){var G=d.callback;if(typeof G=="function"){d.callback=null,h=d.priorityLevel;var ie=G(d.expirationTime<=k);k=n.unstable_now(),typeof ie=="function"?d.callback=ie:d===t(l)&&i(l),_(k)}else i(l);d=t(l)}if(d!==null)var Ae=!0;else{var O=t(u);O!==null&&Y(y,O.startTime-k),Ae=!1}return Ae}finally{d=null,h=q,p=!1}}var A=!1,x=null,w=-1,L=5,R=-1;function I(){return!(n.unstable_now()-R<L)}function B(){if(x!==null){var W=n.unstable_now();R=W;var k=!0;try{k=x(!0,W)}finally{k?$():(A=!1,x=null)}}else A=!1}var $;if(typeof g=="function")$=function(){g(B)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,U=C.port2;C.port1.onmessage=B,$=function(){U.postMessage(null)}}else $=function(){v(B,0)};function Z(W){x=W,A||(A=!0,$())}function Y(W,k){w=v(function(){W(n.unstable_now())},k)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(W){W.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,Z(S))},n.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<W?Math.floor(1e3/W):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(W){switch(h){case 1:case 2:case 3:var k=3;break;default:k=h}var q=h;h=k;try{return W()}finally{h=q}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(W,k){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var q=h;h=W;try{return k()}finally{h=q}},n.unstable_scheduleCallback=function(W,k,q){var G=n.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?G+q:G):q=G,W){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=q+ie,W={id:c++,callback:k,priorityLevel:W,startTime:q,expirationTime:ie,sortIndex:-1},q>G?(W.sortIndex=q,e(u,W),t(l)===null&&W===t(u)&&(M?(f(w),w=-1):M=!0,Y(y,q-G))):(W.sortIndex=ie,e(l,W),m||p||(m=!0,Z(S))),W},n.unstable_shouldYield=I,n.unstable_wrapCallback=function(W){var k=h;return function(){var q=h;h=k;try{return W.apply(this,arguments)}finally{h=q}}}})(kv);zv.exports=kv;var mM=zv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gM=Aa,vi=mM;function Re(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Bv=new Set,Ha={};function Os(n,e){Lo(n,e),Lo(n+"Capture",e)}function Lo(n,e){for(Ha[n]=e,n=0;n<e.length;n++)Bv.add(e[n])}var Sr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wf=Object.prototype.hasOwnProperty,vM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Hm={},Gm={};function xM(n){return wf.call(Gm,n)?!0:wf.call(Hm,n)?!1:vM.test(n)?Gm[n]=!0:(Hm[n]=!0,!1)}function _M(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function yM(n,e,t,i){if(e===null||typeof e>"u"||_M(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ti(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var In={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){In[n]=new ti(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];In[e]=new ti(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){In[n]=new ti(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){In[n]=new ti(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){In[n]=new ti(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){In[n]=new ti(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){In[n]=new ti(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){In[n]=new ti(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){In[n]=new ti(n,5,!1,n.toLowerCase(),null,!1,!1)});var pp=/[\-:]([a-z])/g;function mp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(pp,mp);In[e]=new ti(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(pp,mp);In[e]=new ti(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(pp,mp);In[e]=new ti(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){In[n]=new ti(n,1,!1,n.toLowerCase(),null,!1,!1)});In.xlinkHref=new ti("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){In[n]=new ti(n,1,!1,n.toLowerCase(),null,!0,!0)});function gp(n,e,t,i){var r=In.hasOwnProperty(e)?In[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(yM(e,t,r,i)&&(t=null),i||r===null?xM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Ar=gM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ml=Symbol.for("react.element"),uo=Symbol.for("react.portal"),co=Symbol.for("react.fragment"),vp=Symbol.for("react.strict_mode"),Ef=Symbol.for("react.profiler"),Hv=Symbol.for("react.provider"),Gv=Symbol.for("react.context"),xp=Symbol.for("react.forward_ref"),Tf=Symbol.for("react.suspense"),Af=Symbol.for("react.suspense_list"),_p=Symbol.for("react.memo"),Or=Symbol.for("react.lazy"),Vv=Symbol.for("react.offscreen"),Vm=Symbol.iterator;function Zo(n){return n===null||typeof n!="object"?null:(n=Vm&&n[Vm]||n["@@iterator"],typeof n=="function"?n:null)}var an=Object.assign,th;function xa(n){if(th===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);th=e&&e[1]||""}return`
`+th+n}var nh=!1;function ih(n,e){if(!n||nh)return"";nh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{nh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?xa(n):""}function MM(n){switch(n.tag){case 5:return xa(n.type);case 16:return xa("Lazy");case 13:return xa("Suspense");case 19:return xa("SuspenseList");case 0:case 2:case 15:return n=ih(n.type,!1),n;case 11:return n=ih(n.type.render,!1),n;case 1:return n=ih(n.type,!0),n;default:return""}}function bf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case co:return"Fragment";case uo:return"Portal";case Ef:return"Profiler";case vp:return"StrictMode";case Tf:return"Suspense";case Af:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Gv:return(n.displayName||"Context")+".Consumer";case Hv:return(n._context.displayName||"Context")+".Provider";case xp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case _p:return e=n.displayName||null,e!==null?e:bf(n.type)||"Memo";case Or:e=n._payload,n=n._init;try{return bf(n(e))}catch{}}return null}function SM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return bf(e);case 8:return e===vp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ns(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Wv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function wM(n){var e=Wv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Sl(n){n._valueTracker||(n._valueTracker=wM(n))}function Xv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Wv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Yu(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Rf(n,e){var t=e.checked;return an({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Wm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=ns(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function $v(n,e){e=e.checked,e!=null&&gp(n,"checked",e,!1)}function Cf(n,e){$v(n,e);var t=ns(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Pf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Pf(n,e.type,ns(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Xm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Pf(n,e,t){(e!=="number"||Yu(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var _a=Array.isArray;function Eo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ns(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Lf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Re(91));return an({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function $m(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Re(92));if(_a(t)){if(1<t.length)throw Error(Re(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ns(t)}}function qv(n,e){var t=ns(e.value),i=ns(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function qm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Yv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function If(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Yv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var wl,Kv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(wl=wl||document.createElement("div"),wl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=wl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ga(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ra={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},EM=["Webkit","ms","Moz","O"];Object.keys(Ra).forEach(function(n){EM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ra[e]=Ra[n]})});function Zv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ra.hasOwnProperty(n)&&Ra[n]?(""+e).trim():e+"px"}function Jv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Zv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var TM=an({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Nf(n,e){if(e){if(TM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Re(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Re(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Re(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Re(62))}}function Df(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uf=null;function yp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ff=null,To=null,Ao=null;function Ym(n){if(n=vl(n)){if(typeof Ff!="function")throw Error(Re(280));var e=n.stateNode;e&&(e=Oc(e),Ff(n.stateNode,n.type,e))}}function Qv(n){To?Ao?Ao.push(n):Ao=[n]:To=n}function jv(){if(To){var n=To,e=Ao;if(Ao=To=null,Ym(n),e)for(n=0;n<e.length;n++)Ym(e[n])}}function ex(n,e){return n(e)}function tx(){}var rh=!1;function nx(n,e,t){if(rh)return n(e,t);rh=!0;try{return ex(n,e,t)}finally{rh=!1,(To!==null||Ao!==null)&&(tx(),jv())}}function Va(n,e){var t=n.stateNode;if(t===null)return null;var i=Oc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Re(231,e,typeof t));return t}var Of=!1;if(Sr)try{var Jo={};Object.defineProperty(Jo,"passive",{get:function(){Of=!0}}),window.addEventListener("test",Jo,Jo),window.removeEventListener("test",Jo,Jo)}catch{Of=!1}function AM(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var Ca=!1,Ku=null,Zu=!1,zf=null,bM={onError:function(n){Ca=!0,Ku=n}};function RM(n,e,t,i,r,s,o,a,l){Ca=!1,Ku=null,AM.apply(bM,arguments)}function CM(n,e,t,i,r,s,o,a,l){if(RM.apply(this,arguments),Ca){if(Ca){var u=Ku;Ca=!1,Ku=null}else throw Error(Re(198));Zu||(Zu=!0,zf=u)}}function zs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function ix(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Km(n){if(zs(n)!==n)throw Error(Re(188))}function PM(n){var e=n.alternate;if(!e){if(e=zs(n),e===null)throw Error(Re(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Km(r),n;if(s===i)return Km(r),e;s=s.sibling}throw Error(Re(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Re(189))}}if(t.alternate!==i)throw Error(Re(190))}if(t.tag!==3)throw Error(Re(188));return t.stateNode.current===t?n:e}function rx(n){return n=PM(n),n!==null?sx(n):null}function sx(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=sx(n);if(e!==null)return e;n=n.sibling}return null}var ox=vi.unstable_scheduleCallback,Zm=vi.unstable_cancelCallback,LM=vi.unstable_shouldYield,IM=vi.unstable_requestPaint,cn=vi.unstable_now,NM=vi.unstable_getCurrentPriorityLevel,Mp=vi.unstable_ImmediatePriority,ax=vi.unstable_UserBlockingPriority,Ju=vi.unstable_NormalPriority,DM=vi.unstable_LowPriority,lx=vi.unstable_IdlePriority,Nc=null,ji=null;function UM(n){if(ji&&typeof ji.onCommitFiberRoot=="function")try{ji.onCommitFiberRoot(Nc,n,void 0,(n.current.flags&128)===128)}catch{}}var Gi=Math.clz32?Math.clz32:zM,FM=Math.log,OM=Math.LN2;function zM(n){return n>>>=0,n===0?32:31-(FM(n)/OM|0)|0}var El=64,Tl=4194304;function ya(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Qu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ya(a):(s&=o,s!==0&&(i=ya(s)))}else o=t&~r,o!==0?i=ya(o):s!==0&&(i=ya(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Gi(e),r=1<<t,i|=n[t],e&=~r;return i}function kM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function BM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Gi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=kM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function kf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function ux(){var n=El;return El<<=1,!(El&4194240)&&(El=64),n}function sh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ml(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Gi(e),n[e]=t}function HM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Gi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Sp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Gi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Ot=0;function cx(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var hx,wp,fx,dx,px,Bf=!1,Al=[],Yr=null,Kr=null,Zr=null,Wa=new Map,Xa=new Map,Br=[],GM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jm(n,e){switch(n){case"focusin":case"focusout":Yr=null;break;case"dragenter":case"dragleave":Kr=null;break;case"mouseover":case"mouseout":Zr=null;break;case"pointerover":case"pointerout":Wa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xa.delete(e.pointerId)}}function Qo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=vl(e),e!==null&&wp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function VM(n,e,t,i,r){switch(e){case"focusin":return Yr=Qo(Yr,n,e,t,i,r),!0;case"dragenter":return Kr=Qo(Kr,n,e,t,i,r),!0;case"mouseover":return Zr=Qo(Zr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Wa.set(s,Qo(Wa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Xa.set(s,Qo(Xa.get(s)||null,n,e,t,i,r)),!0}return!1}function mx(n){var e=ys(n.target);if(e!==null){var t=zs(e);if(t!==null){if(e=t.tag,e===13){if(e=ix(t),e!==null){n.blockedOn=e,px(n.priority,function(){fx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function bu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Hf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Uf=i,t.target.dispatchEvent(i),Uf=null}else return e=vl(t),e!==null&&wp(e),n.blockedOn=t,!1;e.shift()}return!0}function Qm(n,e,t){bu(n)&&t.delete(e)}function WM(){Bf=!1,Yr!==null&&bu(Yr)&&(Yr=null),Kr!==null&&bu(Kr)&&(Kr=null),Zr!==null&&bu(Zr)&&(Zr=null),Wa.forEach(Qm),Xa.forEach(Qm)}function jo(n,e){n.blockedOn===e&&(n.blockedOn=null,Bf||(Bf=!0,vi.unstable_scheduleCallback(vi.unstable_NormalPriority,WM)))}function $a(n){function e(r){return jo(r,n)}if(0<Al.length){jo(Al[0],n);for(var t=1;t<Al.length;t++){var i=Al[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Yr!==null&&jo(Yr,n),Kr!==null&&jo(Kr,n),Zr!==null&&jo(Zr,n),Wa.forEach(e),Xa.forEach(e),t=0;t<Br.length;t++)i=Br[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Br.length&&(t=Br[0],t.blockedOn===null);)mx(t),t.blockedOn===null&&Br.shift()}var bo=Ar.ReactCurrentBatchConfig,ju=!0;function XM(n,e,t,i){var r=Ot,s=bo.transition;bo.transition=null;try{Ot=1,Ep(n,e,t,i)}finally{Ot=r,bo.transition=s}}function $M(n,e,t,i){var r=Ot,s=bo.transition;bo.transition=null;try{Ot=4,Ep(n,e,t,i)}finally{Ot=r,bo.transition=s}}function Ep(n,e,t,i){if(ju){var r=Hf(n,e,t,i);if(r===null)mh(n,e,i,ec,t),Jm(n,i);else if(VM(r,n,e,t,i))i.stopPropagation();else if(Jm(n,i),e&4&&-1<GM.indexOf(n)){for(;r!==null;){var s=vl(r);if(s!==null&&hx(s),s=Hf(n,e,t,i),s===null&&mh(n,e,i,ec,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else mh(n,e,i,null,t)}}var ec=null;function Hf(n,e,t,i){if(ec=null,n=yp(i),n=ys(n),n!==null)if(e=zs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=ix(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return ec=n,null}function gx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(NM()){case Mp:return 1;case ax:return 4;case Ju:case DM:return 16;case lx:return 536870912;default:return 16}default:return 16}}var Vr=null,Tp=null,Ru=null;function vx(){if(Ru)return Ru;var n,e=Tp,t=e.length,i,r="value"in Vr?Vr.value:Vr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Ru=r.slice(n,1<i?1-i:void 0)}function Cu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function bl(){return!0}function jm(){return!1}function _i(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?bl:jm,this.isPropagationStopped=jm,this}return an(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=bl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=bl)},persist:function(){},isPersistent:bl}),e}var $o={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ap=_i($o),gl=an({},$o,{view:0,detail:0}),qM=_i(gl),oh,ah,ea,Dc=an({},gl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ea&&(ea&&n.type==="mousemove"?(oh=n.screenX-ea.screenX,ah=n.screenY-ea.screenY):ah=oh=0,ea=n),oh)},movementY:function(n){return"movementY"in n?n.movementY:ah}}),e0=_i(Dc),YM=an({},Dc,{dataTransfer:0}),KM=_i(YM),ZM=an({},gl,{relatedTarget:0}),lh=_i(ZM),JM=an({},$o,{animationName:0,elapsedTime:0,pseudoElement:0}),QM=_i(JM),jM=an({},$o,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),eS=_i(jM),tS=an({},$o,{data:0}),t0=_i(tS),nS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},iS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sS(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=rS[n])?!!e[n]:!1}function bp(){return sS}var oS=an({},gl,{key:function(n){if(n.key){var e=nS[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Cu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?iS[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bp,charCode:function(n){return n.type==="keypress"?Cu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Cu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),aS=_i(oS),lS=an({},Dc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),n0=_i(lS),uS=an({},gl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bp}),cS=_i(uS),hS=an({},$o,{propertyName:0,elapsedTime:0,pseudoElement:0}),fS=_i(hS),dS=an({},Dc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),pS=_i(dS),mS=[9,13,27,32],Rp=Sr&&"CompositionEvent"in window,Pa=null;Sr&&"documentMode"in document&&(Pa=document.documentMode);var gS=Sr&&"TextEvent"in window&&!Pa,xx=Sr&&(!Rp||Pa&&8<Pa&&11>=Pa),i0=" ",r0=!1;function _x(n,e){switch(n){case"keyup":return mS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ho=!1;function vS(n,e){switch(n){case"compositionend":return yx(e);case"keypress":return e.which!==32?null:(r0=!0,i0);case"textInput":return n=e.data,n===i0&&r0?null:n;default:return null}}function xS(n,e){if(ho)return n==="compositionend"||!Rp&&_x(n,e)?(n=vx(),Ru=Tp=Vr=null,ho=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return xx&&e.locale!=="ko"?null:e.data;default:return null}}var _S={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function s0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!_S[n.type]:e==="textarea"}function Mx(n,e,t,i){Qv(i),e=tc(e,"onChange"),0<e.length&&(t=new Ap("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var La=null,qa=null;function yS(n){Ix(n,0)}function Uc(n){var e=mo(n);if(Xv(e))return n}function MS(n,e){if(n==="change")return e}var Sx=!1;if(Sr){var uh;if(Sr){var ch="oninput"in document;if(!ch){var o0=document.createElement("div");o0.setAttribute("oninput","return;"),ch=typeof o0.oninput=="function"}uh=ch}else uh=!1;Sx=uh&&(!document.documentMode||9<document.documentMode)}function a0(){La&&(La.detachEvent("onpropertychange",wx),qa=La=null)}function wx(n){if(n.propertyName==="value"&&Uc(qa)){var e=[];Mx(e,qa,n,yp(n)),nx(yS,e)}}function SS(n,e,t){n==="focusin"?(a0(),La=e,qa=t,La.attachEvent("onpropertychange",wx)):n==="focusout"&&a0()}function wS(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Uc(qa)}function ES(n,e){if(n==="click")return Uc(e)}function TS(n,e){if(n==="input"||n==="change")return Uc(e)}function AS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Wi=typeof Object.is=="function"?Object.is:AS;function Ya(n,e){if(Wi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!wf.call(e,r)||!Wi(n[r],e[r]))return!1}return!0}function l0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function u0(n,e){var t=l0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=l0(t)}}function Ex(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Ex(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Tx(){for(var n=window,e=Yu();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Yu(n.document)}return e}function Cp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function bS(n){var e=Tx(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Ex(t.ownerDocument.documentElement,t)){if(i!==null&&Cp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=u0(t,s);var o=u0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var RS=Sr&&"documentMode"in document&&11>=document.documentMode,fo=null,Gf=null,Ia=null,Vf=!1;function c0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Vf||fo==null||fo!==Yu(i)||(i=fo,"selectionStart"in i&&Cp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ia&&Ya(Ia,i)||(Ia=i,i=tc(Gf,"onSelect"),0<i.length&&(e=new Ap("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=fo)))}function Rl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var po={animationend:Rl("Animation","AnimationEnd"),animationiteration:Rl("Animation","AnimationIteration"),animationstart:Rl("Animation","AnimationStart"),transitionend:Rl("Transition","TransitionEnd")},hh={},Ax={};Sr&&(Ax=document.createElement("div").style,"AnimationEvent"in window||(delete po.animationend.animation,delete po.animationiteration.animation,delete po.animationstart.animation),"TransitionEvent"in window||delete po.transitionend.transition);function Fc(n){if(hh[n])return hh[n];if(!po[n])return n;var e=po[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Ax)return hh[n]=e[t];return n}var bx=Fc("animationend"),Rx=Fc("animationiteration"),Cx=Fc("animationstart"),Px=Fc("transitionend"),Lx=new Map,h0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ss(n,e){Lx.set(n,e),Os(e,[n])}for(var fh=0;fh<h0.length;fh++){var dh=h0[fh],CS=dh.toLowerCase(),PS=dh[0].toUpperCase()+dh.slice(1);ss(CS,"on"+PS)}ss(bx,"onAnimationEnd");ss(Rx,"onAnimationIteration");ss(Cx,"onAnimationStart");ss("dblclick","onDoubleClick");ss("focusin","onFocus");ss("focusout","onBlur");ss(Px,"onTransitionEnd");Lo("onMouseEnter",["mouseout","mouseover"]);Lo("onMouseLeave",["mouseout","mouseover"]);Lo("onPointerEnter",["pointerout","pointerover"]);Lo("onPointerLeave",["pointerout","pointerover"]);Os("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Os("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Os("onBeforeInput",["compositionend","keypress","textInput","paste"]);Os("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Os("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Os("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ma="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),LS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ma));function f0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,CM(i,e,void 0,n),n.currentTarget=null}function Ix(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;f0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;f0(r,a,u),s=l}}}if(Zu)throw n=zf,Zu=!1,zf=null,n}function qt(n,e){var t=e[Yf];t===void 0&&(t=e[Yf]=new Set);var i=n+"__bubble";t.has(i)||(Nx(e,n,2,!1),t.add(i))}function ph(n,e,t){var i=0;e&&(i|=4),Nx(t,n,i,e)}var Cl="_reactListening"+Math.random().toString(36).slice(2);function Ka(n){if(!n[Cl]){n[Cl]=!0,Bv.forEach(function(t){t!=="selectionchange"&&(LS.has(t)||ph(t,!1,n),ph(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Cl]||(e[Cl]=!0,ph("selectionchange",!1,e))}}function Nx(n,e,t,i){switch(gx(e)){case 1:var r=XM;break;case 4:r=$M;break;default:r=Ep}t=r.bind(null,e,t,n),r=void 0,!Of||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function mh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ys(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}nx(function(){var u=s,c=yp(t),d=[];e:{var h=Lx.get(n);if(h!==void 0){var p=Ap,m=n;switch(n){case"keypress":if(Cu(t)===0)break e;case"keydown":case"keyup":p=aS;break;case"focusin":m="focus",p=lh;break;case"focusout":m="blur",p=lh;break;case"beforeblur":case"afterblur":p=lh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=e0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=KM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=cS;break;case bx:case Rx:case Cx:p=QM;break;case Px:p=fS;break;case"scroll":p=qM;break;case"wheel":p=pS;break;case"copy":case"cut":case"paste":p=eS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=n0}var M=(e&4)!==0,v=!M&&n==="scroll",f=M?h!==null?h+"Capture":null:h;M=[];for(var g=u,_;g!==null;){_=g;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,f!==null&&(y=Va(g,f),y!=null&&M.push(Za(g,y,_)))),v)break;g=g.return}0<M.length&&(h=new p(h,m,null,t,c),d.push({event:h,listeners:M}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==Uf&&(m=t.relatedTarget||t.fromElement)&&(ys(m)||m[wr]))break e;if((p||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=u,m=m?ys(m):null,m!==null&&(v=zs(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=u),p!==m)){if(M=e0,y="onMouseLeave",f="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(M=n0,y="onPointerLeave",f="onPointerEnter",g="pointer"),v=p==null?h:mo(p),_=m==null?h:mo(m),h=new M(y,g+"leave",p,t,c),h.target=v,h.relatedTarget=_,y=null,ys(c)===u&&(M=new M(f,g+"enter",m,t,c),M.target=_,M.relatedTarget=v,y=M),v=y,p&&m)t:{for(M=p,f=m,g=0,_=M;_;_=Vs(_))g++;for(_=0,y=f;y;y=Vs(y))_++;for(;0<g-_;)M=Vs(M),g--;for(;0<_-g;)f=Vs(f),_--;for(;g--;){if(M===f||f!==null&&M===f.alternate)break t;M=Vs(M),f=Vs(f)}M=null}else M=null;p!==null&&d0(d,h,p,M,!1),m!==null&&v!==null&&d0(d,v,m,M,!0)}}e:{if(h=u?mo(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var S=MS;else if(s0(h))if(Sx)S=TS;else{S=wS;var A=SS}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(S=ES);if(S&&(S=S(n,u))){Mx(d,S,t,c);break e}A&&A(n,h,u),n==="focusout"&&(A=h._wrapperState)&&A.controlled&&h.type==="number"&&Pf(h,"number",h.value)}switch(A=u?mo(u):window,n){case"focusin":(s0(A)||A.contentEditable==="true")&&(fo=A,Gf=u,Ia=null);break;case"focusout":Ia=Gf=fo=null;break;case"mousedown":Vf=!0;break;case"contextmenu":case"mouseup":case"dragend":Vf=!1,c0(d,t,c);break;case"selectionchange":if(RS)break;case"keydown":case"keyup":c0(d,t,c)}var x;if(Rp)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else ho?_x(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(xx&&t.locale!=="ko"&&(ho||w!=="onCompositionStart"?w==="onCompositionEnd"&&ho&&(x=vx()):(Vr=c,Tp="value"in Vr?Vr.value:Vr.textContent,ho=!0)),A=tc(u,w),0<A.length&&(w=new t0(w,n,null,t,c),d.push({event:w,listeners:A}),x?w.data=x:(x=yx(t),x!==null&&(w.data=x)))),(x=gS?vS(n,t):xS(n,t))&&(u=tc(u,"onBeforeInput"),0<u.length&&(c=new t0("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=x))}Ix(d,e)})}function Za(n,e,t){return{instance:n,listener:e,currentTarget:t}}function tc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Va(n,t),s!=null&&i.unshift(Za(n,s,r)),s=Va(n,e),s!=null&&i.push(Za(n,s,r))),n=n.return}return i}function Vs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function d0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Va(t,s),l!=null&&o.unshift(Za(t,l,a))):r||(l=Va(t,s),l!=null&&o.push(Za(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var IS=/\r\n?/g,NS=/\u0000|\uFFFD/g;function p0(n){return(typeof n=="string"?n:""+n).replace(IS,`
`).replace(NS,"")}function Pl(n,e,t){if(e=p0(e),p0(n)!==e&&t)throw Error(Re(425))}function nc(){}var Wf=null,Xf=null;function $f(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var qf=typeof setTimeout=="function"?setTimeout:void 0,DS=typeof clearTimeout=="function"?clearTimeout:void 0,m0=typeof Promise=="function"?Promise:void 0,US=typeof queueMicrotask=="function"?queueMicrotask:typeof m0<"u"?function(n){return m0.resolve(null).then(n).catch(FS)}:qf;function FS(n){setTimeout(function(){throw n})}function gh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),$a(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);$a(e)}function Jr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function g0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var qo=Math.random().toString(36).slice(2),Ji="__reactFiber$"+qo,Ja="__reactProps$"+qo,wr="__reactContainer$"+qo,Yf="__reactEvents$"+qo,OS="__reactListeners$"+qo,zS="__reactHandles$"+qo;function ys(n){var e=n[Ji];if(e)return e;for(var t=n.parentNode;t;){if(e=t[wr]||t[Ji]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=g0(n);n!==null;){if(t=n[Ji])return t;n=g0(n)}return e}n=t,t=n.parentNode}return null}function vl(n){return n=n[Ji]||n[wr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function mo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Re(33))}function Oc(n){return n[Ja]||null}var Kf=[],go=-1;function os(n){return{current:n}}function Zt(n){0>go||(n.current=Kf[go],Kf[go]=null,go--)}function $t(n,e){go++,Kf[go]=n.current,n.current=e}var is={},Hn=os(is),ai=os(!1),Rs=is;function Io(n,e){var t=n.type.contextTypes;if(!t)return is;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function li(n){return n=n.childContextTypes,n!=null}function ic(){Zt(ai),Zt(Hn)}function v0(n,e,t){if(Hn.current!==is)throw Error(Re(168));$t(Hn,e),$t(ai,t)}function Dx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Re(108,SM(n)||"Unknown",r));return an({},t,i)}function rc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||is,Rs=Hn.current,$t(Hn,n),$t(ai,ai.current),!0}function x0(n,e,t){var i=n.stateNode;if(!i)throw Error(Re(169));t?(n=Dx(n,e,Rs),i.__reactInternalMemoizedMergedChildContext=n,Zt(ai),Zt(Hn),$t(Hn,n)):Zt(ai),$t(ai,t)}var fr=null,zc=!1,vh=!1;function Ux(n){fr===null?fr=[n]:fr.push(n)}function kS(n){zc=!0,Ux(n)}function as(){if(!vh&&fr!==null){vh=!0;var n=0,e=Ot;try{var t=fr;for(Ot=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}fr=null,zc=!1}catch(r){throw fr!==null&&(fr=fr.slice(n+1)),ox(Mp,as),r}finally{Ot=e,vh=!1}}return null}var vo=[],xo=0,sc=null,oc=0,Si=[],wi=0,Cs=null,pr=1,mr="";function xs(n,e){vo[xo++]=oc,vo[xo++]=sc,sc=n,oc=e}function Fx(n,e,t){Si[wi++]=pr,Si[wi++]=mr,Si[wi++]=Cs,Cs=n;var i=pr;n=mr;var r=32-Gi(i)-1;i&=~(1<<r),t+=1;var s=32-Gi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,pr=1<<32-Gi(e)+r|t<<r|i,mr=s+n}else pr=1<<s|t<<r|i,mr=n}function Pp(n){n.return!==null&&(xs(n,1),Fx(n,1,0))}function Lp(n){for(;n===sc;)sc=vo[--xo],vo[xo]=null,oc=vo[--xo],vo[xo]=null;for(;n===Cs;)Cs=Si[--wi],Si[wi]=null,mr=Si[--wi],Si[wi]=null,pr=Si[--wi],Si[wi]=null}var gi=null,mi=null,Qt=!1,ki=null;function Ox(n,e){var t=Ti(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function _0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,gi=n,mi=Jr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,gi=n,mi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Cs!==null?{id:pr,overflow:mr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ti(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,gi=n,mi=null,!0):!1;default:return!1}}function Zf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Jf(n){if(Qt){var e=mi;if(e){var t=e;if(!_0(n,e)){if(Zf(n))throw Error(Re(418));e=Jr(t.nextSibling);var i=gi;e&&_0(n,e)?Ox(i,t):(n.flags=n.flags&-4097|2,Qt=!1,gi=n)}}else{if(Zf(n))throw Error(Re(418));n.flags=n.flags&-4097|2,Qt=!1,gi=n}}}function y0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;gi=n}function Ll(n){if(n!==gi)return!1;if(!Qt)return y0(n),Qt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!$f(n.type,n.memoizedProps)),e&&(e=mi)){if(Zf(n))throw zx(),Error(Re(418));for(;e;)Ox(n,e),e=Jr(e.nextSibling)}if(y0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Re(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){mi=Jr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}mi=null}}else mi=gi?Jr(n.stateNode.nextSibling):null;return!0}function zx(){for(var n=mi;n;)n=Jr(n.nextSibling)}function No(){mi=gi=null,Qt=!1}function Ip(n){ki===null?ki=[n]:ki.push(n)}var BS=Ar.ReactCurrentBatchConfig;function ta(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Re(309));var i=t.stateNode}if(!i)throw Error(Re(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Re(284));if(!t._owner)throw Error(Re(290,n))}return n}function Il(n,e){throw n=Object.prototype.toString.call(e),Error(Re(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function M0(n){var e=n._init;return e(n._payload)}function kx(n){function e(f,g){if(n){var _=f.deletions;_===null?(f.deletions=[g],f.flags|=16):_.push(g)}}function t(f,g){if(!n)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f,g){for(f=new Map;g!==null;)g.key!==null?f.set(g.key,g):f.set(g.index,g),g=g.sibling;return f}function r(f,g){return f=ts(f,g),f.index=0,f.sibling=null,f}function s(f,g,_){return f.index=_,n?(_=f.alternate,_!==null?(_=_.index,_<g?(f.flags|=2,g):_):(f.flags|=2,g)):(f.flags|=1048576,g)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,g,_,y){return g===null||g.tag!==6?(g=Eh(_,f.mode,y),g.return=f,g):(g=r(g,_),g.return=f,g)}function l(f,g,_,y){var S=_.type;return S===co?c(f,g,_.props.children,y,_.key):g!==null&&(g.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Or&&M0(S)===g.type)?(y=r(g,_.props),y.ref=ta(f,g,_),y.return=f,y):(y=Fu(_.type,_.key,_.props,null,f.mode,y),y.ref=ta(f,g,_),y.return=f,y)}function u(f,g,_,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=Th(_,f.mode,y),g.return=f,g):(g=r(g,_.children||[]),g.return=f,g)}function c(f,g,_,y,S){return g===null||g.tag!==7?(g=As(_,f.mode,y,S),g.return=f,g):(g=r(g,_),g.return=f,g)}function d(f,g,_){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Eh(""+g,f.mode,_),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ml:return _=Fu(g.type,g.key,g.props,null,f.mode,_),_.ref=ta(f,null,g),_.return=f,_;case uo:return g=Th(g,f.mode,_),g.return=f,g;case Or:var y=g._init;return d(f,y(g._payload),_)}if(_a(g)||Zo(g))return g=As(g,f.mode,_,null),g.return=f,g;Il(f,g)}return null}function h(f,g,_,y){var S=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return S!==null?null:a(f,g,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Ml:return _.key===S?l(f,g,_,y):null;case uo:return _.key===S?u(f,g,_,y):null;case Or:return S=_._init,h(f,g,S(_._payload),y)}if(_a(_)||Zo(_))return S!==null?null:c(f,g,_,y,null);Il(f,_)}return null}function p(f,g,_,y,S){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(_)||null,a(g,f,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ml:return f=f.get(y.key===null?_:y.key)||null,l(g,f,y,S);case uo:return f=f.get(y.key===null?_:y.key)||null,u(g,f,y,S);case Or:var A=y._init;return p(f,g,_,A(y._payload),S)}if(_a(y)||Zo(y))return f=f.get(_)||null,c(g,f,y,S,null);Il(g,y)}return null}function m(f,g,_,y){for(var S=null,A=null,x=g,w=g=0,L=null;x!==null&&w<_.length;w++){x.index>w?(L=x,x=null):L=x.sibling;var R=h(f,x,_[w],y);if(R===null){x===null&&(x=L);break}n&&x&&R.alternate===null&&e(f,x),g=s(R,g,w),A===null?S=R:A.sibling=R,A=R,x=L}if(w===_.length)return t(f,x),Qt&&xs(f,w),S;if(x===null){for(;w<_.length;w++)x=d(f,_[w],y),x!==null&&(g=s(x,g,w),A===null?S=x:A.sibling=x,A=x);return Qt&&xs(f,w),S}for(x=i(f,x);w<_.length;w++)L=p(x,f,w,_[w],y),L!==null&&(n&&L.alternate!==null&&x.delete(L.key===null?w:L.key),g=s(L,g,w),A===null?S=L:A.sibling=L,A=L);return n&&x.forEach(function(I){return e(f,I)}),Qt&&xs(f,w),S}function M(f,g,_,y){var S=Zo(_);if(typeof S!="function")throw Error(Re(150));if(_=S.call(_),_==null)throw Error(Re(151));for(var A=S=null,x=g,w=g=0,L=null,R=_.next();x!==null&&!R.done;w++,R=_.next()){x.index>w?(L=x,x=null):L=x.sibling;var I=h(f,x,R.value,y);if(I===null){x===null&&(x=L);break}n&&x&&I.alternate===null&&e(f,x),g=s(I,g,w),A===null?S=I:A.sibling=I,A=I,x=L}if(R.done)return t(f,x),Qt&&xs(f,w),S;if(x===null){for(;!R.done;w++,R=_.next())R=d(f,R.value,y),R!==null&&(g=s(R,g,w),A===null?S=R:A.sibling=R,A=R);return Qt&&xs(f,w),S}for(x=i(f,x);!R.done;w++,R=_.next())R=p(x,f,w,R.value,y),R!==null&&(n&&R.alternate!==null&&x.delete(R.key===null?w:R.key),g=s(R,g,w),A===null?S=R:A.sibling=R,A=R);return n&&x.forEach(function(B){return e(f,B)}),Qt&&xs(f,w),S}function v(f,g,_,y){if(typeof _=="object"&&_!==null&&_.type===co&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Ml:e:{for(var S=_.key,A=g;A!==null;){if(A.key===S){if(S=_.type,S===co){if(A.tag===7){t(f,A.sibling),g=r(A,_.props.children),g.return=f,f=g;break e}}else if(A.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===Or&&M0(S)===A.type){t(f,A.sibling),g=r(A,_.props),g.ref=ta(f,A,_),g.return=f,f=g;break e}t(f,A);break}else e(f,A);A=A.sibling}_.type===co?(g=As(_.props.children,f.mode,y,_.key),g.return=f,f=g):(y=Fu(_.type,_.key,_.props,null,f.mode,y),y.ref=ta(f,g,_),y.return=f,f=y)}return o(f);case uo:e:{for(A=_.key;g!==null;){if(g.key===A)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){t(f,g.sibling),g=r(g,_.children||[]),g.return=f,f=g;break e}else{t(f,g);break}else e(f,g);g=g.sibling}g=Th(_,f.mode,y),g.return=f,f=g}return o(f);case Or:return A=_._init,v(f,g,A(_._payload),y)}if(_a(_))return m(f,g,_,y);if(Zo(_))return M(f,g,_,y);Il(f,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,g!==null&&g.tag===6?(t(f,g.sibling),g=r(g,_),g.return=f,f=g):(t(f,g),g=Eh(_,f.mode,y),g.return=f,f=g),o(f)):t(f,g)}return v}var Do=kx(!0),Bx=kx(!1),ac=os(null),lc=null,_o=null,Np=null;function Dp(){Np=_o=lc=null}function Up(n){var e=ac.current;Zt(ac),n._currentValue=e}function Qf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ro(n,e){lc=n,Np=_o=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(si=!0),n.firstContext=null)}function Ci(n){var e=n._currentValue;if(Np!==n)if(n={context:n,memoizedValue:e,next:null},_o===null){if(lc===null)throw Error(Re(308));_o=n,lc.dependencies={lanes:0,firstContext:n}}else _o=_o.next=n;return e}var Ms=null;function Fp(n){Ms===null?Ms=[n]:Ms.push(n)}function Hx(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Fp(e)):(t.next=r.next,r.next=t),e.interleaved=t,Er(n,i)}function Er(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var zr=!1;function Op(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function xr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Qr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Er(n,t)}return r=i.interleaved,r===null?(e.next=e,Fp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Er(n,t)}function Pu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Sp(n,t)}}function S0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function uc(n,e,t,i){var r=n.updateQueue;zr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,M=a;switch(h=e,p=t,M.tag){case 1:if(m=M.payload,typeof m=="function"){d=m.call(p,d,h);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=M.payload,h=typeof m=="function"?m.call(p,d,h):m,h==null)break e;d=an({},d,h);break e;case 2:zr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=d):c=c.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ls|=o,n.lanes=o,n.memoizedState=d}}function w0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Re(191,r));r.call(i)}}}var xl={},er=os(xl),Qa=os(xl),ja=os(xl);function Ss(n){if(n===xl)throw Error(Re(174));return n}function zp(n,e){switch($t(ja,e),$t(Qa,n),$t(er,xl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:If(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=If(e,n)}Zt(er),$t(er,e)}function Uo(){Zt(er),Zt(Qa),Zt(ja)}function Vx(n){Ss(ja.current);var e=Ss(er.current),t=If(e,n.type);e!==t&&($t(Qa,n),$t(er,t))}function kp(n){Qa.current===n&&(Zt(er),Zt(Qa))}var tn=os(0);function cc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xh=[];function Bp(){for(var n=0;n<xh.length;n++)xh[n]._workInProgressVersionPrimary=null;xh.length=0}var Lu=Ar.ReactCurrentDispatcher,_h=Ar.ReactCurrentBatchConfig,Ps=0,sn=null,vn=null,En=null,hc=!1,Na=!1,el=0,HS=0;function Dn(){throw Error(Re(321))}function Hp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Wi(n[t],e[t]))return!1;return!0}function Gp(n,e,t,i,r,s){if(Ps=s,sn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Lu.current=n===null||n.memoizedState===null?XS:$S,n=t(i,r),Na){s=0;do{if(Na=!1,el=0,25<=s)throw Error(Re(301));s+=1,En=vn=null,e.updateQueue=null,Lu.current=qS,n=t(i,r)}while(Na)}if(Lu.current=fc,e=vn!==null&&vn.next!==null,Ps=0,En=vn=sn=null,hc=!1,e)throw Error(Re(300));return n}function Vp(){var n=el!==0;return el=0,n}function Ki(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?sn.memoizedState=En=n:En=En.next=n,En}function Pi(){if(vn===null){var n=sn.alternate;n=n!==null?n.memoizedState:null}else n=vn.next;var e=En===null?sn.memoizedState:En.next;if(e!==null)En=e,vn=n;else{if(n===null)throw Error(Re(310));vn=n,n={memoizedState:vn.memoizedState,baseState:vn.baseState,baseQueue:vn.baseQueue,queue:vn.queue,next:null},En===null?sn.memoizedState=En=n:En=En.next=n}return En}function tl(n,e){return typeof e=="function"?e(n):e}function yh(n){var e=Pi(),t=e.queue;if(t===null)throw Error(Re(311));t.lastRenderedReducer=n;var i=vn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Ps&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,sn.lanes|=c,Ls|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Wi(i,e.memoizedState)||(si=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,sn.lanes|=s,Ls|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Mh(n){var e=Pi(),t=e.queue;if(t===null)throw Error(Re(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Wi(s,e.memoizedState)||(si=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Wx(){}function Xx(n,e){var t=sn,i=Pi(),r=e(),s=!Wi(i.memoizedState,r);if(s&&(i.memoizedState=r,si=!0),i=i.queue,Wp(Yx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||En!==null&&En.memoizedState.tag&1){if(t.flags|=2048,nl(9,qx.bind(null,t,i,r,e),void 0,null),Tn===null)throw Error(Re(349));Ps&30||$x(t,e,r)}return r}function $x(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=sn.updateQueue,e===null?(e={lastEffect:null,stores:null},sn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function qx(n,e,t,i){e.value=t,e.getSnapshot=i,Kx(e)&&Zx(n)}function Yx(n,e,t){return t(function(){Kx(e)&&Zx(n)})}function Kx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Wi(n,t)}catch{return!0}}function Zx(n){var e=Er(n,1);e!==null&&Vi(e,n,1,-1)}function E0(n){var e=Ki();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:tl,lastRenderedState:n},e.queue=n,n=n.dispatch=WS.bind(null,sn,n),[e.memoizedState,n]}function nl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=sn.updateQueue,e===null?(e={lastEffect:null,stores:null},sn.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Jx(){return Pi().memoizedState}function Iu(n,e,t,i){var r=Ki();sn.flags|=n,r.memoizedState=nl(1|e,t,void 0,i===void 0?null:i)}function kc(n,e,t,i){var r=Pi();i=i===void 0?null:i;var s=void 0;if(vn!==null){var o=vn.memoizedState;if(s=o.destroy,i!==null&&Hp(i,o.deps)){r.memoizedState=nl(e,t,s,i);return}}sn.flags|=n,r.memoizedState=nl(1|e,t,s,i)}function T0(n,e){return Iu(8390656,8,n,e)}function Wp(n,e){return kc(2048,8,n,e)}function Qx(n,e){return kc(4,2,n,e)}function jx(n,e){return kc(4,4,n,e)}function e_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function t_(n,e,t){return t=t!=null?t.concat([n]):null,kc(4,4,e_.bind(null,e,n),t)}function Xp(){}function n_(n,e){var t=Pi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Hp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function i_(n,e){var t=Pi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Hp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function r_(n,e,t){return Ps&21?(Wi(t,e)||(t=ux(),sn.lanes|=t,Ls|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,si=!0),n.memoizedState=t)}function GS(n,e){var t=Ot;Ot=t!==0&&4>t?t:4,n(!0);var i=_h.transition;_h.transition={};try{n(!1),e()}finally{Ot=t,_h.transition=i}}function s_(){return Pi().memoizedState}function VS(n,e,t){var i=es(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},o_(n))a_(e,t);else if(t=Hx(n,e,t,i),t!==null){var r=Zn();Vi(t,n,i,r),l_(t,e,i)}}function WS(n,e,t){var i=es(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(o_(n))a_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Wi(a,o)){var l=e.interleaved;l===null?(r.next=r,Fp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Hx(n,e,r,i),t!==null&&(r=Zn(),Vi(t,n,i,r),l_(t,e,i))}}function o_(n){var e=n.alternate;return n===sn||e!==null&&e===sn}function a_(n,e){Na=hc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function l_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Sp(n,t)}}var fc={readContext:Ci,useCallback:Dn,useContext:Dn,useEffect:Dn,useImperativeHandle:Dn,useInsertionEffect:Dn,useLayoutEffect:Dn,useMemo:Dn,useReducer:Dn,useRef:Dn,useState:Dn,useDebugValue:Dn,useDeferredValue:Dn,useTransition:Dn,useMutableSource:Dn,useSyncExternalStore:Dn,useId:Dn,unstable_isNewReconciler:!1},XS={readContext:Ci,useCallback:function(n,e){return Ki().memoizedState=[n,e===void 0?null:e],n},useContext:Ci,useEffect:T0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Iu(4194308,4,e_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Iu(4194308,4,n,e)},useInsertionEffect:function(n,e){return Iu(4,2,n,e)},useMemo:function(n,e){var t=Ki();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Ki();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=VS.bind(null,sn,n),[i.memoizedState,n]},useRef:function(n){var e=Ki();return n={current:n},e.memoizedState=n},useState:E0,useDebugValue:Xp,useDeferredValue:function(n){return Ki().memoizedState=n},useTransition:function(){var n=E0(!1),e=n[0];return n=GS.bind(null,n[1]),Ki().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=sn,r=Ki();if(Qt){if(t===void 0)throw Error(Re(407));t=t()}else{if(t=e(),Tn===null)throw Error(Re(349));Ps&30||$x(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,T0(Yx.bind(null,i,s,n),[n]),i.flags|=2048,nl(9,qx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Ki(),e=Tn.identifierPrefix;if(Qt){var t=mr,i=pr;t=(i&~(1<<32-Gi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=el++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=HS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},$S={readContext:Ci,useCallback:n_,useContext:Ci,useEffect:Wp,useImperativeHandle:t_,useInsertionEffect:Qx,useLayoutEffect:jx,useMemo:i_,useReducer:yh,useRef:Jx,useState:function(){return yh(tl)},useDebugValue:Xp,useDeferredValue:function(n){var e=Pi();return r_(e,vn.memoizedState,n)},useTransition:function(){var n=yh(tl)[0],e=Pi().memoizedState;return[n,e]},useMutableSource:Wx,useSyncExternalStore:Xx,useId:s_,unstable_isNewReconciler:!1},qS={readContext:Ci,useCallback:n_,useContext:Ci,useEffect:Wp,useImperativeHandle:t_,useInsertionEffect:Qx,useLayoutEffect:jx,useMemo:i_,useReducer:Mh,useRef:Jx,useState:function(){return Mh(tl)},useDebugValue:Xp,useDeferredValue:function(n){var e=Pi();return vn===null?e.memoizedState=n:r_(e,vn.memoizedState,n)},useTransition:function(){var n=Mh(tl)[0],e=Pi().memoizedState;return[n,e]},useMutableSource:Wx,useSyncExternalStore:Xx,useId:s_,unstable_isNewReconciler:!1};function Oi(n,e){if(n&&n.defaultProps){e=an({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function jf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:an({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Bc={isMounted:function(n){return(n=n._reactInternals)?zs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Zn(),r=es(n),s=xr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Qr(n,s,r),e!==null&&(Vi(e,n,r,i),Pu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Zn(),r=es(n),s=xr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Qr(n,s,r),e!==null&&(Vi(e,n,r,i),Pu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Zn(),i=es(n),r=xr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Qr(n,r,i),e!==null&&(Vi(e,n,i,t),Pu(e,n,i))}};function A0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ya(t,i)||!Ya(r,s):!0}function u_(n,e,t){var i=!1,r=is,s=e.contextType;return typeof s=="object"&&s!==null?s=Ci(s):(r=li(e)?Rs:Hn.current,i=e.contextTypes,s=(i=i!=null)?Io(n,r):is),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Bc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function b0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Bc.enqueueReplaceState(e,e.state,null)}function ed(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Op(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ci(s):(s=li(e)?Rs:Hn.current,r.context=Io(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(jf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Bc.enqueueReplaceState(r,r.state,null),uc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Fo(n,e){try{var t="",i=e;do t+=MM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Sh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function td(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var YS=typeof WeakMap=="function"?WeakMap:Map;function c_(n,e,t){t=xr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){pc||(pc=!0,hd=i),td(n,e)},t}function h_(n,e,t){t=xr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){td(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){td(n,e),typeof i!="function"&&(jr===null?jr=new Set([this]):jr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function R0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new YS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=l1.bind(null,n,e,t),e.then(n,n))}function C0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function P0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=xr(-1,1),e.tag=2,Qr(t,e,1))),t.lanes|=1),n)}var KS=Ar.ReactCurrentOwner,si=!1;function qn(n,e,t,i){e.child=n===null?Bx(e,null,t,i):Do(e,n.child,t,i)}function L0(n,e,t,i,r){t=t.render;var s=e.ref;return Ro(e,r),i=Gp(n,e,t,i,s,r),t=Vp(),n!==null&&!si?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Tr(n,e,r)):(Qt&&t&&Pp(e),e.flags|=1,qn(n,e,i,r),e.child)}function I0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!jp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,f_(n,e,s,i,r)):(n=Fu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ya,t(o,i)&&n.ref===e.ref)return Tr(n,e,r)}return e.flags|=1,n=ts(s,i),n.ref=e.ref,n.return=e,e.child=n}function f_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ya(s,i)&&n.ref===e.ref)if(si=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(si=!0);else return e.lanes=n.lanes,Tr(n,e,r)}return nd(n,e,t,i,r)}function d_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},$t(Mo,di),di|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,$t(Mo,di),di|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,$t(Mo,di),di|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,$t(Mo,di),di|=i;return qn(n,e,r,t),e.child}function p_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function nd(n,e,t,i,r){var s=li(t)?Rs:Hn.current;return s=Io(e,s),Ro(e,r),t=Gp(n,e,t,i,s,r),i=Vp(),n!==null&&!si?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Tr(n,e,r)):(Qt&&i&&Pp(e),e.flags|=1,qn(n,e,t,r),e.child)}function N0(n,e,t,i,r){if(li(t)){var s=!0;rc(e)}else s=!1;if(Ro(e,r),e.stateNode===null)Nu(n,e),u_(e,t,i),ed(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=Ci(u):(u=li(t)?Rs:Hn.current,u=Io(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&b0(e,o,i,u),zr=!1;var h=e.memoizedState;o.state=h,uc(e,i,o,r),l=e.memoizedState,a!==i||h!==l||ai.current||zr?(typeof c=="function"&&(jf(e,t,c,i),l=e.memoizedState),(a=zr||A0(e,t,a,i,h,l,u))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Gx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Oi(e.type,a),o.props=u,d=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ci(l):(l=li(t)?Rs:Hn.current,l=Io(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||h!==l)&&b0(e,o,i,l),zr=!1,h=e.memoizedState,o.state=h,uc(e,i,o,r);var m=e.memoizedState;a!==d||h!==m||ai.current||zr?(typeof p=="function"&&(jf(e,t,p,i),m=e.memoizedState),(u=zr||A0(e,t,u,i,h,m,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return id(n,e,t,i,s,r)}function id(n,e,t,i,r,s){p_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&x0(e,t,!1),Tr(n,e,s);i=e.stateNode,KS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Do(e,n.child,null,s),e.child=Do(e,null,a,s)):qn(n,e,a,s),e.memoizedState=i.state,r&&x0(e,t,!0),e.child}function m_(n){var e=n.stateNode;e.pendingContext?v0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&v0(n,e.context,!1),zp(n,e.containerInfo)}function D0(n,e,t,i,r){return No(),Ip(r),e.flags|=256,qn(n,e,t,i),e.child}var rd={dehydrated:null,treeContext:null,retryLane:0};function sd(n){return{baseLanes:n,cachePool:null,transitions:null}}function g_(n,e,t){var i=e.pendingProps,r=tn.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),$t(tn,r&1),n===null)return Jf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Vc(o,i,0,null),n=As(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=sd(t),e.memoizedState=rd,n):$p(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return ZS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=ts(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=ts(a,s):(s=As(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?sd(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=rd,i}return s=n.child,n=s.sibling,i=ts(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function $p(n,e){return e=Vc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Nl(n,e,t,i){return i!==null&&Ip(i),Do(e,n.child,null,t),n=$p(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function ZS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Sh(Error(Re(422))),Nl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Vc({mode:"visible",children:i.children},r,0,null),s=As(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Do(e,n.child,null,o),e.child.memoizedState=sd(o),e.memoizedState=rd,s);if(!(e.mode&1))return Nl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Re(419)),i=Sh(s,i,void 0),Nl(n,e,o,i)}if(a=(o&n.childLanes)!==0,si||a){if(i=Tn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Er(n,r),Vi(i,n,r,-1))}return Qp(),i=Sh(Error(Re(421))),Nl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=u1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,mi=Jr(r.nextSibling),gi=e,Qt=!0,ki=null,n!==null&&(Si[wi++]=pr,Si[wi++]=mr,Si[wi++]=Cs,pr=n.id,mr=n.overflow,Cs=e),e=$p(e,i.children),e.flags|=4096,e)}function U0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Qf(n.return,e,t)}function wh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function v_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(qn(n,e,i.children,t),i=tn.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&U0(n,t,e);else if(n.tag===19)U0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if($t(tn,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&cc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),wh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&cc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}wh(e,!0,t,null,s);break;case"together":wh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Nu(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Tr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ls|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Re(153));if(e.child!==null){for(n=e.child,t=ts(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ts(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function JS(n,e,t){switch(e.tag){case 3:m_(e),No();break;case 5:Vx(e);break;case 1:li(e.type)&&rc(e);break;case 4:zp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;$t(ac,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?($t(tn,tn.current&1),e.flags|=128,null):t&e.child.childLanes?g_(n,e,t):($t(tn,tn.current&1),n=Tr(n,e,t),n!==null?n.sibling:null);$t(tn,tn.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return v_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),$t(tn,tn.current),i)break;return null;case 22:case 23:return e.lanes=0,d_(n,e,t)}return Tr(n,e,t)}var x_,od,__,y_;x_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};od=function(){};__=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Ss(er.current);var s=null;switch(t){case"input":r=Rf(n,r),i=Rf(n,i),s=[];break;case"select":r=an({},r,{value:void 0}),i=an({},i,{value:void 0}),s=[];break;case"textarea":r=Lf(n,r),i=Lf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=nc)}Nf(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ha.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ha.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&qt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};y_=function(n,e,t,i){t!==i&&(e.flags|=4)};function na(n,e){if(!Qt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Un(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function QS(n,e,t){var i=e.pendingProps;switch(Lp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(e),null;case 1:return li(e.type)&&ic(),Un(e),null;case 3:return i=e.stateNode,Uo(),Zt(ai),Zt(Hn),Bp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Ll(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ki!==null&&(pd(ki),ki=null))),od(n,e),Un(e),null;case 5:kp(e);var r=Ss(ja.current);if(t=e.type,n!==null&&e.stateNode!=null)__(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Re(166));return Un(e),null}if(n=Ss(er.current),Ll(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ji]=e,i[Ja]=s,n=(e.mode&1)!==0,t){case"dialog":qt("cancel",i),qt("close",i);break;case"iframe":case"object":case"embed":qt("load",i);break;case"video":case"audio":for(r=0;r<Ma.length;r++)qt(Ma[r],i);break;case"source":qt("error",i);break;case"img":case"image":case"link":qt("error",i),qt("load",i);break;case"details":qt("toggle",i);break;case"input":Wm(i,s),qt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},qt("invalid",i);break;case"textarea":$m(i,s),qt("invalid",i)}Nf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Pl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Pl(i.textContent,a,n),r=["children",""+a]):Ha.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&qt("scroll",i)}switch(t){case"input":Sl(i),Xm(i,s,!0);break;case"textarea":Sl(i),qm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=nc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Yv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ji]=e,n[Ja]=i,x_(n,e,!1,!1),e.stateNode=n;e:{switch(o=Df(t,i),t){case"dialog":qt("cancel",n),qt("close",n),r=i;break;case"iframe":case"object":case"embed":qt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ma.length;r++)qt(Ma[r],n);r=i;break;case"source":qt("error",n),r=i;break;case"img":case"image":case"link":qt("error",n),qt("load",n),r=i;break;case"details":qt("toggle",n),r=i;break;case"input":Wm(n,i),r=Rf(n,i),qt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=an({},i,{value:void 0}),qt("invalid",n);break;case"textarea":$m(n,i),r=Lf(n,i),qt("invalid",n);break;default:r=i}Nf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Jv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Kv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ga(n,l):typeof l=="number"&&Ga(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ha.hasOwnProperty(s)?l!=null&&s==="onScroll"&&qt("scroll",n):l!=null&&gp(n,s,l,o))}switch(t){case"input":Sl(n),Xm(n,i,!1);break;case"textarea":Sl(n),qm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+ns(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Eo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Eo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=nc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Un(e),null;case 6:if(n&&e.stateNode!=null)y_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Re(166));if(t=Ss(ja.current),Ss(er.current),Ll(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ji]=e,(s=i.nodeValue!==t)&&(n=gi,n!==null))switch(n.tag){case 3:Pl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Pl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ji]=e,e.stateNode=i}return Un(e),null;case 13:if(Zt(tn),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Qt&&mi!==null&&e.mode&1&&!(e.flags&128))zx(),No(),e.flags|=98560,s=!1;else if(s=Ll(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Re(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Re(317));s[Ji]=e}else No(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Un(e),s=!1}else ki!==null&&(pd(ki),ki=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||tn.current&1?xn===0&&(xn=3):Qp())),e.updateQueue!==null&&(e.flags|=4),Un(e),null);case 4:return Uo(),od(n,e),n===null&&Ka(e.stateNode.containerInfo),Un(e),null;case 10:return Up(e.type._context),Un(e),null;case 17:return li(e.type)&&ic(),Un(e),null;case 19:if(Zt(tn),s=e.memoizedState,s===null)return Un(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)na(s,!1);else{if(xn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=cc(n),o!==null){for(e.flags|=128,na(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return $t(tn,tn.current&1|2),e.child}n=n.sibling}s.tail!==null&&cn()>Oo&&(e.flags|=128,i=!0,na(s,!1),e.lanes=4194304)}else{if(!i)if(n=cc(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),na(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Qt)return Un(e),null}else 2*cn()-s.renderingStartTime>Oo&&t!==1073741824&&(e.flags|=128,i=!0,na(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=cn(),e.sibling=null,t=tn.current,$t(tn,i?t&1|2:t&1),e):(Un(e),null);case 22:case 23:return Jp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?di&1073741824&&(Un(e),e.subtreeFlags&6&&(e.flags|=8192)):Un(e),null;case 24:return null;case 25:return null}throw Error(Re(156,e.tag))}function jS(n,e){switch(Lp(e),e.tag){case 1:return li(e.type)&&ic(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Uo(),Zt(ai),Zt(Hn),Bp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return kp(e),null;case 13:if(Zt(tn),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Re(340));No()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Zt(tn),null;case 4:return Uo(),null;case 10:return Up(e.type._context),null;case 22:case 23:return Jp(),null;case 24:return null;default:return null}}var Dl=!1,zn=!1,e1=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function yo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){un(n,e,i)}else t.current=null}function ad(n,e,t){try{t()}catch(i){un(n,e,i)}}var F0=!1;function t1(n,e){if(Wf=ju,n=Tx(),Cp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,d=n,h=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Xf={focusedElem:n,selectionRange:t},ju=!1,Xe=e;Xe!==null;)if(e=Xe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Xe=n;else for(;Xe!==null;){e=Xe;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var M=m.memoizedProps,v=m.memoizedState,f=e.stateNode,g=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:Oi(e.type,M),v);f.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Re(163))}}catch(y){un(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Xe=n;break}Xe=e.return}return m=F0,F0=!1,m}function Da(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&ad(e,t,s)}r=r.next}while(r!==i)}}function Hc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function ld(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function M_(n){var e=n.alternate;e!==null&&(n.alternate=null,M_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ji],delete e[Ja],delete e[Yf],delete e[OS],delete e[zS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function S_(n){return n.tag===5||n.tag===3||n.tag===4}function O0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||S_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ud(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=nc));else if(i!==4&&(n=n.child,n!==null))for(ud(n,e,t),n=n.sibling;n!==null;)ud(n,e,t),n=n.sibling}function cd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(cd(n,e,t),n=n.sibling;n!==null;)cd(n,e,t),n=n.sibling}var Rn=null,zi=!1;function Cr(n,e,t){for(t=t.child;t!==null;)w_(n,e,t),t=t.sibling}function w_(n,e,t){if(ji&&typeof ji.onCommitFiberUnmount=="function")try{ji.onCommitFiberUnmount(Nc,t)}catch{}switch(t.tag){case 5:zn||yo(t,e);case 6:var i=Rn,r=zi;Rn=null,Cr(n,e,t),Rn=i,zi=r,Rn!==null&&(zi?(n=Rn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Rn.removeChild(t.stateNode));break;case 18:Rn!==null&&(zi?(n=Rn,t=t.stateNode,n.nodeType===8?gh(n.parentNode,t):n.nodeType===1&&gh(n,t),$a(n)):gh(Rn,t.stateNode));break;case 4:i=Rn,r=zi,Rn=t.stateNode.containerInfo,zi=!0,Cr(n,e,t),Rn=i,zi=r;break;case 0:case 11:case 14:case 15:if(!zn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&ad(t,e,o),r=r.next}while(r!==i)}Cr(n,e,t);break;case 1:if(!zn&&(yo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){un(t,e,a)}Cr(n,e,t);break;case 21:Cr(n,e,t);break;case 22:t.mode&1?(zn=(i=zn)||t.memoizedState!==null,Cr(n,e,t),zn=i):Cr(n,e,t);break;default:Cr(n,e,t)}}function z0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new e1),e.forEach(function(i){var r=c1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ii(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Rn=a.stateNode,zi=!1;break e;case 3:Rn=a.stateNode.containerInfo,zi=!0;break e;case 4:Rn=a.stateNode.containerInfo,zi=!0;break e}a=a.return}if(Rn===null)throw Error(Re(160));w_(s,o,r),Rn=null,zi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){un(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)E_(e,n),e=e.sibling}function E_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ii(e,n),$i(n),i&4){try{Da(3,n,n.return),Hc(3,n)}catch(M){un(n,n.return,M)}try{Da(5,n,n.return)}catch(M){un(n,n.return,M)}}break;case 1:Ii(e,n),$i(n),i&512&&t!==null&&yo(t,t.return);break;case 5:if(Ii(e,n),$i(n),i&512&&t!==null&&yo(t,t.return),n.flags&32){var r=n.stateNode;try{Ga(r,"")}catch(M){un(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&$v(r,s),Df(a,o);var u=Df(a,s);for(o=0;o<l.length;o+=2){var c=l[o],d=l[o+1];c==="style"?Jv(r,d):c==="dangerouslySetInnerHTML"?Kv(r,d):c==="children"?Ga(r,d):gp(r,c,d,u)}switch(a){case"input":Cf(r,s);break;case"textarea":qv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Eo(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?Eo(r,!!s.multiple,s.defaultValue,!0):Eo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ja]=s}catch(M){un(n,n.return,M)}}break;case 6:if(Ii(e,n),$i(n),i&4){if(n.stateNode===null)throw Error(Re(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){un(n,n.return,M)}}break;case 3:if(Ii(e,n),$i(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{$a(e.containerInfo)}catch(M){un(n,n.return,M)}break;case 4:Ii(e,n),$i(n);break;case 13:Ii(e,n),$i(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Kp=cn())),i&4&&z0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(zn=(u=zn)||c,Ii(e,n),zn=u):Ii(e,n),$i(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Xe=n,c=n.child;c!==null;){for(d=Xe=c;Xe!==null;){switch(h=Xe,p=h.child,h.tag){case 0:case 11:case 14:case 15:Da(4,h,h.return);break;case 1:yo(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(M){un(i,t,M)}}break;case 5:yo(h,h.return);break;case 22:if(h.memoizedState!==null){B0(d);continue}}p!==null?(p.return=h,Xe=p):B0(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Zv("display",o))}catch(M){un(n,n.return,M)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(M){un(n,n.return,M)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Ii(e,n),$i(n),i&4&&z0(n);break;case 21:break;default:Ii(e,n),$i(n)}}function $i(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(S_(t)){var i=t;break e}t=t.return}throw Error(Re(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ga(r,""),i.flags&=-33);var s=O0(n);cd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=O0(n);ud(n,a,o);break;default:throw Error(Re(161))}}catch(l){un(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function n1(n,e,t){Xe=n,T_(n)}function T_(n,e,t){for(var i=(n.mode&1)!==0;Xe!==null;){var r=Xe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Dl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||zn;a=Dl;var u=zn;if(Dl=o,(zn=l)&&!u)for(Xe=r;Xe!==null;)o=Xe,l=o.child,o.tag===22&&o.memoizedState!==null?H0(r):l!==null?(l.return=o,Xe=l):H0(r);for(;s!==null;)Xe=s,T_(s),s=s.sibling;Xe=r,Dl=a,zn=u}k0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Xe=s):k0(n)}}function k0(n){for(;Xe!==null;){var e=Xe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:zn||Hc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!zn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Oi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&w0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}w0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&$a(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Re(163))}zn||e.flags&512&&ld(e)}catch(h){un(e,e.return,h)}}if(e===n){Xe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Xe=t;break}Xe=e.return}}function B0(n){for(;Xe!==null;){var e=Xe;if(e===n){Xe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Xe=t;break}Xe=e.return}}function H0(n){for(;Xe!==null;){var e=Xe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Hc(4,e)}catch(l){un(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){un(e,r,l)}}var s=e.return;try{ld(e)}catch(l){un(e,s,l)}break;case 5:var o=e.return;try{ld(e)}catch(l){un(e,o,l)}}}catch(l){un(e,e.return,l)}if(e===n){Xe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Xe=a;break}Xe=e.return}}var i1=Math.ceil,dc=Ar.ReactCurrentDispatcher,qp=Ar.ReactCurrentOwner,bi=Ar.ReactCurrentBatchConfig,Pt=0,Tn=null,pn=null,Ln=0,di=0,Mo=os(0),xn=0,il=null,Ls=0,Gc=0,Yp=0,Ua=null,ii=null,Kp=0,Oo=1/0,hr=null,pc=!1,hd=null,jr=null,Ul=!1,Wr=null,mc=0,Fa=0,fd=null,Du=-1,Uu=0;function Zn(){return Pt&6?cn():Du!==-1?Du:Du=cn()}function es(n){return n.mode&1?Pt&2&&Ln!==0?Ln&-Ln:BS.transition!==null?(Uu===0&&(Uu=ux()),Uu):(n=Ot,n!==0||(n=window.event,n=n===void 0?16:gx(n.type)),n):1}function Vi(n,e,t,i){if(50<Fa)throw Fa=0,fd=null,Error(Re(185));ml(n,t,i),(!(Pt&2)||n!==Tn)&&(n===Tn&&(!(Pt&2)&&(Gc|=t),xn===4&&Hr(n,Ln)),ui(n,i),t===1&&Pt===0&&!(e.mode&1)&&(Oo=cn()+500,zc&&as()))}function ui(n,e){var t=n.callbackNode;BM(n,e);var i=Qu(n,n===Tn?Ln:0);if(i===0)t!==null&&Zm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Zm(t),e===1)n.tag===0?kS(G0.bind(null,n)):Ux(G0.bind(null,n)),US(function(){!(Pt&6)&&as()}),t=null;else{switch(cx(i)){case 1:t=Mp;break;case 4:t=ax;break;case 16:t=Ju;break;case 536870912:t=lx;break;default:t=Ju}t=N_(t,A_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function A_(n,e){if(Du=-1,Uu=0,Pt&6)throw Error(Re(327));var t=n.callbackNode;if(Co()&&n.callbackNode!==t)return null;var i=Qu(n,n===Tn?Ln:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=gc(n,i);else{e=i;var r=Pt;Pt|=2;var s=R_();(Tn!==n||Ln!==e)&&(hr=null,Oo=cn()+500,Ts(n,e));do try{o1();break}catch(a){b_(n,a)}while(!0);Dp(),dc.current=s,Pt=r,pn!==null?e=0:(Tn=null,Ln=0,e=xn)}if(e!==0){if(e===2&&(r=kf(n),r!==0&&(i=r,e=dd(n,r))),e===1)throw t=il,Ts(n,0),Hr(n,i),ui(n,cn()),t;if(e===6)Hr(n,i);else{if(r=n.current.alternate,!(i&30)&&!r1(r)&&(e=gc(n,i),e===2&&(s=kf(n),s!==0&&(i=s,e=dd(n,s))),e===1))throw t=il,Ts(n,0),Hr(n,i),ui(n,cn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Re(345));case 2:_s(n,ii,hr);break;case 3:if(Hr(n,i),(i&130023424)===i&&(e=Kp+500-cn(),10<e)){if(Qu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Zn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=qf(_s.bind(null,n,ii,hr),e);break}_s(n,ii,hr);break;case 4:if(Hr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Gi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=cn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*i1(i/1960))-i,10<i){n.timeoutHandle=qf(_s.bind(null,n,ii,hr),i);break}_s(n,ii,hr);break;case 5:_s(n,ii,hr);break;default:throw Error(Re(329))}}}return ui(n,cn()),n.callbackNode===t?A_.bind(null,n):null}function dd(n,e){var t=Ua;return n.current.memoizedState.isDehydrated&&(Ts(n,e).flags|=256),n=gc(n,e),n!==2&&(e=ii,ii=t,e!==null&&pd(e)),n}function pd(n){ii===null?ii=n:ii.push.apply(ii,n)}function r1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Wi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Hr(n,e){for(e&=~Yp,e&=~Gc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Gi(e),i=1<<t;n[t]=-1,e&=~i}}function G0(n){if(Pt&6)throw Error(Re(327));Co();var e=Qu(n,0);if(!(e&1))return ui(n,cn()),null;var t=gc(n,e);if(n.tag!==0&&t===2){var i=kf(n);i!==0&&(e=i,t=dd(n,i))}if(t===1)throw t=il,Ts(n,0),Hr(n,e),ui(n,cn()),t;if(t===6)throw Error(Re(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,_s(n,ii,hr),ui(n,cn()),null}function Zp(n,e){var t=Pt;Pt|=1;try{return n(e)}finally{Pt=t,Pt===0&&(Oo=cn()+500,zc&&as())}}function Is(n){Wr!==null&&Wr.tag===0&&!(Pt&6)&&Co();var e=Pt;Pt|=1;var t=bi.transition,i=Ot;try{if(bi.transition=null,Ot=1,n)return n()}finally{Ot=i,bi.transition=t,Pt=e,!(Pt&6)&&as()}}function Jp(){di=Mo.current,Zt(Mo)}function Ts(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,DS(t)),pn!==null)for(t=pn.return;t!==null;){var i=t;switch(Lp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ic();break;case 3:Uo(),Zt(ai),Zt(Hn),Bp();break;case 5:kp(i);break;case 4:Uo();break;case 13:Zt(tn);break;case 19:Zt(tn);break;case 10:Up(i.type._context);break;case 22:case 23:Jp()}t=t.return}if(Tn=n,pn=n=ts(n.current,null),Ln=di=e,xn=0,il=null,Yp=Gc=Ls=0,ii=Ua=null,Ms!==null){for(e=0;e<Ms.length;e++)if(t=Ms[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}Ms=null}return n}function b_(n,e){do{var t=pn;try{if(Dp(),Lu.current=fc,hc){for(var i=sn.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}hc=!1}if(Ps=0,En=vn=sn=null,Na=!1,el=0,qp.current=null,t===null||t.return===null){xn=1,il=e,pn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Ln,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=C0(o);if(p!==null){p.flags&=-257,P0(p,o,a,s,e),p.mode&1&&R0(s,u,e),e=p,l=u;var m=e.updateQueue;if(m===null){var M=new Set;M.add(l),e.updateQueue=M}else m.add(l);break e}else{if(!(e&1)){R0(s,u,e),Qp();break e}l=Error(Re(426))}}else if(Qt&&a.mode&1){var v=C0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),P0(v,o,a,s,e),Ip(Fo(l,a));break e}}s=l=Fo(l,a),xn!==4&&(xn=2),Ua===null?Ua=[s]:Ua.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=c_(s,l,e);S0(s,f);break e;case 1:a=l;var g=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(jr===null||!jr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=h_(s,a,e);S0(s,y);break e}}s=s.return}while(s!==null)}P_(t)}catch(S){e=S,pn===t&&t!==null&&(pn=t=t.return);continue}break}while(!0)}function R_(){var n=dc.current;return dc.current=fc,n===null?fc:n}function Qp(){(xn===0||xn===3||xn===2)&&(xn=4),Tn===null||!(Ls&268435455)&&!(Gc&268435455)||Hr(Tn,Ln)}function gc(n,e){var t=Pt;Pt|=2;var i=R_();(Tn!==n||Ln!==e)&&(hr=null,Ts(n,e));do try{s1();break}catch(r){b_(n,r)}while(!0);if(Dp(),Pt=t,dc.current=i,pn!==null)throw Error(Re(261));return Tn=null,Ln=0,xn}function s1(){for(;pn!==null;)C_(pn)}function o1(){for(;pn!==null&&!LM();)C_(pn)}function C_(n){var e=I_(n.alternate,n,di);n.memoizedProps=n.pendingProps,e===null?P_(n):pn=e,qp.current=null}function P_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=jS(t,e),t!==null){t.flags&=32767,pn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{xn=6,pn=null;return}}else if(t=QS(t,e,di),t!==null){pn=t;return}if(e=e.sibling,e!==null){pn=e;return}pn=e=n}while(e!==null);xn===0&&(xn=5)}function _s(n,e,t){var i=Ot,r=bi.transition;try{bi.transition=null,Ot=1,a1(n,e,t,i)}finally{bi.transition=r,Ot=i}return null}function a1(n,e,t,i){do Co();while(Wr!==null);if(Pt&6)throw Error(Re(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Re(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(HM(n,s),n===Tn&&(pn=Tn=null,Ln=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ul||(Ul=!0,N_(Ju,function(){return Co(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=bi.transition,bi.transition=null;var o=Ot;Ot=1;var a=Pt;Pt|=4,qp.current=null,t1(n,t),E_(t,n),bS(Xf),ju=!!Wf,Xf=Wf=null,n.current=t,n1(t),IM(),Pt=a,Ot=o,bi.transition=s}else n.current=t;if(Ul&&(Ul=!1,Wr=n,mc=r),s=n.pendingLanes,s===0&&(jr=null),UM(t.stateNode),ui(n,cn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(pc)throw pc=!1,n=hd,hd=null,n;return mc&1&&n.tag!==0&&Co(),s=n.pendingLanes,s&1?n===fd?Fa++:(Fa=0,fd=n):Fa=0,as(),null}function Co(){if(Wr!==null){var n=cx(mc),e=bi.transition,t=Ot;try{if(bi.transition=null,Ot=16>n?16:n,Wr===null)var i=!1;else{if(n=Wr,Wr=null,mc=0,Pt&6)throw Error(Re(331));var r=Pt;for(Pt|=4,Xe=n.current;Xe!==null;){var s=Xe,o=s.child;if(Xe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Xe=u;Xe!==null;){var c=Xe;switch(c.tag){case 0:case 11:case 15:Da(8,c,s)}var d=c.child;if(d!==null)d.return=c,Xe=d;else for(;Xe!==null;){c=Xe;var h=c.sibling,p=c.return;if(M_(c),c===u){Xe=null;break}if(h!==null){h.return=p,Xe=h;break}Xe=p}}}var m=s.alternate;if(m!==null){var M=m.child;if(M!==null){m.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Xe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Xe=o;else e:for(;Xe!==null;){if(s=Xe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Da(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Xe=f;break e}Xe=s.return}}var g=n.current;for(Xe=g;Xe!==null;){o=Xe;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Xe=_;else e:for(o=g;Xe!==null;){if(a=Xe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Hc(9,a)}}catch(S){un(a,a.return,S)}if(a===o){Xe=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Xe=y;break e}Xe=a.return}}if(Pt=r,as(),ji&&typeof ji.onPostCommitFiberRoot=="function")try{ji.onPostCommitFiberRoot(Nc,n)}catch{}i=!0}return i}finally{Ot=t,bi.transition=e}}return!1}function V0(n,e,t){e=Fo(t,e),e=c_(n,e,1),n=Qr(n,e,1),e=Zn(),n!==null&&(ml(n,1,e),ui(n,e))}function un(n,e,t){if(n.tag===3)V0(n,n,t);else for(;e!==null;){if(e.tag===3){V0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(jr===null||!jr.has(i))){n=Fo(t,n),n=h_(e,n,1),e=Qr(e,n,1),n=Zn(),e!==null&&(ml(e,1,n),ui(e,n));break}}e=e.return}}function l1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Zn(),n.pingedLanes|=n.suspendedLanes&t,Tn===n&&(Ln&t)===t&&(xn===4||xn===3&&(Ln&130023424)===Ln&&500>cn()-Kp?Ts(n,0):Yp|=t),ui(n,e)}function L_(n,e){e===0&&(n.mode&1?(e=Tl,Tl<<=1,!(Tl&130023424)&&(Tl=4194304)):e=1);var t=Zn();n=Er(n,e),n!==null&&(ml(n,e,t),ui(n,t))}function u1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),L_(n,t)}function c1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Re(314))}i!==null&&i.delete(e),L_(n,t)}var I_;I_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||ai.current)si=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return si=!1,JS(n,e,t);si=!!(n.flags&131072)}else si=!1,Qt&&e.flags&1048576&&Fx(e,oc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Nu(n,e),n=e.pendingProps;var r=Io(e,Hn.current);Ro(e,t),r=Gp(null,e,i,n,r,t);var s=Vp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,li(i)?(s=!0,rc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Op(e),r.updater=Bc,e.stateNode=r,r._reactInternals=e,ed(e,i,n,t),e=id(null,e,i,!0,s,t)):(e.tag=0,Qt&&s&&Pp(e),qn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Nu(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=f1(i),n=Oi(i,n),r){case 0:e=nd(null,e,i,n,t);break e;case 1:e=N0(null,e,i,n,t);break e;case 11:e=L0(null,e,i,n,t);break e;case 14:e=I0(null,e,i,Oi(i.type,n),t);break e}throw Error(Re(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),nd(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),N0(n,e,i,r,t);case 3:e:{if(m_(e),n===null)throw Error(Re(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Gx(n,e),uc(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Fo(Error(Re(423)),e),e=D0(n,e,i,t,r);break e}else if(i!==r){r=Fo(Error(Re(424)),e),e=D0(n,e,i,t,r);break e}else for(mi=Jr(e.stateNode.containerInfo.firstChild),gi=e,Qt=!0,ki=null,t=Bx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(No(),i===r){e=Tr(n,e,t);break e}qn(n,e,i,t)}e=e.child}return e;case 5:return Vx(e),n===null&&Jf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,$f(i,r)?o=null:s!==null&&$f(i,s)&&(e.flags|=32),p_(n,e),qn(n,e,o,t),e.child;case 6:return n===null&&Jf(e),null;case 13:return g_(n,e,t);case 4:return zp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Do(e,null,i,t):qn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),L0(n,e,i,r,t);case 7:return qn(n,e,e.pendingProps,t),e.child;case 8:return qn(n,e,e.pendingProps.children,t),e.child;case 12:return qn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,$t(ac,i._currentValue),i._currentValue=o,s!==null)if(Wi(s.value,o)){if(s.children===r.children&&!ai.current){e=Tr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=xr(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Qf(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Re(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Qf(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}qn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ro(e,t),r=Ci(r),i=i(r),e.flags|=1,qn(n,e,i,t),e.child;case 14:return i=e.type,r=Oi(i,e.pendingProps),r=Oi(i.type,r),I0(n,e,i,r,t);case 15:return f_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),Nu(n,e),e.tag=1,li(i)?(n=!0,rc(e)):n=!1,Ro(e,t),u_(e,i,r),ed(e,i,r,t),id(null,e,i,!0,n,t);case 19:return v_(n,e,t);case 22:return d_(n,e,t)}throw Error(Re(156,e.tag))};function N_(n,e){return ox(n,e)}function h1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ti(n,e,t,i){return new h1(n,e,t,i)}function jp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function f1(n){if(typeof n=="function")return jp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===xp)return 11;if(n===_p)return 14}return 2}function ts(n,e){var t=n.alternate;return t===null?(t=Ti(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Fu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")jp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case co:return As(t.children,r,s,e);case vp:o=8,r|=8;break;case Ef:return n=Ti(12,t,e,r|2),n.elementType=Ef,n.lanes=s,n;case Tf:return n=Ti(13,t,e,r),n.elementType=Tf,n.lanes=s,n;case Af:return n=Ti(19,t,e,r),n.elementType=Af,n.lanes=s,n;case Vv:return Vc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Hv:o=10;break e;case Gv:o=9;break e;case xp:o=11;break e;case _p:o=14;break e;case Or:o=16,i=null;break e}throw Error(Re(130,n==null?n:typeof n,""))}return e=Ti(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function As(n,e,t,i){return n=Ti(7,n,i,e),n.lanes=t,n}function Vc(n,e,t,i){return n=Ti(22,n,i,e),n.elementType=Vv,n.lanes=t,n.stateNode={isHidden:!1},n}function Eh(n,e,t){return n=Ti(6,n,null,e),n.lanes=t,n}function Th(n,e,t){return e=Ti(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function d1(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=sh(0),this.expirationTimes=sh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function em(n,e,t,i,r,s,o,a,l){return n=new d1(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ti(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Op(s),n}function p1(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:uo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function D_(n){if(!n)return is;n=n._reactInternals;e:{if(zs(n)!==n||n.tag!==1)throw Error(Re(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(li(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Re(171))}if(n.tag===1){var t=n.type;if(li(t))return Dx(n,t,e)}return e}function U_(n,e,t,i,r,s,o,a,l){return n=em(t,i,!0,n,r,s,o,a,l),n.context=D_(null),t=n.current,i=Zn(),r=es(t),s=xr(i,r),s.callback=e??null,Qr(t,s,r),n.current.lanes=r,ml(n,r,i),ui(n,i),n}function Wc(n,e,t,i){var r=e.current,s=Zn(),o=es(r);return t=D_(t),e.context===null?e.context=t:e.pendingContext=t,e=xr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Qr(r,e,o),n!==null&&(Vi(n,r,o,s),Pu(n,r,o)),o}function vc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function W0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function tm(n,e){W0(n,e),(n=n.alternate)&&W0(n,e)}function m1(){return null}var F_=typeof reportError=="function"?reportError:function(n){console.error(n)};function nm(n){this._internalRoot=n}Xc.prototype.render=nm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Re(409));Wc(n,e,null,null)};Xc.prototype.unmount=nm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Is(function(){Wc(null,n,null,null)}),e[wr]=null}};function Xc(n){this._internalRoot=n}Xc.prototype.unstable_scheduleHydration=function(n){if(n){var e=dx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Br.length&&e!==0&&e<Br[t].priority;t++);Br.splice(t,0,n),t===0&&mx(n)}};function im(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function $c(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function X0(){}function g1(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=vc(o);s.call(u)}}var o=U_(e,i,n,0,null,!1,!1,"",X0);return n._reactRootContainer=o,n[wr]=o.current,Ka(n.nodeType===8?n.parentNode:n),Is(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=vc(l);a.call(u)}}var l=em(n,0,!1,null,null,!1,!1,"",X0);return n._reactRootContainer=l,n[wr]=l.current,Ka(n.nodeType===8?n.parentNode:n),Is(function(){Wc(e,l,t,i)}),l}function qc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=vc(o);a.call(l)}}Wc(e,o,n,r)}else o=g1(t,e,n,r,i);return vc(o)}hx=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ya(e.pendingLanes);t!==0&&(Sp(e,t|1),ui(e,cn()),!(Pt&6)&&(Oo=cn()+500,as()))}break;case 13:Is(function(){var i=Er(n,1);if(i!==null){var r=Zn();Vi(i,n,1,r)}}),tm(n,1)}};wp=function(n){if(n.tag===13){var e=Er(n,134217728);if(e!==null){var t=Zn();Vi(e,n,134217728,t)}tm(n,134217728)}};fx=function(n){if(n.tag===13){var e=es(n),t=Er(n,e);if(t!==null){var i=Zn();Vi(t,n,e,i)}tm(n,e)}};dx=function(){return Ot};px=function(n,e){var t=Ot;try{return Ot=n,e()}finally{Ot=t}};Ff=function(n,e,t){switch(e){case"input":if(Cf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Oc(i);if(!r)throw Error(Re(90));Xv(i),Cf(i,r)}}}break;case"textarea":qv(n,t);break;case"select":e=t.value,e!=null&&Eo(n,!!t.multiple,e,!1)}};ex=Zp;tx=Is;var v1={usingClientEntryPoint:!1,Events:[vl,mo,Oc,Qv,jv,Zp]},ia={findFiberByHostInstance:ys,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},x1={bundleType:ia.bundleType,version:ia.version,rendererPackageName:ia.rendererPackageName,rendererConfig:ia.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ar.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=rx(n),n===null?null:n.stateNode},findFiberByHostInstance:ia.findFiberByHostInstance||m1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fl.isDisabled&&Fl.supportsFiber)try{Nc=Fl.inject(x1),ji=Fl}catch{}}xi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=v1;xi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!im(e))throw Error(Re(200));return p1(n,e,null,t)};xi.createRoot=function(n,e){if(!im(n))throw Error(Re(299));var t=!1,i="",r=F_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=em(n,1,!1,null,null,t,!1,i,r),n[wr]=e.current,Ka(n.nodeType===8?n.parentNode:n),new nm(e)};xi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Re(188)):(n=Object.keys(n).join(","),Error(Re(268,n)));return n=rx(e),n=n===null?null:n.stateNode,n};xi.flushSync=function(n){return Is(n)};xi.hydrate=function(n,e,t){if(!$c(e))throw Error(Re(200));return qc(null,n,e,!0,t)};xi.hydrateRoot=function(n,e,t){if(!im(n))throw Error(Re(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=F_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=U_(e,null,n,1,t??null,r,!1,s,o),n[wr]=e.current,Ka(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Xc(e)};xi.render=function(n,e,t){if(!$c(e))throw Error(Re(200));return qc(null,n,e,!1,t)};xi.unmountComponentAtNode=function(n){if(!$c(n))throw Error(Re(40));return n._reactRootContainer?(Is(function(){qc(null,null,n,!1,function(){n._reactRootContainer=null,n[wr]=null})}),!0):!1};xi.unstable_batchedUpdates=Zp;xi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!$c(t))throw Error(Re(200));if(n==null||n._reactInternals===void 0)throw Error(Re(38));return qc(n,e,t,!1,i)};xi.version="18.3.1-next-f1338f8080-20240426";function O_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(O_)}catch(n){console.error(n)}}O_(),Ov.exports=xi;var _1=Ov.exports,z_,$0=_1;z_=$0.createRoot,$0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rm="187",y1=0,q0=1,M1=2,Ou=1,k_=2,Sa=3,Ns=0,ci=1,Cn=2,bs=0,Oa=1,Kn=2,Y0=3,K0=4,S1=5,lo=100,w1=101,E1=102,T1=103,A1=104,b1=200,R1=201,C1=202,P1=203,B_=204,H_=205,L1=206,I1=207,N1=208,D1=209,U1=210,F1=211,O1=212,z1=213,k1=214,md=0,gd=1,vd=2,rl=3,xd=4,_d=5,yd=6,Md=7,G_=0,B1=1,H1=2,_r=0,sm=1,om=2,am=3,Yc=4,lm=5,um=6,cm=7,V_=300,zo=301,sl=302,zu=303,Ah=304,ol=1e3,gr=1001,Sd=1002,Pn=1003,G1=1004,Ol=1005,oi=1006,bh=1007,Xr=1008,pi=1009,W_=1010,X_=1011,al=1012,hm=1013,tr=1014,Bi=1015,Jn=1016,fm=1017,dm=1018,ko=1020,$_=35902,q_=35899,Y_=1021,K_=1022,Qi=1023,rs=1026,$r=1027,pm=1028,mm=1029,Ds=1030,gm=1031,vm=1033,ku=33776,Bu=33777,Hu=33778,Gu=33779,wd=35840,Ed=35841,Td=35842,Ad=35843,bd=36196,Rd=37492,Cd=37496,Pd=37488,Ld=37489,xc=37490,Id=37491,Nd=37808,Dd=37809,Ud=37810,Fd=37811,Od=37812,zd=37813,kd=37814,Bd=37815,Hd=37816,Gd=37817,Vd=37818,Wd=37819,Xd=37820,$d=37821,qd=36492,Yd=36494,Kd=36495,Zd=36283,Jd=36284,_c=36285,Qd=36286,V1=3200,jd=0,W1=1,Gr="",ni="srgb",yc="srgb-linear",Mc="linear",Ft="srgb",Rh=7680,X1=519,$1=512,q1=513,Y1=514,Z_=515,K1=516,Z1=517,J_=518,Q_=519,j_=35044,Ch=35048,Z0="300 es",Hi=2e3,ll=2001;function J1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Q1(){const n=Sc("canvas");return n.style.display="block",n}const J0={};function wc(...n){const e="THREE."+n.shift();console.log(e,...n)}function ey(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=ey(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function It(...n){n=ey(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vu(...n){const e=n.join(" ");e in J0||(J0[e]=!0,it(...n))}function j1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const ew={[md]:md,[vd]:yd,[xd]:xd,[rl]:_d,[gd]:gd,[yd]:vd,[Md]:Md,[_d]:rl};class ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ph=Math.PI/180,Ec=180/Math.PI;function ls(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function tw(n,e){return(n%e+e)%e}function Lh(n,e,t){return(1-t)*n+t*e}function nw(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Kc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ty(n,e){if(e.constructor===Float32Array)return n;const t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ny(n,e){if(e.constructor===Float32Array)return n;const t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Im=class Im{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Im.prototype.isVector2=!0;let Pe=Im;class us{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],h=s[o+0],p=s[o+1],m=s[o+2],M=s[o+3];if(d!==M||l!==h||u!==p||c!==m){let v=l*h+u*p+c*m+d*M;v<0&&(h=-h,p=-p,m=-m,M=-M,v=-v);let f=1-a;if(v<.9995){const g=Math.acos(v),_=Math.sin(g);f=Math.sin(f*g)/_,a=Math.sin(a*g)/_,l=l*f+h*a,u=u*f+p*a,c=c*f+m*a,d=d*f+M*a}else{l=l*f+h*a,u=u*f+p*a,c=c*f+m*a,d=d*f+M*a;const g=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=g,u*=g,c*=g,d*=g}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[o],h=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+c*d+l*p-u*h,e[t+1]=l*m+c*h+u*d-a*p,e[t+2]=u*m+c*p+a*h-l*d,e[t+3]=c*m-a*d-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),d=a(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*c*d+u*p*m,this._y=u*p*d-h*c*m,this._z=u*c*m+h*p*d,this._w=u*c*d-h*p*m;break;case"YXZ":this._x=h*c*d+u*p*m,this._y=u*p*d-h*c*m,this._z=u*c*m-h*p*d,this._w=u*c*d+h*p*m;break;case"ZXY":this._x=h*c*d-u*p*m,this._y=u*p*d+h*c*m,this._z=u*c*m+h*p*d,this._w=u*c*d-h*p*m;break;case"ZYX":this._x=h*c*d-u*p*m,this._y=u*p*d+h*c*m,this._z=u*c*m-h*p*d,this._w=u*c*d+h*p*m;break;case"YZX":this._x=h*c*d+u*p*m,this._y=u*p*d+h*c*m,this._z=u*c*m-h*p*d,this._w=u*c*d-h*p*m;break;case"XZY":this._x=h*c*d-u*p*m,this._y=u*p*d-h*c*m,this._z=u*c*m+h*p*d,this._w=u*c*d+h*p*m;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],d=t[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Nm=class Nm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Q0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*u+o*d-a*c,this.y=i+l*c+a*u-s*d,this.z=r+l*d+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ih.copy(this).projectOnVector(e),this.sub(Ih)}reflect(e){return this.sub(Ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nm.prototype.isVector3=!0;let N=Nm;const Ih=new N,Q0=new us,Dm=class Dm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],d=i[7],h=i[2],p=i[5],m=i[8],M=r[0],v=r[3],f=r[6],g=r[1],_=r[4],y=r[7],S=r[2],A=r[5],x=r[8];return s[0]=o*M+a*g+l*S,s[3]=o*v+a*_+l*A,s[6]=o*f+a*y+l*x,s[1]=u*M+c*g+d*S,s[4]=u*v+c*_+d*A,s[7]=u*f+c*y+d*x,s[2]=h*M+p*g+m*S,s[5]=h*v+p*_+m*A,s[8]=h*f+p*y+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=c*o-a*u,h=a*l-c*s,p=u*s-o*l,m=t*d+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=d*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=h*M,e[4]=(c*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=p*M,e[7]=(i*l-u*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(e,t)),this}rotate(e){return Vu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-e)),this}translate(e,t){return Vu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dm.prototype.isMatrix3=!0;let at=Dm;const Nh=new at,j0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eg=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iw(){const n={enabled:!0,workingColorSpace:yc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ft&&(r.r=yr(r.r),r.g=yr(r.g),r.b=yr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(r.r=Po(r.r),r.g=Po(r.g),r.b=Po(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gr?Mc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yc]:{primaries:e,whitePoint:i,transfer:Mc,toXYZ:j0,fromXYZ:eg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:j0,fromXYZ:eg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}const Tt=iw();function yr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ws;class rw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=Sc("canvas")),Ws.width=e.width,Ws.height=e.height;const r=Ws.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=yr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yr(t[i]/255)*255):t[i]=yr(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sw=0;class xm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sw++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Dh(r[o].image)):s.push(Dh(r[o]))}else s=Dh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}let ow=0;const Uh=new N;class Bn extends ks{constructor(e=Bn.DEFAULT_IMAGE,t=Bn.DEFAULT_MAPPING,i=gr,r=gr,s=oi,o=Xr,a=Qi,l=pi,u=Bn.DEFAULT_ANISOTROPY,c=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ow++}),this.uuid=ls(),this.name="",this.source=new xm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==V_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ol:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case Sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ol:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case Sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=V_;Bn.DEFAULT_ANISOTROPY=1;const Um=class Um{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],h=l[1],p=l[5],m=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-M)<.01&&Math.abs(m-v)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+M)<.1&&Math.abs(m+v)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(u+1)/2,y=(p+1)/2,S=(f+1)/2,A=(c+h)/4,x=(d+M)/4,w=(m+v)/4;return _>y&&_>S?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=A/i,s=x/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=w/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=x/s,r=w/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(d-M)*(d-M)+(h-c)*(h-c));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(d-M)/g,this.z=(h-c)/g,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Um.prototype.isVector4=!0;let nn=Um;class aw extends ks{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nn(0,0,e,t),this.scissorTest=!1,this.viewport=new nn(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Bn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new xm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends aw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class iy extends Bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lw extends Bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Lc=class Lc{constructor(e,t,i,r,s,o,a,l,u,c,d,h,p,m,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,d,h,p,m,M,v)}set(e,t,i,r,s,o,a,l,u,c,d,h,p,m,M,v){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=d,f[14]=h,f[3]=p,f[7]=m,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Xs.setFromMatrixColumn(e,0).length(),s=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*c,p=o*d,m=a*c,M=a*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=p+m*u,t[5]=h-M*u,t[9]=-a*l,t[2]=M-h*u,t[6]=m+p*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*c,p=l*d,m=u*c,M=u*d;t[0]=h+M*a,t[4]=m*a-p,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=p*a-m,t[6]=M+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*c,p=l*d,m=u*c,M=u*d;t[0]=h-M*a,t[4]=-o*d,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*c,t[9]=M-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*c,p=o*d,m=a*c,M=a*d;t[0]=l*c,t[4]=m*u-p,t[8]=h*u+M,t[1]=l*d,t[5]=M*u+h,t[9]=p*u-m,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*u,m=a*l,M=a*u;t[0]=l*c,t[4]=M-h*d,t[8]=m*d+p,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*d+m,t[10]=h-M*d}else if(e.order==="XZY"){const h=o*l,p=o*u,m=a*l,M=a*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=h*d+M,t[5]=o*c,t[9]=p*d-m,t[2]=m*d-p,t[6]=a*c,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uw,e,cw)}lookAt(e,t,i){const r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Pr.crossVectors(i,hi),Pr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Pr.crossVectors(i,hi)),Pr.normalize(),zl.crossVectors(hi,Pr),r[0]=Pr.x,r[4]=zl.x,r[8]=hi.x,r[1]=Pr.y,r[5]=zl.y,r[9]=hi.y,r[2]=Pr.z,r[6]=zl.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],d=i[5],h=i[9],p=i[13],m=i[2],M=i[6],v=i[10],f=i[14],g=i[3],_=i[7],y=i[11],S=i[15],A=r[0],x=r[4],w=r[8],L=r[12],R=r[1],I=r[5],B=r[9],$=r[13],C=r[2],U=r[6],Z=r[10],Y=r[14],W=r[3],k=r[7],q=r[11],G=r[15];return s[0]=o*A+a*R+l*C+u*W,s[4]=o*x+a*I+l*U+u*k,s[8]=o*w+a*B+l*Z+u*q,s[12]=o*L+a*$+l*Y+u*G,s[1]=c*A+d*R+h*C+p*W,s[5]=c*x+d*I+h*U+p*k,s[9]=c*w+d*B+h*Z+p*q,s[13]=c*L+d*$+h*Y+p*G,s[2]=m*A+M*R+v*C+f*W,s[6]=m*x+M*I+v*U+f*k,s[10]=m*w+M*B+v*Z+f*q,s[14]=m*L+M*$+v*Y+f*G,s[3]=g*A+_*R+y*C+S*W,s[7]=g*x+_*I+y*U+S*k,s[11]=g*w+_*B+y*Z+S*q,s[15]=g*L+_*$+y*Y+S*G,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],d=e[6],h=e[10],p=e[14],m=e[3],M=e[7],v=e[11],f=e[15],g=l*p-u*h,_=a*p-u*d,y=a*h-l*d,S=o*p-u*c,A=o*h-l*c,x=o*d-a*c;return t*(M*g-v*_+f*y)-i*(m*g-v*S+f*A)+r*(m*_-M*S+f*x)-s*(m*y-M*A+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=e[9],h=e[10],p=e[11],m=e[12],M=e[13],v=e[14],f=e[15],g=t*a-i*o,_=t*l-r*o,y=t*u-s*o,S=i*l-r*a,A=i*u-s*a,x=r*u-s*l,w=c*M-d*m,L=c*v-h*m,R=c*f-p*m,I=d*v-h*M,B=d*f-p*M,$=h*f-p*v,C=g*$-_*B+y*I+S*R-A*L+x*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/C;return e[0]=(a*$-l*B+u*I)*U,e[1]=(r*B-i*$-s*I)*U,e[2]=(M*x-v*A+f*S)*U,e[3]=(h*A-d*x-p*S)*U,e[4]=(l*R-o*$-u*L)*U,e[5]=(t*$-r*R+s*L)*U,e[6]=(v*y-m*x-f*_)*U,e[7]=(c*x-h*y+p*_)*U,e[8]=(o*B-a*R+u*w)*U,e[9]=(i*R-t*B-s*w)*U,e[10]=(m*A-M*y+f*g)*U,e[11]=(d*y-c*A-p*g)*U,e[12]=(a*L-o*I-l*w)*U,e[13]=(t*I-i*L+r*w)*U,e[14]=(M*_-m*S-v*g)*U,e[15]=(c*S-d*_+h*g)*U,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,d=a+a,h=s*u,p=s*c,m=s*d,M=o*c,v=o*d,f=a*d,g=l*u,_=l*c,y=l*d,S=i.x,A=i.y,x=i.z;return r[0]=(1-(M+f))*S,r[1]=(p+y)*S,r[2]=(m-_)*S,r[3]=0,r[4]=(p-y)*A,r[5]=(1-(h+f))*A,r[6]=(v+g)*A,r[7]=0,r[8]=(m+_)*x,r[9]=(v-g)*x,r[10]=(1-(h+M))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Xs.set(r[0],r[1],r[2]).length();const a=Xs.set(r[4],r[5],r[6]).length(),l=Xs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ni.copy(this);const u=1/o,c=1/a,d=1/l;return Ni.elements[0]*=u,Ni.elements[1]*=u,Ni.elements[2]*=u,Ni.elements[4]*=c,Ni.elements[5]*=c,Ni.elements[6]*=c,Ni.elements[8]*=d,Ni.elements[9]*=d,Ni.elements[10]*=d,t.setFromRotationMatrix(Ni),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Hi,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let m,M;if(l)m=s/(o-s),M=o*s/(o-s);else if(a===Hi)m=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===ll)m=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Hi,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,M;if(l)m=1/(o-s),M=o/(o-s);else if(a===Hi)m=-2/(o-s),M=-(o+s)/(o-s);else if(a===ll)m=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=m,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Lc.prototype.isMatrix4=!0;let bt=Lc;const Xs=new N,Ni=new bt,uw=new N(0,0,0),cw=new N(1,1,1),Pr=new N,zl=new N,hi=new N,tg=new bt,ng=new us;class nr{constructor(e=0,t=0,i=0,r=nr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ng.setFromEuler(this),this.setFromQuaternion(ng,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nr.DEFAULT_ORDER="XYZ";class ry{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hw=0;const ig=new N,$s=new us,or=new bt,kl=new N,ra=new N,fw=new N,dw=new us,rg=new N(1,0,0),sg=new N(0,1,0),og=new N(0,0,1),ag={type:"added"},pw={type:"removed"},qs={type:"childadded",child:null},Fh={type:"childremoved",child:null};class on extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new N,t=new nr,i=new us,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new at}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ry,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(rg,e)}rotateY(e){return this.rotateOnAxis(sg,e)}rotateZ(e){return this.rotateOnAxis(og,e)}translateOnAxis(e,t){return ig.copy(e).applyQuaternion(this.quaternion),this.position.add(ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rg,e)}translateY(e){return this.translateOnAxis(sg,e)}translateZ(e){return this.translateOnAxis(og,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kl.copy(e):kl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(ra,kl,this.up):or.lookAt(kl,ra,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),$s.setFromRotationMatrix(or),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ag),qs.child=e,this.dispatchEvent(qs),qs.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pw),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ag),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,fw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,dw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new N(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Nt extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mw={type:"move"};class Oh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),f=this._getHandJoint(u,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),p=.02,m=.005;u.inputState.pinching&&h>p+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const sy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function zh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class lt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Tt.workingColorSpace){if(e=tw(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=zh(o,s,e+1/3),this.g=zh(o,s,e),this.b=zh(o,s,e-1/3)}return Tt.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function i(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const i=sy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return Tt.workingToColorSpace(On.copy(this),e),Math.round(Mt(On.r*255,0,255))*65536+Math.round(Mt(On.g*255,0,255))*256+Math.round(Mt(On.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(On.copy(this),t);const i=On.r,r=On.g,s=On.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=ni){Tt.workingToColorSpace(On.copy(this),e);const t=On.r,i=On.g,r=On.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+t,Lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Lr),e.getHSL(Bl);const i=Lh(Lr.h,Bl.h,t),r=Lh(Lr.s,Bl.s,t),s=Lh(Lr.l,Bl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new lt;lt.NAMES=sy;class Zc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(e),this.density=t}clone(){return new Zc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oy extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nr,this.environmentIntensity=1,this.environmentRotation=new nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Di=new N,ar=new N,kh=new N,lr=new N,Ys=new N,Ks=new N,lg=new N,Bh=new N,Hh=new N,Gh=new N,Vh=new nn,Wh=new nn,Xh=new nn;class Ei{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Di.subVectors(e,t),r.cross(Di);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Di.subVectors(r,t),ar.subVectors(i,t),kh.subVectors(e,t);const o=Di.dot(Di),a=Di.dot(ar),l=Di.dot(kh),u=ar.dot(ar),c=ar.dot(kh),d=o*u-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(u*l-a*c)*h,m=(o*c-a*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,lr.x),l.addScaledVector(o,lr.y),l.addScaledVector(a,lr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Vh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Vh.fromBufferAttribute(e,t),Wh.fromBufferAttribute(e,i),Xh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Vh,s.x),o.addScaledVector(Wh,s.y),o.addScaledVector(Xh,s.z),o}static isFrontFacing(e,t,i,r){return Di.subVectors(i,t),ar.subVectors(e,t),Di.cross(ar).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Di.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ei.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ys.subVectors(r,i),Ks.subVectors(s,i),Bh.subVectors(e,i);const l=Ys.dot(Bh),u=Ks.dot(Bh);if(l<=0&&u<=0)return t.copy(i);Hh.subVectors(e,r);const c=Ys.dot(Hh),d=Ks.dot(Hh);if(c>=0&&d<=c)return t.copy(r);const h=l*d-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Ys,o);Gh.subVectors(e,s);const p=Ys.dot(Gh),m=Ks.dot(Gh);if(m>=0&&p<=m)return t.copy(s);const M=p*u-l*m;if(M<=0&&u>=0&&m<=0)return a=u/(u-m),t.copy(i).addScaledVector(Ks,a);const v=c*m-p*d;if(v<=0&&d-c>=0&&p-m>=0)return lg.subVectors(s,r),a=(d-c)/(d-c+(p-m)),t.copy(r).addScaledVector(lg,a);const f=1/(v+M+h);return o=M*f,a=h*f,t.copy(i).addScaledVector(Ys,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class cs{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hl.copy(i.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),Gl.subVectors(this.max,sa),Zs.subVectors(e.a,sa),Js.subVectors(e.b,sa),Qs.subVectors(e.c,sa),Ir.subVectors(Js,Zs),Nr.subVectors(Qs,Js),ds.subVectors(Zs,Qs);let t=[0,-Ir.z,Ir.y,0,-Nr.z,Nr.y,0,-ds.z,ds.y,Ir.z,0,-Ir.x,Nr.z,0,-Nr.x,ds.z,0,-ds.x,-Ir.y,Ir.x,0,-Nr.y,Nr.x,0,-ds.y,ds.x,0];return!$h(t,Zs,Js,Qs,Gl)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,Zs,Js,Qs,Gl))?!1:(Vl.crossVectors(Ir,Nr),t=[Vl.x,Vl.y,Vl.z],$h(t,Zs,Js,Qs,Gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ur=[new N,new N,new N,new N,new N,new N,new N,new N],Ui=new N,Hl=new cs,Zs=new N,Js=new N,Qs=new N,Ir=new N,Nr=new N,ds=new N,sa=new N,Gl=new N,Vl=new N,ps=new N;function $h(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ps.fromArray(n,s);const a=r.x*Math.abs(ps.x)+r.y*Math.abs(ps.y)+r.z*Math.abs(ps.z),l=e.dot(ps),u=t.dot(ps),c=i.dot(ps);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const fn=new N,Wl=new Pe;let gw=0;class jn extends ks{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=j_,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=e!==void 0?Kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wl.fromBufferAttribute(this,t),Wl.applyMatrix3(e),this.setXY(t,Wl.x,Wl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ty(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ny(e,this.array)}}class ay extends jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ly extends jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends jn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const vw=new cs,oa=new N,qh=new N;class Bs{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):vw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);const t=oa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(oa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(qh)),this.expandByPoint(oa.copy(e.center).sub(qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let xw=0;const yi=new bt,Yh=new on,js=new N,fi=new cs,aa=new cs,wn=new N;class Jt extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xw++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J1(e)?ly:ay)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(fi.min,aa.min),fi.expandByPoint(wn),wn.addVectors(fi.max,aa.max),fi.expandByPoint(wn)):(fi.expandByPoint(aa.min),fi.expandByPoint(aa.max))}fi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)wn.fromBufferAttribute(a,u),l&&(js.fromBufferAttribute(e,u),wn.add(js)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new jn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new N,l[L]=new N;const c=new N,d=new N,h=new N,p=new Pe,m=new Pe,M=new Pe,v=new N,f=new N;function g(L,R,I){u[L]=u[R]=u[I]=1,c.fromBufferAttribute(i,L),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,I),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,R),M.fromBufferAttribute(s,I),d.sub(c),h.sub(c),m.sub(p),M.sub(p);const B=1/(m.x*M.y-M.x*m.y);isFinite(B)&&(v.copy(d).multiplyScalar(M.y).addScaledVector(h,-m.y).multiplyScalar(B),f.copy(h).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(B),a[L].add(v),a[R].add(v),a[I].add(v),l[L].add(f),l[R].add(f),l[I].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,R=_.length;L<R;++L){const I=_[L],B=I.start,$=I.count;for(let C=B,U=B+$;C<U;C+=3)g(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const y=new N,S=new N,A=new N,x=new N;function w(L){A.fromBufferAttribute(r,L),x.copy(A);const R=a[L];y.copy(R),y.sub(A.multiplyScalar(A.dot(R))).normalize(),S.crossVectors(x,R);const B=S.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,B)}for(let L=0,R=i.count;L<R;++L)u[L]&&w(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,u=new N,c=new N,d=new N;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),M=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,d=a.normalized,h=new u.constructor(l.length*c);let p=0,m=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*c;for(let f=0;f<c;f++)h[m++]=u[p++]}return new jn(h,c,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,d=u.length;c<d;c++){const h=u[c],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){const p=u[d];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let h=0,p=d.length;h<p;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _w{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=j_,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ug(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ug(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function ug(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Vn=new N;class Tc{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Kc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){wc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new jn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ty(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ny(e,this.data.array)}}const Kh=new N,yw=new N,Mw=new at;class kr{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Kh.subVectors(i,t).cross(yw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Kh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Mw.getNormalMatrix(e),r=this.coplanarPoint(Kh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Sw=0;class hs extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sw++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Oa,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=B_,this.blendDst=H_,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rh,this.stencilZFail=Rh,this.stencilZPass=Rh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new kr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ws extends hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let eo;const la=new N,to=new N,no=new N,io=new Pe,ua=new Pe,uy=new bt,Xl=new N,ca=new N,$l=new N,cg=new Pe,Zh=new Pe,hg=new Pe;class So extends on{constructor(e=new ws){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _w(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Tc(i,3,0,!1)),eo.setAttribute("uv",new Tc(i,2,3,!1))}this.geometry=eo,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&It('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),uy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ql(Xl.set(-.5,-.5,0),no,o,to,r,s),ql(ca.set(.5,-.5,0),no,o,to,r,s),ql($l.set(.5,.5,0),no,o,to,r,s),cg.set(0,0),Zh.set(1,0),hg.set(1,1);let a=e.ray.intersectTriangle(Xl,ca,$l,!1,la);if(a===null&&(ql(ca.set(-.5,.5,0),no,o,to,r,s),Zh.set(0,1),a=e.ray.intersectTriangle(Xl,$l,ca,!1,la),a===null))return;const l=e.ray.origin.distanceTo(la);l<e.near||l>e.far||t.push({distance:l,point:la.clone(),uv:Ei.getInterpolation(la,Xl,ca,$l,cg,Zh,hg,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ql(n,e,t,i,r,s){io.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ua.x=s*io.x-r*io.y,ua.y=r*io.x+s*io.y):ua.copy(io),n.copy(e),n.x+=ua.x,n.y+=ua.y,n.applyMatrix4(uy)}const cr=new N,Jh=new N,Yl=new N,Kl=new N;class _m{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Jh.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),Kl.copy(this.origin).sub(Jh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Yl),a=Kl.dot(this.direction),l=-Kl.dot(Yl),u=Kl.lengthSq(),c=Math.abs(1-o*o);let d,h,p,m;if(c>0)if(d=o*l-a,h=o*a-l,m=s*c,d>=0)if(h>=-m)if(h<=m){const M=1/c;d*=M,h*=M,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+u}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;else h<=-m?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+u):h<=m?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+u):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+u);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Jh).addScaledVector(Yl,h),p}intersectSphere(e,t){if(e.radius<0)return null;cr.subVectors(e.center,this.origin);const i=cr.dot(this.direction),r=cr.dot(cr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,d=e.x-o.x,h=e.y-o.y,p=e.z-o.z,m=t.x-o.x,M=t.y-o.y,v=t.z-o.z,f=i.x-o.x,g=i.y-o.y,_=i.z-o.z,y=Math.abs(l),S=Math.abs(u),A=Math.abs(c);let x,w,L,R,I,B,$,C,U,Z,Y,W;if(y>=S&&y>=A?(L=l,B=d,U=m,W=f,l>=0?(x=u,w=c,R=h,I=p,$=M,C=v,Z=g,Y=_):(x=c,w=u,R=p,I=h,$=v,C=M,Z=_,Y=g)):S>=A?(L=u,B=h,U=M,W=g,u>=0?(x=c,w=l,R=p,I=d,$=v,C=m,Z=_,Y=f):(x=l,w=c,R=d,I=p,$=m,C=v,Z=f,Y=_)):(L=c,B=p,U=v,W=_,c>=0?(x=l,w=u,R=d,I=h,$=m,C=M,Z=f,Y=g):(x=u,w=l,R=h,I=d,$=M,C=m,Z=g,Y=f)),L===0)return null;const k=x/L,q=w/L,G=1/L,ie=R-k*B,Ae=I-q*B,O=$-k*U,de=C-q*U,Me=Z-k*W,xe=Y-q*W,se=Me*de-xe*O,Q=ie*xe-Ae*Me,ge=O*Ae-de*ie;if(r){if(se<0||Q<0||ge<0)return null}else if((se<0||Q<0||ge<0)&&(se>0||Q>0||ge>0))return null;const ve=se+Q+ge;if(ve===0)return null;const Oe=G*(se*B+Q*U+ge*W);return(ve>0?Oe<0:Oe>0)?null:this.at(Oe/ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yn extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=G_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fg=new bt,ms=new _m,Zl=new Bs,dg=new N,Jl=new N,Ql=new N,jl=new N,Qh=new N,eu=new N,pg=new N,tu=new N;class me extends on{constructor(e=new Jt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){eu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],d=s[l];c!==0&&(Qh.fromBufferAttribute(d,e),o?eu.addScaledVector(Qh,c):eu.addScaledVector(Qh.sub(t),c))}t.add(eu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(s),ms.copy(e.ray).recast(e.near),!(Zl.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Zl,dg)===null||ms.origin.distanceToSquared(dg)>(e.far-e.near)**2))&&(fg.copy(s).invert(),ms.copy(e.ray).applyMatrix4(fg),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=h.length;m<M;m++){const v=h[m],f=o[v.materialIndex],g=Math.max(v.start,p.start),_=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=g,S=_;y<S;y+=3){const A=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);r=nu(this,f,e,i,u,c,d,A,x,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let v=m,f=M;v<f;v+=3){const g=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);r=nu(this,o,e,i,u,c,d,g,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=h.length;m<M;m++){const v=h[m],f=o[v.materialIndex],g=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=g,S=_;y<S;y+=3){const A=y,x=y+1,w=y+2;r=nu(this,f,e,i,u,c,d,A,x,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let v=m,f=M;v<f;v+=3){const g=v,_=v+1,y=v+2;r=nu(this,o,e,i,u,c,d,g,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function ww(n,e,t,i,r,s,o,a){let l;if(e.side===ci?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ns,a),l===null)return null;tu.copy(a),tu.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(tu);return u<t.near||u>t.far?null:{distance:u,point:tu.clone(),object:n}}function nu(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Jl),n.getVertexPosition(l,Ql),n.getVertexPosition(u,jl);const c=ww(n,e,t,i,Jl,Ql,jl,pg);if(c){const d=new N;Ei.getBarycoord(pg,Jl,Ql,jl,d),r&&(c.uv=Ei.getInterpolatedAttribute(r,a,l,u,d,new Pe)),s&&(c.uv1=Ei.getInterpolatedAttribute(s,a,l,u,d,new Pe)),o&&(c.normal=Ei.getInterpolatedAttribute(o,a,l,u,d,new N),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new N,materialIndex:0};Ei.getNormal(Jl,Ql,jl,h.normal),c.face=h,c.barycoord=d}return c}class cy extends Bn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=Pn,c=Pn,d,h){super(null,o,a,l,u,c,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mg extends jn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ro=new bt,gg=new bt,iu=[],vg=new cs,Ew=new bt,ha=new me,fa=new Bs;class Wu extends me{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ew)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),vg.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(vg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),fa.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ro),gg.multiplyMatrices(i,ro),ha.matrixWorld=gg,ha.raycast(e,iu);for(let o=0,a=iu.length;o<a;o++){const l=iu[o];l.instanceId=s,l.object=this,t.push(l)}iu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new cy(new Float32Array(r*this.count),r,this.count,pm,Bi));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gs=new Bs,Tw=new Pe(.5,.5),ru=new N;class ul{constructor(e=new kr,t=new kr,i=new kr,r=new kr,s=new kr,o=new kr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],d=s[5],h=s[6],p=s[7],m=s[8],M=s[9],v=s[10],f=s[11],g=s[12],_=s[13],y=s[14],S=s[15];if(r[0].setComponents(u-o,p-c,f-m,S-g).normalize(),r[1].setComponents(u+o,p+c,f+m,S+g).normalize(),r[2].setComponents(u+a,p+d,f+M,S+_).normalize(),r[3].setComponents(u-a,p-d,f-M,S-_).normalize(),i)r[4].setComponents(l,h,v,y).normalize(),r[5].setComponents(u-l,p-h,f-v,S-y).normalize();else if(r[4].setComponents(u-l,p-h,f-v,S-y).normalize(),t===Hi)r[5].setComponents(u+l,p+h,f+v,S+y).normalize();else if(t===ll)r[5].setComponents(l,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);const t=Tw.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ru.x=r.normal.x>0?e.max.x:e.min.x,ru.y=r.normal.y>0?e.max.y:e.min.y,ru.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xg=new bt;class ym{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];xg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ul),i[r].setFromProjectionMatrix(xg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ul),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new ym().copy(this)}}class Aw extends hs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ac=new N,bc=new N,_g=new bt,da=new _m,su=new Bs,jh=new N,yg=new N;class bw extends on{constructor(e=new Jt,t=new Aw){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ac.fromBufferAttribute(t,r-1),bc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ac.distanceTo(bc);e.setAttribute("lineDistance",new vt(i,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),su.copy(i.boundingSphere),su.applyMatrix4(r),su.radius+=s,e.ray.intersectsSphere(su)===!1)return;_g.copy(r).invert(),da.copy(e.ray).applyMatrix4(_g);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let M=p,v=m-1;M<v;M+=u){const f=c.getX(M),g=c.getX(M+1),_=ou(this,e,da,l,f,g,M);_&&t.push(_)}if(this.isLineLoop){const M=c.getX(m-1),v=c.getX(p),f=ou(this,e,da,l,M,v,m-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let M=p,v=m-1;M<v;M+=u){const f=ou(this,e,da,l,M,M+1,M);f&&t.push(f)}if(this.isLineLoop){const M=ou(this,e,da,l,m-1,p,m-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ou(n,e,t,i,r,s,o){const a=n.geometry.attributes.position;if(Ac.fromBufferAttribute(a,r),bc.fromBufferAttribute(a,s),t.distanceSqToSegment(Ac,bc,jh,yg)>i)return;jh.applyMatrix4(n.matrixWorld);const u=e.ray.origin.distanceTo(jh);if(!(u<e.near||u>e.far))return{distance:u,point:yg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Mg=new N,Sg=new N;class Rw extends bw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Mg.fromBufferAttribute(t,r),Sg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Mg.distanceTo(Sg);e.setAttribute("lineDistance",new vt(i,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Cw extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wg=new bt,ep=new _m,au=new Bs,lu=new N;class Pw extends on{constructor(e=new Jt,t=new Cw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),au.copy(i.boundingSphere),au.applyMatrix4(r),au.radius+=s,e.ray.intersectsSphere(au)===!1)return;wg.copy(r).invert(),ep.copy(e.ray).applyMatrix4(wg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,d=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=h,M=p;m<M;m++){const v=u.getX(m);lu.fromBufferAttribute(d,v),Eg(lu,v,l,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let m=h,M=p;m<M;m++)lu.fromBufferAttribute(d,m),Eg(lu,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Eg(n,e,t,i,r,s,o){const a=ep.distanceSqToPoint(n);if(a<t){const l=new N;ep.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class hy extends Bn{constructor(e=[],t=zo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rc extends Bn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bo extends Bn{constructor(e,t,i=tr,r,s,o,a=Pn,l=Pn,u,c=rs,d=1){if(c!==rs&&c!==$r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class fy extends Bo{constructor(e,t=tr,i=zo,r,s,o=Pn,a=Pn,l,u=rs){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class dy extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yt extends Jt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],d=[];let h=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(d,2));function m(M,v,f,g,_,y,S,A,x,w,L){const R=y/x,I=S/w,B=y/2,$=S/2,C=A/2,U=x+1,Z=w+1;let Y=0,W=0;const k=new N;for(let q=0;q<Z;q++){const G=q*I-$;for(let ie=0;ie<U;ie++){const Ae=ie*R-B;k[M]=Ae*g,k[v]=G*_,k[f]=C,u.push(k.x,k.y,k.z),k[M]=0,k[v]=0,k[f]=A>0?1:-1,c.push(k.x,k.y,k.z),d.push(ie/x),d.push(1-q/w),Y+=1}}for(let q=0;q<w;q++)for(let G=0;G<x;G++){const ie=h+G+U*q,Ae=h+G+U*(q+1),O=h+(G+1)+U*(q+1),de=h+(G+1)+U*q;l.push(ie,Ae,de),l.push(Ae,O,de),W+=6}a.addGroup(p,W,L),p+=W,h+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Us extends Jt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,d=Math.PI/2*e,h=t,p=2*d+h,m=i*2+s,M=r+1,v=new N,f=new N;for(let g=0;g<=m;g++){let _=0,y=0,S=0,A=0;if(g<=i){const L=g/i,R=L*Math.PI/2;y=-c-e*Math.cos(R),S=e*Math.sin(R),A=-e*Math.cos(R),_=L*d}else if(g<=i+s){const L=(g-i)/s;y=-c+L*t,S=e,A=0,_=d+L*h}else{const L=(g-i-s)/i,R=L*Math.PI/2;y=c+e*Math.sin(R),S=e*Math.cos(R),A=e*Math.sin(R),_=d+h+L*d}const x=Math.max(0,Math.min(1,_/p));let w=0;g===0?w=.5/r:g===m&&(w=-.5/r);for(let L=0;L<=r;L++){const R=L/r,I=R*Math.PI*2,B=Math.sin(I),$=Math.cos(I);f.x=-S*$,f.y=y,f.z=S*B,a.push(f.x,f.y,f.z),v.set(-S*$,A,S*B),v.normalize(),l.push(v.x,v.y,v.z),u.push(R+w,x)}if(g>0){const L=(g-1)*M;for(let R=0;R<r;R++){const I=L+R,B=L+R+1,$=g*M+R,C=g*M+R+1;o.push(I,B,$),o.push(B,C,$)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Us(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class dr extends Jt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new N,c=new Pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vt extends Jt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],d=[],h=[],p=[];let m=0;const M=[],v=i/2;let f=0;g(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(p,2));function g(){const y=new N,S=new N;let A=0;const x=(t-e)/i;for(let w=0;w<=s;w++){const L=[],R=w/s,I=R*(t-e)+e;for(let B=0;B<=r;B++){const $=B/r,C=$*l+a,U=Math.sin(C),Z=Math.cos(C);S.x=I*U,S.y=-R*i+v,S.z=I*Z,d.push(S.x,S.y,S.z),y.set(U,x,Z).normalize(),h.push(y.x,y.y,y.z),p.push($,1-R),L.push(m++)}M.push(L)}for(let w=0;w<r;w++)for(let L=0;L<s;L++){const R=M[L][w],I=M[L+1][w],B=M[L+1][w+1],$=M[L][w+1];(e>0||L!==0)&&(c.push(R,I,$),A+=3),(t>0||L!==s-1)&&(c.push(I,B,$),A+=3)}u.addGroup(f,A,0),f+=A}function _(y){const S=m,A=new Pe,x=new N;let w=0;const L=y===!0?e:t,R=y===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,v*R,0),h.push(0,R,0),p.push(.5,.5),m++;const I=m;for(let B=0;B<=r;B++){const C=B/r*l+a,U=Math.cos(C),Z=Math.sin(C);x.x=L*Z,x.y=v*R,x.z=L*U,d.push(x.x,x.y,x.z),h.push(0,R,0),A.x=U*.5+.5,A.y=Z*.5*R+.5,p.push(A.x,A.y),m++}for(let B=0;B<r;B++){const $=S+B,C=I+B;y===!0?c.push(C,C+1,$):c.push(C+1,C,$),w+=3}u.addGroup(f,w,y===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Es extends Vt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ir{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,p=(o-c)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Pe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],o=[],a=new N,l=new bt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new N)}s[0]=new N,o[0]=new N;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),d<=u&&(u=d,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Mt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Mt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Mm extends ir{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=u-this.aY;l=h*c-p*d+this.aX,u=h*d+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Lw extends Mm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Sm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,d){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+d)+(l-a)/d;h*=c,p*=c,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const Tg=new N,Ag=new N,ef=new Sm,tf=new Sm,nf=new Sm;class py extends ir{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Ag.subVectors(r[0],r[1]).add(r[0]),u=Ag);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Tg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Tg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(d),p),M=Math.pow(d.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(c),p);M<1e-4&&(M=1),m<1e-4&&(m=M),v<1e-4&&(v=M),ef.initNonuniformCatmullRom(u.x,d.x,h.x,c.x,m,M,v),tf.initNonuniformCatmullRom(u.y,d.y,h.y,c.y,m,M,v),nf.initNonuniformCatmullRom(u.z,d.z,h.z,c.z,m,M,v)}else this.curveType==="catmullrom"&&(ef.initCatmullRom(u.x,d.x,h.x,c.x,this.tension),tf.initCatmullRom(u.y,d.y,h.y,c.y,this.tension),nf.initCatmullRom(u.z,d.z,h.z,c.z,this.tension));return i.set(ef.calc(l),tf.calc(l),nf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Iw(n,e){const t=1-n;return t*t*e}function Nw(n,e){return 2*(1-n)*n*e}function Dw(n,e){return n*n*e}function za(n,e,t,i){return Iw(n,e)+Nw(n,t)+Dw(n,i)}function Uw(n,e){const t=1-n;return t*t*t*e}function Fw(n,e){const t=1-n;return 3*t*t*n*e}function Ow(n,e){return 3*(1-n)*n*n*e}function zw(n,e){return n*n*n*e}function ka(n,e,t,i,r){return Uw(n,e)+Fw(n,t)+Ow(n,i)+zw(n,r)}class my extends ir{constructor(e=new Pe,t=new Pe,i=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Pe){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ka(e,r.x,s.x,o.x,a.x),ka(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kw extends ir{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ka(e,r.x,s.x,o.x,a.x),ka(e,r.y,s.y,o.y,a.y),ka(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gy extends ir{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bw extends ir{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vy extends ir{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(za(e,r.x,s.x,o.x),za(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xy extends ir{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(za(e,r.x,s.x,o.x),za(e,r.y,s.y,o.y),za(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _y extends ir{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(bg(a,l.x,u.x,c.x,d.x),bg(a,l.y,u.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}}var tp=Object.freeze({__proto__:null,ArcCurve:Lw,CatmullRomCurve3:py,CubicBezierCurve:my,CubicBezierCurve3:kw,EllipseCurve:Mm,LineCurve:gy,LineCurve3:Bw,QuadraticBezierCurve:vy,QuadraticBezierCurve3:xy,SplineCurve:_y});class Hw extends ir{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tp[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new tp[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Rg extends Hw{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new gy(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new vy(this.currentPoint.clone(),new Pe(e,t),new Pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new my(this.currentPoint.clone(),new Pe(e,t),new Pe(i,r),new Pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new _y(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Mm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class yy extends Rg{constructor(e){super(e),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Rg().fromJSON(r))}return this}}function Gw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=My(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=qw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,d=l;for(let h=t;h<r;h+=t){const p=n[h],m=n[h+1];p<a&&(a=p),m<l&&(l=m),p>c&&(c=p),m>d&&(d=m)}u=Math.max(c-a,d-l),u=u!==0?32767/u:0}return cl(s,o,t,a,l,u,0),o}function My(n,e,t,i,r){let s;if(r===rE(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Cg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Cg(o/i|0,n[o],n[o+1],s);return s&&Ho(s,s.next)&&(fl(s),s=s.next),s}function Fs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ho(t,t.next)||rn(t.prev,t,t.next)===0)){if(fl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function cl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Qw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?Ww(n,i,r,s):Vw(n)){e.push(l.i,n.i,u.i),fl(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=Xw(Fs(n),e),cl(n,e,t,i,r,s,2)):o===2&&$w(n,e,t,i,r,s):cl(Fs(n),e,t,i,r,s,1);break}}}function Vw(n){const e=n.prev,t=n,i=n.next;if(rn(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),d=Math.min(a,l,u),h=Math.max(r,s,o),p=Math.max(a,l,u);let m=i.next;for(;m!==e;){if(m.x>=c&&m.x<=h&&m.y>=d&&m.y<=p&&wa(r,a,s,l,o,u,m.x,m.y)&&rn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ww(n,e,t,i){const r=n.prev,s=n,o=n.next;if(rn(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,d=s.y,h=o.y,p=Math.min(a,l,u),m=Math.min(c,d,h),M=Math.max(a,l,u),v=Math.max(c,d,h),f=np(p,m,e,t,i),g=np(M,v,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=f&&y&&y.z<=g;){if(_.x>=p&&_.x<=M&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&wa(a,c,l,d,u,h,_.x,_.y)&&rn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=M&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&wa(a,c,l,d,u,h,y.x,y.y)&&rn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=M&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&wa(a,c,l,d,u,h,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=M&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&wa(a,c,l,d,u,h,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ho(i,r)&&wy(i,t,t.next,r)&&hl(i,r)&&hl(r,i)&&(e.push(i.i,t.i,r.i),fl(t),fl(t.next),t=n=r),t=t.next}while(t!==n);return Fs(t)}function $w(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tE(o,a)){let l=Ey(o,a);o=Fs(o,o.next),l=Fs(l,l.next),cl(o,e,t,i,r,s,0),cl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function qw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=My(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(eE(u))}r.sort(Yw);for(let s=0;s<r.length;s++)t=Kw(r[s],t);return t}function Yw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Kw(n,e){const t=Zw(n,e);if(!t)return e;const i=Ey(t,n);return Fs(i,i.next),Fs(t,t.next)}function Zw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Ho(n,t))return t;do{if(Ho(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Sy(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);hl(t,n)&&(d<c||d===c&&(t.x>o.x||t.x===o.x&&Jw(o,t)))&&(o=t,c=d)}t=t.next}while(t!==a);return o}function Jw(n,e){return rn(n.prev,n,e.prev)<0&&rn(e.next,n,n.next)<0}function Qw(n,e,t,i){let r=n;do r.z===0&&(r.z=np(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,jw(r)}function jw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function np(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function eE(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Sy(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function wa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Sy(n,e,t,i,r,s,o,a)}function tE(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nE(n,e)&&(hl(n,e)&&hl(e,n)&&iE(n,e)&&(rn(n.prev,n,e.prev)||rn(n,e.prev,e))||Ho(n,e)&&rn(n.prev,n,n.next)>0&&rn(e.prev,e,e.next)>0)}function rn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ho(n,e){return n.x===e.x&&n.y===e.y}function wy(n,e,t,i){const r=cu(rn(n,e,t)),s=cu(rn(n,e,i)),o=cu(rn(t,i,n)),a=cu(rn(t,i,e));return!!(r!==s&&o!==a||r===0&&uu(n,t,e)||s===0&&uu(n,i,e)||o===0&&uu(t,n,i)||a===0&&uu(t,e,i))}function uu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cu(n){return n>0?1:n<0?-1:0}function nE(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&wy(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hl(n,e){return rn(n.prev,n,n.next)<0?rn(n,e,n.next)>=0&&rn(n,n.prev,e)>=0:rn(n,e,n.prev)<0||rn(n,n.next,e)<0}function iE(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ey(n,e){const t=ip(n.i,n.x,n.y),i=ip(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Cg(n,e,t,i){const r=ip(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function fl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ip(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rE(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class sE{static triangulate(e,t,i=2){return Gw(e,t,i)}}class Ba{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Ba.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Pg(e),Lg(i,e);let o=e.length;t.forEach(Pg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Lg(i,t[l]);const a=sE.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Pg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Lg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ai extends Jt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,d=e/a,h=t/l,p=[],m=[],M=[],v=[];for(let f=0;f<c;f++){const g=f*h-o;for(let _=0;_<u;_++){const y=_*d-s;m.push(y,-g,0),M.push(0,0,1),v.push(_/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<a;g++){const _=g+u*f,y=g+u*(f+1),S=g+1+u*(f+1),A=g+1+u*f;p.push(_,y,A),p.push(y,S,A)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(M,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.width,e.height,e.widthSegments,e.heightSegments)}}class wm extends Jt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let d=e;const h=(t-e)/r,p=new N,m=new Pe;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const f=s+v/i*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,c.push(m.x,m.y)}d+=h}for(let M=0;M<r;M++){const v=M*(i+1);for(let f=0;f<i;f++){const g=f+v,_=g,y=g+i+1,S=g+i+2,A=g+1;a.push(_,y,A),a.push(y,S,A)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Em extends Jt{constructor(e=new yy([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(s,3)),this.setAttribute("uv",new vt(o,2));function u(c){const d=r.length/3,h=c.extractPoints(t);let p=h.shape;const m=h.holes;Ba.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,f=m.length;v<f;v++){const g=m[v];Ba.isClockWise(g)===!0&&(m[v]=g.reverse())}const M=Ba.triangulateShape(p,m);for(let v=0,f=m.length;v<f;v++){const g=m[v];p=p.concat(g)}for(let v=0,f=p.length;v<f;v++){const g=p[v];r.push(g.x,g.y,0),s.push(0,0,1),o.push(g.x,g.y)}for(let v=0,f=M.length;v<f;v++){const g=M[v],_=g[0]+d,y=g[1]+d,S=g[2]+d;i.push(_,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return oE(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new Em(i,e.curveSegments)}}function oE(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Xt extends Jt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],d=new N,h=new N,p=[],m=[],M=[],v=[];for(let f=0;f<=i;f++){const g=[],_=f/i,y=o+_*a,S=e*Math.cos(y),A=Math.sqrt(e*e-S*S);let x=0;f===0&&o===0?x=.5/t:f===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const L=w/t,R=r+L*s;d.x=-A*Math.cos(R),d.y=S,d.z=A*Math.sin(R),m.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),v.push(L+x,1-_),g.push(u++)}c.push(g)}for(let f=0;f<i;f++)for(let g=0;g<t;g++){const _=c[f][g+1],y=c[f][g],S=c[f+1][g],A=c[f+1][g+1];(f!==0||o>0)&&p.push(_,y,A),(f!==i-1||l<Math.PI)&&p.push(y,S,A)}this.setIndex(p),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(M,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mr extends Jt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],d=[],h=new N,p=new N,m=new N;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let f=0;f<=r;f++){const g=f/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),u.push(p.x,p.y,p.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(p,h).normalize(),c.push(m.x,m.y,m.z),d.push(f/r),d.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const f=(r+1)*M+v-1,g=(r+1)*(M-1)+v-1,_=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(f,g,y),l.push(g,_,y)}this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Tm extends Jt{constructor(e=new xy(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,u=new Pe;let c=new N;const d=[],h=[],p=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(p,2));function M(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),g(),f()}function v(_){c=e.getPointAt(_/t,c);const y=o.normals[_],S=o.binormals[_];for(let A=0;A<=r;A++){const x=A/r*Math.PI*2,w=Math.sin(x),L=-Math.cos(x);l.x=L*y.x+w*S.x,l.y=L*y.y+w*S.y,l.z=L*y.z+w*S.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const S=(r+1)*(_-1)+(y-1),A=(r+1)*_+(y-1),x=(r+1)*_+y,w=(r+1)*(_-1)+y;m.push(S,A,w),m.push(A,x,w)}}function g(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)u.x=_/t,u.y=y/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Tm(new tp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Go(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Ig(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Ig(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Xn(n){const e={};for(let t=0;t<n.length;t++){const i=Go(n[t]);for(const r in i)e[r]=i[r]}return e}function Ig(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function aE(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ty(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const dl={clone:Go,merge:Xn};var lE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lE,this.fragmentShader=uE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Go(e.uniforms),this.uniformsGroups=aE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new lt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new at().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ay extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Je extends hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jd,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cE extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hE extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Jc extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class by extends Jc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const rf=new bt,Ng=new N,Dg=new N;class Am{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ul,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ng.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ng),Dg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===ll||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const hu=new N,fu=new us,qi=new N;class Ry extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hu,fu,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,fu,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(hu,fu,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hu,fu,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Dr=new N,Ug=new Pe,Fg=new Pe;class ri extends Ry{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ec*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ph*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(Ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,Ug,Fg),t.subVectors(Fg,Ug)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ph*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class fE extends Am{constructor(){super(new ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Ec*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Cy extends Jc{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new fE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class dE extends Am{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0}}class Cc extends Jc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new dE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bm extends Ry{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pE extends Am{constructor(){super(new bm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rp extends Jc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new pE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const so=-90,oo=1;class sp extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ri(so,oo,e,t);r.layers=this.layers,this.add(r);const s=new ri(so,oo,e,t);s.layers=this.layers,this.add(s);const o=new ri(so,oo,e,t);o.layers=this.layers,this.add(o);const a=new ri(so,oo,e,t);a.layers=this.layers,this.add(a);const l=new ri(so,oo,e,t);l.layers=this.layers,this.add(l);const u=new ri(so,oo,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class mE extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class gE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=vE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function vE(){this._document.hidden===!1&&this.reset()}function Og(n,e,t,i){const r=xE(i);switch(t){case Y_:return n*e;case pm:return n*e/r.components*r.byteLength;case mm:return n*e/r.components*r.byteLength;case Ds:return n*e*2/r.components*r.byteLength;case gm:return n*e*2/r.components*r.byteLength;case K_:return n*e*3/r.components*r.byteLength;case Qi:return n*e*4/r.components*r.byteLength;case vm:return n*e*4/r.components*r.byteLength;case ku:case Bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hu:case Gu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ed:case Ad:return Math.max(n,16)*Math.max(e,8)/4;case wd:case Td:return Math.max(n,8)*Math.max(e,8)/2;case bd:case Rd:case Pd:case Ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cd:case xc:case Id:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Od:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $d:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qd:case Yd:case Kd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zd:case Jd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _c:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xE(n){switch(n){case pi:case W_:return{byteLength:1,components:1};case al:case X_:case Jn:return{byteLength:2,components:1};case fm:case dm:return{byteLength:2,components:4};case tr:case hm:case Bi:return{byteLength:4,components:1};case $_:case q_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rm}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Py(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function _E(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,c);else{d.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<d.length;p++){const m=d[h],M=d[p];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++h,d[h]=M)}d.length=h+1;for(let p=0,m=d.length;p<m;p++){const M=d[p];n.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var yE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ME=`#ifdef USE_ALPHAHASH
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
#endif`,SE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,EE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,TE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,AE=`#ifdef USE_AOMAP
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
#endif`,bE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RE=`#ifdef USE_BATCHING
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
#endif`,CE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,LE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NE=`#ifdef USE_IRIDESCENCE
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
#endif`,DE=`#ifdef USE_BUMPMAP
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
#endif`,UE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,BE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,HE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,GE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,VE=`#define PI 3.141592653589793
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
} // validated`,WE=`vec3 transformedNormal = objectNormal;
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
#endif`,XE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$E=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,YE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KE="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JE=`#ifdef USE_ENVMAP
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
#endif`,QE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jE=`#ifdef USE_ENVMAP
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
#endif`,eT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tT=`#ifdef USE_ENVMAP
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
#endif`,nT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oT=`#ifdef USE_GRADIENTMAP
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
}`,aT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hT=`#ifdef USE_ENVMAP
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
#endif`,fT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gT=`PhysicalMaterial material;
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
#endif`,vT=`uniform sampler2D dfgLUT;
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
}`,xT=`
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
#endif`,_T=`#if defined( RE_IndirectDiffuse )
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
#endif`,yT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ST=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ET=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CT=`#if defined( USE_POINTS_UV )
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
#endif`,PT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,IT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NT=`#if defined( USE_MORPHCOLORS )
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
#endif`,DT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UT=`#ifdef USE_MORPHTARGETS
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
#endif`,FT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,GT=`#ifdef USE_NORMALMAP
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
#endif`,VT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$T=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,YT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rA=`float getShadowMask() {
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
}`,sA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oA=`#ifdef USE_SKINNING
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
#endif`,aA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lA=`#ifdef USE_SKINNING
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
#endif`,uA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dA=`#ifdef USE_TRANSMISSION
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
#endif`,pA=`#ifdef USE_TRANSMISSION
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
#endif`,mA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yA=`uniform sampler2D t2D;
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SA=`uniform float backgroundBlurriness;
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TA=`#include <common>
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
}`,AA=`#if DEPTH_PACKING == 3200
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
}`,bA=`#define DISTANCE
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
}`,RA=`#define DISTANCE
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
}`,CA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LA=`uniform float scale;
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
}`,IA=`uniform vec3 diffuse;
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
}`,NA=`#include <common>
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
}`,DA=`uniform vec3 diffuse;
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
}`,UA=`#define LAMBERT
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
}`,FA=`#define LAMBERT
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
}`,OA=`#define MATCAP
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
}`,zA=`#define MATCAP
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
}`,kA=`#define NORMAL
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
}`,BA=`#define NORMAL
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
}`,HA=`#define PHONG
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
}`,GA=`#define PHONG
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
}`,VA=`#define STANDARD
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
}`,WA=`#define STANDARD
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
}`,XA=`#define TOON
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
}`,$A=`#define TOON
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
}`,qA=`uniform float size;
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
}`,YA=`uniform vec3 diffuse;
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
}`,KA=`#include <common>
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
}`,ZA=`uniform vec3 color;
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
}`,JA=`uniform float rotation;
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
}`,QA=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:yE,alphahash_pars_fragment:ME,alphamap_fragment:SE,alphamap_pars_fragment:wE,alphatest_fragment:EE,alphatest_pars_fragment:TE,aomap_fragment:AE,aomap_pars_fragment:bE,batching_pars_vertex:RE,batching_vertex:CE,begin_vertex:PE,beginnormal_vertex:LE,bsdfs:IE,iridescence_fragment:NE,bumpmap_pars_fragment:DE,clipping_planes_fragment:UE,clipping_planes_pars_fragment:FE,clipping_planes_pars_vertex:OE,clipping_planes_vertex:zE,color_fragment:kE,color_pars_fragment:BE,color_pars_vertex:HE,color_vertex:GE,common:VE,defaultnormal_vertex:WE,displacementmap_pars_vertex:XE,displacementmap_vertex:$E,emissivemap_fragment:qE,emissivemap_pars_fragment:YE,colorspace_fragment:KE,colorspace_pars_fragment:ZE,envmap_fragment:JE,envmap_common_pars_fragment:QE,envmap_pars_fragment:jE,envmap_pars_vertex:eT,envmap_physical_pars_fragment:hT,envmap_vertex:tT,fog_vertex:nT,fog_pars_vertex:iT,fog_fragment:rT,fog_pars_fragment:sT,gradientmap_pars_fragment:oT,lightmap_pars_fragment:aT,lights_lambert_fragment:lT,lights_lambert_pars_fragment:uT,lights_pars_begin:cT,lights_toon_fragment:fT,lights_toon_pars_fragment:dT,lights_phong_fragment:pT,lights_phong_pars_fragment:mT,lights_physical_fragment:gT,lights_physical_pars_fragment:vT,lights_fragment_begin:xT,lights_fragment_maps:_T,lights_fragment_end:yT,lightprobes_pars_fragment:MT,logdepthbuf_fragment:ST,logdepthbuf_pars_fragment:wT,logdepthbuf_pars_vertex:ET,logdepthbuf_vertex:TT,map_fragment:AT,map_pars_fragment:bT,map_particle_fragment:RT,map_particle_pars_fragment:CT,metalnessmap_fragment:PT,metalnessmap_pars_fragment:LT,morphinstance_vertex:IT,morphcolor_vertex:NT,morphnormal_vertex:DT,morphtarget_pars_vertex:UT,morphtarget_vertex:FT,normal_fragment_begin:OT,normal_fragment_maps:zT,normal_pars_fragment:kT,normal_pars_vertex:BT,normal_vertex:HT,normalmap_pars_fragment:GT,clearcoat_normal_fragment_begin:VT,clearcoat_normal_fragment_maps:WT,clearcoat_pars_fragment:XT,iridescence_pars_fragment:$T,opaque_fragment:qT,packing:YT,premultiplied_alpha_fragment:KT,project_vertex:ZT,dithering_fragment:JT,dithering_pars_fragment:QT,roughnessmap_fragment:jT,roughnessmap_pars_fragment:eA,shadowmap_pars_fragment:tA,shadowmap_pars_vertex:nA,shadowmap_vertex:iA,shadowmask_pars_fragment:rA,skinbase_vertex:sA,skinning_pars_vertex:oA,skinning_vertex:aA,skinnormal_vertex:lA,specularmap_fragment:uA,specularmap_pars_fragment:cA,tonemapping_fragment:hA,tonemapping_pars_fragment:fA,transmission_fragment:dA,transmission_pars_fragment:pA,uv_pars_fragment:mA,uv_pars_vertex:gA,uv_vertex:vA,worldpos_vertex:xA,background_vert:_A,background_frag:yA,backgroundCube_vert:MA,backgroundCube_frag:SA,cube_vert:wA,cube_frag:EA,depth_vert:TA,depth_frag:AA,distance_vert:bA,distance_frag:RA,equirect_vert:CA,equirect_frag:PA,linedashed_vert:LA,linedashed_frag:IA,meshbasic_vert:NA,meshbasic_frag:DA,meshlambert_vert:UA,meshlambert_frag:FA,meshmatcap_vert:OA,meshmatcap_frag:zA,meshnormal_vert:kA,meshnormal_frag:BA,meshphong_vert:HA,meshphong_frag:GA,meshphysical_vert:VA,meshphysical_frag:WA,meshtoon_vert:XA,meshtoon_frag:$A,points_vert:qA,points_frag:YA,shadow_vert:KA,shadow_frag:ZA,sprite_vert:JA,sprite_frag:QA},ke={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Zi={basic:{uniforms:Xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Xn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Xn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Xn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new lt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Xn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Xn([ke.points,ke.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Xn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Xn([ke.common,ke.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Xn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Xn([ke.sprite,ke.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Xn([ke.common,ke.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Xn([ke.lights,ke.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Zi.physical={uniforms:Xn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const du={r:0,b:0,g:0},jA=new bt,Ly=new at;Ly.set(-1,0,0,0,1,0,0,0,1);function e2(n,e,t,i,r,s){const o=new lt(0);let a=r===!0?0:1,l,u,c=null,d=0,h=null;function p(g){let _=g.isScene===!0?g.background:null;if(_&&_.isTexture){const y=g.backgroundBlurriness>0;_=e.get(_,y)}return _}function m(g){let _=!1;const y=p(g);y===null?v(o,a):y&&y.isColor&&(v(y,1),_=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(g,_){const y=p(_);y&&y.isCubeTexture?(u===void 0&&(u=new me(new Yt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Go(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jA.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ly),u.material.toneMapped=Tt.getTransfer(y.colorSpace)!==Ft,(c!==y||d!==y.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=y,d=y.version,h=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new Ai(2,2),new kn({name:"BackgroundMaterial",uniforms:Go(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||d!==y.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=y,d=y.version,h=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,_){g.getRGB(du,Ty(n)),t.buffers.color.setClear(du.r,du.g,du.b,_,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,_=1){o.set(g),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:M,dispose:f}}function t2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(I,B,$,C,U){let Z=!1;const Y=d(I,C,$,B);s!==Y&&(s=Y,u(s.object)),Z=p(I,C,$,U),Z&&m(I,C,$,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(I,B,$,C),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function u(I){return n.bindVertexArray(I)}function c(I){return n.deleteVertexArray(I)}function d(I,B,$,C){const U=C.wireframe===!0;let Z=i[B.id];Z===void 0&&(Z={},i[B.id]=Z);const Y=I.isInstancedMesh===!0?I.id:0;let W=Z[Y];W===void 0&&(W={},Z[Y]=W);let k=W[$.id];k===void 0&&(k={},W[$.id]=k);let q=k[U];return q===void 0&&(q=h(l()),k[U]=q),q}function h(I){const B=[],$=[],C=[];for(let U=0;U<t;U++)B[U]=0,$[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:$,attributeDivisors:C,object:I,attributes:{},index:null}}function p(I,B,$,C){const U=s.attributes,Z=B.attributes;let Y=0;const W=$.getAttributes();for(const k in W)if(W[k].location>=0){const G=U[k];let ie=Z[k];if(ie===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),G===void 0||G.attribute!==ie||ie&&G.data!==ie.data)return!0;Y++}return s.attributesNum!==Y||s.index!==C}function m(I,B,$,C){const U={},Z=B.attributes;let Y=0;const W=$.getAttributes();for(const k in W)if(W[k].location>=0){let G=Z[k];G===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(G=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(G=I.instanceColor));const ie={};ie.attribute=G,G&&G.data&&(ie.data=G.data),U[k]=ie,Y++}s.attributes=U,s.attributesNum=Y,s.index=C}function M(){const I=s.newAttributes;for(let B=0,$=I.length;B<$;B++)I[B]=0}function v(I){f(I,0)}function f(I,B){const $=s.newAttributes,C=s.enabledAttributes,U=s.attributeDivisors;$[I]=1,C[I]===0&&(n.enableVertexAttribArray(I),C[I]=1),U[I]!==B&&(n.vertexAttribDivisor(I,B),U[I]=B)}function g(){const I=s.newAttributes,B=s.enabledAttributes;for(let $=0,C=B.length;$<C;$++)B[$]!==I[$]&&(n.disableVertexAttribArray($),B[$]=0)}function _(I,B,$,C,U,Z,Y){Y===!0?n.vertexAttribIPointer(I,B,$,U,Z):n.vertexAttribPointer(I,B,$,C,U,Z)}function y(I,B,$,C){M();const U=C.attributes,Z=$.getAttributes(),Y=B.defaultAttributeValues;for(const W in Z){const k=Z[W];if(k.location>=0){let q=U[W];if(q===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){const G=q.normalized,ie=q.itemSize,Ae=e.get(q);if(Ae===void 0)continue;const O=Ae.buffer,de=Ae.type,Me=Ae.bytesPerElement,xe=de===n.INT||de===n.UNSIGNED_INT||q.gpuType===hm;if(q.isInterleavedBufferAttribute){const se=q.data,Q=se.isInterleavedBuffer===!0?se.stride:se.itemSize,ge=q.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ve=0;ve<k.locationSize;ve++)f(k.location+ve,se.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ve=0;ve<k.locationSize;ve++)v(k.location+ve);n.bindBuffer(n.ARRAY_BUFFER,O);for(let ve=0;ve<k.locationSize;ve++)_(k.location+ve,ie/k.locationSize,de,G,Q*Me,(ge+ie/k.locationSize*ve)*Me,xe)}else{if(q.isInstancedBufferAttribute){for(let se=0;se<k.locationSize;se++)f(k.location+se,q.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let se=0;se<k.locationSize;se++)v(k.location+se);n.bindBuffer(n.ARRAY_BUFFER,O);for(let se=0;se<k.locationSize;se++)_(k.location+se,ie/k.locationSize,de,G,ie*Me,ie/k.locationSize*se*Me,xe)}}else if(Y!==void 0){const G=Y[W];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(k.location,G);break;case 3:n.vertexAttrib3fv(k.location,G);break;case 4:n.vertexAttrib4fv(k.location,G);break;default:n.vertexAttrib1fv(k.location,G)}}}}g()}function S(){L();for(const I in i){const B=i[I];for(const $ in B){const C=B[$];for(const U in C){const Z=C[U];for(const Y in Z)c(Z[Y].object),delete Z[Y];delete C[U]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;const B=i[I.id];for(const $ in B){const C=B[$];for(const U in C){const Z=C[U];for(const Y in Z)c(Z[Y].object),delete Z[Y];delete C[U]}}delete i[I.id]}function x(I){for(const B in i){const $=i[B];for(const C in $){const U=$[C];if(U[I.id]===void 0)continue;const Z=U[I.id];for(const Y in Z)c(Z[Y].object),delete Z[Y];delete U[I.id]}}}function w(I){for(const B in i){const $=i[B],C=I.isInstancedMesh===!0?I.id:0,U=$[C];if(U!==void 0){for(const Z in U){const Y=U[Z];for(const W in Y)c(Y[W].object),delete Y[W];delete U[Z]}delete $[C],Object.keys($).length===0&&delete i[B]}}}function L(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:v,disableUnusedAttributes:g}}function n2(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=u[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function i2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Qi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const w=x===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pi&&x!==Bi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(it("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,maxSamples:S,samples:A}}function r2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new kr,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,p){const m=d.clippingPlanes,M=d.clipIntersection,v=d.clipShadows,f=n.get(d);if(!r||m===null||m.length===0||s&&!v)s?c(null):u();else{const g=s?0:i,_=g*4;let y=f.clippingState||null;l.value=y,y=c(m,h,_,p);for(let S=0;S!==_;++S)y[S]=t[S];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,p,m){const M=d!==null?d.length:0;let v=null;if(M!==0){if(v=l.value,m!==!0||v===null){const f=p+M*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let _=0,y=p;_!==M;++_,y+=4)o.copy(d[_]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class Rm extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new hy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yt(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ci,blending:bs});s.uniforms.tEquirect.value=t;const o=new me(r,s),a=t.minFilter;return t.minFilter===Xr&&(t.minFilter=oi),new sp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const zg=256,s2=3,o2=20,Iy=256,Ny=16,a2=3,l2=new N,u2=new lt;class Pc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sp(1,10,null),this._boxMesh=new me(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=l2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(u2));const v=new sp(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zg,nw(e))}_fromTexture(e,t){e.mapping===zo||e.mapping===sl?this._setSize(e.image.length===0?zg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=kg(e,!1,!1),i=Math.log2(e)-s2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zo||e.mapping===sl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=c2(),this._integrationMaterial=h2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ny);for(let o=0;o<=i;o++){const a=Pc.lodToRoughness(o,i);if(o>i-a2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Iy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=f2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function kg(n,e,t){return new Rm(n,{minFilter:Xr,generateMipmaps:e,type:Jn,colorSpace:yc,depthBuffer:t})}function _l(n,e,t){return new kn({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:ci,blending:bs,depthTest:!1,depthWrite:!1})}function c2(){return _l("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iy}u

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
	`)}function h2(){return _l("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ny}},`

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
	`)}function f2(){return _l("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o2}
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
	`)}function Bg(){return _l("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hg(){return _l("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function d2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===zu||p===Ah)if(e.has(h)){const m=e.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const M=new Rm(m.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",u),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,m=p===zu||p===Ah,M=p===zo||p===sl;if(m||M){let v=t.get(h);const f=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Pc(n)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const g=h.image;return m&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new Pc(n)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function a(h,p){return p===zu?h.mapping=zo:p===Ah&&(h.mapping=sl),h}function l(h){let p=0;const m=6;for(let M=0;M<m;M++)h[M]!==void 0&&p++;return p===m}function u(h){const p=h.target;p.removeEventListener("dispose",u);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function p2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Vu("WebGLRenderer: "+i+" extension not supported."),r}}}function m2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const M=s.get(m);M&&(e.remove(M),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function u(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function c(m){const M=m.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function d(m){const M=m.index,v=m.attributes.position;let f=0;if(v===void 0)return;const g=M!==null?M.array.length:v.array.length/3-1,_=v.count>=65535?ly:ay,y=new _(Math.ceil(g/3)*6,1),S=y.array;if(M!==null){const x=M.array;f=M.version;for(let w=0,L=0;w<g;w+=3){const R=x[w+0],I=x[w+1],B=x[w+2];S[L++]=R,S[L++]=I,S[L++]=I,S[L++]=B,S[L++]=B,S[L++]=R}}else{f=v.version;for(let x=0,w=0;x<g;x+=3){const L=x+0,R=x+1,I=x+2;S[w++]=L,S[w++]=R,S[w++]=R,S[w++]=I,S[w++]=I,S[w++]=L}}y.version=f;const A=s.get(m);A&&e.remove(A),s.set(m,y)}function h(m){const M=s.get(m);if(M){const v=m.index;v!==null&&M.version<v.version&&d(m)}else d(m);return s.get(m)}function p(){for(const m in r){const M=r[m].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:h,dispose:p}}function g2(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function u(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,d*o,p),t.update(h,i,p))}function c(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,p);let M=0;for(let v=0;v<p;v++)M+=h[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function v2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:It("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function x2(n,e,t){const i=new WeakMap,r=new nn;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let R=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let S=a.attributes.position.count*y,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const x=new Float32Array(S*A*4*d),w=new iy(x,S,A,d);w.type=Bi,w.needsUpdate=!0;const L=y*4;for(let I=0;I<d;I++){const B=f[I],$=g[I],C=_[I],U=S*A*4*I;for(let Z=0;Z<B.count;Z++){const Y=Z*L;m===!0&&(r.fromBufferAttribute(B,Z),x[U+Y+0]=r.x,x[U+Y+1]=r.y,x[U+Y+2]=r.z,x[U+Y+3]=0),M===!0&&(r.fromBufferAttribute($,Z),x[U+Y+4]=r.x,x[U+Y+5]=r.y,x[U+Y+6]=r.z,x[U+Y+7]=0),v===!0&&(r.fromBufferAttribute(C,Z),x[U+Y+8]=r.x,x[U+Y+9]=r.y,x[U+Y+10]=r.z,x[U+Y+11]=C.itemSize===4?r.w:1)}}h={count:d,texture:w,size:new Pe(S,A)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const M=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function _2(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,d=u.geometry,h=e.get(u,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const y2={[sm]:"LINEAR_TONE_MAPPING",[om]:"REINHARD_TONE_MAPPING",[am]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[um]:"AGX_TONE_MAPPING",[cm]:"NEUTRAL_TONE_MAPPING",[lm]:"CUSTOM_TONE_MAPPING"};function M2(n,e,t,i,r,s){const o=new Qn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Jt;c.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new vt([0,2,0,0,2,0],2));const d=new Ay({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new me(c,d),p=new bm(-1,1,1,-1,0,1);let m=null,M=null,v=!1,f,g=null,_=[],y=!1;this.setSize=function(S,A){o.setSize(S,A),a!==null&&a.setSize(S,A),l!==null&&l.setSize(S,A);for(let x=0;x<_.length;x++){const w=_[x];w.setSize&&w.setSize(S,A)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;const A=o.width,x=o.height;_.length>0&&a===null&&(a=new Qn(A,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(A,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&_.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&u===null&&(u=new Bo(A,x),s===!0&&(u.format=$r,u.type=ko)),o.dispose(),o.depthTexture=w?u:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<_.length;L++){const R=_[L];R.setSize&&R.setSize(A,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(S,A){if(v||S.toneMapping===_r&&_.length===0)return!1;if(g=A,A!==null){const x=A.width,w=A.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&S.setRenderTarget(o),f=S.toneMapping,S.toneMapping=_r,!0},this.hasRenderPass=function(){return y},this.end=function(S,A){S.toneMapping=f,v=!0;let x=o,w=a;for(let L=0;L<_.length;L++){const R=_[L];R.enabled!==!1&&(R.render(S,w,x,A),R.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(m!==S.outputColorSpace||M!==S.toneMapping){m=S.outputColorSpace,M=S.toneMapping,d.defines={},Tt.getTransfer(m)===Ft&&(d.defines.SRGB_TRANSFER="");const L=y2[M];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(g),S.render(h,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const Dy=new Bn,Uy=new Bo(1,1),Fy=new fy(1),Oy=new iy,zy=new lw,ky=new hy,Gg=[],Vg=[],Wg=new Float32Array(16),Xg=new Float32Array(9),$g=new Float32Array(4);function Yo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Gg[r];if(s===void 0&&(s=new Float32Array(r),Gg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qc(n,e){let t=Vg[e];t===void 0&&(t=new Int32Array(e),Vg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function S2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function w2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function E2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function T2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function A2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;$g.set(i),n.uniformMatrix2fv(this.addr,!1,$g),yn(t,i)}}function b2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;Xg.set(i),n.uniformMatrix3fv(this.addr,!1,Xg),yn(t,i)}}function R2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,i))return;Wg.set(i),n.uniformMatrix4fv(this.addr,!1,Wg),yn(t,i)}}function C2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function P2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function L2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function I2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function N2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function D2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function U2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function F2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function jc(n){return n.version===0&&(n.compareFunction=Q_,n.needsUpdate=!0),n}function O2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=jc(Uy):s=Dy,t.setTexture2D(e||s,r)}function z2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||zy,r)}function k2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=jc(Fy):s=ky,t.setTextureCube(e||s,r)}function B2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Oy,r)}function H2(n){switch(n){case 5126:return S2;case 35664:return w2;case 35665:return E2;case 35666:return T2;case 35674:return A2;case 35675:return b2;case 35676:return R2;case 5124:case 35670:return C2;case 35667:case 35671:return P2;case 35668:case 35672:return L2;case 35669:case 35673:return I2;case 5125:return N2;case 36294:return D2;case 36295:return U2;case 36296:return F2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return B2}}function G2(n,e){n.uniform1fv(this.addr,e)}function V2(n,e){const t=Yo(e,this.size,2);n.uniform2fv(this.addr,t)}function W2(n,e){const t=Yo(e,this.size,3);n.uniform3fv(this.addr,t)}function X2(n,e){const t=Yo(e,this.size,4);n.uniform4fv(this.addr,t)}function $2(n,e){const t=Yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function q2(n,e){const t=Yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Y2(n,e){const t=Yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function K2(n,e){n.uniform1iv(this.addr,e)}function Z2(n,e){n.uniform2iv(this.addr,e)}function J2(n,e){n.uniform3iv(this.addr,e)}function Q2(n,e){n.uniform4iv(this.addr,e)}function j2(n,e){n.uniform1uiv(this.addr,e)}function eb(n,e){n.uniform2uiv(this.addr,e)}function tb(n,e){n.uniform3uiv(this.addr,e)}function nb(n,e){n.uniform4uiv(this.addr,e)}function ib(n,e,t){const i=this.cache,r=e.length,s=Qc(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=jc(Uy):o=Dy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function rb(n,e,t){const i=this.cache,r=e.length,s=Qc(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||zy,s[o])}function sb(n,e,t){const i=this.cache,r=e.length,s=Qc(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=jc(Fy):o=ky;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function ob(n,e,t){const i=this.cache,r=e.length,s=Qc(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Oy,s[o])}function ab(n){switch(n){case 5126:return G2;case 35664:return V2;case 35665:return W2;case 35666:return X2;case 35674:return $2;case 35675:return q2;case 35676:return Y2;case 5124:case 35670:return K2;case 35667:case 35671:return Z2;case 35668:case 35672:return J2;case 35669:case 35673:return Q2;case 5125:return j2;case 36294:return eb;case 36295:return tb;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return ob}}class lb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=H2(t.type)}}class ub{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ab(t.type)}}class cb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const sf=/(\w+)(\])?(\[|\.)?/g;function qg(n,e){n.seq.push(e),n.map[e.id]=e}function hb(n,e,t){const i=n.name,r=i.length;for(sf.lastIndex=0;;){const s=sf.exec(i),o=sf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){qg(t,u===void 0?new lb(a,n,e):new ub(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new cb(a),qg(t,d)),t=d}}}class Xu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);hb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Yg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const fb=37297;let db=0;function pb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Kg=new at;function mb(n){Tt._getMatrix(Kg,Tt.workingColorSpace,n);const e=`mat3( ${Kg.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case Mc:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+pb(n.getShaderSource(e),a)}else return s}function gb(n,e){const t=mb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const vb={[sm]:"Linear",[om]:"Reinhard",[am]:"Cineon",[Yc]:"ACESFilmic",[um]:"AgX",[cm]:"Neutral",[lm]:"Custom"};function xb(n,e){const t=vb[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pu=new N;function _b(){Tt.getLuminanceCoefficients(pu);const n=pu.x.toFixed(4),e=pu.y.toFixed(4),t=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Mb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ea(n){return n!==""}function Jg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function op(n){return n.replace(wb,Eb)}function Eb(n,e){const t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return op(t)}const Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jg(n){return n.replace(Tb,Ab)}function Ab(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ev(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const bb={[Ou]:"SHADOWMAP_TYPE_PCF",[Sa]:"SHADOWMAP_TYPE_VSM"};function Rb(n){return bb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Cb={[sl]:"ENVMAP_MODE_REFRACTION"};function Pb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Lb={[G_]:"ENVMAP_BLENDING_MULTIPLY",[B1]:"ENVMAP_BLENDING_MIX",[H1]:"ENVMAP_BLENDING_ADD"};function Ib(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lb[n.combine]||"ENVMAP_BLENDING_NONE"}function Nb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Rb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Pb(t),d=Ib(t),h=yb(t),p=Mb(s),m=r.createProgram();let M,v,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ea).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ea).join(`
`),v.length>0&&(v+=`
`)):(M=[ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),v=[ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?mt.tonemapping_pars_fragment:"",t.toneMapping!==_r?xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,gb("linearToOutputTexel",t.outputColorSpace),_b(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),o=op(o),o=Jg(o,t),o=Qg(o,t),a=op(a),a=Jg(a,t),a=Qg(a,t),o=jg(o),a=jg(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===Z0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Z0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=f+M+o,_=f+v+a,y=Yg(r,r.VERTEX_SHADER,g),S=Yg(r,r.FRAGMENT_SHADER,_);r.attachShader(m,y),r.attachShader(m,S),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function A(R){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(m)||"",B=r.getShaderInfoLog(y)||"",$=r.getShaderInfoLog(S)||"",C=I.trim(),U=B.trim(),Z=$.trim();let Y=!0,W=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,S);else{const k=Zg(r,y,"vertex"),q=Zg(r,S,"fragment");It("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+k+`
`+q)}else C!==""?it("WebGLProgram: Program Info Log:",C):(U===""||Z==="")&&(W=!1);W&&(R.diagnostics={runnable:Y,programLog:C,vertexShader:{log:U,prefix:M},fragmentShader:{log:Z,prefix:v}})}r.deleteShader(y),r.deleteShader(S),x=new Xu(r,m),w=Sb(r,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(m,fb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=db++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=S,this}let Db=0;class Ub{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Fb(e),t.set(e,i)),i}}class Fb{constructor(e){this.id=Db++,this.code=e,this.usedTimes=0}}function Ob(n){return n===Ds||n===xc||n===_c}function zb(n,e,t,i,r,s){const o=new ry,a=new Ub,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,L,R,I,B){const $=R.fog,C=I.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||U,Z),W=h[x.type];let k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&it("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,G=q!==void 0?q.length:0;let ie=0;C.morphAttributes.position!==void 0&&(ie=1),C.morphAttributes.normal!==void 0&&(ie=2),C.morphAttributes.color!==void 0&&(ie=3);let Ae,O,de,Me;if(W){const be=Zi[W];Ae=be.vertexShader,O=be.fragmentShader}else{Ae=x.vertexShader,O=x.fragmentShader;const be=a.getVertexShaderStage(x),nt=a.getFragmentShaderStage(x);a.update(x,be,nt),de=be.id,Me=nt.id}const xe=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),Q=I.isInstancedMesh===!0,ge=I.isBatchedMesh===!0,ve=!!x.map,Oe=!!x.matcap,$e=!!Y,qe=$e&&Y.isPMREMTexture===!0,_t=!!x.aoMap,ut=!!x.lightMap,et=!!x.bumpMap&&x.wireframe===!1,ot=!!x.normalMap,kt=!!x.displacementMap,At=!!x.emissiveMap,zt=!!x.metalnessMap,Bt=!!x.roughnessMap,Ht=x.anisotropy>0,z=x.clearcoat>0,Lt=x.diffuseRoughness>0,ct=x.dispersion>0,gt=x.retroreflectivity>0,Ce=x.iridescence>0,rt=x.sheen>0,De=x.transmission>0,Ze=Ht&&!!x.anisotropyMap,b=z&&!!x.clearcoatMap,E=z&&!!x.clearcoatNormalMap,K=z&&!!x.clearcoatRoughnessMap,ce=Lt&&!!x.diffuseRoughnessMap,ue=Ce&&!!x.iridescenceMap,_e=Ce&&!!x.iridescenceThicknessMap,Se=rt&&!!x.sheenColorMap,re=rt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,ye=!!x.specularColorMap,P=!!x.specularIntensityMap,le=De&&!!x.transmissionMap,ne=De&&!!x.thicknessMap,D=!!x.gradientMap,X=!!x.alphaMap,j=x.alphaTest>0,he=!!x.alphaHash,we=!!x.extensions;let fe=_r;x.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(fe=n.toneMapping);const Ue=qe?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ge={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Ae,fragmentShader:O,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:ge,batchingColor:ge&&I._colorsTexture!==null,instancing:Q,instancingColor:Q&&I.instanceColor!==null,instancingMorph:Q&&I.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ve,matcap:Oe,envMap:$e,envMapMode:$e&&Y.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ue.length-1:null,envMapSize:qe?Ue[0].width:null,aoMap:_t,lightMap:ut,bumpMap:et,normalMap:ot,displacementMap:kt,emissiveMap:At,normalMapObjectSpace:ot&&x.normalMapType===W1,normalMapTangentSpace:ot&&x.normalMapType===jd,packedNormalMap:ot&&x.normalMapType===jd&&Ob(x.normalMap.format),metalnessMap:zt,roughnessMap:Bt,anisotropy:Ht,anisotropyMap:Ze,clearcoat:z,clearcoatMap:b,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:Lt,diffuseRoughnessMap:ce,dispersion:ct,retroreflection:gt,iridescence:Ce,iridescenceMap:ue,iridescenceThicknessMap:_e,sheen:rt,sheenColorMap:Se,sheenRoughnessMap:re,specularMap:oe,specularColorMap:ye,specularIntensityMap:P,transmission:De,transmissionMap:le,thicknessMap:ne,gradientMap:D,opaque:x.transparent===!1&&x.blending===Oa&&x.alphaToCoverage===!1,alphaMap:X,alphaTest:j,alphaHash:he,combine:x.combine,mapUv:ve&&p(x.map.channel),aoMapUv:_t&&p(x.aoMap.channel),lightMapUv:ut&&p(x.lightMap.channel),bumpMapUv:et&&p(x.bumpMap.channel),normalMapUv:ot&&p(x.normalMap.channel),displacementMapUv:kt&&p(x.displacementMap.channel),emissiveMapUv:At&&p(x.emissiveMap.channel),metalnessMapUv:zt&&p(x.metalnessMap.channel),roughnessMapUv:Bt&&p(x.roughnessMap.channel),anisotropyMapUv:Ze&&p(x.anisotropyMap.channel),clearcoatMapUv:b&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(x.sheenRoughnessMap.channel),specularMapUv:oe&&p(x.specularMap.channel),specularColorMapUv:ye&&p(x.specularColorMap.channel),specularIntensityMapUv:P&&p(x.specularIntensityMap.channel),transmissionMapUv:le&&p(x.transmissionMap.channel),thicknessMapUv:ne&&p(x.thicknessMap.channel),alphaMapUv:X&&p(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ot||Ht),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(ve||X),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ie,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:B.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:ve&&x.map.isVideoTexture===!0&&Tt.getTransfer(x.map.colorSpace)===Ft,decodeVideoTextureEmissive:At&&x.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(x.emissiveMap.colorSpace)===Ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Cn,flipSided:x.side===ci,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:we&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&x.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function M(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)w.push(L),w.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(v(w,x),f(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function f(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){const w=h[x.type];let L;if(w){const R=Zi[w];L=dl.clone(R.uniforms)}else L=x.uniforms;return L}function _(x,w){let L=c.get(w);return L!==void 0?++L.usedTimes:(L=new Nb(n,w,x,r),u.push(L),c.set(w,L)),L}function y(x){if(--x.usedTimes===0){const w=u.indexOf(x);u[w]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:g,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:u,dispose:A}}function kb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Bb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function tv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nv(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,m,M,v,f){let g=n[e];return g===void 0?(g={id:h.id,object:h,geometry:p,material:m,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:v,group:f},n[e]=g):(g.id=h.id,g.object=h,g.geometry=p,g.material=m,g.materialVariant=o(h),g.groupOrder=M,g.renderOrder=h.renderOrder,g.z=v,g.group=f),e++,g}function l(h,p,m,M,v,f,g){g.reversedDepth===!0&&(v=-v);const _=a(h,p,m,M,v,f);m.transmission>0?i.push(_):m.transparent===!0?r.push(_):t.push(_)}function u(h,p,m,M,v,f){const g=a(h,p,m,M,v,f);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function c(h,p){t.length>1&&t.sort(h||Bb),i.length>1&&i.sort(p||tv),r.length>1&&r.sort(p||tv)}function d(){for(let h=e,p=n.length;h<p;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function Hb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new nv,n.set(i,[o])):r>=s.length?(o=new nv,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new lt};break;case"SpotLight":t={position:new N,direction:new N,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Vb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Wb=0;function Xb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $b(n){const e=new Gb,t=Vb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new N);const r=new N,s=new bt,o=new bt;function a(u){let c=0,d=0,h=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let p=0,m=0,M=0,v=0,f=0,g=0,_=0,y=0,S=0,A=0,x=0,w=0,L=0,R=0;u.sort(Xb);for(let B=0,$=u.length;B<$;B++){const C=u[B],U=C.color,Z=C.intensity,Y=C.distance;let W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ds?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=U.r*Z,d+=U.g*Z,h+=U.b*Z;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],Z);R++}else if(C.isSunLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=G,i.sunShadowMap[m]=W;const ie=q.getViewportCount();for(let Ae=0;Ae<ie;Ae++)i.sunShadowMatrix[M+Ae]=q.getMatrix(Ae),i.sunShadowCascade[M+Ae]=q._cascadeData[Ae];M+=ie,m++}i.sun[p]=k,p++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[v]=G,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=C.shadow.matrix,S++}i.directional[v]=k,v++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(U).multiplyScalar(Z),k.distance=Y,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[g]=k;const q=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,q.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[g]=q.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=W,x++}g++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(U).multiplyScalar(Z),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=k,_++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const q=C.shadow,G=t.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[f]=G,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=C.shadow.matrix,A++}i.point[f]=k,f++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(Z),k.groundColor.copy(C.groundColor).multiplyScalar(Z),i.hemi[y]=k,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const I=i.hash;(I.sunLength!==p||I.directionalLength!==v||I.pointLength!==f||I.spotLength!==g||I.rectAreaLength!==_||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==A||I.numSpotShadows!==x||I.numSpotMaps!==w||I.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=_,i.point.length=f,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,I.sunLength=p,I.directionalLength=v,I.pointLength=f,I.spotLength=g,I.rectAreaLength=_,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=A,I.numSpotShadows=x,I.numSpotMaps=w,I.numLightProbes=R,i.version=Wb++)}function l(u,c){let d=0,h=0,p=0,m=0,M=0,v=0;const f=c.matrixWorldInverse;for(let g=0,_=u.length;g<_;g++){const y=u[g];if(y.isSunLight){const S=i.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),d++}else if(y.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),h++}else if(y.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),m++}else if(y.isRectAreaLight){const S=i.rectArea[M];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),o.identity(),s.copy(y.matrixWorld),s.premultiply(f),o.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function iv(n){const e=new $b(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function qb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new iv(n),e.set(r,[a])):s>=o.length?(a=new iv(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`,Zb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Jb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],rv=new bt,pa=new N,of=new N;function Qb(n,e,t){let i=new ul;const r=new Pe,s=new Pe,o=new nn,a=new cE,l=new hE,u={},c=t.maxTextureSize,d={[Ns]:ci,[ci]:Ns,[Cn]:Cn},h=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Yb,fragmentShader:Kb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new Jt;m.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new me(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let f=this.type;this.render=function(A,x,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===k_&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ou);const L=n.getRenderTarget(),R=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(bs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const $=f!==this.type;$&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=A.length;C<U;C++){const Z=A[C],Y=Z.shadow;if(Y===void 0){it("WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const W=Y.getFrameExtents();r.multiply(W),s.copy(Y.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/W.x),r.x=s.x*W.x,Y.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/W.y),r.y=s.y*W.y,Y.mapSize.y=s.y));const k=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=k,Y.map===null||$===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Sa){if(Z.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Qn(r.x,r.y,{format:Ds,type:Jn,minFilter:oi,magFilter:oi,generateMipmaps:!1}),Y.map.texture.name=Z.name+".shadowMap",Y.map.depthTexture=new Bo(r.x,r.y,Bi),Y.map.depthTexture.name=Z.name+".shadowMapDepth",Y.map.depthTexture.format=rs,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Pn,Y.map.depthTexture.magFilter=Pn}else Z.isPointLight?(Y.map=new Rm(r.x),Y.map.depthTexture=new fy(r.x,tr)):(Y.map=new Qn(r.x,r.y),Y.map.depthTexture=new Bo(r.x,r.y,tr)),Y.map.depthTexture.name=Z.name+".shadowMap",Y.map.depthTexture.format=rs,this.type===Ou?(Y.map.depthTexture.compareFunction=k?J_:Z_,Y.map.depthTexture.minFilter=oi,Y.map.depthTexture.magFilter=oi):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Pn,Y.map.depthTexture.magFilter=Pn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);const q=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Z.isPointLight!==!0&&Y.updateMatrices(Z,w);const G=Y.camera.layers.mask&4294967294?Y.camera.layers:w.layers;for(let ie=0;ie<q;ie++){const Ae=Y.getCamera(ie);if(Z.isPointLight){const O=Y.camera,de=Y.matrix,Me=Z.distance||O.far;Me!==O.far&&(O.far=Me,O.updateProjectionMatrix()),pa.setFromMatrixPosition(Z.matrixWorld),O.position.copy(pa),of.copy(O.position),of.add(Zb[ie]),O.up.copy(Jb[ie]),O.lookAt(of),O.updateMatrixWorld(),de.makeTranslation(-pa.x,-pa.y,-pa.z),rv.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(rv,O.coordinateSystem,O.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,ie),n.clear();else{ie===0&&(n.setRenderTarget(Y.map),n.clear());const O=Y.getViewport(ie);o.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),B.viewport(o)}i=Y.getFrustum(ie),y(x,w,Ae,Z,G,this.type)}Y.isPointLightShadow!==!0&&this.type===Sa&&g(Y,w),Y.needsUpdate=!1}f=this.type,v.needsUpdate=!1,n.setRenderTarget(L,R,I)};function g(A,x){const w=e.update(M);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Qn(r.x,r.y,{format:Ds,type:Jn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,w,h,M,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,w,p,M,null)}function _(A,x,w,L){let R=null;const I=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)R=I;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const B=R.uuid,$=x.uuid;let C=u[B];C===void 0&&(C={},u[B]=C);let U=C[$];U===void 0&&(U=R.clone(),C[$]=U,x.addEventListener("dispose",S)),R=U}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Sa?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const B=n.properties.get(R);B.light=w}return R}function y(A,x,w,L,R,I){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Sa)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const C=e.update(A),U=A.material;if(Array.isArray(U)){const Z=C.groups;for(let Y=0,W=Z.length;Y<W;Y++){const k=Z[Y],q=U[k.materialIndex];if(q&&q.visible){const G=_(A,q,L,I);A.onBeforeShadow(n,A,x,w,C,G,k),n.renderBufferDirect(w,null,C,G,A,k),A.onAfterShadow(n,A,x,w,C,G,k)}}}else if(U.visible){const Z=_(A,U,L,I);A.onBeforeShadow(n,A,x,w,C,Z,null),n.renderBufferDirect(w,null,C,Z,A,null),A.onAfterShadow(n,A,x,w,C,Z,null)}}const $=A.children;for(let C=0,U=$.length;C<U;C++)y($[C],x,w,L,R,I)}function S(A){A.target.removeEventListener("dispose",S);for(const w in u){const L=u[w],R=A.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function jb(n,e){function t(){let P=!1;const le=new nn;let ne=null;const D=new nn(0,0,0,0);return{setMask:function(X){ne!==X&&!P&&(n.colorMask(X,X,X,X),ne=X)},setLocked:function(X){P=X},setClear:function(X,j,he,we,fe){fe===!0&&(X*=we,j*=we,he*=we),le.set(X,j,he,we),D.equals(le)===!1&&(n.clearColor(X,j,he,we),D.copy(le))},reset:function(){P=!1,ne=null,D.set(-1,0,0,0)}}}function i(){let P=!1,le=!1,ne=null,D=null,X=null;return{setReversed:function(j){if(le!==j){const he=e.get("EXT_clip_control");j?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),le=j;const we=X;X=null,this.setClear(we)}},getReversed:function(){return le},setTest:function(j){j?se(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(j){ne!==j&&!P&&(n.depthMask(j),ne=j)},setFunc:function(j){if(le&&(j=ew[j]),D!==j){switch(j){case md:n.depthFunc(n.NEVER);break;case gd:n.depthFunc(n.ALWAYS);break;case vd:n.depthFunc(n.LESS);break;case rl:n.depthFunc(n.LEQUAL);break;case xd:n.depthFunc(n.EQUAL);break;case _d:n.depthFunc(n.GEQUAL);break;case yd:n.depthFunc(n.GREATER);break;case Md:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}D=j}},setLocked:function(j){P=j},setClear:function(j){X!==j&&(X=j,le&&(j=1-j),n.clearDepth(j))},reset:function(){P=!1,ne=null,D=null,X=null,le=!1}}}function r(){let P=!1,le=null,ne=null,D=null,X=null,j=null,he=null,we=null,fe=null;return{setTest:function(Ue){P||(Ue?se(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(Ue){le!==Ue&&!P&&(n.stencilMask(Ue),le=Ue)},setFunc:function(Ue,Ge,be){(ne!==Ue||D!==Ge||X!==be)&&(n.stencilFunc(Ue,Ge,be),ne=Ue,D=Ge,X=be)},setOp:function(Ue,Ge,be){(j!==Ue||he!==Ge||we!==be)&&(n.stencilOp(Ue,Ge,be),j=Ue,he=Ge,we=be)},setLocked:function(Ue){P=Ue},setClear:function(Ue){fe!==Ue&&(n.clearStencil(Ue),fe=Ue)},reset:function(){P=!1,le=null,ne=null,D=null,X=null,j=null,he=null,we=null,fe=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},d={},h={},p=new WeakMap,m=[],M=null,v=!1,f=null,g=null,_=null,y=null,S=null,A=null,x=null,w=new lt(0,0,0),L=0,R=!1,I=null,B=null,$=null,C=null,U=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,W=0;const k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),Y=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Y=W>=2);let q=null,G={};const ie=n.getParameter(n.SCISSOR_BOX),Ae=n.getParameter(n.VIEWPORT),O=new nn().fromArray(ie),de=new nn().fromArray(Ae);function Me(P,le,ne,D){const X=new Uint8Array(4),j=n.createTexture();n.bindTexture(P,j),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let he=0;he<ne;he++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,D,0,n.RGBA,n.UNSIGNED_BYTE,X):n.texImage2D(le+he,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,X);return j}const xe={};xe[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(rl),et(!1),ot(q0),se(n.CULL_FACE),_t(bs);function se(P){c[P]!==!0&&(n.enable(P),c[P]=!0)}function Q(P){c[P]!==!1&&(n.disable(P),c[P]=!1)}function ge(P,le){return h[P]!==le?(n.bindFramebuffer(P,le),h[P]=le,P===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=le),P===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=le),!0):!1}function ve(P,le){let ne=m,D=!1;if(P){ne=p.get(le),ne===void 0&&(ne=[],p.set(le,ne));const X=P.textures;if(ne.length!==X.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let j=0,he=X.length;j<he;j++)ne[j]=n.COLOR_ATTACHMENT0+j;ne.length=X.length,D=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,D=!0);D&&n.drawBuffers(ne)}function Oe(P){return M!==P?(n.useProgram(P),M=P,!0):!1}const $e={[lo]:n.FUNC_ADD,[w1]:n.FUNC_SUBTRACT,[E1]:n.FUNC_REVERSE_SUBTRACT};$e[T1]=n.MIN,$e[A1]=n.MAX;const qe={[b1]:n.ZERO,[R1]:n.ONE,[C1]:n.SRC_COLOR,[B_]:n.SRC_ALPHA,[U1]:n.SRC_ALPHA_SATURATE,[N1]:n.DST_COLOR,[L1]:n.DST_ALPHA,[P1]:n.ONE_MINUS_SRC_COLOR,[H_]:n.ONE_MINUS_SRC_ALPHA,[D1]:n.ONE_MINUS_DST_COLOR,[I1]:n.ONE_MINUS_DST_ALPHA,[F1]:n.CONSTANT_COLOR,[O1]:n.ONE_MINUS_CONSTANT_COLOR,[z1]:n.CONSTANT_ALPHA,[k1]:n.ONE_MINUS_CONSTANT_ALPHA};function _t(P,le,ne,D,X,j,he,we,fe,Ue){if(P===bs){v===!0&&(Q(n.BLEND),v=!1);return}if(v===!1&&(se(n.BLEND),v=!0),P!==S1){if(P!==f||Ue!==R){if((g!==lo||S!==lo)&&(n.blendEquation(n.FUNC_ADD),g=lo,S=lo),Ue)switch(P){case Oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.ONE,n.ONE);break;case Y0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case K0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:It("WebGLState: Invalid blending: ",P);break}else switch(P){case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Y0:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case K0:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",P);break}_=null,y=null,A=null,x=null,w.set(0,0,0),L=0,f=P,R=Ue}return}X=X||le,j=j||ne,he=he||D,(le!==g||X!==S)&&(n.blendEquationSeparate($e[le],$e[X]),g=le,S=X),(ne!==_||D!==y||j!==A||he!==x)&&(n.blendFuncSeparate(qe[ne],qe[D],qe[j],qe[he]),_=ne,y=D,A=j,x=he),(we.equals(w)===!1||fe!==L)&&(n.blendColor(we.r,we.g,we.b,fe),w.copy(we),L=fe),f=P,R=!1}function ut(P,le){P.side===Cn?Q(n.CULL_FACE):se(n.CULL_FACE);let ne=P.side===ci;le&&(ne=!ne),et(ne),P.blending===Oa&&P.transparent===!1?_t(bs):_t(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const D=P.stencilWrite;a.setTest(D),D&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),At(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(P){I!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),I=P)}function ot(P){P!==y1?(se(n.CULL_FACE),P!==B&&(P===q0?n.cullFace(n.BACK):P===M1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),B=P}function kt(P){P!==$&&(Y&&n.lineWidth(P),$=P)}function At(P,le,ne){P?(se(n.POLYGON_OFFSET_FILL),(C!==le||U!==ne)&&(C=le,U=ne,o.getReversed()&&(le=-le,ne=-ne),n.polygonOffset(le,ne))):Q(n.POLYGON_OFFSET_FILL)}function zt(P){P?se(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function Bt(P){P===void 0&&(P=n.TEXTURE0+Z-1),q!==P&&(n.activeTexture(P),q=P)}function Ht(P,le,ne){ne===void 0&&(q===null?ne=n.TEXTURE0+Z-1:ne=q);let D=G[ne];D===void 0&&(D={type:void 0,texture:void 0},G[ne]=D),(D.type!==P||D.texture!==le)&&(q!==ne&&(n.activeTexture(ne),q=ne),n.bindTexture(P,le||xe[P]),D.type=P,D.texture=le)}function z(){const P=G[q];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(P){It("WebGLState:",P)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(P){It("WebGLState:",P)}}function gt(){try{n.texSubImage2D(...arguments)}catch(P){It("WebGLState:",P)}}function Ce(){try{n.texSubImage3D(...arguments)}catch(P){It("WebGLState:",P)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){It("WebGLState:",P)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(P){It("WebGLState:",P)}}function Ze(){try{n.texStorage2D(...arguments)}catch(P){It("WebGLState:",P)}}function b(){try{n.texStorage3D(...arguments)}catch(P){It("WebGLState:",P)}}function E(){try{n.texImage2D(...arguments)}catch(P){It("WebGLState:",P)}}function K(){try{n.texImage3D(...arguments)}catch(P){It("WebGLState:",P)}}function ce(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function ue(P,le){d[P]!==le&&(n.pixelStorei(P,le),d[P]=le)}function _e(P){O.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),O.copy(P))}function Se(P){de.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),de.copy(P))}function re(P,le){let ne=u.get(le);ne===void 0&&(ne=new WeakMap,u.set(le,ne));let D=ne.get(P);D===void 0&&(D=n.getUniformBlockIndex(le,P.name),n.uniformBlockBinding(le,D,D),ne.set(P,D))}function oe(P,le,ne){const X=u.get(le).get(P);l[X]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,X,ne),l[X]=ne)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},q=null,G={},h={},l={},p=new WeakMap,m=[],M=null,v=!1,f=null,g=null,_=null,y=null,S=null,A=null,x=null,w=new lt(0,0,0),L=0,R=!1,I=null,B=null,$=null,C=null,U=null,O.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:Q,bindFramebuffer:ge,drawBuffers:ve,useProgram:Oe,setBlending:_t,setMaterial:ut,setFlipSided:et,setCullFace:ot,setLineWidth:kt,setPolygonOffset:At,setScissorTest:zt,activeTexture:Bt,bindTexture:Ht,unbindTexture:z,compressedTexImage2D:Lt,compressedTexImage3D:ct,texImage2D:E,texImage3D:K,pixelStorei:ue,getParameter:ce,updateUBOMapping:re,uniformBlockBinding:oe,texStorage2D:Ze,texStorage3D:b,texSubImage2D:gt,texSubImage3D:Ce,compressedTexSubImage2D:rt,compressedTexSubImage3D:De,scissor:_e,viewport:Se,reset:ye}}function eR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pe,c=new WeakMap,d=new Set;let h;const p=new WeakMap,m=new Set,M=new FinalizationRegistry(b=>m.delete(b));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,E){return v?new OffscreenCanvas(b,E):Sc("canvas")}function g(b,E,K){let ce=1;const ue=Ze(b);if((ue.width>K||ue.height>K)&&(ce=K/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const _e=Math.floor(ce*ue.width),Se=Math.floor(ce*ue.height);h===void 0&&(h=f(_e,Se));const re=E?f(_e,Se):h;return re.width=_e,re.height=Se,re.getContext("2d").drawImage(b,0,0,_e,Se),it("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+_e+"x"+Se+")."),re}else return"data"in b&&it("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),b;return b}function _(b){return b.generateMipmaps}function y(b){n.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(b,E,K,ce,ue,_e=!1){if(b!==null){if(n[b]!==void 0)return n[b];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Se;ce&&(Se=e.get("EXT_texture_norm16"),Se||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=E;if(E===n.RED&&(K===n.FLOAT&&(re=n.R32F),K===n.HALF_FLOAT&&(re=n.R16F),K===n.UNSIGNED_BYTE&&(re=n.R8),K===n.UNSIGNED_SHORT&&Se&&(re=Se.R16_EXT),K===n.SHORT&&Se&&(re=Se.R16_SNORM_EXT)),E===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.R8UI),K===n.UNSIGNED_SHORT&&(re=n.R16UI),K===n.UNSIGNED_INT&&(re=n.R32UI),K===n.BYTE&&(re=n.R8I),K===n.SHORT&&(re=n.R16I),K===n.INT&&(re=n.R32I)),E===n.RG&&(K===n.FLOAT&&(re=n.RG32F),K===n.HALF_FLOAT&&(re=n.RG16F),K===n.UNSIGNED_BYTE&&(re=n.RG8),K===n.UNSIGNED_SHORT&&Se&&(re=Se.RG16_EXT),K===n.SHORT&&Se&&(re=Se.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RG8UI),K===n.UNSIGNED_SHORT&&(re=n.RG16UI),K===n.UNSIGNED_INT&&(re=n.RG32UI),K===n.BYTE&&(re=n.RG8I),K===n.SHORT&&(re=n.RG16I),K===n.INT&&(re=n.RG32I)),E===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RGB8UI),K===n.UNSIGNED_SHORT&&(re=n.RGB16UI),K===n.UNSIGNED_INT&&(re=n.RGB32UI),K===n.BYTE&&(re=n.RGB8I),K===n.SHORT&&(re=n.RGB16I),K===n.INT&&(re=n.RGB32I)),E===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),K===n.UNSIGNED_INT&&(re=n.RGBA32UI),K===n.BYTE&&(re=n.RGBA8I),K===n.SHORT&&(re=n.RGBA16I),K===n.INT&&(re=n.RGBA32I)),E===n.RGB&&(K===n.UNSIGNED_SHORT&&Se&&(re=Se.RGB16_EXT),K===n.SHORT&&Se&&(re=Se.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),E===n.RGBA){const oe=_e?Mc:Tt.getTransfer(ue);K===n.FLOAT&&(re=n.RGBA32F),K===n.HALF_FLOAT&&(re=n.RGBA16F),K===n.UNSIGNED_BYTE&&(re=oe===Ft?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Se&&(re=Se.RGBA16_EXT),K===n.SHORT&&Se&&(re=Se.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(b,E){let K;return b?E===null||E===tr||E===ko?K=n.DEPTH24_STENCIL8:E===Bi?K=n.DEPTH32F_STENCIL8:E===al&&(K=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===tr||E===ko?K=n.DEPTH_COMPONENT24:E===Bi?K=n.DEPTH_COMPONENT32F:E===al&&(K=n.DEPTH_COMPONENT16),K}function w(b,E){return _(b)===!0||b.isFramebufferTexture&&b.minFilter!==Pn&&b.minFilter!==oi?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function L(b){const E=new WeakRef(b);i.get(b).__ref=E,m.add(E),M.register(b,E,E)}function R(b){const E=i.get(b).__ref;E!==void 0&&(m.delete(E),M.unregister(E))}function I(b){$(b.target)}function B(b){C(b.target)}function $(b){b.removeEventListener("dispose",I),R(b),Z(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&d.delete(b)}function C(b){b.removeEventListener("dispose",B),R(b),W(b)}function U(){for(const b of m){const E=b.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):$(E))}m.clear(),d.clear()}function Z(b){const E=i.get(b);if(E.__webglInit===void 0)return;const K=b.source,ce=p.get(K);if(ce){const ue=ce[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&Y(b),Object.keys(ce).length===0&&p.delete(K)}i.remove(b)}function Y(b){const E=i.get(b);n.deleteTexture(E.__webglTexture);const K=b.source,ce=p.get(K);delete ce[E.__cacheKey],o.memory.textures--}function W(b){const E=i.get(b);E.__depthDisposeCallback&&E.__depthDisposeCallback();const K=b.depthTexture;if(K&&K.renderTarget===b&&$(K),b.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(E.__webglFramebuffer[ue]))for(let _e=0;_e<E.__webglFramebuffer[ue].length;_e++)n.deleteFramebuffer(E.__webglFramebuffer[ue][_e]);else n.deleteFramebuffer(E.__webglFramebuffer[ue]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ue])}else{if(Array.isArray(E.__webglFramebuffer))for(let ue=0;ue<E.__webglFramebuffer.length;ue++)n.deleteFramebuffer(E.__webglFramebuffer[ue]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ue=0;ue<E.__webglColorRenderbuffer.length;ue++)E.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ue]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ce=b.textures;for(let ue=0,_e=ce.length;ue<_e;ue++){const Se=i.get(ce[ue]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(ce[ue])}i.remove(b)}let k=0;function q(){k=0}function G(){return k}function ie(b){k=b}function Ae(){const b=k;return b>=r.maxTextures&&it("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,b}function O(b){const E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.mipmapsAutoUpdate),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function de(b,E){const K=i.get(b);if(b.isVideoTexture&&rt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&K.__version!==b.version){const ce=b.image;if(ce===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(K,b,E);return}}else b.isExternalTexture&&(K.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+E)}function Me(b,E){const K=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&K.__version!==b.version){ut(K,b,E);return}else b.isExternalTexture&&(K.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+E)}function xe(b,E){const K=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&K.__version!==b.version){ut(K,b,E);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+E)}function se(b,E){const K=i.get(b);if(b.version>0&&K.__version!==b.version){et(K,b,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+E)}const Q={[ol]:n.REPEAT,[gr]:n.CLAMP_TO_EDGE,[Sd]:n.MIRRORED_REPEAT},ge={[Pn]:n.NEAREST,[G1]:n.NEAREST_MIPMAP_NEAREST,[Ol]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[bh]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},ve={[$1]:n.NEVER,[Q_]:n.ALWAYS,[q1]:n.LESS,[Z_]:n.LEQUAL,[Y1]:n.EQUAL,[J_]:n.GEQUAL,[K1]:n.GREATER,[Z1]:n.NOTEQUAL};function Oe(b,E){if(E.type===Bi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===oi||E.magFilter===bh||E.magFilter===Ol||E.magFilter===Xr||E.minFilter===oi||E.minFilter===bh||E.minFilter===Ol||E.minFilter===Xr)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Q[E.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Q[E.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Q[E.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,ge[E.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,ge[E.minFilter]),E.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ve[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pn||E.minFilter!==Ol&&E.minFilter!==Xr||E.type===Bi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function $e(b,E){let K=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",I),L(E));const ce=E.source;let ue=p.get(ce);ue===void 0&&(ue={},p.set(ce,ue));const _e=O(E);if(_e!==b.__cacheKey){ue[_e]===void 0&&(ue[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ue[_e].usedTimes++;const Se=ue[b.__cacheKey];Se!==void 0&&(ue[b.__cacheKey].usedTimes--,Se.usedTimes===0&&Y(E)),b.__cacheKey=_e,b.__webglTexture=ue[_e].texture}return K}function qe(b,E,K){return Math.floor(Math.floor(b/K)/E)}function _t(b,E,K,ce){const _e=b.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,K,ce,E.data);else{_e.sort((P,le)=>P.start-le.start);let Se=0;for(let P=1;P<_e.length;P++){const le=_e[Se],ne=_e[P],D=le.start+le.count,X=qe(ne.start,E.width,4),j=qe(le.start,E.width,4);ne.start<=D+1&&X===j&&qe(ne.start+ne.count-1,E.width,4)===X?le.count=Math.max(le.count,ne.start+ne.count-le.start):(++Se,_e[Se]=ne)}_e.length=Se+1;const re=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let P=0,le=_e.length;P<le;P++){const ne=_e[P],D=Math.floor(ne.start/4),X=Math.ceil(ne.count/4),j=D%E.width,he=Math.floor(D/E.width),we=X,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,he),t.texSubImage2D(n.TEXTURE_2D,0,j,he,we,fe,K,ce,E.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function ut(b,E,K){let ce=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=n.TEXTURE_3D);const ue=$e(b,E),_e=E.source;t.bindTexture(ce,b.__webglTexture,n.TEXTURE0+K);const Se=i.get(_e);if(_e.version!==Se.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const fe=Tt.getPrimaries(Tt.workingColorSpace),Ue=E.colorSpace===Gr?null:Tt.getPrimaries(E.colorSpace),Ge=E.colorSpace===Gr||fe===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let oe=g(E.image,!1,r.maxTextureSize);oe=De(E,oe);const ye=s.convert(E.format,E.colorSpace),P=s.convert(E.type);let le=A(E.internalFormat,ye,P,E.normalized,E.colorSpace,E.isVideoTexture);Oe(ce,E);let ne;const D=E.mipmaps,X=E.isVideoTexture!==!0,j=Se.__version===void 0||ue===!0,he=_e.dataReady,we=w(E,oe);if(E.isDepthTexture)le=x(E.format===$r,E.type),j&&(X?t.texStorage2D(n.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,le,oe.width,oe.height,0,ye,P,null));else if(E.isDataTexture)if(D.length>0){X&&j&&t.texStorage2D(n.TEXTURE_2D,we,le,D[0].width,D[0].height);for(let fe=0,Ue=D.length;fe<Ue;fe++)ne=D[fe],X?he&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ne.width,ne.height,ye,P,ne.data):t.texImage2D(n.TEXTURE_2D,fe,le,ne.width,ne.height,0,ye,P,ne.data);E.generateMipmaps=!1}else X?(j&&t.texStorage2D(n.TEXTURE_2D,we,le,oe.width,oe.height),he&&_t(E,oe,ye,P)):t.texImage2D(n.TEXTURE_2D,0,le,oe.width,oe.height,0,ye,P,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&j&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,le,D[0].width,D[0].height,oe.depth);for(let fe=0,Ue=D.length;fe<Ue;fe++)if(ne=D[fe],E.format!==Qi)if(ye!==null)if(X){if(he)if(E.layerUpdates.size>0){const Ge=Og(ne.width,ne.height,E.format,E.type);for(const be of E.layerUpdates){const nt=ne.data.subarray(be*Ge/ne.data.BYTES_PER_ELEMENT,(be+1)*Ge/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,be,ne.width,ne.height,1,ye,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,oe.depth,ye,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,le,ne.width,ne.height,oe.depth,0,ne.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,oe.depth,ye,P,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,le,ne.width,ne.height,oe.depth,0,ye,P,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{X&&j&&t.texStorage2D(n.TEXTURE_2D,we,le,D[0].width,D[0].height);for(let fe=0,Ue=D.length;fe<Ue;fe++)ne=D[fe],E.format!==Qi?ye!==null?X?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,le,ne.width,ne.height,0,ne.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?he&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ne.width,ne.height,ye,P,ne.data):t.texImage2D(n.TEXTURE_2D,fe,le,ne.width,ne.height,0,ye,P,ne.data)}else if(E.isDataArrayTexture)if(X){if(j&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,le,oe.width,oe.height,oe.depth),he)if(E.layerUpdates.size>0){const fe=Og(oe.width,oe.height,E.format,E.type);for(const Ue of E.layerUpdates){const Ge=oe.data.subarray(Ue*fe/oe.data.BYTES_PER_ELEMENT,(Ue+1)*fe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,oe.width,oe.height,1,ye,P,Ge)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,P,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,ye,P,oe.data);else if(E.isData3DTexture)X?(j&&t.texStorage3D(n.TEXTURE_3D,we,le,oe.width,oe.height,oe.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,P,oe.data)):t.texImage3D(n.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,ye,P,oe.data);else if(E.isFramebufferTexture){if(j)if(X)t.texStorage2D(n.TEXTURE_2D,we,le,oe.width,oe.height);else{let fe=oe.width,Ue=oe.height;for(let Ge=0;Ge<we;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,le,fe,Ue,0,ye,P,null),fe>>=1,Ue>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){const fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),oe.parentNode!==fe){fe.appendChild(oe),d.add(E),fe.onpaint=Ue=>{const Ge=Ue.changedElements;for(const be of d)Ge.includes(be.image)&&(be.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const Ge=n.RGBA,be=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,be,nt,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(D.length>0){if(X&&j){const fe=Ze(D[0]);t.texStorage2D(n.TEXTURE_2D,we,le,fe.width,fe.height)}for(let fe=0,Ue=D.length;fe<Ue;fe++)ne=D[fe],X?he&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ye,P,ne):t.texImage2D(n.TEXTURE_2D,fe,le,ye,P,ne);E.generateMipmaps=!1}else if(X){if(j){const fe=Ze(oe);t.texStorage2D(n.TEXTURE_2D,we,le,fe.width,fe.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,P,oe)}else t.texImage2D(n.TEXTURE_2D,0,le,ye,P,oe);_(E)&&E.mipmapsAutoUpdate===!0&&y(ce),Se.__version=_e.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function et(b,E,K){if(E.image.length!==6)return;const ce=$e(b,E),ue=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+K);const _e=i.get(ue);if(ue.version!==_e.__version||ce===!0){t.activeTexture(n.TEXTURE0+K);const Se=Tt.getPrimaries(Tt.workingColorSpace),re=E.colorSpace===Gr?null:Tt.getPrimaries(E.colorSpace),oe=E.colorSpace===Gr||Se===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const ye=E.isCompressedTexture||E.image[0].isCompressedTexture,P=E.image[0]&&E.image[0].isDataTexture,le=[];for(let be=0;be<6;be++)!ye&&!P?le[be]=g(E.image[be],!0,r.maxCubemapSize):le[be]=P?E.image[be].image:E.image[be],le[be]=De(E,le[be]);const ne=le[0],D=s.convert(E.format,E.colorSpace),X=s.convert(E.type);let j=A(E.internalFormat,D,X,E.normalized,E.colorSpace);const he=E.isVideoTexture!==!0,we=_e.__version===void 0||ce===!0,fe=ue.dataReady;let Ue=w(E,ne);Oe(n.TEXTURE_CUBE_MAP,E);let Ge;if(E.isDepthTexture){if(j=x(E.format===$r,E.type),we)if(he)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,j,ne.width,ne.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,j,ne.width,ne.height,0,D,X,null)}else if(ye){he&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,j,ne.width,ne.height);for(let be=0;be<6;be++){Ge=le[be].mipmaps;for(let nt=0;nt<Ge.length;nt++){const H=Ge[nt];E.format!==Qi?D!==null?he?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,H.width,H.height,D,H.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,j,H.width,H.height,0,H.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,0,0,H.width,H.height,D,X,H.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt,j,H.width,H.height,0,D,X,H.data)}}}else{if(Ge=E.mipmaps,he&&we){Ge.length>0&&Ue++;const be=Ze(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,j,be.width,be.height)}for(let be=0;be<6;be++)if(P){he?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,le[be].width,le[be].height,D,X,le[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,j,le[be].width,le[be].height,0,D,X,le[be].data);for(let nt=0;nt<Ge.length;nt++){const ae=Ge[nt].image[be].image;he?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,ae.width,ae.height,D,X,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,j,ae.width,ae.height,0,D,X,ae.data)}}else{he?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,D,X,le[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,j,D,X,le[be]);for(let nt=0;nt<Ge.length;nt++){const H=Ge[nt];he?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,0,0,D,X,H.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,nt+1,j,D,X,H.image[be])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),_e.__version=ue.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function ot(b,E,K,ce,ue,_e){const Se=s.convert(K.format,K.colorSpace),re=s.convert(K.type),oe=A(K.internalFormat,Se,re,K.normalized,K.colorSpace),ye=i.get(E),P=i.get(K);if(P.__renderTarget=E,!ye.__hasExternalTextures){const le=Math.max(1,E.width>>_e),ne=Math.max(1,E.height>>_e);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,_e,oe,le,ne,E.depth,0,Se,re,null):t.texImage2D(ue,_e,oe,le,ne,0,Se,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),Ce(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ue,P.__webglTexture,0,gt(E)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ue,P.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(b,E,K){if(n.bindRenderbuffer(n.RENDERBUFFER,b),E.depthBuffer){const ce=E.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,_e=x(E.stencilBuffer,ue),Se=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ce(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(E),_e,E.width,E.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(E),_e,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,_e,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,b)}else{const ce=E.textures;for(let ue=0;ue<ce.length;ue++){const _e=ce[ue],Se=s.convert(_e.format,_e.colorSpace),re=s.convert(_e.type),oe=A(_e.internalFormat,Se,re,_e.normalized,_e.colorSpace);Ce(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt(E),oe,E.width,E.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt(E),oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(b,E,K){const ce=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(E.depthTexture);ue.__renderTarget=E;const _e=ce?E.depthTexture.image[0]:E.depthTexture.image;(!ue.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),ce?se(E.depthTexture,0):de(E.depthTexture,0);const Se=ue.__webglTexture,re=gt(E),oe=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,ye=E.depthTexture.format===$r?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===rs)Ce(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,oe,Se,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ye,oe,Se,0);else if(E.depthTexture.format===$r)Ce(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,oe,Se,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,ye,oe,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(b){const E=i.get(b),K=b.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==b.depthTexture){const ce=b.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){const ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=ce}if(b.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let ce=0;ce<6;ce++)At(E.__webglFramebuffer[ce],b,ce);else b.texture.mipmaps.length>0?At(E.__webglFramebuffer[0],b,0):At(E.__webglFramebuffer,b,0);else if(K){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=n.createRenderbuffer(),kt(E.__webglDepthbuffer[ce],b,!1);else{const ue=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,_e)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),kt(E.__webglDepthbuffer,b,!1);else{const ue=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(b,E,K){const ce=i.get(b);E!==void 0&&ot(ce.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&zt(b)}function Ht(b){const E=b.texture,K=i.get(b),ce=i.get(E);b.addEventListener("dispose",B),L(b);const ue=b.textures,_e=b.isWebGLCubeRenderTarget===!0,Se=ue.length>1;if(Se||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=E.version,o.memory.textures++),_e){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(E.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let oe=0;oe<E.mipmaps.length;oe++)K.__webglFramebuffer[re][oe]=n.createFramebuffer()}else K.__webglFramebuffer[re]=n.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<E.mipmaps.length;re++)K.__webglFramebuffer[re]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Se)for(let re=0,oe=ue.length;re<oe;re++){const ye=i.get(ue[re]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&Ce(b)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<ue.length;re++){const oe=ue[re];K.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[re]);const ye=s.convert(oe.format,oe.colorSpace),P=s.convert(oe.type),le=A(oe.internalFormat,ye,P,oe.normalized,oe.colorSpace,b.isXRRenderTarget===!0),ne=gt(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,le,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,K.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(K.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,E);for(let re=0;re<6;re++)if(E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)ot(K.__webglFramebuffer[re][oe],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else ot(K.__webglFramebuffer[re],b,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let re=0,oe=ue.length;re<oe;re++){const ye=ue[re],P=i.get(ye);let le=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(le=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,P.__webglTexture),Oe(le,ye),ot(K.__webglFramebuffer,b,ye,n.COLOR_ATTACHMENT0+re,le,0),_(ye)&&y(le)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(re=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ce.__webglTexture),Oe(re,E),E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)ot(K.__webglFramebuffer[oe],b,E,n.COLOR_ATTACHMENT0,re,oe);else ot(K.__webglFramebuffer,b,E,n.COLOR_ATTACHMENT0,re,0);_(E)?y(re):E.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&zt(b)}function z(b){const E=b.textures;for(let K=0,ce=E.length;K<ce;K++){const ue=E[K];if(_(ue)&&ue.mipmapsAutoUpdate===!0){const _e=S(b),Se=i.get(ue).__webglTexture;t.bindTexture(_e,Se),y(_e),t.unbindTexture()}}}const Lt=[];function ct(b){if(b.samples>0){if(Ce(b)===!1){const E=b.textures,K=b.width,ce=b.height;let ue=n.COLOR_BUFFER_BIT;const _e=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(b),re=E.length>1;if(re)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);const P=i.get(E[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,K,ce,0,0,K,ce,ue,n.NEAREST),l===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+ye),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Lt.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);const P=i.get(E[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const E=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function gt(b){return Math.min(r.maxSamples,b.samples)}function Ce(b){const E=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function rt(b){const E=o.render.frame;c.get(b)!==E&&(c.set(b,E),b.update())}function De(b,E){const K=b.colorSpace,ce=b.format,ue=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||K!==yc&&K!==Gr&&(Tt.getTransfer(K)===Ft?(ce!==Qi||ue!==pi)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",K)),E}function Ze(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=Ae,this.resetTextureUnits=q,this.getTextureUnits=G,this.setTextureUnits=ie,this.setTexture2D=de,this.setTexture2DArray=Me,this.setTexture3D=xe,this.setTextureCube=se,this.rebindTextures=Bt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Ce,this.dispose=U}function tR(n,e){function t(i,r=Gr){let s;const o=Tt.getTransfer(r);if(i===pi)return n.UNSIGNED_BYTE;if(i===fm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===q_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===W_)return n.BYTE;if(i===X_)return n.SHORT;if(i===al)return n.UNSIGNED_SHORT;if(i===hm)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===Bi)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===Y_)return n.ALPHA;if(i===K_)return n.RGB;if(i===Qi)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===$r)return n.DEPTH_STENCIL;if(i===pm)return n.RED;if(i===mm)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===gm)return n.RG_INTEGER;if(i===vm)return n.RGBA_INTEGER;if(i===ku||i===Bu||i===Hu||i===Gu)if(o===Ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ku)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ku)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wd||i===Ed||i===Td||i===Ad)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ed)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Td)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ad)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===xc||i===Id)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bd||i===Rd)return o===Ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pd)return s.COMPRESSED_R11_EAC;if(i===Ld)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xc)return s.COMPRESSED_RG11_EAC;if(i===Id)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nd||i===Dd||i===Ud||i===Fd||i===Od||i===zd||i===kd||i===Bd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===$d)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ud)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Od)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xd)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$d)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qd||i===Yd||i===Kd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qd)return o===Ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zd||i===Jd||i===_c||i===Qd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Jd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const nR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iR=`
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

}`;class rR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new dy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new kn({vertexShader:nR,fragmentShader:iR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sR extends ks{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,d=null,h=null,p=null,m=null;const M=typeof XRWebGLBinding<"u",v=new rR,f={},g=t.getContextAttributes();let _=null,y=null;const S=[],A=[],x=new Pe;let w=null,L=null;const R=new ri;R.viewport=new nn;const I=new ri;I.viewport=new nn;const B=[R,I],$=new mE;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let de=S[O];return de===void 0&&(de=new Oh,S[O]=de),de.getTargetRaySpace()},this.getControllerGrip=function(O){let de=S[O];return de===void 0&&(de=new Oh,S[O]=de),de.getGripSpace()},this.getHand=function(O){let de=S[O];return de===void 0&&(de=new Oh,S[O]=de),de.getHandSpace()};function Z(O){const de=A.indexOf(O.inputSource);if(de===-1)return;const Me=S[de];Me!==void 0&&(Me.update(O.inputSource,O.frame,u||o),Me.dispatchEvent({type:O.type,data:O.inputSource}))}function Y(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",W);for(let O=0;O<S.length;O++){const de=A[O];de!==null&&(A[O]=null,S[O].disconnect(de))}C=null,U=null,v.reset();for(const O in f)delete f[O];if(e.setRenderTarget(_),p=null,h=null,d=null,r=null,y=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),L!==null){const O=L.camera;O.fov=L.fov,O.zoom=L.zoom,O.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(O){u=O},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,xe=null,se=null;g.depth&&(se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=g.stencil?$r:rs,xe=g.stencil?ko:tr);const Q={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Q),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Qn(h.textureWidth,h.textureHeight,{format:Qi,type:pi,depthTexture:new Bo(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Me={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Qi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(O){for(let de=0;de<O.removed.length;de++){const Me=O.removed[de],xe=A.indexOf(Me);xe>=0&&(A[xe]=null,S[xe].disconnect(Me))}for(let de=0;de<O.added.length;de++){const Me=O.added[de];let xe=A.indexOf(Me);if(xe===-1){for(let Q=0;Q<S.length;Q++)if(Q>=A.length){A.push(Me),xe=Q;break}else if(A[Q]===null){A[Q]=Me,xe=Q;break}if(xe===-1)break}const se=S[xe];se&&se.connect(Me)}}function k(O,de){de===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(de.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let de=O.near,Me=O.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),$.near=I.near=R.near=de,$.far=I.far=R.far=Me,(C!==$.near||U!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),C=$.near,U=$.far),$.layers.mask=O.layers.mask|6,R.layers.mask=$.layers.mask&-5,I.layers.mask=$.layers.mask&-3;const xe=O.parent,se=$.cameras;k($,xe);for(let Q=0;Q<se.length;Q++)k(se[Q],xe);$.projectionMatrix.copy(R.projectionMatrix),$.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&O.isPerspectiveCamera&&(L={camera:O,fov:O.fov,zoom:O.zoom}),q(O,$,xe)};function q(O,de,Me){Me===null?O.matrix.copy(de.matrixWorld):(O.matrix.copy(Me.matrixWorld),O.matrix.invert(),O.matrix.multiply(de.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(de.projectionMatrix),O.projectionMatrixInverse.copy(de.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ec*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh($)},this.getCameraTexture=function(O){return f[O]};let G=null;function ie(O,de){if(c=de.getViewerPose(u||o),m=de,c!==null){const Me=c.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let xe=!1;Me.length!==$.cameras.length&&($.cameras.length=0,xe=!0);for(let ve=0;ve<Me.length;ve++){const Oe=Me[ve];let $e=null;if(p!==null)$e=p.getViewport(Oe);else{const _t=d.getViewSubImage(h,Oe);$e=_t.viewport,ve===0&&(e.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),e.setRenderTarget(y))}let qe=B[ve];qe===void 0&&(qe=new ri,qe.layers.enable(ve),qe.viewport=new nn,B[ve]=qe),qe.matrix.fromArray(Oe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Oe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set($e.x,$e.y,$e.width,$e.height),ve===0&&($.matrix.copy(qe.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),xe===!0&&$.cameras.push(qe)}const se=r.enabledFeatures;if(se&&se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const ve=d.getDepthInformation(Me[0]);ve&&ve.isValid&&ve.texture&&v.init(ve,r.renderState)}if(se&&se.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let ve=0;ve<Me.length;ve++){const Oe=Me[ve].camera;if(Oe){let $e=f[Oe];$e||($e=new dy,f[Oe]=$e);const qe=d.getCameraImage(Oe);$e.sourceTexture=qe}}}}for(let Me=0;Me<S.length;Me++){const xe=A[Me],se=S[Me];xe!==null&&se!==void 0&&se.update(xe,de,u||o)}G&&G(O,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),m=null}const Ae=new Py;Ae.setAnimationLoop(ie),this.setAnimationLoop=function(O){G=O},this.dispose=function(){}}}const oR=new bt,By=new at;By.set(-1,0,0,0,1,0,0,0,1);function aR(n,e){function t(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,Ty(n)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,g,_,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),d(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),h(v,f),f.isMeshPhysicalMaterial&&p(v,f,y)):f.isMeshMatcapMaterial?(s(v,f),m(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,g,_):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,t(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===ci&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,t(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===ci&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,t(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,t(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const g=e.get(f),_=g.envMap,y=g.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(oR.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(By),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,g,_){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*g,v.scale.value=_*.5,f.map&&(v.map.value=f.map,t(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function d(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function h(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function p(v,f,g){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ci&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const g=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lR(n,e,t,i){let r={},s={};function o(g,_){const y=_.program;i.uniformBlockBinding(g,y,r[g.id])}function a(g,_){let y=r[g.id];y===void 0&&(m(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",v));const S=_.program;i.updateUBOMapping(g,S);const A=e.render.frame;s[g.id]!==A&&(u(g),s[g.id]=A)}function l(g){const _=n.createBuffer(),y=g.__size,S=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function u(g){const _=r[g.id],y=g.uniforms,S=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,x=y.length;A<x;A++){const w=y[A];if(Array.isArray(w))for(let L=0,R=w.length;L<R;L++)c(w[L],A,L,S);else c(w,A,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(g,_,y,S){if(h(g,_,y,S)===!0){const A=g.__offset,x=g.value;if(Array.isArray(x)){let w=0;for(let L=0;L<x.length;L++){const R=x[L],I=M(R,!0);d(R,g.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,g.__data)}}function d(g,_,y){typeof g=="number"||typeof g=="boolean"?_[y]=g:g.isMatrix3?(_[y]=g.elements[0],_[y+1]=g.elements[1],_[y+2]=g.elements[2],_[y+3]=0,_[y+4]=g.elements[3],_[y+5]=g.elements[4],_[y+6]=g.elements[5],_[y+7]=0,_[y+8]=g.elements[6],_[y+9]=g.elements[7],_[y+10]=g.elements[8],_[y+11]=0):ArrayBuffer.isView(g)?_.set(g.subarray(0,_.length-y),y):g.toArray(_,y)}function h(g,_,y,S){const A=g.value,x=_+"_"+y;if(Array.isArray(A)){S[x]===void 0&&(S[x]=[]);const w=S[x];let L=!1;for(let R=0;R<A.length;R++)p(A[R],w,R)===!0&&(L=!0);return L}return p(A,S,x)}function p(g,_,y){if(_[y]===void 0)return typeof g=="number"||typeof g=="boolean"?_[y]=g:ArrayBuffer.isView(g)?_[y]=g.slice():_[y]=g.clone(),!0;{const S=_[y];if(typeof g=="number"||typeof g=="boolean"){if(S!==g)return _[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(S.equals(g)===!1)return S.copy(g),!0}}return!1}function m(g){const _=g.uniforms;let y=0;const S=16;for(let x=0,w=_.length;x<w;x++){const L=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,I=L.length;R<I;R++){const B=L[R],$=Array.isArray(B.value)?B.value:[B.value],C=Array.isArray(_[x])||Array.isArray(B.value);let U=y;for(let Y=0,W=$.length;Y<W;Y++){const k=$[Y],q=M(k,C),G=y%S,ie=G%q.boundary,Ae=G+ie;y+=ie,Ae!==0&&S-Ae<q.storage&&(y+=S-Ae),Y===0&&(U=y),y+=q.storage}const Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((y-U)/Float32Array.BYTES_PER_ELEMENT),B.__offset=U}}const A=y%S;return A>0&&(y+=S-A),g.__size=y,g.__cache={},this}function M(g,_){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):it("WebGLRenderer: Unsupported uniform value type.",g),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(g){const _=g.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:f}}const uR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yi=null;function cR(){return Yi===null&&(Yi=new cy(uR,16,16,Ds,Jn),Yi.name="DFG_LUT",Yi.minFilter=oi,Yi.magFilter=oi,Yi.wrapS=gr,Yi.wrapT=gr,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}class hR{constructor(e={}){const{canvas:t=Q1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=pi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const M=p,v=new Set([vm,gm,mm]),f=new Set([pi,tr,al,ko,fm,dm]),g=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let S=null,A=null;const x=[],w=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,B=null,$=null,C=null,U=null;this._outputColorSpace=ni;let Z=0,Y=0,W=null,k=-1,q=null;const G=new nn,ie=new nn;let Ae=null;const O=new lt(0);let de=0,Me=t.width,xe=t.height,se=1,Q=null,ge=null;const ve=new nn(0,0,Me,xe),Oe=new nn(0,0,Me,xe);let $e=!1;const qe=new ul,_t=new ym;let ut=!1,et=!1;const ot=new bt,kt=new N,At=new nn,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function Ht(){return W===null?se:1}let z=i;function Lt(T,F){return t.getContext(T,F)}let ct,gt,Ce,rt,De,Ze,b,E,K,ce,ue,_e,Se,re,oe,ye,P,le,ne,D,X,j,he;try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rm}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",be,!1),z===null){const F="webgl2";if(z=Lt(F,T),z===null)throw Lt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(T){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",be,!1),It("WebGLRenderer: "+T.message),T}function we(){ct=new p2(z),ct.init(),X=new tR(z,ct),gt=new i2(z,ct,e,X),Ce=new jb(z,ct),gt.reversedDepthBuffer&&h&&Ce.buffers.depth.setReversed(!0),$=z.createFramebuffer(),C=z.createFramebuffer(),U=z.createFramebuffer(),rt=new v2(z),De=new kb,Ze=new eR(z,ct,Ce,De,gt,X,rt),b=new d2(R),E=new _E(z),j=new t2(z,E),K=new m2(z,E,rt,j),ce=new _2(z,K,E,j,rt),le=new x2(z,gt,Ze),oe=new r2(De),ue=new zb(R,b,ct,gt,j,oe),_e=new aR(R,De),Se=new Hb,re=new qb(ct),P=new e2(R,b,Ce,ce,m,l),ye=new Qb(R,ce,gt),he=new lR(z,rt,gt,Ce),ne=new n2(z,ct,rt),D=new g2(z,ct,rt),rt.programs=ue.programs,R.capabilities=gt,R.extensions=ct,R.properties=De,R.renderLists=Se,R.shadowMap=ye,R.state=Ce,R.info=rt}M!==pi&&(L=new M2(M,t.width,t.height,a,r,s));const fe=new sR(R,z);this.xr=fe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(T){T!==void 0&&(se=T,this.setSize(Me,xe,!1))},this.getSize=function(T){return T.set(Me,xe)},this.setSize=function(T,F,ee=!0){if(fe.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,xe=F,t.width=Math.floor(T*se),t.height=Math.floor(F*se),ee===!0&&(t.style.width=T+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Me*se,xe*se).floor()},this.setDrawingBufferSize=function(T,F,ee){Me=T,xe=F,se=ee,t.width=Math.floor(T*ee),t.height=Math.floor(F*ee),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(M===pi){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,F,ee,J){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,F,ee,J),Ce.viewport(G.copy(ve).multiplyScalar(Ht()).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,F,ee,J){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,F,ee,J),Ce.scissor(ie.copy(Oe).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){Ce.setScissorTest($e=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){ge=T},this.getClearColor=function(T){return T.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,ee=!0){let J=0;if(T){let V=!1;if(W!==null){const Te=W.texture.format;V=v.has(Te)}if(V){const Te=W.texture.type,He=f.has(Te),Ie=P.getClearColor(),ze=P.getClearAlpha(),Ye=Ie.r,st=Ie.g,pt=Ie.b;He?(g[0]=Ye,g[1]=st,g[2]=pt,g[3]=ze,z.clearBufferuiv(z.COLOR,0,g)):(_[0]=Ye,_[1]=st,_[2]=pt,_[3]=ze,z.clearBufferiv(z.COLOR,0,_))}else J|=z.COLOR_BUFFER_BIT}F&&(J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),Se.dispose(),re.dispose(),Ze.dispose(),De.dispose(),b.dispose(),ce.dispose(),K.dispose(),j.dispose(),he.dispose(),ue.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Be),fe.removeEventListener("sessionend",ht),wt.stop()};function Ue(T){T.preventDefault(),wc("WebGLRenderer: Context Lost."),I=!0}function Ge(){wc("WebGLRenderer: Context Restored."),I=!1;const T=rt.autoReset,F=ye.enabled,ee=ye.autoUpdate,J=ye.needsUpdate,V=ye.type;we(),rt.autoReset=T,ye.enabled=F,ye.autoUpdate=ee,ye.needsUpdate=J,ye.type=V}function be(T){It("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){const F=T.target;F.removeEventListener("dispose",nt),H(F)}function H(T){ae(T),De.remove(T)}function ae(T){const F=De.get(T).programs;F!==void 0&&(F.forEach(function(ee){ue.releaseProgram(ee)}),T.isShaderMaterial&&ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,ee,J,V,Te){F===null&&(F=zt);const He=V.isMesh&&V.matrixWorld.determinantAffine()<0,Ie=rr(T,F,ee,J,V);Ce.setMaterial(J,He);let ze=ee.index,Ye=1;if(J.wireframe===!0){if(ze=K.getWireframeAttribute(ee),ze===void 0)return;Ye=2}const st=ee.drawRange,pt=ee.attributes.position;let Ve=st.start*Ye,yt=(st.start+st.count)*Ye;Te!==null&&(Ve=Math.max(Ve,Te.start*Ye),yt=Math.min(yt,(Te.start+Te.count)*Ye)),ze!==null?(Ve=Math.max(Ve,0),yt=Math.min(yt,ze.count)):pt!=null&&(Ve=Math.max(Ve,0),yt=Math.min(yt,pt.count));const jt=yt-Ve;if(jt<0||jt===1/0)return;j.setup(V,J,Ie,ee,ze);let Dt,ft=ne;if(ze!==null&&(Dt=E.get(ze),ft=D,ft.setIndex(Dt)),V.isMesh)J.wireframe===!0?(Ce.setLineWidth(J.wireframeLinewidth*Ht()),ft.setMode(z.LINES)):ft.setMode(z.TRIANGLES);else if(V.isLine){let gn=J.linewidth;gn===void 0&&(gn=1),Ce.setLineWidth(gn*Ht()),V.isLineSegments?ft.setMode(z.LINES):V.isLineLoop?ft.setMode(z.LINE_LOOP):ft.setMode(z.LINE_STRIP)}else V.isPoints?ft.setMode(z.POINTS):V.isSprite&&ft.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))ft.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const gn=V._multiDrawStarts,We=V._multiDrawCounts,An=V._multiDrawCount,Rt=ze?E.get(ze).bytesPerElement:1,Le=De.get(J).currentProgram.getUniforms();for(let Qe=0;Qe<An;Qe++)Le.setValue(z,"_gl_DrawID",Qe),ft.render(gn[Qe]/Rt,We[Qe])}else if(V.isInstancedMesh)ft.renderInstances(Ve,jt,V.count);else if(ee.isInstancedBufferGeometry){const gn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,We=Math.min(ee.instanceCount,gn);ft.renderInstances(Ve,jt,We)}else ft.render(Ve,jt)};function Ee(T,F,ee,J){B!==null&&T.isNodeMaterial&&B.setObject(J,T),ut===!0&&oe.setState(T,ee,!1),T.transparent===!0&&T.side===Cn&&T.forceSinglePass===!1?(T.side=ci,T.needsUpdate=!0,xt(T,F,J),T.side=Ns,T.needsUpdate=!0,xt(T,F,J),T.side=Cn):xt(T,F,J)}this.compile=function(T,F,ee=null){ee===null&&(ee=T),B!==null&&B.renderStart(T,F,ee),A=re.get(ee),A.init(F),w.push(A),ee.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),T!==ee&&T.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(A.pushLight(V),V.castShadow&&A.pushShadow(V))}),A.setupLights(),B!==null&&B.updateLights(A.state.lightsArray),et=this.localClippingEnabled,ut=oe.init(this.clippingPlanes,et),ut===!0&&oe.setGlobalState(this.clippingPlanes,F),B!==null&&ye.render(A.state.shadowsArray,ee,F);const J=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Te=V.material;if(Te)if(Array.isArray(Te))for(let He=0;He<Te.length;He++){const Ie=Te[He];Ee(Ie,ee,F,V),J.add(Ie)}else Ee(Te,ee,F,V),J.add(Te)}),A=w.pop(),B!==null&&B.renderEnd(),J},this.compileAsync=function(T,F,ee=null){const J=this.compile(T,F,ee);return new Promise(V=>{function Te(){if(J.forEach(function(He){const ze=De.get(He).currentProgram;(ze===void 0||ze.isReady())&&J.delete(He)}),J.size===0){V(T);return}setTimeout(Te,10)}ct.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ke=null;function tt(T){Ke&&Ke(T)}function Be(){wt.stop()}function ht(){wt.start()}const wt=new Py;wt.setAnimationLoop(tt),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(T){Ke=T,fe.setAnimationLoop(T),T===null?wt.stop():wt.start()},fe.addEventListener("sessionstart",Be),fe.addEventListener("sessionend",ht),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(T,F);const ee=fe.enabled===!0&&fe.isPresenting===!0,J=L!==null&&(W===null||ee)&&L.begin(R,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(F),F=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,W),A=re.get(T,w.length),A.init(F),A.state.textureUnits=Ze.getTextureUnits(),w.push(A),ot.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?_t.setFromArrayCamera(F):qe.setFromProjectionMatrix(ot,Hi,F.reversedDepth),et=this.localClippingEnabled,ut=oe.init(this.clippingPlanes,et),S=Se.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){const He=R.xr.getDepthSensingMesh();He!==null&&Ut(He,F,-1/0,R.sortObjects)}Ut(T,F,0,R.sortObjects),S.finish(),B!==null&&B.updateLights(A.state.lightsArray),R.sortObjects===!0&&S.sort(Q,ge),Bt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Bt&&P.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),ut===!0&&oe.beginShadows();const V=A.state.shadowsArray;if(ye.render(V,T,F),ut===!0&&oe.endShadows(),(J&&L.hasRenderPass())===!1){const He=S.opaque,Ie=S.transmissive;if(A.setupLights(),F.isArrayCamera){const ze=F.cameras;if(Ie.length>0)for(let Ye=0,st=ze.length;Ye<st;Ye++){const pt=ze[Ye];je(He,Ie,T,pt)}Bt&&P.render(T);for(let Ye=0,st=ze.length;Ye<st;Ye++){const pt=ze[Ye];ln(S,T,pt,pt.viewport)}}else Ie.length>0&&je(He,Ie,T,F),Bt&&P.render(T),ln(S,T,F)}W!==null&&Y===0&&(Ze.updateMultisampleRenderTarget(W),Ze.updateRenderTargetMipmap(W)),J&&L.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),j.resetDefaultState(),k=-1,q=null,w.pop(),w.length>0?(A=w[w.length-1],Ze.setTextureUnits(A.state.textureUnits),ut===!0&&oe.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,B!==null&&B.renderEnd()};function Ut(T,F,ee,J){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){const He=F.isArrayCamera?_t:qe;if(!T.frustumCulled||T.intersectsFrustum(He)){J&&At.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ot);const Ie=ce.update(T),ze=T.material;ze.visible&&S.push(T,Ie,ze,ee,At.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){const He=F.isArrayCamera?_t:qe;if(!T.frustumCulled||T.intersectsFrustum(He)){const Ie=ce.update(T),ze=T.material;if(J&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),At.copy(T.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),At.copy(Ie.boundingSphere.center)),At.applyMatrix4(T.matrixWorld).applyMatrix4(ot)),Array.isArray(ze)){const Ye=Ie.groups;for(let st=0,pt=Ye.length;st<pt;st++){const Ve=Ye[st],yt=ze[Ve.materialIndex];yt&&yt.visible&&S.push(T,Ie,yt,ee,At.z,Ve,F)}}else ze.visible&&S.push(T,Ie,ze,ee,At.z,null,F)}}}const Te=T.children;for(let He=0,Ie=Te.length;He<Ie;He++)Ut(Te[He],F,ee,J)}function ln(T,F,ee,J){const{opaque:V,transmissive:Te,transparent:He}=T;A.setupLightsView(ee),ut===!0&&oe.setGlobalState(R.clippingPlanes,ee),J&&Ce.viewport(G.copy(J)),V.length>0&&te(V,F,ee),Te.length>0&&te(Te,F,ee),He.length>0&&te(He,F,ee),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function je(T,F,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[J.id]===void 0){const Ve=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[J.id]=new Qn(1,1,{generateMipmaps:!0,type:Ve?Jn:pi,minFilter:Xr,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}const Te=A.state.transmissionRenderTarget[J.id],He=J.viewport||G;Te.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);const Ie=R.getRenderTarget(),ze=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(O),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),Bt&&P.render(ee);const st=R.toneMapping;R.toneMapping=_r;const pt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),A.setupLightsView(J),ut===!0&&oe.setGlobalState(R.clippingPlanes,J),te(T,ee,J),Ze.updateMultisampleRenderTarget(Te),Ze.updateRenderTargetMipmap(Te),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let yt=0,jt=F.length;yt<jt;yt++){const Dt=F[yt],{object:ft,geometry:gn,material:We,group:An}=Dt;if(We.side===Cn&&ft.layers.test(J.layers)){const Rt=We.side;We.side=ci,We.needsUpdate=!0,pe(ft,ee,J,gn,We,An),We.side=Rt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ze.updateMultisampleRenderTarget(Te),Ze.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ie,ze,Ye),R.setClearColor(O,de),pt!==void 0&&(J.viewport=pt),R.toneMapping=st}function te(T,F,ee){const J=F.isScene===!0?F.overrideMaterial:null;for(let V=0,Te=T.length;V<Te;V++){const He=T[V],{object:Ie,geometry:ze,group:Ye}=He;let st=He.material;st.allowOverride===!0&&J!==null&&(st=J),Ie.layers.test(ee.layers)&&pe(Ie,F,ee,ze,st,Ye)}}function pe(T,F,ee,J,V,Te){B!==null&&V.isNodeMaterial&&B.setObject(T,V),T.onBeforeRender(R,F,ee,J,V,Te),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(R,F,ee,J,T,Te),V.transparent===!0&&V.side===Cn&&V.forceSinglePass===!1?(V.side=ci,V.needsUpdate=!0,R.renderBufferDirect(ee,F,J,V,T,Te),V.side=Ns,V.needsUpdate=!0,R.renderBufferDirect(ee,F,J,V,T,Te),V.side=Cn):R.renderBufferDirect(ee,F,J,V,T,Te),T.onAfterRender(R,F,ee,J,V,Te)}function Ne(T){let F=0;for(const ee of T)ee.texture!==null&&F++;return F}function xt(T,F,ee){F.isScene!==!0&&(F=zt);const J=De.get(T),V=A.state.lights,Te=A.state.shadowsArray,He=V.state.version,Ie=ue.getParameters(T,V.state,Te,F,ee,A.state.lightProbeGridArray),ze=ue.getProgramCacheKey(Ie);let Ye=J.programs;J.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,J.fog=F.fog;const st=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;J.envMap=b.get(T.envMap||J.environment,st),J.envMapRotation=J.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",nt),Ye=new Map,J.programs=Ye,J.programVariants=new Map);let pt=Ye.get(ze);if(pt!==void 0){if(J.currentProgram===pt&&J.lightsStateVersion===He)return mn(T,Ie),pt}else Ie.uniforms=ue.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,ee,Ie),T.onBeforeCompile(Ie,R),pt=ue.acquireProgram(Ie,ze),Ye.set(ze,pt),J.uniforms=Ie.uniforms;const Ve=J.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ve.clippingPlanes=oe.uniform),mn(T,Ie),J.needsLights=Gn(T),J.lightsStateVersion=He,J.needsLights&&(Ve.ambientLightColor.value=V.state.ambient,Ve.lightProbe.value=V.state.probe,Ve.sunLights.value=V.state.sun,Ve.sunLightShadows.value=V.state.sunShadow,Ve.directionalLights.value=V.state.directional,Ve.directionalLightShadows.value=V.state.directionalShadow,Ve.spotLights.value=V.state.spot,Ve.spotLightShadows.value=V.state.spotShadow,Ve.rectAreaLights.value=V.state.rectArea,Ve.ltc_1.value=V.state.rectAreaLTC1,Ve.ltc_2.value=V.state.rectAreaLTC2,Ve.pointLights.value=V.state.point,Ve.pointLightShadows.value=V.state.pointShadow,Ve.hemisphereLights.value=V.state.hemi,Ve.sunShadowMatrix.value=V.state.sunShadowMatrix,Ve.sunShadowCascade.value=V.state.sunShadowCascade,Ve.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ve.spotLightMatrix.value=V.state.spotLightMatrix,Ve.spotLightMap.value=V.state.spotLightMap,Ve.pointShadowMatrix.value=V.state.pointShadowMatrix),J.numLightProbeGrids=Ne(A.state.lightProbeGridArray),J.currentProgram=pt,J.uniformsList=null,pt}function Et(T,F,ee,J,V){const Te=De.get(T),He=Te.currentProgram.id+","+J+","+V;let Ie=Te.programVariants.get(He);return Ie===void 0?(Ie=xt(T,F,ee),Te.programVariants.set(He,Ie)):(Te.currentProgram=Ie,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=V),Ie}function hn(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Xu.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function mn(T,F){const ee=De.get(T);ee.outputColorSpace=F.outputColorSpace,ee.batching=F.batching,ee.batchingColor=F.batchingColor,ee.instancing=F.instancing,ee.instancingColor=F.instancingColor,ee.instancingMorph=F.instancingMorph,ee.skinning=F.skinning,ee.morphTargets=F.morphTargets,ee.morphNormals=F.morphNormals,ee.morphColors=F.morphColors,ee.morphTargetsCount=F.morphTargetsCount,ee.numClippingPlanes=F.numClippingPlanes,ee.numIntersection=F.numClipIntersection,ee.vertexAlphas=F.vertexAlphas,ee.vertexTangents=F.vertexTangents,ee.toneMapping=F.toneMapping}function rr(T,F,ee,J,V){F.isScene!==!0&&(F=zt),Ze.resetTextureUnits();const Te=F.fog,He=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?F.environment:null,Ie=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Tt.workingColorSpace,ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ye=b.get(J.envMap||He,ze),st=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pt=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!ee.morphAttributes.position,yt=!!ee.morphAttributes.normal,jt=!!ee.morphAttributes.color;let Dt=_r;J.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Dt=R.toneMapping);const ft=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,gn=ft!==void 0?ft.length:0,We=De.get(J),An=A.state.lights;if(ut===!0&&(et===!0||T!==q)){const en=T===q&&J.id===k;oe.setState(J,T,en)}let Rt=!1,Le=!1;J.version===We.__version?We.needsLights&&We.lightsStateVersion!==An.state.version||V.isBatchedMesh&&We.batching===!1||!V.isBatchedMesh&&We.batching===!0||V.isBatchedMesh&&We.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&We.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&We.instancing===!1||!V.isInstancedMesh&&We.instancing===!0||V.isSkinnedMesh&&We.skinning===!1||!V.isSkinnedMesh&&We.skinning===!0||V.isInstancedMesh&&We.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&We.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&We.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&We.instancingMorph===!1&&V.morphTexture!==null||We.envMap!==Ye||J.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==oe.numPlanes||We.numIntersection!==oe.numIntersection)||We.vertexAlphas!==st||We.vertexTangents!==pt||We.morphTargets!==Ve||We.morphNormals!==yt||We.morphColors!==jt||We.morphTargetsCount!==gn||We.numLightProbeGrids!==Ne(A.state.lightProbeGridArray)?Rt=!0:(We.outputColorSpace!==Ie||We.toneMapping!==Dt)&&(Le=!0):(Rt=!0,We.__version=J.version);let Qe=We.currentProgram;(Rt===!0||Le===!0)&&(Qe=Le===!0?Et(J,F,V,Ie,Dt):xt(J,F,V),B&&J.isNodeMaterial&&B.onUpdateProgram(J,Qe,We));let Xi=!1,Rr=!1,fs=!1;const Ct=Qe.getUniforms(),bn=We.uniforms;if(Ce.useProgram(Qe.program)&&(Xi=!0,Rr=!0,fs=!0),J.id!==k&&(k=J.id,Rr=!0),Xi||q!==T){Ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ct.setValue(z,"projectionMatrix",T.projectionMatrix),Ct.setValue(z,"viewMatrix",T.matrixWorldInverse);const Sn=Ct.map.cameraPosition;Sn!==void 0&&Sn.setValue(z,kt.setFromMatrixPosition(T.matrixWorld)),gt.logarithmicDepthBuffer&&Ct.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ct.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Rr=!0,fs=!0)}if(We.needsLights&&(An.state.sunShadowMap.length>0&&Ct.setValue(z,"sunShadowMap",An.state.sunShadowMap,Ze),An.state.directionalShadowMap.length>0&&Ct.setValue(z,"directionalShadowMap",An.state.directionalShadowMap,Ze),An.state.spotShadowMap.length>0&&Ct.setValue(z,"spotShadowMap",An.state.spotShadowMap,Ze),An.state.pointShadowMap.length>0&&Ct.setValue(z,"pointShadowMap",An.state.pointShadowMap,Ze)),V.isSkinnedMesh){Ct.setOptional(z,V,"bindMatrix"),Ct.setOptional(z,V,"bindMatrixInverse");const en=V.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ct.setValue(z,"boneTexture",en.boneTexture,Ze))}V.isBatchedMesh&&(Ct.setOptional(z,V,"batchingTexture"),Ct.setValue(z,"batchingTexture",V._matricesTexture,Ze),Ct.setOptional(z,V,"batchingIdTexture"),Ct.setValue(z,"batchingIdTexture",V._indirectTexture,Ze),Ct.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&Ct.setValue(z,"batchingColorTexture",V._colorsTexture,Ze));const Li=ee.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&le.update(V,ee,Qe),(Rr||We.receiveShadow!==V.receiveShadow)&&(We.receiveShadow=V.receiveShadow,Ct.setValue(z,"receiveShadow",V.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&F.environment!==null&&(bn.envMapIntensity.value=F.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=cR()),Rr){if(Ct.setValue(z,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&Mn(bn,fs),Te&&J.fog===!0&&_e.refreshFogUniforms(bn,Te),_e.refreshMaterialUniforms(bn,J,se,xe,A.state.transmissionRenderTarget[T.id]),We.needsLights&&We.numLightProbeGrids>0){const en=y;let Sn=0;for(const sr of A.state.lightProbeGridArray)sr.texture!==null&&(en.textures[Sn]=sr.texture,en.min[Sn]=sr.boundingBox.min,en.max[Sn]=sr.boundingBox.max,en.resolution[Sn]=sr.resolution,Sn++);for(const sr in en)en[sr].length=Sn;bn.probesSH.value=en.textures,bn.probesMin.value=en.min,bn.probesMax.value=en.max,bn.probesResolution.value=en.resolution}Xu.upload(z,hn(We),bn,Ze)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Xu.upload(z,hn(We),bn,Ze),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ct.setValue(z,"center",V.center),Ct.setValue(z,"modelViewMatrix",V.modelViewMatrix),Ct.setValue(z,"normalMatrix",V.normalMatrix),Ct.setValue(z,"modelMatrix",V.matrixWorld),J.uniformsGroups!==void 0){const en=J.uniformsGroups;for(let Sn=0,sr=en.length;Sn<sr;Sn++){const Fm=en[Sn];he.update(Fm,Qe),he.bind(Fm,Qe)}}return Qe}function Mn(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Gn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,F,ee){const J=De.get(T);J.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),De.get(T.texture).__webglTexture=F,De.get(T.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const ee=De.get(T);ee.__webglFramebuffer=F,ee.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,ee=0){W=T,Z=F,Y=ee;let J=null,V=!1,Te=!1;if(T){const Ie=De.get(T);if(Ie.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(z.FRAMEBUFFER,Ie.__webglFramebuffer),G.copy(T.viewport),ie.copy(T.scissor),Ae=T.scissorTest,Ce.viewport(G),Ce.scissor(ie),Ce.setScissorTest(Ae),k=-1;return}else if(Ie.__webglFramebuffer===void 0)Ze.setupRenderTarget(T);else if(Ie.__hasExternalTextures)Ze.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const st=T.depthTexture;if(Ie.__boundDepthTexture!==st){if(st!==null&&De.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(T)}}const ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Te=!0);const Ye=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[F])?J=Ye[F][ee]:J=Ye[F],V=!0):T.samples>0&&Ze.useMultisampledRTT(T)===!1?J=De.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?J=Ye[ee]:J=Ye,G.copy(T.viewport),ie.copy(T.scissor),Ae=T.scissorTest}else G.copy(ve).multiplyScalar(se).floor(),ie.copy(Oe).multiplyScalar(se).floor(),Ae=$e;if(ee!==0&&(J=$),Ce.bindFramebuffer(z.FRAMEBUFFER,J)&&Ce.drawBuffers(T,J),Ce.viewport(G),Ce.scissor(ie),Ce.setScissorTest(Ae),V){const Ie=De.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ie.__webglTexture,ee)}else if(Te){const Ie=F;for(let ze=0;ze<T.textures.length;ze++){const Ye=De.get(T.textures[ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ze,Ye.__webglTexture,ee,Ie)}}else if(T!==null&&ee!==0){const Ie=De.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ie.__webglTexture,ee)}k=-1};function br(T){const F=De.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=gt.textureFormatReadable(T.format),F.__typeReadable=gt.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,ee,J,V,Te,He,Ie=0){if(!(T&&T.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(ze=ze[He],Array.isArray(ze)&&(ze=ze[0])),ze){Ce.bindFramebuffer(z.FRAMEBUFFER,ze);try{const Ye=T.textures[Ie],st=Ye.format,pt=Ye.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ie);const Ve=br(Ye);if(Ve.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-J&&ee>=0&&ee<=T.height-V&&z.readPixels(F,ee,J,V,X.convert(st),X.convert(pt),Te)}finally{const Ye=W!==null?De.get(W).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,F,ee,J,V,Te,He,Ie=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(ze=ze[He],Array.isArray(ze)&&(ze=ze[0])),ze)if(F>=0&&F<=T.width-J&&ee>=0&&ee<=T.height-V){Ce.bindFramebuffer(z.FRAMEBUFFER,ze);const Ye=T.textures[Ie],st=Ye.format,pt=Ye.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ie);const Ve=br(Ye);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,yt),z.bufferData(z.PIXEL_PACK_BUFFER,Te.byteLength,z.STREAM_READ),z.readPixels(F,ee,J,V,X.convert(st),X.convert(pt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const jt=W!==null?De.get(W).__webglFramebuffer:null;Ce.bindFramebuffer(z.FRAMEBUFFER,jt);const Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await j1(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,yt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Te),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(yt),z.deleteSync(Dt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,ee=0){const J=Math.pow(2,-ee),V=Math.floor(T.image.width*J),Te=Math.floor(T.image.height*J),He=F!==null?F.x:0,Ie=F!==null?F.y:0;Ze.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,ee,0,0,He,Ie,V,Te),Ce.unbindTexture()},this.copyTextureToTexture=function(T,F,ee=null,J=null,V=0,Te=0){let He,Ie,ze,Ye,st,pt,Ve,yt,jt;const Dt=T.isCompressedTexture?T.mipmaps[Te]:T.image;if(ee!==null)He=ee.max.x-ee.min.x,Ie=ee.max.y-ee.min.y,ze=ee.isBox3?ee.max.z-ee.min.z:1,Ye=ee.min.x,st=ee.min.y,pt=ee.isBox3?ee.min.z:0;else{const Ct=Math.pow(2,-V);He=Math.floor(Dt.width*Ct),Ie=Math.floor(Dt.height*Ct),T.isDataArrayTexture?ze=Dt.depth:T.isData3DTexture?ze=Math.floor(Dt.depth*Ct):ze=1,Ye=0,st=0,pt=0}J!==null?(Ve=J.x,yt=J.y,jt=J.z):(Ve=0,yt=0,jt=0);const ft=X.convert(F.format),gn=X.convert(F.type);let We;F.isData3DTexture?(Ze.setTexture3D(F,0),We=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ze.setTexture2DArray(F,0),We=z.TEXTURE_2D_ARRAY):(Ze.setTexture2D(F,0),We=z.TEXTURE_2D),Ce.activeTexture(z.TEXTURE0),Ce.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),Ce.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Ce.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);const An=Ce.getParameter(z.UNPACK_ROW_LENGTH),Rt=Ce.getParameter(z.UNPACK_IMAGE_HEIGHT),Le=Ce.getParameter(z.UNPACK_SKIP_PIXELS),Qe=Ce.getParameter(z.UNPACK_SKIP_ROWS),Xi=Ce.getParameter(z.UNPACK_SKIP_IMAGES);Ce.pixelStorei(z.UNPACK_ROW_LENGTH,Dt.width),Ce.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dt.height),Ce.pixelStorei(z.UNPACK_SKIP_PIXELS,Ye),Ce.pixelStorei(z.UNPACK_SKIP_ROWS,st),Ce.pixelStorei(z.UNPACK_SKIP_IMAGES,pt);const Rr=T.isDataArrayTexture||T.isData3DTexture,fs=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const Ct=De.get(T),bn=De.get(F),Li=De.get(Ct.__renderTarget),en=De.get(bn.__renderTarget);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,Li.__webglFramebuffer),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Sn=0;Sn<ze;Sn++)Rr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.get(T).__webglTexture,V,pt+Sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.get(F).__webglTexture,Te,jt+Sn)),z.blitFramebuffer(Ye,st,Ye+He,st+Ie,Ve,yt,Ve+He,yt+Ie,z.DEPTH_BUFFER_BIT,z.NEAREST);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||De.has(T)){const Ct=De.get(T),bn=De.get(F);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,C),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Li=0;Li<ze;Li++)Rr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.__webglTexture,V,pt+Li):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,V),fs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bn.__webglTexture,Te,jt+Li):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bn.__webglTexture,Te),V!==0?z.blitFramebuffer(Ye,st,Ye+He,st+Ie,Ve,yt,Ve+He,yt+Ie,z.COLOR_BUFFER_BIT,z.NEAREST):fs?z.copyTexSubImage3D(We,Te,Ve,yt,jt+Li,Ye,st,He,Ie):z.copyTexSubImage2D(We,Te,Ve,yt,Ye,st,He,Ie);Ce.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else fs?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(We,Te,Ve,yt,jt,He,Ie,ze,ft,gn,Dt.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(We,Te,Ve,yt,jt,He,Ie,ze,ft,Dt.data):z.texSubImage3D(We,Te,Ve,yt,jt,He,Ie,ze,ft,gn,Dt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Te,Ve,yt,He,Ie,ft,gn,Dt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Te,Ve,yt,Dt.width,Dt.height,ft,Dt.data):z.texSubImage2D(z.TEXTURE_2D,Te,Ve,yt,He,Ie,ft,gn,Dt);Ce.pixelStorei(z.UNPACK_ROW_LENGTH,An),Ce.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Rt),Ce.pixelStorei(z.UNPACK_SKIP_PIXELS,Le),Ce.pixelStorei(z.UNPACK_SKIP_ROWS,Qe),Ce.pixelStorei(z.UNPACK_SKIP_IMAGES,Xi),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(We),Ce.unbindTexture()},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&Ze.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ze.setTextureCube(T,0):T.isData3DTexture?Ze.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ze.setTexture2DArray(T,0):Ze.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){Z=0,Y=0,W=null,Ce.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}const $u={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fR=new bm(-1,1,1,-1,0,1);class dR extends Jt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const pR=new dR;class Cm{constructor(e){this._mesh=new me(pR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Hy extends Ko{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof kn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dl.clone(e.uniforms),this.material=new kn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sv extends Ko{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class mR extends Ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class gR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Pe);this._width=i.width,this._height=i.height,t=new Qn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hy($u),this.copyPass.material.blending=bs,this.timer=new gE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sv!==void 0&&(o instanceof sv?i=!0:o instanceof mR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class vR extends Ko{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new lt}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const xR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Vo extends Ko{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qn(s,o,{type:Jn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Qn(s,o,{type:Jn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Qn(s,o,{type:Jn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=xR;this.highPassUniforms=dl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Pe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dl.clone($u.uniforms),this.blendMaterial=new kn({uniforms:this.copyUniforms,vertexShader:$u.vertexShader,fragmentShader:$u.fragmentShader,premultipliedAlpha:!0,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new lt,this._oldClearAlpha=1,this._basic=new Yn,this._fsQuad=new Cm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Pe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Vo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Vo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new kn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new kn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Vo.BlurDirectionX=new Pe(1,0);Vo.BlurDirectionY=new Pe(0,1);const mu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class _R extends Ko{constructor(){super(),this.isOutputPass=!0,this.uniforms=dl.clone(mu.uniforms),this.material=new Ay({name:mu.name,uniforms:this.uniforms,vertexShader:mu.vertexShader,fragmentShader:mu.fragmentShader}),this._fsQuad=new Cm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tt.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===om?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===am?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===um?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const dt=28,Kt=46,dn=5,Fr=8,Fi={x:0,z:40.5},Wt={x:0,z:-40},$n={x:26.4,z:-8},af={south:"South hall",dome:"Fountain dome",north:"Orchid house"},Gy=[{x0:-23,x1:-7,z0:19,z1:27},{x0:7,x1:23,z0:19,z1:27},{x0:-23,x1:-7,z0:31,z1:40},{x0:7,x1:23,z0:31,z1:40},{x0:-23,x1:-14,z0:3,z1:11},{x0:14,x1:23,z0:3,z1:11},{x0:-23,x1:-14,z0:-12,z1:-3},{x0:14,x1:22,z0:-13,z1:-3},{x0:-22,x1:-7,z0:-29,z1:-20},{x0:7,x1:22,z0:-29,z1:-20},{x0:-14,x1:-5,z0:-42,z1:-33},{x0:5,x1:14,z0:-42,z1:-33}],yR=[{x:0,z:37,zone:"south"},{x:-14,z:29,zone:"south"},{x:14,z:29,zone:"south"},{x:-9,z:0,zone:"dome"},{x:9,z:0,zone:"dome"},{x:0,z:-27,zone:"north"},{x:-9,z:-38,zone:"north"},{x:9,z:-38,zone:"north"}],Mi=[{x:-26.2,z:16,zone:"south",wallX:-dt},{x:26.2,z:13,zone:"dome",wallX:dt},{x:-26.2,z:-17,zone:"north",wallX:-dt}],MR=[{x:-5.6,z:30},{x:5.6,z:22},{x:-12.5,z:1.5},{x:12.5,z:-14.5},{x:-5.2,z:-24},{x:16,z:-31}],qu=[{x:.5,z:29,r:1.6},{x:-3.5,z:15.5,r:1.4},{x:4,z:13,r:1.3},{x:-25.5,z:4,r:1.5},{x:0,z:-13,r:1.7},{x:25,z:-1,r:1.4},{x:-1.5,z:-31.5,r:1.5},{x:3.5,z:-45,r:1.2},{x:24.5,z:-18,r:1.3},{x:-18,z:-31,r:1.2}],SR=[{x:0,z:25,r:3.4,phase:0},{x:-15,z:15,r:3.2,phase:5},{x:15,z:15.5,r:3.2,phase:9},{x:0,z:-16,r:3.6,phase:3},{x:-15,z:-16,r:3.2,phase:11},{x:16,z:-17,r:3.2,phase:7},{x:0,z:-33,r:3.4,phase:1}],Wo=[];for(let n=-40;n<=40;n+=10)Wo.push({x:-dt+.6,z:n,r:.35}),Wo.push({x:dt-.6,z:n,r:.35});for(let n=0;n<6;n+=1){const e=n/6*Math.PI*2+Math.PI/6;Wo.push({x:Math.cos(e)*10.5,z:Math.sin(e)*10.5,r:.4})}const vr={x:0,z:0,r:3.4},wR={x:Wt.x,z:Wt.z,r:1.1},Vy=[{x0:-26.5,x1:-24.5,z0:26,z1:33},{x0:24.5,x1:26.5,z0:26,z1:33},{x0:-26.5,x1:-24.5,z0:-40,z1:-33},{x0:24.5,x1:26.5,z0:2,z1:8},{x0:-4,x1:4,z0:44.6,z1:45.4}];function ER(n,e,t,i=0){return e>n.x0-i&&e<n.x1+i&&t>n.z0-i&&t<n.z1+i}function ap(n,e){for(const t of Gy)if(ER(t,n,e,-.3))return!0;return!1}function Pm(n,e){n.x=Math.max(-dt+e+.2,Math.min(dt-e-.2,n.x)),n.z=Math.max(-Kt+e+.2,Math.min(Kt-e-.2,n.z));const t=[vr,wR];for(const i of Wo)t.push(i);for(const i of t){const r=n.x-i.x,s=n.z-i.z,o=Math.hypot(r,s),a=i.r+e;o<a&&o>1e-4&&(n.x=i.x+r/o*a,n.z=i.z+s/o*a)}for(const i of Vy){const r=Math.max(i.x0,Math.min(i.x1,n.x)),s=Math.max(i.z0,Math.min(i.z1,n.z)),o=n.x-r,a=n.z-s,l=Math.hypot(o,a);if(l<e)if(l>1e-4)n.x=r+o/l*e,n.z=s+a/l*e;else{const u=n.x-i.x0,c=i.x1-n.x,d=n.z-i.z0,h=i.z1-n.z,p=Math.min(u,c,d,h);p===u?n.x=i.x0-e:p===c?n.x=i.x1+e:p===d?n.z=i.z0-e:n.z=i.z1+e}}}function Ri(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Hs(n,e,t){const i=new Rc(n);return e&&(i.wrapS=i.wrapT=ol),t&&(i.colorSpace=ni),i.anisotropy=4,i.needsUpdate=!0,i}function Gs(n){const e=n.getContext("2d");if(!e)throw new Error("2D canvas unavailable");return e}function TR(n){const t=n.canvas2d(512,512),i=Gs(t),r=Ri(11);i.fillStyle="#2b3130",i.fillRect(0,0,512,512);const s=4,o=512/s;for(let a=0;a<s;a+=1)for(let l=0;l<s;l+=1){const u=70+Math.floor(r()*30);i.fillStyle=`rgb(${u}, ${u+4}, ${u-2})`,i.fillRect(l*o+4,a*o+4,o-8,o-8);for(let c=0;c<260;c+=1){const d=Math.floor(r()*40)-20;i.fillStyle=`rgba(${u+d}, ${u+d+3}, ${u+d-4}, 0.35)`,i.fillRect(l*o+4+r()*(o-10),a*o+4+r()*(o-10),2+r()*6,2+r()*6)}if(r()<.4){i.strokeStyle="rgba(20, 24, 22, 0.6)",i.lineWidth=1.2,i.beginPath();let c=l*o+r()*o,d=a*o+6;i.moveTo(c,d);for(let h=0;h<6;h+=1)c+=(r()-.5)*24,d+=o/7,i.lineTo(c,d);i.stroke()}}for(let a=0;a<900;a+=1){const l=r()<.5,u=Math.floor(r()*s)*o,c=r()*512;i.fillStyle=`rgba(${40+r()*30}, ${80+r()*50}, ${40+r()*20}, ${.25+r()*.4})`;const d=1+r()*4;i.beginPath(),i.arc(l?u+(r()-.5)*10:c,l?c:u+(r()-.5)*10,d,0,Math.PI*2),i.fill()}return Hs(t,!0,!0)}function AR(n){const t=n.canvas2d(256,256),i=Gs(t),r=Ri(23);i.fillStyle="#2a1d14",i.fillRect(0,0,256,256);for(let s=0;s<3e3;s+=1){const o=Math.floor(r()*40);i.fillStyle=`rgba(${40+o}, ${28+o*.7}, ${18+o*.5}, 0.6)`,i.fillRect(r()*256,r()*256,1+r()*3,1+r()*3)}return Hs(t,!0,!0)}function bR(n){const i=n.canvas2d(256,128),r=Gs(i),s=Ri(5);r.fillStyle="#3a2c27",r.fillRect(0,0,256,128);const o=8,a=128/o;for(let l=0;l<o;l+=1){const u=l%2===0?0:16;for(let c=-32+u;c<256;c+=32){const d=80+s()*40;r.fillStyle=`rgb(${d+30}, ${d*.55}, ${d*.45})`,r.fillRect(c+1.5,l*a+1.5,29,a-3)}}return Hs(i,!0,!0)}function lf(n,e,t){const r=n.canvas2d(256,256),s=Gs(r),o=Ri(e);s.clearRect(0,0,256,256);for(let l=0;l<26;l+=1){const u=128+(o()-.5)*30,c=256,d=-Math.PI/2+(o()-.5)*2.2,h=90+o()*140,p=14+o()*22,m=u+Math.cos(d)*h,M=c+Math.sin(d)*h,v=(u+m)/2,f=(c+M)/2,g=-Math.sin(d)*p,_=Math.cos(d)*p,y=22+o()*22;s.fillStyle=`hsl(${t+(o()-.5)*18}, ${45+o()*25}%, ${y}%)`,s.beginPath(),s.moveTo(u,c),s.quadraticCurveTo(v+g,f+_,m,M),s.quadraticCurveTo(v-g,f-_,u,c),s.fill(),s.strokeStyle=`hsla(${t}, 40%, ${y+18}%, 0.55)`,s.lineWidth=1.5,s.beginPath(),s.moveTo(u,c),s.lineTo(m,M),s.stroke()}const a=Hs(r,!1,!0);return a.premultiplyAlpha=!1,a}function RR(n){const t=n.canvas2d(256,256),i=Gs(t),r=Ri(77);i.fillStyle="rgb(40, 40, 40)",i.fillRect(0,0,256,256);for(let s=0;s<60;s+=1){const o=r()*256,a=i.createLinearGradient(o,0,o,256);a.addColorStop(0,"rgba(120, 120, 120, 0)"),a.addColorStop(1,`rgba(150, 150, 150, ${.2+r()*.3})`),i.fillStyle=a,i.fillRect(o,r()*256*.5,1+r()*4,256)}return i.strokeStyle="rgba(170, 170, 170, 0.6)",i.lineWidth=6,i.strokeRect(0,0,256,256),Hs(t,!0,!1)}function CR(n){const i=n.canvas2d(1024,512),r=Gs(i),s=Ri(3),o=r.createLinearGradient(0,0,0,512);o.addColorStop(0,"#02040b"),o.addColorStop(.45,"#0a1426"),o.addColorStop(.62,"#1a2a3a"),o.addColorStop(1,"#05070a"),r.fillStyle=o,r.fillRect(0,0,1024,512);for(let l=0;l<900;l+=1){const u=s()*512*.6,c=.25+s()*.75;r.fillStyle=`rgba(220, 230, 255, ${c*(1-u/(512*.6))})`;const d=s()<.05?2:1;r.fillRect(s()*1024,u,d,d)}const a=Hs(i,!1,!0);return a.mapping=zu,a}function Wy(n){const t=n.canvas2d(128,128),i=Gs(t),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.45)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Hs(t,!1,!1)}const PR=`
attribute float aSpeed;
uniform float uTime;
uniform float uHalfX;
uniform float uHalfZ;
uniform float uWall;
uniform float uRise;
varying float vFade;
void main() {
  vec3 p = position;
  // The roof under this drop: the barrel vault inside the walls, the lawn outside.
  float inside = step(abs(p.x), uHalfX) * step(abs(p.z), uHalfZ + 0.3);
  float nx = clamp(p.x / uHalfX, -1.0, 1.0);
  float floorY = inside * (uWall + sqrt(max(0.0, 1.0 - nx * nx)) * uRise);
  float span = 34.0;
  float tail = p.y; // 0 for the head of a streak, the streak length for its tail
  float fall = mod(aSpeed * 40.0 - uTime * aSpeed, span);
  p.y = floorY + fall + tail;
  vFade = smoothstep(0.0, 2.0, fall) * (1.0 - fall / span);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,LR=`
uniform float uStrength;
varying float vFade;
void main() {
  gl_FragColor = vec4(vec3(0.55, 0.65, 0.8) * vFade * uStrength, 1.0);
}`,IR=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,NR=`
uniform float uExposure;
uniform float uCaught;
uniform float uAlert;
uniform float uAspect;
varying vec2 vUv;
void main() {
  vec2 c = (vUv - 0.5) * vec2(uAspect, 1.0);
  float d = length(c) / length(vec2(uAspect, 1.0) * 0.5);
  float edge = smoothstep(0.45, 1.05, d);
  vec3 tint = mix(vec3(0.0), vec3(0.24, 0.02, 0.03), uExposure);
  float a = edge * (0.42 + uExposure * 0.3);
  vec3 col = tint;
  // Amber when the house alarm rises, red when caught.
  col = mix(col, vec3(1.0, 0.55, 0.12), uAlert * edge);
  a = max(a, uAlert * edge * 0.45);
  col = mix(col, vec3(0.8, 0.12, 0.08), uCaught);
  a = max(a, uCaught * (0.2 + edge * 0.35));
  gl_FragColor = vec4(col, a);
}`;function DR(n,e,t){const i=Ri(91),r=n.quality==="low",s=n.quality==="high",o=r?1800:s?6e3:3800,a=new Float32Array(o*6),l=new Float32Array(o*2);for(let G=0;G<o;G+=1){let ie=0,Ae=0;do ie=(i()-.5)*(dt*2+70),Ae=(i()-.5)*(Kt*2+70);while(Math.abs(ie)<dt+1.5&&Math.abs(Ae)<Kt+1.5);const O=.5+i()*.5;a.set([ie,0,Ae,ie+.06,O,Ae+.03],G*6);const de=13+i()*6;l[G*2]=de,l[G*2+1]=de}const u=new Jt;u.setAttribute("position",new jn(a,3)),u.setAttribute("aSpeed",new jn(l,1));const c=new kn({vertexShader:PR,fragmentShader:LR,uniforms:{uTime:{value:0},uHalfX:{value:dt},uHalfZ:{value:Kt},uWall:{value:dn},uRise:{value:Fr},uStrength:{value:.5}},transparent:!0,depthWrite:!1,blending:Kn}),d=new Rw(u,c);d.frustumCulled=!1,e.add(d);const h=new Jt;h.setAttribute("position",new vt([0,0,0,-.07,0,.04,-.05,0,-.04,0,0,0,.07,0,.04,.05,0,-.04],3)),h.computeVertexNormals();const p=new Je({color:14207144,emissive:6967344,emissiveIntensity:.6,side:Cn,roughness:.9}),m=r?3:6,M=[];for(let G=0;G<8;G+=1)for(let ie=0;ie<m;ie+=1)M.push({lamp:G,a:i()*Math.PI*2,r:.4+i()*.7,y:(i()-.5)*.8,speed:2+i()*3,x:0,z:0,py:6});const v=new Wu(h,p,M.length);v.frustumCulled=!1,e.add(v);const f=[],g=[16742960,15921126,16732192,15257712];for(let G=0;G<5;G+=1){const ie=new Nt,Ae=new Je({color:g[G%g.length],roughness:.35,metalness:.1,emissive:g[G%g.length],emissiveIntensity:.08}),O=new me(new Xt(.12,10,6),Ae);O.scale.set(.8,.45,2.2),ie.add(O);const de=new Nt,Me=new me(new Es(.09,.2,4),Ae);Me.rotation.x=-Math.PI/2,Me.scale.set(1,1,.25),Me.position.z=-.1,de.add(Me),de.position.z=-.24,ie.add(de),ie.position.y=.48,e.add(ie),f.push({a:i()*Math.PI*2,r:1.4+i()*1.6,speed:.25+i()*.25,mesh:ie,tail:de})}const _=n.canvas2d(64,256),y=_.getContext("2d");if(y){const G=y.createLinearGradient(0,0,0,256);G.addColorStop(0,"rgba(255,255,255,0.0)"),G.addColorStop(.2,"rgba(255,255,255,0.8)"),G.addColorStop(1,"rgba(255,255,255,0.0)"),y.fillStyle=G,y.fillRect(0,0,64,256);const ie=y.createLinearGradient(0,0,64,0);ie.addColorStop(0,"rgba(0,0,0,1)"),ie.addColorStop(.5,"rgba(0,0,0,0)"),ie.addColorStop(1,"rgba(0,0,0,1)"),y.globalCompositeOperation="destination-out",y.fillStyle=ie,y.fillRect(0,0,64,256)}const S=new Rc(_),A=[],x=r?4:9;for(let G=0;G<x;G+=1){const ie=new Yn({map:S,color:7310536,transparent:!0,opacity:.12,depthWrite:!1,blending:Kn,side:Cn}),Ae=new me(new Ai(2.2+i()*1.5,16),ie),O=-16+i()*30,de=-40+G/x*80+i()*6;Ae.position.set(O,6.5,de),Ae.rotation.set(0,Math.PI/2+(i()-.5)*.3,-.55),e.add(Ae),A.push(Ae)}const w=n.canvas2d(128,128),L=w.getContext("2d");if(L){const G=Ri(5);for(let ie=0;ie<26;ie+=1){const Ae=24+G()*80,O=24+G()*80,de=14+G()*26,Me=L.createRadialGradient(Ae,O,0,Ae,O,de);Me.addColorStop(0,"rgba(255,255,255,0.22)"),Me.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=Me,L.fillRect(0,0,128,128)}}const R=new Rc(w),I=[],B=r?6:s?18:12;for(let G=0;G<B;G+=1){const ie=new Yn({map:R,color:5927056,transparent:!0,opacity:.35,depthWrite:!1,blending:Kn}),Ae=new me(new Ai(14,14),ie);Ae.rotation.x=-Math.PI/2,Ae.rotation.z=i()*Math.PI*2,Ae.position.set((i()-.5)*dt*1.8,.35+i()*.4,(i()-.5)*Kt*1.8),Ae.renderOrder=2,e.add(Ae),I.push({mesh:Ae,vx:.15+i()*.2,vz:(i()-.5)*.15})}const $=new kn({vertexShader:IR,fragmentShader:NR,uniforms:{uExposure:{value:0},uCaught:{value:0},uAlert:{value:0},uAspect:{value:16/9}},transparent:!0,depthTest:!1,depthWrite:!1}),C=new me(new Ai(2,2),$);C.frustumCulled=!1,C.renderOrder=1e3,e.add(C);const U=new bt,Z=new us,Y=new nr,W=new N(1,1,1),k=new N;let q=.6;return{get rain(){return q},update(G,ie,Ae){q=.55+.3*Math.sin(ie*.05)+.15*Math.sin(ie*.17),c.uniforms.uTime.value=ie,c.uniforms.uStrength.value=.35+q*.35,M.forEach((O,de)=>{const Me=Ae[O.lamp%Ae.length],xe=Me.level;O.a+=G*O.speed*(.6+xe);const se=O.r*(xe>.3?1:2.4),Q=Me.x+Math.cos(O.a)*se,ge=Me.z+Math.sin(O.a*1.3)*se,ve=xe>.3?5.9+O.y+Math.sin(ie*5+de)*.15:3.5+O.y+Math.sin(ie*.7+de)*.6,Oe=Math.min(1,G*(xe>.3?6:.8));O.x+=(Q-O.x)*Oe,O.z+=(ge-O.z)*Oe,O.py+=(ve-O.py)*Oe;const $e=Math.sin(ie*38+de*1.7);Y.set($e*.9,O.a+Math.PI/2,0),Z.setFromEuler(Y),U.compose(k.set(O.x,O.py,O.z),Z,W),v.setMatrixAt(de,U)}),v.instanceMatrix.needsUpdate=!0;for(const O of f){O.a+=G*O.speed;const de=O.r+Math.sin(ie*.3+O.r)*.3,Me=vr.x+Math.cos(O.a)*Math.min(de,vr.r-.4),xe=vr.z+Math.sin(O.a)*Math.min(de,vr.r-.4);O.mesh.position.set(Me,.47+Math.sin(ie*1.3+O.r)*.02,xe),O.mesh.rotation.y=-O.a,O.tail.rotation.y=Math.sin(ie*7+O.r*3)*.5}A.forEach((O,de)=>{const Me=O.material;Me instanceof Yn&&(Me.opacity=(.08+.06*Math.sin(ie*.21+de*1.9))*(1.3-q*.6))});for(const O of I)O.mesh.position.x+=O.vx*G,O.mesh.position.z+=O.vz*G,O.mesh.rotation.z+=G*.02,O.mesh.position.x>dt&&(O.mesh.position.x=-dt),Math.abs(O.mesh.position.z)>Kt&&(O.vz=-O.vz)},screen(G,ie,Ae,O){$.uniforms.uExposure.value=G,$.uniforms.uCaught.value=ie,$.uniforms.uAlert.value=Ae,$.uniforms.uAspect.value=O}}}const UR=110,Gt=n=>UR*Math.pow(2,n/12),gu=[[0,7,12,15],[-4,3,8,12],[-2,5,10,14],[-5,2,7,10]];function FR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let se=0;se<2;se+=1){const Q=s.getChannelData(se);for(let ge=0;ge<Q.length;ge+=1)Q[ge]=(Math.random()*2-1)*Math.pow(1-ge/Q.length,3)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.35,o.connect(a).connect(t);const l=e.createGain();l.connect(o);const u=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=u.getChannelData(0);for(let se=0;se<c.length;se+=1)c[se]=Math.random()*2-1;const d=se=>{const Q=e.createBufferSource();return Q.buffer=u,Q.loop=se,Q},h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=600,h.Q.value=.5;const p=e.createGain();p.gain.value=.05;const m=d(!0);m.connect(h).connect(p).connect(i),m.start();const M=e.createBiquadFilter();M.type="highpass",M.frequency.value=2500;const v=e.createGain();v.gain.value=0;const f=d(!0);f.connect(M).connect(v).connect(i),v.connect(l),f.start();const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=500,g.Q.value=2;const _=e.createGain();_.gain.value=.05,g.connect(_).connect(i),_.connect(l);const y=[];for(let se=0;se<4;se+=1){const Q=e.createOscillator();Q.type=se%2===0?"triangle":"sawtooth",Q.frequency.value=Gt(gu[0][se]),Q.detune.value=(se-1.5)*6;const ge=e.createGain();ge.gain.value=se%2===0?.5:.12,Q.connect(ge).connect(g),Q.start(),y.push(Q)}const S=e.createOscillator();S.type="sine",S.frequency.value=55;const A=e.createGain();A.gain.value=0,S.connect(A).connect(i),S.start();const x=e.createBiquadFilter();x.type="bandpass",x.frequency.value=5200,x.Q.value=.35;const w=e.createBiquadFilter();w.type="lowpass",w.frequency.value=420;const L=e.createGain();L.gain.value=0;const R=e.createGain();R.gain.value=0;const I=d(!0);I.connect(x).connect(L).connect(i),I.connect(w).connect(R).connect(i),R.connect(l),I.start();let B=i,$=l;const C=(se,Q,ge,ve,Oe)=>{se.gain.setValueAtTime(1e-4,Q),se.gain.exponentialRampToValueAtTime(ve,Q+ge),se.gain.exponentialRampToValueAtTime(1e-4,Q+ge+Oe)},U=(se,Q,ge,ve,Oe,$e,qe,_t=.3)=>{const ut=e.createOscillator();ut.type=se,ut.frequency.setValueAtTime(Q,ve),ge!==Q&&ut.frequency.exponentialRampToValueAtTime(ge,ve+Oe+qe);const et=e.createGain();if(C(et,ve,Oe,$e,qe),ut.connect(et).connect(B),_t>0){const ot=e.createGain();ot.gain.value=_t,et.connect(ot).connect($)}ut.start(ve),ut.stop(ve+Oe+qe+.05)},Z=(se,Q,ge,ve,Oe,$e,qe,_t=Q,ut=.2)=>{const et=d(!1),ot=e.createBiquadFilter();ot.type=se,ot.frequency.setValueAtTime(Q,ve),_t!==Q&&ot.frequency.exponentialRampToValueAtTime(_t,ve+Oe+qe),ot.Q.value=ge;const kt=e.createGain();if(C(kt,ve,Oe,$e,qe),et.connect(ot).connect(kt).connect(B),ut>0){const At=e.createGain();At.gain.value=ut,kt.connect(At).connect($)}et.start(ve,Math.random()*1.5),et.stop(ve+Oe+qe+.05)},Y=(se,Q=1,ge=0)=>{if(Q<.01)return;const ve=e.currentTime+.005;if(Q<.999||ge!==0){const Oe=e.createGain();Oe.gain.value=Q;const $e=e.createStereoPanner();$e.pan.value=Math.max(-1,Math.min(1,ge)),Oe.connect($e).connect(i);const qe=e.createGain();qe.gain.value=Q,qe.connect(l),B=Oe,$=qe,setTimeout(()=>{Oe.disconnect(),qe.disconnect(),$e.disconnect()},4e3)}else B=i,$=l;W(se,ve),B=i,$=l},W=(se,Q)=>{switch(se){case"step":Z("lowpass",500+Math.random()*200,1,Q,.005,.05,.07,500,.05);break;case"crunch":for(let ge=0;ge<6;ge+=1)Z("highpass",3e3+Math.random()*3e3,2,Q+ge*.025+Math.random()*.02,.002,.25,.05+Math.random()*.06,6e3,.5);U("sine",4200,3800,Q,.002,.04,.4,.6);break;case"splash":Z("bandpass",1200,.8,Q,.01,.16,.18,500,.3);break;case"rustle":Z("bandpass",2400,.6,Q,.03,.05,.22,1600,.05);break;case"throw":Z("bandpass",900,2,Q,.02,.12,.2,2400,.1);break;case"pop":U("sine",380,140,Q,.003,.35,.18,.5),Z("bandpass",1600,1.5,Q,.002,.25,.1,800,.5),U("triangle",900,700,Q+.05,.003,.06,.25,.8);break;case"pickup":U("triangle",Gt(19),Gt(19),Q,.005,.08,.18),U("triangle",Gt(24),Gt(24),Q+.07,.005,.08,.25);break;case"empty":U("square",160,120,Q,.005,.04,.12,0);break;case"fuse":Z("lowpass",900,3,Q,.002,.5,.12,300,.4),U("sawtooth",120,30,Q+.05,.01,.12,.9,.3);for(let ge=0;ge<5;ge+=1)Z("highpass",5e3,1,Q+.02+Math.random()*.15,.001,.12,.03,5e3,.2);break;case"lightsOn":U("sawtooth",50,120,Q,.2,.07,.8,.2),Z("highpass",4e3,1,Q+.1,.001,.1,.05,4e3,.3);break;case"huh":U("triangle",196,262,Q,.03,.14,.3,.3),U("sine",98,98,Q,.02,.06,.3,0);break;case"spotted":U("sawtooth",Gt(15),Gt(15),Q,.01,.12,.6,.4),U("sawtooth",Gt(16),Gt(16),Q,.01,.1,.6,.4),U("sine",2200,2600,Q+.05,.02,.1,.5,.5),U("sine",2200,2600,Q+.35,.02,.1,.5,.5);break;case"caught":U("square",220,60,Q,.005,.2,.6,.4),Z("lowpass",300,1,Q,.005,.5,.4,100,.4),U("sine",Gt(-12),Gt(-13),Q+.1,.02,.25,1.4,.6);break;case"orchid":[0,4,7,12,16,19].forEach((ge,ve)=>U("sine",Gt(24+ge),Gt(24+ge),Q+ve*.08,.005,.1,1.2,.8));break;case"alarm":for(let ge=0;ge<6;ge+=1)U("square",880,880,Q+ge*.22,.005,.05,.16,.3),U("square",660,660,Q+ge*.22+.11,.005,.05,.1,.3);break;case"searchlight":U("sawtooth",300,700,Q,.3,.06,.5,.5),U("sawtooth",700,300,Q+.8,.05,.05,.6,.5);break;case"climb":for(let ge=0;ge<4;ge+=1)U("triangle",520+ge*15,500,Q+ge*.25,.002,.1,.15,.4);break;case"bark":U("sawtooth",190+Math.random()*30,95,Q,.01,.2,.2,.6),Z("bandpass",700,1.4,Q,.008,.45,.16,300,.6),U("square",120,80,Q+.02,.01,.06,.15,.4);break;case"howl":U("sawtooth",300,520,Q,.4,.07,1.4,.8),U("sine",600,1040,Q,.4,.05,1.4,.8);break;case"whine":U("sine",900,600,Q,.05,.05,.5,.4),U("sine",820,560,Q+.35,.05,.04,.4,.4);break;case"snip":Z("highpass",5e3,3,Q,.001,.3,.04,5e3,.2),Z("highpass",4200,3,Q+.09,.001,.25,.05,4200,.2),[7,12,19].forEach((ge,ve)=>U("sine",Gt(24+ge),Gt(24+ge),Q+.12+ve*.07,.005,.07,.8,.8));break;case"wash":Z("lowpass",1800,.7,Q,.05,.1,.5,400,.4),U("sine",1400,2200,Q+.1,.02,.03,.3,.6);break;case"bell":for(let ge=0;ge<3;ge+=1)[1,2.76,5.4].forEach((ve,Oe)=>U("sine",440*ve,440*ve,Q+ge*.5,.002,.12/(Oe+1),1.2-Oe*.3,.9));break;case"locked":U("square",220,220,Q,.003,.05,.08,0),U("square",165,165,Q+.1,.003,.05,.14,0);break;case"guardStep":Z("lowpass",260+Math.random()*80,1.2,Q,.004,.22,.11,140,.25),Z("bandpass",1400,2,Q+.01,.002,.03,.05,1400,.1);break;case"pant":Z("bandpass",900+Math.random()*200,1.5,Q,.03,.08,.12,600,.1),Z("bandpass",700,1.5,Q+.2,.03,.06,.12,500,.1);break;case"creak":U("sawtooth",640+Math.random()*120,560,Q,.05,.015,.25,.4);break;case"hatch":U("square",90,60,Q,.005,.1,.3,.5),Z("lowpass",1800,1,Q,.002,.3,.4,300,.6),[0,7,12].forEach((ge,ve)=>U("triangle",Gt(12+ge),Gt(12+ge),Q+.15+ve*.1,.01,.06,1,.7));break;case"win":[0,7,12,16,19,24].forEach((ge,ve)=>U("triangle",Gt(12+ge),Gt(12+ge),Q+ve*.12,.01,.09,1.6,.7));break;case"lose":[12,8,5,0].forEach((ge,ve)=>U("sawtooth",Gt(ge),Gt(ge-.3),Q+ve*.3,.02,.07,.9,.5));break}};let k=0,q=0,G=0,ie=0,Ae=0,O=0,de=3;const Me=[0,3,5,7,10,12,15,17];let xe=0;return{play:Y,update(se,Q){const ge=e.currentTime;if(O+=(Q.tension-O)*Math.min(1,se*3),q-=se,q<=0){q=Q.alarm?4.5:8,k=(k+1)%gu.length;const ve=Q.alarm?2:0;y.forEach((Oe,$e)=>Oe.frequency.setTargetAtTime(Gt(gu[k][$e]+ve),ge,.9))}if(g.frequency.setTargetAtTime(380+O*1300+(Q.alarm?300:0),ge,.2),_.gain.setTargetAtTime(.045+O*.03,ge,.3),A.gain.setTargetAtTime(O*.09*(.5+.5*Math.sin(ge*9)),ge,.03),v.gain.setTargetAtTime(Q.spray*.09,ge,.15),L.gain.setTargetAtTime(.012+Q.rain*.035,ge,.8),R.gain.setTargetAtTime(.02+Q.rain*.05,ge,.8),de-=se,de<=0&&(de=Q.alarm?.55:1.4+Math.random()*1.2,Math.random()<(Q.alarm?.8:.65))){xe=Math.max(0,Math.min(Me.length-1,xe+Math.floor(Math.random()*5)-2));const ve=24+Me[xe]+gu[k][0]+(Q.alarm?2:0);U("triangle",Gt(ve),Gt(ve),ge,.004,.035*(1-O*.5),1.6,.9),U("sine",Gt(ve+12),Gt(ve+12),ge,.003,.012,.6,.9)}if(G-=se,G<=0){G=.4+Math.random()*1.6;const ve=3800+Math.random()*900,Oe=3+Math.floor(Math.random()*4);for(let $e=0;$e<Oe;$e+=1)U("sine",ve,ve,ge+$e*.045,.004,.012*(1-O*.7),.03,.2)}if(ie-=se,ie<=0){ie=.6+Math.random()*2.4;const ve=900+Math.random()*1400;U("sine",ve,ve*.5,ge,.002,.03,.12,.8)}O>.25&&(Ae-=se,Ae<=0&&(Ae=.95-O*.45,U("sine",62,45,ge,.01,.12*O,.15,0),U("sine",58,42,ge+.18,.01,.09*O,.15,0)))}}}const OR=[{x:1.6,z:37.2,name:"night jasmine",hue:16773824},{x:0,z:4.3,name:"ghost lily",hue:10479871},{x:22.6,z:-15.2,name:"blue vanda",hue:8363263},{x:16.2,z:-38.4,name:"moon cactus",hue:16748496}];function zR(n,e){const t=new Je({color:9062960,roughness:.85}),i=new Je({color:3103280,roughness:.8}),r=new Vt(.32,.22,.45,14),s=new Mr(.32,.04,6,18).rotateX(Math.PI/2),o=new Vt(.025,.035,.7,6),a=new Xt(.16,8,6).scale(1,.18,.45),l=new Xt(.1,8,6).scale(1,.3,.55);return OR.map(u=>{const c=new Nt;c.position.set(u.x,0,u.z);const d=new me(r,t);d.position.y=.22;const h=new me(s,t);h.position.y=.45;const p=new me(o,i);p.position.y=.8,c.add(d,h,p);for(let v=0;v<4;v+=1){const f=new me(a,i),g=v/4*Math.PI*2;f.position.set(Math.cos(g)*.14,.6+v*.07,Math.sin(g)*.14),f.rotation.y=-g,f.rotation.z=.4,c.add(f)}const m=new Je({color:u.hue,emissive:u.hue,emissiveIntensity:1.4,roughness:.4});for(let v=0;v<5;v+=1){const f=new me(l,m),g=v/5*Math.PI*2;f.position.set(Math.cos(g)*.09,1.18,Math.sin(g)*.09),f.rotation.y=-g,f.rotation.z=.5,c.add(f)}c.traverse(v=>{v.castShadow=!0});const M=new So(new ws({map:e,color:u.hue,transparent:!0,opacity:.5,depthWrite:!1,blending:Kn}));return M.scale.setScalar(1.3),M.position.y=1.18,c.add(M),n.add(c),{...u,taken:!1,group:c,bloom:m,halo:M}})}function kR(n){for(const e of n)e.taken=!1,e.group.visible=!0,e.group.scale.setScalar(1)}function BR(n,e,t){for(const i of n){if(i.taken){if(i.group.visible){const s=Math.max(0,i.group.scale.x-e*3);i.group.scale.setScalar(s),s<=0&&(i.group.visible=!1)}continue}const r=.5+Math.sin(t*2.2+i.x)*.5;i.bloom.emissiveIntensity=1+r*.9,i.halo.material.opacity=.35+r*.3}}function qr(n,e,t){const i=new Nt,r=new me(new Us(t,e,4,8),n);return r.position.y=-e/2,r.castShadow=!0,i.add(r),{pivot:i,mesh:r}}function HR(){const n=new Nt,e=new Nt;n.add(e);const t=new Je({color:2830138,roughness:.9}),i=new Je({color:1382173,roughness:.95}),r=new Je({color:9070160,roughness:.7}),s=new Je({color:4156250,roughness:.8}),o=new me(new Us(.26,.5,4,10),t);o.position.y=1.05,o.castShadow=!0,e.add(o);const a=new me(new Mr(.2,.07,6,14),s);a.rotation.x=Math.PI/2,a.position.y=1.42,e.add(a);const l=new Nt;l.position.y=1.62,e.add(l);const u=new me(new Xt(.17,14,10),r);l.add(u);const c=new me(new Xt(.22,14,10,0,Math.PI*2,0,Math.PI*.62),i);c.position.set(0,.02,-.03),c.rotation.x=-.35,c.castShadow=!0,l.add(c);const d=new me(new Yt(.3,.07,.08),i);d.position.set(0,.02,.13),l.add(d);for(const _ of[-1,1]){const y=new me(new Xt(.022,6,4),new Yn({color:13625599}));y.position.set(_*.06,.03,.17),l.add(y)}const h=new me(new Yt(.3,.26,.12),new Je({color:5914408,roughness:.8}));h.position.set(.24,.8,.12),h.rotation.y=.4,e.add(h);const p=new Nt;p.position.set(0,1.15,-.32),e.add(p);const m=[qr(i,.5,.09),qr(i,.5,.09)];m.forEach((_,y)=>{_.pivot.position.set(y===0?-.12:.12,.78,0),e.add(_.pivot)});const M=[qr(t,.45,.075),qr(t,.45,.075)];M.forEach((_,y)=>{_.pivot.position.set(y===0?-.33:.33,1.36,0),e.add(_.pivot)});const v=new on;v.position.y=-.6,M[1].pivot.add(v);let f=0,g=0;return{group:n,pack:p,hand:v,throwPose(){g=1},animate(_,y,S){f+=_*(2.2+y*2.1);const A=Math.min(1,y/3.5)*.75;m[0].pivot.rotation.x=Math.sin(f)*A,m[1].pivot.rotation.x=-Math.sin(f)*A,M[0].pivot.rotation.x=-Math.sin(f)*A*.8,g=Math.max(0,g-_*3),M[1].pivot.rotation.x=g>0?-2.6*Math.sin(g*Math.PI):Math.sin(f)*A*.8,e.position.y=Math.abs(Math.sin(f))*.05*A-S*.32,e.rotation.x=S*.35+A*.12,m.forEach(x=>{x.pivot.rotation.x-=S*.6})}}}function GR(n){const e=new Nt,t=new Nt;e.add(t);const i=new Je({color:n,roughness:.75}),r=new Je({color:1777450,roughness:.85}),s=new Je({color:11831918,roughness:.7}),o=new Je({color:11569722,metalness:.9,roughness:.35}),a=new me(new Us(.32,.62,4,10),i);a.position.y=1.15,a.castShadow=!0,t.add(a);for(let A=0;A<3;A+=1){const x=new me(new Xt(.03,6,4),o);x.position.set(0,1+A*.16,.31),t.add(x)}const l=new me(new Mr(.31,.04,6,18),new Je({color:2365970,roughness:.6}));l.rotation.x=Math.PI/2,l.position.y=.92,t.add(l);const u=new Nt;u.position.y=1.82,t.add(u);const c=new me(new Xt(.19,14,10),s);c.castShadow=!0,u.add(c);const d=new me(new Vt(.2,.21,.14,16),i);d.position.y=.14,u.add(d);const h=new me(new Yt(.3,.03,.16),r);h.position.set(0,.08,.18),u.add(h);const p=new me(new dr(.035,10),o);p.position.set(0,.15,.211),u.add(p);const m=new me(new Yt(.14,.03,.04),new Je({color:3811870}));m.position.set(0,-.05,.18),u.add(m);const M=[qr(r,.55,.11),qr(r,.55,.11)];M.forEach((A,x)=>{A.pivot.position.set(x===0?-.15:.15,.85,0),t.add(A.pivot)});const v=[qr(i,.5,.09),qr(i,.5,.09)];v.forEach((A,x)=>{A.pivot.position.set(x===0?-.42:.42,1.5,0),t.add(A.pivot)}),v[1].pivot.rotation.x=-1.1;const f=new Nt;f.position.set(0,-.62,.05),v[1].pivot.add(f);const g=new me(new Vt(.1,.12,.26,8,1,!0),o);g.rotation.x=1.1,f.add(g);const _=new Je({color:3351040,emissive:16756816,emissiveIntensity:4}),y=new me(new Xt(.07,10,8),_);f.add(y);let S=Math.random()*6;return{group:e,lantern:f,lanternMat:_,head:u,animate(A,x){S+=A*(1.6+x*2.2);const w=Math.min(1,x/3)*.6;M[0].pivot.rotation.x=Math.sin(S)*w,M[1].pivot.rotation.x=-Math.sin(S)*w,v[0].pivot.rotation.x=-Math.sin(S)*w*.7,v[1].pivot.rotation.x=-1.1+Math.sin(S*2)*.05,t.position.y=Math.abs(Math.sin(S))*.04*w}}}const ao={x:-25.2,z:-1},ov=[{x:-20,z:-1},{x:-11,z:13},{x:0,z:13},{x:11,z:13},{x:20,z:0},{x:11,z:-15},{x:0,z:-24},{x:-3,z:-31},{x:3,z:-31},{x:0,z:-18},{x:-11,z:-15}];class VR{constructor(){this.points=[],this.nextId=1,this.lastX=1e9,this.lastZ=1e9,this.life=45}drop(e,t){Math.hypot(e-this.lastX,t-this.lastZ)<.9||(this.lastX=e,this.lastZ=t,this.points.push({id:this.nextId,x:e,z:t,age:0}),this.nextId+=1,this.points.length>220&&this.points.shift())}update(e){for(const t of this.points)t.age+=e;for(;this.points.length>0&&this.points[0].age>this.life;)this.points.shift()}wash(e,t,i){const r=this.points.length;for(let s=this.points.length-1;s>=0;s-=1){const o=this.points[s];Math.hypot(o.x-e,o.z-t)<i&&this.points.splice(s,1)}return this.points.length===0&&(this.lastX=1e9,this.lastZ=1e9),r-this.points.length}clear(){this.points.length=0,this.lastX=1e9,this.lastZ=1e9}freshestNear(e,t,i){let r=null;for(const s of this.points)Math.hypot(s.x-e,s.z-t)<i&&(!r||s.id>r.id)&&(r=s);return r}after(e){for(const t of this.points)if(t.id>e)return t;return null}find(e){for(const t of this.points)if(t.id===e)return t;return null}}function WR(){const n=new Nt,e=new Nt;n.add(e);const t=new Je({color:3812386,roughness:.85}),i=new Je({color:1840400,roughness:.9}),r=new Je({color:9054752,roughness:.5,metalness:.2}),s=new Je({color:13213760,roughness:.3,metalness:.9}),o=new me(new Us(.2,.62,4,10).rotateX(Math.PI/2),t);o.position.y=.6,o.castShadow=!0,e.add(o);const a=new me(new Xt(.24,12,10),t);a.position.set(0,.62,.3),a.castShadow=!0,e.add(a);const l=new Nt;l.position.set(0,.86,.5),e.add(l);const u=new me(new Xt(.15,12,10),t);u.scale.set(1,.95,1.15),l.add(u);const c=new me(new Vt(.07,.09,.24,10).rotateX(Math.PI/2),t);c.position.set(0,-.04,.2),l.add(c);const d=new me(new Xt(.045,8,6),i);d.position.set(0,-.02,.33),l.add(d);for(const g of[-1,1]){const _=new me(new Yt(.06,.2,.1),i);_.position.set(g*.13,-.02,-.02),_.rotation.z=g*.3,l.add(_)}const h=new Yn({color:10289088});for(const g of[-1,1]){const _=new me(new Xt(.022,6,5),h);_.position.set(g*.07,.04,.14),l.add(_)}const p=new me(new Mr(.15,.025,6,16),r);p.position.set(0,.74,.4),p.rotation.x=Math.PI/2-.5,e.add(p);const m=new me(new Xt(.04,8,6),s);m.position.set(0,.6,.5),e.add(m);const M=new Nt;M.position.set(0,.72,-.48),e.add(M);const v=new me(new Vt(.02,.045,.42,6),t);v.position.y=.2,M.add(v),M.rotation.x=-.7;const f=[];for(const[g,_]of[[-.12,.3],[.12,.3],[-.12,-.32],[.12,-.32]]){const y=new Nt;y.position.set(g,.52,_);const S=new me(new Us(.05,.38,3,6),t);S.position.y=-.26,S.castShadow=!0,y.add(S),e.add(y),f.push(y)}return{group:n,head:l,tail:M,legs:f,body:e,eyes:h}}class XR{constructor(e){this.figure=WR(),this.scent=new VR,this.state="kennel",this.x=ao.x,this.z=ao.z,this.facing=Math.PI/2,this.speed=0,this.leg=0,this.wait=0,this.trailId=0,this.barkIn=0,this.bayFor=0,this.ignore=0,this.sniffIn=0,this.gait=0,this.barkPose=0,this.target=new Pe,this.glow=new Cc(8060848,0,3.5,2),e.add(this.figure.group,this.glow);const t=new Je({color:4863268,roughness:.9}),i=new Nt,r=new me(new Yt(1.3,.9,1.5),t);r.position.y=.45;const s=new me(new Vt(.01,1.05,.55,4,1).rotateY(Math.PI/4),t);s.scale.set(1,1,1.15),s.position.y=1.17;const o=new me(new Ai(.6,.6),new Yn({color:328707}));o.position.set(.66,.36,0),o.rotation.y=Math.PI/2,i.add(r,s,o),i.traverse(a=>{a.castShadow=!0,a.receiveShadow=!0}),i.position.set(ao.x-1.6,0,ao.z),e.add(i),this.reset()}reset(){this.state="kennel",this.x=ao.x,this.z=ao.z,this.facing=Math.PI/2,this.speed=0,this.leg=0,this.wait=0,this.ignore=0,this.bayFor=0,this.scent.clear(),this.place(0,0)}get loose(){return this.state!=="kennel"}release(){this.state==="kennel"&&(this.state="roam",this.leg=0,this.wait=.6)}calm(){this.state!=="kennel"&&(this.scent.clear(),this.state="settle",this.wait=5)}setOnTrail(){this.state==="kennel"&&this.release();const e=this.scent.after(0);if(!e)return;const t=this.scent.points[Math.max(0,this.scent.points.length-12)];this.trailId=t?t.id:e.id,this.state="track",this.ignore=0}pod(e,t){return this.state==="kennel"||this.state==="worry"||Math.hypot(e-this.x,t-this.z)>16?!1:(this.state="worry",this.target.set(e,t),this.wait=0,this.bayFor=0,!0)}update(e,t,i,r,s,o,a){this.ignore=Math.max(0,this.ignore-e),this.barkPose=Math.max(0,this.barkPose-e*4);const l=Math.hypot(i-this.x,r-this.z);let u=this.x,c=this.z,d=0;if(this.wait>0&&this.state!=="bay")this.wait-=e,this.wait<=0&&this.state==="settle"&&(this.state="roam",this.ignore=3);else if(this.state==="roam"){const h=ov[this.leg];if(u=h.x,c=h.z,d=2.4,Math.hypot(h.x-this.x,h.z-this.z)<.6&&(this.leg=(this.leg+1)%ov.length,this.wait=.8),this.sniffIn-=e,this.sniffIn<=0&&this.ignore<=0&&s)if(this.sniffIn=.25,l<o.nose*.6)this.startBay(a);else{const p=this.scent.freshestNear(this.x,this.z,o.nose);p&&(this.trailId=p.id,this.state="track",a.found())}}else if(this.state==="track"){let h=this.scent.find(this.trailId);if(!h){const p=this.scent.freshestNear(this.x,this.z,o.nose);p&&(this.trailId=p.id,h=p)}if(!h||!s)this.state="settle",this.wait=3.5,a.lost();else{if(u=h.x,c=h.z,d=o.track,Math.hypot(h.x-this.x,h.z-this.z)<.7){const p=this.scent.after(h.id);p&&(this.trailId=p.id)}l<2.6&&this.startBay(a)}}else if(this.state==="bay")if(this.bayFor+=e,l>1.9&&(u=i,c=r,d=Math.min(o.track*1.05,(l-1.6)*3)),this.barkIn-=e,this.barkIn<=0&&(this.barkIn=.85,this.barkPose=1,a.bark(this.x,this.z)),!s||l>8){const h=this.scent.freshestNear(this.x,this.z,o.nose);h&&s?(this.trailId=h.id,this.state="track"):(this.state="settle",this.wait=3)}else this.bayFor>6.5&&(this.state="settle",this.wait=7,this.scent.clear());else this.state==="worry"&&(u=this.target.x,c=this.target.y,d=5.2,Math.hypot(this.target.x-this.x,this.target.y-this.z)<.6&&(this.state="settle",this.wait=8));if(d>0){const h=u-this.x,p=c-this.z,m=Math.hypot(h,p);if(m>.05){const v=Math.min(m,d*e);this.x+=h/m*v,this.z+=p/m*v;let f=Math.atan2(h,p)-this.facing;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;this.facing+=f*Math.min(1,e*8)}const M={x:this.x,z:this.z};Pm(M,.35),this.x=M.x,this.z=M.z}else if(this.state==="bay"){let h=Math.atan2(i-this.x,r-this.z)-this.facing;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;this.facing+=h*Math.min(1,e*8)}this.speed+=(d-this.speed)*Math.min(1,e*8),this.place(e,t)}startBay(e){this.state!=="bay"&&(this.bayFor=0,this.barkIn=.15),this.state="bay"}place(e,t){const i=this.figure;i.group.position.set(this.x,0,this.z),i.group.rotation.y=this.facing,this.gait+=e*(2+this.speed*3.2);const r=Math.min(1,this.speed/3)*.7;i.legs.forEach((u,c)=>{u.rotation.x=Math.sin(this.gait+(c===0||c===3?0:Math.PI))*r});const s=this.state==="kennel"||this.state==="settle";i.body.position.y+=((s?-.18:0)-i.body.position.y)*Math.min(1,e*6),i.body.rotation.x+=((s?-.25:0)-i.body.rotation.x)*Math.min(1,e*6);const a=this.state==="track"||this.state==="roam"?.55+Math.sin(t*9)*.08:this.state==="bay"?-.35-this.barkPose*.3:0;i.head.rotation.x+=(a-i.head.rotation.x)*Math.min(1,e*10),i.tail.rotation.z=Math.sin(t*(this.state==="bay"?18:6))*(this.state==="worry"||this.state==="bay"?.6:.25);const l=this.state==="bay"?1:this.state==="track"?.7:.25;i.eyes.color.setRGB(.4+l*.6,1-l*.45,.6-l*.45),this.glow.position.set(this.x+Math.sin(this.facing)*.6,.9,this.z+Math.cos(this.facing)*.6),this.glow.color.setRGB(.5+l*.5,1-l*.5,.7-l*.5),this.glow.intensity=this.state==="kennel"?.3:1+l*2+this.barkPose*4}}const $R=[[{x:0,z:17},{x:4.5,z:30},{x:0,z:41},{x:-4.5,z:30}],[{x:6.5,z:0},{x:4.5,z:7},{x:-4.5,z:7},{x:-6.5,z:0},{x:-4.5,z:-7},{x:4.5,z:-7}],[{x:-3,z:-19},{x:-3,z:-31},{x:-18,z:-31},{x:-18,z:-44.5},{x:18,z:-44.5},{x:18,z:-31},{x:3,z:-31},{x:3,z:-19}],[{x:11,z:14},{x:24,z:14},{x:24,z:-16},{x:11,z:-16},{x:-11,z:-16},{x:-24,z:-16},{x:-24,z:14},{x:-11,z:14}]],qR=[2767450,3811914,2771514,4860458];class YR{constructor(e,t){this.guards=[],this.forward=new Pe,$R.forEach((i,r)=>{const s=GR(qR[r]);e.add(s.group);const o=new Cy(16760944,55,16,.52,.55,1.4);o.castShadow=t==="high"&&r<2,o.shadow.mapSize.set(512,512),e.add(o,o.target),this.guards.push({figure:s,beam:o,x:i[0].x,z:i[0].z,facing:0,look:0,state:"patrol",suspicion:0,route:i,leg:1,wait:0,target:new Pe,searchFor:0,lostFor:0,fixIndex:-1,active:!0,speed:0})})}reset(e){this.guards.forEach((t,i)=>{t.x=t.route[0].x,t.z=t.route[0].z,t.leg=1,t.state="patrol",t.suspicion=0,t.wait=0,t.searchFor=0,t.lostFor=0,t.fixIndex=-1,t.facing=Math.atan2(t.route[1].x-t.x,t.route[1].z-t.z),t.look=0,t.speed=0,this.setActive(t,i<e)})}setActive(e,t){e.active=t,e.figure.group.visible=t,e.beam.visible=!0,e.beam.intensity=t?55:0}calm(){for(const e of this.guards)e.active&&(e.suspicion=0,(e.state==="chase"||e.state==="investigate")&&(e.state="return"),e.lostFor=0)}hear(e,t,i,r){let s=0;for(const o of this.guards)!o.active||o.state==="chase"||Math.hypot(o.x-e,o.z-t)>i||(s+=1,o.state!=="fix"&&(o.state="investigate",o.target.set(e,t),o.searchFor=4.5,o.wait=.6,r.suspicious(o)));return s}sendToFix(e){const t=Mi[e];let i=null,r=1/0;for(const s of this.guards){if(!s.active||s.state==="chase"||s.state==="fix")continue;const o=Math.hypot(s.x-t.x,s.z-t.z);o<r&&(r=o,i=s)}return i&&(i.state="fix",i.fixIndex=e,i.target.set(t.x+(t.wallX>0?-1.2:1.2),t.z),i.wait=1.5),i}update(e,t,i,r,s){for(const o of this.guards){if(!o.active)continue;this.think(o,e,t,i,r,s),o.figure.group.position.set(o.x,0,o.z),o.figure.group.rotation.y=o.facing,o.figure.head.rotation.y=o.look,o.figure.animate(e,o.speed,0);const a=o.facing+o.look*.8;o.beam.position.set(o.x+Math.sin(o.facing)*.5,1.6,o.z+Math.cos(o.facing)*.5),o.beam.target.position.set(o.x+Math.sin(a)*9,0,o.z+Math.cos(a)*9);const l=.92+Math.sin(t*17+o.x)*.05+Math.sin(t*31)*.03;o.beam.intensity=(o.state==="chase"?80:55)*l,o.beam.color.setHex(o.state==="chase"?16751200:16760944)}}think(e,t,i,r,s,o){const a=r.x-e.x,l=r.z-e.z,u=Math.hypot(a,l),c=e.facing+e.look*.8;this.forward.set(Math.sin(c),Math.cos(c));const d=u>.001?(a*this.forward.x+l*this.forward.y)/u:1,h=s.sight*Math.min(1.25,.35+r.visibility*.75);let p=0;r.catchable&&r.visibility>.02&&(u<h&&d>Math.cos(.62)?p=(1.25-u/h)*(.4+r.visibility):u<2.2&&!(ap(r.x,r.z)&&r.visibility<.25)&&(p=1.4)),p>0?(e.suspicion=Math.min(1.2,e.suspicion+p*s.keen*t*(e.state==="investigate"?1.4:1)),e.lostFor=0):e.suspicion=Math.max(0,e.suspicion-t*(e.state==="chase"?.12:.22)),e.state!=="chase"&&e.suspicion>=1?(e.state="chase",e.lostFor=0,o.spotted(e)):(e.state==="patrol"||e.state==="return")&&e.suspicion>.4?(e.state="investigate",e.target.set(r.x,r.z),e.searchFor=3.5,e.wait=.8,o.suspicious(e)):e.state==="investigate"&&p>0&&e.target.set(r.x,r.z);let m=e.x,M=e.z,v=0;if(e.wait>0)e.wait-=t,e.look=Math.sin(i*1.4+e.x)*.9;else if(e.state==="patrol"||e.state==="return"){const f=e.route[e.leg];m=f.x,M=f.z,v=s.walk,e.look*=1-Math.min(1,t*2),Math.hypot(f.x-e.x,f.z-e.z)<.4&&(e.state="patrol",e.leg=(e.leg+1)%e.route.length,e.wait=1.4)}else e.state==="investigate"?(m=e.target.x,M=e.target.y,v=s.walk*1.35,e.look=Math.sin(i*2.2)*.25,Math.hypot(e.target.x-e.x,e.target.y-e.z)<.9&&(v=0,e.searchFor-=t,e.look=Math.sin(i*1.8+e.z)*1.1,e.searchFor<=0&&this.backToRound(e))):e.state==="chase"?(p>0||u<4?e.target.set(r.x,r.z):e.lostFor+=t,m=e.target.x,M=e.target.y,v=s.run,e.look=0,(e.lostFor>3.5||!r.catchable)&&(e.state="investigate",e.searchFor=4,e.suspicion=.6),u<1.05&&r.catchable&&o.caught(e)):e.state==="fix"&&(m=e.target.x,M=e.target.y,v=s.walk*1.2,Math.hypot(e.target.x-e.x,e.target.y-e.z)<.5?(v=0,e.searchFor+=t,e.facing+=(Math.atan2(Mi[e.fixIndex].wallX-e.x,0)-e.facing)*Math.min(1,t*4),e.searchFor>3&&(o.fixed(e.fixIndex),e.searchFor=0,this.backToRound(e))):e.searchFor=0);if(v>0){const f=m-e.x,g=M-e.z,_=Math.hypot(f,g);if(_>.05){const S=ap(e.x,e.z)?.7:1,A=Math.min(_,v*S*t);e.x+=f/_*A,e.z+=g/_*A;let x=Math.atan2(f,g)-e.facing;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;e.facing+=x*Math.min(1,t*6)}const y={x:e.x,z:e.z};Pm(y,.4),e.x=y.x,e.z=y.z}e.speed+=(v-e.speed)*Math.min(1,t*8)}backToRound(e){let t=0,i=1/0;e.route.forEach((r,s)=>{const o=Math.hypot(r.x-e.x,r.z-e.z);o<i&&(i=o,t=s)}),e.leg=t,e.state="return",e.fixIndex=-1}}function uf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let av=null,vu=null;function KR(n){if(vu&&n===av)return vu;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,o=uf(n.objective,i.left,i.top),a=uf(n.pause,s,i.top),l=uf(n.actions,s,t-i.bottom);let u=s;for(const d of[n.pause,n.counters])d&&d.top+d.bottom<t&&d.left>o.r&&(u=Math.min(u,d.left));const c=n.shape==="upright";return av=n,vu={shape:c?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(c?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:u-8,b:Math.max(i.top+8,r.top)},tight:!c&&n.shape==="short"&&r.bottom-r.top<150},vu}function ZR(n,e){const t=e.free,i=KR(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const xu=new N,JR="700 22px system-ui, -apple-system, Segoe UI, sans-serif",lv="600 13px system-ui, -apple-system, Segoe UI, sans-serif";function QR(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function cf(n,e,t,i,r,s){xu.set(e,t,i).project(n);const o=xu.z>1;return{sx:(xu.x*.5+.5)*r,sy:(-xu.y*.5+.5)*s,behind:o}}function jR(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const o=e.free,a=18,l=o.left+a,u=o.right-a,c=o.top+a,d=o.bottom-a;if(!(u-l<40||d-c<40)){if(i.save(),ZR(i,e),i.textAlign="center",i.textBaseline="middle",t.goal){const h=cf(t.camera,t.goal.x,t.goal.y,t.goal.z,r,s);let p=h.sx,m=h.sy;h.behind&&(p=r-p,m=d);const M=cf(t.camera,t.playerX,2.1,t.playerZ,r,s);!h.behind&&Math.abs(p-M.sx)<70&&m>M.sy-70&&m<M.sy+120&&(m=M.sy-70),p=Math.max(l+10,Math.min(u-10,p)),m=Math.max(c+10,Math.min(d-26,m));const v=t.reducedMotion?1:.85+Math.sin(t.time*3)*.15;i.fillStyle=`rgba(190, 140, 255, ${(.9*v).toFixed(3)})`,i.beginPath(),i.moveTo(p,m-9),i.lineTo(p+7,m),i.lineTo(p,m+9),i.lineTo(p-7,m),i.closePath(),i.fill();const f=Math.round(Math.hypot(t.goal.x-t.playerX,t.goal.z-t.playerZ));i.font=lv;const g=`${t.goal.label} ${f} m`,_=i.measureText(g).width,y=Math.max(l+_/2+4,Math.min(u-_/2-4,p));i.fillStyle="rgba(8, 10, 16, 0.6)",i.fillRect(y-_/2-6,m+13,_+12,19),i.fillStyle="#efe6ff",i.fillText(g,y,m+23)}i.font=JR;for(const h of t.guards){if(h.suspicion<.08&&!h.chasing)continue;const p=cf(t.camera,h.x,2.6,h.z,r,s),m=!p.behind&&p.sx>l&&p.sx<u&&p.sy>c&&p.sy<d,M=h.hound?h.chasing?"#ff9a40":"#7fe8c8":h.chasing?"#ff5a4a":"#ffd166",v=h.hound?h.chasing?"!!":"~":h.chasing?"!":"?";if(m)i.lineWidth=3,i.strokeStyle="rgba(10, 10, 14, 0.55)",i.beginPath(),i.arc(p.sx,p.sy,15,0,Math.PI*2),i.stroke(),i.strokeStyle=M,i.beginPath(),i.arc(p.sx,p.sy,15,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,h.chasing?1:h.suspicion)),i.stroke(),i.fillStyle=M,i.fillText(v,p.sx,p.sy+1);else{const f=Math.atan2(h.x-t.playerX,h.z-t.playerZ),g=new N;t.camera.getWorldDirection(g);const _=Math.atan2(g.x,g.z);let y=f-_;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;const S=(l+u)/2,A=(c+d)/2,x=(u-l)/2-16,w=(d-c)/2-16,L=S-Math.sin(y)*x,R=A-Math.cos(y)*w;i.save(),i.translate(L,R),i.rotate(-y),i.fillStyle=M,i.globalAlpha=.4+.6*Math.min(1,h.chasing?1:h.suspicion),i.beginPath(),i.moveTo(0,-12),i.lineTo(9,6),i.lineTo(-9,6),i.closePath(),i.fill(),i.restore()}}if(t.hold){const h=(l+u)/2,p=Math.max(c+30,Math.min(d-40,s*.42));i.lineWidth=5,i.strokeStyle="rgba(10, 10, 14, 0.6)",i.beginPath(),i.arc(h,p,24,0,Math.PI*2),i.stroke(),i.strokeStyle="#c99bff",i.beginPath(),i.arc(h,p,24,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.hold.progress)),i.stroke(),i.font=lv;const m=i.measureText(t.hold.label).width;i.fillStyle="rgba(8, 10, 16, 0.6)",i.fillRect(h-m/2-6,p+32,m+12,19),i.fillStyle="#f2ecff",i.fillText(t.hold.label,h,p+42)}i.restore()}}const eC=`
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
}`,tC=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,wo=class wo{constructor(e){this.count=0,this.geometry=new Jt,this.capacity=e,this.data=new Float32Array(e*wo.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new jn(this.positions,3).setUsage(Ch)),this.geometry.setAttribute("aColor",new jn(this.colors,4).setUsage(Ch)),this.geometry.setAttribute("aSize",new jn(this.sizes,1).setUsage(Ch)),this.material=new kn({vertexShader:eC,fragmentShader:tC,uniforms:{uScale:{value:600}},blending:Kn,depthWrite:!1,transparent:!0}),this.points=new Pw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*wo.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,l,u,c,d=0){for(let h=0;h<r;h+=1){const p=Math.random()*Math.PI*2,m=Math.random()*2-1,M=Math.sqrt(1-m*m),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*M*v,vy:m*v*.6+s*.2,vz:Math.sin(p)*M*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:u,b:c,lift:d,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=wo.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const d=this.count*s;if(d!==a)for(let h=0;h<s;h+=1)r[a+h]=r[d+h];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const u=r[a+6]/r[a+7],c=Math.min(1,u*2.5)*Math.min(1,(1-u)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=c,this.sizes[o]=r[a+8]*(.6+.4*u),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=t/(2*Math.tan(i*Math.PI/360))}};wo.STRIDE=14;let lp=wo;function uv(n){const e=n.getContext("2d");if(!e)throw new Error("2D canvas unavailable");return e}function cv(n,e){const t=new Rc(n);return t.wrapS=t.wrapT=ol,e&&(t.colorSpace=ni),t.anisotropy=4,t.needsUpdate=!0,t}function hv(n,e,t,i){if(n.fillStyle="rgb(200, 200, 200)",n.fillRect(0,0,e,e),t==="wood"||t==="bark"){const r=t==="wood"?70:40;for(let o=0;o<r;o+=1){const a=i()*e,l=t==="wood"?140+i()*90:90+i()*120;n.strokeStyle=`rgba(${l}, ${l}, ${l}, ${.35+i()*.4})`,n.lineWidth=t==="wood"?1+i()*2.5:2+i()*6,n.beginPath();let u=a;n.moveTo(u,0);for(let c=0;c<=e;c+=16)u+=(i()-.5)*(t==="wood"?3:8),n.lineTo(u,c);n.stroke()}const s=t==="wood"?4:10;for(let o=0;o<s;o+=1){const a=i()*e,l=i()*e;for(let u=10;u>1;u-=2){const c=110+u*8;n.strokeStyle=`rgba(${c}, ${c}, ${c}, 0.5)`,n.beginPath(),n.ellipse(a,l,u*.6,u*1.6,0,0,Math.PI*2),n.stroke()}}}else if(t==="clay"||t==="stone"){for(let r=0;r<2400;r+=1){const s=150+i()*105;n.fillStyle=`rgba(${s}, ${s}, ${s}, 0.35)`;const o=t==="clay"?1+i()*3:1+i()*5;n.fillRect(i()*e,i()*e,o,o)}n.lineWidth=1;for(let r=0;r<(t==="clay"?30:8);r+=1){const s=i()*e;if(n.strokeStyle=`rgba(120, 120, 120, ${.2+i()*.25})`,n.beginPath(),n.moveTo(0,s),t==="clay")n.lineTo(e,s);else{let o=0,a=s;for(let l=0;l<8;l+=1)o+=e/8,a+=(i()-.5)*30,n.lineTo(o,a)}n.stroke()}}else if(t==="metal"){for(let r=0;r<220;r+=1){const s=150+i()*105;n.strokeStyle=`rgba(${s}, ${s}, ${s}, 0.5)`,n.lineWidth=.6+i();const o=i()*e,a=i()*e,l=i()*Math.PI,u=6+i()*30;n.beginPath(),n.moveTo(o,a),n.lineTo(o+Math.cos(l)*u,a+Math.sin(l)*u),n.stroke()}for(let r=0;r<160;r+=1){const s=90+i()*60;n.fillStyle=`rgba(${s}, ${s}, ${s}, 0.45)`,n.beginPath(),n.arc(i()*e,i()*e,1+i()*4,0,Math.PI*2),n.fill()}}else if(t==="cloth"){for(let r=0;r<e;r+=4)for(let s=0;s<e;s+=4){const o=(s+r)/4%2===0?215:175;n.fillStyle=`rgb(${o+i()*25}, ${o+i()*25}, ${o+i()*25})`,n.fillRect(s,r,4,4)}for(let r=0;r<40;r+=1)n.fillStyle=`rgba(120, 120, 120, ${.1+i()*.2})`,n.fillRect(i()*e,i()*e,10+i()*40,8+i()*30)}else if(t==="fur")for(let r=0;r<2600;r+=1){const s=120+i()*135;n.strokeStyle=`rgba(${s}, ${s}, ${s}, 0.55)`,n.lineWidth=1;const o=i()*e,a=i()*e;n.beginPath(),n.moveTo(o,a),n.lineTo(o+(i()-.5)*3,a+4+i()*6),n.stroke()}else{n.strokeStyle="rgba(240, 240, 240, 0.6)",n.lineWidth=3,n.beginPath(),n.moveTo(e/2,0),n.lineTo(e/2,e),n.stroke(),n.lineWidth=1.2;for(let r=8;r<e;r+=14)n.beginPath(),n.moveTo(e/2,r),n.lineTo(0,r-30),n.moveTo(e/2,r),n.lineTo(e,r-30),n.stroke();for(let r=0;r<800;r+=1){const s=160+i()*80;n.fillStyle=`rgba(${s}, ${s}, ${s}, 0.25)`,n.fillRect(i()*e,i()*e,2,2)}}}const fv=new Map;function nC(n,e){const t=fv.get(e);if(t)return t;const i=256,r=["wood","bark","clay","metal","cloth","fur","stone","leaf"].indexOf(e)*97+13,s=n.canvas2d(i,i);hv(uv(s),i,e,Ri(r));const o=n.canvas2d(i,i),a=uv(o);if(hv(a,i,e,Ri(r)),a.globalAlpha=e==="metal"?.45:e==="cloth"?.5:.3,a.fillStyle="#ffffff",a.fillRect(0,0,i,i),a.globalAlpha=1,e==="metal"){const u=Ri(r+1);for(let c=0;c<70;c+=1)a.fillStyle=`rgba(${150+u()*60}, ${70+u()*30}, 30, ${.15+u()*.25})`,a.beginPath(),a.arc(u()*i,u()*i,2+u()*7,0,Math.PI*2),a.fill()}const l={map:cv(o,!0),bump:cv(s,!1),bumpScale:e==="bark"?3:e==="metal"?.8:e==="cloth"?1.2:1.5};return fv.set(e,l),l}function Ta(n,e,t){const i=nC(n,t);e.map=i.map,e.bumpMap=i.bump,e.bumpScale=i.bumpScale,e.needsUpdate=!0}function iC(n){if(n.metalness>=.5)return"metal";const e=n.color,t=e.r>e.b*1.4;return n.roughness>=.88?t&&e.r<.45?"fur":"cloth":t&&e.r>.3?"clay":e.g>e.r&&e.g>e.b?"leaf":"stone"}function rC(n,e){const t=new Set;let i=0;return e.traverse(r=>{if(!(r instanceof me))return;const s=Array.isArray(r.material)?r.material:[r.material];for(const o of s)t.has(o)||(t.add(o),o instanceof Je&&(o.map||o.transparent||o.alphaMap||o.emissiveIntensity>.5&&o.emissive.r+o.emissive.g+o.emissive.b>.3||(Ta(n,o,iC(o)),i+=1)))}),i}function sC(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Jt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const d=n[c];let h=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(t){let c=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+c);c+=n[h].attributes.position.count}l.setIndex(d)}for(const c in s){const d=dv(s[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in o){const d=o[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<d;++h){const p=[];for(let M=0;M<o[c].length;++M)p.push(o[c][M][h]);const m=dv(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function dv(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new jn(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const d=l/t;for(let h=0,p=c.count;h<p;h++)for(let m=0;m<t;m++){const M=c.getComponent(h,m);a.setComponent(h+d,m,M)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function ma(n,e,t){const i=[];for(const o of n){o.updateMatrixWorld(!0);const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.applyMatrix4(o.matrixWorld);for(const l of["position","normal","uv"])if(!a.getAttribute(l))throw new Error(`bake: missing ${l}`);i.push(a)}const r=sC(i,!1);for(const o of i)o.dispose();const s=new me(r??new Jt,e);return s.castShadow=t,s.receiveShadow=!0,s}const hf=new lt(16761978),pv=70,oC=40;function ff(n,e){const t=new Je({map:n,alphaTest:.45,side:Cn,roughness:.85,metalness:0});return t.onBeforeCompile=i=>{i.uniforms.uTime=e,i.vertexShader=`uniform float uTime;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float seed = instanceMatrix[3][0] * 0.37 + instanceMatrix[3][2] * 0.61;
      #else
        float seed = 0.0;
      #endif
      float bend = max(0.0, position.y);
      transformed.x += sin(uTime * 1.3 + seed) * 0.06 * bend;
      transformed.z += cos(uTime * 1.1 + seed * 1.7) * 0.05 * bend;`)},t}function aC(n,e){const t=Ri(42),i=n.quality==="high",r=n.quality==="low",s={value:0};e.background=CR(n),e.fog=new Zc(726048,.018);const o=new by(5929128,1053711,.55);e.add(o);const a=new rp(10336511,1.15);a.position.set(-30,60,25),a.target.position.set(0,0,0),a.castShadow=!r;const l=i?2048:1024;a.shadow.mapSize.set(l,l),a.shadow.camera.left=-52,a.shadow.camera.right=52,a.shadow.camera.top=52,a.shadow.camera.bottom=-52,a.shadow.camera.near=10,a.shadow.camera.far=140,a.shadow.bias=-6e-4,a.shadow.normalBias=.04,e.add(a,a.target);const u=Wy(n),c=new So(new ws({map:u,color:14477055,depthWrite:!1,fog:!1}));c.position.set(-140,120,90),c.scale.setScalar(40),e.add(c);const d=new me(new dr(4.2,32),new Yn({color:15922431,fog:!1}));d.position.copy(c.position),d.lookAt(0,0,0),e.add(d);const h=TR(n);h.repeat.set(dt/3,Kt/3);const p=new me(new Ai(dt*2,Kt*2),new Je({map:h,roughness:.8,metalness:.05,color:12174267}));p.rotation.x=-Math.PI/2,p.receiveShadow=!0,e.add(p);const m=new me(new dr(7,48),new Je({color:857112,roughness:.08,metalness:.4,transparent:!0,opacity:.55,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.y=.01,e.add(m);const M=new me(new Ai(400,400),new Je({color:726029,roughness:1}));M.rotation.x=-Math.PI/2,M.position.y=-.02,M.receiveShadow=!0,e.add(M);const v=new Je({color:1910306,roughness:.55,metalness:.75}),f=RR(n),g=new Je({color:10471616,roughness:.06,metalness:.2,transparent:!0,opacity:.16,alphaMap:f,side:Cn,depthWrite:!1}),_=bR(n);_.repeat.set(Kt/2,1);const y=new Je({map:_,roughness:.9}),S=[],A={add:H=>{S.push(H)}};for(const H of[-1,1]){const ae=new me(new Yt(.6,.9,Kt*2),y);ae.position.set(H*(dt+.1),.45,0),ae.castShadow=ae.receiveShadow=!0,e.add(ae);const Ee=new me(new Ai(Kt*2,dn-.9),g);Ee.rotation.y=Math.PI/2,Ee.position.set(H*(dt+.1),.9+(dn-.9)/2,0),e.add(Ee)}for(const H of[-1,1]){const ae=new me(new Yt(dt*2,.9,.6),y);ae.position.set(0,.45,H*(Kt+.1)),ae.castShadow=ae.receiveShadow=!0,e.add(ae);const Ee=new yy;Ee.moveTo(-dt,.9),Ee.lineTo(-dt,dn),Ee.absellipse(0,dn,dt,Fr,Math.PI,0,!0,0),Ee.lineTo(dt,.9),Ee.lineTo(-dt,.9);const Ke=new me(new Em(Ee,24),g);Ke.position.z=H*(Kt+.1),e.add(Ke)}const x=new me(new Vt(dt,dt,Kt*2,40,1,!0,-Math.PI/2,Math.PI),g);x.rotation.x=Math.PI/2,x.scale.set(1,1,Fr/dt),x.position.y=dn,e.add(x);const w=H=>{const ae=[];ae.push(new N(-dt,.9,H));for(let Ee=0;Ee<=24;Ee+=1){const Ke=Math.PI-Ee/24*Math.PI;ae.push(new N(Math.cos(Ke)*dt,dn+Math.sin(Ke)*Fr,H))}return ae.push(new N(dt,.9,H)),new py(ae,!1,"catmullrom",.05)};for(let H=-Kt;H<=Kt+.01;H+=4){const ae=Math.abs(H)%8<.01,Ee=new me(new Tm(w(H),80,ae?.12:.06,5,!1),v);Ee.castShadow=!0,A.add(Ee)}for(let H=1;H<12;H+=1){const ae=H/12*Math.PI,Ee=new me(new Yt(.07,.07,Kt*2),v);Ee.position.set(Math.cos(ae)*dt,dn+Math.sin(ae)*Fr,0),Ee.castShadow=!0,A.add(Ee)}for(const H of[-1,1])for(const ae of[.95,3,dn]){const Ee=new me(new Yt(.08,.08,Kt*2),v);Ee.position.set(H*dt,ae,0),A.add(Ee)}const L=new Vt(.22,.3,1,10),R=new Wu(L,v,Wo.length),I=new bt,B=new us,$=new N,C=new N;Wo.forEach((H,ae)=>{const Ke=Math.abs(H.x)<20?11.6:dn;I.compose(C.set(H.x,Ke/2,H.z),B.identity(),$.set(1,Ke,1)),R.setMatrixAt(ae,I)}),R.castShadow=!0,e.add(R);const U=dn+Fr-1.2,Z=new me(new Mr(10.5,.16,8,64),v);Z.rotation.x=Math.PI/2,Z.position.y=11.6,S.push(Z);const Y=new me(new Vt(7,7,3,32,1,!0),g);Y.position.y=U+1.5,e.add(Y);const W=new me(new Xt(7,32,12,0,Math.PI*2,0,Math.PI/2),g);W.position.y=U+3,e.add(W);for(let H=0;H<12;H+=1){const ae=H/12*Math.PI*2,Ee=new me(new Mr(7,.07,5,24,Math.PI/2),v);Ee.position.y=U+3,Ee.rotation.y=ae,S.push(Ee)}e.add(ma(S,v,!r));const k=new Je({color:8226176,roughness:.7,map:h}),q=new me(new Vt(vr.r,vr.r+.2,.7,40,1,!0),k);q.position.y=.35,q.castShadow=q.receiveShadow=!0,e.add(q);const G=new me(new Mr(vr.r,.15,8,48),k);G.rotation.x=Math.PI/2,G.position.y=.7,e.add(G);const ie=new me(new dr(vr.r-.05,40),new Je({color:1454136,roughness:.05,metalness:.6,transparent:!0,opacity:.85}));ie.rotation.x=-Math.PI/2,ie.position.y=.55,e.add(ie);const Ae=new me(new Vt(.25,.5,2.2,12),k);Ae.position.y=1.1,Ae.castShadow=!0,e.add(Ae);const O=new me(new Xt(1.1,20,8,0,Math.PI*2,Math.PI/2,Math.PI/2),k);O.position.y=2.4,O.castShadow=!0,e.add(O);const de=AR(n),Me=new Je({map:de,roughness:1,bumpMap:de,bumpScale:2}),xe=new Je({color:6968384,roughness:.95});Ta(n,xe,"bark");const se=new Je({color:6051920,roughness:.85,map:h}),Q=[ff(lf(n,1,110),s),ff(lf(n,2,140),s),ff(lf(n,3,90),s)],ge=[],ve=new Ai(1,1);ve.translate(0,.5,0);const Oe=r?.55:i?1.2:.85,$e=[[],[],[]],qe=new nr,_t=(H,ae,Ee,Ke,tt)=>{const Be=t()*Math.PI;for(let ht=0;ht<2;ht+=1)qe.set((t()-.5)*.25,Be+ht*(Math.PI/2),(t()-.5)*.25),B.setFromEuler(qe),$e[tt].push(new bt().compose(new N(H,.2,ae),B.clone(),new N(Ke,Ee,Ke)))};for(const H of Gy){const ae=H.x1-H.x0,Ee=H.z1-H.z0,Ke=(H.x0+H.x1)/2,tt=(H.z0+H.z1)/2,Be=new me(new Yt(ae,.3,Ee),Me);Be.position.set(Ke,.15,tt),Be.receiveShadow=!0,e.add(Be);for(const[Ut,ln,je,te]of[[Ke,H.z0,ae+.3,.3],[Ke,H.z1,ae+.3,.3],[H.x0,tt,.3,Ee],[H.x1,tt,.3,Ee]]){const pe=new me(new Yt(je,.4,te),se);pe.position.set(Ut,.2,ln),ge.push(pe)}const ht=Math.floor(ae*Ee*.32*Oe);for(let Ut=0;Ut<ht;Ut+=1){const ln=H.x0+.5+t()*(ae-1),je=H.z0+.5+t()*(Ee-1);_t(ln,je,1.1+t()*1.6,1.2+t()*1.4,Math.floor(t()*3))}const wt=Math.max(1,Math.floor(ae*Ee/45));for(let Ut=0;Ut<wt;Ut+=1){const ln=H.x0+1.5+t()*(ae-3),je=H.z0+1.5+t()*(Ee-3),te=3.5+t()*3,pe=new me(new Vt(.12,.22,te,7),xe);pe.position.set(ln,te/2,je),pe.rotation.z=(t()-.5)*.15,pe.castShadow=!0,e.add(pe);for(let Ne=0;Ne<6;Ne+=1)qe.set(-.9-t()*.5,Ne/6*Math.PI*2,0,"YXZ"),B.setFromEuler(qe),$e[1].push(new bt().compose(new N(ln,te-.2,je),B.clone(),new N(1.4,2.6,1.4)))}}e.add(ma(ge,se,!r)),$e.forEach((H,ae)=>{const Ee=new Wu(ve,Q[ae],H.length);H.forEach((Ke,tt)=>Ee.setMatrixAt(tt,Ke)),Ee.castShadow=!r,Ee.receiveShadow=!0,e.add(Ee)});const ut=new Je({color:9071178,roughness:.8}),et=new Je({color:5208634,roughness:.7});Ta(n,et,"leaf");const ot=new Je({color:11561544,roughness:.8});Ta(n,ut,"wood"),Ta(n,ot,"clay");const kt=[],At=[];for(const H of Vy){const ae=new me(new Yt(H.x1-H.x0,.1,H.z1-H.z0),ut);ae.position.set((H.x0+H.x1)/2,.9,(H.z0+H.z1)/2),kt.push(ae);for(const[Ke,tt]of[[H.x0+.1,H.z0+.1],[H.x1-.1,H.z0+.1],[H.x0+.1,H.z1-.1],[H.x1-.1,H.z1-.1]]){const Be=new me(new Yt(.1,.9,.1),ut);Be.position.set(Ke,.45,tt),kt.push(Be)}const Ee=Math.floor((H.z1-H.z0+H.x1-H.x0)*.8);for(let Ke=0;Ke<Ee;Ke+=1){const tt=new me(new Vt(.18,.12,.3,10),ot);if(tt.position.set(H.x0+.2+t()*(H.x1-H.x0-.4),1.1,H.z0+.2+t()*(H.z1-H.z0-.4)),At.push(tt),t()<.6){const Be=new me(new Es(.12+t()*.08,.25+t()*.3,5),xe);Be.position.set(tt.position.x,1.35,tt.position.z),At.push(Be)}}}e.add(ma(kt,ut,!0),ma(At.filter(H=>H.material===ot),ot,!0),ma(At.filter(H=>H.material===xe),et,!0));const zt=new Jt;zt.setAttribute("position",new vt([0,0,0,.18,0,.05,.05,0,.22],3)),zt.computeVertexNormals();const Bt=new Je({color:13625855,roughness:.02,metalness:.9,emissive:1715256,side:Cn}),Ht=26,z=new Wu(zt,Bt,qu.length*Ht);qu.forEach((H,ae)=>{for(let Ee=0;Ee<Ht;Ee+=1){const Ke=t()*Math.PI*2,tt=Math.sqrt(t())*H.r;qe.set((t()-.5)*.3,t()*Math.PI*2,(t()-.5)*.3),B.setFromEuler(qe);const Be=.6+t()*1.6;I.compose(C.set(H.x+Math.cos(Ke)*tt,.02,H.z+Math.sin(Ke)*tt),B,$.set(Be,Be,Be)),z.setMatrixAt(ae*Ht+Ee,I)}}),e.add(z);for(const H of qu){const ae=new me(new Yt(.9,.04,.6),v);ae.position.set(H.x+H.r*.6,.03,H.z-H.r*.4),ae.rotation.y=t()*Math.PI,e.add(ae)}const Lt=yR.map(H=>{const ae=new Nt;ae.position.set(H.x,6.2,H.z);const Ee=new me(new Vt(.02,.02,dn+Fr-6.2-Math.abs(H.x)/dt*3,4),v);Ee.position.y=(dn+Fr-6.2)/2,ae.add(Ee);const Ke=new me(new Es(.55,.45,16,1,!0),new Je({color:2898483,metalness:.7,roughness:.4,side:Cn}));Ke.position.y=.15,ae.add(Ke);const tt=new Je({color:3351057,emissive:hf,emissiveIntensity:3}),Be=new me(new Xt(.16,12,8),tt);Be.position.y=-.02,ae.add(Be);const ht=new So(new ws({map:u,color:hf,transparent:!0,opacity:.55,depthWrite:!1,blending:Kn}));ht.scale.setScalar(2.4),ae.add(ht);const wt=new Cc(hf,pv,17,1.6);return wt.position.y=-.3,ae.add(wt),e.add(ae),{x:H.x,z:H.z,zone:H.zone,light:wt,bulb:tt,halo:ht,level:1}}),ct=Mi.map(H=>{const ae=new Nt,Ee=Math.sign(H.wallX);ae.position.set(H.wallX-Ee*.45,1.5,H.z),ae.rotation.y=Ee>0?-Math.PI/2:Math.PI/2;const Ke=new me(new Yt(.8,1,.3),new Je({color:4872764,roughness:.5,metalness:.6}));Ke.castShadow=!0,ae.add(Ke);const tt=new Nt,Be=new me(new Yt(.08,.45,.08),new Je({color:11549216,roughness:.5}));Be.position.y=.2,tt.add(Be),tt.position.set(.2,0,.18),ae.add(tt);const ht=new Yn({color:6750088}),wt=new me(new Xt(.05,8,6),ht);wt.position.set(-.22,.32,.16),ae.add(wt);const Ut=new me(new Vt(.04,.04,dn-2),v);return Ut.position.y=(dn-2)/2+.5,ae.add(Ut),e.add(ae),{x:H.x,z:H.z,zone:H.zone,off:0,lever:tt,led:ht}}),gt=new Yn({map:u,color:10470616,transparent:!0,opacity:0,depthWrite:!1,blending:Kn}),Ce=SR.map(H=>{const ae=new Nt,Ee=new me(new Vt(.04,.04,.5,6),v);Ee.position.y=.25,ae.add(Ee);const Ke=new me(new Vt(.09,.06,.1,8),new Je({color:10127962,metalness:.9,roughness:.3}));Ke.position.y=.52,ae.add(Ke),ae.position.set(H.x,0,H.z),e.add(ae);const tt=new me(new dr(H.r,32),gt.clone());return tt.rotation.x=-Math.PI/2,tt.position.set(H.x,.04,H.z),e.add(tt),{x:H.x,z:H.z,r:H.r,phase:H.phase,on:!1,head:ae,mist:tt}}),rt=new Je({color:8018464,emissive:13142554,emissiveIntensity:.9,roughness:.5}),De=new Je({color:4020778,roughness:.8}),Ze=MR.map(H=>{const ae=new Nt;ae.position.set(H.x,0,H.z);const Ee=[];for(let tt=0;tt<3;tt+=1){const Be=tt/3*Math.PI*2,ht=new me(new Vt(.03,.05,1.3,5),De);ht.position.set(Math.cos(Be)*.2,.6,Math.sin(Be)*.2),ht.rotation.set(Math.sin(Be)*.3,0,-Math.cos(Be)*.3),ae.add(ht);const wt=new me(new Xt(.16,10,8),rt);wt.scale.set(1,1.4,1),wt.position.set(Math.cos(Be)*.42,1.25,Math.sin(Be)*.42),ae.add(wt),Ee.push(wt)}const Ke=new me(new Es(.6,.6,7),De);return Ke.position.y=.3,ae.add(Ke),e.add(ae),{x:H.x,z:H.z,pods:3,regrow:0,pods3d:Ee}}),b=new me(new Vt(.8,1,1.1,24),new Je({color:14209732,roughness:.35,metalness:.1}));b.position.set(Wt.x,.55,Wt.z),b.castShadow=b.receiveShadow=!0,e.add(b);const E=new Nt,K=new Je({color:15251711,emissive:11550975,emissiveIntensity:1.4,roughness:.4,side:Cn}),ce=new Je({color:16773824,emissive:16760896,emissiveIntensity:1.2,roughness:.4}),ue=new Je({color:3828282,roughness:.6}),_e=new me(new Vt(.22,.16,.3,14),new Je({color:15130838,roughness:.3}));_e.position.y=.15,E.add(_e);const Se=new me(new Vt(.015,.02,.7,5),ue);Se.position.y=.6,E.add(Se);for(const H of[-1,1]){const ae=new me(new Xt(.2,10,6),ue);ae.scale.set(1,.15,.45),ae.position.set(H*.16,.34,0),ae.rotation.z=H*.3,E.add(ae)}for(let H=0;H<5;H+=1){const ae=H/5*Math.PI*2,Ee=new me(new Xt(.11,10,6),K);Ee.scale.set(1,.25,.55),Ee.position.set(Math.cos(ae)*.11,.98+Math.sin(ae)*.11,.02),Ee.rotation.z=ae,Ee.rotation.x=Math.PI/2,E.add(Ee)}const re=new me(new Xt(.06,10,8),ce);re.position.set(0,.95,.06),E.add(re);const oe=new Cc(12611839,6,6,2);oe.position.y=1,E.add(oe);const ye=new So(new ws({map:u,color:12611839,transparent:!0,opacity:.7,depthWrite:!1,blending:Kn}));ye.position.y=.98,ye.scale.setScalar(1.3),E.add(ye),E.position.set(Wt.x,1.1,Wt.z),e.add(E);const P=new me(new Xt(.6,24,12,0,Math.PI*2,0,Math.PI/2),new Je({color:13625599,transparent:!0,opacity:.2,roughness:.02,metalness:.3,depthWrite:!1}));P.scale.set(1,2.1,1),P.position.set(Wt.x,1.1,Wt.z),e.add(P);const le=new Nt;for(const H of[-.3,.3]){const ae=new me(new Yt(.06,dn+1.2,.06),v);ae.position.set(0,(dn+1.2)/2,H),le.add(ae)}for(let H=.35;H<dn+1;H+=.4){const ae=new me(new Yt(.05,.05,.6),v);ae.position.set(0,H,0),le.add(ae)}le.position.set(dt-.5,0,$n.z),e.add(le);const ne=new me(new Yt(1.6,.12,1.4),new Je({color:3029552,metalness:.7,roughness:.4,emissive:993816}));ne.position.set(dt-1.4,dn+1.35,$n.z),ne.rotation.z=.25,e.add(ne);const D=new So(new ws({map:u,color:10477744,transparent:!0,opacity:.35,depthWrite:!1,blending:Kn}));D.position.set(dt-1.4,dn+1.2,$n.z),D.scale.setScalar(2.2),e.add(D);const X=new Nt;X.position.set(0,U+.6,0);const j=new me(new Vt(.35,.45,.8,16),new Je({color:3818560,metalness:.8,roughness:.3}));j.rotation.x=Math.PI/2,X.add(j);const he=new me(new dr(.33,20),new Yn({color:15398143}));he.position.z=.41,X.add(he),e.add(X);const we=new Cy(14675711,900,40,.13,.4,1.6);we.position.copy(X.position),e.add(we,we.target);const fe=new Es(1,1,24,1,!0);fe.translate(0,-.5,0),fe.rotateX(-Math.PI/2);const Ue=new me(fe,new Yn({color:12572927,transparent:!0,opacity:.07,depthWrite:!1,blending:Kn,side:Cn}));Ue.position.copy(X.position),e.add(Ue);const Ge={light:we,beam:Ue,head:X,spot:new N(0,0,14),angle:0,off:0},be=H=>{for(const ae of ct)if(ae.zone===H)return ae.off>0;return!1};return{lamps:Lt,fuses:ct,sprinklers:Ce,plants:Ze,orchid:E,bellJar:P,searchlight:Ge,lightAt(H,ae){let Ee=0;for(const Ke of Lt){if(Ke.level<.05)continue;const tt=Math.hypot(Ke.x-H,Ke.z-ae);tt<12&&(Ee+=Ke.level*Math.pow(1-tt/12,1.3))}if(Ge.off<=0){const Ke=Math.hypot(Ge.spot.x-H,Ge.spot.z-ae);Ke<3.4&&(Ee+=1.6*(1-Ke/3.4)+.6)}return Ee},zoneDark:be,cutFuse(H,ae){const Ee=ct[H];Ee.off=ae,Ee.zone==="dome"&&(Ge.off=ae)},resetFuse(H){const ae=ct[H];ae.off=0,ae.zone==="dome"&&(Ge.off=0)},reset(){for(const H of ct)H.off=0;Ge.off=0;for(const H of Ze)H.pods=3,H.regrow=0;E.position.set(Wt.x,1.1,Wt.z),E.rotation.set(0,0,0),E.scale.setScalar(1),e.add(E),P.position.set(Wt.x,1.1,Wt.z),P.rotation.set(0,0,0)},update(H,ae,Ee,Ke,tt){s.value=ae;for(const je of ct)je.off>0&&(je.off=Math.max(0,je.off-H)),je.lever.rotation.z+=((je.off>0?-2.2:0)-je.lever.rotation.z)*Math.min(1,H*12),je.led.color.setHex(je.off>0?Math.floor(ae*4)%2===0?16729122:3346696:6750088);Ge.off>0&&(Ge.off=Math.max(0,Ge.off-H));for(const je of Lt){const te=be(je.zone)?0:1,pe=je.level;je.level+=(te-je.level)*Math.min(1,H*(te>je.level?2.5:8));const Ne=te>0&&pe<.9?Math.sin(ae*70)>0?1:.3:1,xt=je.level*Ne*(.97+Math.sin(ae*9+je.x)*.03);je.light.intensity=pv*xt,je.bulb.emissiveIntensity=.05+3*xt,je.halo.material.opacity=.55*xt}const Be=Ge,ht=Be.off<=0;Be.angle+=H*(.32+Ee*.22);const wt=13+Math.sin(ae*.23)*9;Be.spot.set(Math.cos(Be.angle)*wt,0,Math.sin(Be.angle)*wt*1.4),Be.light.target.position.copy(Be.spot),Be.light.intensity=ht?900:0,Be.head.lookAt(Be.spot),Be.beam.visible=ht;const Ut=Be.head.position.distanceTo(Be.spot);Be.beam.lookAt(Be.spot),Be.beam.scale.set(Ut*Math.tan(.13)*1.15,Ut*Math.tan(.13)*1.15,Ut);const ln=22-Ee*8;for(const je of Ce){const te=(ae+je.phase*2)%ln;je.on=te<6+Ee*2;const pe=je.mist.material;if(pe instanceof Yn&&(pe.opacity+=((je.on?.22:0)-pe.opacity)*Math.min(1,H*4)),je.head.rotation.y+=H*(je.on?9:0),je.on&&tt.position.distanceTo(je.head.position)<45){const Ne=r?3:7;for(let xt=0;xt<Ne;xt+=1){const Et=je.head.rotation.y+xt/Ne*Math.PI*2+Math.random()*.4,hn=je.r*(.9+Math.random()*.5);Ke.emit({x:je.x,y:.6,z:je.z,vx:Math.cos(Et)*hn,vy:2.6+Math.random(),vz:Math.sin(Et)*hn,life:.9,size:.07,r:.45,g:.6,b:.75,lift:-6,drag:.4})}}}for(const je of Ze)je.pods<3&&(je.regrow+=H,je.regrow>18&&(je.regrow=0,je.pods+=1)),je.pods3d.forEach((te,pe)=>{te.visible=pe<je.pods,te.position.y=1.25+Math.sin(ae*1.6+pe*2+je.x)*.04});D.material.opacity=.25+Math.sin(ae*2)*.1,ye.material.opacity=.55+Math.sin(ae*2.5)*.15,Math.random()<H*20&&Ke.emit({x:(Math.random()-.5)*.4,y:2.7,z:(Math.random()-.5)*.4,vx:(Math.random()-.5)*2.2,vy:1.2,vz:(Math.random()-.5)*2.2,life:.9,size:.05,r:.35,g:.5,b:.6,lift:-7})}}}const lC=.35,mv=3.6,gv=1.8,vv=6.2,df=14,_u=3,Ur=3,uC=1.2,cC=2,hC=1.4,fC=.9,dC={x:-14.5,z:-24.5},yu=2,pC=["Calm","Uneasy","Roused","Lockdown"],pf=[.25,.55,.85],xv=.56,mC={kennel:"Chained",roam:"Roaming",track:"On your trail",bay:"Barking",worry:"After a pod",settle:"Resting"};function mf(n){const e=Math.max(0,Math.ceil(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function gC(n){const e=new oy,t=new ri(58,16/9,.1,600);n.renderer.toneMappingExposure=1.1;const i=aC(n,e),r=new lp(n.quality==="low"?900:2200);e.add(r.points);const s=new YR(e,n.quality),o=FR(n),a=HR();a.group.traverse(te=>{te.castShadow=!0}),e.add(a.group);const l=Wy(n),u=new XR(e),c=zR(e,l),d=new Yn({color:16761690,transparent:!0,opacity:.6,depthWrite:!1,blending:Kn}),h=new me(new wm(.42,.55,32).rotateX(-Math.PI/2),d);h.position.y=.05,e.add(h);const p=new Je({color:8018464,emissive:16752672,emissiveIntensity:1.6}),m=new Xt(.12,10,8),M=[];for(let te=0;te<4;te+=1){const pe=new me(m,p);pe.visible=!1,e.add(pe),M.push({mesh:pe,vx:0,vy:0,vz:0,live:!1})}const v=[];for(let te=0;te<4;te+=1){const pe=new So(new ws({map:l,color:16756800,transparent:!0,opacity:0,depthWrite:!1,blending:Kn}));pe.scale.setScalar(1.6),pe.visible=!1,e.add(pe),v.push({sprite:pe,life:0})}const f=new Cc(9088767,6.5,5.5,2);e.add(f);const g=DR(n,e);rC(n,e);const _=new Map;let y=0;const S=new N(Fi.x,0,Fi.z),A=new N,x=new N(Fi.x,1.4,Fi.z),w=new Pe,L=new N;let R=Math.PI,I=0,B=.32,$=0,C="steal",U=!1,Z={walk:1.7,run:4.4,sight:13,keen:1.15},Y=480,W=0,k=0,q=0,G=0,ie=0,Ae=0,O=0,de=0,Me=0,xe=2,se=1,Q=!1,ge=0,ve=0,Oe=0,$e="",qe=-1,_t="",ut=0,et=0,ot=0,kt=0,At=0,zt=0,Bt=0,Ht=0,z=0,Lt=!1,ct=!1,gt=Fi;const Ce=[];let rt=0,De=0,Ze=0,b=80,E={track:3.9,nose:3.6},K=0,ce=0,ue=0,_e=0,Se=0;const re=()=>({walk:Z.walk*(1+rt*.22),run:Z.run*(1+rt*.1),sight:Z.sight*(1+rt*.15),keen:Z.keen*(1+rt*.6)}),oe=te=>te>=pf[2]?3:te>=pf[1]?2:te>=pf[0]?1:0,ye=te=>{if(Lt)return;rt=Math.min(1,rt+te*(U?1.3:1));const pe=oe(rt);if(!(pe<=De))if(De=pe,Ze=1,o.play("bell"),pe===1)n.hud.say("The watch is uneasy. They walk quicker now, and look harder.",3.5);else if(pe===2){const Ne=s.guards[3];Ne.active||s.setActive(Ne,!0),n.hud.say(u.loose?"The watch is roused. A fourth watchman takes the cross walk.":"The watch is roused. The hound is let loose, and a fourth watchman takes the cross walk.",4.5),u.loose||(u.release(),o.play("howl"))}else n.hud.say("Lockdown! The whole watch is hunting. Lights cut now come back fast.",4.5)},P={bark(te,pe){o.play("bark"),n.reducedMotion||($=Math.max($,.08)),r.burst(te+Math.sin(u.facing)*.7,.85,pe+Math.cos(u.facing)*.7,10,1.4,.2,.08,.9,.9,.95),ye(.025),s.hear(te,pe,18,j),ce<=0&&(ce=6,n.hud.say("The hound has found you, and every bark brings the watch. Throw a pod to pull it off, or soak your trail in a sprinkler.",4.5))},found(){o.play("whine"),ce<=0&&(ce=6,n.hud.say("The hound has your scent. Water washes it off; a pod pulls it away.",3.5))},lost(){ce<=0&&(ce=4,n.hud.say("The hound has lost your trail.",2.5))}},le={bark(){},found(){},lost(){}},ne=te=>te.device==="touch"?"Hold Use":te.device==="gamepad"?"Hold X":"Hold E",D=()=>{S.set(gt.x,0,gt.z),A.set(0,0,0),R=gt===Fi?Math.PI:Math.PI/2,I=gt===Fi?0:-Math.PI/2,ge=3,zt=0,Oe=0},X=(te,pe,Ne)=>{Lt=!0,C="done";const xt=[{label:"Time inside",value:mf(W)},{label:"Times caught",value:`${ie} of ${Ur}`},{label:"Rare cuttings",value:`${_e} of ${c.length}`},{label:"Times spotted",value:String(Ae)},{label:"Lights cut",value:String(O)},{label:"Decoyed",value:`${Me} watch, hound ${K}`}],Et=U?"bestFullWatch":"best";n.store.set(Et,Math.max(Math.floor(q),Number(n.store.get(Et))||0)),o.play(te?"win":"lose"),n.end({won:te,title:pe,reason:Ne,results:xt})},j={spotted(te){Ae+=1,o.play("spotted"),ve=Math.max(ve,.35),ye(.15),n.hud.say(ge>0?"He is after you.":"Spotted! Run, break his line of sight, or hide.",3),s.hear(te.x,te.z,16,j)},suspicious(){o.play("huh")},caught(){if(!(ge>0||Lt||C==="climbing")){if(ie+=1,ve=1,n.reducedMotion||($=.4),o.play("caught"),r.burst(S.x,1.2,S.z,30,4,.8,.25,1.6,.5,.3),ie>=Ur){X(!1,"Caught red-handed",C==="steal"?"The night watch caught you a third time, before you ever reached the orchid.":"The night watch caught you a third time, orchid and all, short of the roof hatch.");return}ye(.06),s.calm(),u.calm(),D(),n.hud.say(`Caught! You twisted free and fled back to ${gt===Fi?"the south door":"the ferns in the orchid house"}. ${Ur-ie} more and it is over.`,5)}},fixed(te){i.fuses[te].off>0&&(i.resetFuse(te),o.play("lightsOn"),r.burst(Mi[te].x,1.6,Mi[te].z,20,2.5,.4,.08,2,2.2,1.6),n.hud.say(`The lights in the ${af[i.fuses[te].zone].toLowerCase()} are back on.`,3))}},he={spotted(){},suspicious(){},caught(){},fixed(te){i.fuses[te].off>0&&i.resetFuse(te)}},we=(te,pe,Ne)=>s.hear(te,pe,Ne,j),fe=()=>{const te=M.find(Et=>!Et.live);if(!te)return;a.throwPose(),a.hand.getWorldPosition(L);const pe=-Math.sin(I),Ne=-Math.cos(I),xt=15-B*8;te.vx=pe*xt,te.vz=Ne*xt,te.vy=5,te.mesh.position.set(S.x+pe*.4,1.6,S.z+Ne*.4),te.mesh.visible=!0,te.live=!0,xe-=1,de+=1,o.play("throw")},Ue=te=>{const pe=15-B*8,Ne=(5+Math.sqrt(25+2*df*1.6))/df;te.set(S.x-Math.sin(I)*pe*Ne,.05,S.z-Math.cos(I)*pe*Ne),te.x=Math.max(-dt+.5,Math.min(dt-.5,te.x)),te.z=Math.max(-Kt+.5,Math.min(Kt-.5,te.z))},Ge=te=>{for(const pe of M){if(!pe.live)continue;pe.vy-=df*te;const Ne=pe.mesh.position;if(Ne.x+=pe.vx*te,Ne.y+=pe.vy*te,Ne.z+=pe.vz*te,Math.random()<.7&&r.emit({x:Ne.x,y:Ne.y,z:Ne.z,vx:0,vy:.2,vz:0,life:.5,size:.06,r:1.2,g:.7,b:.2}),Math.abs(Ne.x)>dt-.4&&(Ne.x=Math.sign(Ne.x)*(dt-.4),pe.vx*=-.3),Math.abs(Ne.z)>Kt-.4&&(Ne.z=Math.sign(Ne.z)*(Kt-.4),pe.vz*=-.3),Ne.y<=.1){pe.live=!1,pe.mesh.visible=!1,o.play("pop"),r.burst(Ne.x,.3,Ne.z,40,3.5,.9,.22,2.2,1.3,.3,.6);const xt=v.find(mn=>mn.life<=0);if(xt&&(xt.life=6,xt.sprite.position.set(Ne.x,.4,Ne.z),xt.sprite.visible=!0),Lt)continue;const Et=we(Ne.x,Ne.z,15);Et>0&&(Me+=Et,q+=Et*40,n.hud.say(Et>1?`${Et} watchmen go to see what that was.`:"A watchman goes to see what that was.",2.5));const hn=u.state==="track"||u.state==="bay";u.pod(Ne.x,Ne.z)&&(K+=1,q+=hn?120:30,o.play("whine"),hn&&(ce=5,n.hud.say("The hound bounds off after the pod. It will worry at it a good while.",3)))}}for(const pe of v)pe.life<=0||(pe.life-=te,pe.sprite.material.opacity=Math.min(1,pe.life/2)*(.7+Math.sin(k*8)*.2),pe.life<=0&&(pe.sprite.visible=!1))},be=(te,pe,Ne=0)=>{const xt=new N(S.x,1.4+Ne,S.z);pe?x.copy(xt):x.lerp(xt,1-Math.exp(-te*10));const Et=t.aspect<1,hn=Et?8.5:6.4,mn=B+(Et?.08:0),rr=Math.cos(mn)*hn,Mn=x.x+Math.sin(I)*rr,Gn=x.z+Math.cos(I)*rr,br=Math.max(-dt+.6,Math.min(dt-.6,Mn)),T=Math.max(-Kt+.6,Math.min(Kt-.6,Gn)),F=Math.hypot(Mn-br,Gn-T);t.position.set(br,Math.max(.6,x.y+Math.sin(mn)*hn+F*.6),T),$>.001&&(t.position.x+=(Math.random()-.5)*$,t.position.y+=(Math.random()-.5)*$,$*=Math.max(0,1-te*6)),t.lookAt(x.x,x.y+(Et?1.1:.5),x.z)},nt=(te,pe,Ne)=>{const xt=te-t.position.x,Et=pe-t.position.z,hn=Math.max(.5,Math.hypot(xt,Et)),mn=Math.max(0,1-Math.hypot(te-S.x,pe-S.z)/Ne);return{gain:mn*mn,pan:(xt*Math.cos(I)-Et*Math.sin(I))/hn*.85}},H=te=>{for(const pe of s.guards){if(!pe.active)continue;let Ne=_.get(pe);Ne||(Ne={x:pe.x,z:pe.z,walked:0},_.set(pe,Ne));const xt=Math.hypot(pe.x-Ne.x,pe.z-Ne.z);if(Ne.x=pe.x,Ne.z=pe.z,xt>2){Ne.walked=0;continue}if(Ne.walked+=xt,Ne.walked>.85){Ne.walked=0;const Et=nt(pe.x,pe.z,24);o.play("guardStep",Et.gain*(pe.state==="chase"?1:.7),Et.pan),Math.random()<.18&&o.play("creak",Et.gain,Et.pan)}}if(y-=te,u.loose&&y<=0){y=u.state==="track"||u.state==="bay"?.38:.6;const pe=nt(u.x,u.z,16);o.play("pant",pe.gain,pe.pan)}},ae=()=>{const te=s.guards.filter(pe=>pe.active).map(pe=>({x:pe.x,z:pe.z,suspicion:pe.suspicion,chasing:pe.state==="chase"}));return(u.state==="track"||u.state==="bay")&&te.push({x:u.x,z:u.z,suspicion:1,chasing:u.state==="bay",hound:!0}),te},Ee=()=>Math.min(1,Math.max((C==="steal"?0:.5)+W/Y*.5,rt*.85)),Ke=(te,pe,Ne)=>{k+=te,a.group.position.set(S.x,S.y,S.z),a.group.rotation.y=R,a.animate(te,pe,Ne),a.group.visible=!(ge>0&&!Lt&&!n.reducedMotion&&Math.floor(k*12)%2===0),f.position.set(S.x,S.y+2.2,S.z),i.update(te,k,Ee(),r,t),BR(c,te,k),Ge(te);const xt=u.scent.points;if(u.loose&&xt.length>0&&Math.random()<te*14){const Mn=xt[Math.floor(Math.random()*xt.length)],Gn=1-Mn.age/u.scent.life;r.emit({x:Mn.x+(Math.random()-.5)*.4,y:.15,z:Mn.z+(Math.random()-.5)*.4,vx:0,vy:.25,vz:0,life:1.6,size:.07,r:.25*Gn,g:.75*Gn,b:.45*Gn})}if(n.renderer.getDrawingBufferSize(w),r.update(te,w.y,t.fov),Math.random()<te*8){const Mn=Math.random()*Math.PI*2,Gn=2+Math.random()*10;r.emit({x:S.x+Math.cos(Mn)*Gn,y:.4+Math.random()*3,z:S.z+Math.sin(Mn)*Gn,vx:.15,vy:.05,vz:.1,life:4,size:.06,r:.35,g:.42,b:.35})}g.update(te,k,i.lamps);const Et=n.reducedMotion,hn=Math.abs(Math.sin(Ze*Math.PI*2));g.screen(Lt?0:z,Et?0:ve,Et?0:hn*Ze,t.aspect);const mn=Math.max(0,Math.min(1,(W/Y-.55)/.45)),rr=e.fog;rr instanceof Zc&&rr.color.setRGB(.043+mn*.12,.078+mn*.08,.125+mn*.06)},tt=new Hy({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  vec3 rgb = clamp(c.rgb, 0.0, 24.0);
  if (any(isnan(c.rgb))) rgb = vec3(0.0);
  gl_FragColor = vec4(rgb, clamp(c.a, 0.0, 1.0));
}`});let Be=null;const ht=new Pe;let wt="";const Ut=te=>{if(n.quality==="low"){te.render(e,t);return}if(te.getDrawingBufferSize(ht),!Be){const Ne=new Qn(ht.x,ht.y,{type:Jn,samples:n.quality==="high"?4:0});Be=new gR(te,Ne),Be.addPass(new vR(e,t)),Be.addPass(tt),Be.addPass(new Vo(new Pe(ht.x/2,ht.y/2),.55,.6,.92)),Be.addPass(new _R)}const pe=`${ht.x}x${ht.y}`;pe!==wt&&(wt=pe,Be.setSize(ht.x,ht.y)),Be.render()},ln=new N,je={scene:e,camera:t,render:Ut,start(te){U=te.difficulty==="watch",Z=U?{walk:2,run:4.9,sight:15,keen:1.6}:{walk:1.7,run:4.4,sight:13,keen:1.15},Y=U?390:480,b=U?45:80,E=U?{track:4.4,nose:4.4}:{track:3.9,nose:3.6},u.reset(),u.scent.life=U?60:40,kR(c),rt=0,De=0,Ze=0,K=0,ce=0,ue=0,_e=0,Se=0,C="steal",gt=Fi,W=0,q=0,G=0,ie=0,Ae=0,O=0,de=0,Me=0,xe=2,se=1,Q=!1,ve=0,Oe=0,$e="",qe=-1,_t="",ut=0,zt=0,Bt=0,z=0,Ht=0,Lt=!1,ct=!0,Ce.length=0,i.reset(),s.reset(U?4:3),r.clear();for(const Ne of M)Ne.live=!1,Ne.mesh.visible=!1;for(const Ne of v)Ne.life=0,Ne.sprite.visible=!1;D(),ge=0,be(0,!0);const pe=Number(n.store.get(U?"bestFullWatch":"best"))||0;n.hud.say(`A watchman is coming down the south hall. Get into the foliage.${pe>0?` Best haul: ${pe}.`:""}`,6)},update(te,pe){W+=te,ge=Math.max(0,ge-te),ve=Math.max(0,ve-te*1.5),Ze=Math.max(0,Ze-te*.8),ce=Math.max(0,ce-te),ue=Math.max(0,ue-te),Se===0&&W>16?(Se=1,n.hud.say("Sneak to move quietly. Broken glass and running sprinklers carry a long way.",4)):Se===1&&W>34?(Se=2,i.fuses[yu].off<=0&&C==="steal"&&n.hud.say("The bell jar is wired to the orchid house lights. Cut them at the fuse box on the west wall first.",5)):Se===2&&W>b-8&&!u.loose&&(Se=3,n.hud.say("A dog whines in the dome. The head gardener is waking.",3.5)),!u.loose&&W>=b&&C!=="climbing"&&(u.release(),o.play("howl"),n.hud.say("The hound is off its chain. It follows your scent, not your light: foliage will not hide your trail.",5)),I-=pe.look.x,B=Math.max(.05,Math.min(1.2,B-pe.look.y));const Ne=pe.held("secondary"),xt=pe.held("dash")&&!Ne,Et=ap(S.x,S.z);let hn=-Math.sin(I)*pe.move.y+Math.cos(I)*pe.move.x,mn=-Math.cos(I)*pe.move.y-Math.sin(I)*pe.move.x;const rr=Math.min(1,Math.hypot(hn,mn)),Mn=xt&&!Q&&rr>.3;Mn?(se=Math.max(0,se-te*.22),se<=0&&(Q=!0)):(se=Math.min(1,se+te*.14),se>.35&&(Q=!1));let Gn=Mn?vv:Ne?gv:mv;Et&&(Gn*=.72),C==="climbing"&&(hn=0,mn=0),$e!==""&&pe.held("use")&&(hn*=.2,mn*=.2);const br=Math.min(1,te*11);A.x+=(hn*Gn-A.x)*br,A.z+=(mn*Gn-A.z)*br,C!=="climbing"&&(S.x+=A.x*te,S.z+=A.z*te,Pm(S,lC));const T=Math.hypot(A.x,A.z);if(T>.3){let Le=Math.atan2(A.x,A.z)-R;for(;Le>Math.PI;)Le-=Math.PI*2;for(;Le<-Math.PI;)Le+=Math.PI*2;R+=Le*Math.min(1,te*12)}if(et-=te*T,T>.5&&et<=0&&(et=.75,Et||o.play("step"),Mn?we(S.x,S.z,8.5):!Ne&&T>2.5&&we(S.x,S.z,2.6)),ot-=te,T>.6&&ot<=0){for(const Le of qu)if(Math.hypot(Le.x-S.x,Le.z-S.z)<Le.r){ot=Ne?.9:.45,o.play("crunch"),we(S.x,S.z,Ne?7:Mn?18:13),ye(Ne?.005:.02),r.burst(S.x,.1,S.z,8,1.5,.3,.06,1.4,1.6,1.9);break}}let F=!1,ee=0;for(const Le of i.sprinklers){const Qe=Math.hypot(Le.x-S.x,Le.z-S.z);Le.on&&(ee=Math.max(ee,1-Math.min(1,Qe/14))),Le.on&&Qe<Le.r&&(F=!0)}kt-=te,F&&T>.6&&kt<=0&&(kt=.5,o.play("splash"),we(S.x,S.z,Ne?4:8),r.burst(S.x,.1,S.z,10,2,.4,.08,.5,.7,.9));for(const Le of i.sprinklers)Le.on&&u.scent.wash(Le.x,Le.z,Le.r+.6);F&&(ue<=0&&u.loose&&u.scent.wash(S.x,S.z,14)>3&&(o.play("wash"),r.burst(S.x,1,S.z,24,1.6,.6,.1,.6,1.4,1.2),(ce<=0||u.state==="track"||u.state==="bay")&&(ce=5,n.hud.say("Soaked through: the water has washed your trail away.",3))),ue=7),ue<=0&&C!=="climbing"&&u.scent.drop(S.x,S.z),At-=te,Et&&T>.8&&At<=0&&(At=.5,o.play("rustle"),Mn&&we(S.x,S.z,6));let J=.24+i.lightAt(S.x,S.z);C!=="steal"&&(J+=.15),Ne&&(J*=.75),Mn&&(J*=1.35),F&&(J+=.5),Et&&(J*=T>2.5?.45:.15),Ht=J;for(const Le of i.plants)if(Le.pods>0&&xe<_u&&Math.hypot(Le.x-S.x,Le.z-S.z)<1.3){const Qe=Math.min(Le.pods,_u-xe);Le.pods-=Qe,Le.regrow=0,xe+=Qe,o.play("pickup"),r.burst(Le.x,1.2,Le.z,18,1.6,.6,.1,2.2,1.4,.3,.4),n.hud.say(`Picked ${Qe} seed pod${Qe>1?"s":""}. Throw one to draw a watchman away.`,3)}pe.pressed("primary")&&C!=="climbing"&&(xe>0?fe():(o.play("empty"),n.hud.say("No seed pods. Brush past a glowing pod plant.",2.5))),Ue(ln),h.visible=xe>0&&C!=="climbing",h.position.set(ln.x,.05,ln.z),d.opacity=.45+Math.sin(k*5)*.15;let V="",Te=-1;C==="steal"&&Math.hypot(Wt.x-S.x,Wt.z-S.z)<2.1?V="orchid":C==="escape"&&Math.hypot($n.x-S.x,$n.z-S.z)<2.2?V="hatch":(Mi.forEach((Le,Qe)=>{i.fuses[Qe].off<=0&&Math.hypot(Le.x-S.x,Le.z-S.z)<1.9&&(V="fuse",Te=Qe)}),c.forEach((Le,Qe)=>{V===""&&!Le.taken&&Math.hypot(Le.x-S.x,Le.z-S.z)<1.5&&(V="cutting",Te=Qe)}));const He=V==="orchid"&&i.fuses[yu].off<=0,Ie="The bell jar is wired to the orchid house lights. Cut them at the fuse box on the west wall first.";He&&pe.pressed("use")&&(o.play("locked"),Oe=0,n.hud.say(Ie,4)),C==="steal"&&V===""&&Math.hypot($n.x-S.x,$n.z-S.z)<2.2&&_t!=="hatchEarly"&&(_t="hatchEarly",n.hud.say("The roof hatch. Not without the orchid.",2.5)),(V!==$e||Te!==qe)&&($e=V,qe=Te,Oe=0);const ze=`${V}${Te}`;if(V!==""&&ze!==_t){_t=ze;const Le=ne(pe);He?n.hud.say(Ie,4):V==="orchid"?n.hud.say(`${Le} to lift the bell jar and take the orchid`,3):V==="hatch"?n.hud.say(`${Le} to climb out through the hatch`,3):V==="cutting"?n.hud.say(`${Le} to take a cutting of the ${c[Te].name}`,3):n.hud.say(`${Le} to cut the lights in the ${af[Mi[Te].zone].toLowerCase()}`,3)}V===""&&_t!=="hatchEarly"&&(_t="");const Ye=V==="orchid"?cC:V==="hatch"?hC:V==="cutting"?fC:uC,st=V!==""&&!He&&pe.held("use")&&C!=="climbing";if(st){if(Oe+=te,V==="orchid"&&(i.bellJar.position.y=1.1+Math.min(1,Oe/Ye)*.9),Oe>=Ye)if(Oe=0,V==="fuse")i.cutFuse(Te,oC),O+=1,q+=50,o.play("fuse"),r.burst(Mi[Te].x,1.6,Mi[Te].z,30,3,.5,.1,2.5,2.2,1.2),Ce.push({index:Te,in:(U?7:12)*(De>=3?.6:1-rt*.4)}),ye(.06),n.hud.say(`The ${af[Mi[Te].zone].toLowerCase()} goes dark${Mi[Te].zone==="dome"?", searchlight and all":""}. Someone will come to fix it.`,4);else if(V==="orchid"){C="escape",gt=dC,q+=1e3,o.play("orchid"),o.play("alarm"),i.bellJar.position.y=2.2,i.bellJar.rotation.z=.5,a.pack.add(i.orchid),i.orchid.position.set(0,-.2,0),i.orchid.rotation.set(-.3,0,0),i.orchid.scale.setScalar(.7);const Le=s.guards[3];Le.active||s.setActive(Le,!0),Z={walk:Z.walk*1.12,run:Z.run*1.08,sight:Z.sight*1.1,keen:Z.keen*1.15},we(Wt.x,Wt.z,12),Ze=1,rt=Math.max(rt,xv),De=Math.max(De,oe(rt)),u.setOnTrail(),r.burst(Wt.x,1.6,Wt.z,60,4,1.2,.2,2.2,1.2,2.6),n.hud.say("The orchid is yours, the bell is ringing and the hound is on your trail. Get to the roof hatch on the east wall.",6)}else if(V==="cutting"){const Le=c[Te];Le.taken=!0,_e+=1,q+=300,o.play("snip");const Qe=new lt(Le.hue);r.burst(Le.x,1.2,Le.z,36,2.4,.8,.12,Qe.r*2,Qe.g*2,Qe.b*2),n.hud.say(_e===1?`A cutting of the ${Le.name}, worth a fortune. But the sap clings: the hound will smell you from further off.`:`A cutting of the ${Le.name}. ${_e} of ${c.length}, and your scent grows stronger.`,4.5)}else V==="hatch"&&(C="climbing",ut=0,o.play("climb"),o.play("hatch"),S.set($n.x+.3,0,$n.z),R=Math.PI/2)}else V==="orchid"?(Oe=Math.max(0,Oe-te*2),i.bellJar.position.y=1.1+Math.min(1,Oe/Ye)*.9):Oe=Math.max(0,Oe-te*2);for(let Le=Ce.length-1;Le>=0;Le-=1)if(Ce[Le].in-=te,Ce[Le].in<=0){const Qe=Ce[Le].index;Ce.splice(Le,1),i.fuses[Qe].off>0&&s.sendToFix(Qe)&&o.play("huh")}Bt=Math.max(0,Bt-te);const pt=i.searchlight;if(pt.off<=0&&Bt<=0&&ge<=0&&C!=="climbing"&&Math.hypot(pt.spot.x-S.x,pt.spot.z-S.z)<3&&!(Et&&T<2.5)&&(Bt=6,o.play("searchlight"),s.guards.filter(Qe=>Qe.active&&Qe.state!=="chase").sort((Qe,Xi)=>Math.hypot(Qe.x-S.x,Qe.z-S.z)-Math.hypot(Xi.x-S.x,Xi.z-S.z)).slice(0,2).forEach(Qe=>{Qe.state="investigate",Qe.target.set(S.x,S.z),Qe.searchFor=5,Qe.suspicion=Math.max(Qe.suspicion,.6)}),n.hud.say("The searchlight found you. Watchmen are on their way.",3),ye(.08)),Math.hypot(S.x-gt.x,S.z-gt.z)<7?zt+=te:zt=0,zt>22){zt=0;const Le=s.guards.filter(Qe=>Qe.active&&Qe.state!=="chase").sort((Qe,Xi)=>Math.hypot(Qe.x-S.x,Qe.z-S.z)-Math.hypot(Xi.x-S.x,Xi.z-S.z))[0];Le&&(Le.state="investigate",Le.target.set(S.x,S.z),Le.searchFor=6,Le.suspicion=Math.max(Le.suspicion,.5),o.play("huh"))}const Ve=ge<=0&&C!=="climbing"&&!Lt;if(s.update(te,k,{x:S.x,z:S.z,visibility:Ht,catchable:Ve},re(),j),Lt){be(te,!1),Ke(te,0,0);return}if(u.update(te,k,S.x,S.z,Ve,{track:E.track*(1+rt*.08),nose:E.nose+_e*1.3},P),Lt){be(te,!1),Ke(te,0,0);return}u.state==="bay"||s.guards.some(Le=>Le.active&&Le.state==="chase")||(rt=Math.max(C==="steal"?0:xv,rt-te*(U?.0035:.006)),De=Math.min(De,Math.max(oe(rt),C==="steal"?0:2)));let jt=0;if(C==="climbing"&&(ut+=te,S.y=Math.min(5.8,ut*3.6),jt=S.y*.6,ut>1.9)){G=1,q+=Math.round(1500+Math.max(0,Y-W)*3+(Ur-ie)*400+(Ae===0?1e3:0)+de*10),U&&(q=Math.round(q*1.3)),X(!0,"Out through the roof",Ae===0?"You took the orchid and slipped out over the glass without a single watchman seeing you.":"You took the orchid from under the watch and slipped out over the glass before dawn.");return}if(W>=Y&&C!=="climbing"){X(!1,"Dawn broke","The sun came up over the glass and the gardeners arrived with you still inside.");return}let Dt=0;if(C==="steal"){const Le=Math.hypot(Fi.x-Wt.x,Fi.z-Wt.z);Dt=.45*Math.max(0,1-Math.hypot(S.x-Wt.x,S.z-Wt.z)/Le)}else if(C==="escape"){const Le=Math.hypot(Wt.x-$n.x,Wt.z-$n.z);Dt=.5+.45*Math.max(0,1-Math.hypot(S.x-$n.x,S.z-$n.z)/Le)}else Dt=.97;G=Math.max(G,Dt),z=0;for(const Le of s.guards)Le.active&&(z=Math.max(z,Le.state==="chase"?1:Math.min(1,Le.suspicion)));be(te,!1,jt),Ke(te,T,Ne?1:0),u.state==="bay"?z=Math.max(z,.8):u.state==="track"&&(z=Math.max(z,.35)),o.update(te,{tension:z,spray:ee,alarm:C!=="steal"||De>=3,rain:g.rain}),H(te);const ft=n.hud,gn=i.fuses[yu].off<=0;C==="steal"?ft.objective(gn?"Cut the orchid house lights, then steal the orchid":"Lift the bell jar and steal the orchid"):ft.objective("Climb out through the roof hatch on the east wall"),ft.meter("seen","Noticed",z),ft.meter("light","In the light",Math.min(1,Ht/1.2)),ft.meter("alarm",`Alarm: ${pC[De]}`,rt),ft.meter("breath","Breath",se<.99?se:null),ft.counter("pods","Seed pods",`${xe} / ${_u}`),ft.counter("caught","Caught",`${ie} / ${Ur}`),ft.counter("hound","Hound",u.loose?mC[u.state]:`Out in ${mf(b-W)}`),ft.counter("cuttings","Cuttings",_e>0?`${_e} / ${c.length}`:null),ft.counter("dawn","Dawn in",mf(Y-W));const We=Mi[yu],An=C==="steal"?gn?{x:We.x-1.2,y:2.4,z:We.z,label:"Fuse box"}:{x:Wt.x,y:2.4,z:Wt.z,label:"Orchid"}:{x:$n.x,y:6.4,z:$n.z,label:"Roof hatch"},Rt=$e==="orchid"?"Lifting the bell jar":$e==="hatch"?"Climbing":$e==="cutting"?"Taking a cutting":"Cutting the lights";jR(ft.canvas,ft.layout(),{camera:t,guards:ae(),goal:C==="climbing"?null:An,playerX:S.x,playerZ:S.z,hold:st&&Oe>0?{progress:Oe/Ye,label:Rt}:null,reducedMotion:n.reducedMotion,time:k})},idle(te){Lt&&G>=1||(I+=te*(ct?.1:.06)),ve=Math.max(0,ve-te),A.set(0,0,0),s.update(te,k,{x:S.x,z:S.z,visibility:0,catchable:!1},Z,Lt?he:j),u.update(te,k,S.x,S.z,!1,E,le),Ze=Math.max(0,Ze-te),be(te,!1,S.y*.6),Ke(te,0,0),h.visible=!1,o.update(te,{tension:0,spray:0,alarm:!1,rain:g.rain}),QR(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(q)),progress:G,health:Math.max(0,(Ur-ie)/Ur),stats:{walkSpeed:mv,sprintSpeed:vv,sneakSpeed:gv,podCapacity:_u,podsHeld:xe,catchesLeft:Ur-ie,breath:Math.round(se*100)/100,visibility:Math.round(Ht*100)/100,alarm:Math.round(rt*100)/100,alarmLevel:De,houndLoose:u.loose?1:0,houndNose:E.nose+_e*1.3,cuttings:_e,scentPoints:u.scent.points.length}}}};return I=.6,be(0,!0),je}const vC={title:"Glass House Heist",tagline:"Take the orchid. Leave by the roof.",briefing:"Rain on the glass, lanterns on their rounds, and a rare orchid under a bell jar in the north house. Cut the lights, hide in the foliage and throw seed pods to pull the watch and the hound away. Take the orchid and climb out through the roof hatch before dawn; caught three times and the night is lost.",theme:{accent:"#c99bff",ink:"#eef2ea",surface:"#0b1214"},actions:{primary:"Throw pod",secondary:"Sneak",dash:"Sprint",use:"Use"},options:[{id:"difficulty",label:"Night",choices:[{id:"quiet",label:"Quiet night"},{id:"watch",label:"Full watch"}]}],setup:gC},xC=["primary","secondary","jump","dash","use"],_v=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],yv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Mu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},_C={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},gf=56,yC=.16;class MC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,gf);this.stickVector={x:s/a*(l/gf),y:-o/a*(l/gf)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)Mu[m]&&a.add(Mu[m]);for(const m of this.tapped)Mu[m]&&a.add(Mu[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const m of l){if(!m||!m.connected)continue;const M=S=>Math.abs(m.axes[S]??0)>yC?m.axes[S]:0,v=M(0),f=M(1),g=M(2),_=M(3);let y=v!==0||f!==0||g!==0||_!==0;i+=v,r-=f,s+=g*2.6*e,o-=_*1.8*e;for(const[S,A]of Object.entries(_C))(h=m.buttons[Number(S)])!=null&&h.pressed&&(a.add(A),y=!0);(p=m.buttons[9])!=null&&p.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const SC=[],vf={items:SC},Mv=vf==null?void 0:vf.items,Lm=(Array.isArray(Mv)?Mv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),wC=new Set(Lm.map(n=>n.id)),Sv=Lm.some(n=>n.kind==="coin"),Su={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},EC={low:1,medium:1.5,high:2},TC={low:1e6,medium:16e5,high:16e5},up=new Set,Wn=n=>(n&&up.size<4e3&&up.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...up],writable:!1,configurable:!1});function Fe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function AC(n,e){var ne;await pM();let t={...Su},i={},r=0;try{const D=JSON.parse(Nn.loadSaved()||"{}");if(D&&typeof D=="object"){const X=D.settings||{};t={volume:typeof X.volume=="number"?Math.min(1,Math.max(0,X.volume)):Su.volume,sensitivity:typeof X.sensitivity=="number"?Math.min(3,Math.max(.2,X.sensitivity)):Su.sensitivity,invertY:X.invertY===!0,quality:["low","medium","high"].includes(X.quality)?X.quality:Su.quality,reducedMotion:typeof X.reducedMotion=="boolean"?X.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},D.store&&typeof D.store=="object"&&(i=D.store),typeof D.best=="number"&&Number.isFinite(D.best)&&(r=Math.max(0,Math.floor(D.best)))}}catch{}const s=()=>Nn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Fe("canvas",{id:"toki-view",tabindex:0}),c=Fe("canvas",{id:"toki-hud-canvas"}),d=Fe("div",{class:"toki-objective"}),h=Fe("div",{class:"toki-meters"}),p=Fe("div",{class:"toki-counters"}),m=Fe("div",{class:"toki-say",role:"status"}),M=Fe("div",{class:"toki-crosshair",hidden:!0}),v=Fe("div",{class:"toki-say-room"},[m]),f=Fe("div",{id:"toki-hud"},[d,h,p,v,M]),g=Fe("div",{class:"toki-safe"}),_=Fe("div",{class:"toki-stick",hidden:!0},[Fe("div",{class:"toki-knob"})]),y=Fe("div",{class:"toki-touch-buttons",hidden:!0}),S=Fe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Bt()}),A=Fe("div",{id:"toki-screen",hidden:!0}),x=Fe("div",{id:"toki-shell"},[u,c,f,_,y,S,A,g]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const w=new hR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=k_,w.toneMapping=Yc,w.info.autoReset=!1;let L=1,R=0,I=!1;const B=()=>{const D=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),X=Math.sqrt(TC[t.quality]/D),j=Math.min(window.devicePixelRatio||1,EC[t.quality],X)*L;Math.abs(j-w.getPixelRatio())>.01&&w.setPixelRatio(j)};B();const $=new AudioContext,C=$.createGain(),U=$.createAnalyser();U.fftSize=512,C.gain.value=t.volume,C.connect(U),U.connect($.destination);const Z=new Float32Array(U.fftSize);let Y=0;const W=new Map,k=new Map;let q=0,G=null,ie=!1;const Ae=[],O=()=>{const D=x.getBoundingClientRect(),X=e.clientWidth||1,j=e.clientHeight||1,he=Ut=>{const ln=Ut.getBoundingClientRect();return ln.width<1||ln.height<1?null:Object.freeze({left:Math.floor(ln.left-D.left),top:Math.floor(ln.top-D.top),right:Math.ceil(ln.right-D.left),bottom:Math.ceil(ln.bottom-D.top)})},we=window.getComputedStyle(g),fe=Ut=>Math.max(0,Math.round(parseFloat(Ut)||0)),Ue=Object.freeze({top:fe(we.paddingTop),right:fe(we.paddingRight),bottom:fe(we.paddingBottom),left:fe(we.paddingLeft)}),Ge=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),be=he(d),nt=he(h),H=he(p),ae=he(v),Ee=he(y),Ke=he(S);let tt=Ue.left,Be=Ue.top,ht=X-Ue.right,wt=j-Ue.bottom;for(const Ut of[be,Ke,H,nt,ae])Ut&&(Ut.top+Ut.bottom<j?Be=Math.max(Be,Ut.bottom):wt=Math.min(wt,Ut.top));return Ee&&Ee.top<wt&&Ee.bottom>Be&&((Ee.left-tt)*(wt-Be)>=(ht-tt)*(Ee.top-Be)?ht=Math.min(ht,Ee.left):wt=Ee.top),ht=Math.max(tt,ht),wt=Math.max(Be,wt),Object.freeze({width:X,height:j,shape:Ge==="upright"||Ge==="short"?Ge:"wide",touch:!S.hidden,inset:Ue,objective:be,meters:nt,counters:H,say:ae,actions:Ee,pause:Ke,free:Object.freeze({left:tt,top:Be,right:ht,bottom:wt})})},de={layout(){return G??(G=O())},onLayout(D){typeof D=="function"&&Ae.length<8&&Ae.push(D)},objective(D){d.textContent!==D&&(G=null),d.textContent=Wn(D),d.hidden=!D},meter(D,X,j){let he=W.get(D);if(j===null){he==null||he.row.remove(),W.delete(D),G=null;return}if(!he){G=null;const we=Fe("div",{class:"toki-meter-fill"}),fe=Fe("div",{class:"toki-meter"},[Fe("span",{text:Wn(X)}),Fe("div",{class:"toki-meter-track"},[we])]);h.append(fe),he={row:fe,fill:we},W.set(D,he)}he.fill.style.width=`${Math.round(Math.min(1,Math.max(0,j))*100)}%`},counter(D,X,j){let he=k.get(D);if(j===null){he==null||he.row.remove(),k.delete(D),G=null;return}if(!he){G=null;const we=Fe("strong"),fe=Fe("div",{class:"toki-counter"},[Fe("span",{text:Wn(X)}),we]);p.append(fe),he={row:fe,value:we},k.set(D,he)}he.value.textContent!==j&&((he.value.textContent||"").length!==j.length&&(G=null),he.value.textContent=Wn(j))},say(D,X=4){m.textContent=Wn(D),m.hidden=!D,G=null,window.clearTimeout(q),D&&(q=window.setTimeout(()=>{m.hidden=!0,G=null},X*1e3))},crosshair(D){M.hidden=!D},canvas:c},Me=()=>{var D;de.objective("");for(const X of[...W.keys()])de.meter(X,"",null);for(const X of[...k.keys()])de.counter(X,"",null);de.say(""),de.crosshair(!1),(D=c.getContext("2d"))==null||D.clearRect(0,0,c.width,c.height)};let xe=a?"preview":"title",se=!1,Q={title:"",reason:"",results:[],newBest:!1};const ge=(D,X)=>typeof D=="string"||typeof D=="number"?String(D).replace(/\s+/g," ").trim().slice(0,X):"",ve={renderer:w,audio:{ctx:$,out:C},hud:de,owns:D=>wC.has(D)&&Nn.owns(D),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(D,X){const j=document.createElement("canvas");return j.width=Math.max(1,Math.min(4096,Math.floor(D))),j.height=Math.max(1,Math.min(4096,Math.floor(X))),j},end(D){if(xe!=="playing")return;xe="ended",se=!!(D!=null&&D.won),$e.releaseAll(),ut();const X=Math.max(0,Math.floor(et.snapshot().score||0)),j=(Array.isArray(D==null?void 0:D.results)?D.results:[]).slice(0,6).map(we=>({label:ge(we==null?void 0:we.label,24),value:ge(we==null?void 0:we.value,24)})).filter(we=>we.label&&we.value),he=X>r;he&&(r=X,s()),Q={title:ge(D==null?void 0:D.title,40),reason:ge(D==null?void 0:D.reason,160),results:j,newBest:he},Nn.gameOver(X,se),ce("ended")},store:{get:D=>i[D],set(D,X){D.length>32||Object.keys(i).length>=16&&!(D in i)||(i[D]=typeof X=="string"?X.slice(0,120):X,s())}}};if(a){const D=(o.get("preview")||"").split(",").filter(Boolean);Nn.setOwnedForPreview(D),f.hidden=!0;const X=new oy;X.background=new lt(1645345),X.add(new by(14673663,2105898,1.1));const j=new rp(16777215,2.4);j.position.set(3,5,4),j.castShadow=!0,X.add(j);const he=new rp(10467327,1.2);he.position.set(-4,2,-3),X.add(he);const we=new me(new dr(1.6,48),new Je({color:2369070,roughness:.9}));we.rotation.x=-Math.PI/2,we.receiveShadow=!0,X.add(we);const fe=n.preview?n.preview(ve,D):new Nt,Ue=new cs().setFromObject(fe),Ge=Ue.getSize(new N),be=Ue.getCenter(new N),nt=1.5/Math.max(Ge.x,Ge.y,Ge.z,.001),H=new Nt;fe.position.sub(be),H.add(fe),H.scale.setScalar(nt),H.position.y=Ge.y*nt/2+.02,X.add(H);const ae=new ri(38,1,.1,50);ae.position.set(2.1,1.5,2.6),ae.lookAt(0,.7,0);const Ee=()=>{const Be=e.clientWidth||1,ht=e.clientHeight||1;w.setSize(Be,ht,!1),ae.aspect=Be/ht,ae.updateProjectionMatrix()};new ResizeObserver(Ee).observe(e),Ee();let Ke=0;const tt=Be=>{l||(H.rotation.y=Be*6e-4),w.info.reset(),w.render(X,ae),Ke+=1,Nn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ke,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,audioPeak:0,camera:[ae.position.x,ae.position.y,ae.position.z],yaw:0,pitch:0,device:"keyboard"}),Ke===3&&Nn.ready(),window.requestAnimationFrame(tt)};window.requestAnimationFrame(tt);return}const Oe=xC.filter(D=>typeof n.actions[D]=="string"),$e=new MC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{xe==="playing"?Bt():xe==="paused"&&ct==="pause"&&Ht()},onTouch:()=>{gt=!0,Ce()},onStick:D=>{_.hidden=!D,D&&(_.style.left=`${D.x}px`,_.style.top=`${D.y}px`,_.firstElementChild.style.transform=`translate(${D.dx}px, ${D.dy}px)`)}});for(const D of Oe){const X=Fe("button",{type:"button",class:`toki-touch toki-touch-${D}`,text:Wn(n.actions[D])}),j=he=>we=>{we.preventDefault(),$e.setTouchAction(D,he)};X.addEventListener("pointerdown",j(!0));for(const he of["pointerup","pointercancel","pointerleave"])X.addEventListener(he,j(!1));y.append(X)}let qe=!1;const _t=()=>{var D;if($e.device==="keyboard")try{const X=u.requestPointerLock();(D=X==null?void 0:X.catch)==null||D.call(X,()=>{})}catch{}},ut=()=>{document.pointerLockElement&&document.exitPointerLock(),qe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?qe=!0:qe&&xe==="playing"&&(qe=!1,Bt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&xe==="playing"&&Bt()}),u.addEventListener("pointerdown",D=>{window.focus(),xe==="playing"&&D.pointerType==="mouse"&&_t()});const et=n.setup(ve),ot={};for(const D of n.options||[])ot[D.id]=((ne=D.choices[0])==null?void 0:ne.id)??"";let kt=0,At=0;const zt=()=>{Me(),$e.releaseAll(),et.start({...ot}),kt=0,At=0,Y=0,xe="playing",ce(null),$.resume(),Nn.gameplayStart(),_t(),I=!1,R=0},Bt=()=>{xe==="playing"&&(xe="paused",$e.releaseAll(),ut(),$.suspend(),ce("pause"))},Ht=()=>{xe==="paused"&&(xe="playing",ce(null),$.resume(),_t())},z=()=>{Me(),xe="title",$.resume(),ce("title")};Nn.onPause(()=>Bt()),Nn.onContinue(()=>{xe!=="ended"||se||!Sv||!et.resume||($e.releaseAll(),et.resume(),xe="playing",ce(null),$.resume())}),window.addEventListener("keydown",D=>{D.code!=="Enter"||D.repeat||ct!=="title"&&ct!=="ended"&&ct!=="pause"||(D.preventDefault(),ct==="pause"?Ht():zt())});const Lt=D=>{var X;D&&(window.parent===window||(X=navigator.userActivation)!=null&&X.hasBeenActive)&&D.focus({preventScroll:!0})};let ct=null,gt=!1;function Ce(){const D=gt&&ct===null;y.hidden===D&&(G=null,ie=!0),y.hidden=!D,S.hidden=!D}let rt="title";const De=(D,X,j,he=!1)=>Fe("button",{id:D,type:"button",class:he?"toki-button toki-primary":"toki-button",text:X,onclick:j}),Ze=(D,X,j,he)=>Fe("div",{class:"toki-field"},[Fe("span",{class:"toki-label",text:D}),Fe("div",{class:"toki-segmented",role:"group","aria-label":D},X.map(we=>Fe("button",{type:"button",class:"toki-segment","aria-pressed":String(j()===we.id),text:we.label,onclick:()=>{he(we.id),ce(ct)}})))]),b=(D,X,j,he,we,fe)=>{const Ue=Fe("input",{type:"range",min:X,max:j,step:he,value:we,"aria-label":D,oninput:()=>{fe(Number(Ue.value)),s()}});return Fe("label",{class:"toki-field"},[Fe("span",{class:"toki-label",text:D}),Ue])},E=(D,X,j)=>{const he=Fe("input",{type:"checkbox","aria-label":D,oninput:()=>{j(he.checked),s()}});return he.checked=X,Fe("label",{class:"toki-field toki-toggle"},[Fe("span",{class:"toki-label",text:D}),he])},K=()=>Lm.length>0&&Nn.hasStore()?De("toki-store","Store",()=>Nn.openStore()):null;function ce(D){if(ct=D,Ce(),A.hidden=D===null,A.dataset.screen=D??"",f.hidden=xe!=="playing"&&xe!=="paused",G=null,D===null){A.replaceChildren(),Lt(u);return}let X;if(D==="title")X=Fe("div",{class:"toki-panel toki-title"},[Fe("h1",{text:Wn(n.title)}),Fe("p",{class:"toki-tagline",text:Wn(n.tagline)}),Fe("p",{class:"toki-briefing",text:Wn(n.briefing)}),...(n.options||[]).map(j=>Ze(Wn(j.label),j.choices.map(he=>({id:he.id,label:Wn(he.label)})),()=>ot[j.id],he=>{ot[j.id]=he})),Fe("div",{class:"toki-row"},[De("toki-play","Play",zt,!0),K(),De("toki-settings","Settings",()=>{rt="title",ce("settings")}),De("toki-controls","Controls",()=>{rt="title",ce("controls")})])]);else if(D==="pause")X=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Paused"}),Fe("div",{class:"toki-column"},[De("toki-resume","Resume",Ht,!0),K(),De("toki-settings","Settings",()=>{rt="pause",ce("settings")}),De("toki-controls","Controls",()=>{rt="pause",ce("controls")}),De("toki-restart","Restart",zt),De("toki-title","Quit to title",z)])]);else if(D==="ended"){const j=Math.max(0,Math.floor(et.snapshot().score||0)),he=we=>we.toLocaleString("en-US");X=Fe("div",{class:`toki-panel toki-ended ${se?"toki-won":"toki-lost"}`},[Fe("p",{class:"toki-tagline",text:se?"Run complete":"Run over"}),Fe("h2",{text:Wn(Q.title)||(se?"You made it":"Not this time")}),Q.reason?Fe("p",{class:"toki-briefing",text:Wn(Q.reason)}):null,Fe("div",{class:"toki-scoreline"},[Fe("div",{class:"toki-score"},[Fe("span",{class:"toki-label",text:"Score"}),Fe("strong",{text:he(j)})]),Fe("div",{class:"toki-score toki-best"},[Fe("span",{class:"toki-label",text:Q.newBest?"New best":"Best"}),Fe("strong",{text:he(Math.max(r,j))})])]),Q.results.length?Fe("dl",{class:"toki-results"},Q.results.flatMap(we=>[Fe("dt",{text:Wn(we.label)}),Fe("dd",{text:Wn(we.value)})])):null,Fe("div",{class:"toki-row"},[De("toki-again","Play again",zt,!0),!se&&Sv&&et.resume&&Nn.hasContinue()?De("toki-continue","Continue",()=>Nn.offerContinue()):null,K(),De("toki-title","Title",z)])])}else if(D==="settings")X=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Settings"}),b("Volume",0,1,.05,t.volume,j=>{t.volume=j,C.gain.value=j}),b("Look sensitivity",.2,3,.1,t.sensitivity,j=>{t.sensitivity=j}),E("Invert look up and down",t.invertY,j=>{t.invertY=j}),Ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,j=>{t.quality=j,w.shadowMap.enabled=j!=="low",L=1,I=!1,R=0,B(),s()}),E("Reduce motion",t.reducedMotion,j=>{t.reducedMotion=j}),Fe("div",{class:"toki-row"},[De("toki-back","Back",()=>ce(rt),!0)])]);else{const j=[["Move",_v[0][1],"Left stick"],["Look",_v[1][1],"Right stick"],...Oe.map(he=>[n.actions[he],yv[he].keyboard,yv[he].controller]),["Pause","Esc or P","Start"]];X=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Controls"}),Fe("table",{class:"toki-table"},[Fe("thead",{},[Fe("tr",{},[Fe("th",{text:""}),Fe("th",{text:"Keyboard and mouse"}),Fe("th",{text:"Controller"})])]),Fe("tbody",{},j.map(([he,we,fe])=>Fe("tr",{},[Fe("th",{text:he}),Fe("td",{text:we}),Fe("td",{text:fe})])))]),Fe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Fe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Fe("div",{class:"toki-row"},[De("toki-back","Back",()=>ce(rt),!0)])])}A.replaceChildren(X),A.scrollTop=0,Lt(X.querySelector(".toki-primary"))}const ue=()=>{var j;const D=e.clientWidth||1,X=e.clientHeight||1;B(),w.setSize(D,X,!1),et.camera.aspect=D/X,et.camera.updateProjectionMatrix(),c.width=D,c.height=X,G=null,ie=!0,(j=et.resize)==null||j.call(et,D,X)};new ResizeObserver(ue).observe(e),ue();const _e=new N,Se=new N,re=[];let oe=performance.now(),ye=0,P=0;const le=D=>{var be;const X=(D-oe)/1e3;oe=D;const j=Math.min(Math.max(X,0),1/20);if(P+=1,ie){ie=!1;const nt=de.layout();for(const H of Ae)H(nt)}xe==="playing"?($e.beginFrame(j),et.update(j,$e),kt+=1,At+=j):(xe==="title"||xe==="ended")&&((be=et.idle)==null||be.call(et,j)),w.info.reset(),et.render?et.render(w):w.render(et.scene,et.camera);const he=X>.25;xe!=="paused"&&!he&&(re.push(X),re.length>90&&re.shift());const we=re.reduce((nt,H)=>nt+H,0)/Math.max(1,re.length),fe=we>0?1/we:0;if(P%6===0&&$.state==="running"){U.getFloatTimeDomainData(Z);let nt=0;for(let H=0;H<Z.length;H+=1)nt+=Z[H]*Z[H];Y=Math.max(Y,Math.sqrt(nt/Z.length))}if(he)ye=0;else if(xe!=="paused"&&re.length>=45&&!I){if(R>0)fe<R*1.1&&(I=!0,L=1,B(),re.length=0),R=0,ye=0;else if(ye=fe<50?ye+X:0,ye>1.5&&L>.5){const nt=L===1;nt&&(R=fe),L=Math.max(.5,L*(nt?.7:.85)),B(),ye=0,re.length=0}}const Ue=et.snapshot();et.camera.getWorldPosition(Se),et.camera.getWorldDirection(_e);const Ge={phase:xe,score:Math.max(0,Math.floor(Ue.score||0)),progress:Math.min(1,Math.max(0,Ue.progress||0)),health:Math.min(1,Math.max(0,Ue.health??1)),stats:Ue.stats||{},tick:kt,runSeconds:At,fps:fe,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,audioPeak:Y,camera:[Se.x,Se.y,Se.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:$e.device};Nn.report(Ge),P===2&&Nn.ready(),window.requestAnimationFrame(le)};ce("title"),window.requestAnimationFrame(le)}function bC(){const n=Aa.useRef(null),e=Aa.useRef(!1);return Aa.useEffect(()=>{e.current||!n.current||(e.current=!0,AC(vC,n.current))},[]),Dv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}z_(document.getElementById("root")).render(Dv.jsx(bC,{}));
