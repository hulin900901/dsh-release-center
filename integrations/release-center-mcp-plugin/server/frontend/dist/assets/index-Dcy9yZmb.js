(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function t(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=t(a);fetch(a.href,i)}})();function nu(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Wl={exports:{}},_={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $t=Symbol.for("react.element"),tu=Symbol.for("react.portal"),ru=Symbol.for("react.fragment"),au=Symbol.for("react.strict_mode"),iu=Symbol.for("react.profiler"),su=Symbol.for("react.provider"),lu=Symbol.for("react.context"),ou=Symbol.for("react.forward_ref"),cu=Symbol.for("react.suspense"),uu=Symbol.for("react.memo"),du=Symbol.for("react.lazy"),Es=Symbol.iterator;function pu(e){return e===null||typeof e!="object"?null:(e=Es&&e[Es]||e["@@iterator"],typeof e=="function"?e:null)}var Ul={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hl=Object.assign,Gl={};function rt(e,n,t){this.props=e,this.context=n,this.refs=Gl,this.updater=t||Ul}rt.prototype.isReactComponent={};rt.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};rt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Vl(){}Vl.prototype=rt.prototype;function Fi(e,n,t){this.props=e,this.context=n,this.refs=Gl,this.updater=t||Ul}var Li=Fi.prototype=new Vl;Li.constructor=Fi;Hl(Li,rt.prototype);Li.isPureReactComponent=!0;var Ms=Array.isArray,$l=Object.prototype.hasOwnProperty,Ai={current:null},Ql={key:!0,ref:!0,__self:!0,__source:!0};function Kl(e,n,t){var r,a={},i=null,s=null;if(n!=null)for(r in n.ref!==void 0&&(s=n.ref),n.key!==void 0&&(i=""+n.key),n)$l.call(n,r)&&!Ql.hasOwnProperty(r)&&(a[r]=n[r]);var l=arguments.length-2;if(l===1)a.children=t;else if(1<l){for(var o=Array(l),u=0;u<l;u++)o[u]=arguments[u+2];a.children=o}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:$t,type:e,key:i,ref:s,props:a,_owner:Ai.current}}function fu(e,n){return{$$typeof:$t,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Oi(e){return typeof e=="object"&&e!==null&&e.$$typeof===$t}function hu(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Ps=/\/+/g;function ga(e,n){return typeof e=="object"&&e!==null&&e.key!=null?hu(""+e.key):n.toString(36)}function gr(e,n,t,r,a){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case $t:case tu:s=!0}}if(s)return s=e,a=a(s),e=r===""?"."+ga(s,0):r,Ms(a)?(t="",e!=null&&(t=e.replace(Ps,"$&/")+"/"),gr(a,n,t,"",function(u){return u})):a!=null&&(Oi(a)&&(a=fu(a,t+(!a.key||s&&s.key===a.key?"":(""+a.key).replace(Ps,"$&/")+"/")+e)),n.push(a)),1;if(s=0,r=r===""?".":r+":",Ms(e))for(var l=0;l<e.length;l++){i=e[l];var o=r+ga(i,l);s+=gr(i,n,t,o,a)}else if(o=pu(e),typeof o=="function")for(e=o.call(e),l=0;!(i=e.next()).done;)i=i.value,o=r+ga(i,l++),s+=gr(i,n,t,o,a);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return s}function Zt(e,n,t){if(e==null)return e;var r=[],a=0;return gr(e,r,"","",function(i){return n.call(t,i,a++)}),r}function mu(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},vr={transition:null},gu={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:vr,ReactCurrentOwner:Ai};function Yl(){throw Error("act(...) is not supported in production builds of React.")}_.Children={map:Zt,forEach:function(e,n,t){Zt(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Zt(e,function(){n++}),n},toArray:function(e){return Zt(e,function(n){return n})||[]},only:function(e){if(!Oi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};_.Component=rt;_.Fragment=ru;_.Profiler=iu;_.PureComponent=Fi;_.StrictMode=au;_.Suspense=cu;_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gu;_.act=Yl;_.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Hl({},e.props),a=e.key,i=e.ref,s=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,s=Ai.current),n.key!==void 0&&(a=""+n.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(o in n)$l.call(n,o)&&!Ql.hasOwnProperty(o)&&(r[o]=n[o]===void 0&&l!==void 0?l[o]:n[o])}var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){l=Array(o);for(var u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}return{$$typeof:$t,type:e.type,key:a,ref:i,props:r,_owner:s}};_.createContext=function(e){return e={$$typeof:lu,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:su,_context:e},e.Consumer=e};_.createElement=Kl;_.createFactory=function(e){var n=Kl.bind(null,e);return n.type=e,n};_.createRef=function(){return{current:null}};_.forwardRef=function(e){return{$$typeof:ou,render:e}};_.isValidElement=Oi;_.lazy=function(e){return{$$typeof:du,_payload:{_status:-1,_result:e},_init:mu}};_.memo=function(e,n){return{$$typeof:uu,type:e,compare:n===void 0?null:n}};_.startTransition=function(e){var n=vr.transition;vr.transition={};try{e()}finally{vr.transition=n}};_.unstable_act=Yl;_.useCallback=function(e,n){return se.current.useCallback(e,n)};_.useContext=function(e){return se.current.useContext(e)};_.useDebugValue=function(){};_.useDeferredValue=function(e){return se.current.useDeferredValue(e)};_.useEffect=function(e,n){return se.current.useEffect(e,n)};_.useId=function(){return se.current.useId()};_.useImperativeHandle=function(e,n,t){return se.current.useImperativeHandle(e,n,t)};_.useInsertionEffect=function(e,n){return se.current.useInsertionEffect(e,n)};_.useLayoutEffect=function(e,n){return se.current.useLayoutEffect(e,n)};_.useMemo=function(e,n){return se.current.useMemo(e,n)};_.useReducer=function(e,n,t){return se.current.useReducer(e,n,t)};_.useRef=function(e){return se.current.useRef(e)};_.useState=function(e){return se.current.useState(e)};_.useSyncExternalStore=function(e,n,t){return se.current.useSyncExternalStore(e,n,t)};_.useTransition=function(){return se.current.useTransition()};_.version="18.3.1";Wl.exports=_;var Xl=Wl.exports;const Ds=nu(Xl);var Jl={exports:{}},ve={},ql={exports:{}},Zl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(R,T){var B=R.length;R.push(T);e:for(;0<B;){var H=B-1>>>1,K=R[H];if(0<a(K,T))R[H]=T,R[B]=K,B=H;else break e}}function t(R){return R.length===0?null:R[0]}function r(R){if(R.length===0)return null;var T=R[0],B=R.pop();if(B!==T){R[0]=B;e:for(var H=0,K=R.length,Jt=K>>>1;H<Jt;){var mn=2*(H+1)-1,ma=R[mn],gn=mn+1,qt=R[gn];if(0>a(ma,B))gn<K&&0>a(qt,ma)?(R[H]=qt,R[gn]=B,H=gn):(R[H]=ma,R[mn]=B,H=mn);else if(gn<K&&0>a(qt,B))R[H]=qt,R[gn]=B,H=gn;else break e}}return T}function a(R,T){var B=R.sortIndex-T.sortIndex;return B!==0?B:R.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,l=s.now();e.unstable_now=function(){return s.now()-l}}var o=[],u=[],m=1,h=null,f=3,y=!1,b=!1,w=!1,F=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(R){for(var T=t(u);T!==null;){if(T.callback===null)r(u);else if(T.startTime<=R)r(u),T.sortIndex=T.expirationTime,n(o,T);else break;T=t(u)}}function g(R){if(w=!1,p(R),!b)if(t(o)!==null)b=!0,fa(k);else{var T=t(u);T!==null&&ha(g,T.startTime-R)}}function k(R,T){b=!1,w&&(w=!1,d(N),N=-1),y=!0;var B=f;try{for(p(T),h=t(o);h!==null&&(!(h.expirationTime>T)||R&&!Ce());){var H=h.callback;if(typeof H=="function"){h.callback=null,f=h.priorityLevel;var K=H(h.expirationTime<=T);T=e.unstable_now(),typeof K=="function"?h.callback=K:h===t(o)&&r(o),p(T)}else r(o);h=t(o)}if(h!==null)var Jt=!0;else{var mn=t(u);mn!==null&&ha(g,mn.startTime-T),Jt=!1}return Jt}finally{h=null,f=B,y=!1}}var S=!1,C=null,N=-1,U=5,z=-1;function Ce(){return!(e.unstable_now()-z<U)}function st(){if(C!==null){var R=e.unstable_now();z=R;var T=!0;try{T=C(!0,R)}finally{T?lt():(S=!1,C=null)}}else S=!1}var lt;if(typeof c=="function")lt=function(){c(st)};else if(typeof MessageChannel<"u"){var zs=new MessageChannel,eu=zs.port2;zs.port1.onmessage=st,lt=function(){eu.postMessage(null)}}else lt=function(){F(st,0)};function fa(R){C=R,S||(S=!0,lt())}function ha(R,T){N=F(function(){R(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){b||y||(b=!0,fa(k))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return t(o)},e.unstable_next=function(R){switch(f){case 1:case 2:case 3:var T=3;break;default:T=f}var B=f;f=T;try{return R()}finally{f=B}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,T){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var B=f;f=R;try{return T()}finally{f=B}},e.unstable_scheduleCallback=function(R,T,B){var H=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?H+B:H):B=H,R){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=B+K,R={id:m++,callback:T,priorityLevel:R,startTime:B,expirationTime:K,sortIndex:-1},B>H?(R.sortIndex=B,n(u,R),t(o)===null&&R===t(u)&&(w?(d(N),N=-1):w=!0,ha(g,B-H))):(R.sortIndex=K,n(o,R),b||y||(b=!0,fa(k))),R},e.unstable_shouldYield=Ce,e.unstable_wrapCallback=function(R){var T=f;return function(){var B=f;f=T;try{return R.apply(this,arguments)}finally{f=B}}}})(Zl);ql.exports=Zl;var vu=ql.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yu=Xl,ge=vu;function v(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var eo=new Set,_t={};function _n(e,n){Xn(e,n),Xn(e+"Capture",n)}function Xn(e,n){for(_t[e]=n,e=0;e<n.length;e++)eo.add(n[e])}var He=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ha=Object.prototype.hasOwnProperty,bu=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Is={},Fs={};function wu(e){return Ha.call(Fs,e)?!0:Ha.call(Is,e)?!1:bu.test(e)?Fs[e]=!0:(Is[e]=!0,!1)}function xu(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ku(e,n,t,r){if(n===null||typeof n>"u"||xu(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function le(e,n,t,r,a,i,s){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=s}var Z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Z[e]=new le(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];Z[n]=new le(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Z[e]=new le(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Z[e]=new le(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Z[e]=new le(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Z[e]=new le(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Z[e]=new le(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Z[e]=new le(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Z[e]=new le(e,5,!1,e.toLowerCase(),null,!1,!1)});var ji=/[\-:]([a-z])/g;function Wi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(ji,Wi);Z[n]=new le(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(ji,Wi);Z[n]=new le(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(ji,Wi);Z[n]=new le(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Z[e]=new le(e,1,!1,e.toLowerCase(),null,!1,!1)});Z.xlinkHref=new le("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Z[e]=new le(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ui(e,n,t,r){var a=Z.hasOwnProperty(n)?Z[n]:null;(a!==null?a.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ku(n,t,a,r)&&(t=null),r||a===null?wu(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):a.mustUseProperty?e[a.propertyName]=t===null?a.type===3?!1:"":t:(n=a.attributeName,r=a.attributeNamespace,t===null?e.removeAttribute(n):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Qe=yu.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,er=Symbol.for("react.element"),Mn=Symbol.for("react.portal"),Pn=Symbol.for("react.fragment"),Hi=Symbol.for("react.strict_mode"),Ga=Symbol.for("react.profiler"),no=Symbol.for("react.provider"),to=Symbol.for("react.context"),Gi=Symbol.for("react.forward_ref"),Va=Symbol.for("react.suspense"),$a=Symbol.for("react.suspense_list"),Vi=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),ro=Symbol.for("react.offscreen"),Ls=Symbol.iterator;function ot(e){return e===null||typeof e!="object"?null:(e=Ls&&e[Ls]||e["@@iterator"],typeof e=="function"?e:null)}var j=Object.assign,va;function gt(e){if(va===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);va=n&&n[1]||""}return`
`+va+e}var ya=!1;function ba(e,n){if(!e||ya)return"";ya=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(u){var r=u}Reflect.construct(e,[],n)}else{try{n.call()}catch(u){r=u}e.call(n.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),i=r.stack.split(`
`),s=a.length-1,l=i.length-1;1<=s&&0<=l&&a[s]!==i[l];)l--;for(;1<=s&&0<=l;s--,l--)if(a[s]!==i[l]){if(s!==1||l!==1)do if(s--,l--,0>l||a[s]!==i[l]){var o=`
`+a[s].replace(" at new "," at ");return e.displayName&&o.includes("<anonymous>")&&(o=o.replace("<anonymous>",e.displayName)),o}while(1<=s&&0<=l);break}}}finally{ya=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?gt(e):""}function Ru(e){switch(e.tag){case 5:return gt(e.type);case 16:return gt("Lazy");case 13:return gt("Suspense");case 19:return gt("SuspenseList");case 0:case 2:case 15:return e=ba(e.type,!1),e;case 11:return e=ba(e.type.render,!1),e;case 1:return e=ba(e.type,!0),e;default:return""}}function Qa(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Pn:return"Fragment";case Mn:return"Portal";case Ga:return"Profiler";case Hi:return"StrictMode";case Va:return"Suspense";case $a:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case to:return(e.displayName||"Context")+".Consumer";case no:return(e._context.displayName||"Context")+".Provider";case Gi:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vi:return n=e.displayName||null,n!==null?n:Qa(e.type)||"Memo";case Ye:n=e._payload,e=e._init;try{return Qa(e(n))}catch{}}return null}function Su(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Qa(n);case 8:return n===Hi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function un(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ao(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Cu(e){var n=ao(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return a.call(this)},set:function(s){r=""+s,i.call(this,s)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function nr(e){e._valueTracker||(e._valueTracker=Cu(e))}function io(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ao(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Br(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ka(e,n){var t=n.checked;return j({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function As(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=un(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function so(e,n){n=n.checked,n!=null&&Ui(e,"checked",n,!1)}function Ya(e,n){so(e,n);var t=un(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Xa(e,n.type,t):n.hasOwnProperty("defaultValue")&&Xa(e,n.type,un(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Os(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Xa(e,n,t){(n!=="number"||Br(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var vt=Array.isArray;function Gn(e,n,t,r){if(e=e.options,n){n={};for(var a=0;a<t.length;a++)n["$"+t[a]]=!0;for(t=0;t<e.length;t++)a=n.hasOwnProperty("$"+e[t].value),e[t].selected!==a&&(e[t].selected=a),a&&r&&(e[t].defaultSelected=!0)}else{for(t=""+un(t),n=null,a=0;a<e.length;a++){if(e[a].value===t){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}n!==null||e[a].disabled||(n=e[a])}n!==null&&(n.selected=!0)}}function Ja(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(v(91));return j({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function js(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(v(92));if(vt(t)){if(1<t.length)throw Error(v(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:un(t)}}function lo(e,n){var t=un(n.value),r=un(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Ws(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function oo(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qa(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?oo(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var tr,co=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,a){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,a)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(tr=tr||document.createElement("div"),tr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=tr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function zt(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var wt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Nu=["Webkit","ms","Moz","O"];Object.keys(wt).forEach(function(e){Nu.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),wt[n]=wt[e]})});function uo(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||wt.hasOwnProperty(e)&&wt[e]?(""+n).trim():n+"px"}function po(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,a=uo(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,a):e[t]=a}}var Tu=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Za(e,n){if(n){if(Tu[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(v(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(v(61))}if(n.style!=null&&typeof n.style!="object")throw Error(v(62))}}function ei(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ni=null;function $i(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ti=null,Vn=null,$n=null;function Us(e){if(e=Yt(e)){if(typeof ti!="function")throw Error(v(280));var n=e.stateNode;n&&(n=ta(n),ti(e.stateNode,e.type,n))}}function fo(e){Vn?$n?$n.push(e):$n=[e]:Vn=e}function ho(){if(Vn){var e=Vn,n=$n;if($n=Vn=null,Us(e),n)for(e=0;e<n.length;e++)Us(n[e])}}function mo(e,n){return e(n)}function go(){}var wa=!1;function vo(e,n,t){if(wa)return e(n,t);wa=!0;try{return mo(e,n,t)}finally{wa=!1,(Vn!==null||$n!==null)&&(go(),ho())}}function Et(e,n){var t=e.stateNode;if(t===null)return null;var r=ta(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(v(231,n,typeof t));return t}var ri=!1;if(He)try{var ct={};Object.defineProperty(ct,"passive",{get:function(){ri=!0}}),window.addEventListener("test",ct,ct),window.removeEventListener("test",ct,ct)}catch{ri=!1}function Bu(e,n,t,r,a,i,s,l,o){var u=Array.prototype.slice.call(arguments,3);try{n.apply(t,u)}catch(m){this.onError(m)}}var xt=!1,_r=null,zr=!1,ai=null,_u={onError:function(e){xt=!0,_r=e}};function zu(e,n,t,r,a,i,s,l,o){xt=!1,_r=null,Bu.apply(_u,arguments)}function Eu(e,n,t,r,a,i,s,l,o){if(zu.apply(this,arguments),xt){if(xt){var u=_r;xt=!1,_r=null}else throw Error(v(198));zr||(zr=!0,ai=u)}}function zn(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function yo(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Hs(e){if(zn(e)!==e)throw Error(v(188))}function Mu(e){var n=e.alternate;if(!n){if(n=zn(e),n===null)throw Error(v(188));return n!==e?null:e}for(var t=e,r=n;;){var a=t.return;if(a===null)break;var i=a.alternate;if(i===null){if(r=a.return,r!==null){t=r;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===t)return Hs(a),e;if(i===r)return Hs(a),n;i=i.sibling}throw Error(v(188))}if(t.return!==r.return)t=a,r=i;else{for(var s=!1,l=a.child;l;){if(l===t){s=!0,t=a,r=i;break}if(l===r){s=!0,r=a,t=i;break}l=l.sibling}if(!s){for(l=i.child;l;){if(l===t){s=!0,t=i,r=a;break}if(l===r){s=!0,r=i,t=a;break}l=l.sibling}if(!s)throw Error(v(189))}}if(t.alternate!==r)throw Error(v(190))}if(t.tag!==3)throw Error(v(188));return t.stateNode.current===t?e:n}function bo(e){return e=Mu(e),e!==null?wo(e):null}function wo(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=wo(e);if(n!==null)return n;e=e.sibling}return null}var xo=ge.unstable_scheduleCallback,Gs=ge.unstable_cancelCallback,Pu=ge.unstable_shouldYield,Du=ge.unstable_requestPaint,G=ge.unstable_now,Iu=ge.unstable_getCurrentPriorityLevel,Qi=ge.unstable_ImmediatePriority,ko=ge.unstable_UserBlockingPriority,Er=ge.unstable_NormalPriority,Fu=ge.unstable_LowPriority,Ro=ge.unstable_IdlePriority,qr=null,Fe=null;function Lu(e){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(qr,e,void 0,(e.current.flags&128)===128)}catch{}}var ze=Math.clz32?Math.clz32:ju,Au=Math.log,Ou=Math.LN2;function ju(e){return e>>>=0,e===0?32:31-(Au(e)/Ou|0)|0}var rr=64,ar=4194304;function yt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Mr(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,a=e.suspendedLanes,i=e.pingedLanes,s=t&268435455;if(s!==0){var l=s&~a;l!==0?r=yt(l):(i&=s,i!==0&&(r=yt(i)))}else s=t&~a,s!==0?r=yt(s):i!==0&&(r=yt(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&a)&&(a=r&-r,i=n&-n,a>=i||a===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-ze(n),a=1<<t,r|=e[t],n&=~a;return r}function Wu(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Uu(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-ze(i),l=1<<s,o=a[s];o===-1?(!(l&t)||l&r)&&(a[s]=Wu(l,n)):o<=n&&(e.expiredLanes|=l),i&=~l}}function ii(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function So(){var e=rr;return rr<<=1,!(rr&4194240)&&(rr=64),e}function xa(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Qt(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-ze(n),e[n]=t}function Hu(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var a=31-ze(t),i=1<<a;n[a]=0,r[a]=-1,e[a]=-1,t&=~i}}function Ki(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-ze(t),a=1<<r;a&n|e[r]&n&&(e[r]|=n),t&=~a}}var M=0;function Co(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var No,Yi,To,Bo,_o,si=!1,ir=[],nn=null,tn=null,rn=null,Mt=new Map,Pt=new Map,Je=[],Gu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vs(e,n){switch(e){case"focusin":case"focusout":nn=null;break;case"dragenter":case"dragleave":tn=null;break;case"mouseover":case"mouseout":rn=null;break;case"pointerover":case"pointerout":Mt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pt.delete(n.pointerId)}}function ut(e,n,t,r,a,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[a]},n!==null&&(n=Yt(n),n!==null&&Yi(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,a!==null&&n.indexOf(a)===-1&&n.push(a),e)}function Vu(e,n,t,r,a){switch(n){case"focusin":return nn=ut(nn,e,n,t,r,a),!0;case"dragenter":return tn=ut(tn,e,n,t,r,a),!0;case"mouseover":return rn=ut(rn,e,n,t,r,a),!0;case"pointerover":var i=a.pointerId;return Mt.set(i,ut(Mt.get(i)||null,e,n,t,r,a)),!0;case"gotpointercapture":return i=a.pointerId,Pt.set(i,ut(Pt.get(i)||null,e,n,t,r,a)),!0}return!1}function zo(e){var n=bn(e.target);if(n!==null){var t=zn(n);if(t!==null){if(n=t.tag,n===13){if(n=yo(t),n!==null){e.blockedOn=n,_o(e.priority,function(){To(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function yr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=li(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);ni=r,t.target.dispatchEvent(r),ni=null}else return n=Yt(t),n!==null&&Yi(n),e.blockedOn=t,!1;n.shift()}return!0}function $s(e,n,t){yr(e)&&t.delete(n)}function $u(){si=!1,nn!==null&&yr(nn)&&(nn=null),tn!==null&&yr(tn)&&(tn=null),rn!==null&&yr(rn)&&(rn=null),Mt.forEach($s),Pt.forEach($s)}function dt(e,n){e.blockedOn===n&&(e.blockedOn=null,si||(si=!0,ge.unstable_scheduleCallback(ge.unstable_NormalPriority,$u)))}function Dt(e){function n(a){return dt(a,e)}if(0<ir.length){dt(ir[0],e);for(var t=1;t<ir.length;t++){var r=ir[t];r.blockedOn===e&&(r.blockedOn=null)}}for(nn!==null&&dt(nn,e),tn!==null&&dt(tn,e),rn!==null&&dt(rn,e),Mt.forEach(n),Pt.forEach(n),t=0;t<Je.length;t++)r=Je[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Je.length&&(t=Je[0],t.blockedOn===null);)zo(t),t.blockedOn===null&&Je.shift()}var Qn=Qe.ReactCurrentBatchConfig,Pr=!0;function Qu(e,n,t,r){var a=M,i=Qn.transition;Qn.transition=null;try{M=1,Xi(e,n,t,r)}finally{M=a,Qn.transition=i}}function Ku(e,n,t,r){var a=M,i=Qn.transition;Qn.transition=null;try{M=4,Xi(e,n,t,r)}finally{M=a,Qn.transition=i}}function Xi(e,n,t,r){if(Pr){var a=li(e,n,t,r);if(a===null)Ea(e,n,r,Dr,t),Vs(e,r);else if(Vu(a,e,n,t,r))r.stopPropagation();else if(Vs(e,r),n&4&&-1<Gu.indexOf(e)){for(;a!==null;){var i=Yt(a);if(i!==null&&No(i),i=li(e,n,t,r),i===null&&Ea(e,n,r,Dr,t),i===a)break;a=i}a!==null&&r.stopPropagation()}else Ea(e,n,r,null,t)}}var Dr=null;function li(e,n,t,r){if(Dr=null,e=$i(r),e=bn(e),e!==null)if(n=zn(e),n===null)e=null;else if(t=n.tag,t===13){if(e=yo(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Dr=e,null}function Eo(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Iu()){case Qi:return 1;case ko:return 4;case Er:case Fu:return 16;case Ro:return 536870912;default:return 16}default:return 16}}var Ze=null,Ji=null,br=null;function Mo(){if(br)return br;var e,n=Ji,t=n.length,r,a="value"in Ze?Ze.value:Ze.textContent,i=a.length;for(e=0;e<t&&n[e]===a[e];e++);var s=t-e;for(r=1;r<=s&&n[t-r]===a[i-r];r++);return br=a.slice(e,1<r?1-r:void 0)}function wr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function sr(){return!0}function Qs(){return!1}function ye(e){function n(t,r,a,i,s){this._reactName=t,this._targetInst=a,this.type=r,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(t=e[l],this[l]=t?t(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?sr:Qs,this.isPropagationStopped=Qs,this}return j(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=sr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=sr)},persist:function(){},isPersistent:sr}),n}var at={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qi=ye(at),Kt=j({},at,{view:0,detail:0}),Yu=ye(Kt),ka,Ra,pt,Zr=j({},Kt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==pt&&(pt&&e.type==="mousemove"?(ka=e.screenX-pt.screenX,Ra=e.screenY-pt.screenY):Ra=ka=0,pt=e),ka)},movementY:function(e){return"movementY"in e?e.movementY:Ra}}),Ks=ye(Zr),Xu=j({},Zr,{dataTransfer:0}),Ju=ye(Xu),qu=j({},Kt,{relatedTarget:0}),Sa=ye(qu),Zu=j({},at,{animationName:0,elapsedTime:0,pseudoElement:0}),ed=ye(Zu),nd=j({},at,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),td=ye(nd),rd=j({},at,{data:0}),Ys=ye(rd),ad={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},id={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},sd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ld(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=sd[e])?!!n[e]:!1}function Zi(){return ld}var od=j({},Kt,{key:function(e){if(e.key){var n=ad[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=wr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?id[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zi,charCode:function(e){return e.type==="keypress"?wr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cd=ye(od),ud=j({},Zr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xs=ye(ud),dd=j({},Kt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zi}),pd=ye(dd),fd=j({},at,{propertyName:0,elapsedTime:0,pseudoElement:0}),hd=ye(fd),md=j({},Zr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gd=ye(md),vd=[9,13,27,32],es=He&&"CompositionEvent"in window,kt=null;He&&"documentMode"in document&&(kt=document.documentMode);var yd=He&&"TextEvent"in window&&!kt,Po=He&&(!es||kt&&8<kt&&11>=kt),Js=" ",qs=!1;function Do(e,n){switch(e){case"keyup":return vd.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Io(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dn=!1;function bd(e,n){switch(e){case"compositionend":return Io(n);case"keypress":return n.which!==32?null:(qs=!0,Js);case"textInput":return e=n.data,e===Js&&qs?null:e;default:return null}}function wd(e,n){if(Dn)return e==="compositionend"||!es&&Do(e,n)?(e=Mo(),br=Ji=Ze=null,Dn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Po&&n.locale!=="ko"?null:n.data;default:return null}}var xd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!xd[e.type]:n==="textarea"}function Fo(e,n,t,r){fo(r),n=Ir(n,"onChange"),0<n.length&&(t=new qi("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var Rt=null,It=null;function kd(e){Qo(e,0)}function ea(e){var n=Ln(e);if(io(n))return e}function Rd(e,n){if(e==="change")return n}var Lo=!1;if(He){var Ca;if(He){var Na="oninput"in document;if(!Na){var el=document.createElement("div");el.setAttribute("oninput","return;"),Na=typeof el.oninput=="function"}Ca=Na}else Ca=!1;Lo=Ca&&(!document.documentMode||9<document.documentMode)}function nl(){Rt&&(Rt.detachEvent("onpropertychange",Ao),It=Rt=null)}function Ao(e){if(e.propertyName==="value"&&ea(It)){var n=[];Fo(n,It,e,$i(e)),vo(kd,n)}}function Sd(e,n,t){e==="focusin"?(nl(),Rt=n,It=t,Rt.attachEvent("onpropertychange",Ao)):e==="focusout"&&nl()}function Cd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ea(It)}function Nd(e,n){if(e==="click")return ea(n)}function Td(e,n){if(e==="input"||e==="change")return ea(n)}function Bd(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Me=typeof Object.is=="function"?Object.is:Bd;function Ft(e,n){if(Me(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var a=t[r];if(!Ha.call(n,a)||!Me(e[a],n[a]))return!1}return!0}function tl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rl(e,n){var t=tl(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=tl(t)}}function Oo(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Oo(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function jo(){for(var e=window,n=Br();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Br(e.document)}return n}function ns(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function _d(e){var n=jo(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Oo(t.ownerDocument.documentElement,t)){if(r!==null&&ns(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var a=t.textContent.length,i=Math.min(r.start,a);r=r.end===void 0?i:Math.min(r.end,a),!e.extend&&i>r&&(a=r,r=i,i=a),a=rl(t,i);var s=rl(t,r);a&&s&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(n=n.createRange(),n.setStart(a.node,a.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(s.node,s.offset)):(n.setEnd(s.node,s.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var zd=He&&"documentMode"in document&&11>=document.documentMode,In=null,oi=null,St=null,ci=!1;function al(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ci||In==null||In!==Br(r)||(r=In,"selectionStart"in r&&ns(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),St&&Ft(St,r)||(St=r,r=Ir(oi,"onSelect"),0<r.length&&(n=new qi("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=In)))}function lr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Fn={animationend:lr("Animation","AnimationEnd"),animationiteration:lr("Animation","AnimationIteration"),animationstart:lr("Animation","AnimationStart"),transitionend:lr("Transition","TransitionEnd")},Ta={},Wo={};He&&(Wo=document.createElement("div").style,"AnimationEvent"in window||(delete Fn.animationend.animation,delete Fn.animationiteration.animation,delete Fn.animationstart.animation),"TransitionEvent"in window||delete Fn.transitionend.transition);function na(e){if(Ta[e])return Ta[e];if(!Fn[e])return e;var n=Fn[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Wo)return Ta[e]=n[t];return e}var Uo=na("animationend"),Ho=na("animationiteration"),Go=na("animationstart"),Vo=na("transitionend"),$o=new Map,il="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pn(e,n){$o.set(e,n),_n(n,[e])}for(var Ba=0;Ba<il.length;Ba++){var _a=il[Ba],Ed=_a.toLowerCase(),Md=_a[0].toUpperCase()+_a.slice(1);pn(Ed,"on"+Md)}pn(Uo,"onAnimationEnd");pn(Ho,"onAnimationIteration");pn(Go,"onAnimationStart");pn("dblclick","onDoubleClick");pn("focusin","onFocus");pn("focusout","onBlur");pn(Vo,"onTransitionEnd");Xn("onMouseEnter",["mouseout","mouseover"]);Xn("onMouseLeave",["mouseout","mouseover"]);Xn("onPointerEnter",["pointerout","pointerover"]);Xn("onPointerLeave",["pointerout","pointerover"]);_n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_n("onBeforeInput",["compositionend","keypress","textInput","paste"]);_n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pd=new Set("cancel close invalid load scroll toggle".split(" ").concat(bt));function sl(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Eu(r,n,void 0,e),e.currentTarget=null}function Qo(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],a=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var s=r.length-1;0<=s;s--){var l=r[s],o=l.instance,u=l.currentTarget;if(l=l.listener,o!==i&&a.isPropagationStopped())break e;sl(a,l,u),i=o}else for(s=0;s<r.length;s++){if(l=r[s],o=l.instance,u=l.currentTarget,l=l.listener,o!==i&&a.isPropagationStopped())break e;sl(a,l,u),i=o}}}if(zr)throw e=ai,zr=!1,ai=null,e}function D(e,n){var t=n[hi];t===void 0&&(t=n[hi]=new Set);var r=e+"__bubble";t.has(r)||(Ko(n,e,2,!1),t.add(r))}function za(e,n,t){var r=0;n&&(r|=4),Ko(t,e,r,n)}var or="_reactListening"+Math.random().toString(36).slice(2);function Lt(e){if(!e[or]){e[or]=!0,eo.forEach(function(t){t!=="selectionchange"&&(Pd.has(t)||za(t,!1,e),za(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[or]||(n[or]=!0,za("selectionchange",!1,n))}}function Ko(e,n,t,r){switch(Eo(n)){case 1:var a=Qu;break;case 4:a=Ku;break;default:a=Xi}t=a.bind(null,n,t,e),a=void 0,!ri||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(n,t,{capture:!0,passive:a}):e.addEventListener(n,t,!0):a!==void 0?e.addEventListener(n,t,{passive:a}):e.addEventListener(n,t,!1)}function Ea(e,n,t,r,a){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(s===4)for(s=r.return;s!==null;){var o=s.tag;if((o===3||o===4)&&(o=s.stateNode.containerInfo,o===a||o.nodeType===8&&o.parentNode===a))return;s=s.return}for(;l!==null;){if(s=bn(l),s===null)return;if(o=s.tag,o===5||o===6){r=i=s;continue e}l=l.parentNode}}r=r.return}vo(function(){var u=i,m=$i(t),h=[];e:{var f=$o.get(e);if(f!==void 0){var y=qi,b=e;switch(e){case"keypress":if(wr(t)===0)break e;case"keydown":case"keyup":y=cd;break;case"focusin":b="focus",y=Sa;break;case"focusout":b="blur",y=Sa;break;case"beforeblur":case"afterblur":y=Sa;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Ks;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Ju;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=pd;break;case Uo:case Ho:case Go:y=ed;break;case Vo:y=hd;break;case"scroll":y=Yu;break;case"wheel":y=gd;break;case"copy":case"cut":case"paste":y=td;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Xs}var w=(n&4)!==0,F=!w&&e==="scroll",d=w?f!==null?f+"Capture":null:f;w=[];for(var c=u,p;c!==null;){p=c;var g=p.stateNode;if(p.tag===5&&g!==null&&(p=g,d!==null&&(g=Et(c,d),g!=null&&w.push(At(c,g,p)))),F)break;c=c.return}0<w.length&&(f=new y(f,b,null,t,m),h.push({event:f,listeners:w}))}}if(!(n&7)){e:{if(f=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",f&&t!==ni&&(b=t.relatedTarget||t.fromElement)&&(bn(b)||b[Ge]))break e;if((y||f)&&(f=m.window===m?m:(f=m.ownerDocument)?f.defaultView||f.parentWindow:window,y?(b=t.relatedTarget||t.toElement,y=u,b=b?bn(b):null,b!==null&&(F=zn(b),b!==F||b.tag!==5&&b.tag!==6)&&(b=null)):(y=null,b=u),y!==b)){if(w=Ks,g="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=Xs,g="onPointerLeave",d="onPointerEnter",c="pointer"),F=y==null?f:Ln(y),p=b==null?f:Ln(b),f=new w(g,c+"leave",y,t,m),f.target=F,f.relatedTarget=p,g=null,bn(m)===u&&(w=new w(d,c+"enter",b,t,m),w.target=p,w.relatedTarget=F,g=w),F=g,y&&b)n:{for(w=y,d=b,c=0,p=w;p;p=En(p))c++;for(p=0,g=d;g;g=En(g))p++;for(;0<c-p;)w=En(w),c--;for(;0<p-c;)d=En(d),p--;for(;c--;){if(w===d||d!==null&&w===d.alternate)break n;w=En(w),d=En(d)}w=null}else w=null;y!==null&&ll(h,f,y,w,!1),b!==null&&F!==null&&ll(h,F,b,w,!0)}}e:{if(f=u?Ln(u):window,y=f.nodeName&&f.nodeName.toLowerCase(),y==="select"||y==="input"&&f.type==="file")var k=Rd;else if(Zs(f))if(Lo)k=Td;else{k=Cd;var S=Sd}else(y=f.nodeName)&&y.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(k=Nd);if(k&&(k=k(e,u))){Fo(h,k,t,m);break e}S&&S(e,f,u),e==="focusout"&&(S=f._wrapperState)&&S.controlled&&f.type==="number"&&Xa(f,"number",f.value)}switch(S=u?Ln(u):window,e){case"focusin":(Zs(S)||S.contentEditable==="true")&&(In=S,oi=u,St=null);break;case"focusout":St=oi=In=null;break;case"mousedown":ci=!0;break;case"contextmenu":case"mouseup":case"dragend":ci=!1,al(h,t,m);break;case"selectionchange":if(zd)break;case"keydown":case"keyup":al(h,t,m)}var C;if(es)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Dn?Do(e,t)&&(N="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(N="onCompositionStart");N&&(Po&&t.locale!=="ko"&&(Dn||N!=="onCompositionStart"?N==="onCompositionEnd"&&Dn&&(C=Mo()):(Ze=m,Ji="value"in Ze?Ze.value:Ze.textContent,Dn=!0)),S=Ir(u,N),0<S.length&&(N=new Ys(N,e,null,t,m),h.push({event:N,listeners:S}),C?N.data=C:(C=Io(t),C!==null&&(N.data=C)))),(C=yd?bd(e,t):wd(e,t))&&(u=Ir(u,"onBeforeInput"),0<u.length&&(m=new Ys("onBeforeInput","beforeinput",null,t,m),h.push({event:m,listeners:u}),m.data=C))}Qo(h,n)})}function At(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Ir(e,n){for(var t=n+"Capture",r=[];e!==null;){var a=e,i=a.stateNode;a.tag===5&&i!==null&&(a=i,i=Et(e,t),i!=null&&r.unshift(At(e,i,a)),i=Et(e,n),i!=null&&r.push(At(e,i,a))),e=e.return}return r}function En(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ll(e,n,t,r,a){for(var i=n._reactName,s=[];t!==null&&t!==r;){var l=t,o=l.alternate,u=l.stateNode;if(o!==null&&o===r)break;l.tag===5&&u!==null&&(l=u,a?(o=Et(t,i),o!=null&&s.unshift(At(t,o,l))):a||(o=Et(t,i),o!=null&&s.push(At(t,o,l)))),t=t.return}s.length!==0&&e.push({event:n,listeners:s})}var Dd=/\r\n?/g,Id=/\u0000|\uFFFD/g;function ol(e){return(typeof e=="string"?e:""+e).replace(Dd,`
`).replace(Id,"")}function cr(e,n,t){if(n=ol(n),ol(e)!==n&&t)throw Error(v(425))}function Fr(){}var ui=null,di=null;function pi(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var fi=typeof setTimeout=="function"?setTimeout:void 0,Fd=typeof clearTimeout=="function"?clearTimeout:void 0,cl=typeof Promise=="function"?Promise:void 0,Ld=typeof queueMicrotask=="function"?queueMicrotask:typeof cl<"u"?function(e){return cl.resolve(null).then(e).catch(Ad)}:fi;function Ad(e){setTimeout(function(){throw e})}function Ma(e,n){var t=n,r=0;do{var a=t.nextSibling;if(e.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(r===0){e.removeChild(a),Dt(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=a}while(t);Dt(n)}function an(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function ul(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var it=Math.random().toString(36).slice(2),Ie="__reactFiber$"+it,Ot="__reactProps$"+it,Ge="__reactContainer$"+it,hi="__reactEvents$"+it,Od="__reactListeners$"+it,jd="__reactHandles$"+it;function bn(e){var n=e[Ie];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Ge]||t[Ie]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=ul(e);e!==null;){if(t=e[Ie])return t;e=ul(e)}return n}e=t,t=e.parentNode}return null}function Yt(e){return e=e[Ie]||e[Ge],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ln(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function ta(e){return e[Ot]||null}var mi=[],An=-1;function fn(e){return{current:e}}function I(e){0>An||(e.current=mi[An],mi[An]=null,An--)}function P(e,n){An++,mi[An]=e.current,e.current=n}var dn={},re=fn(dn),ue=fn(!1),Sn=dn;function Jn(e,n){var t=e.type.contextTypes;if(!t)return dn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var a={},i;for(i in t)a[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),a}function de(e){return e=e.childContextTypes,e!=null}function Lr(){I(ue),I(re)}function dl(e,n,t){if(re.current!==dn)throw Error(v(168));P(re,n),P(ue,t)}function Yo(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var a in r)if(!(a in n))throw Error(v(108,Su(e)||"Unknown",a));return j({},t,r)}function Ar(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||dn,Sn=re.current,P(re,e),P(ue,ue.current),!0}function pl(e,n,t){var r=e.stateNode;if(!r)throw Error(v(169));t?(e=Yo(e,n,Sn),r.__reactInternalMemoizedMergedChildContext=e,I(ue),I(re),P(re,e)):I(ue),P(ue,t)}var Oe=null,ra=!1,Pa=!1;function Xo(e){Oe===null?Oe=[e]:Oe.push(e)}function Wd(e){ra=!0,Xo(e)}function hn(){if(!Pa&&Oe!==null){Pa=!0;var e=0,n=M;try{var t=Oe;for(M=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Oe=null,ra=!1}catch(a){throw Oe!==null&&(Oe=Oe.slice(e+1)),xo(Qi,hn),a}finally{M=n,Pa=!1}}return null}var On=[],jn=0,Or=null,jr=0,be=[],we=0,Cn=null,je=1,We="";function vn(e,n){On[jn++]=jr,On[jn++]=Or,Or=e,jr=n}function Jo(e,n,t){be[we++]=je,be[we++]=We,be[we++]=Cn,Cn=e;var r=je;e=We;var a=32-ze(r)-1;r&=~(1<<a),t+=1;var i=32-ze(n)+a;if(30<i){var s=a-a%5;i=(r&(1<<s)-1).toString(32),r>>=s,a-=s,je=1<<32-ze(n)+a|t<<a|r,We=i+e}else je=1<<i|t<<a|r,We=e}function ts(e){e.return!==null&&(vn(e,1),Jo(e,1,0))}function rs(e){for(;e===Or;)Or=On[--jn],On[jn]=null,jr=On[--jn],On[jn]=null;for(;e===Cn;)Cn=be[--we],be[we]=null,We=be[--we],be[we]=null,je=be[--we],be[we]=null}var me=null,he=null,L=!1,_e=null;function qo(e,n){var t=xe(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function fl(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,me=e,he=an(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,me=e,he=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Cn!==null?{id:je,overflow:We}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=xe(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,me=e,he=null,!0):!1;default:return!1}}function gi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function vi(e){if(L){var n=he;if(n){var t=n;if(!fl(e,n)){if(gi(e))throw Error(v(418));n=an(t.nextSibling);var r=me;n&&fl(e,n)?qo(r,t):(e.flags=e.flags&-4097|2,L=!1,me=e)}}else{if(gi(e))throw Error(v(418));e.flags=e.flags&-4097|2,L=!1,me=e}}}function hl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;me=e}function ur(e){if(e!==me)return!1;if(!L)return hl(e),L=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!pi(e.type,e.memoizedProps)),n&&(n=he)){if(gi(e))throw Zo(),Error(v(418));for(;n;)qo(e,n),n=an(n.nextSibling)}if(hl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){he=an(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}he=null}}else he=me?an(e.stateNode.nextSibling):null;return!0}function Zo(){for(var e=he;e;)e=an(e.nextSibling)}function qn(){he=me=null,L=!1}function as(e){_e===null?_e=[e]:_e.push(e)}var Ud=Qe.ReactCurrentBatchConfig;function ft(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(v(309));var r=t.stateNode}if(!r)throw Error(v(147,e));var a=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(s){var l=a.refs;s===null?delete l[i]:l[i]=s},n._stringRef=i,n)}if(typeof e!="string")throw Error(v(284));if(!t._owner)throw Error(v(290,e))}return e}function dr(e,n){throw e=Object.prototype.toString.call(n),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function ml(e){var n=e._init;return n(e._payload)}function ec(e){function n(d,c){if(e){var p=d.deletions;p===null?(d.deletions=[c],d.flags|=16):p.push(c)}}function t(d,c){if(!e)return null;for(;c!==null;)n(d,c),c=c.sibling;return null}function r(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function a(d,c){return d=cn(d,c),d.index=0,d.sibling=null,d}function i(d,c,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<c?(d.flags|=2,c):p):(d.flags|=2,c)):(d.flags|=1048576,c)}function s(d){return e&&d.alternate===null&&(d.flags|=2),d}function l(d,c,p,g){return c===null||c.tag!==6?(c=ja(p,d.mode,g),c.return=d,c):(c=a(c,p),c.return=d,c)}function o(d,c,p,g){var k=p.type;return k===Pn?m(d,c,p.props.children,g,p.key):c!==null&&(c.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ye&&ml(k)===c.type)?(g=a(c,p.props),g.ref=ft(d,c,p),g.return=d,g):(g=Tr(p.type,p.key,p.props,null,d.mode,g),g.ref=ft(d,c,p),g.return=d,g)}function u(d,c,p,g){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=Wa(p,d.mode,g),c.return=d,c):(c=a(c,p.children||[]),c.return=d,c)}function m(d,c,p,g,k){return c===null||c.tag!==7?(c=Rn(p,d.mode,g,k),c.return=d,c):(c=a(c,p),c.return=d,c)}function h(d,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=ja(""+c,d.mode,p),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case er:return p=Tr(c.type,c.key,c.props,null,d.mode,p),p.ref=ft(d,null,c),p.return=d,p;case Mn:return c=Wa(c,d.mode,p),c.return=d,c;case Ye:var g=c._init;return h(d,g(c._payload),p)}if(vt(c)||ot(c))return c=Rn(c,d.mode,p,null),c.return=d,c;dr(d,c)}return null}function f(d,c,p,g){var k=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return k!==null?null:l(d,c,""+p,g);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case er:return p.key===k?o(d,c,p,g):null;case Mn:return p.key===k?u(d,c,p,g):null;case Ye:return k=p._init,f(d,c,k(p._payload),g)}if(vt(p)||ot(p))return k!==null?null:m(d,c,p,g,null);dr(d,p)}return null}function y(d,c,p,g,k){if(typeof g=="string"&&g!==""||typeof g=="number")return d=d.get(p)||null,l(c,d,""+g,k);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case er:return d=d.get(g.key===null?p:g.key)||null,o(c,d,g,k);case Mn:return d=d.get(g.key===null?p:g.key)||null,u(c,d,g,k);case Ye:var S=g._init;return y(d,c,p,S(g._payload),k)}if(vt(g)||ot(g))return d=d.get(p)||null,m(c,d,g,k,null);dr(c,g)}return null}function b(d,c,p,g){for(var k=null,S=null,C=c,N=c=0,U=null;C!==null&&N<p.length;N++){C.index>N?(U=C,C=null):U=C.sibling;var z=f(d,C,p[N],g);if(z===null){C===null&&(C=U);break}e&&C&&z.alternate===null&&n(d,C),c=i(z,c,N),S===null?k=z:S.sibling=z,S=z,C=U}if(N===p.length)return t(d,C),L&&vn(d,N),k;if(C===null){for(;N<p.length;N++)C=h(d,p[N],g),C!==null&&(c=i(C,c,N),S===null?k=C:S.sibling=C,S=C);return L&&vn(d,N),k}for(C=r(d,C);N<p.length;N++)U=y(C,d,N,p[N],g),U!==null&&(e&&U.alternate!==null&&C.delete(U.key===null?N:U.key),c=i(U,c,N),S===null?k=U:S.sibling=U,S=U);return e&&C.forEach(function(Ce){return n(d,Ce)}),L&&vn(d,N),k}function w(d,c,p,g){var k=ot(p);if(typeof k!="function")throw Error(v(150));if(p=k.call(p),p==null)throw Error(v(151));for(var S=k=null,C=c,N=c=0,U=null,z=p.next();C!==null&&!z.done;N++,z=p.next()){C.index>N?(U=C,C=null):U=C.sibling;var Ce=f(d,C,z.value,g);if(Ce===null){C===null&&(C=U);break}e&&C&&Ce.alternate===null&&n(d,C),c=i(Ce,c,N),S===null?k=Ce:S.sibling=Ce,S=Ce,C=U}if(z.done)return t(d,C),L&&vn(d,N),k;if(C===null){for(;!z.done;N++,z=p.next())z=h(d,z.value,g),z!==null&&(c=i(z,c,N),S===null?k=z:S.sibling=z,S=z);return L&&vn(d,N),k}for(C=r(d,C);!z.done;N++,z=p.next())z=y(C,d,N,z.value,g),z!==null&&(e&&z.alternate!==null&&C.delete(z.key===null?N:z.key),c=i(z,c,N),S===null?k=z:S.sibling=z,S=z);return e&&C.forEach(function(st){return n(d,st)}),L&&vn(d,N),k}function F(d,c,p,g){if(typeof p=="object"&&p!==null&&p.type===Pn&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case er:e:{for(var k=p.key,S=c;S!==null;){if(S.key===k){if(k=p.type,k===Pn){if(S.tag===7){t(d,S.sibling),c=a(S,p.props.children),c.return=d,d=c;break e}}else if(S.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ye&&ml(k)===S.type){t(d,S.sibling),c=a(S,p.props),c.ref=ft(d,S,p),c.return=d,d=c;break e}t(d,S);break}else n(d,S);S=S.sibling}p.type===Pn?(c=Rn(p.props.children,d.mode,g,p.key),c.return=d,d=c):(g=Tr(p.type,p.key,p.props,null,d.mode,g),g.ref=ft(d,c,p),g.return=d,d=g)}return s(d);case Mn:e:{for(S=p.key;c!==null;){if(c.key===S)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){t(d,c.sibling),c=a(c,p.children||[]),c.return=d,d=c;break e}else{t(d,c);break}else n(d,c);c=c.sibling}c=Wa(p,d.mode,g),c.return=d,d=c}return s(d);case Ye:return S=p._init,F(d,c,S(p._payload),g)}if(vt(p))return b(d,c,p,g);if(ot(p))return w(d,c,p,g);dr(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(t(d,c.sibling),c=a(c,p),c.return=d,d=c):(t(d,c),c=ja(p,d.mode,g),c.return=d,d=c),s(d)):t(d,c)}return F}var Zn=ec(!0),nc=ec(!1),Wr=fn(null),Ur=null,Wn=null,is=null;function ss(){is=Wn=Ur=null}function ls(e){var n=Wr.current;I(Wr),e._currentValue=n}function yi(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Kn(e,n){Ur=e,is=Wn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(ce=!0),e.firstContext=null)}function Re(e){var n=e._currentValue;if(is!==e)if(e={context:e,memoizedValue:n,next:null},Wn===null){if(Ur===null)throw Error(v(308));Wn=e,Ur.dependencies={lanes:0,firstContext:e}}else Wn=Wn.next=e;return n}var wn=null;function os(e){wn===null?wn=[e]:wn.push(e)}function tc(e,n,t,r){var a=n.interleaved;return a===null?(t.next=t,os(n)):(t.next=a.next,a.next=t),n.interleaved=t,Ve(e,r)}function Ve(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Xe=!1;function cs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function rc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ue(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function sn(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,E&2){var a=r.pending;return a===null?n.next=n:(n.next=a.next,a.next=n),r.pending=n,Ve(e,t)}return a=r.interleaved,a===null?(n.next=n,os(r)):(n.next=a.next,a.next=n),r.interleaved=n,Ve(e,t)}function xr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Ki(e,t)}}function gl(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var a=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var s={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?a=i=s:i=i.next=s,t=t.next}while(t!==null);i===null?a=i=n:i=i.next=n}else a=i=n;t={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Hr(e,n,t,r){var a=e.updateQueue;Xe=!1;var i=a.firstBaseUpdate,s=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var o=l,u=o.next;o.next=null,s===null?i=u:s.next=u,s=o;var m=e.alternate;m!==null&&(m=m.updateQueue,l=m.lastBaseUpdate,l!==s&&(l===null?m.firstBaseUpdate=u:l.next=u,m.lastBaseUpdate=o))}if(i!==null){var h=a.baseState;s=0,m=u=o=null,l=i;do{var f=l.lane,y=l.eventTime;if((r&f)===f){m!==null&&(m=m.next={eventTime:y,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var b=e,w=l;switch(f=n,y=t,w.tag){case 1:if(b=w.payload,typeof b=="function"){h=b.call(y,h,f);break e}h=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=w.payload,f=typeof b=="function"?b.call(y,h,f):b,f==null)break e;h=j({},h,f);break e;case 2:Xe=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,f=a.effects,f===null?a.effects=[l]:f.push(l))}else y={eventTime:y,lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},m===null?(u=m=y,o=h):m=m.next=y,s|=f;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;f=l,l=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);if(m===null&&(o=h),a.baseState=o,a.firstBaseUpdate=u,a.lastBaseUpdate=m,n=a.shared.interleaved,n!==null){a=n;do s|=a.lane,a=a.next;while(a!==n)}else i===null&&(a.shared.lanes=0);Tn|=s,e.lanes=s,e.memoizedState=h}}function vl(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],a=r.callback;if(a!==null){if(r.callback=null,r=t,typeof a!="function")throw Error(v(191,a));a.call(r)}}}var Xt={},Le=fn(Xt),jt=fn(Xt),Wt=fn(Xt);function xn(e){if(e===Xt)throw Error(v(174));return e}function us(e,n){switch(P(Wt,n),P(jt,e),P(Le,Xt),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:qa(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=qa(n,e)}I(Le),P(Le,n)}function et(){I(Le),I(jt),I(Wt)}function ac(e){xn(Wt.current);var n=xn(Le.current),t=qa(n,e.type);n!==t&&(P(jt,e),P(Le,t))}function ds(e){jt.current===e&&(I(Le),I(jt))}var A=fn(0);function Gr(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Da=[];function ps(){for(var e=0;e<Da.length;e++)Da[e]._workInProgressVersionPrimary=null;Da.length=0}var kr=Qe.ReactCurrentDispatcher,Ia=Qe.ReactCurrentBatchConfig,Nn=0,O=null,$=null,Y=null,Vr=!1,Ct=!1,Ut=0,Hd=0;function ee(){throw Error(v(321))}function fs(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Me(e[t],n[t]))return!1;return!0}function hs(e,n,t,r,a,i){if(Nn=i,O=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,kr.current=e===null||e.memoizedState===null?Qd:Kd,e=t(r,a),Ct){i=0;do{if(Ct=!1,Ut=0,25<=i)throw Error(v(301));i+=1,Y=$=null,n.updateQueue=null,kr.current=Yd,e=t(r,a)}while(Ct)}if(kr.current=$r,n=$!==null&&$.next!==null,Nn=0,Y=$=O=null,Vr=!1,n)throw Error(v(300));return e}function ms(){var e=Ut!==0;return Ut=0,e}function De(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Y===null?O.memoizedState=Y=e:Y=Y.next=e,Y}function Se(){if($===null){var e=O.alternate;e=e!==null?e.memoizedState:null}else e=$.next;var n=Y===null?O.memoizedState:Y.next;if(n!==null)Y=n,$=e;else{if(e===null)throw Error(v(310));$=e,e={memoizedState:$.memoizedState,baseState:$.baseState,baseQueue:$.baseQueue,queue:$.queue,next:null},Y===null?O.memoizedState=Y=e:Y=Y.next=e}return Y}function Ht(e,n){return typeof n=="function"?n(e):n}function Fa(e){var n=Se(),t=n.queue;if(t===null)throw Error(v(311));t.lastRenderedReducer=e;var r=$,a=r.baseQueue,i=t.pending;if(i!==null){if(a!==null){var s=a.next;a.next=i.next,i.next=s}r.baseQueue=a=i,t.pending=null}if(a!==null){i=a.next,r=r.baseState;var l=s=null,o=null,u=i;do{var m=u.lane;if((Nn&m)===m)o!==null&&(o=o.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var h={lane:m,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};o===null?(l=o=h,s=r):o=o.next=h,O.lanes|=m,Tn|=m}u=u.next}while(u!==null&&u!==i);o===null?s=r:o.next=l,Me(r,n.memoizedState)||(ce=!0),n.memoizedState=r,n.baseState=s,n.baseQueue=o,t.lastRenderedState=r}if(e=t.interleaved,e!==null){a=e;do i=a.lane,O.lanes|=i,Tn|=i,a=a.next;while(a!==e)}else a===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function La(e){var n=Se(),t=n.queue;if(t===null)throw Error(v(311));t.lastRenderedReducer=e;var r=t.dispatch,a=t.pending,i=n.memoizedState;if(a!==null){t.pending=null;var s=a=a.next;do i=e(i,s.action),s=s.next;while(s!==a);Me(i,n.memoizedState)||(ce=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function ic(){}function sc(e,n){var t=O,r=Se(),a=n(),i=!Me(r.memoizedState,a);if(i&&(r.memoizedState=a,ce=!0),r=r.queue,gs(cc.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||Y!==null&&Y.memoizedState.tag&1){if(t.flags|=2048,Gt(9,oc.bind(null,t,r,a,n),void 0,null),X===null)throw Error(v(349));Nn&30||lc(t,n,a)}return a}function lc(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=O.updateQueue,n===null?(n={lastEffect:null,stores:null},O.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function oc(e,n,t,r){n.value=t,n.getSnapshot=r,uc(n)&&dc(e)}function cc(e,n,t){return t(function(){uc(n)&&dc(e)})}function uc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Me(e,t)}catch{return!0}}function dc(e){var n=Ve(e,1);n!==null&&Ee(n,e,1,-1)}function yl(e){var n=De();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ht,lastRenderedState:e},n.queue=e,e=e.dispatch=$d.bind(null,O,e),[n.memoizedState,e]}function Gt(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=O.updateQueue,n===null?(n={lastEffect:null,stores:null},O.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function pc(){return Se().memoizedState}function Rr(e,n,t,r){var a=De();O.flags|=e,a.memoizedState=Gt(1|n,t,void 0,r===void 0?null:r)}function aa(e,n,t,r){var a=Se();r=r===void 0?null:r;var i=void 0;if($!==null){var s=$.memoizedState;if(i=s.destroy,r!==null&&fs(r,s.deps)){a.memoizedState=Gt(n,t,i,r);return}}O.flags|=e,a.memoizedState=Gt(1|n,t,i,r)}function bl(e,n){return Rr(8390656,8,e,n)}function gs(e,n){return aa(2048,8,e,n)}function fc(e,n){return aa(4,2,e,n)}function hc(e,n){return aa(4,4,e,n)}function mc(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function gc(e,n,t){return t=t!=null?t.concat([e]):null,aa(4,4,mc.bind(null,n,e),t)}function vs(){}function vc(e,n){var t=Se();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&fs(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function yc(e,n){var t=Se();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&fs(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function bc(e,n,t){return Nn&21?(Me(t,n)||(t=So(),O.lanes|=t,Tn|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,ce=!0),e.memoizedState=t)}function Gd(e,n){var t=M;M=t!==0&&4>t?t:4,e(!0);var r=Ia.transition;Ia.transition={};try{e(!1),n()}finally{M=t,Ia.transition=r}}function wc(){return Se().memoizedState}function Vd(e,n,t){var r=on(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},xc(e))kc(n,t);else if(t=tc(e,n,t,r),t!==null){var a=ie();Ee(t,e,r,a),Rc(t,n,r)}}function $d(e,n,t){var r=on(e),a={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(xc(e))kc(n,a);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var s=n.lastRenderedState,l=i(s,t);if(a.hasEagerState=!0,a.eagerState=l,Me(l,s)){var o=n.interleaved;o===null?(a.next=a,os(n)):(a.next=o.next,o.next=a),n.interleaved=a;return}}catch{}finally{}t=tc(e,n,a,r),t!==null&&(a=ie(),Ee(t,e,r,a),Rc(t,n,r))}}function xc(e){var n=e.alternate;return e===O||n!==null&&n===O}function kc(e,n){Ct=Vr=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Rc(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Ki(e,t)}}var $r={readContext:Re,useCallback:ee,useContext:ee,useEffect:ee,useImperativeHandle:ee,useInsertionEffect:ee,useLayoutEffect:ee,useMemo:ee,useReducer:ee,useRef:ee,useState:ee,useDebugValue:ee,useDeferredValue:ee,useTransition:ee,useMutableSource:ee,useSyncExternalStore:ee,useId:ee,unstable_isNewReconciler:!1},Qd={readContext:Re,useCallback:function(e,n){return De().memoizedState=[e,n===void 0?null:n],e},useContext:Re,useEffect:bl,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Rr(4194308,4,mc.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Rr(4194308,4,e,n)},useInsertionEffect:function(e,n){return Rr(4,2,e,n)},useMemo:function(e,n){var t=De();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=De();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Vd.bind(null,O,e),[r.memoizedState,e]},useRef:function(e){var n=De();return e={current:e},n.memoizedState=e},useState:yl,useDebugValue:vs,useDeferredValue:function(e){return De().memoizedState=e},useTransition:function(){var e=yl(!1),n=e[0];return e=Gd.bind(null,e[1]),De().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=O,a=De();if(L){if(t===void 0)throw Error(v(407));t=t()}else{if(t=n(),X===null)throw Error(v(349));Nn&30||lc(r,n,t)}a.memoizedState=t;var i={value:t,getSnapshot:n};return a.queue=i,bl(cc.bind(null,r,i,e),[e]),r.flags|=2048,Gt(9,oc.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=De(),n=X.identifierPrefix;if(L){var t=We,r=je;t=(r&~(1<<32-ze(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Ut++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Hd++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Kd={readContext:Re,useCallback:vc,useContext:Re,useEffect:gs,useImperativeHandle:gc,useInsertionEffect:fc,useLayoutEffect:hc,useMemo:yc,useReducer:Fa,useRef:pc,useState:function(){return Fa(Ht)},useDebugValue:vs,useDeferredValue:function(e){var n=Se();return bc(n,$.memoizedState,e)},useTransition:function(){var e=Fa(Ht)[0],n=Se().memoizedState;return[e,n]},useMutableSource:ic,useSyncExternalStore:sc,useId:wc,unstable_isNewReconciler:!1},Yd={readContext:Re,useCallback:vc,useContext:Re,useEffect:gs,useImperativeHandle:gc,useInsertionEffect:fc,useLayoutEffect:hc,useMemo:yc,useReducer:La,useRef:pc,useState:function(){return La(Ht)},useDebugValue:vs,useDeferredValue:function(e){var n=Se();return $===null?n.memoizedState=e:bc(n,$.memoizedState,e)},useTransition:function(){var e=La(Ht)[0],n=Se().memoizedState;return[e,n]},useMutableSource:ic,useSyncExternalStore:sc,useId:wc,unstable_isNewReconciler:!1};function Te(e,n){if(e&&e.defaultProps){n=j({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function bi(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:j({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var ia={isMounted:function(e){return(e=e._reactInternals)?zn(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=ie(),a=on(e),i=Ue(r,a);i.payload=n,t!=null&&(i.callback=t),n=sn(e,i,a),n!==null&&(Ee(n,e,a,r),xr(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=ie(),a=on(e),i=Ue(r,a);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=sn(e,i,a),n!==null&&(Ee(n,e,a,r),xr(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ie(),r=on(e),a=Ue(t,r);a.tag=2,n!=null&&(a.callback=n),n=sn(e,a,r),n!==null&&(Ee(n,e,r,t),xr(n,e,r))}};function wl(e,n,t,r,a,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,s):n.prototype&&n.prototype.isPureReactComponent?!Ft(t,r)||!Ft(a,i):!0}function Sc(e,n,t){var r=!1,a=dn,i=n.contextType;return typeof i=="object"&&i!==null?i=Re(i):(a=de(n)?Sn:re.current,r=n.contextTypes,i=(r=r!=null)?Jn(e,a):dn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=ia,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=i),n}function xl(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&ia.enqueueReplaceState(n,n.state,null)}function wi(e,n,t,r){var a=e.stateNode;a.props=t,a.state=e.memoizedState,a.refs={},cs(e);var i=n.contextType;typeof i=="object"&&i!==null?a.context=Re(i):(i=de(n)?Sn:re.current,a.context=Jn(e,i)),a.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(bi(e,n,i,t),a.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(n=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),n!==a.state&&ia.enqueueReplaceState(a,a.state,null),Hr(e,t,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function nt(e,n){try{var t="",r=n;do t+=Ru(r),r=r.return;while(r);var a=t}catch(i){a=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:a,digest:null}}function Aa(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function xi(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Xd=typeof WeakMap=="function"?WeakMap:Map;function Cc(e,n,t){t=Ue(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Kr||(Kr=!0,Ei=r),xi(e,n)},t}function Nc(e,n,t){t=Ue(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=n.value;t.payload=function(){return r(a)},t.callback=function(){xi(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){xi(e,n),typeof r!="function"&&(ln===null?ln=new Set([this]):ln.add(this));var s=n.stack;this.componentDidCatch(n.value,{componentStack:s!==null?s:""})}),t}function kl(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Xd;var a=new Set;r.set(n,a)}else a=r.get(n),a===void 0&&(a=new Set,r.set(n,a));a.has(t)||(a.add(t),e=up.bind(null,e,n,t),n.then(e,e))}function Rl(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Sl(e,n,t,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Ue(-1,1),n.tag=2,sn(t,n,1))),t.lanes|=1),e)}var Jd=Qe.ReactCurrentOwner,ce=!1;function ae(e,n,t,r){n.child=e===null?nc(n,null,t,r):Zn(n,e.child,t,r)}function Cl(e,n,t,r,a){t=t.render;var i=n.ref;return Kn(n,a),r=hs(e,n,t,r,i,a),t=ms(),e!==null&&!ce?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,$e(e,n,a)):(L&&t&&ts(n),n.flags|=1,ae(e,n,r,a),n.child)}function Nl(e,n,t,r,a){if(e===null){var i=t.type;return typeof i=="function"&&!Cs(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,Tc(e,n,i,r,a)):(e=Tr(t.type,null,r,n,n.mode,a),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&a)){var s=i.memoizedProps;if(t=t.compare,t=t!==null?t:Ft,t(s,r)&&e.ref===n.ref)return $e(e,n,a)}return n.flags|=1,e=cn(i,r),e.ref=n.ref,e.return=n,n.child=e}function Tc(e,n,t,r,a){if(e!==null){var i=e.memoizedProps;if(Ft(i,r)&&e.ref===n.ref)if(ce=!1,n.pendingProps=r=i,(e.lanes&a)!==0)e.flags&131072&&(ce=!0);else return n.lanes=e.lanes,$e(e,n,a)}return ki(e,n,t,r,a)}function Bc(e,n,t){var r=n.pendingProps,a=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},P(Hn,fe),fe|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,P(Hn,fe),fe|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,P(Hn,fe),fe|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,P(Hn,fe),fe|=r;return ae(e,n,a,t),n.child}function _c(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function ki(e,n,t,r,a){var i=de(t)?Sn:re.current;return i=Jn(n,i),Kn(n,a),t=hs(e,n,t,r,i,a),r=ms(),e!==null&&!ce?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,$e(e,n,a)):(L&&r&&ts(n),n.flags|=1,ae(e,n,t,a),n.child)}function Tl(e,n,t,r,a){if(de(t)){var i=!0;Ar(n)}else i=!1;if(Kn(n,a),n.stateNode===null)Sr(e,n),Sc(n,t,r),wi(n,t,r,a),r=!0;else if(e===null){var s=n.stateNode,l=n.memoizedProps;s.props=l;var o=s.context,u=t.contextType;typeof u=="object"&&u!==null?u=Re(u):(u=de(t)?Sn:re.current,u=Jn(n,u));var m=t.getDerivedStateFromProps,h=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function";h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==r||o!==u)&&xl(n,s,r,u),Xe=!1;var f=n.memoizedState;s.state=f,Hr(n,r,s,a),o=n.memoizedState,l!==r||f!==o||ue.current||Xe?(typeof m=="function"&&(bi(n,t,m,r),o=n.memoizedState),(l=Xe||wl(n,t,l,r,f,o,u))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(n.flags|=4194308)):(typeof s.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=o),s.props=r,s.state=o,s.context=u,r=l):(typeof s.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{s=n.stateNode,rc(e,n),l=n.memoizedProps,u=n.type===n.elementType?l:Te(n.type,l),s.props=u,h=n.pendingProps,f=s.context,o=t.contextType,typeof o=="object"&&o!==null?o=Re(o):(o=de(t)?Sn:re.current,o=Jn(n,o));var y=t.getDerivedStateFromProps;(m=typeof y=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==h||f!==o)&&xl(n,s,r,o),Xe=!1,f=n.memoizedState,s.state=f,Hr(n,r,s,a);var b=n.memoizedState;l!==h||f!==b||ue.current||Xe?(typeof y=="function"&&(bi(n,t,y,r),b=n.memoizedState),(u=Xe||wl(n,t,u,r,f,b,o)||!1)?(m||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,b,o),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,b,o)),typeof s.componentDidUpdate=="function"&&(n.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(n.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=b),s.props=r,s.state=b,s.context=o,r=u):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(n.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(n.flags|=1024),r=!1)}return Ri(e,n,t,r,i,a)}function Ri(e,n,t,r,a,i){_c(e,n);var s=(n.flags&128)!==0;if(!r&&!s)return a&&pl(n,t,!1),$e(e,n,i);r=n.stateNode,Jd.current=n;var l=s&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&s?(n.child=Zn(n,e.child,null,i),n.child=Zn(n,null,l,i)):ae(e,n,l,i),n.memoizedState=r.state,a&&pl(n,t,!0),n.child}function zc(e){var n=e.stateNode;n.pendingContext?dl(e,n.pendingContext,n.pendingContext!==n.context):n.context&&dl(e,n.context,!1),us(e,n.containerInfo)}function Bl(e,n,t,r,a){return qn(),as(a),n.flags|=256,ae(e,n,t,r),n.child}var Si={dehydrated:null,treeContext:null,retryLane:0};function Ci(e){return{baseLanes:e,cachePool:null,transitions:null}}function Ec(e,n,t){var r=n.pendingProps,a=A.current,i=!1,s=(n.flags&128)!==0,l;if((l=s)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),P(A,a&1),e===null)return vi(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(s=r.children,e=r.fallback,i?(r=n.mode,i=n.child,s={mode:"hidden",children:s},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=s):i=oa(s,r,0,null),e=Rn(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=Ci(t),n.memoizedState=Si,e):ys(n,s));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return qd(e,n,s,r,l,a,t);if(i){i=r.fallback,s=n.mode,a=e.child,l=a.sibling;var o={mode:"hidden",children:r.children};return!(s&1)&&n.child!==a?(r=n.child,r.childLanes=0,r.pendingProps=o,n.deletions=null):(r=cn(a,o),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?i=cn(l,i):(i=Rn(i,s,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,s=e.child.memoizedState,s=s===null?Ci(t):{baseLanes:s.baseLanes|t,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~t,n.memoizedState=Si,r}return i=e.child,e=i.sibling,r=cn(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function ys(e,n){return n=oa({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function pr(e,n,t,r){return r!==null&&as(r),Zn(n,e.child,null,t),e=ys(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function qd(e,n,t,r,a,i,s){if(t)return n.flags&256?(n.flags&=-257,r=Aa(Error(v(422))),pr(e,n,s,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,a=n.mode,r=oa({mode:"visible",children:r.children},a,0,null),i=Rn(i,a,s,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&Zn(n,e.child,null,s),n.child.memoizedState=Ci(s),n.memoizedState=Si,i);if(!(n.mode&1))return pr(e,n,s,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,i=Error(v(419)),r=Aa(i,r,void 0),pr(e,n,s,r)}if(l=(s&e.childLanes)!==0,ce||l){if(r=X,r!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|s)?0:a,a!==0&&a!==i.retryLane&&(i.retryLane=a,Ve(e,a),Ee(r,e,a,-1))}return Ss(),r=Aa(Error(v(421))),pr(e,n,s,r)}return a.data==="$?"?(n.flags|=128,n.child=e.child,n=dp.bind(null,e),a._reactRetry=n,null):(e=i.treeContext,he=an(a.nextSibling),me=n,L=!0,_e=null,e!==null&&(be[we++]=je,be[we++]=We,be[we++]=Cn,je=e.id,We=e.overflow,Cn=n),n=ys(n,r.children),n.flags|=4096,n)}function _l(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),yi(e.return,n,t)}function Oa(e,n,t,r,a){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:a}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=a)}function Mc(e,n,t){var r=n.pendingProps,a=r.revealOrder,i=r.tail;if(ae(e,n,r.children,t),r=A.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_l(e,t,n);else if(e.tag===19)_l(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(P(A,r),!(n.mode&1))n.memoizedState=null;else switch(a){case"forwards":for(t=n.child,a=null;t!==null;)e=t.alternate,e!==null&&Gr(e)===null&&(a=t),t=t.sibling;t=a,t===null?(a=n.child,n.child=null):(a=t.sibling,t.sibling=null),Oa(n,!1,a,t,i);break;case"backwards":for(t=null,a=n.child,n.child=null;a!==null;){if(e=a.alternate,e!==null&&Gr(e)===null){n.child=a;break}e=a.sibling,a.sibling=t,t=a,a=e}Oa(n,!0,t,null,i);break;case"together":Oa(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Sr(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function $e(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Tn|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(v(153));if(n.child!==null){for(e=n.child,t=cn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=cn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Zd(e,n,t){switch(n.tag){case 3:zc(n),qn();break;case 5:ac(n);break;case 1:de(n.type)&&Ar(n);break;case 4:us(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,a=n.memoizedProps.value;P(Wr,r._currentValue),r._currentValue=a;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(P(A,A.current&1),n.flags|=128,null):t&n.child.childLanes?Ec(e,n,t):(P(A,A.current&1),e=$e(e,n,t),e!==null?e.sibling:null);P(A,A.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Mc(e,n,t);n.flags|=128}if(a=n.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),P(A,A.current),r)break;return null;case 22:case 23:return n.lanes=0,Bc(e,n,t)}return $e(e,n,t)}var Pc,Ni,Dc,Ic;Pc=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Ni=function(){};Dc=function(e,n,t,r){var a=e.memoizedProps;if(a!==r){e=n.stateNode,xn(Le.current);var i=null;switch(t){case"input":a=Ka(e,a),r=Ka(e,r),i=[];break;case"select":a=j({},a,{value:void 0}),r=j({},r,{value:void 0}),i=[];break;case"textarea":a=Ja(e,a),r=Ja(e,r),i=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Fr)}Za(t,r);var s;t=null;for(u in a)if(!r.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var l=a[u];for(s in l)l.hasOwnProperty(s)&&(t||(t={}),t[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(_t.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var o=r[u];if(l=a!=null?a[u]:void 0,r.hasOwnProperty(u)&&o!==l&&(o!=null||l!=null))if(u==="style")if(l){for(s in l)!l.hasOwnProperty(s)||o&&o.hasOwnProperty(s)||(t||(t={}),t[s]="");for(s in o)o.hasOwnProperty(s)&&l[s]!==o[s]&&(t||(t={}),t[s]=o[s])}else t||(i||(i=[]),i.push(u,t)),t=o;else u==="dangerouslySetInnerHTML"?(o=o?o.__html:void 0,l=l?l.__html:void 0,o!=null&&l!==o&&(i=i||[]).push(u,o)):u==="children"?typeof o!="string"&&typeof o!="number"||(i=i||[]).push(u,""+o):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(_t.hasOwnProperty(u)?(o!=null&&u==="onScroll"&&D("scroll",e),i||l===o||(i=[])):(i=i||[]).push(u,o))}t&&(i=i||[]).push("style",t);var u=i;(n.updateQueue=u)&&(n.flags|=4)}};Ic=function(e,n,t,r){t!==r&&(n.flags|=4)};function ht(e,n){if(!L)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ne(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function ep(e,n,t){var r=n.pendingProps;switch(rs(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ne(n),null;case 1:return de(n.type)&&Lr(),ne(n),null;case 3:return r=n.stateNode,et(),I(ue),I(re),ps(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ur(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,_e!==null&&(Di(_e),_e=null))),Ni(e,n),ne(n),null;case 5:ds(n);var a=xn(Wt.current);if(t=n.type,e!==null&&n.stateNode!=null)Dc(e,n,t,r,a),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(v(166));return ne(n),null}if(e=xn(Le.current),ur(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[Ie]=n,r[Ot]=i,e=(n.mode&1)!==0,t){case"dialog":D("cancel",r),D("close",r);break;case"iframe":case"object":case"embed":D("load",r);break;case"video":case"audio":for(a=0;a<bt.length;a++)D(bt[a],r);break;case"source":D("error",r);break;case"img":case"image":case"link":D("error",r),D("load",r);break;case"details":D("toggle",r);break;case"input":As(r,i),D("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},D("invalid",r);break;case"textarea":js(r,i),D("invalid",r)}Za(t,i),a=null;for(var s in i)if(i.hasOwnProperty(s)){var l=i[s];s==="children"?typeof l=="string"?r.textContent!==l&&(i.suppressHydrationWarning!==!0&&cr(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&cr(r.textContent,l,e),a=["children",""+l]):_t.hasOwnProperty(s)&&l!=null&&s==="onScroll"&&D("scroll",r)}switch(t){case"input":nr(r),Os(r,i,!0);break;case"textarea":nr(r),Ws(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Fr)}r=a,n.updateQueue=r,r!==null&&(n.flags|=4)}else{s=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=oo(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(t,{is:r.is}):(e=s.createElement(t),t==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,t),e[Ie]=n,e[Ot]=r,Pc(e,n,!1,!1),n.stateNode=e;e:{switch(s=ei(t,r),t){case"dialog":D("cancel",e),D("close",e),a=r;break;case"iframe":case"object":case"embed":D("load",e),a=r;break;case"video":case"audio":for(a=0;a<bt.length;a++)D(bt[a],e);a=r;break;case"source":D("error",e),a=r;break;case"img":case"image":case"link":D("error",e),D("load",e),a=r;break;case"details":D("toggle",e),a=r;break;case"input":As(e,r),a=Ka(e,r),D("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=j({},r,{value:void 0}),D("invalid",e);break;case"textarea":js(e,r),a=Ja(e,r),D("invalid",e);break;default:a=r}Za(t,a),l=a;for(i in l)if(l.hasOwnProperty(i)){var o=l[i];i==="style"?po(e,o):i==="dangerouslySetInnerHTML"?(o=o?o.__html:void 0,o!=null&&co(e,o)):i==="children"?typeof o=="string"?(t!=="textarea"||o!=="")&&zt(e,o):typeof o=="number"&&zt(e,""+o):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(_t.hasOwnProperty(i)?o!=null&&i==="onScroll"&&D("scroll",e):o!=null&&Ui(e,i,o,s))}switch(t){case"input":nr(e),Os(e,r,!1);break;case"textarea":nr(e),Ws(e);break;case"option":r.value!=null&&e.setAttribute("value",""+un(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Gn(e,!!r.multiple,i,!1):r.defaultValue!=null&&Gn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Fr)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return ne(n),null;case 6:if(e&&n.stateNode!=null)Ic(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(v(166));if(t=xn(Wt.current),xn(Le.current),ur(n)){if(r=n.stateNode,t=n.memoizedProps,r[Ie]=n,(i=r.nodeValue!==t)&&(e=me,e!==null))switch(e.tag){case 3:cr(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&cr(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[Ie]=n,n.stateNode=r}return ne(n),null;case 13:if(I(A),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(L&&he!==null&&n.mode&1&&!(n.flags&128))Zo(),qn(),n.flags|=98560,i=!1;else if(i=ur(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(v(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(v(317));i[Ie]=n}else qn(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;ne(n),i=!1}else _e!==null&&(Di(_e),_e=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||A.current&1?Q===0&&(Q=3):Ss())),n.updateQueue!==null&&(n.flags|=4),ne(n),null);case 4:return et(),Ni(e,n),e===null&&Lt(n.stateNode.containerInfo),ne(n),null;case 10:return ls(n.type._context),ne(n),null;case 17:return de(n.type)&&Lr(),ne(n),null;case 19:if(I(A),i=n.memoizedState,i===null)return ne(n),null;if(r=(n.flags&128)!==0,s=i.rendering,s===null)if(r)ht(i,!1);else{if(Q!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(s=Gr(e),s!==null){for(n.flags|=128,ht(i,!1),r=s.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return P(A,A.current&1|2),n.child}e=e.sibling}i.tail!==null&&G()>tt&&(n.flags|=128,r=!0,ht(i,!1),n.lanes=4194304)}else{if(!r)if(e=Gr(s),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),ht(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!L)return ne(n),null}else 2*G()-i.renderingStartTime>tt&&t!==1073741824&&(n.flags|=128,r=!0,ht(i,!1),n.lanes=4194304);i.isBackwards?(s.sibling=n.child,n.child=s):(t=i.last,t!==null?t.sibling=s:n.child=s,i.last=s)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=G(),n.sibling=null,t=A.current,P(A,r?t&1|2:t&1),n):(ne(n),null);case 22:case 23:return Rs(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?fe&1073741824&&(ne(n),n.subtreeFlags&6&&(n.flags|=8192)):ne(n),null;case 24:return null;case 25:return null}throw Error(v(156,n.tag))}function np(e,n){switch(rs(n),n.tag){case 1:return de(n.type)&&Lr(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return et(),I(ue),I(re),ps(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return ds(n),null;case 13:if(I(A),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(v(340));qn()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return I(A),null;case 4:return et(),null;case 10:return ls(n.type._context),null;case 22:case 23:return Rs(),null;case 24:return null;default:return null}}var fr=!1,te=!1,tp=typeof WeakSet=="function"?WeakSet:Set,x=null;function Un(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){W(e,n,r)}else t.current=null}function Ti(e,n,t){try{t()}catch(r){W(e,n,r)}}var zl=!1;function rp(e,n){if(ui=Pr,e=jo(),ns(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var a=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var s=0,l=-1,o=-1,u=0,m=0,h=e,f=null;n:for(;;){for(var y;h!==t||a!==0&&h.nodeType!==3||(l=s+a),h!==i||r!==0&&h.nodeType!==3||(o=s+r),h.nodeType===3&&(s+=h.nodeValue.length),(y=h.firstChild)!==null;)f=h,h=y;for(;;){if(h===e)break n;if(f===t&&++u===a&&(l=s),f===i&&++m===r&&(o=s),(y=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=y}t=l===-1||o===-1?null:{start:l,end:o}}else t=null}t=t||{start:0,end:0}}else t=null;for(di={focusedElem:e,selectionRange:t},Pr=!1,x=n;x!==null;)if(n=x,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,x=e;else for(;x!==null;){n=x;try{var b=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var w=b.memoizedProps,F=b.memoizedState,d=n.stateNode,c=d.getSnapshotBeforeUpdate(n.elementType===n.type?w:Te(n.type,w),F);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=n.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(g){W(n,n.return,g)}if(e=n.sibling,e!==null){e.return=n.return,x=e;break}x=n.return}return b=zl,zl=!1,b}function Nt(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var i=a.destroy;a.destroy=void 0,i!==void 0&&Ti(n,t,i)}a=a.next}while(a!==r)}}function sa(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Bi(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Fc(e){var n=e.alternate;n!==null&&(e.alternate=null,Fc(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[Ie],delete n[Ot],delete n[hi],delete n[Od],delete n[jd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Lc(e){return e.tag===5||e.tag===3||e.tag===4}function El(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Lc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _i(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Fr));else if(r!==4&&(e=e.child,e!==null))for(_i(e,n,t),e=e.sibling;e!==null;)_i(e,n,t),e=e.sibling}function zi(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(zi(e,n,t),e=e.sibling;e!==null;)zi(e,n,t),e=e.sibling}var J=null,Be=!1;function Ke(e,n,t){for(t=t.child;t!==null;)Ac(e,n,t),t=t.sibling}function Ac(e,n,t){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(qr,t)}catch{}switch(t.tag){case 5:te||Un(t,n);case 6:var r=J,a=Be;J=null,Ke(e,n,t),J=r,Be=a,J!==null&&(Be?(e=J,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):J.removeChild(t.stateNode));break;case 18:J!==null&&(Be?(e=J,t=t.stateNode,e.nodeType===8?Ma(e.parentNode,t):e.nodeType===1&&Ma(e,t),Dt(e)):Ma(J,t.stateNode));break;case 4:r=J,a=Be,J=t.stateNode.containerInfo,Be=!0,Ke(e,n,t),J=r,Be=a;break;case 0:case 11:case 14:case 15:if(!te&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var i=a,s=i.destroy;i=i.tag,s!==void 0&&(i&2||i&4)&&Ti(t,n,s),a=a.next}while(a!==r)}Ke(e,n,t);break;case 1:if(!te&&(Un(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(l){W(t,n,l)}Ke(e,n,t);break;case 21:Ke(e,n,t);break;case 22:t.mode&1?(te=(r=te)||t.memoizedState!==null,Ke(e,n,t),te=r):Ke(e,n,t);break;default:Ke(e,n,t)}}function Ml(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new tp),n.forEach(function(r){var a=pp.bind(null,e,r);t.has(r)||(t.add(r),r.then(a,a))})}}function Ne(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var a=t[r];try{var i=e,s=n,l=s;e:for(;l!==null;){switch(l.tag){case 5:J=l.stateNode,Be=!1;break e;case 3:J=l.stateNode.containerInfo,Be=!0;break e;case 4:J=l.stateNode.containerInfo,Be=!0;break e}l=l.return}if(J===null)throw Error(v(160));Ac(i,s,a),J=null,Be=!1;var o=a.alternate;o!==null&&(o.return=null),a.return=null}catch(u){W(a,n,u)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Oc(n,e),n=n.sibling}function Oc(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ne(n,e),Pe(e),r&4){try{Nt(3,e,e.return),sa(3,e)}catch(w){W(e,e.return,w)}try{Nt(5,e,e.return)}catch(w){W(e,e.return,w)}}break;case 1:Ne(n,e),Pe(e),r&512&&t!==null&&Un(t,t.return);break;case 5:if(Ne(n,e),Pe(e),r&512&&t!==null&&Un(t,t.return),e.flags&32){var a=e.stateNode;try{zt(a,"")}catch(w){W(e,e.return,w)}}if(r&4&&(a=e.stateNode,a!=null)){var i=e.memoizedProps,s=t!==null?t.memoizedProps:i,l=e.type,o=e.updateQueue;if(e.updateQueue=null,o!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&so(a,i),ei(l,s);var u=ei(l,i);for(s=0;s<o.length;s+=2){var m=o[s],h=o[s+1];m==="style"?po(a,h):m==="dangerouslySetInnerHTML"?co(a,h):m==="children"?zt(a,h):Ui(a,m,h,u)}switch(l){case"input":Ya(a,i);break;case"textarea":lo(a,i);break;case"select":var f=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?Gn(a,!!i.multiple,y,!1):f!==!!i.multiple&&(i.defaultValue!=null?Gn(a,!!i.multiple,i.defaultValue,!0):Gn(a,!!i.multiple,i.multiple?[]:"",!1))}a[Ot]=i}catch(w){W(e,e.return,w)}}break;case 6:if(Ne(n,e),Pe(e),r&4){if(e.stateNode===null)throw Error(v(162));a=e.stateNode,i=e.memoizedProps;try{a.nodeValue=i}catch(w){W(e,e.return,w)}}break;case 3:if(Ne(n,e),Pe(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{Dt(n.containerInfo)}catch(w){W(e,e.return,w)}break;case 4:Ne(n,e),Pe(e);break;case 13:Ne(n,e),Pe(e),a=e.child,a.flags&8192&&(i=a.memoizedState!==null,a.stateNode.isHidden=i,!i||a.alternate!==null&&a.alternate.memoizedState!==null||(xs=G())),r&4&&Ml(e);break;case 22:if(m=t!==null&&t.memoizedState!==null,e.mode&1?(te=(u=te)||m,Ne(n,e),te=u):Ne(n,e),Pe(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!m&&e.mode&1)for(x=e,m=e.child;m!==null;){for(h=x=m;x!==null;){switch(f=x,y=f.child,f.tag){case 0:case 11:case 14:case 15:Nt(4,f,f.return);break;case 1:Un(f,f.return);var b=f.stateNode;if(typeof b.componentWillUnmount=="function"){r=f,t=f.return;try{n=r,b.props=n.memoizedProps,b.state=n.memoizedState,b.componentWillUnmount()}catch(w){W(r,t,w)}}break;case 5:Un(f,f.return);break;case 22:if(f.memoizedState!==null){Dl(h);continue}}y!==null?(y.return=f,x=y):Dl(h)}m=m.sibling}e:for(m=null,h=e;;){if(h.tag===5){if(m===null){m=h;try{a=h.stateNode,u?(i=a.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=h.stateNode,o=h.memoizedProps.style,s=o!=null&&o.hasOwnProperty("display")?o.display:null,l.style.display=uo("display",s))}catch(w){W(e,e.return,w)}}}else if(h.tag===6){if(m===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(w){W(e,e.return,w)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;m===h&&(m=null),h=h.return}m===h&&(m=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ne(n,e),Pe(e),r&4&&Ml(e);break;case 21:break;default:Ne(n,e),Pe(e)}}function Pe(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Lc(t)){var r=t;break e}t=t.return}throw Error(v(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(zt(a,""),r.flags&=-33);var i=El(e);zi(e,i,a);break;case 3:case 4:var s=r.stateNode.containerInfo,l=El(e);_i(e,l,s);break;default:throw Error(v(161))}}catch(o){W(e,e.return,o)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function ap(e,n,t){x=e,jc(e)}function jc(e,n,t){for(var r=(e.mode&1)!==0;x!==null;){var a=x,i=a.child;if(a.tag===22&&r){var s=a.memoizedState!==null||fr;if(!s){var l=a.alternate,o=l!==null&&l.memoizedState!==null||te;l=fr;var u=te;if(fr=s,(te=o)&&!u)for(x=a;x!==null;)s=x,o=s.child,s.tag===22&&s.memoizedState!==null?Il(a):o!==null?(o.return=s,x=o):Il(a);for(;i!==null;)x=i,jc(i),i=i.sibling;x=a,fr=l,te=u}Pl(e)}else a.subtreeFlags&8772&&i!==null?(i.return=a,x=i):Pl(e)}}function Pl(e){for(;x!==null;){var n=x;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:te||sa(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!te)if(t===null)r.componentDidMount();else{var a=n.elementType===n.type?t.memoizedProps:Te(n.type,t.memoizedProps);r.componentDidUpdate(a,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&vl(n,i,r);break;case 3:var s=n.updateQueue;if(s!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}vl(n,s,t)}break;case 5:var l=n.stateNode;if(t===null&&n.flags&4){t=l;var o=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":o.autoFocus&&t.focus();break;case"img":o.src&&(t.src=o.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var u=n.alternate;if(u!==null){var m=u.memoizedState;if(m!==null){var h=m.dehydrated;h!==null&&Dt(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}te||n.flags&512&&Bi(n)}catch(f){W(n,n.return,f)}}if(n===e){x=null;break}if(t=n.sibling,t!==null){t.return=n.return,x=t;break}x=n.return}}function Dl(e){for(;x!==null;){var n=x;if(n===e){x=null;break}var t=n.sibling;if(t!==null){t.return=n.return,x=t;break}x=n.return}}function Il(e){for(;x!==null;){var n=x;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{sa(4,n)}catch(o){W(n,t,o)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var a=n.return;try{r.componentDidMount()}catch(o){W(n,a,o)}}var i=n.return;try{Bi(n)}catch(o){W(n,i,o)}break;case 5:var s=n.return;try{Bi(n)}catch(o){W(n,s,o)}}}catch(o){W(n,n.return,o)}if(n===e){x=null;break}var l=n.sibling;if(l!==null){l.return=n.return,x=l;break}x=n.return}}var ip=Math.ceil,Qr=Qe.ReactCurrentDispatcher,bs=Qe.ReactCurrentOwner,ke=Qe.ReactCurrentBatchConfig,E=0,X=null,V=null,q=0,fe=0,Hn=fn(0),Q=0,Vt=null,Tn=0,la=0,ws=0,Tt=null,oe=null,xs=0,tt=1/0,Ae=null,Kr=!1,Ei=null,ln=null,hr=!1,en=null,Yr=0,Bt=0,Mi=null,Cr=-1,Nr=0;function ie(){return E&6?G():Cr!==-1?Cr:Cr=G()}function on(e){return e.mode&1?E&2&&q!==0?q&-q:Ud.transition!==null?(Nr===0&&(Nr=So()),Nr):(e=M,e!==0||(e=window.event,e=e===void 0?16:Eo(e.type)),e):1}function Ee(e,n,t,r){if(50<Bt)throw Bt=0,Mi=null,Error(v(185));Qt(e,t,r),(!(E&2)||e!==X)&&(e===X&&(!(E&2)&&(la|=t),Q===4&&qe(e,q)),pe(e,r),t===1&&E===0&&!(n.mode&1)&&(tt=G()+500,ra&&hn()))}function pe(e,n){var t=e.callbackNode;Uu(e,n);var r=Mr(e,e===X?q:0);if(r===0)t!==null&&Gs(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Gs(t),n===1)e.tag===0?Wd(Fl.bind(null,e)):Xo(Fl.bind(null,e)),Ld(function(){!(E&6)&&hn()}),t=null;else{switch(Co(r)){case 1:t=Qi;break;case 4:t=ko;break;case 16:t=Er;break;case 536870912:t=Ro;break;default:t=Er}t=Kc(t,Wc.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Wc(e,n){if(Cr=-1,Nr=0,E&6)throw Error(v(327));var t=e.callbackNode;if(Yn()&&e.callbackNode!==t)return null;var r=Mr(e,e===X?q:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Xr(e,r);else{n=r;var a=E;E|=2;var i=Hc();(X!==e||q!==n)&&(Ae=null,tt=G()+500,kn(e,n));do try{op();break}catch(l){Uc(e,l)}while(!0);ss(),Qr.current=i,E=a,V!==null?n=0:(X=null,q=0,n=Q)}if(n!==0){if(n===2&&(a=ii(e),a!==0&&(r=a,n=Pi(e,a))),n===1)throw t=Vt,kn(e,0),qe(e,r),pe(e,G()),t;if(n===6)qe(e,r);else{if(a=e.current.alternate,!(r&30)&&!sp(a)&&(n=Xr(e,r),n===2&&(i=ii(e),i!==0&&(r=i,n=Pi(e,i))),n===1))throw t=Vt,kn(e,0),qe(e,r),pe(e,G()),t;switch(e.finishedWork=a,e.finishedLanes=r,n){case 0:case 1:throw Error(v(345));case 2:yn(e,oe,Ae);break;case 3:if(qe(e,r),(r&130023424)===r&&(n=xs+500-G(),10<n)){if(Mr(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){ie(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=fi(yn.bind(null,e,oe,Ae),n);break}yn(e,oe,Ae);break;case 4:if(qe(e,r),(r&4194240)===r)break;for(n=e.eventTimes,a=-1;0<r;){var s=31-ze(r);i=1<<s,s=n[s],s>a&&(a=s),r&=~i}if(r=a,r=G()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*ip(r/1960))-r,10<r){e.timeoutHandle=fi(yn.bind(null,e,oe,Ae),r);break}yn(e,oe,Ae);break;case 5:yn(e,oe,Ae);break;default:throw Error(v(329))}}}return pe(e,G()),e.callbackNode===t?Wc.bind(null,e):null}function Pi(e,n){var t=Tt;return e.current.memoizedState.isDehydrated&&(kn(e,n).flags|=256),e=Xr(e,n),e!==2&&(n=oe,oe=t,n!==null&&Di(n)),e}function Di(e){oe===null?oe=e:oe.push.apply(oe,e)}function sp(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var a=t[r],i=a.getSnapshot;a=a.value;try{if(!Me(i(),a))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function qe(e,n){for(n&=~ws,n&=~la,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-ze(n),r=1<<t;e[t]=-1,n&=~r}}function Fl(e){if(E&6)throw Error(v(327));Yn();var n=Mr(e,0);if(!(n&1))return pe(e,G()),null;var t=Xr(e,n);if(e.tag!==0&&t===2){var r=ii(e);r!==0&&(n=r,t=Pi(e,r))}if(t===1)throw t=Vt,kn(e,0),qe(e,n),pe(e,G()),t;if(t===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,yn(e,oe,Ae),pe(e,G()),null}function ks(e,n){var t=E;E|=1;try{return e(n)}finally{E=t,E===0&&(tt=G()+500,ra&&hn())}}function Bn(e){en!==null&&en.tag===0&&!(E&6)&&Yn();var n=E;E|=1;var t=ke.transition,r=M;try{if(ke.transition=null,M=1,e)return e()}finally{M=r,ke.transition=t,E=n,!(E&6)&&hn()}}function Rs(){fe=Hn.current,I(Hn)}function kn(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Fd(t)),V!==null)for(t=V.return;t!==null;){var r=t;switch(rs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Lr();break;case 3:et(),I(ue),I(re),ps();break;case 5:ds(r);break;case 4:et();break;case 13:I(A);break;case 19:I(A);break;case 10:ls(r.type._context);break;case 22:case 23:Rs()}t=t.return}if(X=e,V=e=cn(e.current,null),q=fe=n,Q=0,Vt=null,ws=la=Tn=0,oe=Tt=null,wn!==null){for(n=0;n<wn.length;n++)if(t=wn[n],r=t.interleaved,r!==null){t.interleaved=null;var a=r.next,i=t.pending;if(i!==null){var s=i.next;i.next=a,r.next=s}t.pending=r}wn=null}return e}function Uc(e,n){do{var t=V;try{if(ss(),kr.current=$r,Vr){for(var r=O.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}Vr=!1}if(Nn=0,Y=$=O=null,Ct=!1,Ut=0,bs.current=null,t===null||t.return===null){Q=1,Vt=n,V=null;break}e:{var i=e,s=t.return,l=t,o=n;if(n=q,l.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){var u=o,m=l,h=m.tag;if(!(m.mode&1)&&(h===0||h===11||h===15)){var f=m.alternate;f?(m.updateQueue=f.updateQueue,m.memoizedState=f.memoizedState,m.lanes=f.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Rl(s);if(y!==null){y.flags&=-257,Sl(y,s,l,i,n),y.mode&1&&kl(i,u,n),n=y,o=u;var b=n.updateQueue;if(b===null){var w=new Set;w.add(o),n.updateQueue=w}else b.add(o);break e}else{if(!(n&1)){kl(i,u,n),Ss();break e}o=Error(v(426))}}else if(L&&l.mode&1){var F=Rl(s);if(F!==null){!(F.flags&65536)&&(F.flags|=256),Sl(F,s,l,i,n),as(nt(o,l));break e}}i=o=nt(o,l),Q!==4&&(Q=2),Tt===null?Tt=[i]:Tt.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var d=Cc(i,o,n);gl(i,d);break e;case 1:l=o;var c=i.type,p=i.stateNode;if(!(i.flags&128)&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(ln===null||!ln.has(p)))){i.flags|=65536,n&=-n,i.lanes|=n;var g=Nc(i,l,n);gl(i,g);break e}}i=i.return}while(i!==null)}Vc(t)}catch(k){n=k,V===t&&t!==null&&(V=t=t.return);continue}break}while(!0)}function Hc(){var e=Qr.current;return Qr.current=$r,e===null?$r:e}function Ss(){(Q===0||Q===3||Q===2)&&(Q=4),X===null||!(Tn&268435455)&&!(la&268435455)||qe(X,q)}function Xr(e,n){var t=E;E|=2;var r=Hc();(X!==e||q!==n)&&(Ae=null,kn(e,n));do try{lp();break}catch(a){Uc(e,a)}while(!0);if(ss(),E=t,Qr.current=r,V!==null)throw Error(v(261));return X=null,q=0,Q}function lp(){for(;V!==null;)Gc(V)}function op(){for(;V!==null&&!Pu();)Gc(V)}function Gc(e){var n=Qc(e.alternate,e,fe);e.memoizedProps=e.pendingProps,n===null?Vc(e):V=n,bs.current=null}function Vc(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=np(t,n),t!==null){t.flags&=32767,V=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Q=6,V=null;return}}else if(t=ep(t,n,fe),t!==null){V=t;return}if(n=n.sibling,n!==null){V=n;return}V=n=e}while(n!==null);Q===0&&(Q=5)}function yn(e,n,t){var r=M,a=ke.transition;try{ke.transition=null,M=1,cp(e,n,t,r)}finally{ke.transition=a,M=r}return null}function cp(e,n,t,r){do Yn();while(en!==null);if(E&6)throw Error(v(327));t=e.finishedWork;var a=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(Hu(e,i),e===X&&(V=X=null,q=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||hr||(hr=!0,Kc(Er,function(){return Yn(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=ke.transition,ke.transition=null;var s=M;M=1;var l=E;E|=4,bs.current=null,rp(e,t),Oc(t,e),_d(di),Pr=!!ui,di=ui=null,e.current=t,ap(t),Du(),E=l,M=s,ke.transition=i}else e.current=t;if(hr&&(hr=!1,en=e,Yr=a),i=e.pendingLanes,i===0&&(ln=null),Lu(t.stateNode),pe(e,G()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)a=n[t],r(a.value,{componentStack:a.stack,digest:a.digest});if(Kr)throw Kr=!1,e=Ei,Ei=null,e;return Yr&1&&e.tag!==0&&Yn(),i=e.pendingLanes,i&1?e===Mi?Bt++:(Bt=0,Mi=e):Bt=0,hn(),null}function Yn(){if(en!==null){var e=Co(Yr),n=ke.transition,t=M;try{if(ke.transition=null,M=16>e?16:e,en===null)var r=!1;else{if(e=en,en=null,Yr=0,E&6)throw Error(v(331));var a=E;for(E|=4,x=e.current;x!==null;){var i=x,s=i.child;if(x.flags&16){var l=i.deletions;if(l!==null){for(var o=0;o<l.length;o++){var u=l[o];for(x=u;x!==null;){var m=x;switch(m.tag){case 0:case 11:case 15:Nt(8,m,i)}var h=m.child;if(h!==null)h.return=m,x=h;else for(;x!==null;){m=x;var f=m.sibling,y=m.return;if(Fc(m),m===u){x=null;break}if(f!==null){f.return=y,x=f;break}x=y}}}var b=i.alternate;if(b!==null){var w=b.child;if(w!==null){b.child=null;do{var F=w.sibling;w.sibling=null,w=F}while(w!==null)}}x=i}}if(i.subtreeFlags&2064&&s!==null)s.return=i,x=s;else e:for(;x!==null;){if(i=x,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Nt(9,i,i.return)}var d=i.sibling;if(d!==null){d.return=i.return,x=d;break e}x=i.return}}var c=e.current;for(x=c;x!==null;){s=x;var p=s.child;if(s.subtreeFlags&2064&&p!==null)p.return=s,x=p;else e:for(s=c;x!==null;){if(l=x,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:sa(9,l)}}catch(k){W(l,l.return,k)}if(l===s){x=null;break e}var g=l.sibling;if(g!==null){g.return=l.return,x=g;break e}x=l.return}}if(E=a,hn(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(qr,e)}catch{}r=!0}return r}finally{M=t,ke.transition=n}}return!1}function Ll(e,n,t){n=nt(t,n),n=Cc(e,n,1),e=sn(e,n,1),n=ie(),e!==null&&(Qt(e,1,n),pe(e,n))}function W(e,n,t){if(e.tag===3)Ll(e,e,t);else for(;n!==null;){if(n.tag===3){Ll(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ln===null||!ln.has(r))){e=nt(t,e),e=Nc(n,e,1),n=sn(n,e,1),e=ie(),n!==null&&(Qt(n,1,e),pe(n,e));break}}n=n.return}}function up(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=ie(),e.pingedLanes|=e.suspendedLanes&t,X===e&&(q&t)===t&&(Q===4||Q===3&&(q&130023424)===q&&500>G()-xs?kn(e,0):ws|=t),pe(e,n)}function $c(e,n){n===0&&(e.mode&1?(n=ar,ar<<=1,!(ar&130023424)&&(ar=4194304)):n=1);var t=ie();e=Ve(e,n),e!==null&&(Qt(e,n,t),pe(e,t))}function dp(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),$c(e,t)}function pp(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(t=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(v(314))}r!==null&&r.delete(n),$c(e,t)}var Qc;Qc=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||ue.current)ce=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return ce=!1,Zd(e,n,t);ce=!!(e.flags&131072)}else ce=!1,L&&n.flags&1048576&&Jo(n,jr,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Sr(e,n),e=n.pendingProps;var a=Jn(n,re.current);Kn(n,t),a=hs(null,n,r,e,a,t);var i=ms();return n.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,de(r)?(i=!0,Ar(n)):i=!1,n.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,cs(n),a.updater=ia,n.stateNode=a,a._reactInternals=n,wi(n,r,e,t),n=Ri(null,n,r,!0,i,t)):(n.tag=0,L&&i&&ts(n),ae(null,n,a,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Sr(e,n),e=n.pendingProps,a=r._init,r=a(r._payload),n.type=r,a=n.tag=hp(r),e=Te(r,e),a){case 0:n=ki(null,n,r,e,t);break e;case 1:n=Tl(null,n,r,e,t);break e;case 11:n=Cl(null,n,r,e,t);break e;case 14:n=Nl(null,n,r,Te(r.type,e),t);break e}throw Error(v(306,r,""))}return n;case 0:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Te(r,a),ki(e,n,r,a,t);case 1:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Te(r,a),Tl(e,n,r,a,t);case 3:e:{if(zc(n),e===null)throw Error(v(387));r=n.pendingProps,i=n.memoizedState,a=i.element,rc(e,n),Hr(n,r,null,t);var s=n.memoizedState;if(r=s.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){a=nt(Error(v(423)),n),n=Bl(e,n,r,t,a);break e}else if(r!==a){a=nt(Error(v(424)),n),n=Bl(e,n,r,t,a);break e}else for(he=an(n.stateNode.containerInfo.firstChild),me=n,L=!0,_e=null,t=nc(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(qn(),r===a){n=$e(e,n,t);break e}ae(e,n,r,t)}n=n.child}return n;case 5:return ac(n),e===null&&vi(n),r=n.type,a=n.pendingProps,i=e!==null?e.memoizedProps:null,s=a.children,pi(r,a)?s=null:i!==null&&pi(r,i)&&(n.flags|=32),_c(e,n),ae(e,n,s,t),n.child;case 6:return e===null&&vi(n),null;case 13:return Ec(e,n,t);case 4:return us(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Zn(n,null,r,t):ae(e,n,r,t),n.child;case 11:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Te(r,a),Cl(e,n,r,a,t);case 7:return ae(e,n,n.pendingProps,t),n.child;case 8:return ae(e,n,n.pendingProps.children,t),n.child;case 12:return ae(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,a=n.pendingProps,i=n.memoizedProps,s=a.value,P(Wr,r._currentValue),r._currentValue=s,i!==null)if(Me(i.value,s)){if(i.children===a.children&&!ue.current){n=$e(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var l=i.dependencies;if(l!==null){s=i.child;for(var o=l.firstContext;o!==null;){if(o.context===r){if(i.tag===1){o=Ue(-1,t&-t),o.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var m=u.pending;m===null?o.next=o:(o.next=m.next,m.next=o),u.pending=o}}i.lanes|=t,o=i.alternate,o!==null&&(o.lanes|=t),yi(i.return,t,n),l.lanes|=t;break}o=o.next}}else if(i.tag===10)s=i.type===n.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(v(341));s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),yi(s,t,n),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===n){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}ae(e,n,a.children,t),n=n.child}return n;case 9:return a=n.type,r=n.pendingProps.children,Kn(n,t),a=Re(a),r=r(a),n.flags|=1,ae(e,n,r,t),n.child;case 14:return r=n.type,a=Te(r,n.pendingProps),a=Te(r.type,a),Nl(e,n,r,a,t);case 15:return Tc(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:Te(r,a),Sr(e,n),n.tag=1,de(r)?(e=!0,Ar(n)):e=!1,Kn(n,t),Sc(n,r,a),wi(n,r,a,t),Ri(null,n,r,!0,e,t);case 19:return Mc(e,n,t);case 22:return Bc(e,n,t)}throw Error(v(156,n.tag))};function Kc(e,n){return xo(e,n)}function fp(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xe(e,n,t,r){return new fp(e,n,t,r)}function Cs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function hp(e){if(typeof e=="function")return Cs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Gi)return 11;if(e===Vi)return 14}return 2}function cn(e,n){var t=e.alternate;return t===null?(t=xe(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function Tr(e,n,t,r,a,i){var s=2;if(r=e,typeof e=="function")Cs(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Pn:return Rn(t.children,a,i,n);case Hi:s=8,a|=8;break;case Ga:return e=xe(12,t,n,a|2),e.elementType=Ga,e.lanes=i,e;case Va:return e=xe(13,t,n,a),e.elementType=Va,e.lanes=i,e;case $a:return e=xe(19,t,n,a),e.elementType=$a,e.lanes=i,e;case ro:return oa(t,a,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case no:s=10;break e;case to:s=9;break e;case Gi:s=11;break e;case Vi:s=14;break e;case Ye:s=16,r=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return n=xe(s,t,n,a),n.elementType=e,n.type=r,n.lanes=i,n}function Rn(e,n,t,r){return e=xe(7,e,r,n),e.lanes=t,e}function oa(e,n,t,r){return e=xe(22,e,r,n),e.elementType=ro,e.lanes=t,e.stateNode={isHidden:!1},e}function ja(e,n,t){return e=xe(6,e,null,n),e.lanes=t,e}function Wa(e,n,t){return n=xe(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function mp(e,n,t,r,a){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xa(0),this.expirationTimes=xa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xa(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Ns(e,n,t,r,a,i,s,l,o){return e=new mp(e,n,t,l,o),n===1?(n=1,i===!0&&(n|=8)):n=0,i=xe(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},cs(i),e}function gp(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Mn,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Yc(e){if(!e)return dn;e=e._reactInternals;e:{if(zn(e)!==e||e.tag!==1)throw Error(v(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(de(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(v(171))}if(e.tag===1){var t=e.type;if(de(t))return Yo(e,t,n)}return n}function Xc(e,n,t,r,a,i,s,l,o){return e=Ns(t,r,!0,e,a,i,s,l,o),e.context=Yc(null),t=e.current,r=ie(),a=on(t),i=Ue(r,a),i.callback=n??null,sn(t,i,a),e.current.lanes=a,Qt(e,a,r),pe(e,r),e}function ca(e,n,t,r){var a=n.current,i=ie(),s=on(a);return t=Yc(t),n.context===null?n.context=t:n.pendingContext=t,n=Ue(i,s),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=sn(a,n,s),e!==null&&(Ee(e,a,s,i),xr(e,a,s)),s}function Jr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Al(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Ts(e,n){Al(e,n),(e=e.alternate)&&Al(e,n)}function vp(){return null}var Jc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Bs(e){this._internalRoot=e}ua.prototype.render=Bs.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(v(409));ca(e,n,null,null)};ua.prototype.unmount=Bs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Bn(function(){ca(null,e,null,null)}),n[Ge]=null}};function ua(e){this._internalRoot=e}ua.prototype.unstable_scheduleHydration=function(e){if(e){var n=Bo();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Je.length&&n!==0&&n<Je[t].priority;t++);Je.splice(t,0,e),t===0&&zo(e)}};function _s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function da(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ol(){}function yp(e,n,t,r,a){if(a){if(typeof r=="function"){var i=r;r=function(){var u=Jr(s);i.call(u)}}var s=Xc(n,r,e,0,null,!1,!1,"",Ol);return e._reactRootContainer=s,e[Ge]=s.current,Lt(e.nodeType===8?e.parentNode:e),Bn(),s}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var u=Jr(o);l.call(u)}}var o=Ns(e,0,!1,null,null,!1,!1,"",Ol);return e._reactRootContainer=o,e[Ge]=o.current,Lt(e.nodeType===8?e.parentNode:e),Bn(function(){ca(n,o,t,r)}),o}function pa(e,n,t,r,a){var i=t._reactRootContainer;if(i){var s=i;if(typeof a=="function"){var l=a;a=function(){var o=Jr(s);l.call(o)}}ca(n,s,e,a)}else s=yp(t,n,e,a,r);return Jr(s)}No=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=yt(n.pendingLanes);t!==0&&(Ki(n,t|1),pe(n,G()),!(E&6)&&(tt=G()+500,hn()))}break;case 13:Bn(function(){var r=Ve(e,1);if(r!==null){var a=ie();Ee(r,e,1,a)}}),Ts(e,1)}};Yi=function(e){if(e.tag===13){var n=Ve(e,134217728);if(n!==null){var t=ie();Ee(n,e,134217728,t)}Ts(e,134217728)}};To=function(e){if(e.tag===13){var n=on(e),t=Ve(e,n);if(t!==null){var r=ie();Ee(t,e,n,r)}Ts(e,n)}};Bo=function(){return M};_o=function(e,n){var t=M;try{return M=e,n()}finally{M=t}};ti=function(e,n,t){switch(n){case"input":if(Ya(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var a=ta(r);if(!a)throw Error(v(90));io(r),Ya(r,a)}}}break;case"textarea":lo(e,t);break;case"select":n=t.value,n!=null&&Gn(e,!!t.multiple,n,!1)}};mo=ks;go=Bn;var bp={usingClientEntryPoint:!1,Events:[Yt,Ln,ta,fo,ho,ks]},mt={findFiberByHostInstance:bn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wp={bundleType:mt.bundleType,version:mt.version,rendererPackageName:mt.rendererPackageName,rendererConfig:mt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=bo(e),e===null?null:e.stateNode},findFiberByHostInstance:mt.findFiberByHostInstance||vp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var mr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!mr.isDisabled&&mr.supportsFiber)try{qr=mr.inject(wp),Fe=mr}catch{}}ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bp;ve.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_s(n))throw Error(v(200));return gp(e,n,null,t)};ve.createRoot=function(e,n){if(!_s(e))throw Error(v(299));var t=!1,r="",a=Jc;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),n=Ns(e,1,!1,null,null,t,!1,r,a),e[Ge]=n.current,Lt(e.nodeType===8?e.parentNode:e),new Bs(n)};ve.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=bo(n),e=e===null?null:e.stateNode,e};ve.flushSync=function(e){return Bn(e)};ve.hydrate=function(e,n,t){if(!da(n))throw Error(v(200));return pa(null,e,n,!0,t)};ve.hydrateRoot=function(e,n,t){if(!_s(e))throw Error(v(405));var r=t!=null&&t.hydratedSources||null,a=!1,i="",s=Jc;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),n=Xc(n,null,e,1,t??null,a,!1,i,s),e[Ge]=n.current,Lt(e),r)for(e=0;e<r.length;e++)t=r[e],a=t._getVersion,a=a(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,a]:n.mutableSourceEagerHydrationData.push(t,a);return new ua(n)};ve.render=function(e,n,t){if(!da(n))throw Error(v(200));return pa(null,e,n,!1,t)};ve.unmountComponentAtNode=function(e){if(!da(e))throw Error(v(40));return e._reactRootContainer?(Bn(function(){pa(null,null,e,!1,function(){e._reactRootContainer=null,e[Ge]=null})}),!0):!1};ve.unstable_batchedUpdates=ks;ve.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!da(t))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return pa(e,n,t,!1,r)};ve.version="18.3.1-next-f1338f8080-20240426";function qc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qc)}catch(e){console.error(e)}}qc(),Jl.exports=ve;var xp=Jl.exports,Zc,jl=xp;Zc=jl.createRoot,jl.hydrateRoot;const kp=`/* Release Center native DSH Client UI (v4: rich styling + branch pickers).
 * Mounts as tRc("打包中心") in conversation.view next to Chat / Trajectory.
 * Pure React via module loader; all colors come from --dsw-alias-* theme tokens (+ color-mix).
 * Communicates only with the Host route /dsh-release-center/api/* (no external webpage). */
window.__ModuleLoader__.load({
  id: "dsh-release-center",
  factory(require) {
    const React = require("react");
    const h = React.createElement;
    const { useState, useEffect, useRef, useCallback, useMemo } = React;
    // ---- i18n (zh default, en optional) ----
    const RC_EN = {"打包中心":"Build Center","生产":"Production","归档":"Archived","独立":"Independent","成功":"Success","失败":"Failed","已取消":"Cancelled","取消中":"Cancelling","排队中":"Queued","构建中":"Building","响应解析失败 HTTP ":"Failed to parse response (HTTP ","请求超时（超过 ":"Request timed out (over "," 秒），请稍后重试或检查服务状态":" s). Please retry later or check the service status","选择分支":"Select branch","重新拉取远程分支列表":"Refresh remote branch list","搜索分支名称（或输入新分支名回车）":"Search branches (or type a new name and press Enter)","无匹配分支（可回车使用输入的分支名）":"No match (press Enter to use the typed name)","正在加载分支列表…（也可直接输入分支名后按 Enter）":"Loading branches… (or type a name and press Enter)","分支":"Branch","使用分支名：":"Use branch name: ","路径与目录":"Paths & directories","默认工作区目录":"Default workspace directory","如 D:/workspace/demo（留空走干净 worktree 打包）":"e.g. D:/workspace/demo (empty = clean worktree builds)","数据与产物存放根目录":"Root directory for data & artifacts","默认 ~/.release-center-plugin/data":"Default ~/.release-center-plugin/data","默认打包分支（可在工作台一键选择）":"Default build branch (also pickable in the workbench)","如 feat-integration-test":"e.g. feat-integration-test","内部服务端口（默认 18765）":"Internal service port (default 18765)","后端子目录名":"Backend subdirectory name","前端子目录名":"Frontend subdirectory name","Maven / JDK 工具链":"Maven / JDK toolchain","Maven 本地仓库路径":"Maven local repository path","如 D:/maven-repo":"e.g. D:/maven-repo","Maven 额外参数":"Extra Maven arguments","JDK 路径（JAVA_HOME）":"JDK path (JAVA_HOME)","如 D:/jdks/corretto-8":"e.g. D:/jdks/corretto-8","Maven JVM 参数（MAVEN_OPTS）":"Maven JVM options (MAVEN_OPTS)","如 -Xmx1536m":"e.g. -Xmx1536m","Maven 命令或路径":"Maven command or path","mvn（Windows 自动用 mvn.cmd）":"mvn (mvn.cmd is used automatically on Windows)","使用内置 maven-settings.xml（私服镜像）":"Use the bundled maven-settings.xml (private mirror)","打包时跳过测试编译与执行（-Dmaven.test.skip=true，避免残留测试文件导致打包失败）":"Skip test compilation & execution when building (-Dmaven.test.skip=true; avoids stale test files breaking builds)","前端脚本与运行环境":"Frontend scripts & runtime","前端包管理器":"Frontend package manager","前端测试脚本名（留空按系统选）":"Frontend test script name (blank = auto by OS)","Windows: build:win / 其他: build":"Windows: build:win / others: build","前端生产脚本名（留空按系统选）":"Frontend production script name (blank = auto by OS)","Windows: prod:win / 其他: prod":"Windows: prod:win / others: prod","pnpm 命令或路径":"pnpm command or path","npm 命令或路径":"npm command or path","Python 解释器路径（留空自动检测）":"Python interpreter path (blank = auto-detect)","python 或 python3 绝对路径":"Absolute path to python / python3","网页端":"Web console","启用浏览器网页端（默认开启；关闭后仍可在 DSH 面板与对话工具中使用，浏览器打开内部端口将显示禁用提示）":"Enable the browser web console (on by default; when off, the DSH panel and Agent tools still work and the browser shows a disabled page)","端口必须是 1024–65535 之间的整数（建议保留默认 18765）":"Port must be an integer between 1024 and 65535 (keep the default 18765)","没有需要保存的修改":"No changes to save","配置已保存并生效":"Configuration saved and applied","保存失败：":"Save failed: ","放弃未保存修改":"Discard unsaved changes","有未保存的配置修改，确定放弃并重新读取吗？":"There are unsaved changes. Discard them and reload?","放弃修改":"Discard changes","已重新读取当前生效配置":"Reloaded the effective configuration","所有参数保存在用户插件配置（~/.release-center-plugin/config.json），保存后 Agent 工具与本面板同时生效。工作区、Maven、前端脚本与网页端开关立即生效；端口、数据目录、仓库目录等启动参数保存后请重启本地打包服务（如正在构建，会在任务结束后由插件自动重启）。":"All settings live in the user plugin config (~/.release-center-plugin/config.json) and apply to both Agent tools and this panel once saved. Workspace, Maven, frontend scripts and the web-console toggle apply immediately; startup options such as port, data directory and repo directory require restarting the local build service (if a build is running, the plugin restarts it automatically when the task finishes).","● 已修改":"● Modified","有 ":""," 项参数已修改待保存":" setting(s) modified, pending save","所有配置项与已生效参数一致":"All settings match the effective values","重新读取":"Reload","保存中…":"Saving…","保存配置":"Save settings","请确认操作":"Please confirm","确认":"Confirm","取消":"Cancel","本地分支：":"Local branch: ","远程分支：":"Remote branch: ","标签：":"Tags: ","查看此标签提交":"View commits of this tag","基于此标签新建分支…":"New branch from this tag…","删除本地标签 ":"Delete local tag ","删除本地标签":"Delete local tag","确认删除本地标签 ":"Delete local tag ","？（不影响远程标签）":"? (remote tags untouched)","删除":"Delete","删除标签":"Delete tag","更新合并此分支与同名远程 ":"Update-merge this branch with its remote ","（当前分支更新工作区）":" (updates the current worktree)","（不切换当前分支）":" (current branch not switched)","已最新":"Up to date","推送此分支到远程 ":"Push this branch to remote ","推送分支到远程":"Push branch to remote","将本地分支 ":"Push local branch "," 推送到 ":" to ","\\n\\n将推送 ":"\\n\\nWill push "," 个未推送提交。":" unpushed commit(s).","确认推送":"Confirm push","推送分支":"Push branch","自定义推送选项…（改目标分支名 / 安全强推）":"Advanced push options… (target branch name / safe force-push)","检出此分支（切换当前分支到 ":"Check out this branch (switch current branch to ","检出分支":"Check out branch","切换到分支 ":"Switch to branch ","？":"?","（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":" (git refuses if uncommitted changes would conflict)","检出":"Check out","当前已检出的分支":"Currently checked-out branch","查看此分支相对 ":"View commits this branch is ahead of "," 多出的未推送提交":" (unpushed)","合并与变基（作用于当前分支 ":"Merge & rebase (apply to current branch ","，与「更新此分支」不同)":", unlike \\"update this branch\\")","直接合并本地 ":"Merge local branch "," 到当前分支（Merge）":" into the current branch (Merge)","当前分支变基到此分支（Rebase onto ":"Rebase current branch onto this branch (Rebase onto ","基于此分支新建分支…":"New branch from this branch…","重命名此分支…":"Rename this branch…","删除本地分支（安全 -d）…":"Delete local branch (safe -d)…","删除本地分支":"Delete local branch","确认删除本地分支 ":"Delete local branch ","（未合并的分支 git 会拒绝）？":"? (git refuses unmerged branches)","删除分支":"Delete branch","强制删除本地分支（-D）…":"Force-delete local branch (-D)…","强制删除分支":"Force-delete branch","强制删除分支 ":"Force-delete branch "," 可能会丢失未合并的提交！确认？":" may lose unmerged commits! Confirm?","强制删除":"Force delete","抓取此远程分支最新提交（git fetch ":"Fetch latest commits of this remote branch (git fetch ","更新合并本地同名分支 ":"Update-merge local branch "," 与 ":" with ","推送当前分支到此远程分支 ":"Push the current branch to this remote branch ","检出为本地分支并跟踪（会切换分支）…":"Check out as local branch with tracking (switches branch)…","合并与变基到当前分支 ":"Merge & rebase into current branch ","合并到当前分支（Merge ":"Merge into current branch (Merge ","删除远程分支 ":"Delete remote branch ","删除远程分支":"Delete remote branch","确认从远程删除分支 ":"Delete remote branch ","会执行 git push ":"It runs git push ","，协作者也会受影响！":" — collaborators are affected too!","删除远程分支（基线分支受保护）":"Delete remote branch (baseline branches are protected)","优选到当前分支（Cherry-pick）":"Cherry-pick onto current branch","回退此提交（Revert，生成反向提交）":"Revert this commit (creates a reverse commit)","重置当前分支到此提交…":"Reset current branch to this commit…","基于此提交新建分支…":"New branch from this commit…","在此提交上创建标签…":"Create tag on this commit…","复制提交哈希 ":"Copy commit hash ","抓取远程分支 ":"Fetch remote branch ","已抓取远程分支 ":"Fetched remote branch "," 最新提交（本地没有同名分支，未切换分支）。如需修改可右键「检出为本地分支并跟踪」。":" latest commits (no local branch of the same name; current branch unchanged). Right-click \\"Check out as local branch with tracking\\" to work on it.","抓取远程分支失败：":"Failed to fetch remote branch: ","更新分支 ":"Update branch "," 到 ":" to ","分支 ":"Branch "," 已是其远程对应分支 ":" is already in sync with its remote branch "," 的最新状态（无需更新）。":" (nothing to update).","\\n\\n提示：该分支本地还有 ":"\\n\\nNote: this branch also has "," 个提交未推送到远程（可右键「推送此分支到远程」）。":" unpushed commit(s) locally (right-click \\"Push this branch to remote\\").","\\n\\n当前检出分支保持为 ":"\\n\\nThe current checked-out branch stays ","已将分支「":"Updated branch \\"","」更新到远程对应分支 ":"\\" to its remote branch "," 最新（拉入 ":" latest (pulled "," 个提交）✓":" commits) ✓","未切换分支：当前仍在 ":"Branch not switched: still on ","，工作区文件未改动。":", worktree untouched.","分支「":"Branch \\"","」与其远程已分叉":"\\" has diverged from its remote","对比对象是该分支自身的远程对应分支（不是当前分支）：":"The comparison is against this branch's own remote counterpart (not the current branch):","• 本地分支 ":"• Local branch "," 有 ":" has "," 个未推送提交":" unpushed commit(s)","• 远程 ":"• Remote "," 个新提交":" new commit(s)","\\n\\n选择「以远程为准更新」会把本地分支 ":"\\n\\nChoosing \\"Update to remote\\" resets the local branch "," 重置指向远程最新（覆盖本地未推送提交）；选择「取消」则不改动任何分支。当前分支 ":" to the remote latest (overwriting local unpushed commits); \\"Cancel\\" changes nothing. The current branch "," 始终保持不变。":" is never touched.","以远程为准更新此分支":"Update this branch to remote","取消更新":"Cancel update","确认覆盖本地分支 ":"Overwrite local branch ","再次确认：本地分支 ":"Final confirm: the "," 上未推送的 ":" branch's "," 个提交将不在该分支上保留（git reflog 仍可找回），覆盖为 ":" unpushed commit(s) will not stay on it (still recoverable via git reflog); it will be overwritten to "," 最新。确认执行？":" latest. Proceed?","确认覆盖":"Overwrite","已取消更新，分支 ":"Update cancelled; branch "," 保持原样。":" is untouched.","已将本地分支 ":"Aligned local branch "," 更新对齐到 ":" to ","（当前分支仍为 ":" (current branch still ","已取消更新：分支 ":"Update cancelled: branch "," 与当前分支 ":" and the current branch "," 均未改动。":" are both untouched.","当前分支 ":"Current branch "," 已快进到其远程对应分支 ":" has fast-forwarded to its remote branch "," 最新（更新 ":" latest (updated "," 分叉":" diverged","本地有 ":"Local: "," 个未推送提交，远程对应分支 ":" unpushed commit(s); its remote branch has "," 个新提交，无法直接快进。":" new commit(s); fast-forward is impossible.","请选择合并方式（只涉及当前分支与 ":"Choose how to integrate (only the current branch and ","Merge 合并远程更新":"Merge remote updates","Rebase 变基到远程":"Rebase onto remote","已取消更新，仓库保持原样。":"Update cancelled; repository untouched."," 已通过 ":" was updated via "," 更新到远程最新 ✓":" to the remote latest ✓","更新分支「":"Update branch \\"","」失败：":"\\" failed: ","\\n\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\\n\\n(If it says local changes would be overwritten, commit or stash them first)"," 最新提交（本地无同名分支，未切换分支）。":" latest commits (no same-name local branch; current branch unchanged).","更新合并分支 ":"Update-merge branch "," 与它的远程对应分支 ":" with its remote branch "," 合并时发生冲突，已自动中止该分支合并并保持原样；当前分支 ":" hit merge conflicts; that merge was aborted and left as-is; the current branch "," 未切换。":" was not switched."," 已是最新（与 ":" is up to date (matches "," 一致）":")","，当前分支工作区无需更新。":"; the current worktree needs no update.","；当前分支仍为 ":"; the current branch is still "," 已与同名远程分支 ":" has been update-merged with its remote branch "," 更新合并成功 ✓":" successfully ✓","（当前分支工作区已更新）":" (the current worktree was updated)","（未切换当前分支 ":" (current branch ","，工作区未受影响）":" untouched; worktree unaffected)","（提示：该操作需要重启一次 DSH 让最新后端动作生效）":" (Tip: restart DSH once so the latest backend takes effect)"," 失败：":" failed: ","更新合并所有本地分支（各自同名远程分支）":"Update-merge all local branches (each with its own remote)","将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\\n\\n• 各分支独立处理，不会互相合并\\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\\n• 有冲突的分支会自动中止并跳过，其它分支继续\\n\\n确认开始批量更新合并？":"For every local branch: fetch its own remote counterpart (origin/<branch>) and merge it into that local branch.\\n\\n• Branches are handled independently and never merged into each other\\n• Your current branch is not switched; its uncommitted changes are untouched (a dirty current branch is skipped for safety)\\n• Branches with conflicts are aborted and skipped; others continue\\n\\nStart the batch update-merge?","开始更新合并":"Start update-merge","更新合并全部本地分支":"Update-merge all local branches","已合并":"Merged","合并冲突已跳过":"Conflict skipped","有未提交改动已跳过":"Skipped (dirty worktree)","无远程分支":"No remote branch","全部同名分支更新合并完成：共 ":"Batch update-merge finished: "," 个，已合并 ":" total, ","，已最新 ":" up to date, ","，冲突跳过 ":" conflict-skipped, ","，其它跳过 ":" other-skipped, ","，失败 ":" failed ","更新合并全部本地分支失败：":"Batch update-merge failed: ","读取领先提交失败：":"Failed to read ahead commits: ","Git 读取失败：":"Git read failed: ","Git 操作":"Git operation"," 产生了合并冲突，请在「本地变更」中解决冲突后提交，或点击工具栏中止本次操作。":" hit merge conflicts. Resolve them under \\"Local changes\\" and commit, or abort the operation from the toolbar.","Git 操作完成":"Git operation finished"," 成功 ✓":" succeeded ✓","（提示：新操作需要重启一次 DSH 使最新后端动作生效）":" (Tip: restart DSH once so the latest backend takes effect)","Git 操作失败":"Git operation failed","请填写分支名":"Branch name is required","创建并切换分支":"Create & switch to branch","创建分支":"Create branch","请填写标签名":"Tag name is required","创建标签":"Create tag","请选择要合入的来源分支":"Pick a source branch to merge","合并分支":"Merge branch","请填写变基目标分支/基点":"Rebase target branch / base is required","变基 Rebase":"Rebase","请填写新的分支名称":"New branch name is required","重命名分支":"Rename branch","推送到远程":"Push to remote","确认推送以下分支到远程？":"Push the following branch to the remote?","远程仓库：":"Remote: ","当前分支":"Current branch","目标远程分支：":"Target remote branch: ","推送 Push":"Push","拉取 Pull":"Pull","硬重置确认":"Hard reset confirm","硬重置 --hard 会丢弃当前未提交的工作区改动！确认继续？":"Hard reset (--hard) discards uncommitted worktree changes! Continue?","继续硬重置":"Continue hard reset","重置 Reset":"Reset","Cherry-pick 确认":"Cherry-pick confirm","确认将 ":"Cherry-pick "," 个提交优选到当前分支（":" commit(s) onto the current branch (","）？\\n注意：请遵守团队分支合并规范。":")?\\nNote: follow your team's merge conventions.","确认优选":"Confirm cherry-pick","优选 Cherry-pick":"Cherry-pick","Revert 回退确认":"Revert confirm","确认生成反向提交以回退 ":"Create a reverse commit to revert ","确认回退":"Confirm revert","回退 Revert":"Revert","请填写提交说明":"Commit message is required","测试集成分支提交确认":"Integration branch commit confirm","当前在测试集成分支 feat-integration-test（按团队分支规范禁止直接提交）。确认这是你明确要求的临时提交吗？":"You are on the integration branch feat-integration-test (direct commits are forbidden by team policy). Confirm this is an explicitly requested temporary commit?","确认临时提交":"Confirm temporary commit","提交并推送确认":"Commit & push confirm","确认提交后立即推送分支 ":"Commit and immediately push branch "," 到远程？":" to the remote?","提交并推送":"Commit & push","提交":"Commit","(顶层)":"(top level)","单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"Click: update-merge with its remote (current branch not switched); right-click: full menu","该分支领先远程对应分支 ":"This branch is ahead of its remote by "," 个提交（未推送）":" commit(s) (unpushed)","该分支落后远程对应分支 ":"This branch is behind its remote by "," 个提交，点击直接更新此分支（不切换分支）":" commit(s) — click to update it in place (branch not switched)","更新合并此分支与同名远程分支（不切换当前分支）":"Update-merge this branch with its remote (current branch not switched)","推送此分支到远程 origin":"Push this branch to origin","推送当前分支到远程":"Push the current branch to remote","更多操作（同右键菜单）":"More actions (same as context menu)","无匹配分支":"No matching branch","切换分支":"Switch branch","确认切换到分支 ":"Switch to branch ","切换":"Switch","后端仓库":"Backend repository","前端仓库":"Frontend repository","指定目录":"Custom directory","输入本地 Git 仓库绝对路径":"Absolute path of a local Git repository","打开":"Open","跟踪 ":"Tracking ","本地领先远程":"Local ahead of remote","本地落后远程":"Local behind remote","进行中: ":"In progress: ","中止合并":"Abort merge","确认中止当前正在进行的 Merge？":"Abort the in-progress merge?","中止变基":"Abort rebase","确认中止当前正在进行的 Rebase？":"Abort the in-progress rebase?","抓取 Fetch":"Fetch","抓取":"Fetch","把仓库所有本地分支分别与它同名的远程分支(origin/分支名)更新并合并（各自独立，不切换当前分支）":"Update-merge every local branch with its same-name remote (origin/<branch>), independently, without switching the current branch","更新合并":"Update-merge","拉取":"Pull","推送":"Push","新分支":"New branch","合并":"Merge","变基":"Rebase","标签":"Tag","贮藏":"Stash","本地变更":"Local changes","刷新":"Refresh","仓库规范提示：":"Repository policy note: ","正在执行：":"Running: ","（如远程推送/拉取涉及网络传输，请稍候…）":" (remote push/pull may take a moment…)","分支与标签":"Branches & tags"," 本地":" local","搜索分支/标签…":"Search branches/tags…","本地分支 ":"Local branch ","远程分支 ":"Remote branch ","标签 ":"Tag ","本地分支":"Local branches","远程分支":"Remote branches","拉取更新":"Pull updates","推送此分支到远程":"Push this branch to remote","合并此分支到当前分支":"Merge this branch into the current branch","更多分支操作（重命名、变基、删除、删除远程分支等）":"More branch actions (rename, rebase, delete, delete remote…)","更多操作 ⋯":"More ⋯","提交历史":"Commit history","当前 HEAD":"Current HEAD","选中分支：":"Selected branch: ","未选":"None","全部本地与远程分支":"All local & remote branches","清除筛选":"Clear filters","文本 / 提交号 / 分支标签筛选…":"Filter by text / SHA / branch/tag…","全部作者":"All authors","日期：不限":"Date: any","近 1 周":"Last week","近 1 个月":"Last month","近 3 个月":"Last 3 months","自定义起始日 →":"Custom since →","按文件路径筛选（仓库内相对路径）":"Filter by file path (repo-relative)","正在读取提交历史…":"Loading commit history…","没有符合筛选条件的提交":"No commits match the filters","加载更早提交…":"Load earlier commits…","提交详情与逐文件 Diff":"Commit details & per-file diff","文件 Diff":"File diff","优选":"Cherry-pick","回退":"Revert","重置":"Reset","打标签":"Tag","父 ":"Parent ","关闭":"Close","点击左侧任意提交查看逐文件行级 Diff；或点击顶部「本地变更」查看未提交修改。":"Click any commit on the left for per-file diffs, or open \\"Local changes\\" above for uncommitted edits.","该文件无文本补丁内容（可能是二进制或无变更）。":"No text patch for this file (binary or unchanged).","本地变更与提交":"Local changes & commit","工作区很干净，没有未提交的文件改动。":"The worktree is clean — no uncommitted changes.","冲突文件（需先解决）":"Conflicted files (resolve first)","已暂存更改 (Staged)":"Staged changes","未暂存更改 (Unstaged)":"Unstaged changes","未跟踪文件 (Untracked)":"Untracked files","暂存文件":"Stage files","暂存全部":"Stage all","取消暂存":"Unstage","全部取消暂存":"Unstage all","丢弃本地改动":"Discard local changes","确认丢弃所选分组的文件改动？此操作不可恢复！":"Discard the selected group's file changes? This cannot be undone!","丢弃改动":"Discard changes","丢弃":"Discard","（点击查看行级 diff）":" (click for line diff)","暂存":"Stage","点击左侧文件名预览行级 Diff；勾选文件后可只提交勾选部分（留空则提交已暂存文件）。":"Click a file on the left to preview its diff; check files to commit only those (empty selection commits staged files).","提交说明（Git Hooks 正常执行，不会绕过 check-merge-loss）":"Commit message (Git hooks run normally; check-merge-loss is never bypassed)","例如：fix(app-module): 修复某业务逻辑":"e.g. fix(app-module): fix a business logic bug","--amend 修订上次提交":"--amend last commit","提交后推送到远程":"Push after commit","请先勾选文件":"Check files first","暂存勾选":"Stage checked","新建 / 检出分支":"New / check out branch","创建 Git 标签":"Create Git tag","合并分支 (Merge)":"Merge branch","变基 (Rebase)":"Rebase","推送到远程 (Push)":"Push to remote","拉取更新 (Pull)":"Pull updates","重置分支 (Reset)":"Reset branch","优选提交 (Cherry-pick)":"Cherry-pick commits","反向回退 (Revert)":"Revert","贮藏管理 (Stash)":"Stash manager","重命名分支 (Rename)":"Rename branch","新分支名称":"New branch name","如 feat/my-feature":"e.g. feat/my-feature","起点分支 / 提交（Start point）":"Start point (branch / commit)","\\n将推送 ":"\\nWill push ","\\n提示：该分支本地还有 ":"\\nNote: this branch also has ","\\n当前检出分支保持为 ":"\\nThe current checked-out branch stays ","\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\\n(If it says local changes would be overwritten, commit or stash them first)","\\n本地分支：":"\\nLocal branch: ","\\n目标远程分支：":"\\nTarget remote branch: ","Git 提交历史":"Git History","任务与日志":"Tasks & Logs","路径与参数配置":"Paths & Settings","改用干净 worktree 模式打包远程代码":"Switch to clean-worktree mode to build remote code","重新检查工作区":"Re-inspect workspace","本地打包引擎":"Local build engine","运行中":"Running","连接中…":"Connecting…"," · 本机服务":" · local service","默认打包分支":"Default build branch","当前生效：":"Effective: ","可在下方切换并保存":"Switch and save below","当前工作区":"Current workspace","干净 worktree 模式":"Clean worktree mode"," 个项目有未提交改动":" project(s) with uncommitted changes","工作区干净":"Worktree clean","待检查":"Not inspected","留空时使用远端干净隔离 worktree 打包":"When empty, builds run in a clean isolated worktree of the remote code","最近成功构建":"Latest successful build","暂无成功记录":"No successful build yet","打开该构建的任务详情与日志":"Open this build's task details & logs","工作区与默认打包分支":"Workspace & default build branch","分支列表实时来自远程仓库，可直接下拉选择或搜索":"Branches come live from the remote; pick from the dropdown or search","默认打包分支（保存后全局生效）":"Default build branch (applies globally once saved)","生效：":"Effective: ","选择或输入默认分支":"Pick or type the default branch","设为默认分支":"Set as default branch","保存后立即写入用户配置，作为对话工具与面板默认分支。":"Saved immediately to the user config as the default branch for Agent tools and the panel.","工作区目录（可选）":"Workspace directory (optional)","留空 = 干净隔离 worktree 打包远端代码":"Empty = build remote code in a clean isolated worktree","检查":"Inspect","清空路径，使用干净 worktree 打包远端已提交代码":"Clear the path and build committed remote code in a clean worktree","干净模式":"Clean mode","工作区检查报错：":"Workspace inspection error: ","工作区路径已修改，点击右侧「检查」查看最新分支与未提交改动状态。":"Workspace path changed — click \\"Inspect\\" to see the latest branch and dirty status.","目录未找到":"Directory not found","有未提交改动":"Has uncommitted changes","依赖已装":"Dependencies installed","需装依赖":"Dependencies missing","选择打包环境与构建内容":"Build environment & contents","test · 测试打包":"test · test build","prod · 生产打包":"prod · production build","生产打包仅允许生产分支（":"Production builds only allow the production branch (","），归档与独立分支会被策略拒绝。":"); archived and independent branches are rejected by policy.","后端打包":"Backend build","打包后端":"Include backend","不打包后端":"Skip backend","后端打包分支（直接选择或搜索）":"Backend build branch (pick or search)","选择后端分支":"Select backend branch","已选 ":"Selected "," 个模块":" module(s)","不勾 = 全部模块":"None checked = all modules","全部模块":"All modules","全选":"Select all","本次跳过后端打包。选好分支或点击右上角「打包后端」即可加入。":"Backend build is skipped this time. Pick a branch or click \\"Include backend\\" to add it.","前端打包":"Frontend build","打包前端":"Include frontend","启用前端打包":"Enable frontend build","前端打包分支（选择分支会自动启用前端打包）":"Frontend build branch (picking one enables the frontend build)","选择前端分支":"Select frontend branch","✓ 已加入本次构建 · Windows 自动用 build:win，macOS/Linux 自动用 build（按 OS 自动匹配脚本）":"✓ Added to this build · Windows uses build:win, macOS/Linux use build (matched by OS automatically)","本次暂不打包前端（前端代码未改动时可跳过）。选上面分支或点「启用前端打包」即加入。":"Frontend build is skipped this time (safe when frontend code is unchanged). Pick a branch above or click \\"Enable frontend build\\" to add it.","启动中… (":"Starting… (","开始打包":"Start build","预演中… (":"Previewing… (","预览打包命令":"Preview build commands","当前模式：本地工作区打包（请留意未提交改动提示）":"Mode: local workspace build (watch the uncommitted-changes warnings)","当前模式：干净 worktree 打包远程已提交代码":"Mode: clean-worktree build of committed remote code","打包命令预演（不执行构建）":"Build command preview (nothing is executed)","已复制预演命令":"Preview commands copied","复制失败，请手动选中复制":"Copy failed — please select and copy manually","复制命令":"Copy commands","后端 ":"Backend ","前端 ":"Frontend ","构建历史":"Build history","暂无构建记录，去「打包工作台」发起一次吧":"No builds yet — start one from the Build Workbench","最近一次成功构建默认保留，不可删除":"The latest successful build is always kept","最近成功 · 保留":"Latest success · kept","构建仍在进行中，必须保留，不能删除":"Build still in progress — must be kept","分支策略（branch-policy.json）":"Branch Policy (branch-policy.json)","生产基线分支（prod 打包唯一允许的分支）":"Production branch (the only branch allowed for prod builds)","如 main 或 main-dev":"e.g. main or main-dev","独立功能分支（逗号分隔，仅允许 test 打包）":"Independent feature branches (comma-separated, test builds only)","如 feat/my-feature, feat/other":"e.g. feat/my-feature, feat/other","归档分支前缀（逗号分隔，禁止任何打包）":"Archived branch prefixes (comma-separated, no builds allowed)","数据盘最低可用空间（GB，低于禁止新构建）":"Minimum free disk space (GB; builds blocked below this)","保存后立即写入 branch-policy.json 并热更新打包服务与 Git 保护规则，无需重启。":"Saved instantly to branch-policy.json and hot-applied to the build service and git guards — no restart needed.","保存分支策略":"Save Branch Policy","修改分支策略":"Modify Branch Policy","保存后立即生效：生产分支决定 prod 打包允许的分支；归档前缀分支禁止打包；独立分支仅允许 test 打包。确定保存吗？":"Takes effect immediately: the production branch controls which branch may be built for prod; archived prefixes are blocked entirely; independent branches allow test builds only. Save now?","分支策略已保存并即时生效":"Branch policy saved and applied instantly","生产分支不能为空":"Production branch cannot be empty","最低可用空间必须是不小于 1 的整数（GB）":"Minimum free space must be an integer ≥ 1 (GB)","读取分支策略失败：":"Failed to read branch policy: ","进行中 · 保留":"In progress · kept","删除此历史构建记录及其产物目录（不可恢复）":"Delete this build record and its artifact directory (irreversible)","删除历史构建 ":"Delete build ","后端(":"Backend (","构建详情与实时日志":"Build details & live logs","最近成功 · 默认保留":"Latest success · always kept","拉到底部":"Scroll to bottom","在浏览器中下载该任务的完整构建日志":"Download the full build log in the browser","下载日志":"Download log","产物目录":"Artifacts folder","物料包":"Bundle","删除中…":"Deleting…","取消构建":"Cancel build","失败原因：":"Failure reason: ","正在加载日志…":"Loading logs…","请选择左侧任务查看日志与产物":"Select a build on the left to view logs and artifacts","构建产物（":"Artifacts (","在浏览器中下载该物料":"Download this artifact in the browser","下载":"Download","已复制产物路径：":"Artifact path copied: ","复制失败，请手动选中路径复制":"Copy failed — please select the path and copy manually","复制":"Copy","？\\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":"?\\n(git refuses if uncommitted changes would conflict)","，与「更新此分支」不同）":", unlike \\"update this branch\\")","（不切换分支）":" (branch not switched)","？\\n会执行 git push ":"?\\nIt runs git push "," 个提交）✓\\n未切换分支：当前仍在 ":" commits) ✓\\nBranch not switched: still on ","对比对象是该分支自身的远程对应分支（不是当前分支）：\\n• 本地分支 ":"The comparison is against this branch's own remote counterpart (not the current branch):\\n• Local branch "," 个未推送提交\\n• 远程 ":" unpushed commit(s)\\n• Remote "," 个新提交\\n\\n选择「以远程为准更新」会把本地分支 ":" new commit(s)\\n\\nChoosing \\"Update to remote\\" resets the local branch "," 个新提交，无法直接快进。\\n请选择合并方式（只涉及当前分支与 ":" new commit(s); fast-forward is impossible.\\nChoose how to integrate (only the current branch and ","确认推送以下分支到远程？\\n远程仓库：":"Push the following branch to the remote?\\nRemote: ","\\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"\\nClick: update-merge with its remote (current branch not switched); right-click: full menu","当前检出分支":"Current branch","创建后立即切换":"Switch immediately after creating","跟踪远程上游 (--track)":"Track remote upstream (--track)","原分支名":"Original branch name","输入新分支名":"Enter the new branch name","标签名称":"Tag name","如 v1.0.0":"e.g. v1.0.0","目标提交（留空为 HEAD）":"Target commit (blank = HEAD)","附注信息（填写则创建带注释标签 -a）":"Annotation (if filled, creates an annotated tag -a)","将来源分支合入当前分支：":"Merge the source branch into the current branch:","来源分支（本地或远程，如 main-dev）":"Source branch (local or remote, e.g. main)","输入或选择来源分支":"Type or pick a source branch","仅快进 (--ff-only)":"Fast-forward only (--ff-only)","强制生成合并提交 (--no-ff)":"Force a merge commit (--no-ff)","我已确认合并方向（覆盖分支方向保护提示）":"I confirm the merge direction (overrides the direction guard)","变基到目标分支 / 提交（onto）":"Rebase onto target branch / commit (onto)","拉取模式":"Pull mode","仅快进 (--ff-only，最安全)":"Fast-forward only (--ff-only, safest)","合并拉取 (--no-rebase)":"Merge pull (--no-rebase)","变基拉取 (--rebase)":"Rebase pull (--rebase)","远程名称":"Remote name","要推送的本地分支":"Local branch to push","目标远程分支名（默认同本地分支名）":"Target remote branch name (defaults to the local name)","设置上游 (--set-upstream)":"Set upstream (--set-upstream)","安全强推 (--force-with-lease，main-dev 禁用)":"Safe force-push (--force-with-lease; disabled on the production branch)","重置模式（目标 ":"Reset mode (target ","--soft 保留工作区与暂存区":"--soft keep worktree & index","--mixed 保留工作区（默认）":"--mixed keep worktree (default)","--hard 丢弃工作区改动":"--hard discard worktree changes","将优选提交 ":"Cherry-pick commit "," 到当前分支（":" onto the current branch (","提交来源于测试集成分支":"The commit comes from the integration branch","将对提交 ":"Create a reverse commit for "," 生成一个反向提交来撤销其改动，不改写历史。":" to undo its changes without rewriting history.","保存当前工作区改动为新贮藏":"Save current worktree changes as a new stash","贮藏备注（可选）":"Stash note (optional)","保存贮藏":"Save stash","包含未跟踪文件":"Include untracked files","贮藏列表 (":"Stashes (","暂无贮藏":"No stashes","应用贮藏":"Apply stash","应用":"Apply","弹出贮藏":"Pop stash","弹出":"Pop","删除贮藏":"Delete stash","确认删除贮藏记录 ":"Delete stash record ","执行中…":"Running…","确认执行":"Confirm","」相对当前分支领先的提交（共 ":"\\" commits ahead of the current branch ("," 个）":" in total)","当前分支已包含该分支的全部提交（或两者一致）。":"The current branch already contains all of its commits (or they are identical).","加载打包中心状态失败：":"Failed to load build-center status: ","日志连接暂时中断：":"Log connection interrupted: ","（自动重试中）":" (auto-retrying)","工作区检查失败：":"Workspace inspection failed: ","请先选择一个默认分支":"Pick a default branch first","默认打包分支已设为「":"Default build branch set to \\"","保存默认分支失败：":"Failed to save the default branch: ","请至少开启后端或前端一项构建":"Enable at least the backend or frontend build","预演未通过：":"Preview failed: ","构建已开始（任务 ":"Build started (task ","），下方实时跟踪日志与产物。":"); live logs and artifacts stream below.","创建构建任务失败：":"Failed to create the build task: ","取消失败：":"Cancel failed: ","该构建任务受保留规则保护，不能删除":"This build is protected by the retention rule and cannot be deleted","删除历史构建":"Delete build history","确认删除历史构建 ":"Delete build "," 及其产物吗？\\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。":" and its artifacts?\\nThis permanently deletes the task record and its whole artifact directory (logs, JARs, full bundles, etc.) and cannot be undone.\\nRetention rule: the latest successful build and in-progress tasks are always kept; failed/cancelled finished builds can be deleted.","删除构建与产物":"Delete build & artifacts","已删除历史构建 ":"Deleted build "," 及其产物。":" and its artifacts.","删除历史构建失败：":"Failed to delete build history: ","当前环境无法唤起文件管理器，请复制路径手动打开":"Cannot open a file manager in this environment; copy the path and open it manually","已定位物料压缩包：":"Bundle archive located: ","打开产物失败：":"Failed to open artifacts: ","离开配置页签":"Leave settings tab","「路径与参数配置」有未保存的修改，确定要离开吗？":"\\"Paths & settings\\" has unsaved changes. Leave anyway?","离开":"Leave","后端":"Backend","前端":"Frontend"," 当前就在目标分支 ":" is already on the target branch "," 且存在未提交改动——本地模式下这些未提交改动也会被打进包里！":" with uncommitted changes — in local mode those changes are included in the build!"," 当前在 ":" is currently on "," 且有未提交改动，切换到 ":" with uncommitted changes; switching to "," 会被后端拒绝（409）以保护现场。建议先提交/stash，或点击「干净模式打包」。":" will be refused by the backend (409) to protect the worktree. Commit/stash first, or use \\"Clean-mode build\\".","完成一次成功构建后会在这里显示":"Shows here after the first successful build","本地打包引擎运行中":"Local build engine running","正在连接打包引擎…":"Connecting to build engine…","内部端口 ":"Internal port ","默认 ":"Default ","刷新中…":"Refreshing…","刷新状态":"Refresh status","打包工作台":"Build Workbench","启用浏览器网页端（默认关闭；开启后可从浏览器访问内部端口网页端，保存后自动重启服务生效）":"Browser web console (off by default; when on, the internal port serves the web console; saving auto-restarts the service to apply)","检索项目仓库失败：":"Failed to discover project repos: ","已保存，仅对当前项目生效（切换项目自动重新检索）":"Saved — applies to this project only (other projects are re-discovered automatically)","恢复自动检索":"Restore auto-discovery","将清除本项目的手动修改，恢复为按工作区自动检索的仓库信息。确定吗？":"This clears manual edits for this project and restores auto-discovered repo info from the workspace. Continue?","恢复":"Restore","已恢复自动检索":"Auto-discovery restored","重置失败：":"Reset failed: ","自动检索":"Auto-discovered","手动配置 · 仅当前项目":"Manual · this project only","全局配置":"Global config","项目仓库（按当前工作区自动检索）":"Project repos (auto-discovered from workspace)","工作区目录（留空用默认工作区）":"Workspace dir (empty = default workspace)","检索该项目":"Discover","检索中…":"Discovering…","该工作区未发现带 git 远程的前后端仓库（pom.xml / package.json）":"No backend/frontend git repos (pom.xml / package.json) found in this workspace","子目录":"Subdirectory","远程地址":"Remote URL","默认分支":"Default branch","Maven 模块 ":"Maven modules ","修改仅对当前项目生效并按工作区记忆；切换其他项目自动重新检索。":"Edits apply to this project only and are remembered per workspace; switching projects re-discovers automatically.","保存（仅当前项目）":"Save (this project)","保存":"Save","\\\\n将推送 ":"\\\\nWill push ","？\\\\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":"?\\\\n(Git protects uncommitted changes and refuses the switch on conflict)","？\\\\n会执行 git push ":"?\\\\nRuns git push ","\\\\n提示：该分支本地还有 ":"\\\\nNote: this branch has ","\\\\n当前检出分支保持为 ":"\\\\nCurrent checkout stays at "," 个提交）✓\\\\n未切换分支：当前仍在 ":" commits) ✓\\\\nBranch not switched: still at ","对比对象是该分支自身的远程对应分支（不是当前分支）：\\\\n• 本地分支 ":" compared against its own remote counterpart (not the current branch):\\\\n• Local branch "," 个未推送提交\\\\n• 远程 ":" unpushed commits\\\\n• Remote "," 个新提交\\\\n\\\\n选择「以远程为准更新」会把本地分支 ":" new commits\\\\n\\\\nChoosing \\"update from remote\\" will make local branch "," 个新提交，无法直接快进。\\\\n请选择合并方式（只涉及当前分支与 ":" new commits and cannot fast-forward.\\\\nChoose a merge strategy (only involves this branch and ","\\\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\\\\n(If local changes would be overwritten, commit or stash them first)","将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\\\\n\\\\n• 各分支独立处理，不会互相合并\\\\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\\\\n• 有冲突的分支会自动中止并跳过，其它分支继续\\\\n\\\\n确认开始批量更新合并？":"For every local branch: fetch its own remote counterpart (origin/<branch>) and merge it into that branch only.\\\\n\\\\n• Branches are handled independently; nothing is merged across branches\\\\n• Your current checkout and uncommitted changes are untouched (branches with dirty state are skipped for safety)\\\\n• Branches with conflicts abort themselves and are skipped; the rest continue\\\\n\\\\nStart the batch update-merge?","确认推送以下分支到远程？\\\\n远程仓库：":"Push these branches to the remote?\\\\nRemote: ","\\\\n本地分支：":"\\\\nLocal branch: ","\\\\n目标远程分支：":"\\\\nTarget remote branch: ","）？\\\\n注意：请遵守团队分支合并规范。":")?\\\\nNote: follow your team's branch merge policy.","\\\\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"\\\\nClick: update-merge this branch (against its own remote, without switching); Right-click: full action menu"," 及其产物吗？\\\\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\\\\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。":" and its artifacts?\\\\nThis permanently deletes the build record and the whole artifact directory (logs, JARs, bundles — irreversible).\\\\nRetention: the latest successful build and in-progress tasks are always kept; failed/cancelled finished builds can be deleted."};
    const RC_LANG_KEY = "rc-lang";
    function rcDetectLang() { try { const saved = window.localStorage.getItem(RC_LANG_KEY); if (saved === "zh" || saved === "en") return saved; } catch {} return (typeof navigator !== "undefined" && /^en/i.test(navigator.language || "")) ? "en" : "zh"; }
    let rcLang = rcDetectLang();
    function tRc(zh) { if (rcLang !== "en") return zh; const en = RC_EN[zh]; return en === undefined ? zh : en; }
    function setRcLang(lang) { rcLang = (lang === "en") ? "en" : "zh"; try { window.localStorage.setItem(RC_LANG_KEY, rcLang); } catch {} try { window.dispatchEvent(new CustomEvent("rc-lang-change")); } catch {} }


    const API_BASE = (typeof document !== "undefined" && document.baseURI ? new URL("dsh-release-center/api", document.baseURI).href : "/dsh-release-center/api").replace(/\\/+$/, "");
    const CSS = [
      ".rc-tasks-grid { align-items:stretch; }",
      ".rc-tasks-grid > .rc-card { display:flex; flex-direction:column; min-height:0; height:calc(100vh - 215px); max-height:1100px; min-height:520px; }",
      ".rc-tasks-grid > .rc-card > .rc-card-head { flex-shrink:0; }",
      ".rc-task-history-scroll { flex:1 1 50%; min-height:140px; max-height:none; }",
      ".rc-task-arts { flex:1 1 50%; min-height:120px; max-height:none; overflow-y:auto; border-top:1px solid var(--dsw-alias-border-l2); margin-top:10px; padding-top:10px; scrollbar-width:thin; }",
      ".rc-task-log-term { flex:1 1 auto; min-height:0; height:auto !important; max-height:none; }",
      ".rc-git-col-log .rc-git-scroll { min-height:0; max-height:calc(100vh - 430px); }",
      "@media (max-width:1100px) { .rc-tasks-grid { grid-template-columns:1fr; } .rc-tasks-grid > .rc-card { height:auto; max-height:none; min-height:0; } .rc-git-col-log .rc-git-scroll { max-height:60vh; } }",
      '.rc-root { display:flex; flex-direction:column; height:100%; background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); font-family:inherit; font-size:13px; overflow:hidden; }',
      '.rc-scroll { scrollbar-width:thin; scrollbar-color:var(--dsw-alias-border-l2) transparent; }',
      '.rc-scroll::-webkit-scrollbar { width:8px; height:8px; }',
      '.rc-scroll::-webkit-scrollbar-thumb { background:var(--dsw-alias-border-l2); border-radius:8px; }',
      '.rc-scroll::-webkit-scrollbar-thumb:hover { background:var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); }',
      '.rc-header { padding:16px 24px 0; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-base)), var(--dsw-alias-bg-base)); border-bottom:1px solid var(--dsw-alias-border-l2); }',
      '.rc-hero { display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; }',
      '.rc-logo { width:42px; height:42px; border-radius:12px; display:flex; align-items:center; justify-content:center; background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); box-shadow:0 6px 16px color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); flex-shrink:0; }',
      '.rc-title { margin:0; font-size:18px; font-weight:700; letter-spacing:.2px; color:var(--dsw-alias-label-primary); }',
      '.rc-subtitle { font-size:12px; color:var(--dsw-alias-label-secondary); margin-top:5px; display:flex; align-items:center; gap:10px; flex-wrap:wrap; }',
      '.rc-tabs { display:flex; gap:4px; margin-top:14px; align-items:center; }',
      '.rc-tab { display:flex; align-items:center; gap:7px; padding:10px 16px 11px; border:none; background:transparent; color:var(--dsw-alias-label-secondary); font-size:13px; font-weight:500; cursor:pointer; border-bottom:2px solid transparent; border-radius:8px 8px 0 0; transition:all .18s ease; font-family:inherit; }',
      '.rc-tab:hover { background:var(--dsw-alias-interactive-bg-hover); color:var(--dsw-alias-label-primary); }',
      '.rc-tab-active { color:var(--dsw-alias-brand-primary); border-bottom-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent); font-weight:600; }',
      '.rc-body { flex:1; overflow-y:auto; padding:20px 24px 40px; }',
      '.rc-wrap { max-width:1140px; margin:0 auto; }',
      '.rc-card { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border:1px solid var(--dsw-alias-border-l2); border-radius:14px; padding:18px 20px; margin-bottom:16px; box-shadow:0 2px 10px color-mix(in srgb, var(--dsw-alias-bg-layer-3) 45%, transparent); transition:border-color .2s ease, box-shadow .2s ease; }',
      '.rc-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); }',
      '.rc-card-head { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:16px; flex-wrap:wrap; }',
      '.rc-card-title { display:flex; align-items:center; gap:10px; font-size:14px; font-weight:650; color:var(--dsw-alias-label-primary); }',
      '.rc-step { width:24px; height:24px; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent); color:var(--dsw-alias-brand-primary); flex-shrink:0; }',
      '.rc-icon-box { width:28px; height:28px; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; background:color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); color:var(--dsw-alias-brand-primary); flex-shrink:0; }',
      '.rc-label { display:block; font-size:12px; font-weight:500; color:var(--dsw-alias-label-secondary); margin-bottom:6px; }',
      '.rc-input, .rc-select { width:100%; box-sizing:border-box; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:9px; padding:9px 12px; font-size:13px; outline:none; transition:border-color .15s ease, box-shadow .15s ease, background .15s ease; font-family:inherit; }',
      '.rc-input:hover, .rc-select:hover { border-color:var(--dsw-alias-border-l3, var(--dsw-alias-brand-primary)); }',
      '.rc-input:focus, .rc-select:focus { border-color:var(--dsw-alias-brand-primary); box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); background:var(--dsw-alias-bg-base); }',
      '.rc-input::placeholder { color:var(--dsw-alias-label-tertiary); }',
      '.rc-btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; background:var(--dsw-alias-button-tool-bar-fill, var(--dsw-alias-bg-layer-2)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:9px; padding:8px 14px; font-size:12.5px; font-weight:550; cursor:pointer; transition:all .16s ease; font-family:inherit; white-space:nowrap; }',
      '.rc-btn:hover:not(:disabled) { background:var(--dsw-alias-button-tool-bar-hover, var(--dsw-alias-interactive-bg-hover)); border-color:var(--dsw-alias-border-l3, var(--dsw-alias-brand-primary)); transform:translateY(-1px); }',
      '.rc-btn:active:not(:disabled) { transform:translateY(0); }',
      '.rc-btn:disabled { opacity:.5; cursor:not-allowed; }',
      '.rc-btn-primary { display:inline-flex; align-items:center; justify-content:center; gap:7px; background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); border:1px solid transparent; border-radius:10px; padding:10px 20px; font-size:13px; font-weight:650; cursor:pointer; transition:all .18s ease; font-family:inherit; box-shadow:0 4px 12px color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); }',
      '.rc-btn-primary:hover:not(:disabled) { filter:brightness(1.12); transform:translateY(-1px); box-shadow:0 6px 18px color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, transparent); }',
      '.rc-btn-primary:disabled { opacity:.55; cursor:not-allowed; }',
      '.rc-btn-danger { color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent); background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-base)); }',
      '.rc-btn-sm { padding:4px 10px; font-size:11.5px; border-radius:7px; }',
      '.rc-seg { display:inline-flex; background:var(--dsw-alias-bg-layer-2); border:1px solid var(--dsw-alias-border-l2); border-radius:10px; padding:3px; gap:3px; }',
      '.rc-seg-btn { border:none; background:transparent; color:var(--dsw-alias-label-secondary); padding:6px 16px; border-radius:7px; font-size:12.5px; font-weight:550; cursor:pointer; transition:all .16s ease; font-family:inherit; display:flex; align-items:center; gap:6px; }',
      '.rc-seg-btn:hover { color:var(--dsw-alias-label-primary); }',
      '.rc-seg-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-brand-primary); box-shadow:0 1px 4px color-mix(in srgb, var(--dsw-alias-bg-base) 40%, transparent); font-weight:650; }',
      '.rc-chip { display:flex; align-items:center; gap:6px; padding:7px 12px; border-radius:9px; border:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary); font-size:12px; font-weight:500; cursor:pointer; transition:all .15s ease; font-family:inherit; text-align:left; }',
      '.rc-chip:hover { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-interactive-bg-hover); }',
      '.rc-chip-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)); border-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-brand-primary); font-weight:600; }',
      '.rc-chip-check { width:15px; height:15px; border-radius:4px; border:1.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }',
      '.rc-chip-on .rc-chip-check { background:var(--dsw-alias-brand-primary); border-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary-foreground); }',
      '.rc-pill { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:999px; font-size:11.5px; font-weight:600; line-height:1.5; white-space:nowrap; }',
      '.rc-dot { width:7px; height:7px; border-radius:50%; display:inline-block; }',
      '.rc-dot-pulse { animation:rc-pulse 1.6s ease-in-out infinite; }',
      '@keyframes rc-pulse { 0%,100% { box-shadow:0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-success-primary) 40%, transparent); } 50% { box-shadow:0 0 0 5px transparent; } }',
      '.rc-progress { height:5px; border-radius:6px; background:var(--dsw-alias-bg-layer-2); overflow:hidden; position:relative; }',
      '.rc-progress-bar { height:100%; width:40%; border-radius:6px; background:var(--dsw-alias-brand-primary); animation:rc-slide 1.4s ease-in-out infinite; position:absolute; top:0; left:0; opacity:.75; }',
      '@keyframes rc-slide { 0% { left:-40%; } 100% { left:100%; } }',
      '.rc-spin { animation:rc-rotate 1.1s linear infinite; display:inline-flex; }',
      '@keyframes rc-rotate { 0% { transform:rotate(0deg); } 100% { transform:rotate(360deg); } }',
      '.rc-switch { position:relative; width:34px; height:19px; border-radius:999px; background:var(--dsw-alias-bg-layer-3); border:none; cursor:pointer; transition:background .18s ease; padding:0; flex-shrink:0; }',
      '.rc-switch-on { background:var(--dsw-alias-brand-primary); }',
      '.rc-switch-knob { position:absolute; top:2.5px; left:2.5px; width:14px; height:14px; border-radius:50%; background:var(--dsw-alias-card-fill, var(--dsw-alias-label-primary-foreground)); transition:transform .18s ease; }',
      '.rc-switch-on .rc-switch-knob { transform:translateX(15px); }',
      '.rc-branch-pop { position:absolute; z-index:120; top:calc(100% + 6px); left:0; right:0; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); border-radius:12px; box-shadow:0 14px 34px -8px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 65%, transparent), 0 3px 10px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 35%, transparent); overflow:hidden; min-width:260px; isolation:isolate; }',
      '.rc-branch-head { padding:10px; border-bottom:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); }',
      '.rc-branch-list { max-height:280px; overflow-y:auto; padding:6px 4px; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); }',
      '.rc-branch-item { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:2px 4px; padding:8px 10px; border-radius:8px; cursor:pointer; transition:background .14s ease; background:transparent; color:var(--dsw-alias-label-primary); border:1px solid transparent; }',
      '.rc-branch-item:hover { background:var(--dsw-alias-interactive-bg-hover); border-color:var(--dsw-alias-border-l2); }',
      '.rc-branch-item-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); }',
      '.rc-branch-item-on:hover { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); }',
      '.rc-branch-lead { width:22px; height:22px; border-radius:6px; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }',
      '.rc-branch-lead-on { background:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary-foreground); }',
      '.rc-task-item { padding:11px 13px; border-radius:10px; border:1px solid transparent; background:transparent; cursor:pointer; transition:all .15s ease; margin-bottom:6px; }',
      '.rc-task-item:hover { background:var(--dsw-alias-interactive-bg-hover); }',
      '.rc-task-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base)); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent); }',
      '.rc-term-body { background:var(--dsw-alias-bg-layer-2); border:1px solid var(--dsw-alias-border-l2); border-radius:10px; padding:12px 14px; height:380px; overflow-y:auto; font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size:12px; white-space:pre-wrap; word-break:break-word; line-height:1.6; color:var(--dsw-alias-label-primary); }',
      '.rc-field-card { background:var(--dsw-alias-bg-layer-2); border:1px solid transparent; border-radius:10px; padding:10px 12px 11px; transition:border-color .15s ease, background .15s ease; }',
      '.rc-field-card:focus-within { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-bg-base); }',
      '.rc-banner { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:12px 15px; border-radius:11px; margin-bottom:16px; font-size:12.5px; line-height:1.55; border:1px solid; }',
      '.rc-banner-ok { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-success-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-success-primary) 28%, transparent); }',
      '.rc-banner-err { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 11%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent); }',
      '.rc-banner-warn { background:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-warn-label, var(--dsw-alias-label-primary)); border-color:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 30%, transparent); }',
      '.rc-banner-warn-inner { color:var(--dsw-alias-label-primary); }',
      '.rc-grid2 { display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:14px; }',
      '.rc-grid-fields { display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:12px; }',
      "/* Git Workbench styles (JetBrains-inspired, theme-token safe) */",
      "      .rc-git-shell { display:flex; flex-direction:column; gap:10px; height:calc(100vh - 175px); min-height:640px; }",
      "      .rc-git-toolbar { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 14px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:12px; flex-wrap:wrap; }",
      "      .rc-git-repos { display:flex; gap:4px; background:var(--dsw-alias-bg-layer-2); padding:3px; border-radius:9px; }",
      "      .rc-git-repo-btn { border:none; background:transparent; color:var(--dsw-alias-label-secondary); padding:6px 12px; border-radius:7px; cursor:pointer; font-size:12px; font-weight:550; display:flex; align-items:center; gap:6px; transition:all .15s; font-family:inherit; }",
      "      .rc-git-repo-btn-on { background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); box-shadow:0 1px 4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 18%, transparent); }",
      "      .rc-git-op-btn { display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius:7px; border:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); font-size:12px; cursor:pointer; font-family:inherit; transition:background .14s, border-color .14s; }",
      "      .rc-git-op-btn:hover { background:var(--dsw-alias-interactive-bg-hover); border-color:var(--dsw-alias-brand-primary); }",
      "      .rc-git-op-btn:disabled { opacity:0.5; cursor:not-allowed; }",
      "      .rc-git-op-primary { background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); border-color:transparent; }",
      "      .rc-git-op-primary:hover { background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); opacity:.9; }",
      "      .rc-git-op-danger { color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent); }",
      "      .rc-git-ab { display:inline-flex; gap:3px; font-size:10.5px; font-family:monospace; font-weight:600; }",
      "      .rc-git-ab span { padding:0 5px; border-radius:5px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }",
      "      .rc-git-shell { width:100%; min-width:0; height:calc(100vh - 168px); min-height:560px; } .rc-git-main { flex:1; display:grid; grid-template-columns:248px minmax(380px, 1.3fr) minmax(360px, 1.15fr); gap:12px; min-height:0; width:100%; min-width:0; }",
      "      @media (max-width: 1040px) { .rc-git-main { grid-template-columns:220px minmax(320px, 1fr); } .rc-git-col-diff { grid-column: 1 / -1; min-height:420px; } }",
      "      .rc-git-col { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:12px; display:flex; flex-direction:column; min-height:0; overflow:hidden; }",
      "      .rc-git-col-head { padding:10px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); display:flex; align-items:center; justify-content:space-between; gap:8px; font-weight:600; font-size:12.5px; }",
      "      .rc-git-scroll { overflow-y:auto; scrollbar-width:thin; scrollbar-color:var(--dsw-alias-border-l2) transparent; }",
      "      .rc-git-tree-sec { padding:8px 10px 4px; font-size:11px; font-weight:650; color:var(--dsw-alias-label-secondary); display:flex; align-items:center; justify-content:space-between; cursor:pointer; user-select:none; border-radius:6px; }",
      "      .rc-git-tree-sec:hover { background:var(--dsw-alias-interactive-bg-hover); }",
      "      .rc-git-tree-row { display:flex; align-items:center; justify-content:space-between; gap:6px; padding:5px 10px; margin:1px 5px; border-radius:7px; font-size:12px; cursor:pointer; color:var(--dsw-alias-label-primary); border:1px solid transparent; }",
      "      .rc-git-tree-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",
      "      .rc-git-tree-row-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 25%, transparent); color:var(--dsw-alias-brand-primary); font-weight:600; }",
      "      .rc-git-filter { padding:8px 10px; border-bottom:1px solid var(--dsw-alias-border-l2); display:flex; flex-direction:column; gap:6px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); }",
      "      .rc-git-frow { display:grid; gap:6px; grid-template-columns:1fr 1fr; }",
      "      .rc-git-input { width:100%; box-sizing:border-box; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:7px; padding:5px 9px; font-size:12px; outline:none; font-family:inherit; }",
      "      .rc-git-input:focus { border-color:var(--dsw-alias-brand-primary); box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); }",
      "      .rc-git-log-row { display:flex; align-items:stretch; min-height:34px; border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 55%, transparent); cursor:pointer; font-size:12px; background:transparent; }",
      "      .rc-git-log-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",
      "      .rc-git-log-row-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))) !important; }",
      "      .rc-git-meta { padding:9px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); font-size:12px; line-height:1.55; max-height:170px; overflow-y:auto; }",
      "      .rc-git-files { height:190px; overflow-y:auto; border-bottom:1px solid var(--dsw-alias-border-l2); }",
      "      .rc-git-file-row { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 10px; font-size:11.5px; cursor:pointer; border-left:2px solid transparent; }",
      "      .rc-git-file-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",
      "      .rc-git-file-on { background:var(--dsw-alias-interactive-bg-hover); border-left-color:var(--dsw-alias-brand-primary); font-weight:600; }",
      "      .rc-git-diffbox { flex:1; overflow:auto; max-height:calc(100vh - 470px); min-height:180px; font-family:ui-monospace, SFMono-Regular, Consolas, monospace; font-size:11.5px; line-height:1.5; background:var(--dsw-alias-bg-base); }",
      "      .rc-git-diffline { display:flex; min-width:max-content; white-space:pre; }",
      "      .rc-git-ln { width:46px; flex-shrink:0; text-align:right; padding-right:8px; color:var(--dsw-alias-label-tertiary); user-select:none; border-right:1px solid var(--dsw-alias-border-l2); font-size:10.5px; background:var(--dsw-alias-bg-base); }",
      "      .rc-git-dtext { padding:0 12px 0 8px; }",
      "      .rc-git-hunk { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-brand-primary); }",
      "      .rc-git-hunk .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)); }",
      "      .rc-git-add { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 13%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); }",
      "      .rc-git-add .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 20%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-success-primary); }",
      "      .rc-git-del { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); }",
      "      .rc-git-del .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 19%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-error-primary); }",
      "      .rc-git-tagpill { display:inline-flex; align-items:center; gap:3px; font-size:10px; padding:0 6px; border-radius:5px; line-height:17px; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex-shrink:0; font-weight:550; }",
      "      .rc-git-drawer { position:fixed; top:0; right:0; bottom:0; width:min(940px, 92vw); background:var(--dsw-alias-bg-base); border-left:1px solid var(--dsw-alias-border-l2); box-shadow:-16px 0 48px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.25)) 45%, transparent); z-index:900; display:flex; flex-direction:column; }",
      "      .rc-git-mask { position:fixed; inset:0; background:var(--dsw-alias-bg-mask-1, rgba(0,0,0,0.35)); z-index:850; display:flex; align-items:center; justify-content:center; padding:20px; }",
      "      .rc-git-modal { background:var(--dsw-alias-bg-base); border:1px solid var(--dsw-alias-border-l2); border-radius:14px; padding:20px; width:min(520px, 95vw); max-height:88vh; overflow-y:auto; box-shadow:0 20px 50px rgba(0,0,0,0.22); }",
      ".rc-git-ctx { position:fixed; z-index:1200; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:11px; box-shadow:0 16px 42px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.35)) 32%, transparent), 0 2px 8px color-mix(in srgb, var(--dsw-alias-bg-mask-1, rgba(0,0,0,0.15)) 22%, transparent); padding:5px; user-select:none; }",
      ".rc-git-ctx-head { display:flex; align-items:center; gap:7px; padding:6px 10px 3px; font-size:12px; font-weight:650; color:var(--dsw-alias-label-primary); }",
      ".rc-git-ctx-sub { padding:0 10px 5px; font-size:11px; color:var(--dsw-alias-label-secondary); }",
      ".rc-git-ctx-list { max-height:calc(100vh - 160px); overflow-y:auto; }",
      ".rc-git-ctx-item { display:flex; align-items:center; gap:8px; width:100%; text-align:left; padding:6px 10px; border:none; background:transparent; color:var(--dsw-alias-label-primary); border-radius:7px; font-size:12px; cursor:pointer; transition:background 0.12s ease, color 0.12s ease; font-family:inherit; }",
      ".rc-git-ctx-item:hover:not(:disabled) { background:var(--dsw-alias-interactive-bg-hover); }",
      ".rc-git-ctx-item:disabled { opacity:0.45; cursor:default; }",
      ".rc-git-ctx-item.rc-git-ctx-danger { color:var(--dsw-alias-state-error-primary); }",
      ".rc-git-ctx-item.rc-git-ctx-danger:hover:not(:disabled) { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }",
      ".rc-git-ctx-icon { width:16px; display:inline-flex; align-items:center; justify-content:center; color:var(--dsw-alias-label-secondary); flex-shrink:0; }",
      ".rc-git-ctx-danger .rc-git-ctx-icon { color:var(--dsw-alias-state-error-primary); }",
      ".rc-git-ctx-sep { height:1px; background:var(--dsw-alias-border-l1, var(--dsw-alias-border-l2)); margin:4px 6px; opacity:0.7; }",
      ".rc-git-ctx-group { font-size:10.5px; font-weight:600; color:var(--dsw-alias-label-tertiary); padding:4px 10px 2px; letter-spacing:0.2px; }",
      ".rc-git-ctx-badge { font-size:10px; padding:0 6px; border-radius:4px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }",
      ".rc-git-ctx-head:not(:has(span)):after { display:none; }",
      ".rc-git-tree-row { position:relative; }",
      ".rc-git-row-quick { display:none; align-items:center; gap:2px; flex-shrink:0; }",
      ".rc-git-tree-row:hover .rc-git-row-quick { display:inline-flex; }",
      ".rc-git-quick-btn { display:inline-flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:5px; border:1px solid transparent; background:transparent; color:var(--dsw-alias-label-secondary); cursor:pointer; padding:0; transition:all 0.12s; }",
      ".rc-git-quick-btn:hover { background:var(--dsw-alias-bg-layer-3); color:var(--dsw-alias-brand-primary); border-color:var(--dsw-alias-border-l2); }",
      ".rc-git-branch-detail { border-top:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-bg-layer-2); padding:9px 10px; }",
      ".rc-git-detail-actions { display:flex; flex-wrap:wrap; gap:4px; margin-top:7px; }",
      ".rc-git-more-menu-btn { font-size:11px; font-weight:600; }",
      ".rc-git-col { min-width:0; overflow:hidden; }",
      ".rc-git-col-log .rc-git-log-row { min-width:0; overflow:hidden; }",
      ".rc-git-col-log .rc-git-tagpill { max-width:170px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex-shrink:0; display:inline-block; }",
      ".rc-git-filter { display:flex; flex-direction:column; gap:7px; padding:10px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); }",
      ".rc-git-frow { display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1fr); gap:7px; align-items:center; min-width:0; }",
      ".rc-git-frow .rc-git-input { min-width:0; width:100%; }",
      ".rc-git-tree-group { padding:4px 12px; font-size:11px; color:var(--dsw-alias-label-tertiary); font-weight:600; }",
      ".rc-git-row-label { display:flex; align-items:center; gap:6px; min-width:0; flex:1; overflow:hidden; }",
      ".rc-git-row-name { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }",
      ".rc-git-row-right { display:flex; align-items:center; gap:4px; flex-shrink:0; }",
      ".rc-git-cur-dot { font-size:9px; color:var(--dsw-alias-state-success-primary); flex-shrink:0; }",
      ".rc-git-tree-row:hover .rc-git-ab-inline { display:none; }",
      "/* ===== Full-width immersive layout & visual polish (overrides above) ===== */",
      ".rc-root { background:radial-gradient(1200px 480px at 8% -10%, color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent), transparent 62%), radial-gradient(900px 380px at 100% 0%, color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, transparent), transparent 58%), var(--dsw-alias-bg-base); }",
      ".rc-header { position:relative; padding:20px clamp(20px, 2.8vw, 40px) 16px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 82%, var(--dsw-alias-brand-primary) 6%), color-mix(in srgb, var(--dsw-alias-bg-base) 92%, var(--dsw-alias-brand-primary) 4%)); border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 85%, transparent); box-shadow:0 18px 40px -32px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 60%, transparent); }",
      ".rc-hero { gap:18px; }",
      ".rc-logo { width:46px; height:46px; border-radius:14px; border:1px solid color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 28%, transparent); background:linear-gradient(135deg, var(--dsw-alias-brand-primary) 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 62%, var(--dsw-alias-state-success-primary)) 100%); box-shadow:0 12px 26px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent), inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 32%, transparent); }",
      ".rc-title { font-size:21px; letter-spacing:.4px; }",
      ".rc-subtitle { margin-top:7px; gap:9px; }",
      ".rc-tabs { display:flex; gap:5px; width:fit-content; max-width:100%; margin-top:16px; padding:5px; overflow-x:auto; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 78%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 80%, transparent); border-radius:13px; box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 35%, transparent), 0 2px 8px -4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 35%, transparent); }",
      ".rc-tab { padding:8px 15px 9px; border:1px solid transparent; border-radius:9px; font-weight:550; white-space:nowrap; }",
      ".rc-tab:hover { background:color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 65%, transparent); }",
      ".rc-tab-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); border-bottom-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); color:var(--dsw-alias-brand-primary); font-weight:650; box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.16)) 16%, transparent); }",
      ".rc-body { padding:24px clamp(18px, 2.8vw, 44px) 52px; }",
      ".rc-wrap { width:100%; max-width:none; margin:0; }",
      ".rc-tasks-grid { display:grid; grid-template-columns:minmax(310px, 390px) minmax(0, 1fr); gap:18px; align-items:start; width:100%; }",
      ".rc-task-history-scroll { max-height:none; overflow-y:auto; padding-right:2px; }",
      "@media (max-width: 1100px) { .rc-tasks-grid { grid-template-columns:minmax(260px, 330px) minmax(0, 1fr); gap:14px; } }",
      "@media (max-width: 780px) { .rc-tasks-grid { grid-template-columns:1fr; } .rc-body { padding:16px 12px 36px; } .rc-header { padding:16px 14px 12px; } }",
      ".rc-card { position:relative; border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 86%, transparent); border-radius:18px; padding:22px 24px; margin-bottom:18px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 3%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1))), var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)) 42%); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 7%, transparent), 0 18px 42px -32px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 55%, transparent); transition:border-color .2s ease, box-shadow .2s ease; }",
      ".rc-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, var(--dsw-alias-border-l2)); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent), 0 24px 50px -32px color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, transparent); }",
      ".rc-card-head { margin-bottom:18px; padding-bottom:14px; border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 62%, transparent); }",
      ".rc-card-title { font-size:15px; letter-spacing:.2px; gap:11px; }",
      ".rc-icon-box { width:32px; height:32px; border-radius:10px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 38%, transparent); }",
      ".rc-step { width:28px; height:28px; border-radius:9px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent); background:linear-gradient(140deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 92%, var(--dsw-alias-label-primary-foreground)), color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, var(--dsw-alias-state-success-primary))); color:var(--dsw-alias-label-primary-foreground); box-shadow:0 6px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent); }",
      ".rc-grid2 { gap:16px; }",
      ".rc-grid-fields { grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:14px; }",
      ".rc-field-card { border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 62%, transparent); border-radius:12px; padding:12px 14px 13px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 88%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), var(--dsw-alias-bg-layer-2)); box-shadow:inset 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-field-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l2)); }",
      ".rc-field-card:focus-within { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); }",
      ".rc-input, .rc-select { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border-radius:10px; padding:10px 12px; box-shadow:inset 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 6%, transparent); }",
      ".rc-label { font-weight:550; }",
      ".rc-btn { border-radius:10px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2)); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent); }",
      ".rc-btn:hover:not(:disabled) { box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 50%, transparent); }",
      ".rc-btn-primary { border-radius:11px; padding:10px 22px; background:linear-gradient(135deg, var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)) 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 74%, var(--dsw-alias-state-success-primary)) 100%); box-shadow:0 8px 22px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, transparent), inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 26%, transparent); }",
      ".rc-btn-primary:hover:not(:disabled) { filter:brightness(1.07) saturate(1.04); box-shadow:0 12px 28px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 78%, transparent); }",
      ".rc-seg { padding:4px; border-radius:11px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); }",
      ".rc-seg-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); box-shadow:0 4px 10px -6px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 35%, transparent); }",
      ".rc-chip { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2)); border-color:var(--dsw-alias-border-l2); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 6%, transparent); }",
      ".rc-chip-on { background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent); }",
      ".rc-task-item { padding:13px 14px; margin-bottom:8px; border:1px solid transparent; border-radius:12px; background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 56%, transparent), transparent 155%); }",
      ".rc-task-item:hover { background:color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 86%, var(--dsw-alias-bg-base)); border-color:color-mix(in srgb, var(--dsw-alias-border-l2) 75%, transparent); }",
      ".rc-task-on { background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 36%, transparent); box-shadow:inset 3px 0 0 var(--dsw-alias-brand-primary), 0 8px 18px -16px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent); }",
      ".rc-term-body { height:clamp(360px, 48vh, 660px); border-radius:12px; border-color:color-mix(in srgb, var(--dsw-alias-border-l2) 82%, transparent); background:color-mix(in srgb, var(--dsw-alias-bg-base) 70%, var(--dsw-alias-bg-layer-2)); box-shadow:inset 0 2px 10px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 10%, transparent), 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 40%, transparent); line-height:1.65; }",
      ".rc-banner { border-radius:13px; box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-switch { width:36px; height:20px; }",
      ".rc-switch-knob { width:15px; height:15px; top:2.5px; left:2.5px; }",
      ".rc-switch-on .rc-switch-knob { transform:translateX(16px); }",
      ".rc-git-shell { height:auto; flex:1; min-height:0; }",
      ".rc-stats { display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-bottom:18px; }",
      ".rc-stat { position:relative; overflow:hidden; display:flex; align-items:flex-start; gap:13px; min-width:0; padding:17px 18px; border-radius:16px; border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 84%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 95%, var(--dsw-alias-brand-primary) 5%), var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 7%, transparent), 0 16px 36px -30px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 55%, transparent); transition:transform .18s ease, border-color .18s ease, box-shadow .18s ease; }",
      ".rc-stat::after { content:\\"\\"; position:absolute; right:-34px; top:-46px; width:130px; height:130px; border-radius:50%; background:radial-gradient(circle, color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent), transparent 68%); pointer-events:none; }",
      ".rc-stat:hover { transform:translateY(-2px); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l2)); box-shadow:0 2px 4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent), 0 22px 42px -28px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent); }",
      ".rc-stat-click { cursor:pointer; }",
      ".rc-stat-icon { width:42px; height:42px; border-radius:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-brand-primary); box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 42%, transparent), 0 6px 14px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 65%, transparent); }",
      ".rc-stat-tone-ok { border-color:color-mix(in srgb, var(--dsw-alias-state-success-primary) 20%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-state-success-primary) 22%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-state-success-primary); }",
      ".rc-stat-tone-warn { border-color:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 22%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary))); }",
      ".rc-stat-body { min-width:0; flex:1; }",
      ".rc-stat-label { font-size:11.5px; font-weight:600; color:var(--dsw-alias-label-secondary); letter-spacing:.3px; }",
      ".rc-stat-value { margin-top:5px; font-size:17px; font-weight:720; line-height:1.25; color:var(--dsw-alias-label-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }",
      ".rc-stat-hint { margin-top:5px; font-size:11px; color:var(--dsw-alias-label-tertiary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }",
      ".rc-tasks-grid { grid-template-columns:minmax(0, 1fr) minmax(0, 1fr) !important; }",
      "@media (max-width:1100px) { .rc-tasks-grid { grid-template-columns:1fr !important; } }",
      "@media (max-width: 780px) { .rc-stats { grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px; } .rc-stat { padding:14px; } }",
      "/* ===== Richer color palette & accents ===== */",
      ".rc-root { --rc-hue-violet:#7c5cf0; --rc-hue-blue:#2f7fd6; --rc-hue-amber:#d98a1f; --rc-hue-pink:#d64f8e; --rc-hue-cyan:#0e9bb5; }",
      ".rc-header { background:linear-gradient(115deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)) 0%, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 9%, var(--dsw-alias-bg-base)) 34%, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 8%, var(--dsw-alias-bg-base)) 62%, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 7%, var(--dsw-alias-bg-base)) 100%); }",
      ".rc-header::after { content:\\"\\"; position:absolute; left:0; right:0; bottom:0; height:2px; background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6), var(--rc-hue-amber, #d98a1f), var(--rc-hue-pink, #d64f8e), var(--dsw-alias-brand-primary)); background-size:200% 100%; animation:rc-rainbow 14s linear infinite; opacity:.55; }",
      "@keyframes rc-rainbow { 0% { background-position:0% 50%; } 100% { background-position:200% 50%; } }",
      ".rc-root { background:radial-gradient(1200px 480px at 6% -12%, color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent), transparent 60%), radial-gradient(1000px 420px at 90% -6%, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 11%, transparent), transparent 58%), radial-gradient(900px 420px at 55% 110%, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 8%, transparent), transparent 60%), var(--dsw-alias-bg-base); }",
      ".rc-tab:nth-child(2):hover, .rc-tab:nth-child(2).rc-tab-active { color:var(--rc-hue-violet, #7c5cf0); }",
      ".rc-tab:nth-child(2).rc-tab-active { border-bottom-color:var(--rc-hue-violet, #7c5cf0); border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 30%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, transparent); }",
      ".rc-tab:nth-child(3):hover, .rc-tab:nth-child(3).rc-tab-active { color:var(--rc-hue-blue, #2f7fd6); }",
      ".rc-tab:nth-child(3).rc-tab-active { border-bottom-color:var(--rc-hue-blue, #2f7fd6); border-color:color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 30%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 55%, transparent); }",
      ".rc-tab:nth-child(4):hover, .rc-tab:nth-child(4).rc-tab-active { color:var(--rc-hue-amber, #d98a1f); }",
      ".rc-tab:nth-child(4).rc-tab-active { border-bottom-color:var(--rc-hue-amber, #d98a1f); border-color:color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 32%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 55%, transparent); }",
      ".rc-wrap .rc-card:nth-of-type(2) .rc-step { background:linear-gradient(140deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 88%, var(--dsw-alias-label-primary-foreground)), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 62%, var(--rc-hue-pink, #d64f8e))); }",
      ".rc-stat:nth-child(2) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 10%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-violet, #7c5cf0); border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 22%, transparent); }",
      ".rc-stat:nth-child(3) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 10%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-blue, #2f7fd6); border-color:color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 22%, transparent); }",
      ".rc-stat:nth-child(4) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 26%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 11%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-amber, #d98a1f); border-color:color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 24%, transparent); }",
      ".rc-stat::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 16%, transparent), transparent 68%); }",
      ".rc-stat:nth-child(3)::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 15%, transparent), transparent 68%); }",
      ".rc-stat:nth-child(4)::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 14%, transparent), transparent 68%); }",
      ".rc-banner-ok { box-shadow:inset 3px 0 0 var(--dsw-alias-state-success-primary), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-banner-err { box-shadow:inset 3px 0 0 var(--dsw-alias-state-error-primary), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-banner-warn { box-shadow:inset 3px 0 0 var(--dsw-alias-state-warn-primary, var(--rc-hue-amber, #d98a1f)), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",
      ".rc-progress-bar { background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6)); }",
      ".rc-switch-on { background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); }",
      ".rc-btn-primary { background:linear-gradient(135deg, var(--dsw-alias-brand-primary) 0%, var(--rc-hue-violet, #7c5cf0) 100%); }",
      ".rc-chip-on { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, transparent); color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 78%, var(--dsw-alias-label-primary)); }",
      ".rc-chip-on .rc-chip-check { background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); border-color:transparent; }",
      ".rc-task-on { background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 8%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); }",
      ".rc-term-body { background:linear-gradient(180deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 5%, var(--dsw-alias-bg-base)), color-mix(in srgb, var(--dsw-alias-bg-base) 72%, var(--dsw-alias-bg-layer-2)) 40px); box-shadow:inset 0 2px 12px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 12%, transparent), inset 0 1px 0 color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 22%, transparent); }",
      ".rc-git-main > .rc-git-col:nth-child(1) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent), transparent 70%); }",
      ".rc-git-main > .rc-git-col:nth-child(2) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 10%, transparent), transparent 70%); }",
      ".rc-git-main > .rc-git-col:nth-child(3) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 10%, transparent), transparent 70%); }",
      ".rc-git-toolbar { background:linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 5%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); }",
      ".rc-field-card:focus-within { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 60%, var(--dsw-alias-brand-primary)); box-shadow:0 0 0 3px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 14%, transparent); }",
      ".rc-input:focus, .rc-select:focus { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, var(--dsw-alias-brand-primary)); box-shadow:0 0 0 3px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 15%, transparent); }",
      "@media (prefers-reduced-motion: reduce) { .rc-header::after { animation:none; } }",
          ".rc-lang-seg { position:relative; display:inline-flex; align-items:center; padding:3px; border-radius:999px; background:color-mix(in srgb, var(--dsw-alias-label-primary) 9%, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); }",
      ".rc-lang-thumb { position:absolute; left:3px; top:3px; bottom:3px; width:calc(50% - 3px); border-radius:999px; background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); transition:transform .22s ease; box-shadow:0 2px 10px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent); }",
      ".rc-lang-thumb-en { transform:translateX(100%); }",
      ".rc-lang-opt { position:relative; z-index:1; border:none; background:transparent; padding:5px 16px; border-radius:999px; font-size:12px; font-weight:650; color:var(--dsw-alias-label-secondary); cursor:pointer; transition:color .18s ease; }",
      ".rc-lang-opt:hover { color:var(--dsw-alias-label-primary); }",
      ".rc-lang-opt-on { color:#fff !important; text-shadow:0 1px 2px rgba(0,0,0,.25); }",
      /* selected-state visibility & effects for all selectable controls */
      ".rc-tab-active { transform:translateY(-1px); }",
      ".rc-tab-active, .rc-git-tree-row-on, .rc-pill-on, .rc-chip-on, .rc-seg-on { color:var(--dsw-alias-label-primary) !important; font-weight:700; }",
      ".rc-tab-active::after { content:\\"\\"; position:absolute; left:16px; right:16px; bottom:4px; height:3px; border-radius:3px; background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6)); }",
      ".rc-git-tree-row-on { box-shadow:0 0 0 1px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent), 0 3px 10px -6px color-mix(in srgb, var(--dsw-alias-brand-primary) 60%, transparent); transform:translateX(1px); }",
      ".rc-switch-on { box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent); }",
      ".rc-btn:active:not(:disabled) { transform:scale(.96); }",
      ".rc-btn { transition:transform .12s ease, box-shadow .15s ease, background .15s ease; }",
      ".rc-tab, .rc-git-tree-row, .rc-switch { transition:transform .15s ease, box-shadow .18s ease, background .18s ease, color .15s ease; }",
    ].join("\\n");

    const T = {
      ok: "var(--dsw-alias-state-success-primary)",
      okBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-success-primary) 26%, transparent), color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, var(--dsw-alias-bg-base)))",
      err: "var(--dsw-alias-state-error-primary)",
      errBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent), color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-base)))",
      warn: "var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary, var(--dsw-alias-label-primary)))",
      warnBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 26%, transparent), color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 9%, var(--dsw-alias-bg-base)))",
      brand: "var(--dsw-alias-brand-primary)",
      brandBg: "linear-gradient(135deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 20%, transparent), color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-base)))",
      mutedBg: "var(--dsw-alias-bg-layer-2)",
      sub: "var(--dsw-alias-label-secondary)",
      dim: "var(--dsw-alias-label-tertiary)",
      text: "var(--dsw-alias-label-primary)",
      border: "var(--dsw-alias-border-l2)",
      card: "var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1))",
    };

    function Icon({ name, size = 16, strokeWidth = 1.8 }) {
      const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, style: { display: "block", flexShrink: 0 } };
      const P = {
        rocket: h("g", null, h("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }), h("path", { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" }), h("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" }), h("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" })),
        branch: h("g", null, h("line", { x1: 6, y1: 3, x2: 6, y2: 15 }), h("circle", { cx: 18, cy: 6, r: 3 }), h("circle", { cx: 6, cy: 18, r: 3 }), h("path", { d: "M18 9a9 9 0 0 1-9 9" })),
        settings: h("g", null, h("circle", { cx: 12, cy: 12, r: 3 }), h("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })),
        terminal: h("g", null, h("polyline", { points: "4 17 10 11 4 5" }), h("line", { x1: 12, y1: 19, x2: 20, y2: 19 })),
        folder: h("g", null, h("path", { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" })),
        search: h("g", null, h("circle", { cx: 11, cy: 11, r: 8 }), h("line", { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })),
        refresh: h("g", null, h("polyline", { points: "23 4 23 10 17 10" }), h("polyline", { points: "1 20 1 14 7 14" }), h("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })),
        chevron: h("polyline", { points: "6 9 12 15 18 9" }),
        check: h("polyline", { points: "20 6 9 17 4 12" }),
        alert: h("g", null, h("path", { d: "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }), h("line", { x1: 12, y1: 9, x2: 12, y2: 13 }), h("line", { x1: 12, y1: 17, x2: 12.01, y2: 17 })),
        x: h("g", null, h("line", { x1: 18, y1: 6, x2: 6, y2: 18 }), h("line", { x1: 6, y1: 6, x2: 18, y2: 18 })),
        server: h("g", null, h("rect", { x: 2, y: 2, width: 20, height: 8, rx: 2, ry: 2 }), h("rect", { x: 2, y: 14, width: 20, height: 8, rx: 2, ry: 2 }), h("line", { x1: 6, y1: 6, x2: 6.01, y2: 6 }), h("line", { x1: 6, y1: 18, x2: 6.01, y2: 18 })),
        package: h("g", null, h("path", { d: "M16.5 9.4 7.55 4.24" }), h("path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }), h("polyline", { points: "3.27 6.96 12 12.01 20.73 6.96" }), h("line", { x1: 12, y1: 22.08, x2: 12, y2: 12 })),
        star: h("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }),
        shield: h("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
        copy: h("g", null, h("rect", { x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 }), h("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })),
        clock: h("g", null, h("circle", { cx: 12, cy: 12, r: 10 }), h("polyline", { points: "12 6 12 12 16 14" })),
        stop: h("rect", { x: 6, y: 6, width: 12, height: 12, rx: 2 }),
        layers: h("g", null, h("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }), h("polyline", { points: "2 17 12 22 22 17" }), h("polyline", { points: "2 12 12 17 22 12" })),
        download: h("g", null, h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), h("polyline", { points: "7 10 12 15 17 10" }), h("line", { x1: 12, y1: 15, x2: 12, y2: 3 })),
        trash: h("g", null, h("polyline", { points: "3 6 5 6 21 6" }), h("path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }), h("path", { d: "M10 11v6M14 11v6" }), h("path", { d: "M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" })),
      };
      return h("svg", common, P[name] || P.package);
    }

    function policyStyle(label) {
      const s = label || "";
      if (s.includes(tRc("生产"))) return { background: T.brandBg, color: T.brand };
      if (s.includes(tRc("归档"))) return { background: T.mutedBg, color: T.dim };
      if (s.includes(tRc("独立"))) return { background: T.warnBg, color: T.warn };
      return { background: T.okBg, color: T.ok };
    }
    function statusMeta(st) {
      if (st === "success") return { text: tRc("成功"), bg: T.okBg, color: T.ok, dot: T.ok, pulse: false, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-success-primary) 55%, transparent)" };
      if (st === "failed") return { text: tRc("失败"), bg: T.errBg, color: T.err, dot: T.err, pulse: false, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, transparent)" };
      if (st === "cancelled") return { text: tRc("已取消"), bg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-label-tertiary) 18%, transparent), color-mix(in srgb, var(--dsw-alias-label-tertiary) 6%, var(--dsw-alias-bg-base)))", color: T.sub, dot: T.dim, pulse: false };
      if (st === "cancel_requested") return { text: tRc("取消中"), bg: T.warnBg, color: T.warn, dot: T.warn, pulse: true, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 50%, transparent)" };
      return { text: st === "queued" ? tRc("排队中") : tRc("构建中"), bg: T.brandBg, color: T.brand, dot: T.brand, pulse: true, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent)" };
    }
    function fmtSize(n) {
      if (!n) return "0 B";
      if (n >= 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + " MB";
      if (n >= 1024) return (n / 1024).toFixed(1) + " KB";
      return n + " B";
    }
    function camelize(k) { return k.replace(/_([a-z])/g, (_, c) => c.toUpperCase()); }

    async function callApi(path, body, timeoutMs = 180000) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        const res = await fetch(API_BASE + path, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-requested-with": "release-center" },
          credentials: "same-origin",
          signal: ctrl.signal,
          body: JSON.stringify(body || {}),
        });
        const data = await res.json().catch(() => ({ ok: false, error: tRc("响应解析失败 HTTP ") + res.status }));
        if (!res.ok || data.ok === false) {
          const err = new Error(typeof data.error === "string" ? data.error : JSON.stringify(data.error || ("HTTP " + res.status)));
          err.status = res.status;
          throw err;
        }
        return data.data;
      } catch (e) {
        if (e && e.name === "AbortError") throw new Error(tRc("请求超时（超过 ") + Math.round(timeoutMs / 1000) + tRc(" 秒），请稍后重试或检查服务状态"));
        throw e;
      } finally { clearTimeout(timer); }
    }
    async function runTool(tool, args, timeoutMs) {
      return callApi("/execute", { tool, args: args || {} }, timeoutMs);
    }

    async function copyText(text) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (_) {}
      return false;
    }

    function Switch({ checked, onChange }) {
      return h("button", { type: "button", className: "rc-switch" + (checked ? " rc-switch-on" : ""), onClick: (e) => { if (e && e.stopPropagation) e.stopPropagation(); onChange(!checked); }, "aria-pressed": checked },
        h("span", { className: "rc-switch-knob" }));
    }

    function BranchPicker({ value, onChange, branches, placeholder, onRefresh, loading }) {
      const [open, setOpen] = useState(false);
      const [q, setQ] = useState("");
      const wrapRef = useRef(null);
      useEffect(() => {
        if (!open) return;
        function onDoc(e) {
          if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
        }
        document.addEventListener("mousedown", onDoc);
        return () => document.removeEventListener("mousedown", onDoc);
      }, [open]);

      const list = branches || [];
      const filtered = useMemo(() => {
        const kw = q.trim().toLowerCase();
        const ordered = [...list].sort((a, b) => {
          const aA = (a.branch || "").startsWith("archive/") ? 1 : 0;
          const bA = (b.branch || "").startsWith("archive/") ? 1 : 0;
          return aA - bA;
        });
        if (!kw) return ordered;
        return ordered.filter(b => (b.branch || "").toLowerCase().includes(kw) || (b.policy_label || "").toLowerCase().includes(kw));
      }, [list, q]);

      const exactMatch = list.some(b => b.branch === value);
      return h("div", { ref: wrapRef, style: { position: "relative" } },
        h("div", { style: { display: "flex", gap: 6 } },
          h("button", {
            type: "button",
            onClick: () => { setOpen(o => !o); setQ(""); },
            className: "rc-input",
            style: { textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", minHeight: 40 },
          },
            h("span", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0, overflow: "hidden" } },
              h(Icon, { name: "branch", size: 14 }),
              h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: value ? 600 : 400, color: value ? "var(--dsw-alias-label-primary)" : "var(--dsw-alias-label-tertiary)" } }, value || placeholder || tRc("选择分支"))
            ),
            h("span", { style: { color: "var(--dsw-alias-label-secondary)" } }, h(Icon, { name: "chevron", size: 14 }))
          ),
          onRefresh && h("button", { type: "button", className: "rc-btn", title: tRc("重新拉取远程分支列表"), onClick: onRefresh, disabled: loading, style: { padding: "0 10px" } },
            h("span", { className: loading ? "rc-spin" : "", style: { display: "inline-flex" } }, h(Icon, { name: "refresh", size: 14 })))
        ),
        open && h("div", { className: "rc-branch-pop" },
          h("div", { className: "rc-branch-head" },
            h("div", { style: { position: "relative" } },
              h("input", { autoFocus: true, className: "rc-input", style: { paddingLeft: 32, paddingTop: 7, paddingBottom: 7 }, placeholder: tRc("搜索分支名称（或输入新分支名回车）"), value: q, onChange: e => setQ(e.target.value), onKeyDown: e => {
                if (e.key === "Enter" && q.trim()) { onChange(q.trim()); setOpen(false); }
                if (e.key === "Escape") setOpen(false);
              } }),
              h("span", { style: { position: "absolute", left: 10, top: 10, color: "var(--dsw-alias-label-tertiary)" } }, h(Icon, { name: "search", size: 14 }))
            )
          ),
          h("div", { className: "rc-scroll rc-branch-list" },
            filtered.length === 0 && h("div", { style: { padding: "12px 10px", fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, list.length ? tRc("无匹配分支（可回车使用输入的分支名）") : tRc("正在加载分支列表…（也可直接输入分支名后按 Enter）")),
            filtered.map(b => {
              const isArchive = (b.branch || "").startsWith("archive/");
              return h("div", {
                key: b.branch,
                className: "rc-branch-item" + (b.branch === value ? " rc-branch-item-on" : ""),
                onClick: () => { onChange(b.branch); setOpen(false); },
              },
                h("div", { style: { display: "flex", alignItems: "center", gap: 9, minWidth: 0, flex: 1 } },
                  h("span", { className: "rc-branch-lead" + (b.branch === value ? " rc-branch-lead-on" : "") }, h(Icon, { name: b.branch === value ? "check" : "branch", size: 12, strokeWidth: b.branch === value ? 3 : 1.8 })),
                  h("div", { style: { minWidth: 0, flex: 1 } },
                    h("div", { style: { fontSize: 12.5, fontWeight: b.branch === value ? 650 : 500, color: isArchive && b.branch !== value ? "var(--dsw-alias-label-secondary)" : "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, b.branch),
                    b.sha && h("div", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-secondary)", marginTop: 2, fontFamily: "monospace", opacity: 0.85 } }, String(b.sha).slice(0, 8))
                  )
                ),
                h("span", { className: "rc-pill", style: { ...policyStyle(b.policy_label), fontSize: 10.5, padding: "1px 8px" } }, b.policy_label || tRc("分支"))
              );
            }),
            q.trim() && !exactMatch && h("div", { className: "rc-branch-item", onClick: () => { onChange(q.trim()); setOpen(false); }, style: { borderTop: "1px solid var(--dsw-alias-border-l2)", marginTop: 4 } },
              h("span", { style: { fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, color: T.brand } }, h(Icon, { name: "branch", size: 13 }), tRc("使用分支名：") + q.trim())
            )
          )
        )
      );
    }

    const CONFIG_GROUPS = [
      { title: tRc("路径与目录"), icon: "folder", fields: [
        { key: "workspace_dir", label: tRc("默认工作区目录"), placeholder: tRc("如 D:/workspace/demo（留空走干净 worktree 打包）") },
        { key: "data_dir", label: tRc("数据与产物存放根目录"), placeholder: tRc("默认 ~/.release-center-plugin/data") },
        { key: "default_branch", label: tRc("默认打包分支（可在工作台一键选择）"), placeholder: tRc("如 feat-integration-test") },
        { key: "port", label: tRc("内部服务端口（默认 18765）"), placeholder: "18765", type: "number" },
        { key: "backend_dir_name", label: tRc("后端子目录名"), placeholder: "data-platform-server" },
        { key: "frontend_dir_name", label: tRc("前端子目录名"), placeholder: "data-platform-ui-admin" },
      ]},
      { title: tRc("Maven / JDK 工具链"), icon: "server", fields: [
        { key: "maven_repo", label: tRc("Maven 本地仓库路径"), placeholder: tRc("如 D:/maven-repo") },
        { key: "maven_extra_args", label: tRc("Maven 额外参数"), placeholder: "-o -llr -T 4" },
        { key: "java_home", label: tRc("JDK 路径（JAVA_HOME）"), placeholder: tRc("如 D:/jdks/corretto-8") },
        { key: "maven_jvm_opts", label: tRc("Maven JVM 参数（MAVEN_OPTS）"), placeholder: tRc("如 -Xmx1536m") },
        { key: "maven_bin", label: tRc("Maven 命令或路径"), placeholder: tRc("mvn（Windows 自动用 mvn.cmd）") },
        { key: "use_maven_settings", type: "switch", label: tRc("使用内置 maven-settings.xml（私服镜像）") },
        { key: "maven_test_skip", type: "switch", label: tRc("打包时跳过测试编译与执行（-Dmaven.test.skip=true，避免残留测试文件导致打包失败）") },
      ]},
      { title: tRc("前端脚本与运行环境"), icon: "layers", fields: [
        { key: "frontend_pm", label: tRc("前端包管理器"), type: "select", options: ["auto", "pnpm", "npm"] },
        { key: "frontend_build_script", label: tRc("前端测试脚本名（留空按系统选）"), placeholder: tRc("Windows: build:win / 其他: build") },
        { key: "frontend_prod_script", label: tRc("前端生产脚本名（留空按系统选）"), placeholder: tRc("Windows: prod:win / 其他: prod") },
        { key: "pnpm_bin", label: tRc("pnpm 命令或路径"), placeholder: "pnpm" },
        { key: "npm_bin", label: tRc("npm 命令或路径"), placeholder: "npm" },
        { key: "python_bin", label: tRc("Python 解释器路径（留空自动检测）"), placeholder: tRc("python 或 python3 绝对路径") },
      ]},
      { title: tRc("网页端"), icon: "terminal", fields: [
        { key: "web_enabled", type: "switch", label: tRc("启用浏览器网页端（默认关闭；开启后可从浏览器访问内部端口网页端，保存后自动重启服务生效）") },
      ]},
    ];

    function ConfigPanel({ effective, onSaved, onDirtyChange }) {
      const initialRef = useRef(null);
      const [form, setForm] = useState({});
      const [dirtyKeys, setDirtyKeys] = useState(new Set());
      const [saving, setSaving] = useState(false);
      const [msg, setMsg] = useState("");
      const [msgType, setMsgType] = useState("ok");
      const [hint, setHint] = useState(null); // shown only right after clicking 保存配置, auto-dismisses
      useEffect(() => {
        if (!hint) return undefined;
        const timer = window.setTimeout(() => setHint(null), 5000);
        return () => window.clearTimeout(timer);
      }, [hint]);

      const buildFormFrom = useCallback((eff) => {
        const next = {};
        for (const g of CONFIG_GROUPS) for (const f of g.fields) {
          if (f.type === "switch") { next[f.key] = eff ? (eff[camelize(f.key)] !== false) : true; continue; }
          let v = eff ? eff[camelize(f.key)] : undefined;
          if (v === undefined || v === null || v === "(auto)") v = "";
          if (f.key === "maven_extra_args" && Array.isArray(v)) v = v.join(" ");
          next[f.key] = v;
        }
        return next;
      }, []);

      useEffect(() => {
        const nf = buildFormFrom(effective);
        initialRef.current = nf;
        setForm(nf);
        setDirtyKeys(new Set());
        if (onDirtyChange) onDirtyChange(false);
      }, []);

      function updateField(key, val) {
        const next = { ...form, [key]: val };
        setForm(next);
        const base = initialRef.current || {};
        const nextDirty = new Set(dirtyKeys);
        if (String(base[key] ?? "") === String(val ?? "")) nextDirty.delete(key); else nextDirty.add(key);
        setDirtyKeys(nextDirty);
        if (onDirtyChange) onDirtyChange(nextDirty.size > 0);
      }

      async function save() {
        if (dirtyKeys.has("port")) {
          const p = Number(form.port);
          if (!Number.isInteger(p) || p < 1024 || p > 65535) { setMsg(tRc("端口必须是 1024–65535 之间的整数（建议保留默认 18765）")); setMsgType("err"); return; }
        }
        setSaving(true); setMsg("");
        try {
          const values = {};
          for (const k of dirtyKeys) {
            let v = form[k];
            if (k === "port") v = Number(v);
            values[k] = v;
          }
          if (Object.keys(values).length === 0) { setMsg(tRc("没有需要保存的修改")); setMsgType("ok"); setSaving(false); return; }
          const res = await runTool("rc_config_set", { values });
          setMsg("✓ " + (res.note || tRc("配置已保存并生效")));
          setMsgType("ok");
          setHint(SAVE_HINT);
          initialRef.current = { ...form };
          setDirtyKeys(new Set());
          if (onDirtyChange) onDirtyChange(false);
          if (res && res.restart_scheduled) {
            setTimeout(() => { window.location.href = res.restart_url || "/"; }, Math.max(1200, Number(res.restart_delay_ms) || 2200));
            return;
          }
          if (onSaved) await onSaved();
        } catch (e) {
          setMsg(tRc("保存失败：") + e.message); setMsgType("err");
        } finally { setSaving(false); }
      }

      async function reload() {
        if (dirtyKeys.size > 0 && !(await uiConfirm({ title: tRc("放弃未保存修改"), message: tRc("有未保存的配置修改，确定放弃并重新读取吗？"), okText: tRc("放弃修改") }))) return;
        const nf = buildFormFrom(effective);
        initialRef.current = nf; setForm(nf); setDirtyKeys(new Set());
        if (onDirtyChange) onDirtyChange(false);
        setMsg(tRc("已重新读取当前生效配置")); setMsgType("ok");
      }

      const SAVE_HINT = tRc("所有参数保存在用户插件配置（~/.release-center-plugin/config.json），保存后 Agent 工具与本面板同时生效。工作区、Maven、前端脚本与网页端开关立即生效；端口、数据目录、仓库目录等启动参数保存后请重启本地打包服务（如正在构建，会在任务结束后由插件自动重启）。");
      return h("div", null,
        hint && h("div", { className: "rc-banner rc-banner-warn" },
          h("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" } },
            h(Icon, { name: "shield", size: 17 }),
            h("div", { className: "rc-banner-warn-inner" }, hint)
          )
        ),
        CONFIG_GROUPS.map(g => h("div", { className: "rc-card", key: g.title },
          h("div", { className: "rc-card-head" },
            h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: g.icon, size: 15 })), g.title)
          ),
          h("div", { className: "rc-grid-fields" },
            g.fields.map(f => {
              if (f.type === "switch") {
                return h("div", { className: "rc-field-card", key: f.key, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gridColumn: "1 / -1" } },
                  h("span", { style: { fontSize: 12.5, color: "var(--dsw-alias-label-primary)" } }, f.label),
                  h(Switch, { checked: form[f.key] !== false, onChange: v => updateField(f.key, v) })
                );
              }
              return h("div", { className: "rc-field-card", key: f.key },
                h("label", { className: "rc-label" }, f.label, dirtyKeys.has(f.key) ? h("span", { style: { color: "var(--dsw-alias-brand-primary)", marginLeft: 6 } }, tRc("● 已修改")) : null),
                f.type === "select"
                  ? h("select", { className: "rc-select", value: form[f.key] || "auto", onChange: e => updateField(f.key, e.target.value) }, f.options.map(o => h("option", { key: o, value: o }, o)))
                  : h("input", { className: "rc-input", type: f.type || "text", value: form[f.key] !== undefined ? form[f.key] : "", placeholder: f.placeholder || "", onChange: e => updateField(f.key, e.target.value) })
              );
            })
          )
        )),
        h("div", { className: "rc-card", style: { position: "sticky", bottom: 0, boxShadow: "0 -6px 20px color-mix(in srgb, var(--dsw-alias-bg-base) 85%, transparent)" } },
          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } },
            h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-secondary)" } }, msg || (dirtyKeys.size ? tRc("有 ") + dirtyKeys.size + tRc(" 项参数已修改待保存") : tRc("所有配置项与已生效参数一致"))),
            h("div", { style: { display: "flex", gap: 10 } },
              h("button", { className: "rc-btn", onClick: reload }, tRc("重新读取")),
              h("button", { className: "rc-btn-primary", disabled: saving || dirtyKeys.size === 0, onClick: save }, h(Icon, { name: "check", size: 15 }), saving ? tRc("保存中…") : tRc("保存配置"))
            )
          )
        )
      );
    }

    function ProjectReposPanel() {
      const [wsInput, setWsInput] = useState("");
      const [profile, setProfile] = useState(null);
      const [repos, setRepos] = useState([]);
      const [loading, setLoading] = useState(true);
      const [saving, setSaving] = useState(false);
      const [msg, setMsg] = useState("");
      const [msgType, setMsgType] = useState("ok");

      const load = useCallback(async (ws) => {
        setLoading(true); setMsg("");
        try {
          const res = await runTool("rc_project_repos", { action: "get", workspace_dir: ws || undefined });
          setProfile(res);
          const list = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {});
          setRepos(JSON.parse(JSON.stringify(list)));
          if (!ws) setWsInput(res.workspace_dir || "");
        } catch (e) { setMsg(tRc("检索项目仓库失败：") + e.message); setMsgType("err"); }
        finally { setLoading(false); }
      }, []);
      useEffect(() => { load(""); }, [load]);

      async function saveChanges() {
        setSaving(true); setMsg("");
        try {
          const res = await runTool("rc_project_repos", { action: "save", workspace_dir: wsInput, repos });
          setProfile(res); const l1 = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {}); setRepos(JSON.parse(JSON.stringify(l1)));
          setMsg("✓ " + tRc("已保存，仅对当前项目生效（切换项目自动重新检索）"));
          setMsgType("ok");
        } catch (e) { setMsg(tRc("保存失败：") + e.message); setMsgType("err"); }
        finally { setSaving(false); }
      }
      async function resetToAuto() {
        if (!(await uiConfirm({ title: tRc("恢复自动检索"), message: tRc("将清除本项目的手动修改，恢复为按工作区自动检索的仓库信息。确定吗？"), okText: tRc("恢复") }))) return;
        setSaving(true); setMsg("");
        try {
          const res = await runTool("rc_project_repos", { action: "reset", workspace_dir: wsInput });
          setProfile(res); const l2 = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {}); setRepos(JSON.parse(JSON.stringify(l2)));
          setMsg("✓ " + tRc("已恢复自动检索"));
          setMsgType("ok");
        } catch (e) { setMsg(tRc("重置失败：") + e.message); setMsgType("err"); }
        finally { setSaving(false); }
      }
      function updRepo(idx, key, val) { setRepos(repos.map((r, i) => i === idx ? { ...r, [key]: val } : r)); }

      const sourceBadge = profile ? { discovered: tRc("自动检索"), override: tRc("手动配置 · 仅当前项目"), config: tRc("全局配置") }[profile.source] || profile.source : "";
      return h("div", { className: "rc-card" },
        h("div", { className: "rc-card-head" },
          h("div", { className: "rc-card-title" },
            h("span", { className: "rc-icon-box", style: { background: "color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 14%, transparent)" } }, h(Icon, { name: "branch", size: 15 })),
            tRc("项目仓库（按当前工作区自动检索）")),
          h("span", { className: "rc-pill", style: { background: "color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 12%, transparent)", color: "var(--dsw-alias-label-secondary)" } }, sourceBadge)
        ),
        h("div", { className: "rc-field-card", style: { display: "flex", gap: 10, alignItems: "center" } },
          h("input", { className: "rc-input", value: wsInput, placeholder: tRc("工作区目录（留空用默认工作区）"), onChange: e => setWsInput(e.target.value) }),
          h("button", { className: "rc-btn rc-btn-sm", disabled: loading, onClick: () => load(wsInput) }, h(Icon, { name: "refresh", size: 12 }), tRc("检索该项目"))
        ),
        loading ? h("div", { style: { padding: "14px 2px", fontSize: 12.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("检索中…"))
          : (repos.length === 0 ? h("div", { style: { padding: "14px 2px", fontSize: 12.5, color: T.warn } }, tRc("该工作区未发现带 git 远程的前后端仓库（pom.xml / package.json）"))
            : repos.map((r, idx) => h("div", { key: (r.id || "") + idx, className: "rc-field-card", style: { display: "grid", gridTemplateColumns: "110px 1fr", gap: "8px 12px", alignItems: "center" } },
              h("span", { className: "rc-pill", style: { background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent)", color: "var(--dsw-alias-brand-primary)", justifySelf: "start" } }, r.id),
              h("div", { style: { display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.4fr)", gap: "6px 10px" } },
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("子目录") + " (" + (r.dirName || "-") + ")"),
                h("input", { className: "rc-input", value: r.dirName || "", onChange: e => updRepo(idx, "dirName", e.target.value) }),
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("远程地址")),
                h("input", { className: "rc-input", value: r.url || "", placeholder: "ssh://git@…", onChange: e => updRepo(idx, "url", e.target.value) }),
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("默认分支")),
                h("input", { className: "rc-input", value: r.defaultBranch || "", onChange: e => updRepo(idx, "defaultBranch", e.target.value) })
              ),
              Array.isArray(r.modules) && r.modules.length ? h("div", { style: { gridColumn: "1 / -1", fontSize: 11.5, color: "var(--dsw-alias-label-tertiary)" } },
                tRc("Maven 模块 ") + r.modules.length + "：" + r.modules.map(m => m.id).join(", ")) : null
            ))),
        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12, flexWrap: "wrap" } },
          h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-tertiary)" } },
            msg || tRc("修改仅对当前项目生效并按工作区记忆；切换其他项目自动重新检索。")),
          h("div", { style: { display: "flex", gap: 10 } },
            h("button", { className: "rc-btn", disabled: saving || loading, onClick: resetToAuto }, tRc("恢复自动检索")),
            h("button", { className: "rc-btn-primary", disabled: saving || loading || repos.length === 0, onClick: saveChanges }, h(Icon, { name: "check", size: 14 }), saving ? tRc("保存中…") : tRc("保存（仅当前项目）"))
          )
        )
      );
    }

    function PolicyPanel() {
      const [policy, setPolicy] = useState(null);
      const [form, setForm] = useState({ productionBranch: "", independentBranches: "", archivePrefixes: "", minimumFreeGb: "" });
      const [loading, setLoading] = useState(true);
      const [saving, setSaving] = useState(false);
      const [msg, setMsg] = useState("");
      const [msgType, setMsgType] = useState("ok");

      const load = useCallback(async () => {
        setLoading(true);
        try {
          const res = await runTool("rc_policy_get");
          const pol = res && res.policy ? res.policy : {};
          setPolicy(pol);
          setForm({
            productionBranch: pol.productionBranch || "main",
            independentBranches: Array.isArray(pol.independentBranches) ? pol.independentBranches.join(", ") : "",
            archivePrefixes: Array.isArray(pol.archivePrefixes) ? pol.archivePrefixes.join(", ") : "archive/",
            minimumFreeGb: pol.minimumFreeGb !== undefined ? String(pol.minimumFreeGb) : "15",
          });
          setMsg("");
        } catch (e) { setMsg(tRc("读取分支策略失败：") + e.message); setMsgType("err"); }
        finally { setLoading(false); }
      }, []);
      useEffect(() => { load(); }, [load]);

      async function save() {
        const payload = {};
        const pb = form.productionBranch.trim();
        if (!pb) { setMsg(tRc("生产分支不能为空")); setMsgType("err"); return; }
        payload.productionBranch = pb;
        const splitList = (s) => s.split(/[,，]/).map(x => x.trim()).filter(Boolean);
        payload.independentBranches = splitList(form.independentBranches);
        payload.archivePrefixes = splitList(form.archivePrefixes);
        const gb = Number(form.minimumFreeGb);
        if (!Number.isInteger(gb) || gb < 1) { setMsg(tRc("最低可用空间必须是不小于 1 的整数（GB）")); setMsgType("err"); return; }
        payload.minimumFreeGb = gb;
        if (!(await uiConfirm({ title: tRc("修改分支策略"), message: tRc("保存后立即生效：生产分支决定 prod 打包允许的分支；归档前缀分支禁止打包；独立分支仅允许 test 打包。确定保存吗？"), okText: tRc("保存") }))) return;
        setSaving(true); setMsg("");
        try {
          await runTool("rc_policy_set", { policy: payload });
          setMsg("✓ " + tRc("分支策略已保存并即时生效"));
          setMsgType("ok");
          await load();
        } catch (e) { setMsg(tRc("保存失败：") + e.message); setMsgType("err"); }
        finally { setSaving(false); }
      }

      const field = (key, label, placeholder, inputMode) => h("div", { className: "rc-field-card", key: key },
        h("label", { className: "rc-label" }, label),
        h("input", { className: "rc-input", value: form[key], placeholder: placeholder || "", inputMode: inputMode, onChange: e => setForm({ ...form, [key]: e.target.value }) })
      );
      return h("div", { className: "rc-card" },
        h("div", { className: "rc-card-head" },
          h("div", { className: "rc-card-title" },
            h("span", { className: "rc-icon-box", style: { background: "color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 14%, transparent)" } }, h(Icon, { name: "shield", size: 15 })),
            tRc("分支策略（branch-policy.json）")),
          h("button", { className: "rc-btn rc-btn-sm", onClick: load, disabled: loading }, h(Icon, { name: "refresh", size: 12 }), tRc("重新读取"))
        ),
        h("div", { className: "rc-grid-fields" },
          field("productionBranch", tRc("生产基线分支（prod 打包唯一允许的分支）"), tRc("如 main 或 main-dev")),
          field("independentBranches", tRc("独立功能分支（逗号分隔，仅允许 test 打包）"), tRc("如 feat/my-feature, feat/other")),
          field("archivePrefixes", tRc("归档分支前缀（逗号分隔，禁止任何打包）"), "archive/"),
          field("minimumFreeGb", tRc("数据盘最低可用空间（GB，低于禁止新构建）"), "15", "numeric")
        ),
        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12, flexWrap: "wrap" } },
          h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-tertiary)" } },
            msg || tRc("保存后立即写入 branch-policy.json 并热更新打包服务与 Git 保护规则，无需重启。")),
          h("button", { className: "rc-btn-primary", disabled: saving || loading, onClick: save }, h(Icon, { name: "check", size: 14 }), saving ? tRc("保存中…") : tRc("保存分支策略"))
        )
      );
    }

    const GIT_LANE_COLORS = ["#4d6bfe", "#e2a03f", "#3fb950", "#d2679b", "#59b0d6", "#b083f0", "#d2694a", "#8a9aa8"];
    function buildGitRows(commits) {
      const present = new Set();
      for (const c of commits) present.add(c.hash);
      const lanes = [];
      const headCommit = commits.find(c => Array.isArray(c.refs) && c.refs.some(r => String(r).indexOf("HEAD") >= 0));
      if (headCommit) lanes.push(headCommit.hash);
      const rows = [];
      for (const commit of commits) {
        const before = lanes.slice();
        let lane = lanes.indexOf(commit.hash);
        if (lane === -1) {
          lane = lanes.indexOf(null);
          if (lane === -1) { lanes.push(null); lane = lanes.length - 1; }
        }
        const parents = Array.isArray(commit.parents) ? commit.parents : [];
        const parentLanes = [];
        if (parents.length > 0) {
          const first = lanes.indexOf(parents[0]);
          if (first !== -1 && first !== lane) { lanes[lane] = null; parentLanes.push(first); }
          else if (present.has(parents[0])) lanes[lane] = parents[0];
          else lanes[lane] = null;
        } else lanes[lane] = null;
        for (let i = 1; i < parents.length; i++) {
          const p = parents[i];
          if (!present.has(p)) continue;
          let slot = lanes.indexOf(p);
          if (slot === -1) {
            slot = lanes.indexOf(null);
            if (slot === -1) { lanes.push(p); slot = lanes.length - 1; }
            else lanes[slot] = p;
          }
          parentLanes.push(slot);
        }
        rows.push({ commit, lane, parentLanes, before, after: lanes.slice(), width: 1 });
      }
      let laneCount = 1;
      for (const r of rows) laneCount = Math.max(laneCount, r.before.length, r.after.length);
      for (const r of rows) r.width = laneCount;
      return rows;
    }

    function gitLaneSegments(row, height) {
      const middle = height / 2;
      const depth = Math.max(row.before.length, row.after.length);
      const segs = [];
      for (let lane = 0; lane < depth; lane++) {
        const above = lane < row.before.length ? row.before[lane] : null;
        const below = lane < row.after.length ? row.after[lane] : null;
        const hasTop = above !== null && above !== undefined;
        const hasBottom = below !== null && below !== undefined;
        if (!hasTop && !hasBottom) continue;
        if (hasTop === false && row.parentLanes.indexOf(lane) >= 0) continue;
        const y1 = hasTop ? 0 : middle, y2 = hasBottom ? height : middle;
        if (y1 !== y2) segs.push({ lane, y1, y2 });
      }
      return segs;
    }

    const GitGraphCell = React.memo(function GitGraphCell({ row }) {
      const height = 34, width = Math.min(Math.max(1, row.width), 7) * 14 + 8;
      const middle = height / 2;
      const x = lane => 8 + Math.min(lane, 6) * 14;
      const color = lane => GIT_LANE_COLORS[lane % GIT_LANE_COLORS.length];
      const ch = [];
      for (const seg of gitLaneSegments(row, height)) {
        ch.push(h("line", { key: "s" + seg.lane, x1: x(seg.lane), y1: seg.y1, x2: x(seg.lane), y2: seg.y2, stroke: color(seg.lane), strokeWidth: 2, strokeLinecap: "round" }));
      }
      for (const pl of row.parentLanes) {
        if (pl === row.lane) continue;
        ch.push(h("path", { key: "e" + pl, d: "M " + x(row.lane) + " " + middle + " C " + x(row.lane) + " " + height + ", " + x(pl) + " " + middle + ", " + x(pl) + " " + height, fill: "none", stroke: color(pl), strokeWidth: 2, strokeLinecap: "round" }));
      }
      ch.push(h("circle", { key: "dot", cx: x(row.lane), cy: middle, r: 3.8, fill: color(row.lane), stroke: "var(--dsw-alias-bg-base)", strokeWidth: 1.2 }));
      return h("svg", { width, height, viewBox: "0 0 " + width + " " + height, style: { display: "block", flexShrink: 0, marginLeft: 4 } }, ch);
    });

    function parseDiffLines(patch) {
      if (!patch) return [];
      const out = [];
      let oldLine = 0, newLine = 0;
      for (const raw of patch.split("\\n")) {
        if (raw.startsWith("@@")) {
          const m = /@@ -(\\d+)(?:,\\d+)? \\+(\\d+)(?:,\\d+)? @@/.exec(raw);
          if (m) { oldLine = parseInt(m[1], 10); newLine = parseInt(m[2], 10); }
          out.push({ type: "hunk", text: raw, o: "", n: "" });
        } else if (raw.startsWith("+") && !raw.startsWith("+++")) {
          out.push({ type: "add", text: raw.slice(1), o: "", n: String(newLine++) });
        } else if (raw.startsWith("-") && !raw.startsWith("---")) {
          out.push({ type: "del", text: raw.slice(1), o: String(oldLine++), n: "" });
        } else if (raw.startsWith("diff --git") || raw.startsWith("index ") || raw.startsWith("--- ") || raw.startsWith("+++ ") || raw.startsWith("new file") || raw.startsWith("deleted file") || raw.startsWith("rename ")) {
          out.push({ type: "meta", text: raw, o: "", n: "" });
        } else if (raw !== "" || out.length) {
          const t = raw.startsWith(" ") ? raw.slice(1) : raw;
          out.push({ type: "ctx", text: t, o: String(oldLine++), n: String(newLine++) });
        }
      }
      return out.slice(0, 8000);
    }

    function refBadgeStyle(ref) {
      const r = String(ref || "");
      const base = { fontSize: 10, lineHeight: "17px", padding: "0 6px", borderRadius: 5 };
      if (r.startsWith("tag:")) return { ...base, background: "color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e2a03f) 22%, transparent)", color: "var(--dsw-alias-state-warn-label, var(--dsw-alias-label-primary))" };
      if (r.includes("HEAD")) return { ...base, background: "var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary))", color: "var(--dsw-alias-label-primary-foreground)" };
      return { ...base, background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base))", color: "var(--dsw-alias-brand-primary)" };
    }

    function fmtDateShort(d) {
      if (!d) return "";
      const t = String(d);
      return t.length >= 16 ? t.slice(0, 16).replace("T", " ") : t;
    }

    let _confirmSet = null;
    function uiConfirm(opts) {
      return new Promise(resolve => {
        if (typeof _confirmSet !== "function") { resolve(false); return; }
        _confirmSet({
          title: (opts && opts.title) || tRc("请确认操作"),
          message: (opts && opts.message) || "",
          okText: (opts && opts.okText) || tRc("确认"),
          altText: (opts && opts.altText) || "",
          cancelText: (opts && opts.cancelText) || tRc("取消"),
          danger: !!(opts && opts.danger),
          resolve,
        });
      });
    }
    function ConfirmHost() {
      const [st, setSt] = React.useState(null);
      _confirmSet = setSt;
      if (!st) return null;
      const finish = (ok) => { const fn = st.resolve; setSt(null); if (fn) fn(ok); };
      return h("div", { className: "rc-git-mask", style: { zIndex: 3000 }, onClick: e => { if (e.target === e.currentTarget) finish(false); } },
        h("div", { className: "rc-git-modal", style: { width: "min(470px, 92vw)", background: "var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))", border: "1px solid var(--dsw-alias-border-l2)" } },
          h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 650, color: "var(--dsw-alias-label-primary)" } },
            h(Icon, { name: st.danger ? "shield" : "branch", size: 16 }), st.title
          ),
          h("div", { style: { margin: "12px 0 18px", fontSize: 12.5, lineHeight: 1.65, whiteSpace: "pre-wrap", wordBreak: "break-word", color: "var(--dsw-alias-label-primary)" } }, st.message),
          h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 } },
            h("button", { className: "rc-btn", onClick: () => finish(false) }, st.cancelText),
            st.altText ? h("button", { className: "rc-btn", onClick: () => { const fn = st.resolve; setSt(null); if (fn) fn("alt"); } }, st.altText) : null,
            h("button", {
              className: "rc-btn rc-btn-primary", autoFocus: true,
              style: st.danger ? { background: "var(--dsw-alias-state-error-primary)", borderColor: "transparent", color: "var(--dsw-alias-label-primary-foreground)" } : null,
              onClick: () => finish(true),
            }, st.okText)
          )
        )
      );
    }
    function GitContextMenu({ menu, onClose, actions }) {
      const ref = React.useRef(null);
      const [inCommits, setInCommits] = React.useState(null);
      React.useEffect(() => {
        if (!menu) return;
        function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) onClose(); }
        function onKey(e) { if (e.key === "Escape") onClose(); }
        function onScroll() { onClose(); }
        document.addEventListener("mousedown", onDoc);
        document.addEventListener("keydown", onKey);
        window.addEventListener("blur", onClose);
        return () => {
          document.removeEventListener("mousedown", onDoc);
          document.removeEventListener("keydown", onKey);
          window.removeEventListener("blur", onClose);
        };
      }, [menu]);
      if (!menu) return null;
      const vw = (typeof window !== "undefined" && window.innerWidth) || 1280;
      const vh = (typeof window !== "undefined" && window.innerHeight) || 800;
      const menuW = menu.kind === "branch" ? 264 : 232;
      const left = Math.max(8, Math.min(menu.x || 0, vw - menuW - 12));
      const top = Math.max(8, Math.min(menu.y || 0, vh - 430));
      return h("div", { ref, className: "rc-git-ctx", style: { left, top, width: menuW } },
        h("div", { className: "rc-git-ctx-head" },
          h(Icon, { name: menu.kind === "branch" ? "branch" : menu.kind === "tag" ? "star" : "git", size: 13 }),
          h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, menu.title)
        ),
        menu.subtitle && h("div", { className: "rc-git-ctx-sub" }, menu.subtitle),
        h("div", { className: "rc-git-ctx-list rc-scroll" },
          menu.items.map((it, idx) => {
            if (it === "-" || it.sep) return h("div", { key: "sep" + idx, className: "rc-git-ctx-sep" });
            if (it.header) return h("div", { key: "h" + idx, className: "rc-git-ctx-group" }, it.header);
            return h("button", {
              key: idx, type: "button", className: "rc-git-ctx-item" + (it.danger ? " rc-git-ctx-danger" : ""),
              disabled: !!it.disabled, title: it.hint || it.label,
              onClick: () => { onClose(); it.run(actions); },
            },
              h("span", { className: "rc-git-ctx-icon" }, it.icon ? h(Icon, { name: it.icon, size: 13 }) : h("span", { style: { width: 13, display: "inline-block" } })),
              h("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, it.label),
              it.badge ? h("span", { className: "rc-git-ctx-badge" }, it.badge) : null
            );
          })
        )
      );
    }

    function buildBranchMenuItems(kind, b, env) {
      const { curBranch, openModal, doAction, doPullBranch, doSyncBranch, showBranchCommits, setScopeMode, setSelBranch, brLocalNames = [] } = env;
      const name = b.name;
      const remotePrefix = (name.match(/^[^/]+/) || ["origin"])[0];
      const localName = kind === "remote" ? name.replace(/^[^/]+\\//, "") : name;
      const remoteShort = localName;
      const isCur = kind === "local" && (b.head || name === curBranch);
      const items = [];
      items.push({ label: (kind === "local" ? tRc("本地分支：") : kind === "remote" ? tRc("远程分支：") : tRc("标签：")) + name, icon: kind === "local" ? "branch" : "star", disabled: true, run: () => {} });

      if (kind === "tag") {
        items.push({ label: tRc("查看此标签提交"), icon: "git", run: () => { setSelBranch(name); setScopeMode("branch"); } });
        items.push({ label: tRc("基于此标签新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: name, checkoutNow: true, track: false }) });
        items.push({ sep: true });
        items.push({ label: tRc("删除本地标签 ") + name, icon: "x", danger: true, run: async () => { if (await uiConfirm({ title: tRc("删除本地标签"), message: tRc("确认删除本地标签 ") + name + tRc("？（不影响远程标签）"), danger: true, okText: tRc("删除") })) doAction("tagDelete", { name, confirm: true }, tRc("删除标签")); } });
        return items;
      }

      if (kind === "local") {
        const cmpRef = b.compareRef || b.upstream || ("origin/" + name);
        items.push({ label: tRc("更新合并此分支与同名远程 ") + cmpRef + (isCur ? tRc("（当前分支更新工作区）") : tRc("（不切换当前分支）")), icon: "refresh", badge: b.behind ? ("↓" + b.behind) : tRc("已最新"), run: () => doSyncBranch(name) });
        items.push({ label: tRc("推送此分支到远程 ") + cmpRef, icon: "rocket", badge: b.ahead ? ("↑" + b.ahead) : "", run: async () => {
          if (await uiConfirm({ title: tRc("推送分支到远程"), message: tRc("将本地分支 ") + name + tRc(" 推送到 ") + cmpRef + "？" + (b.ahead ? tRc("\\n将推送 ") + b.ahead + tRc(" 个未推送提交。") : ""), okText: tRc("确认推送") })) doAction("push", { remote: cmpRef.split("/")[0], branch: name, setUpstream: true, confirm: true }, tRc("推送分支"));
        } });
        items.push({ label: tRc("自定义推送选项…（改目标分支名 / 安全强推）"), icon: "rocket", run: () => openModal("push", { remote: "origin", branch: name, dstBranch: name, setUpstream: true, force: false }) });
        items.push({ sep: true });
        if (!isCur) {
          items.push({ label: tRc("检出此分支（切换当前分支到 ") + name + "）", icon: "check", run: async () => {
            if (await uiConfirm({ title: tRc("检出分支"), message: tRc("切换到分支 ") + name + tRc("？\\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）"), okText: tRc("检出") })) doAction("checkout", { branch: name }, tRc("检出分支"));
          } });
        } else {
          items.push({ label: tRc("当前已检出的分支"), icon: "check", disabled: true, run: () => {} });
        }
        items.push({ label: tRc("查看此分支相对 ") + cmpRef + tRc(" 多出的未推送提交"), icon: "git", run: () => showBranchCommits(name, cmpRef) });
        items.push({ sep: true });
        items.push({ header: tRc("合并与变基（作用于当前分支 ") + (curBranch || "") + tRc("，与「更新此分支」不同）") });
        if (!isCur) {
          items.push({ label: tRc("直接合并本地 ") + name + tRc(" 到当前分支（Merge）"), icon: "merge", run: () => openModal("merge", { branch: name, ffOnly: false, noFf: false, allowDir: false }) });
          items.push({ label: tRc("当前分支变基到此分支（Rebase onto ") + name + "）", icon: "branch", run: () => openModal("rebase", { onto: name }) });
        }
        items.push({ label: tRc("基于此分支新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: name, checkoutNow: true, track: false }) });
        items.push({ label: tRc("重命名此分支…"), icon: "edit", disabled: isCur, run: () => openModal("renameBranch", { oldName: name, name: name }) });
        if (!isCur) {
          items.push({ sep: true });
          items.push({ label: tRc("删除本地分支（安全 -d）…"), icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: tRc("删除本地分支"), message: tRc("确认删除本地分支 ") + name + tRc("（未合并的分支 git 会拒绝）？"), danger: true, okText: tRc("删除分支") })) doAction("branchDelete", { name, force: false, confirm: true }, tRc("删除分支"));
          } });
          items.push({ label: tRc("强制删除本地分支（-D）…"), icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: tRc("强制删除分支"), message: tRc("强制删除分支 ") + name + tRc(" 可能会丢失未合并的提交！确认？"), danger: true, okText: tRc("强制删除") })) doAction("branchDelete", { name, force: true, confirm: true }, tRc("强制删除分支"));
          } });
        }
      } else {
        const localExists = brLocalNames.includes(localName);
        items.push({ label: tRc("抓取此远程分支最新提交（git fetch ") + name + "）", icon: "refresh", run: () => doPullBranch(name) });
        if (localExists) {
          items.push({ label: tRc("更新合并本地同名分支 ") + localName + tRc(" 与 ") + name + tRc("（不切换分支）"), icon: "refresh", run: () => doSyncBranch(localName) });
        }
        items.push({ label: tRc("推送当前分支到此远程分支 ") + name + "…", icon: "rocket", run: () => openModal("push", { remote: remotePrefix, branch: curBranch || "main-dev", dstBranch: remoteShort, setUpstream: false, force: false }) });
        items.push({ sep: true });
        items.push({ label: tRc("检出为本地分支并跟踪（会切换分支）…"), icon: "check", run: () => openModal("newBranch", { name: localName, startPoint: name, checkoutNow: true, track: true }) });
        items.push({ sep: true });
        items.push({ header: tRc("合并与变基到当前分支 ") + (curBranch || "") });
        items.push({ label: tRc("合并到当前分支（Merge ") + name + "）", icon: "merge", run: () => openModal("merge", { branch: name, ffOnly: false, noFf: false, allowDir: false }) });
        items.push({ label: tRc("当前分支变基到此分支（Rebase onto ") + name + "）", icon: "branch", run: () => openModal("rebase", { onto: name }) });
        if (remoteShort !== "main-dev" && remoteShort !== "master") {
          items.push({ sep: true });
          items.push({ label: tRc("删除远程分支 ") + name + "…", icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: tRc("删除远程分支"), message: tRc("确认从远程删除分支 ") + name + tRc("？\\n会执行 git push ") + remotePrefix + " --delete " + remoteShort + tRc("，协作者也会受影响！"), danger: true, okText: tRc("删除远程分支") })) doAction("deleteRemoteBranch", { remote: remotePrefix, branch: remoteShort, confirm: true }, tRc("删除远程分支"));
          } });
        } else {
          items.push({ label: tRc("删除远程分支（基线分支受保护）"), icon: "shield", disabled: true, run: () => {} });
        }
      }
      return items;
    }
    function buildCommitMenuItems(c, env) {
      const { curBranch, openModal, doAction, setScopeMode, setSelBranch } = env;
      return [
        { label: c.shortHash + " · " + String(c.subject || "").slice(0, 36) },
        { label: tRc("优选到当前分支（Cherry-pick）"), icon: "git", run: () => openModal("cherryPick", { hash: c.hash, hashes: [c.hash], fromTest: curBranch === "feat-integration-test" }) },
        { label: tRc("回退此提交（Revert，生成反向提交）"), icon: "refresh", run: () => openModal("revert", { hash: c.hash }) },
        { sep: true },
        { label: tRc("重置当前分支到此提交…"), icon: "branch", run: () => openModal("reset", { hash: c.hash, mode: "mixed" }) },
        { label: tRc("基于此提交新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: c.hash, checkoutNow: true, track: false }) },
        { label: tRc("在此提交上创建标签…"), icon: "star", run: () => openModal("tag", { name: "", message: "", hash: c.hash }) },
        { sep: true },
        { label: tRc("复制提交哈希 ") + c.shortHash, icon: "edit", run: () => { try { if (navigator.clipboard) navigator.clipboard.writeText(c.hash); } catch (_) {} } },
      ];
    }

    function GitPanel({ workspaceDir, effective, setBanner }) {
      const [repoMode, setRepoMode] = useState("backend");
      const [customRepo, setCustomRepo] = useState("");
      const [customDraft, setCustomDraft] = useState("");
      const [sum, setSum] = useState(null);
      const [br, setBr] = useState({ local: [], remote: [], tags: [] });
      const [commits, setCommits] = useState([]);
      const [hasMore, setHasMore] = useState(false);
      const [loading, setLoading] = useState(false);
      const [treeFilter, setTreeFilter] = useState("");
      const [openSecs, setOpenSecs] = useState({ local: true, remote: true, tags: false });
      const [selBranch, setSelBranch] = useState("");
      const [scopeMode, setScopeMode] = useState("current");
      const [fText, setFText] = useState("");
      const [fAuthor, setFAuthor] = useState("");
      const [fSince, setFSince] = useState("");
      const [fUntil, setFUntil] = useState("");
      const [fPath, setFPath] = useState("");
      const [skip, setSkip] = useState(0);
      const [selHash, setSelHash] = useState("");
      const [detail, setDetail] = useState(null);
      const [activeFile, setActiveFile] = useState("");
      const [patch, setPatch] = useState("");
      const [fileMeta, setFileMeta] = useState({ untracked: false, staged: false });
      const [diffErr, setDiffErr] = useState("");
      const [modal, setModal] = useState(null);
      const [mForm, setMForm] = useState({});
      const [busy, setBusy] = useState("");
      const [drawerOpen, setDrawerOpen] = useState(false);
      const [stashList, setStashList] = useState([]);
      const [msg, setMsg] = useState("");
      const [amend, setAmend] = useState(false);
      const [commitPush, setCommitPush] = useState(false);
      const [selPaths, setSelPaths] = useState({});
      const [branchActionRef, setBranchActionRef] = useState(null);
      const [ctxMenu, setCtxMenu] = useState(null);
      const [incomingInfo, setIncomingInfo] = useState(null);
      function openBranchMenu(e, kind, b) {
        e.preventDefault(); e.stopPropagation();
        setBranchActionRef({ ...b, kind });
        const env = getMenuEnv();
        setCtxMenu({ kind, title: b.name, subtitle: (b.shortHash ? b.shortHash + " · " : "") + (b.subject || ""), x: e.clientX, y: e.clientY, items: buildBranchMenuItems(kind, b, env) });
      }
      function openCommitMenu(e, c) {
        e.preventDefault(); e.stopPropagation();
        setCtxMenu({ kind: "commit", title: c.shortHash, subtitle: c.subject, x: e.clientX, y: e.clientY, items: buildCommitMenuItems(c, getMenuEnv()) });
      }
      function getMenuEnv() {
        return {
          curBranch: (sum && sum.branch) || "", defaultBranch: (effective && effective.defaultBranch) || "main-dev",
          openModal, doAction, doPullBranch, doSyncBranch, showBranchCommits,
          setScopeMode, setSelBranch, brLocalNames: (br.local || []).map(x => x.name),
        };
      }
      async function computeBranchVsRemote(localBranch, remoteRef) {
        const [a, b] = await Promise.all([
          callGit("branchIncoming", { branch: localBranch, base: remoteRef }),
          callGit("branchIncoming", { branch: remoteRef, base: localBranch }),
        ]);
        return { ahead: a ? (a.count || 0) : 0, behind: b ? (b.count || 0) : 0 };
      }

      async function doPullBranch(targetBranch) {
        const curBr = (sum && sum.branch) || "";
        const raw = String(targetBranch || curBr).trim();
        const slashIdx = raw.indexOf("/");
        const looksRemote = slashIdx !== -1 && (br.remote || []).some(r => r.name === raw);
        const remoteName = looksRemote ? raw.slice(0, slashIdx) : "origin";
        const remoteShort = looksRemote ? raw.slice(slashIdx + 1) : raw;
        const localName = looksRemote ? remoteShort : raw;
        const localExists = !looksRemote || (br.local || []).some(l => l.name === remoteShort);

        if (!localExists) {
          setBusy(tRc("抓取远程分支 ") + remoteName + "/" + remoteShort);
          try {
            await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort });
            setBanner({ type: "ok", text: tRc("已抓取远程分支 ") + remoteName + "/" + remoteShort + tRc(" 最新提交（本地没有同名分支，未切换分支）。如需修改可右键「检出为本地分支并跟踪」。") });
            await refreshAll();
          } catch (e) {
            setBanner({ type: "err", text: tRc("抓取远程分支失败：") + e.message });
          } finally { setBusy(""); }
          return;
        }

        const remoteRef = remoteName + "/" + remoteShort;
        const isCurrent = localName === curBr;
        setBusy(tRc("更新分支 ") + localName + tRc(" 到 ") + remoteRef);
        try {
          await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort });
          const { ahead, behind } = await computeBranchVsRemote(localName, remoteRef);

          if (behind === 0) {
            setBanner({ type: "ok", text: tRc("分支 ") + localName + tRc(" 已是其远程对应分支 ") + remoteRef + tRc(" 的最新状态（无需更新）。") + (ahead > 0 ? (tRc("\\n提示：该分支本地还有 ") + ahead + tRc(" 个提交未推送到远程（可右键「推送此分支到远程」）。")) : "") + tRc("\\n当前检出分支保持为 ") + curBr });
            await refreshAll();
            return;
          }

          if (!isCurrent) {
            if (ahead === 0) {
              await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/heads/" + localName });
              setBanner({ type: "ok", text: tRc("已将分支「") + localName + tRc("」更新到远程对应分支 ") + remoteRef + tRc(" 最新（拉入 ") + behind + tRc(" 个提交）✓\\n未切换分支：当前仍在 ") + curBr + tRc("，工作区文件未改动。") });
              await refreshAll();
            } else {
              const choice = await uiConfirm({
                title: tRc("分支「") + localName + tRc("」与其远程已分叉"),
                message: tRc("对比对象是该分支自身的远程对应分支（不是当前分支）：\\n• 本地分支 ") + localName + tRc(" 有 ") + ahead + tRc(" 个未推送提交\\n• 远程 ") + remoteRef + tRc(" 有 ") + behind + tRc(" 个新提交\\n\\n选择「以远程为准更新」会把本地分支 ") + localName + tRc(" 重置指向远程最新（覆盖本地未推送提交）；选择「取消」则不改动任何分支。当前分支 ") + curBr + tRc(" 始终保持不变。"),
                okText: tRc("以远程为准更新此分支"),
                cancelText: tRc("取消更新"),
                danger: true,
              });
              if (choice === true) {
                const confirm2 = await uiConfirm({
                  title: tRc("确认覆盖本地分支 ") + localName,
                  message: tRc("再次确认：本地分支 ") + localName + tRc(" 上未推送的 ") + ahead + tRc(" 个提交将不在该分支上保留（git reflog 仍可找回），覆盖为 ") + remoteRef + tRc(" 最新。确认执行？"),
                  okText: tRc("确认覆盖"), danger: true,
                });
                if (!confirm2) { setBanner({ type: "warn", text: tRc("已取消更新，分支 ") + localName + tRc(" 保持原样。") }); return; }
                await callGit("fetch", { branch: "+refs/heads/" + remoteShort + ":refs/heads/" + localName });
                setBanner({ type: "ok", text: tRc("已将本地分支 ") + localName + tRc(" 更新对齐到 ") + remoteRef + tRc("（当前分支仍为 ") + curBr + "）" });
                await refreshAll();
              } else {
                setBanner({ type: "warn", text: tRc("已取消更新：分支 ") + localName + tRc(" 与当前分支 ") + curBr + tRc(" 均未改动。") });
              }
            }
          } else {
            if (ahead === 0) {
              await callGit("pull", { remote: remoteName, branch: remoteShort, mode: "ff-only" });
              setBanner({ type: "ok", text: tRc("当前分支 ") + localName + tRc(" 已快进到其远程对应分支 ") + remoteRef + tRc(" 最新（更新 ") + behind + tRc(" 个提交）✓") });
            } else {
              const choice = await uiConfirm({
                title: tRc("当前分支 ") + localName + tRc(" 与 ") + remoteRef + tRc(" 分叉"),
                message: tRc("本地有 ") + ahead + tRc(" 个未推送提交，远程对应分支 ") + remoteRef + tRc(" 有 ") + behind + tRc(" 个新提交，无法直接快进。\\n请选择合并方式（只涉及当前分支与 ") + remoteRef + "）：",
                okText: tRc("Merge 合并远程更新"), altText: tRc("Rebase 变基到远程"), cancelText: tRc("取消"),
              });
              if (!choice) { setBanner({ type: "warn", text: tRc("已取消更新，仓库保持原样。") }); return; }
              const mode = choice === "alt" ? "rebase" : "merge";
              await callGit("pull", { remote: remoteName, branch: remoteShort, mode });
              setBanner({ type: "ok", text: tRc("当前分支 ") + localName + tRc(" 已通过 ") + (mode === "merge" ? "Merge" : "Rebase") + tRc(" 更新到远程最新 ✓") });
            }
            await refreshAll();
          }
        } catch (err) {
          setBanner({ type: "err", text: tRc("更新分支「") + localName + tRc("」失败：") + String(err && err.message || err) + tRc("\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）") });
        } finally { setBusy(""); }
      }
      async function doSyncBranch(branchName) {
        const curBr = (sum && sum.branch) || "";
        const localNames = (br.local || []).map(x => x.name);
        let target = String(branchName || "").trim();
        if (!target) return;
        const looksRemote = (br.remote || []).some(r => r.name === target);
        if (looksRemote) {
          const remoteShort = target.slice(target.indexOf("/") + 1);
          if (localNames.includes(remoteShort)) target = remoteShort;
          else {
            setBusy(tRc("抓取远程分支 ") + target);
            try {
              await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + target });
              setBanner({ type: "ok", text: tRc("已抓取远程分支 ") + target + tRc(" 最新提交（本地无同名分支，未切换分支）。") });
              await refreshAll();
            } catch (e) { setBanner({ type: "err", text: tRc("抓取远程分支失败：") + e.message }); }
            finally { setBusy(""); }
            return;
          }
        }
        if (!localNames.includes(target) && target !== curBr) {
          return doPullBranch(target);
        }
        setBusy(tRc("更新合并分支 ") + target + tRc("（不切换当前分支）"));
        try {
          const r = await callGit("syncBranch", { branch: target, mode: "merge" });
          if (r && r.conflicted) setBanner({ type: "warn", text: tRc("分支 ") + target + tRc(" 与它的远程对应分支 ") + (r.remoteRef || "") + tRc(" 合并时发生冲突，已自动中止该分支合并并保持原样；当前分支 ") + curBr + tRc(" 未切换。") });
          else if (r && r.upToDate) setBanner({ type: "ok", text: tRc("分支 ") + target + tRc(" 已是最新（与 ") + (r.remoteRef || "") + tRc(" 一致）") + (r.inCurrent ? tRc("，当前分支工作区无需更新。") : tRc("；当前分支仍为 ") + curBr + "。") });
          else setBanner({ type: "ok", text: tRc("分支 ") + target + tRc(" 已与同名远程分支 ") + (r.remoteRef || "") + tRc(" 更新合并成功 ✓") + (r.inCurrent ? tRc("（当前分支工作区已更新）") : tRc("（未切换当前分支 ") + curBr + tRc("，工作区未受影响）")) });
          await refreshAll();
        } catch (err) {
          const msg = String(err && err.message || err);
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：该操作需要重启一次 DSH 让最新后端动作生效）") : "";
          setBanner({ type: "err", text: tRc("更新合并分支 ") + target + tRc(" 失败：") + msg + needRestart });
        } finally { setBusy(""); }
      }

      async function doSyncAllBranches() {
        const ok = await uiConfirm({
          title: tRc("更新合并所有本地分支（各自同名远程分支）"),
          message: tRc("将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\\n\\n• 各分支独立处理，不会互相合并\\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\\n• 有冲突的分支会自动中止并跳过，其它分支继续\\n\\n确认开始批量更新合并？"),
          okText: tRc("开始更新合并"),
          cancelText: tRc("取消"),
        });
        if (!ok) return;
        setBusy(tRc("更新合并全部本地分支"));
        try {
          const r = await callGit("syncAllBranches", { confirm: true });
          const lines = (r.results || []).map(x => "• " + x.branch + " [" + (x.status === "merged" ? tRc("已合并") : x.status === "up-to-date" ? tRc("已最新") : x.status === "conflicted" ? tRc("合并冲突已跳过") : x.status === "dirty-skipped" ? tRc("有未提交改动已跳过") : x.status === "no-remote" ? tRc("无远程分支") : tRc("失败")) + "] " + (x.detail || ""));
          setBanner({ type: (r.failed || r.conflicted || r.skipped) ? "warn" : "ok", text: tRc("全部同名分支更新合并完成：共 ") + r.total + tRc(" 个，已合并 ") + r.merged + tRc("，已最新 ") + r.upToDate + tRc("，冲突跳过 ") + r.conflicted + tRc("，其它跳过 ") + r.skipped + tRc("，失败 ") + r.failed + "\\n" + lines.join("\\n") });
          await refreshAll();
        } catch (err) {
          const msg = String(err && err.message || err);
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：该操作需要重启一次 DSH 让最新后端动作生效）") : "";
          setBanner({ type: "err", text: tRc("更新合并全部本地分支失败：") + msg + needRestart });
        } finally { setBusy(""); }
      }

      async function showBranchCommits(bName, baseRef) {
        try {
          const r = await callGit("branchIncoming", { branch: bName, base: baseRef || "HEAD" });
          setIncomingInfo(r);
        } catch (e) { setBanner({ type: "err", text: tRc("读取领先提交失败：") + e.message }); }
      }

      const baseArgs = useCallback(() => {
        if (repoMode === "custom") return { repo_path: customRepo };
        const ws = (workspaceDir || (effective && effective.workspaceDir) || "").trim();
        if (ws) return { repo_id: repoMode, workspace_dir: ws };
        const dir = repoMode === "backend" ? (effective && effective.backendDirName) || "data-platform-server" : (effective && effective.frontendDirName) || "data-platform-ui-admin";
        return { repo_path: dir };
      }, [repoMode, workspaceDir, effective, customRepo]);

      async function callGit(action, payload = {}) {
        const r = await fetch("/dsh-release-center/api/git", {
          method: "POST", headers: { "Content-Type": "application/json", "x-requested-with": "release-center" }, credentials: "same-origin",
          body: JSON.stringify({ action, payload: { ...baseArgs(), ...payload } }),
        });
        const j = await r.json();
        if (!j.ok) throw new Error(typeof j.error === "string" ? j.error : JSON.stringify(j.error));
        return j.data;
      }

      const loadGraph = useCallback(async (append = false) => {
        const nextSkip = append ? skip + 80 : 0;
        const p = { limit: 80, skip: nextSkip };
        if (scopeMode === "all") p.all_branches = true;
        else if (scopeMode === "branch" && selBranch) p.rev = selBranch;
        if (fText.trim()) p.text = fText.trim();
        if (fAuthor) p.author = fAuthor;
        if (fSince) p.since = fSince;
        if (fUntil) p.until = fUntil;
        if (fPath.trim()) p.path = fPath.trim();
        const res = await callGit("log", p);
        setCommits(prev => append ? [...prev, ...res.commits] : res.commits);
        setHasMore(!!res.hasMore);
        setSkip(nextSkip);
      }, [baseArgs, scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath, skip]);

      const refreshAll = useCallback(async () => {
        setLoading(true);
        try {
          const [s, b] = await Promise.all([callGit("summary"), callGit("branches")]);
          setSum(s);
          const remotes = (b.remote || []).map(r => r.name);
          const localList = (b.local || []).slice();
          await Promise.all(localList.map(async lb => {
            let remoteRef = lb.upstream || ("origin/" + lb.name);
            if (!lb.upstream) {
              const found = remotes.find(r => r === "origin/" + lb.name) || remotes.find(r => r.endsWith("/" + lb.name));
              if (found) remoteRef = found;
            }
            lb.compareRef = remoteRef;
            try {
              const [lAhead, lBehind] = await Promise.all([
                callGit("branchIncoming", { branch: lb.name, base: remoteRef }),
                callGit("branchIncoming", { branch: remoteRef, base: lb.name }),
              ]);
              lb.ahead = lAhead ? (lAhead.count || 0) : 0;
              lb.behind = lBehind ? (lBehind.count || 0) : 0;
            } catch (_) { lb.ahead = 0; lb.behind = 0; }
          }));
          b.local = localList;
          setBr(b);
          if (!selBranch && s.branch) setSelBranch(s.branch);
          await loadGraph(false);
          setBranchActionRef(null);
        } catch (e) {
          setBanner({ type: "err", text: tRc("Git 读取失败：") + e.message });
        } finally { setLoading(false); }
      }, [baseArgs, scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath, skip]);

      useEffect(() => { setCommits([]); setSelHash(""); setDetail(null); setPatch(""); setActiveFile(""); refreshAll(); }, [repoMode, customRepo]);
      useEffect(() => { const t = setTimeout(() => { loadGraph(false).catch(e => setBanner({ type: "err", text: e.message })); }, 280); return () => clearTimeout(t); }, [scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath]);

      const authors = useMemo(() => {
        const seen = []; for (const c of commits) if (c.author && !seen.includes(c.author)) seen.push(c.author);
        return seen;
      }, [commits]);

      const graphRows = useMemo(() => buildGitRows(commits), [commits]);
      const diffLines = useMemo(() => parseDiffLines(patch), [patch]);

      async function selectCommit(c) {
        setSelHash(c.hash); setFileMeta({ untracked: false, staged: false }); setDiffErr("");
        try {
          const d = await callGit("commitDetail", { hash: c.hash });
          setDetail(d);
          if (d.files && d.files.length) {
            const fp = d.files[0].path;
            setActiveFile(fp);
            const df = await callGit("diff", { hash: c.hash, path: fp });
            setPatch(df.patch || "");
          } else { setActiveFile(""); setPatch(""); }
        } catch (e) { setDiffErr(e.message); setDetail(null); }
      }

      async function openChangeFile(f, groupType) {
        setFileMeta({ untracked: groupType === "untracked", staged: groupType === "staged" });
        setActiveFile(f.path); setDetail(null); setDiffErr("");
        try {
          const df = await callGit("diff", { path: f.path, untracked: groupType === "untracked", staged: groupType === "staged" });
          setPatch(df.patch || "");
        } catch (e) { setDiffErr(e.message); }
      }

      async function doAction(action, payload = {}, label = "", opts = {}) {
        setBusy(label || action);
        try {
          const r = await callGit(action, payload);
          if (r && r.conflicted) {
            setBanner({ type: "warn", text: (label || tRc("Git 操作")) + tRc(" 产生了合并冲突，请在「本地变更」中解决冲突后提交，或点击工具栏中止本次操作。") });
          } else if (!opts.silent) {
            setBanner({ type: "ok", text: (label || tRc("Git 操作完成")) + tRc(" 成功 ✓") + (r && r.output ? "\\n" + String(r.output).slice(0, 800) : "") });
          }
          await refreshAll();
          return r;
        } catch (e) {
          const msg = String(e.message || e);
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：新操作需要重启一次 DSH 使最新后端动作生效）") : "";
          setBanner({ type: "err", text: (label || tRc("Git 操作失败")) + "：" + msg + needRestart });
          return null;
        } finally { setBusy(""); }
      }

      function openModal(kind, init) {
        setMForm(init || {});
        if (kind === "stash") callGit("stashList").then(r => setStashList(r.stashes || [])).catch(() => {});
        setModal({ kind });
      }

      async function submitModal() {
        if (!modal) return;
        const k = modal.kind, f = mForm;
        let r = null;
        if (k === "newBranch") {
          if (!f.name || !f.name.trim()) return setBanner({ type: "warn", text: tRc("请填写分支名") });
          if (f.checkoutNow !== false) r = await doAction("checkout", { branch: f.name.trim(), create: true, startPoint: f.startPoint || "", track: !!f.track }, tRc("创建并切换分支"));
          else r = await doAction("branchCreate", { name: f.name.trim(), startPoint: f.startPoint || "" }, tRc("创建分支"));
        } else if (k === "tag") {
          if (!f.name) return setBanner({ type: "warn", text: tRc("请填写标签名") });
          r = await doAction("tagCreate", { name: f.name.trim(), message: f.message || "", hash: f.hash || "" }, tRc("创建标签"));
        } else if (k === "merge") {
          if (!f.branch) return setBanner({ type: "warn", text: tRc("请选择要合入的来源分支") });
          r = await doAction("merge", { branch: f.branch, ffOnly: !!f.ffOnly, noFf: !!f.noFf, allow_direction_override: !!f.allowDir }, tRc("合并分支"));
        } else if (k === "rebase") {
          if (!f.onto) return setBanner({ type: "warn", text: tRc("请填写变基目标分支/基点") });
          r = await doAction("rebase", { onto: f.onto.trim() }, tRc("变基 Rebase"));
        } else if (k === "renameBranch") {
          if (!f.name || !f.name.trim()) return setBanner({ type: "warn", text: tRc("请填写新的分支名称") });
          if (f.newName === f.oldName) { setModal(null); return; }
          r = await doAction("branchRename", { oldName: f.oldName || "", name: f.name.trim() }, tRc("重命名分支"));
        } else if (k === "pullBranch") {
          await doPullBranch(f.branch);
          r = true;
        } else if (k === "push") {
          if (await uiConfirm({ title: tRc("推送到远程"), message: tRc("确认推送以下分支到远程？\\n远程仓库：") + (f.remote || "origin") + tRc("\\n本地分支：") + (f.branch || (sum && sum.branch) || tRc("当前分支")) + tRc("\\n目标远程分支：") + (f.dstBranch || f.branch || (sum && sum.branch) || ""), okText: tRc("确认推送") })) {
            const spec = (f.dstBranch && f.dstBranch !== f.branch) ? ((f.branch || "") + ":" + f.dstBranch) : (f.branch || "");
            r = await doAction("push", { remote: f.remote || "origin", branch: spec, setUpstream: !!f.setUpstream, force: !!f.force, confirm: true }, tRc("推送 Push"));
          }
        } else if (k === "pull") {
          r = await doAction("pull", { mode: f.mode || "ff-only" }, tRc("拉取 Pull"));
        } else if (k === "reset") {
          if (!f.hash) return;
          if (f.mode === "hard" && !(await uiConfirm({ title: tRc("硬重置确认"), message: tRc("硬重置 --hard 会丢弃当前未提交的工作区改动！确认继续？"), danger: true, okText: tRc("继续硬重置") }))) return;
          r = await doAction("reset", { hash: f.hash, mode: f.mode || "mixed", confirm: true }, tRc("重置 Reset"));
        } else if (k === "cherryPick") {
          const hashes = f.hashes || [f.hash];
          if (!(await uiConfirm({ title: tRc("Cherry-pick 确认"), message: tRc("确认将 ") + hashes.length + tRc(" 个提交优选到当前分支（") + (sum && sum.branch || "") + tRc("）？\\n注意：请遵守团队分支合并规范。"), okText: tRc("确认优选") }))) return;
          r = await doAction("cherryPick", { hashes, confirm: true, allow_branch_rule: !!f.allowRule, from_test_branch: !!f.fromTest }, tRc("优选 Cherry-pick"));
        } else if (k === "revert") {
          if (!(await uiConfirm({ title: tRc("Revert 回退确认"), message: tRc("确认生成反向提交以回退 ") + String(f.hash).slice(0, 8) + "？", okText: tRc("确认回退") }))) return;
          r = await doAction("revert", { hash: f.hash }, tRc("回退 Revert"));
        }
        if (r || (["push", "reset", "cherryPick", "revert", "renameBranch"].includes(k) && !r)) {
          if (r || (k !== "push" && k !== "pullBranch")) setModal(null);
        }
      }

      async function doCommit() {
        const paths = Object.keys(selPaths).filter(p => selPaths[p]);
        if (!msg.trim()) { setBanner({ type: "warn", text: tRc("请填写提交说明") }); return; }
        const curBr = sum ? sum.branch : "";
        let allowRule = false;
        if (curBr === "feat-integration-test") {
          allowRule = await uiConfirm({ title: tRc("测试集成分支提交确认"), message: tRc("当前在测试集成分支 feat-integration-test（按团队分支规范禁止直接提交）。确认这是你明确要求的临时提交吗？"), danger: true, okText: tRc("确认临时提交") });
          if (!allowRule) return;
        }
        const payload = { message: msg, paths, amend, push: commitPush, allow_branch_rule: allowRule };
        if (commitPush) {
          if (!(await uiConfirm({ title: tRc("提交并推送确认"), message: tRc("确认提交后立即推送分支 ") + curBr + tRc(" 到远程？"), okText: tRc("提交并推送") }))) return;
          payload.confirm = true;
        }
        const r = await doAction("commit", payload, commitPush ? tRc("提交并推送") : tRc("提交"));
        if (r) { setMsg(""); setAmend(false); setCommitPush(false); setSelPaths({}); }
      }

      async function openChanges() {
        try { const s = await callGit("summary"); setSum(s); setSelPaths({}); } catch (e) { setBanner({ type: "err", text: e.message }); }
        setDrawerOpen(true);
      }

      const allChangeCount = sum ? (sum.changes.staged.length + sum.changes.unstaged.length + sum.changes.untracked.length + sum.changes.conflicted.length) : 0;

      function renderBranchGroup(list, kind) {
        const tf = treeFilter.trim().toLowerCase();
        const rows = list.filter(b => !tf || b.name.toLowerCase().includes(tf));
        const groups = new Map();
        for (const b of rows) {
          const parts = b.name.split("/");
          const prefix = parts.length > 1 ? parts[0] : (kind === "remote" ? "origin" : tRc("(顶层)"));
          if (!groups.has(prefix)) groups.set(prefix, []);
          groups.get(prefix).push(b);
        }
        const keys = [...groups.keys()].sort();
        const out = [];
        for (const gk of keys) {
          const items = groups.get(gk);
          if (items.length >= 4) out.push(h("div", { key: kind + gk, className: "rc-git-tree-group" }, gk + " (" + items.length + ")"));
          for (const b of items) {
            const isLocal = kind === "local";
            const activeInTree = branchActionRef && branchActionRef.kind === kind && branchActionRef.name === b.name;
            const isCur = isLocal && (b.head || b.name === (sum && sum.branch));
            out.push(h("div", {
              key: kind + b.name, className: "rc-git-tree-row" + (activeInTree ? " rc-git-tree-row-on" : ""),
              title: b.name + (b.shortHash ? " · " + b.shortHash : "") + (b.subject ? "\\n" + b.subject : "") + tRc("\\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单"),
              onClick: () => { setSelBranch(b.name); setScopeMode("branch"); setBranchActionRef({ ...b, kind }); if (kind !== "tag") doSyncBranch(b.name); },
              onContextMenu: e => openBranchMenu(e, kind, b),
            },
              h("div", { className: "rc-git-row-label" },
                h(Icon, { name: kind === "tag" ? "star" : "branch", size: 12 }),
                h("span", { className: "rc-git-row-name" }, b.name),
                isCur ? h("span", { className: "rc-git-cur-dot", title: tRc("当前检出分支") }, "●") : null
              ),
              h("div", { className: "rc-git-row-right" },
                (b.ahead || b.behind) && kind !== "tag" ? h("div", { className: "rc-git-ab rc-git-ab-inline" },
                  b.ahead ? h("span", { style: { color: "var(--dsw-alias-state-success-primary)", fontSize: 11 }, title: tRc("该分支领先远程对应分支 ") + (b.compareRef || "") + " " + b.ahead + tRc(" 个提交（未推送）") }, "↑" + b.ahead) : null,
                  b.behind ? h("button", { onClick: e => { e.stopPropagation(); doSyncBranch(b.name); }, style: { background: "none", border: "none", padding: 0, cursor: "pointer", fontSize: 11, fontWeight: 650, color: "var(--dsw-alias-state-warn-label, #d67d00)" }, title: tRc("该分支落后远程对应分支 ") + (b.compareRef || "") + " " + b.behind + tRc(" 个提交，点击直接更新此分支（不切换分支）") }, "↓" + b.behind) : null
                ) : null,
                h("div", { className: "rc-git-row-quick", onClick: e => e.stopPropagation() },
                  kind === "tag" ? null : h("button", { className: "rc-git-quick-btn", title: tRc("更新合并此分支与同名远程分支（不切换当前分支）"), onClick: () => doSyncBranch(b.name) }, h(Icon, { name: "refresh", size: 12 })),
                  kind === "local" && !isCur ? h("button", { className: "rc-git-quick-btn", title: tRc("推送此分支到远程 origin"), onClick: () => openModal("push", { remote: "origin", branch: b.name, dstBranch: b.name, setUpstream: true, force: false }) }, h(Icon, { name: "rocket", size: 12 })) : null,
                  kind === "local" && isCur ? h("button", { className: "rc-git-quick-btn", title: tRc("推送当前分支到远程"), onClick: () => openModal("push", { remote: "origin", branch: b.name, dstBranch: b.name, setUpstream: false, force: false }) }, h(Icon, { name: "rocket", size: 12 })) : null,
                  h("button", { className: "rc-git-quick-btn", title: tRc("更多操作（同右键菜单）"), onClick: e => openBranchMenu({ ...e, preventDefault: () => {}, stopPropagation: () => {} }, kind, b) }, h("span", { style: { fontSize: 13, lineHeight: 1, fontWeight: 700 } }, "⋯"))
                )
              )
            ));
          }
        }
        if (!rows.length) out.push(h("div", { key: kind + "empty", style: { padding: "6px 12px", fontSize: 11.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("无匹配分支")));
        return out;
      }

      async function openBranchCheckout(b) {
        if (await uiConfirm({ title: tRc("切换分支"), message: tRc("确认切换到分支 ") + b.name + "？", okText: tRc("切换") })) doAction("checkout", { branch: b.name }, tRc("切换分支"));
      }
      return h("div", { className: "rc-git-shell" },
        h("div", { className: "rc-git-toolbar" },
          h("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" } },
            h("div", { className: "rc-git-repos" },
              [["backend", tRc("后端仓库")], ["frontend", tRc("前端仓库")], ["custom", tRc("指定目录")]].map(([k, label]) =>
                h("button", { key: k, className: "rc-git-repo-btn" + (repoMode === k ? " rc-git-repo-btn-on" : ""), onClick: () => setRepoMode(k) }, h(Icon, { name: k === "backend" ? "server" : (k === "frontend" ? "layers" : "folder"), size: 13 }), label)
              )
            ),
            repoMode === "custom" && h("div", { style: { display: "flex", gap: 6 } },
              h("input", { className: "rc-git-input", style: { width: 260 }, value: customDraft, placeholder: tRc("输入本地 Git 仓库绝对路径"), onChange: e => setCustomDraft(e.target.value) }),
              h("button", { className: "rc-git-op-btn", onClick: () => customDraft.trim() && setCustomRepo(customDraft.trim()) }, tRc("打开"))
            ),
            sum && h("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "4px 10px", borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", fontSize: 12, flexWrap: "wrap" } },
              h(Icon, { name: "branch", size: 14 }),
              h("span", { style: { fontWeight: 650, color: "var(--dsw-alias-brand-primary)" } }, sum.branch),
              sum.upstream && h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-secondary)" } }, tRc("跟踪 ") + sum.upstream),
              h("div", { className: "rc-git-ab" },
                h("span", { title: tRc("本地领先远程") }, "↑" + (sum.ahead || 0)),
                h("span", { title: tRc("本地落后远程") }, "↓" + (sum.behind || 0))
              ),
              sum.operation && h("span", { className: "rc-git-tagpill", style: { background: "color-mix(in srgb, var(--dsw-alias-state-error-primary) 18%, transparent)", color: "var(--dsw-alias-state-error-primary)" } }, tRc("进行中: ") + sum.operation)
            )
          ),
          h("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" } },
            sum && sum.operation === "merge" && h("button", { className: "rc-git-op-btn rc-git-op-danger", onClick: async () => { if (await uiConfirm({ title: tRc("中止合并"), message: tRc("确认中止当前正在进行的 Merge？"), danger: true, okText: tRc("中止合并") })) doAction("mergeAbort", {}, tRc("中止合并")); } }, tRc("中止合并")),
            sum && sum.operation === "rebase" && h("button", { className: "rc-git-op-btn rc-git-op-danger", onClick: async () => { if (await uiConfirm({ title: tRc("中止变基"), message: tRc("确认中止当前正在进行的 Rebase？"), danger: true, okText: tRc("中止变基") })) doAction("rebaseAbort", {}, tRc("中止变基")); } }, tRc("中止变基")),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => doAction("fetch", {}, tRc("抓取 Fetch")) }, h(Icon, { name: "refresh", size: 13 }), tRc("抓取")),
            h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", title: tRc("把仓库所有本地分支分别与它同名的远程分支(origin/分支名)更新并合并（各自独立，不切换当前分支）"), onClick: doSyncAllBranches }, h(Icon, { name: "refresh", size: 13 }), tRc("更新合并")),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => openModal("pull", { mode: "ff-only" }) }, tRc("拉取")),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => openModal("push", { remote: "origin", branch: sum && sum.branch || "" }) }, h(Icon, { name: "rocket", size: 13 }), tRc("推送")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("newBranch", { name: "", startPoint: sum && sum.branch || "HEAD", checkoutNow: true, track: false }) }, h(Icon, { name: "branch", size: 13 }), tRc("新分支")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("merge", { branch: "", ffOnly: false, noFf: false, allowDir: false }) }, tRc("合并")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("rebase", { onto: "origin/main-dev" }) }, tRc("变基")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("tag", { name: "", message: "", hash: selHash || "" }) }, h(Icon, { name: "star", size: 12 }), tRc("标签")),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("stash", { message: "", includeUntracked: true }) }, tRc("贮藏") + (sum && sum.stashCount ? "(" + sum.stashCount + ")" : "")),
            h("button", { className: "rc-git-op-btn", style: allChangeCount ? { borderColor: "var(--dsw-alias-brand-primary)", color: "var(--dsw-alias-brand-primary)", fontWeight: 650 } : null, onClick: openChanges },
              h(Icon, { name: "package", size: 13 }), tRc("本地变更") + (allChangeCount ? " (" + allChangeCount + ")" : "")),
            h("button", { className: "rc-git-op-btn", onClick: refreshAll, disabled: loading, title: tRc("刷新") }, h("span", { className: loading ? "rc-spin" : "" }, h(Icon, { name: "refresh", size: 13 })))
          )
        ),

        sum && sum.policyNote && h("div", { style: { padding: "7px 12px", borderRadius: 8, background: T.warnBg, color: "var(--dsw-alias-label-primary)", fontSize: 11.5, display: "flex", gap: 8, alignItems: "center", flexShrink: 0 } },
          h(Icon, { name: "shield", size: 14 }), h("span", null, tRc("仓库规范提示：") + sum.policyNote)
        ),

        busy && h("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 8, background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base))", color: "var(--dsw-alias-label-primary)", fontSize: 12, fontWeight: 600 } }, h("span", { className: "rc-spin" }, "⟳"), tRc("正在执行：") + busy + tRc("（如远程推送/拉取涉及网络传输，请稍候…）")),
        h("div", { className: "rc-git-main" },
          h("div", { className: "rc-git-col" },
            h("div", { className: "rc-git-col-head" }, h("span", null, tRc("分支与标签")), h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", fontWeight: 400 } }, (br.local || []).length + tRc(" 本地"))),
            h("div", { style: { padding: "7px 9px 3px" } }, h("input", { className: "rc-git-input", placeholder: tRc("搜索分支/标签…"), value: treeFilter, onChange: e => setTreeFilter(e.target.value) })),
            h("div", { className: "rc-git-scroll", style: { flex: 1 } },
              [["local", tRc("本地分支 ") + (br.local || []).length], ["remote", tRc("远程分支 ") + (br.remote || []).length], ["tags", tRc("标签 ") + (br.tags || []).length]].map(([k, label]) =>
                h(React.Fragment, { key: k },
                  h("div", { className: "rc-git-tree-sec", onClick: () => setOpenSecs(s => ({ ...s, [k]: !s[k] })) }, h("span", { style: { display: "flex", alignItems: "center", gap: 5 } }, h(Icon, { name: "chevron", size: 11 }), label)),
                  openSecs[k] && renderBranchGroup(k === "tags" ? (br.tags || []) : (br[k] || []), k)
                )
              )
            ),
            branchActionRef && h("div", { className: "rc-git-branch-detail" },
              h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 } },
                h("span", { style: { fontSize: 11.5, fontWeight: 650, color: "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, title: branchActionRef.name }, branchActionRef.name),
                h("button", { style: { background: "none", border: "none", color: "var(--dsw-alias-label-tertiary)", cursor: "pointer", fontSize: 13, padding: 0 }, onClick: () => setBranchActionRef(null) }, "✕")
              ),
              h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-secondary)", marginTop: 3 } },
                (branchActionRef.kind === "local" ? tRc("本地分支") : branchActionRef.kind === "remote" ? tRc("远程分支") : tRc("标签")) + (branchActionRef.shortHash ? " · " + branchActionRef.shortHash : ""),
                (branchActionRef.ahead || branchActionRef.behind) ? " · ↑" + (branchActionRef.ahead || 0) + " ↓" + (branchActionRef.behind || 0) : ""
              ),
              h("div", { className: "rc-git-detail-actions" },
                branchActionRef.kind === "local" && !(branchActionRef.head || branchActionRef.name === (sum && sum.branch)) && h("button", { className: "rc-git-op-btn", onClick: () => openBranchCheckout(branchActionRef) }, tRc("检出")),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("更新合并此分支与同名远程分支（不切换当前分支）"), onClick: () => doSyncBranch(branchActionRef.name) }, tRc("拉取更新")),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("推送此分支到远程"), onClick: () => openModal("push", { remote: "origin", branch: branchActionRef.kind === "local" ? branchActionRef.name : (sum && sum.branch || branchActionRef.name.replace(/^[^/]+\\//, "")), dstBranch: branchActionRef.name.replace(/^[^/]+\\//, ""), setUpstream: true, force: false }) }, tRc("推送")),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("合并此分支到当前分支"), onClick: () => openModal("merge", { branch: branchActionRef.name, ffOnly: false, noFf: false, allowDir: false }) }, tRc("合并")),
                h("button", { className: "rc-git-op-btn rc-git-more-menu-btn", title: tRc("更多分支操作（重命名、变基、删除、删除远程分支等）"), onClick: e => {
                  const r = e.currentTarget.getBoundingClientRect();
                  openBranchMenu({ clientX: r.right - 250, clientY: r.bottom + 4, preventDefault: () => {}, stopPropagation: () => {} }, branchActionRef.kind, branchActionRef);
                } }, tRc("更多操作 ⋯"))
              )
            )
          ),

          h("div", { className: "rc-git-col rc-git-col-log" },
            h("div", { className: "rc-git-filter" },
              h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 } },
                h("div", { style: { display: "flex", alignItems: "center", gap: 6 } },
                  h("span", { style: { fontSize: 12, fontWeight: 650 } }, tRc("提交历史")),
                  h("select", { className: "rc-git-input", style: { width: "auto", maxWidth: 210, padding: "4px 8px" }, value: scopeMode, onChange: e => setScopeMode(e.target.value) },
                    h("option", { value: "current" }, tRc("当前 HEAD")),
                    h("option", { value: "branch" }, tRc("选中分支：") + (selBranch || tRc("未选"))),
                    h("option", { value: "all" }, tRc("全部本地与远程分支"))
                  )
                ),
                (fText || fAuthor || fSince || fUntil || fPath) && h("button", { className: "rc-git-op-btn", style: { padding: "3px 8px", fontSize: 11 }, onClick: () => { setFText(""); setFAuthor(""); setFSince(""); setFUntil(""); setFPath(""); } }, tRc("清除筛选"))
              ),
              h("div", { className: "rc-git-frow" },
                h("input", { className: "rc-git-input", placeholder: tRc("文本 / 提交号 / 分支标签筛选…"), value: fText, onChange: e => setFText(e.target.value) }),
                h("select", { className: "rc-git-input", value: fAuthor, onChange: e => setFAuthor(e.target.value) }, h("option", { value: "" }, tRc("全部作者")), authors.map(a => h("option", { key: a, value: a }, a)))
              ),
              h("div", { className: "rc-git-frow" },
                h("select", { className: "rc-git-input", value: fSince.indexOf("ago") !== -1 || fSince === "" ? fSince : "custom", onChange: e => { const v = e.target.value; if (v === "custom") return; setFSince(v === "all" ? "" : v); } },
                  h("option", { value: "all" }, tRc("日期：不限")),
                  h("option", { value: "1.week.ago" }, tRc("近 1 周")),
                  h("option", { value: "1.month.ago" }, tRc("近 1 个月")),
                  h("option", { value: "3.months.ago" }, tRc("近 3 个月")),
                  h("option", { value: "custom" }, tRc("自定义起始日 →"))
                ),
                h("input", { className: "rc-git-input", type: "date", value: /^\\d{4}-\\d{2}-\\d{2}/.test(fSince) ? fSince.slice(0, 10) : "", onChange: e => setFSince(e.target.value ? e.target.value + " 00:00:00" : "") })
              ),
              h("input", { className: "rc-git-input", placeholder: tRc("按文件路径筛选（仓库内相对路径）"), value: fPath, onChange: e => setFPath(e.target.value) })
            ),
            h("div", { className: "rc-git-scroll", style: { flex: 1 } },
              commits.length === 0 && h("div", { style: { padding: 22, textAlign: "center", color: "var(--dsw-alias-label-tertiary)", fontSize: 12 } }, loading ? tRc("正在读取提交历史…") : tRc("没有符合筛选条件的提交")),
              graphRows.map(row => {
                const c = row.commit;
                const isSel = c.hash === selHash;
                return h("div", { key: c.hash, className: "rc-git-log-row" + (isSel ? " rc-git-log-row-on" : ""), onClick: () => selectCommit(c), onContextMenu: e => { selectCommit(c); openCommitMenu(e, c); } },
                  h(GitGraphCell, { row }),
                  h("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "4px 8px 4px 4px" } },
                    h("div", { style: { display: "flex", alignItems: "center", gap: 4, minWidth: 0 } },
                      (c.refs || []).slice(0, 3).map(r => h("span", { key: r, className: "rc-git-tagpill", style: refBadgeStyle(r), title: r }, r.replace("tag: ", "tag "))),
                      h("span", { style: { fontSize: 12, fontWeight: isSel ? 650 : 500, color: "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, title: c.subject }, c.subject)
                    ),
                    h("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 10.5, color: "var(--dsw-alias-label-secondary)", marginTop: 2 } },
                      h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, c.author),
                      h("span", { style: { fontFamily: "monospace", marginLeft: 8 } }, fmtDateShort(c.date) + " · " + c.shortHash)
                    )
                  )
                );
              }),
              hasMore && h("div", { style: { padding: 10, textAlign: "center" } }, h("button", { className: "rc-git-op-btn", disabled: loading, onClick: () => loadGraph(true) }, tRc("加载更早提交…")))
            )
          ),

          h("div", { className: "rc-git-col rc-git-col-diff" },
            h("div", { className: "rc-git-col-head" },
              h("span", null, detail ? tRc("提交详情与逐文件 Diff") : (activeFile ? tRc("文件 Diff") : tRc("提交详情与逐文件 Diff"))),
              selHash && h("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" } },
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("cherryPick", { hashes: [selHash] }) }, tRc("优选")),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("revert", { hash: selHash }) }, tRc("回退")),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("reset", { hash: selHash, mode: "mixed" }) }, tRc("重置")),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("tag", { name: "", message: "", hash: selHash }) }, tRc("打标签"))
              )
            ),
            detail && h("div", { className: "rc-git-meta rc-git-scroll" },
              h("div", { style: { fontWeight: 650, fontSize: 12.5, color: "var(--dsw-alias-label-primary)", marginBottom: 4 } }, detail.subject),
              h("div", { style: { color: "var(--dsw-alias-label-secondary)", fontSize: 11.5 } }, detail.author + " <" + detail.email + "> · " + fmtDateShort(detail.date)),
              h("div", { style: { display: "flex", gap: 5, flexWrap: "wrap", marginTop: 4, alignItems: "center" } },
                h("span", { className: "rc-git-tagpill", style: { background: "var(--dsw-alias-bg-layer-2)", fontFamily: "monospace" } }, detail.shortHash),
                (detail.refs || []).map(r => h("span", { key: r, className: "rc-git-tagpill", style: refBadgeStyle(r) }, r)),
                (detail.parents || []).length > 0 && h("span", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("父 ") + (detail.parents || []).map(p => p.slice(0, 8)).join(", "))
              ),
              detail.body && h("div", { style: { marginTop: 5, fontSize: 11.5, whiteSpace: "pre-wrap", color: "var(--dsw-alias-label-secondary)" } }, detail.body)
            ),
            (detail && detail.files && detail.files.length > 0) ? h("div", { className: "rc-git-files rc-git-scroll" },
              detail.files.map(f => h("div", { key: f.path, className: "rc-git-file-row" + (activeFile === f.path ? " rc-git-file-on" : ""), onClick: async () => {
                setActiveFile(f.path); setDiffErr("");
                try { const df = await callGit("diff", { hash: detail.hash, path: f.path }); setPatch(df.patch || ""); } catch (e) { setDiffErr(e.message); }
              } },
                h("span", { style: { fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, title: f.path }, f.path),
                h("span", { style: { fontFamily: "monospace", flexShrink: 0 } }, f.binary ? "BIN" : h(React.Fragment, null, h("span", { style: { color: "var(--dsw-alias-state-success-primary)" } }, "+" + f.additions), h("span", { style: { color: "var(--dsw-alias-state-error-primary)", marginLeft: 4 } }, "-" + f.deletions)))
              ))
            ) : (!detail && activeFile ? h("div", { style: { padding: "8px 10px", borderBottom: "1px solid var(--dsw-alias-border-l2)", fontSize: 11.5, display: "flex", justifyContent: "space-between", alignItems: "center" } }, h("span", { style: { fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, activeFile), h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => { setActiveFile(""); setPatch(""); } }, tRc("关闭"))) : h("div", { style: { padding: "12px 12px", fontSize: 12, color: "var(--dsw-alias-label-tertiary)", borderBottom: "1px solid var(--dsw-alias-border-l2)" } }, tRc("点击左侧任意提交查看逐文件行级 Diff；或点击顶部「本地变更」查看未提交修改。"))),
            h("div", { className: "rc-git-diffbox rc-git-scroll" },
              diffErr ? h("div", { style: { padding: 12, color: "var(--dsw-alias-state-error-primary)", fontFamily: "inherit" } }, diffErr) :
              diffLines.length === 0 ? h("div", { style: { padding: 14, color: "var(--dsw-alias-label-tertiary)", fontFamily: "inherit", fontSize: 12 } }, activeFile ? tRc("该文件无文本补丁内容（可能是二进制或无变更）。") : "") :
              diffLines.map((ln, idx) => {
                if (ln.type === "meta") return null;
                const cls = ln.type === "hunk" ? "rc-git-hunk" : ln.type === "add" ? "rc-git-add" : ln.type === "del" ? "rc-git-del" : "";
                const sign = ln.type === "add" ? "+" : ln.type === "del" ? "-" : " ";
                return h("div", { key: idx, className: ("rc-git-diffline " + cls).trim() },
                  h("span", { className: "rc-git-ln" }, ln.o), h("span", { className: "rc-git-ln" }, ln.n),
                  h("span", { className: "rc-git-dtext" }, ln.type === "hunk" ? ln.text : sign + " " + ln.text)
                );
              })
            )
          )
        ),

        drawerOpen && h(React.Fragment, null,
          h("div", { className: "rc-git-mask", onClick: () => setDrawerOpen(false), style: { zIndex: 899 } }),
          h("div", { className: "rc-git-drawer" },
            h("div", { className: "rc-git-toolbar", style: { borderRadius: 0 } },
              h("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, h("span", { style: { fontWeight: 700, fontSize: 14 } }, tRc("本地变更与提交")), sum && h("span", { className: "rc-git-tagpill", style: { background: "var(--dsw-alias-bg-layer-2)" } }, sum.branch)),
              h("div", { style: { display: "flex", gap: 6 } },
                h("button", { className: "rc-git-op-btn", onClick: async () => { const s = await callGit("summary"); setSum(s); } }, tRc("刷新")),
                h("button", { className: "rc-git-op-btn", onClick: () => setDrawerOpen(false) }, h(Icon, { name: "x", size: 14 }))
              )
            ),
            h("div", { style: { flex: 1, overflow: "hidden", display: "grid", gridTemplateColumns: "1.05fr 1fr", minHeight: 0 } },
              h("div", { className: "rc-git-scroll", style: { padding: 12, borderRight: "1px solid var(--dsw-alias-border-l2)", overflowY: "auto" } },
                allChangeCount === 0 && h("div", { style: { padding: 20, fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("工作区很干净，没有未提交的文件改动。")),
                [["conflicted", tRc("冲突文件（需先解决）")], ["staged", tRc("已暂存更改 (Staged)")], ["unstaged", tRc("未暂存更改 (Unstaged)")], ["untracked", tRc("未跟踪文件 (Untracked)")]].map(([gk, title]) => {
                  const list = (sum && sum.changes && sum.changes[gk]) || [];
                  if (!list.length) return null;
                  return h("div", { key: gk, style: { marginBottom: 14 } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 4 } },
                      h("span", { style: { fontSize: 12, fontWeight: 650 } }, title + " (" + list.length + ")"),
                      h("div", { style: { display: "flex", gap: 4 } },
                        gk !== "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => doAction("stage", { paths: list.map(f => f.path) }, tRc("暂存文件")) }, tRc("暂存全部")),
                        gk === "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => doAction("unstage", { paths: list.map(f => f.path) }, tRc("取消暂存")) }, tRc("全部取消暂存")),
                        (gk === "unstaged" || gk === "untracked") && h("button", { className: "rc-git-op-btn rc-git-op-danger", style: { fontSize: 11, padding: "2px 6px" }, onClick: async () => { if (await uiConfirm({ title: tRc("丢弃本地改动"), message: tRc("确认丢弃所选分组的文件改动？此操作不可恢复！"), danger: true, okText: tRc("丢弃改动") })) doAction("discard", { paths: list.map(f => f.path), untracked: gk === "untracked", confirm: true }, tRc("丢弃改动")); } }, tRc("丢弃"))
                      )
                    ),
                    list.map(f => h("div", { key: gk + f.path, style: { display: "flex", alignItems: "center", gap: 6, padding: "5px 6px", borderRadius: 6, background: "transparent" } },
                      h("input", { type: "checkbox", checked: !!selPaths[f.path], onChange: e => setSelPaths(s => ({ ...s, [f.path]: e.target.checked })) }),
                      h("span", { className: "rc-git-tagpill", style: { minWidth: 22, justifyContent: "center", background: "var(--dsw-alias-bg-layer-2)", fontFamily: "monospace" } }, (f.index || " ").trim() || (f.worktree || " ").trim()),
                      h("span", { style: { flex: 1, fontSize: 11.5, fontFamily: "monospace", cursor: "pointer", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, onClick: () => openChangeFile(f, gk), title: f.path + tRc("（点击查看行级 diff）") }, f.path),
                      h("span", { style: { fontSize: 10.5, fontFamily: "monospace", flexShrink: 0 } }, h("span", { style: { color: "var(--dsw-alias-state-success-primary)" } }, "+" + (f.additions || 0)), " ", h("span", { style: { color: "var(--dsw-alias-state-error-primary)" } }, "-" + (f.deletions || 0))),
                      gk !== "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 10, padding: "1px 5px" }, onClick: () => doAction("stage", { paths: [f.path] }, tRc("暂存")) }, tRc("暂存")),
                      gk === "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 10, padding: "1px 5px" }, onClick: () => doAction("unstage", { paths: [f.path] }, tRc("取消暂存")) }, tRc("取消"))
                    ))
                  );
                })
              ),
              h("div", { style: { display: "flex", flexDirection: "column", minHeight: 0 } },
                h("div", { className: "rc-git-diffbox rc-git-scroll" },
                  diffLines.length === 0 ? h("div", { style: { padding: 14, fontFamily: "inherit", fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("点击左侧文件名预览行级 Diff；勾选文件后可只提交勾选部分（留空则提交已暂存文件）。")) :
                  diffLines.map((ln, idx) => {
                    if (ln.type === "meta") return null;
                    const cls = ln.type === "hunk" ? "rc-git-hunk" : ln.type === "add" ? "rc-git-add" : ln.type === "del" ? "rc-git-del" : "";
                    const sign = ln.type === "add" ? "+" : ln.type === "del" ? "-" : " ";
                    return h("div", { key: idx, className: ("rc-git-diffline " + cls).trim() }, h("span", { className: "rc-git-ln" }, ln.o), h("span", { className: "rc-git-ln" }, ln.n), h("span", { className: "rc-git-dtext" }, ln.type === "hunk" ? ln.text : sign + " " + ln.text));
                  })
                ),
                h("div", { style: { borderTop: "1px solid var(--dsw-alias-border-l2)", padding: 12, background: "var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))" } },
                  h("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 } }, tRc("提交说明（Git Hooks 正常执行，不会绕过 check-merge-loss）")),
                  h("textarea", { className: "rc-git-input", rows: 3, placeholder: tRc("例如：fix(app-module): 修复某业务逻辑"), value: msg, onChange: e => setMsg(e.target.value), style: { resize: "vertical" } }),
                  h("div", { style: { display: "flex", gap: 12, marginTop: 8, fontSize: 11.5, flexWrap: "wrap" } },
                    h("label", { style: { display: "flex", gap: 5, alignItems: "center", cursor: "pointer" } }, h("input", { type: "checkbox", checked: amend, onChange: e => setAmend(e.target.checked) }), tRc("--amend 修订上次提交")),
                    h("label", { style: { display: "flex", gap: 5, alignItems: "center", cursor: "pointer" } }, h("input", { type: "checkbox", checked: commitPush, onChange: e => setCommitPush(e.target.checked) }), tRc("提交后推送到远程"))
                  ),
                  h("div", { style: { display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" } },
                    h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", onClick: doCommit }, h(Icon, { name: "check", size: 13 }), tRc("提交")),
                    h("button", { className: "rc-git-op-btn", onClick: () => { const paths = Object.keys(selPaths).filter(p => selPaths[p]); if (!paths.length) return setBanner({ type: "warn", text: tRc("请先勾选文件") }); doAction("stage", { paths }, tRc("暂存勾选")); } }, tRc("暂存勾选")),
                    h("button", { className: "rc-git-op-btn", onClick: () => { const paths = Object.keys(selPaths).filter(p => selPaths[p]); if (!paths.length) return setBanner({ type: "warn", text: tRc("请先勾选文件") }); doAction("unstage", { paths }, tRc("取消暂存")); } }, tRc("取消暂存"))
                  )
                )
              )
            )
          )
        ),

        modal && h("div", { className: "rc-git-mask", onClick: e => { if (e.target === e.currentTarget) setModal(null); } },
          h("div", { className: "rc-git-modal" },
            h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } },
              h("h3", { style: { margin: 0, fontSize: 15, color: "var(--dsw-alias-label-primary)" } },
                ({ newBranch: tRc("新建 / 检出分支"), tag: tRc("创建 Git 标签"), merge: tRc("合并分支 (Merge)"), rebase: tRc("变基 (Rebase)"), push: tRc("推送到远程 (Push)"), pull: tRc("拉取更新 (Pull)"), reset: tRc("重置分支 (Reset)"), cherryPick: tRc("优选提交 (Cherry-pick)"), revert: tRc("反向回退 (Revert)"), stash: tRc("贮藏管理 (Stash)"), renameBranch: tRc("重命名分支 (Rename)") })[modal.kind] || modal.kind
              ),
              h("button", { className: "rc-git-op-btn", onClick: () => setModal(null) }, h(Icon, { name: "x", size: 13 }))
            ),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 11 } },
              modal.kind === "newBranch" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("新分支名称")), h("input", { className: "rc-git-input", placeholder: tRc("如 feat/my-feature"), value: mForm.name || "", onChange: e => setMForm({ ...mForm, name: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("起点分支 / 提交（Start point）")), h("input", { className: "rc-git-input", value: mForm.startPoint || "", onChange: e => setMForm({ ...mForm, startPoint: e.target.value }) })),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: mForm.checkoutNow !== false, onChange: e => setMForm({ ...mForm, checkoutNow: e.target.checked }) }), tRc("创建后立即切换")),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.track, onChange: e => setMForm({ ...mForm, track: e.target.checked }) }), tRc("跟踪远程上游 (--track)"))
              ),
              modal.kind === "renameBranch" && h("div", null,
                h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("原分支名")), h("input", { className: "rc-git-input", value: mForm.oldName || "", readOnly: true }),
                h("div", { style: { fontSize: 12, margin: "10px 0 4px" } }, tRc("新分支名称")), h("input", { className: "rc-git-input", value: mForm.name || "", autoFocus: true, placeholder: tRc("输入新分支名"), onChange: e => setMForm({ ...mForm, name: e.target.value }) })
              ),
              modal.kind === "tag" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("标签名称")), h("input", { className: "rc-git-input", placeholder: tRc("如 v1.0.0"), value: mForm.name || "", onChange: e => setMForm({ ...mForm, name: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("目标提交（留空为 HEAD）")), h("input", { className: "rc-git-input", value: mForm.hash || "", onChange: e => setMForm({ ...mForm, hash: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("附注信息（填写则创建带注释标签 -a）")), h("input", { className: "rc-git-input", value: mForm.message || "", onChange: e => setMForm({ ...mForm, message: e.target.value }) }))
              ),
              modal.kind === "merge" && h(React.Fragment, null,
                h("div", { style: { padding: 9, borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", fontSize: 12 } }, tRc("将来源分支合入当前分支："), h("b", null, sum && sum.branch)),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("来源分支（本地或远程，如 main-dev）")),
                  h("input", { className: "rc-git-input", list: "rc-git-merge-refs", value: mForm.branch || "", onChange: e => setMForm({ ...mForm, branch: e.target.value }), placeholder: tRc("输入或选择来源分支") }),
                  h("datalist", { id: "rc-git-merge-refs" }, [...(br.local || []), ...(br.remote || [])].map(b => h("option", { key: b.name, value: b.name })))
                ),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.ffOnly, onChange: e => setMForm({ ...mForm, ffOnly: e.target.checked, noFf: false }) }), tRc("仅快进 (--ff-only)")),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.noFf, onChange: e => setMForm({ ...mForm, noFf: e.target.checked, ffOnly: false }) }), tRc("强制生成合并提交 (--no-ff)")),
                h("label", { style: { display: "flex", gap: 6, fontSize: 11.5 } }, h("input", { type: "checkbox", checked: !!mForm.allowDir, onChange: e => setMForm({ ...mForm, allowDir: e.target.checked }) }), tRc("我已确认合并方向（覆盖分支方向保护提示）"))
              ),
              modal.kind === "rebase" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("变基到目标分支 / 提交（onto）")), h("input", { className: "rc-git-input", value: mForm.onto || "", onChange: e => setMForm({ ...mForm, onto: e.target.value }) })),
              modal.kind === "pull" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("拉取模式")),
                h("select", { className: "rc-git-input", value: mForm.mode || "ff-only", onChange: e => setMForm({ ...mForm, mode: e.target.value }) },
                  h("option", { value: "ff-only" }, tRc("仅快进 (--ff-only，最安全)")), h("option", { value: "merge" }, tRc("合并拉取 (--no-rebase)")), h("option", { value: "rebase" }, tRc("变基拉取 (--rebase)")))
              ),
              modal.kind === "push" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("远程名称")), h("input", { className: "rc-git-input", value: mForm.remote || "origin", onChange: e => setMForm({ ...mForm, remote: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("要推送的本地分支")), h("input", { className: "rc-git-input", value: mForm.branch || "", onChange: e => setMForm({ ...mForm, branch: e.target.value, dstBranch: e.target.value }) })), h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("目标远程分支名（默认同本地分支名）")), h("input", { className: "rc-git-input", value: mForm.dstBranch || mForm.branch || "", onChange: e => setMForm({ ...mForm, dstBranch: e.target.value }) })),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.setUpstream, onChange: e => setMForm({ ...mForm, setUpstream: e.target.checked }) }), tRc("设置上游 (--set-upstream)")),
                (mForm.branch || (sum && sum.branch)) !== "main-dev" && h("label", { style: { display: "flex", gap: 6, fontSize: 12, color: "var(--dsw-alias-state-error-primary)" } }, h("input", { type: "checkbox", checked: !!mForm.force, onChange: e => setMForm({ ...mForm, force: e.target.checked }) }), tRc("安全强推 (--force-with-lease，main-dev 禁用)"))
              ),
              modal.kind === "reset" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 6 } }, tRc("重置模式（目标 ") + String(mForm.hash || "").slice(0, 10) + "）"),
                h("select", { className: "rc-git-input", value: mForm.mode || "mixed", onChange: e => setMForm({ ...mForm, mode: e.target.value }) }, h("option", { value: "soft" }, tRc("--soft 保留工作区与暂存区")), h("option", { value: "mixed" }, tRc("--mixed 保留工作区（默认）")), h("option", { value: "hard" }, tRc("--hard 丢弃工作区改动")))
              ),
              modal.kind === "cherryPick" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 8 } }, tRc("将优选提交 ") + ((mForm.hashes || []).join(", ")) + tRc(" 到当前分支（") + (sum && sum.branch) + "）"),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.fromTest, onChange: e => setMForm({ ...mForm, fromTest: e.target.checked, allowRule: true }) }), tRc("提交来源于测试集成分支"))
              ),
              modal.kind === "revert" && h("div", { style: { fontSize: 12.5 } }, tRc("将对提交 ") + String(mForm.hash || "").slice(0, 10) + tRc(" 生成一个反向提交来撤销其改动，不改写历史。")),
              modal.kind === "stash" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("保存当前工作区改动为新贮藏")),
                  h("input", { className: "rc-git-input", placeholder: tRc("贮藏备注（可选）"), value: mForm.message || "", onChange: e => setMForm({ ...mForm, message: e.target.value }) }),
                  h("div", { style: { display: "flex", gap: 8, marginTop: 8, alignItems: "center" } },
                    h("button", { className: "rc-git-op-btn rc-git-op-primary", onClick: async () => { await doAction("stashPush", { message: mForm.message, includeUntracked: mForm.includeUntracked !== false }, tRc("保存贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("保存贮藏")),
                    h("label", { style: { display: "flex", gap: 4, fontSize: 11.5 } }, h("input", { type: "checkbox", checked: mForm.includeUntracked !== false, onChange: e => setMForm({ ...mForm, includeUntracked: e.target.checked }) }), tRc("包含未跟踪文件"))
                  )
                ),
                h("div", { style: { marginTop: 8 } }, h("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 } }, tRc("贮藏列表 (") + stashList.length + ")"),
                  stashList.length === 0 ? h("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("暂无贮藏")) :
                  stashList.map(s => h("div", { key: s.ref, style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, padding: "7px 8px", borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", marginBottom: 6 } },
                    h("div", { style: { minWidth: 0, flex: 1 } }, h("div", { style: { fontSize: 12, fontWeight: 600 } }, s.ref + " " + s.subject), h("div", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-tertiary)" } }, fmtDateShort(s.date))),
                    h("div", { style: { display: "flex", gap: 4 } },
                      h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { await doAction("stashApply", { ref: s.ref, pop: false }, tRc("应用贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("应用")),
                      h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { await doAction("stashApply", { ref: s.ref, pop: true }, tRc("弹出贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("弹出")),
                      h("button", { className: "rc-git-op-btn rc-git-op-danger", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { if (await uiConfirm({ title: tRc("删除贮藏"), message: tRc("确认删除贮藏记录 ") + s.ref + "？", danger: true, okText: tRc("删除") })) { await doAction("stashDrop", { ref: s.ref, confirm: true }, tRc("删除贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } } }, tRc("删除"))
                    )
                  ))
                )
              )
            ),
            modal.kind !== "stash" && h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 18 } },
              h("button", { className: "rc-git-op-btn", onClick: () => setModal(null) }, tRc("取消")),
              h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", onClick: submitModal }, busy ? tRc("执行中…") : tRc("确认执行"))
            )
          )
        ),
        h(GitContextMenu, { menu: ctxMenu, onClose: () => setCtxMenu(null), actions: {} }),
        incomingInfo && h("div", { className: "rc-git-mask", onClick: e => { if (e.target === e.currentTarget) setIncomingInfo(null); } },
          h("div", { className: "rc-git-modal", style: { width: "min(640px, 92vw)" } },
            h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 } },
              h("div", { style: { fontWeight: 650, fontSize: 13, color: "var(--dsw-alias-label-primary)" } }, "「" + incomingInfo.branch + tRc("」相对当前分支领先的提交（共 ") + incomingInfo.count + tRc(" 个）")),
              h("button", { className: "rc-git-op-btn", onClick: () => setIncomingInfo(null) }, tRc("关闭"))
            ),
            incomingInfo.commits.length === 0
              ? h("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)", padding: "18px 0" } }, tRc("当前分支已包含该分支的全部提交（或两者一致）。"))
              : h("div", { style: { maxHeight: "52vh", overflowY: "auto", border: "1px solid var(--dsw-alias-border-l2)", borderRadius: 8 } },
                  incomingInfo.commits.map((c, i) => h("div", { key: c.hash, style: { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderTop: i ? "1px solid var(--dsw-alias-border-l1)" : "none", fontSize: 12, color: "var(--dsw-alias-label-primary)" } },
                    h("span", { style: { fontFamily: "monospace", color: "var(--dsw-alias-brand-primary)", flexShrink: 0 } }, c.shortHash),
                    h("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, c.subject),
                    h("span", { style: { color: "var(--dsw-alias-label-tertiary)", fontSize: 11, flexShrink: 0 } }, c.author),
                    h("button", { className: "rc-git-op-btn", onClick: () => { openModal("cherryPick", { hash: c.hash, hashes: [c.hash] }); setIncomingInfo(null); } }, tRc("优选"))
                  ))
                )
          )
        )
      );
    }


    function ReleaseCenterView() {
      const [langVer, setLangVer] = useState(rcLang);
      useEffect(() => {
        const onLangChange = () => setLangVer(rcLang);
        window.addEventListener("rc-lang-change", onLangChange);
        return () => window.removeEventListener("rc-lang-change", onLangChange);
      }, []);
      const [tab, setTab] = useState("build");
      const [dash, setDash] = useState(null);
      const [loading, setLoading] = useState(true);
      const [banner, setBanner] = useState(null);
      // All banners (ok / warn / err) auto-dismiss after 5 seconds.
      useEffect(() => {
        if (!banner) return undefined;
        const timer = window.setTimeout(() => setBanner(null), 5000);
        return () => window.clearTimeout(timer);
      }, [banner]);

      const [wsDir, setWsDir] = useState("");
      const [inspectedDir, setInspectedDir] = useState(null);
      const [wsInspect, setWsInspect] = useState(null);
      const [env, setEnv] = useState("test");
      const [bEnabled, setBEnabled] = useState(true);
      const [bBranch, setBBranch] = useState("");
      const [mods, setMods] = useState([]);
      const [fEnabled, setFEnabled] = useState(false);
      const [fBranch, setFBranch] = useState("");
      const [defaultBranch, setDefaultBranch] = useState("");
      const [preview, setPreview] = useState(null);
      const [busyAction, setBusyAction] = useState("");
      const [elapsedSec, setElapsedSec] = useState(0);
      const [branches, setBranches] = useState({ backend: [], frontend: [] });
      const [branchesLoading, setBranchesLoading] = useState(false);
      const [tasks, setTasks] = useState([]);
      const [selectedId, setSelectedId] = useState("");
      const [detail, setDetail] = useState(null);
      const [logText, setLogText] = useState("");
      const [logErr, setLogErr] = useState("");
      const logOffsetRef = useRef(0);
      const logBoxRef = useRef(null);
      const autoScrollRef = useRef(true);
      const effectiveInitRef = useRef(false);
      const configDirtyRef = useRef(false);

      const effective = dash && dash.config ? dash.config.effective : null;
      const modulesMeta = (dash && dash.repos && dash.repos.repos && dash.repos.repos[0] && dash.repos.repos[0].modules) || [];
      const policy = (dash && dash.repos && dash.repos.branch_policy) || {};

      useEffect(() => {
        if (!busyAction) { setElapsedSec(0); return; }
        const t = setInterval(() => setElapsedSec(s => s + 1), 1000);
        return () => clearInterval(t);
      }, [busyAction]);

      useEffect(() => { setPreview(null); }, [wsDir, env, bEnabled, bBranch, mods, fEnabled, fBranch]);

      const loadBranches = useCallback(async (dirOverride) => {
        setBranchesLoading(true);
        try {
          const q = dirOverride !== undefined ? dirOverride : "";
          const [bb, fb] = await Promise.all([
            runTool("rc_branches", { repo_id: "backend", workspace_dir: q }, 120000).catch(() => ({ branches: [] })),
            runTool("rc_branches", { repo_id: "frontend", workspace_dir: q }, 120000).catch(() => ({ branches: [] })),
          ]);
          setBranches(prev => ({
            backend: (bb.branches && bb.branches.length) ? bb.branches : prev.backend,
            frontend: (fb.branches && fb.branches.length) ? fb.branches : prev.frontend,
          }));
        } finally { setBranchesLoading(false); }
      }, []);

      const refreshDashboard = useCallback(async (wsOverride) => {
        setLoading(true);
        try {
          const d = await callApi("/dashboard", wsOverride !== undefined ? { workspace_dir: wsOverride } : {});
          setDash(d);
          if (d.branches) setBranches(prev => ({
            backend: (d.branches.backend && d.branches.backend.length) ? d.branches.backend : prev.backend,
            frontend: (d.branches.frontend && d.branches.frontend.length) ? d.branches.frontend : prev.frontend,
          }));
          const ed = (d.config && d.config.effective) || {};
          if (!effectiveInitRef.current) {
            effectiveInitRef.current = true;
            const iw = ed.workspaceDir || "";
            setWsDir(iw);
            setBBranch(ed.defaultBranch || "feat-integration-test");
            setFBranch(ed.defaultBranch || "feat-integration-test");
            setDefaultBranch(ed.defaultBranch || "feat-integration-test");
            setInspectedDir(iw.trim());
            setWsInspect(d.workspace || null);
          } else if (!wsOverride || wsOverride === (wsDir || "")) {
            if (d.workspace && (d.workspace.workspace_dir || "").trim() === (wsDir || "").trim()) {
              setWsInspect(d.workspace); setInspectedDir((wsDir || "").trim());
            }
          }
        } catch (e) {
          setBanner({ type: "err", text: tRc("加载打包中心状态失败：") + e.message });
        } finally { setLoading(false); }
      }, [wsDir]);

      const refreshTasks = useCallback(async () => {
        try {
          const res = await runTool("rc_builds", { limit: 50 });
          const list = (res && res.items) || [];
          setTasks(list);
          setSelectedId(prev => (list.some(t => t.task_id === prev) ? prev : ((list[0] && list[0].task_id) || "")));
          return list;
        } catch (_) { return []; }
      }, []);

      useEffect(() => { refreshDashboard(); refreshTasks(); loadBranches(""); }, []);

      const hasActiveTask = tasks.some(t => ["queued", "running", "cancel_requested"].includes(t.status));
      useEffect(() => {
        if (tab !== "tasks" && !hasActiveTask) return;
        let stopped = false; let timer = null; let inFlight = false;
        async function tick() {
          if (stopped || inFlight) return;
          inFlight = true;
          try { await refreshTasks(); } finally { inFlight = false; }
          if (!stopped) timer = setTimeout(tick, 3500);
        }
        timer = setTimeout(tick, 2500);
        return () => { stopped = true; if (timer) clearTimeout(timer); };
      }, [tab, hasActiveTask, refreshTasks]);

      useEffect(() => {
        if (!selectedId) { setLogText(""); setDetail(null); return; }
        const myTask = selectedId;
        let stopped = false; let timer = null;
        logOffsetRef.current = 0;
        setLogText(""); setLogErr(""); setDetail(null);
        async function tick() {
          try {
            const [d, lg] = await Promise.all([
              runTool("rc_build_status", { task_id: myTask, log_tail_chars: 0 }),
              runTool("rc_logs", logOffsetRef.current > 0 ? { task_id: myTask, offset: logOffsetRef.current } : { task_id: myTask, tail_bytes: 65536 }),
            ]);
            if (stopped) return;
            setDetail(d); setLogErr("");
            if (lg && typeof lg.content === "string") {
              if (logOffsetRef.current === 0 || lg.reset) setLogText(lg.content);
              else if (lg.content) setLogText(prev => (prev + lg.content).slice(-400000));
              logOffsetRef.current = lg.offset || logOffsetRef.current;
            }
          } catch (e) {
            if (!stopped) setLogErr(tRc("日志连接暂时中断：") + e.message + tRc("（自动重试中）"));
          }
          if (!stopped) timer = setTimeout(tick, 2200);
        }
        tick();
        return () => { stopped = true; if (timer) clearTimeout(timer); };
      }, [selectedId]);

      useEffect(() => {
        if (autoScrollRef.current && logBoxRef.current) logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight;
      }, [logText, tab]);

      async function doInspect() {
        setBusyAction("inspect");
        try {
          const d = await runTool("rc_workspace_inspect", { workspace_dir: wsDir });
          setWsInspect(d); setInspectedDir((wsDir || "").trim());
        } catch (e) { setBanner({ type: "err", text: tRc("工作区检查失败：") + e.message }); }
        finally { setBusyAction(""); }
      }

      async function saveDefaultBranch(branchToSave) {
        const val = (branchToSave !== undefined ? branchToSave : defaultBranch) || bBranch || fBranch;
        if (!val) { setBanner({ type: "err", text: tRc("请先选择一个默认分支") }); return; }
        setBusyAction("saveDefault");
        try {
          const r = await runTool("rc_config_set", { values: { default_branch: val } });
          const prevDefault = (effective && effective.defaultBranch) || defaultBranch;
          setDefaultBranch(val);
          if (!bBranch || bBranch === prevDefault) setBBranch(val);
          if (!fBranch || fBranch === prevDefault) setFBranch(val);
          setBanner({ type: "ok", text: tRc("默认打包分支已设为「") + val + "」。" + (r.note || "") });
          await refreshDashboard(wsDir);
        } catch (e) { setBanner({ type: "err", text: tRc("保存默认分支失败：") + e.message }); }
        finally { setBusyAction(""); }
      }

      function buildArgs(useSha) {
        const out = {
          workspace_dir: wsDir || "",
          environment: env,
          backend_enabled: bEnabled,
          backend_branch: bBranch || defaultBranch || (effective && effective.defaultBranch) || "feat-integration-test",
          backend_modules: mods.length ? mods : undefined,
          frontend_enabled: fEnabled,
          frontend_branch: fBranch || defaultBranch || (effective && effective.defaultBranch) || "feat-integration-test",
        };
        if (useSha && preview && preview._sig === formSig()) {
          if (preview.plan && preview.plan.backend && preview.plan.backend.sha) out.backend_expected_sha = preview.plan.backend.sha;
          if (preview.plan && preview.plan.frontend && preview.plan.frontend.sha) out.frontend_expected_sha = preview.plan.frontend.sha;
        }
        return out;
      }
      function formSig() {
        return JSON.stringify([wsDir, env, bEnabled, bBranch, mods.slice().sort().join(","), fEnabled, fBranch]);
      }

      async function doPreview() {
        if (!bEnabled && !fEnabled) { setBanner({ type: "err", text: tRc("请至少开启后端或前端一项构建") }); return; }
        setBusyAction("preview"); setBanner(null);
        try {
          const sig = formSig();
          const p = await runTool("rc_preview", buildArgs(false), 120000);
          p._sig = sig; setPreview(p);
        } catch (e) { setPreview(null); setBanner({ type: "err", text: tRc("预演未通过：") + e.message, is409: /409|未提交|切换/.test(e.message) }); }
        finally { setBusyAction(""); }
      }

      async function doStartBuild(opts = {}) {
        if (!bEnabled && !fEnabled) { setBanner({ type: "err", text: tRc("请至少开启后端或前端一项构建") }); return; }
        const cleanMode = !!opts.cleanMode;
        setBusyAction("build"); setBanner(null);
        try {
          const args = buildArgs(true);
          if (cleanMode) args.workspace_dir = "";
          const b = await runTool("rc_build", args);
          logOffsetRef.current = 0;
          setSelectedId(b.task_id);
          await refreshTasks();
          setTab("tasks");
          setBanner({ type: "ok", text: tRc("构建已开始（任务 ") + b.task_id.slice(0, 8) + tRc("），下方实时跟踪日志与产物。") });
        } catch (e) {
          const is409 = /409|未提交|切换/.test(e.message);
          setBanner({ type: "err", text: tRc("创建构建任务失败：") + e.message, is409 });
        } finally { setBusyAction(""); }
      }

      async function doCancel() {
        if (!selectedId) return;
        try { await runTool("rc_cancel", { task_id: selectedId }); await refreshTasks(); }
        catch (e) { setBanner({ type: "err", text: tRc("取消失败：") + e.message }); }
      }

      async function doDeleteTask(task) {
        if (!task || !task.task_id || busyAction === "delete") return;
        if (!task.can_delete) {
          setBanner({ type: "warn", text: task.delete_block_reason || tRc("该构建任务受保留规则保护，不能删除") });
          return;
        }
        const short = "#" + String(task.task_id).slice(0, 8);
        const ok = await uiConfirm({
          title: tRc("删除历史构建"),
          message: tRc("确认删除历史构建 ") + short + tRc(" 及其产物吗？\\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。"),
          danger: true,
          okText: tRc("删除构建与产物"),
        });
        if (!ok) return;
        setBusyAction("delete");
        try {
          await runTool("rc_delete_build", { task_id: task.task_id });
          if (selectedId === task.task_id) {
            logOffsetRef.current = 0;
            setSelectedId("");
            setDetail(null);
            setLogText("");
          }
          await refreshTasks();
          setBanner({ type: "ok", text: tRc("已删除历史构建 ") + short + tRc(" 及其产物。") });
        } catch (e) {
          setBanner({ type: "err", text: tRc("删除历史构建失败：") + e.message });
          await refreshTasks();
        } finally {
          setBusyAction("");
        }
      }

      async function doOpen(target) {
        if (!selectedId || busyAction === "open") return;
        setBusyAction("open");
        try {
          const r = await runTool("rc_open_artifacts", { task_id: selectedId, target });
          if (r && r.opened === false) setBanner({ type: "err", text: r.detail || tRc("当前环境无法唤起文件管理器，请复制路径手动打开") });
          else if (target === "bundle") setBanner({ type: "ok", text: tRc("已定位物料压缩包：") + (r.path || "") });
        } catch (e) { setBanner({ type: "err", text: tRc("打开产物失败：") + e.message }); }
        finally { setBusyAction(""); }
      }

      function toggleMod(id) { setMods(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]); }

      async function switchTab(id) {
        if (id === tab) return;
        if (tab === "config" && configDirtyRef.current && !(await uiConfirm({ title: tRc("离开配置页签"), message: tRc("「路径与参数配置」有未保存的修改，确定要离开吗？"), okText: tRc("离开") }))) return;
        setTab(id);
        if (id === "tasks") refreshTasks();
      }

      const warnings = [];
      if (wsDir.trim() && wsInspect && !wsInspect.error && inspectedDir === wsDir.trim()) {
        for (const key of ["backend", "frontend"]) {
          const info = wsInspect[key];
          if (!info || !info.exists) continue;
          if (key === "backend" && !bEnabled) continue;
          if (key === "frontend" && !fEnabled) continue;
          const tb = key === "backend" ? (bBranch || defaultBranch) : (fBranch || defaultBranch);
          const name = key === "backend" ? tRc("后端") : tRc("前端");
          if (info.dirty && info.branch === tb) warnings.push(name + tRc(" 当前就在目标分支 ") + tb + tRc(" 且存在未提交改动——本地模式下这些未提交改动也会被打进包里！"));
          else if (info.dirty && info.branch !== tb) warnings.push(name + tRc(" 当前在 ") + info.branch + tRc(" 且有未提交改动，切换到 ") + tb + tRc(" 会被后端拒绝（409）以保护现场。建议先提交/stash，或点击「干净模式打包」。"));
        }
      }
      const wsFresh = !!wsDir.trim() && !!wsInspect && inspectedDir === wsDir.trim() && !wsInspect.error;
      const isActiveDetail = detail && ["queued", "running", "cancel_requested"].includes(detail.status);
      const backendBase = String((dash && dash.webConsoleUrl) || "").replace(/\\/+$/, "");
      const activeCount = tasks.filter(t => ["queued", "running"].includes(t.status)).length;
      const serviceOk = !!(dash && dash.service && dash.service.ok !== false);
      const latestSuccessTask = tasks.find(t => t.is_latest_success);
      const wsDirtyCount = (wsFresh && wsInspect) ? ["backend", "frontend"].reduce((n, k) => n + (wsInspect[k] && wsInspect[k].dirty ? 1 : 0), 0) : 0;
      const uiPort = (effective && effective.port) || 18765;
      const latestSuccessSummary = latestSuccessTask ? (latestSuccessTask.plan_summary || {}) : null;
      const latestSuccessHint = latestSuccessTask
        ? [(latestSuccessSummary && latestSuccessSummary.environment || "test").toUpperCase(), ((latestSuccessSummary && latestSuccessSummary.backend && latestSuccessSummary.backend.branch) || (latestSuccessSummary && latestSuccessSummary.frontend && latestSuccessSummary.frontend.branch) || "-"), String(latestSuccessTask.created_at || "").replace("T", " ").slice(5, 16)].filter(Boolean).join(" · ")
        : tRc("完成一次成功构建后会在这里显示");

      return h("div", { className: "rc-root" },
        h("style", null, CSS),

        h("div", { className: "rc-header" },
          h("div", { className: "rc-hero" },
            h("div", { style: { display: "flex", alignItems: "center", gap: 14 } },
              h("div", { className: "rc-logo" }, h(Icon, { name: "rocket", size: 23, strokeWidth: 2 })),
              h("div", null,
                h("h2", { className: "rc-title" }, tRc("打包中心")),
                h("div", { className: "rc-subtitle" },
                  h("span", { className: "rc-pill", style: serviceOk ? { background: T.okBg, color: T.ok } : { background: T.mutedBg, color: T.sub } },
                    h("span", { className: "rc-dot" + (serviceOk ? " rc-dot-pulse" : ""), style: { background: serviceOk ? T.ok : T.dim } }),
                    serviceOk ? tRc("本地打包引擎运行中") : tRc("正在连接打包引擎…")),
                  h("span", null, tRc("内部端口 ") + ((effective && effective.port) || 18765)),
                  defaultBranch && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, h(Icon, { name: "branch", size: 11 }), tRc("默认 ") + defaultBranch)
                )
              )
            ),
            h("div", { className: "rc-lang-seg", title: "切换语言 / Switch language", style: { display: "inline-flex", alignItems: "center" } },
              h("span", { className: "rc-lang-thumb" + (rcLang === "en" ? " rc-lang-thumb-en" : "") }),
              h("button", { type: "button", className: "rc-lang-opt" + (rcLang === "zh" ? " rc-lang-opt-on" : ""), onClick: () => setRcLang("zh") }, "中文"),
              h("button", { type: "button", className: "rc-lang-opt" + (rcLang === "en" ? " rc-lang-opt-on" : ""), onClick: () => setRcLang("en") }, "EN")),
            h("button", { className: "rc-btn", onClick: () => { refreshDashboard(wsDir); refreshTasks(); loadBranches(wsDir); }, disabled: loading },
              h("span", { className: loading ? "rc-spin" : "", style: { display: "inline-flex" } }, h(Icon, { name: "refresh", size: 14 })), loading ? tRc("刷新中…") : tRc("刷新状态"))
          ),
          h("div", { className: "rc-tabs" },
            [["build", tRc("打包工作台"), "rocket"], ["git", tRc("Git 提交历史"), "branch"], ["tasks", tRc("任务与日志") + (activeCount ? " (" + activeCount + ")" : ""), "terminal"], ["config", tRc("路径与参数配置"), "settings"]].map(([id, label, icon]) =>
              h("button", { key: id, className: "rc-tab" + (tab === id ? " rc-tab-active" : ""), onClick: () => switchTab(id) }, h(Icon, { name: icon, size: 15 }), label)
            )
          )
        ),

        banner && h("div", { className: "rc-banner " + (banner.type === "ok" ? "rc-banner-ok" : banner.type === "warn" ? "rc-banner-warn" : "rc-banner-err"), style: { margin: "8px 16px 0" } },
          h("div", { style: { flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-word" } },
            h("div", null, banner.text),
            tab !== "git" && banner.is409 && h("div", { style: { marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" } },
              h("button", { className: "rc-btn rc-btn-sm", onClick: () => { setWsDir(""); setWsInspect(null); setInspectedDir(""); doStartBuild({ cleanMode: true }); } }, h(Icon, { name: "shield", size: 12 }), tRc("改用干净 worktree 模式打包远程代码")),
              h("button", { className: "rc-btn rc-btn-sm", onClick: doInspect }, tRc("重新检查工作区"))
            )
          ),
          h("button", { className: "rc-btn rc-btn-sm", style: { padding: "2px 6px", background: "transparent", border: "none" }, onClick: () => setBanner(null) }, h(Icon, { name: "x", size: 14 }))
        ),
        h(ConfirmHost, null),
        tab === "git" && h("div", { className: "rc-body", style: { paddingTop: 12, paddingBottom: 14, overflow: "hidden", display: "flex", flexDirection: "column" } },
          h("div", { style: { maxWidth: 1760, margin: "0 auto", width: "100%", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" } },
            h(GitPanel, { workspaceDir: effective && effective.workspaceDir || "", effective: effective || {}, setBanner: setBanner })
          )
        ),
        tab !== "git" && h("div", { className: "rc-body rc-scroll" },
          h("div", { className: "rc-wrap" },
            tab === "build" && h("div", null,
              h("div", { className: "rc-stats" },
                [
                  { icon: "server", tone: "ok", label: tRc("本地打包引擎"), value: serviceOk ? tRc("运行中") : tRc("连接中…"), hint: tRc("内部端口 ") + uiPort + tRc(" · 本机服务") },
                  { icon: "branch", tone: "brand", label: tRc("默认打包分支"), value: defaultBranch || "-", hint: effective && effective.defaultBranch ? tRc("当前生效：") + effective.defaultBranch : tRc("可在下方切换并保存") },
                  { icon: "folder", tone: wsDirtyCount ? "warn" : "brand", label: tRc("当前工作区"), value: !wsDir.trim() ? tRc("干净 worktree 模式") : (wsFresh ? (wsDirtyCount ? wsDirtyCount + tRc(" 个项目有未提交改动") : tRc("工作区干净")) : tRc("待检查")), hint: wsDir.trim() || tRc("留空时使用远端干净隔离 worktree 打包") },
                  { icon: "clock", tone: latestSuccessTask ? "ok" : "brand", label: tRc("最近成功构建"), value: latestSuccessTask ? "#" + latestSuccessTask.task_id.slice(0, 8) : tRc("暂无成功记录"), hint: latestSuccessHint, onClick: latestSuccessTask ? () => { logOffsetRef.current = 0; setSelectedId(latestSuccessTask.task_id); switchTab("tasks"); } : null },
                ].map((s, i) => h("div", { key: "stat-" + i, className: "rc-stat" + (s.onClick ? " rc-stat-click" : ""), onClick: s.onClick || undefined, title: s.onClick ? tRc("打开该构建的任务详情与日志") : s.hint },
                  h("div", { className: "rc-stat-icon rc-stat-tone-" + s.tone }, h(Icon, { name: s.icon, size: 18 })),
                  h("div", { className: "rc-stat-body" },
                    h("div", { className: "rc-stat-label" }, s.label),
                    h("div", { className: "rc-stat-value" }, s.value),
                    h("div", { className: "rc-stat-hint" }, s.hint)
                  )
                ))
              ),
              h("div", { className: "rc-card" },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-step" }, "1"), tRc("工作区与默认打包分支")),
                  h("span", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)" } }, tRc("分支列表实时来自远程仓库，可直接下拉选择或搜索"))
                ),
                h("div", { className: "rc-grid2" },
                  h("div", { style: { background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-layer-2))", borderRadius: 11, padding: "12px 14px", border: "1px solid var(--dsw-alias-border-l2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 } },
                      h("label", { className: "rc-label", style: { marginBottom: 0, display: "flex", alignItems: "center", gap: 6 } }, h(Icon, { name: "star", size: 13 }), tRc("默认打包分支（保存后全局生效）")),
                      h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" } }, tRc("生效：") + ((effective && effective.defaultBranch) || defaultBranch || "-"))
                    ),
                    h("div", { style: { display: "flex", gap: 8 } },
                      h("div", { style: { flex: 1, minWidth: 0 } },
                        h(BranchPicker, { value: defaultBranch, onChange: v => setDefaultBranch(v), branches: branches.backend || [], placeholder: tRc("选择或输入默认分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                      ),
                      h("button", { className: "rc-btn-primary", style: { padding: "8px 14px" }, disabled: busyAction !== "" || !defaultBranch, onClick: () => saveDefaultBranch() }, busyAction === "saveDefault" ? tRc("保存中…") : tRc("设为默认分支"))
                    ),
                    h("div", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)", marginTop: 8 } }, tRc("保存后立即写入用户配置，作为对话工具与面板默认分支。"))
                  ),
                  h("div", { style: { background: "var(--dsw-alias-bg-layer-2)", borderRadius: 11, padding: "12px 14px", border: "1px solid var(--dsw-alias-border-l2)" } },
                    h("label", { className: "rc-label", style: { display: "flex", alignItems: "center", gap: 6 } }, h(Icon, { name: "folder", size: 13 }), tRc("工作区目录（可选）")),
                    h("div", { style: { display: "flex", gap: 8 } },
                      h("input", { className: "rc-input", style: { flex: 1 }, value: wsDir, placeholder: tRc("留空 = 干净隔离 worktree 打包远端代码"), onChange: e => { setWsDir(e.target.value); setWsInspect(null); } }),
                      h("button", { className: "rc-btn", disabled: busyAction === "inspect", onClick: doInspect }, busyAction === "inspect" ? "…" : tRc("检查")),
                      wsDir && h("button", { className: "rc-btn", title: tRc("清空路径，使用干净 worktree 打包远端已提交代码"), onClick: () => { setWsDir(""); setWsInspect(null); setInspectedDir(""); } }, tRc("干净模式"))
                    )
                  )
                ),

                wsDir.trim() && wsInspect && wsInspect.error && h("div", { className: "rc-banner rc-banner-err", style: { marginTop: 12, marginBottom: 0 } },
                  h("span", null, tRc("工作区检查报错：") + wsInspect.error)
                ),
                wsDir.trim() && wsInspect && !wsInspect.error && !wsFresh && h("div", { className: "rc-banner rc-banner-warn", style: { marginTop: 12, marginBottom: 0 } },
                  h("span", { className: "rc-banner-warn-inner" }, tRc("工作区路径已修改，点击右侧「检查」查看最新分支与未提交改动状态。"))
                ),
                wsFresh && wsInspect && h("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 } },
                  [["backend", tRc("后端")], ["frontend", tRc("前端")]].map(([k, label]) => {
                    const info = wsInspect[k];
                    if (!info || !info.exists) return h("span", { key: k, className: "rc-pill", style: { background: T.mutedBg, color: T.dim } }, label + tRc("目录未找到"));
                    return h("div", { key: k, style: { display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-layer-2)", border: "1px solid var(--dsw-alias-border-l2)", fontSize: 12, flexWrap: "wrap" } },
                      h(Icon, { name: "branch", size: 13 }),
                      h("span", { style: { fontWeight: 600, color: "var(--dsw-alias-label-primary)" } }, label + "：" + info.branch),
                      h("span", { style: { fontFamily: "monospace", color: "var(--dsw-alias-label-tertiary)", fontSize: 11 } }, String(info.head || "").slice(0, 7)),
                      h("span", { className: "rc-pill", style: info.dirty ? { background: T.warnBg, color: T.warn } : { background: T.okBg, color: T.ok }, padding: "1px 8px" }, info.dirty ? tRc("有未提交改动") : tRc("工作区干净")),
                      k === "frontend" && h("span", { style: { fontSize: 11, color: info.has_node_modules ? T.ok : T.warn } }, info.has_node_modules ? tRc("依赖已装") : tRc("需装依赖"))
                    );
                  })
                ),
                warnings.map((w, i) => h("div", { key: i, className: "rc-banner rc-banner-warn", style: { marginTop: 10, marginBottom: 0 } },
                  h("div", { style: { display: "flex", gap: 8, alignItems: "flex-start" } }, h(Icon, { name: "alert", size: 15 }), h("span", { className: "rc-banner-warn-inner" }, w))
                ))
              ),

              h("div", { className: "rc-card" },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-step" }, "2"), tRc("选择打包环境与构建内容")),
                  h("div", { className: "rc-seg" },
                    [["test", tRc("test · 测试打包")], ["prod", tRc("prod · 生产打包")]].map(([v, label]) =>
                      h("button", { key: v, className: "rc-seg-btn" + (env === v ? " rc-seg-active" : ""), onClick: () => setEnv(v) }, h(Icon, { name: "shield", size: 13 }), label)
                    )
                  )
                ),
                env === "prod" && h("div", { className: "rc-banner rc-banner-warn", style: { marginBottom: 14 } }, h(Icon, { name: "alert", size: 15 }), h("span", { className: "rc-banner-warn-inner" }, tRc("生产打包仅允许生产分支（") + (policy.productionBranch || "main-dev") + tRc("），归档与独立分支会被策略拒绝。"))),

                h("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 14 } },

                  // Backend card: branch picker ALWAYS visible & editable
                  h("div", { style: { border: "1px solid " + (bEnabled ? "color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, var(--dsw-alias-border-l2))" : "var(--dsw-alias-border-l2)"), borderRadius: 12, padding: 14, background: bEnabled ? "transparent" : "var(--dsw-alias-bg-layer-2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12, flexWrap: "wrap" } },
                      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 13.5 } },
                        h("span", { className: "rc-icon-box" }, h(Icon, { name: "server", size: 15 })),
                        tRc("后端打包"),
                      ),
                      h("button", {
                        type: "button",
                        className: "rc-btn rc-btn-sm",
                        style: bEnabled
                          ? { background: T.brandBg, color: T.brand, borderColor: "color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)", fontWeight: 650 }
                          : { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", borderColor: "var(--dsw-alias-border-l2)" },
                        onClick: () => setBEnabled(!bEnabled),
                      },
                        h(Icon, { name: bEnabled ? "check" : "x", size: 13 }), bEnabled ? tRc("打包后端") : tRc("不打包后端")
                      )
                    ),
                    h("div", { style: { marginBottom: 12 } },
                      h("label", { className: "rc-label" }, tRc("后端打包分支（直接选择或搜索）")),
                      h(BranchPicker, { value: bBranch, onChange: v => { setBBranch(v); setBEnabled(true); }, branches: branches.backend || [], placeholder: defaultBranch || tRc("选择后端分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                    ),
                    bEnabled
                      ? h("div", null,
                          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 6 } },
                            h("span", { className: "rc-label", style: { marginBottom: 0 } }, mods.length ? tRc("已选 ") + mods.length + tRc(" 个模块") : tRc("不勾 = 全部模块")),
                            h("div", { style: { display: "flex", gap: 6 } },
                              h("button", { className: "rc-btn rc-btn-sm", onClick: () => setMods([]) }, tRc("全部模块")),
                              h("button", { className: "rc-btn rc-btn-sm", onClick: () => setMods(modulesMeta.map(m => m.id)) }, tRc("全选"))
                            )
                          ),
                          h("div", { style: { display: "flex", flexWrap: "wrap", gap: 7 } },
                            modulesMeta.map(m => {
                              const on = mods.includes(m.id);
                              return h("button", { key: m.id, className: "rc-chip" + (on ? " rc-chip-on" : ""), style: { flex: "1 1 135px" }, onClick: () => { setBEnabled(true); toggleMod(m.id); }, title: m.reactor || m.id },
                                h("span", { className: "rc-chip-check" }, on ? h(Icon, { name: "check", size: 11, strokeWidth: 3 }) : null),
                                h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, m.label || m.id)
                              );
                            })
                          )
                        )
                      : h("div", { style: { padding: "10px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-base)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", border: "1px dashed var(--dsw-alias-border-l2)" } }, tRc("本次跳过后端打包。选好分支或点击右上角「打包后端」即可加入。"))
                  ),

                  // Frontend card: branch picker ALWAYS visible & editable (same as backend)
                  h("div", { style: { border: "1px solid " + (fEnabled ? "color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, var(--dsw-alias-border-l2))" : "var(--dsw-alias-border-l2)"), borderRadius: 12, padding: 14, background: fEnabled ? "transparent" : "var(--dsw-alias-bg-layer-2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12, flexWrap: "wrap" } },
                      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 13.5 } },
                        h("span", { className: "rc-icon-box" }, h(Icon, { name: "layers", size: 15 })),
                        tRc("前端打包"),
                      ),
                      h("button", {
                        type: "button",
                        className: "rc-btn rc-btn-sm",
                        style: fEnabled
                          ? { background: T.brandBg, color: T.brand, borderColor: "color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)", fontWeight: 650 }
                          : { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", borderColor: "var(--dsw-alias-border-l2)" },
                        onClick: () => setFEnabled(!fEnabled),
                      },
                        h(Icon, { name: fEnabled ? "check" : "x", size: 13 }), fEnabled ? tRc("打包前端") : tRc("启用前端打包")
                      )
                    ),
                    h("div", { style: { marginBottom: 12 } },
                      h("label", { className: "rc-label" }, tRc("前端打包分支（选择分支会自动启用前端打包）")),
                      h(BranchPicker, { value: fBranch, onChange: v => { setFBranch(v); setFEnabled(true); }, branches: branches.frontend || [], placeholder: defaultBranch || tRc("选择前端分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                    ),
                    fEnabled
                      ? h("div", { style: { padding: "9px 12px", borderRadius: 9, background: T.brandBg, color: T.brand, fontSize: 12, lineHeight: 1.5 } }, tRc("✓ 已加入本次构建 · Windows 自动用 build:win，macOS/Linux 自动用 build（按 OS 自动匹配脚本）"))
                      : h("div", { style: { padding: "10px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-base)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", border: "1px dashed var(--dsw-alias-border-l2)" } }, tRc("本次暂不打包前端（前端代码未改动时可跳过）。选上面分支或点「启用前端打包」即加入。"))
                  )
                )
              ),

              h("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" } },
                h("button", { className: "rc-btn-primary", disabled: busyAction !== "", onClick: () => doStartBuild() }, h(Icon, { name: "rocket", size: 16 }), busyAction === "build" ? tRc("启动中… (") + elapsedSec + "s)" : tRc("开始打包")),
                h("button", { className: "rc-btn", style: { padding: "10px 16px" }, disabled: busyAction !== "", onClick: doPreview }, h(Icon, { name: "terminal", size: 15 }), busyAction === "preview" ? tRc("预演中… (") + elapsedSec + "s)" : tRc("预览打包命令")),
                h("span", { style: { fontSize: 12, color: "var(--dsw-alias-label-secondary)" } }, wsDir.trim() ? tRc("当前模式：本地工作区打包（请留意未提交改动提示）") : tRc("当前模式：干净 worktree 打包远程已提交代码"))
              ),

              preview && h("div", { className: "rc-card" },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: "terminal", size: 14 })), tRc("打包命令预演（不执行构建）")),
                  h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const ok = await copyText(preview.command_text || ""); setBanner(ok ? { type: "ok", text: tRc("已复制预演命令") } : { type: "warn", text: tRc("复制失败，请手动选中复制") }); } }, h(Icon, { name: "copy", size: 12 }), tRc("复制命令"))
                ),
                h("div", { className: "rc-term-body rc-scroll", style: { height: "auto", maxHeight: 240 } }, preview.command_text || JSON.stringify(preview, null, 2)),
                preview.plan && h("div", { style: { marginTop: 10, fontSize: 12, color: "var(--dsw-alias-label-secondary)", display: "flex", gap: 12, flexWrap: "wrap" } },
                  preview.plan.backend && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, tRc("后端 ") + preview.plan.backend.branch + " @ " + preview.plan.backend.short_sha),
                  preview.plan.frontend && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, tRc("前端 ") + preview.plan.frontend.branch + " @ " + preview.plan.frontend.short_sha)
                )
              )
            ),

            tab === "tasks" && h("div", { className: "rc-tasks-grid" },
              h("div", { className: "rc-card", style: { marginBottom: 0 } },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: "clock", size: 14 })), tRc("构建历史")),
                  h("button", { className: "rc-btn rc-btn-sm", onClick: refreshTasks }, tRc("刷新"))
                ),
                tasks.length === 0 ? h("div", { style: { padding: "24px 6px", textAlign: "center", color: "var(--dsw-alias-label-tertiary)", fontSize: 12 } }, tRc("暂无构建记录，去「打包工作台」发起一次吧")) :
                  h("div", { className: "rc-scroll rc-task-history-scroll" },
                    tasks.map(t => {
                      const sm = statusMeta(t.status);
                      const ps = t.plan_summary || {};
                      return h("div", { key: t.task_id, className: "rc-task-item" + (t.task_id === selectedId ? " rc-task-on" : ""), onClick: () => { logOffsetRef.current = 0; setSelectedId(t.task_id); } },
                        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 5, marginBottom: 5 } },
                          h("div", { style: { display: "flex", alignItems: "center", gap: 5, minWidth: 0 } },
                            h("span", { style: { fontWeight: 600, fontSize: 12.5 } }, (ps.environment || "test").toUpperCase() + " · " + t.task_id.slice(0, 8)),
                            t.is_latest_success && h("span", { className: "rc-pill", title: t.delete_block_reason || tRc("最近一次成功构建默认保留，不可删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 7px", fontSize: 10.5 } }, tRc("最近成功 · 保留")),
                            !t.is_latest_success && !t.can_delete && ["queued", "running", "cancel_requested"].includes(t.status) && h("span", { className: "rc-pill", title: t.delete_block_reason || tRc("构建仍在进行中，必须保留，不能删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 7px", fontSize: 10.5 } }, tRc("进行中 · 保留"))
                          ),
                          h("div", { style: { display: "flex", alignItems: "center", gap: 5, flexShrink: 0 } },
                            h("span", { className: "rc-pill", style: { background: sm.bg, color: sm.color, padding: "1px 8px", boxShadow: sm.glow || "none" } }, h("span", { className: "rc-dot" + (sm.pulse ? " rc-dot-pulse" : ""), style: { background: sm.dot } }), sm.text),
                            t.can_delete && h("button", { type: "button", className: "rc-btn rc-btn-danger rc-btn-sm", style: { padding: "2px 5px", fontSize: 10.5 }, disabled: busyAction === "delete", title: tRc("删除此历史构建记录及其产物目录（不可恢复）"), "aria-label": tRc("删除历史构建 ") + t.task_id.slice(0, 8), onClick: async e => { e.stopPropagation(); await doDeleteTask(t); } }, h(Icon, { name: "trash", size: 11 }))
                          )
                        ),
                        h("div", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } },
                          [ps.backend ? tRc("后端(") + (ps.backend.modules || []).join(",") + ")" : null, ps.frontend ? tRc("前端") : null].filter(Boolean).join(" + ") || "-"),
                        h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", marginTop: 3 } }, String(t.started_at || t.created_at || "").replace("T", " ").slice(5, 19))
                      );
                    })
                  )
                ,

              detail && detail.artifacts && detail.artifacts.length > 0 && h("div", { className: "rc-task-arts" },
                  h("div", { className: "rc-label" }, tRc("构建产物（") + detail.artifacts.length + "）"),
                  detail.artifacts.map((a, i) => h("div", { key: i, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "8px 10px", borderRadius: 9, background: "var(--dsw-alias-bg-layer-2)", marginBottom: 6 } },
                    h("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 } },
                      h("span", { className: "rc-icon-box", style: { width: 26, height: 26 } }, h(Icon, { name: "package", size: 14 })),
                      h("div", { style: { minWidth: 0 } },
                        h("div", { style: { fontSize: 12, fontWeight: 600 } }, a.name, h("span", { style: { fontWeight: 400, color: "var(--dsw-alias-label-secondary)", marginLeft: 8 } }, fmtSize(a.size))),
                        h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", wordBreak: "break-all" } }, a.path)
                      )
                    ),
                    h("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } },
                      a.id && backendBase && h("a", { className: "rc-btn rc-btn-sm", href: backendBase + "/api/artifacts/" + a.id + "/download", style: { textDecoration: "none" }, title: tRc("在浏览器中下载该物料") }, h(Icon, { name: "download", size: 11 }), tRc("下载")),
                      h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const ok = await copyText(a.path); setBanner(ok ? { type: "ok", text: tRc("已复制产物路径：") + a.path } : { type: "warn", text: tRc("复制失败，请手动选中路径复制") }); } }, h(Icon, { name: "copy", size: 11 }), tRc("复制"))
                    )
                  ))
                )
              ),

              h("div", { className: "rc-card", style: { marginBottom: 0 } },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" },
                    h("span", { className: "rc-icon-box" }, h(Icon, { name: "terminal", size: 14 })),
                    tRc("构建详情与实时日志"),
                    detail && h("span", { className: "rc-pill", style: { background: statusMeta(detail.status).bg, color: statusMeta(detail.status).color, boxShadow: statusMeta(detail.status).glow || "none" } }, statusMeta(detail.status).text),
                    detail && detail.is_latest_success && h("span", { className: "rc-pill", title: detail.delete_block_reason || tRc("最近一次成功构建默认保留，不可删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 8px" } }, tRc("最近成功 · 默认保留")),
                    detail && !detail.is_latest_success && !detail.can_delete && isActiveDetail && h("span", { className: "rc-pill", title: detail.delete_block_reason || tRc("构建仍在进行中，必须保留，不能删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 8px" } }, tRc("进行中 · 保留"))
                  ),
                  selectedId && h("div", { style: { display: "flex", gap: 7, flexWrap: "wrap" } },
                    h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const lg = await runTool("rc_logs", { task_id: selectedId, tail_bytes: 65536 }); setLogText(lg.content || ""); logOffsetRef.current = lg.offset || 0; autoScrollRef.current = true; if (logBoxRef.current) logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight; } }, tRc("拉到底部")),
                    backendBase && h("a", { className: "rc-btn rc-btn-sm", href: backendBase + "/api/builds/" + encodeURIComponent(selectedId) + "/log/download", style: { textDecoration: "none" }, title: tRc("在浏览器中下载该任务的完整构建日志") }, h(Icon, { name: "download", size: 12 }), tRc("下载日志")),
                    h("button", { className: "rc-btn rc-btn-sm", disabled: busyAction === "open", onClick: () => doOpen("folder") }, h(Icon, { name: "folder", size: 12 }), tRc("产物目录")),
                    h("button", { className: "rc-btn rc-btn-sm", disabled: busyAction === "open", onClick: () => doOpen("bundle") }, h(Icon, { name: "package", size: 12 }), tRc("物料包")),
                    detail && detail.can_delete && h("button", { className: "rc-btn rc-btn-danger rc-btn-sm", disabled: busyAction === "delete", title: tRc("删除此历史构建记录及其产物目录（不可恢复）"), onClick: () => doDeleteTask(detail) }, h(Icon, { name: "trash", size: 11 }), busyAction === "delete" ? tRc("删除中…") : tRc("删除历史构建")),
                    isActiveDetail && h("button", { className: "rc-btn rc-btn-danger rc-btn-sm", onClick: doCancel }, h(Icon, { name: "stop", size: 11 }), tRc("取消构建"))
                  )
                ),
                isActiveDetail && h("div", { className: "rc-progress", style: { marginBottom: 12 } }, h("div", { className: "rc-progress-bar" })),
                detail && detail.error && h("div", { className: "rc-banner rc-banner-err" }, h("span", null, tRc("失败原因：") + detail.error)),
                logErr && h("div", { style: { fontSize: 11.5, color: T.warn, marginBottom: 6 } }, logErr),
                selectedId ? h("div", { className: "rc-term-body rc-scroll rc-task-log-term", ref: logBoxRef, onScroll: e => { const el = e.currentTarget; autoScrollRef.current = (el.scrollHeight - el.scrollTop - el.clientHeight) < 40; } }, logText || tRc("正在加载日志…")) : h("div", { style: { padding: 40, textAlign: "center", color: "var(--dsw-alias-label-tertiary)" } }, tRc("请选择左侧任务查看日志与产物"))
              ),
            ),

            tab === "config" && h(ProjectReposPanel, {}),
            tab === "config" && h(PolicyPanel, {}),
            tab === "config" && h(ConfigPanel, {
              effective,
              onDirtyChange: (d) => { configDirtyRef.current = d; },
              onSaved: async () => { await refreshDashboard(wsDir); },
            })
          )
        )
      );
    }

    return {
      inject: ["slots"],
      apply(ctx) {
        ctx.slots.inject("conversation.view", () => ctx.slots.register({
          name: "conversation.view",
          id: "release-center",
          order: 20,
          label: () => tRc("打包中心"),
        }, ReleaseCenterView));
      },
    };
  },
});
`;let Ii=null;window.__ModuleLoader__={load(e){Ii=e}};const Ua=document.getElementById("app");try{if(new Function(kp)(),!Ii)throw new Error("打包面板脚本未注册");const e=Ii.factory(t=>{if(t==="react")return Ds;throw new Error("打包面板请求了未提供的模块: "+t)});let n=null;if(e.apply({slots:{inject(t,r){r()},register(t,r){n=r}}}),!n)throw new Error("打包面板未注册视图组件");Zc(Ua).render(Ds.createElement(n))}catch(e){Ua.innerHTML="";const n=document.createElement("div");n.style.cssText="margin:48px auto;max-width:640px;padding:24px 28px;border:1px solid #f2c5c1;background:#fdf0ef;border-radius:12px;color:#7a1a12;font-family:sans-serif;line-height:1.7;",n.textContent="打包中心网页端加载失败："+(e&&e.message?e.message:String(e))+"。请刷新重试，或检查本地打包服务日志。",Ua.appendChild(n)}
