(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))t(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&t(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();function ru(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Wl={exports:{}},_={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $n=Symbol.for("react.element"),nu=Symbol.for("react.portal"),tu=Symbol.for("react.fragment"),au=Symbol.for("react.strict_mode"),su=Symbol.for("react.profiler"),iu=Symbol.for("react.provider"),lu=Symbol.for("react.context"),ou=Symbol.for("react.forward_ref"),cu=Symbol.for("react.suspense"),uu=Symbol.for("react.memo"),du=Symbol.for("react.lazy"),zi=Symbol.iterator;function pu(e){return e===null||typeof e!="object"?null:(e=zi&&e[zi]||e["@@iterator"],typeof e=="function"?e:null)}var Ul={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hl=Object.assign,Gl={};function nn(e,r,n){this.props=e,this.context=r,this.refs=Gl,this.updater=n||Ul}nn.prototype.isReactComponent={};nn.prototype.setState=function(e,r){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,r,"setState")};nn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Vl(){}Vl.prototype=nn.prototype;function Fs(e,r,n){this.props=e,this.context=r,this.refs=Gl,this.updater=n||Ul}var Ls=Fs.prototype=new Vl;Ls.constructor=Fs;Hl(Ls,nn.prototype);Ls.isPureReactComponent=!0;var Mi=Array.isArray,$l=Object.prototype.hasOwnProperty,As={current:null},Ql={key:!0,ref:!0,__self:!0,__source:!0};function Kl(e,r,n){var t,a={},s=null,i=null;if(r!=null)for(t in r.ref!==void 0&&(i=r.ref),r.key!==void 0&&(s=""+r.key),r)$l.call(r,t)&&!Ql.hasOwnProperty(t)&&(a[t]=r[t]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var o=Array(l),u=0;u<l;u++)o[u]=arguments[u+2];a.children=o}if(e&&e.defaultProps)for(t in l=e.defaultProps,l)a[t]===void 0&&(a[t]=l[t]);return{$$typeof:$n,type:e,key:s,ref:i,props:a,_owner:As.current}}function fu(e,r){return{$$typeof:$n,type:e.type,key:r,ref:e.ref,props:e.props,_owner:e._owner}}function Os(e){return typeof e=="object"&&e!==null&&e.$$typeof===$n}function hu(e){var r={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return r[n]})}var Pi=/\/+/g;function ga(e,r){return typeof e=="object"&&e!==null&&e.key!=null?hu(""+e.key):r.toString(36)}function gt(e,r,n,t,a){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(s){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case $n:case nu:i=!0}}if(i)return i=e,a=a(i),e=t===""?"."+ga(i,0):t,Mi(a)?(n="",e!=null&&(n=e.replace(Pi,"$&/")+"/"),gt(a,r,n,"",function(u){return u})):a!=null&&(Os(a)&&(a=fu(a,n+(!a.key||i&&i.key===a.key?"":(""+a.key).replace(Pi,"$&/")+"/")+e)),r.push(a)),1;if(i=0,t=t===""?".":t+":",Mi(e))for(var l=0;l<e.length;l++){s=e[l];var o=t+ga(s,l);i+=gt(s,r,n,o,a)}else if(o=pu(e),typeof o=="function")for(e=o.call(e),l=0;!(s=e.next()).done;)s=s.value,o=t+ga(s,l++),i+=gt(s,r,n,o,a);else if(s==="object")throw r=String(e),Error("Objects are not valid as a React child (found: "+(r==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":r)+"). If you meant to render a collection of children, use an array instead.");return i}function Zn(e,r,n){if(e==null)return e;var t=[],a=0;return gt(e,t,"","",function(s){return r.call(n,s,a++)}),t}function mu(e){if(e._status===-1){var r=e._result;r=r(),r.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=r)}if(e._status===1)return e._result.default;throw e._result}var ie={current:null},vt={transition:null},gu={ReactCurrentDispatcher:ie,ReactCurrentBatchConfig:vt,ReactCurrentOwner:As};function Yl(){throw Error("act(...) is not supported in production builds of React.")}_.Children={map:Zn,forEach:function(e,r,n){Zn(e,function(){r.apply(this,arguments)},n)},count:function(e){var r=0;return Zn(e,function(){r++}),r},toArray:function(e){return Zn(e,function(r){return r})||[]},only:function(e){if(!Os(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};_.Component=nn;_.Fragment=tu;_.Profiler=su;_.PureComponent=Fs;_.StrictMode=au;_.Suspense=cu;_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gu;_.act=Yl;_.cloneElement=function(e,r,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var t=Hl({},e.props),a=e.key,s=e.ref,i=e._owner;if(r!=null){if(r.ref!==void 0&&(s=r.ref,i=As.current),r.key!==void 0&&(a=""+r.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(o in r)$l.call(r,o)&&!Ql.hasOwnProperty(o)&&(t[o]=r[o]===void 0&&l!==void 0?l[o]:r[o])}var o=arguments.length-2;if(o===1)t.children=n;else if(1<o){l=Array(o);for(var u=0;u<o;u++)l[u]=arguments[u+2];t.children=l}return{$$typeof:$n,type:e.type,key:a,ref:s,props:t,_owner:i}};_.createContext=function(e){return e={$$typeof:lu,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:iu,_context:e},e.Consumer=e};_.createElement=Kl;_.createFactory=function(e){var r=Kl.bind(null,e);return r.type=e,r};_.createRef=function(){return{current:null}};_.forwardRef=function(e){return{$$typeof:ou,render:e}};_.isValidElement=Os;_.lazy=function(e){return{$$typeof:du,_payload:{_status:-1,_result:e},_init:mu}};_.memo=function(e,r){return{$$typeof:uu,type:e,compare:r===void 0?null:r}};_.startTransition=function(e){var r=vt.transition;vt.transition={};try{e()}finally{vt.transition=r}};_.unstable_act=Yl;_.useCallback=function(e,r){return ie.current.useCallback(e,r)};_.useContext=function(e){return ie.current.useContext(e)};_.useDebugValue=function(){};_.useDeferredValue=function(e){return ie.current.useDeferredValue(e)};_.useEffect=function(e,r){return ie.current.useEffect(e,r)};_.useId=function(){return ie.current.useId()};_.useImperativeHandle=function(e,r,n){return ie.current.useImperativeHandle(e,r,n)};_.useInsertionEffect=function(e,r){return ie.current.useInsertionEffect(e,r)};_.useLayoutEffect=function(e,r){return ie.current.useLayoutEffect(e,r)};_.useMemo=function(e,r){return ie.current.useMemo(e,r)};_.useReducer=function(e,r,n){return ie.current.useReducer(e,r,n)};_.useRef=function(e){return ie.current.useRef(e)};_.useState=function(e){return ie.current.useState(e)};_.useSyncExternalStore=function(e,r,n){return ie.current.useSyncExternalStore(e,r,n)};_.useTransition=function(){return ie.current.useTransition()};_.version="18.3.1";Wl.exports=_;var Xl=Wl.exports;const Di=ru(Xl);var Jl={exports:{}},ve={},ql={exports:{}},Zl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function r(R,T){var B=R.length;R.push(T);e:for(;0<B;){var H=B-1>>>1,K=R[H];if(0<a(K,T))R[H]=T,R[B]=K,B=H;else break e}}function n(R){return R.length===0?null:R[0]}function t(R){if(R.length===0)return null;var T=R[0],B=R.pop();if(B!==T){R[0]=B;e:for(var H=0,K=R.length,Jn=K>>>1;H<Jn;){var hr=2*(H+1)-1,ma=R[hr],mr=hr+1,qn=R[mr];if(0>a(ma,B))mr<K&&0>a(qn,ma)?(R[H]=qn,R[mr]=B,H=mr):(R[H]=ma,R[hr]=B,H=hr);else if(mr<K&&0>a(qn,B))R[H]=qn,R[mr]=B,H=mr;else break e}}return T}function a(R,T){var B=R.sortIndex-T.sortIndex;return B!==0?B:R.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var i=Date,l=i.now();e.unstable_now=function(){return i.now()-l}}var o=[],u=[],m=1,h=null,f=3,y=!1,b=!1,w=!1,F=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(R){for(var T=n(u);T!==null;){if(T.callback===null)t(u);else if(T.startTime<=R)t(u),T.sortIndex=T.expirationTime,r(o,T);else break;T=n(u)}}function g(R){if(w=!1,p(R),!b)if(n(o)!==null)b=!0,fa(k);else{var T=n(u);T!==null&&ha(g,T.startTime-R)}}function k(R,T){b=!1,w&&(w=!1,d(N),N=-1),y=!0;var B=f;try{for(p(T),h=n(o);h!==null&&(!(h.expirationTime>T)||R&&!Ce());){var H=h.callback;if(typeof H=="function"){h.callback=null,f=h.priorityLevel;var K=H(h.expirationTime<=T);T=e.unstable_now(),typeof K=="function"?h.callback=K:h===n(o)&&t(o),p(T)}else t(o);h=n(o)}if(h!==null)var Jn=!0;else{var hr=n(u);hr!==null&&ha(g,hr.startTime-T),Jn=!1}return Jn}finally{h=null,f=B,y=!1}}var S=!1,C=null,N=-1,U=5,E=-1;function Ce(){return!(e.unstable_now()-E<U)}function sn(){if(C!==null){var R=e.unstable_now();E=R;var T=!0;try{T=C(!0,R)}finally{T?ln():(S=!1,C=null)}}else S=!1}var ln;if(typeof c=="function")ln=function(){c(sn)};else if(typeof MessageChannel<"u"){var Ei=new MessageChannel,eu=Ei.port2;Ei.port1.onmessage=sn,ln=function(){eu.postMessage(null)}}else ln=function(){F(sn,0)};function fa(R){C=R,S||(S=!0,ln())}function ha(R,T){N=F(function(){R(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){b||y||(b=!0,fa(k))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(o)},e.unstable_next=function(R){switch(f){case 1:case 2:case 3:var T=3;break;default:T=f}var B=f;f=T;try{return R()}finally{f=B}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,T){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var B=f;f=R;try{return T()}finally{f=B}},e.unstable_scheduleCallback=function(R,T,B){var H=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?H+B:H):B=H,R){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=B+K,R={id:m++,callback:T,priorityLevel:R,startTime:B,expirationTime:K,sortIndex:-1},B>H?(R.sortIndex=B,r(u,R),n(o)===null&&R===n(u)&&(w?(d(N),N=-1):w=!0,ha(g,B-H))):(R.sortIndex=K,r(o,R),b||y||(b=!0,fa(k))),R},e.unstable_shouldYield=Ce,e.unstable_wrapCallback=function(R){var T=f;return function(){var B=f;f=T;try{return R.apply(this,arguments)}finally{f=B}}}})(Zl);ql.exports=Zl;var vu=ql.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yu=Xl,ge=vu;function v(e){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)r+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var eo=new Set,_n={};function Br(e,r){Yr(e,r),Yr(e+"Capture",r)}function Yr(e,r){for(_n[e]=r,e=0;e<r.length;e++)eo.add(r[e])}var He=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ha=Object.prototype.hasOwnProperty,bu=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ii={},Fi={};function wu(e){return Ha.call(Fi,e)?!0:Ha.call(Ii,e)?!1:bu.test(e)?Fi[e]=!0:(Ii[e]=!0,!1)}function xu(e,r,n,t){if(n!==null&&n.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return t?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ku(e,r,n,t){if(r===null||typeof r>"u"||xu(e,r,n,t))return!0;if(t)return!1;if(n!==null)switch(n.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function le(e,r,n,t,a,s,i){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=t,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=r,this.sanitizeURL=s,this.removeEmptyString=i}var Z={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Z[e]=new le(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var r=e[0];Z[r]=new le(r,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Z[e]=new le(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Z[e]=new le(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Z[e]=new le(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Z[e]=new le(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Z[e]=new le(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Z[e]=new le(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Z[e]=new le(e,5,!1,e.toLowerCase(),null,!1,!1)});var js=/[\-:]([a-z])/g;function Ws(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var r=e.replace(js,Ws);Z[r]=new le(r,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var r=e.replace(js,Ws);Z[r]=new le(r,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var r=e.replace(js,Ws);Z[r]=new le(r,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Z[e]=new le(e,1,!1,e.toLowerCase(),null,!1,!1)});Z.xlinkHref=new le("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Z[e]=new le(e,1,!1,e.toLowerCase(),null,!0,!0)});function Us(e,r,n,t){var a=Z.hasOwnProperty(r)?Z[r]:null;(a!==null?a.type!==0:t||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(ku(r,n,a,t)&&(n=null),t||a===null?wu(r)&&(n===null?e.removeAttribute(r):e.setAttribute(r,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(r=a.attributeName,t=a.attributeNamespace,n===null?e.removeAttribute(r):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,t?e.setAttributeNS(t,r,n):e.setAttribute(r,n))))}var Qe=yu.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,et=Symbol.for("react.element"),zr=Symbol.for("react.portal"),Mr=Symbol.for("react.fragment"),Hs=Symbol.for("react.strict_mode"),Ga=Symbol.for("react.profiler"),ro=Symbol.for("react.provider"),no=Symbol.for("react.context"),Gs=Symbol.for("react.forward_ref"),Va=Symbol.for("react.suspense"),$a=Symbol.for("react.suspense_list"),Vs=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),to=Symbol.for("react.offscreen"),Li=Symbol.iterator;function on(e){return e===null||typeof e!="object"?null:(e=Li&&e[Li]||e["@@iterator"],typeof e=="function"?e:null)}var j=Object.assign,va;function gn(e){if(va===void 0)try{throw Error()}catch(n){var r=n.stack.trim().match(/\n( *(at )?)/);va=r&&r[1]||""}return`
`+va+e}var ya=!1;function ba(e,r){if(!e||ya)return"";ya=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(u){var t=u}Reflect.construct(e,[],r)}else{try{r.call()}catch(u){t=u}e.call(r.prototype)}else{try{throw Error()}catch(u){t=u}e()}}catch(u){if(u&&t&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),s=t.stack.split(`
`),i=a.length-1,l=s.length-1;1<=i&&0<=l&&a[i]!==s[l];)l--;for(;1<=i&&0<=l;i--,l--)if(a[i]!==s[l]){if(i!==1||l!==1)do if(i--,l--,0>l||a[i]!==s[l]){var o=`
`+a[i].replace(" at new "," at ");return e.displayName&&o.includes("<anonymous>")&&(o=o.replace("<anonymous>",e.displayName)),o}while(1<=i&&0<=l);break}}}finally{ya=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?gn(e):""}function Ru(e){switch(e.tag){case 5:return gn(e.type);case 16:return gn("Lazy");case 13:return gn("Suspense");case 19:return gn("SuspenseList");case 0:case 2:case 15:return e=ba(e.type,!1),e;case 11:return e=ba(e.type.render,!1),e;case 1:return e=ba(e.type,!0),e;default:return""}}function Qa(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Mr:return"Fragment";case zr:return"Portal";case Ga:return"Profiler";case Hs:return"StrictMode";case Va:return"Suspense";case $a:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case no:return(e.displayName||"Context")+".Consumer";case ro:return(e._context.displayName||"Context")+".Provider";case Gs:var r=e.render;return e=e.displayName,e||(e=r.displayName||r.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vs:return r=e.displayName||null,r!==null?r:Qa(e.type)||"Memo";case Ye:r=e._payload,e=e._init;try{return Qa(e(r))}catch{}}return null}function Su(e){var r=e.type;switch(e.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=r.render,e=e.displayName||e.name||"",r.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Qa(r);case 8:return r===Hs?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function cr(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ao(e){var r=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Cu(e){var r=ao(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,r),t=""+e[r];if(!e.hasOwnProperty(r)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,s=n.set;return Object.defineProperty(e,r,{configurable:!0,get:function(){return a.call(this)},set:function(i){t=""+i,s.call(this,i)}}),Object.defineProperty(e,r,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(i){t=""+i},stopTracking:function(){e._valueTracker=null,delete e[r]}}}}function rt(e){e._valueTracker||(e._valueTracker=Cu(e))}function so(e){if(!e)return!1;var r=e._valueTracker;if(!r)return!0;var n=r.getValue(),t="";return e&&(t=ao(e)?e.checked?"true":"false":e.value),e=t,e!==n?(r.setValue(e),!0):!1}function Bt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ka(e,r){var n=r.checked;return j({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ai(e,r){var n=r.defaultValue==null?"":r.defaultValue,t=r.checked!=null?r.checked:r.defaultChecked;n=cr(r.value!=null?r.value:n),e._wrapperState={initialChecked:t,initialValue:n,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function io(e,r){r=r.checked,r!=null&&Us(e,"checked",r,!1)}function Ya(e,r){io(e,r);var n=cr(r.value),t=r.type;if(n!=null)t==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(t==="submit"||t==="reset"){e.removeAttribute("value");return}r.hasOwnProperty("value")?Xa(e,r.type,n):r.hasOwnProperty("defaultValue")&&Xa(e,r.type,cr(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(e.defaultChecked=!!r.defaultChecked)}function Oi(e,r,n){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var t=r.type;if(!(t!=="submit"&&t!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+e._wrapperState.initialValue,n||r===e.value||(e.value=r),e.defaultValue=r}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Xa(e,r,n){(r!=="number"||Bt(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var vn=Array.isArray;function Hr(e,r,n,t){if(e=e.options,r){r={};for(var a=0;a<n.length;a++)r["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=r.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&t&&(e[n].defaultSelected=!0)}else{for(n=""+cr(n),r=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,t&&(e[a].defaultSelected=!0);return}r!==null||e[a].disabled||(r=e[a])}r!==null&&(r.selected=!0)}}function Ja(e,r){if(r.dangerouslySetInnerHTML!=null)throw Error(v(91));return j({},r,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ji(e,r){var n=r.value;if(n==null){if(n=r.children,r=r.defaultValue,n!=null){if(r!=null)throw Error(v(92));if(vn(n)){if(1<n.length)throw Error(v(93));n=n[0]}r=n}r==null&&(r=""),n=r}e._wrapperState={initialValue:cr(n)}}function lo(e,r){var n=cr(r.value),t=cr(r.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),r.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),t!=null&&(e.defaultValue=""+t)}function Wi(e){var r=e.textContent;r===e._wrapperState.initialValue&&r!==""&&r!==null&&(e.value=r)}function oo(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qa(e,r){return e==null||e==="http://www.w3.org/1999/xhtml"?oo(r):e==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var nt,co=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,n,t,a){MSApp.execUnsafeLocalFunction(function(){return e(r,n,t,a)})}:e}(function(e,r){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=r;else{for(nt=nt||document.createElement("div"),nt.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=nt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;r.firstChild;)e.appendChild(r.firstChild)}});function En(e,r){if(r){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=r;return}}e.textContent=r}var wn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Nu=["Webkit","ms","Moz","O"];Object.keys(wn).forEach(function(e){Nu.forEach(function(r){r=r+e.charAt(0).toUpperCase()+e.substring(1),wn[r]=wn[e]})});function uo(e,r,n){return r==null||typeof r=="boolean"||r===""?"":n||typeof r!="number"||r===0||wn.hasOwnProperty(e)&&wn[e]?(""+r).trim():r+"px"}function po(e,r){e=e.style;for(var n in r)if(r.hasOwnProperty(n)){var t=n.indexOf("--")===0,a=uo(n,r[n],t);n==="float"&&(n="cssFloat"),t?e.setProperty(n,a):e[n]=a}}var Tu=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Za(e,r){if(r){if(Tu[e]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(v(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(v(61))}if(r.style!=null&&typeof r.style!="object")throw Error(v(62))}}function es(e,r){if(e.indexOf("-")===-1)return typeof r.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rs=null;function $s(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ns=null,Gr=null,Vr=null;function Ui(e){if(e=Yn(e)){if(typeof ns!="function")throw Error(v(280));var r=e.stateNode;r&&(r=na(r),ns(e.stateNode,e.type,r))}}function fo(e){Gr?Vr?Vr.push(e):Vr=[e]:Gr=e}function ho(){if(Gr){var e=Gr,r=Vr;if(Vr=Gr=null,Ui(e),r)for(e=0;e<r.length;e++)Ui(r[e])}}function mo(e,r){return e(r)}function go(){}var wa=!1;function vo(e,r,n){if(wa)return e(r,n);wa=!0;try{return mo(e,r,n)}finally{wa=!1,(Gr!==null||Vr!==null)&&(go(),ho())}}function zn(e,r){var n=e.stateNode;if(n===null)return null;var t=na(n);if(t===null)return null;n=t[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(t=!t.disabled)||(e=e.type,t=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!t;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(v(231,r,typeof n));return n}var ts=!1;if(He)try{var cn={};Object.defineProperty(cn,"passive",{get:function(){ts=!0}}),window.addEventListener("test",cn,cn),window.removeEventListener("test",cn,cn)}catch{ts=!1}function Bu(e,r,n,t,a,s,i,l,o){var u=Array.prototype.slice.call(arguments,3);try{r.apply(n,u)}catch(m){this.onError(m)}}var xn=!1,_t=null,Et=!1,as=null,_u={onError:function(e){xn=!0,_t=e}};function Eu(e,r,n,t,a,s,i,l,o){xn=!1,_t=null,Bu.apply(_u,arguments)}function zu(e,r,n,t,a,s,i,l,o){if(Eu.apply(this,arguments),xn){if(xn){var u=_t;xn=!1,_t=null}else throw Error(v(198));Et||(Et=!0,as=u)}}function _r(e){var r=e,n=e;if(e.alternate)for(;r.return;)r=r.return;else{e=r;do r=e,r.flags&4098&&(n=r.return),e=r.return;while(e)}return r.tag===3?n:null}function yo(e){if(e.tag===13){var r=e.memoizedState;if(r===null&&(e=e.alternate,e!==null&&(r=e.memoizedState)),r!==null)return r.dehydrated}return null}function Hi(e){if(_r(e)!==e)throw Error(v(188))}function Mu(e){var r=e.alternate;if(!r){if(r=_r(e),r===null)throw Error(v(188));return r!==e?null:e}for(var n=e,t=r;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(t=a.return,t!==null){n=t;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return Hi(a),e;if(s===t)return Hi(a),r;s=s.sibling}throw Error(v(188))}if(n.return!==t.return)n=a,t=s;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,t=s;break}if(l===t){i=!0,t=a,n=s;break}l=l.sibling}if(!i){for(l=s.child;l;){if(l===n){i=!0,n=s,t=a;break}if(l===t){i=!0,t=s,n=a;break}l=l.sibling}if(!i)throw Error(v(189))}}if(n.alternate!==t)throw Error(v(190))}if(n.tag!==3)throw Error(v(188));return n.stateNode.current===n?e:r}function bo(e){return e=Mu(e),e!==null?wo(e):null}function wo(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var r=wo(e);if(r!==null)return r;e=e.sibling}return null}var xo=ge.unstable_scheduleCallback,Gi=ge.unstable_cancelCallback,Pu=ge.unstable_shouldYield,Du=ge.unstable_requestPaint,G=ge.unstable_now,Iu=ge.unstable_getCurrentPriorityLevel,Qs=ge.unstable_ImmediatePriority,ko=ge.unstable_UserBlockingPriority,zt=ge.unstable_NormalPriority,Fu=ge.unstable_LowPriority,Ro=ge.unstable_IdlePriority,qt=null,Fe=null;function Lu(e){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(qt,e,void 0,(e.current.flags&128)===128)}catch{}}var Ee=Math.clz32?Math.clz32:ju,Au=Math.log,Ou=Math.LN2;function ju(e){return e>>>=0,e===0?32:31-(Au(e)/Ou|0)|0}var tt=64,at=4194304;function yn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Mt(e,r){var n=e.pendingLanes;if(n===0)return 0;var t=0,a=e.suspendedLanes,s=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~a;l!==0?t=yn(l):(s&=i,s!==0&&(t=yn(s)))}else i=n&~a,i!==0?t=yn(i):s!==0&&(t=yn(s));if(t===0)return 0;if(r!==0&&r!==t&&!(r&a)&&(a=t&-t,s=r&-r,a>=s||a===16&&(s&4194240)!==0))return r;if(t&4&&(t|=n&16),r=e.entangledLanes,r!==0)for(e=e.entanglements,r&=t;0<r;)n=31-Ee(r),a=1<<n,t|=e[n],r&=~a;return t}function Wu(e,r){switch(e){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Uu(e,r){for(var n=e.suspendedLanes,t=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes;0<s;){var i=31-Ee(s),l=1<<i,o=a[i];o===-1?(!(l&n)||l&t)&&(a[i]=Wu(l,r)):o<=r&&(e.expiredLanes|=l),s&=~l}}function ss(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function So(){var e=tt;return tt<<=1,!(tt&4194240)&&(tt=64),e}function xa(e){for(var r=[],n=0;31>n;n++)r.push(e);return r}function Qn(e,r,n){e.pendingLanes|=r,r!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,r=31-Ee(r),e[r]=n}function Hu(e,r){var n=e.pendingLanes&~r;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=r,e.mutableReadLanes&=r,e.entangledLanes&=r,r=e.entanglements;var t=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-Ee(n),s=1<<a;r[a]=0,t[a]=-1,e[a]=-1,n&=~s}}function Ks(e,r){var n=e.entangledLanes|=r;for(e=e.entanglements;n;){var t=31-Ee(n),a=1<<t;a&r|e[t]&r&&(e[t]|=r),n&=~a}}var M=0;function Co(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var No,Ys,To,Bo,_o,is=!1,st=[],rr=null,nr=null,tr=null,Mn=new Map,Pn=new Map,Je=[],Gu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Vi(e,r){switch(e){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":nr=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":Mn.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pn.delete(r.pointerId)}}function un(e,r,n,t,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:r,domEventName:n,eventSystemFlags:t,nativeEvent:s,targetContainers:[a]},r!==null&&(r=Yn(r),r!==null&&Ys(r)),e):(e.eventSystemFlags|=t,r=e.targetContainers,a!==null&&r.indexOf(a)===-1&&r.push(a),e)}function Vu(e,r,n,t,a){switch(r){case"focusin":return rr=un(rr,e,r,n,t,a),!0;case"dragenter":return nr=un(nr,e,r,n,t,a),!0;case"mouseover":return tr=un(tr,e,r,n,t,a),!0;case"pointerover":var s=a.pointerId;return Mn.set(s,un(Mn.get(s)||null,e,r,n,t,a)),!0;case"gotpointercapture":return s=a.pointerId,Pn.set(s,un(Pn.get(s)||null,e,r,n,t,a)),!0}return!1}function Eo(e){var r=yr(e.target);if(r!==null){var n=_r(r);if(n!==null){if(r=n.tag,r===13){if(r=yo(n),r!==null){e.blockedOn=r,_o(e.priority,function(){To(n)});return}}else if(r===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function yt(e){if(e.blockedOn!==null)return!1;for(var r=e.targetContainers;0<r.length;){var n=ls(e.domEventName,e.eventSystemFlags,r[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var t=new n.constructor(n.type,n);rs=t,n.target.dispatchEvent(t),rs=null}else return r=Yn(n),r!==null&&Ys(r),e.blockedOn=n,!1;r.shift()}return!0}function $i(e,r,n){yt(e)&&n.delete(r)}function $u(){is=!1,rr!==null&&yt(rr)&&(rr=null),nr!==null&&yt(nr)&&(nr=null),tr!==null&&yt(tr)&&(tr=null),Mn.forEach($i),Pn.forEach($i)}function dn(e,r){e.blockedOn===r&&(e.blockedOn=null,is||(is=!0,ge.unstable_scheduleCallback(ge.unstable_NormalPriority,$u)))}function Dn(e){function r(a){return dn(a,e)}if(0<st.length){dn(st[0],e);for(var n=1;n<st.length;n++){var t=st[n];t.blockedOn===e&&(t.blockedOn=null)}}for(rr!==null&&dn(rr,e),nr!==null&&dn(nr,e),tr!==null&&dn(tr,e),Mn.forEach(r),Pn.forEach(r),n=0;n<Je.length;n++)t=Je[n],t.blockedOn===e&&(t.blockedOn=null);for(;0<Je.length&&(n=Je[0],n.blockedOn===null);)Eo(n),n.blockedOn===null&&Je.shift()}var $r=Qe.ReactCurrentBatchConfig,Pt=!0;function Qu(e,r,n,t){var a=M,s=$r.transition;$r.transition=null;try{M=1,Xs(e,r,n,t)}finally{M=a,$r.transition=s}}function Ku(e,r,n,t){var a=M,s=$r.transition;$r.transition=null;try{M=4,Xs(e,r,n,t)}finally{M=a,$r.transition=s}}function Xs(e,r,n,t){if(Pt){var a=ls(e,r,n,t);if(a===null)za(e,r,t,Dt,n),Vi(e,t);else if(Vu(a,e,r,n,t))t.stopPropagation();else if(Vi(e,t),r&4&&-1<Gu.indexOf(e)){for(;a!==null;){var s=Yn(a);if(s!==null&&No(s),s=ls(e,r,n,t),s===null&&za(e,r,t,Dt,n),s===a)break;a=s}a!==null&&t.stopPropagation()}else za(e,r,t,null,n)}}var Dt=null;function ls(e,r,n,t){if(Dt=null,e=$s(t),e=yr(e),e!==null)if(r=_r(e),r===null)e=null;else if(n=r.tag,n===13){if(e=yo(r),e!==null)return e;e=null}else if(n===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;e=null}else r!==e&&(e=null);return Dt=e,null}function zo(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Iu()){case Qs:return 1;case ko:return 4;case zt:case Fu:return 16;case Ro:return 536870912;default:return 16}default:return 16}}var Ze=null,Js=null,bt=null;function Mo(){if(bt)return bt;var e,r=Js,n=r.length,t,a="value"in Ze?Ze.value:Ze.textContent,s=a.length;for(e=0;e<n&&r[e]===a[e];e++);var i=n-e;for(t=1;t<=i&&r[n-t]===a[s-t];t++);return bt=a.slice(e,1<t?1-t:void 0)}function wt(e){var r=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&r===13&&(e=13)):e=r,e===10&&(e=13),32<=e||e===13?e:0}function it(){return!0}function Qi(){return!1}function ye(e){function r(n,t,a,s,i){this._reactName=n,this._targetInst=a,this.type=t,this.nativeEvent=s,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?it:Qi,this.isPropagationStopped=Qi,this}return j(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=it)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=it)},persist:function(){},isPersistent:it}),r}var tn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qs=ye(tn),Kn=j({},tn,{view:0,detail:0}),Yu=ye(Kn),ka,Ra,pn,Zt=j({},Kn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==pn&&(pn&&e.type==="mousemove"?(ka=e.screenX-pn.screenX,Ra=e.screenY-pn.screenY):Ra=ka=0,pn=e),ka)},movementY:function(e){return"movementY"in e?e.movementY:Ra}}),Ki=ye(Zt),Xu=j({},Zt,{dataTransfer:0}),Ju=ye(Xu),qu=j({},Kn,{relatedTarget:0}),Sa=ye(qu),Zu=j({},tn,{animationName:0,elapsedTime:0,pseudoElement:0}),ed=ye(Zu),rd=j({},tn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),nd=ye(rd),td=j({},tn,{data:0}),Yi=ye(td),ad={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},id={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ld(e){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(e):(e=id[e])?!!r[e]:!1}function Zs(){return ld}var od=j({},Kn,{key:function(e){if(e.key){var r=ad[e.key]||e.key;if(r!=="Unidentified")return r}return e.type==="keypress"?(e=wt(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?sd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zs,charCode:function(e){return e.type==="keypress"?wt(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wt(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cd=ye(od),ud=j({},Zt,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xi=ye(ud),dd=j({},Kn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zs}),pd=ye(dd),fd=j({},tn,{propertyName:0,elapsedTime:0,pseudoElement:0}),hd=ye(fd),md=j({},Zt,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gd=ye(md),vd=[9,13,27,32],ei=He&&"CompositionEvent"in window,kn=null;He&&"documentMode"in document&&(kn=document.documentMode);var yd=He&&"TextEvent"in window&&!kn,Po=He&&(!ei||kn&&8<kn&&11>=kn),Ji=" ",qi=!1;function Do(e,r){switch(e){case"keyup":return vd.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Io(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Pr=!1;function bd(e,r){switch(e){case"compositionend":return Io(r);case"keypress":return r.which!==32?null:(qi=!0,Ji);case"textInput":return e=r.data,e===Ji&&qi?null:e;default:return null}}function wd(e,r){if(Pr)return e==="compositionend"||!ei&&Do(e,r)?(e=Mo(),bt=Js=Ze=null,Pr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Po&&r.locale!=="ko"?null:r.data;default:return null}}var xd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zi(e){var r=e&&e.nodeName&&e.nodeName.toLowerCase();return r==="input"?!!xd[e.type]:r==="textarea"}function Fo(e,r,n,t){fo(t),r=It(r,"onChange"),0<r.length&&(n=new qs("onChange","change",null,n,t),e.push({event:n,listeners:r}))}var Rn=null,In=null;function kd(e){Qo(e,0)}function ea(e){var r=Fr(e);if(so(r))return e}function Rd(e,r){if(e==="change")return r}var Lo=!1;if(He){var Ca;if(He){var Na="oninput"in document;if(!Na){var el=document.createElement("div");el.setAttribute("oninput","return;"),Na=typeof el.oninput=="function"}Ca=Na}else Ca=!1;Lo=Ca&&(!document.documentMode||9<document.documentMode)}function rl(){Rn&&(Rn.detachEvent("onpropertychange",Ao),In=Rn=null)}function Ao(e){if(e.propertyName==="value"&&ea(In)){var r=[];Fo(r,In,e,$s(e)),vo(kd,r)}}function Sd(e,r,n){e==="focusin"?(rl(),Rn=r,In=n,Rn.attachEvent("onpropertychange",Ao)):e==="focusout"&&rl()}function Cd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ea(In)}function Nd(e,r){if(e==="click")return ea(r)}function Td(e,r){if(e==="input"||e==="change")return ea(r)}function Bd(e,r){return e===r&&(e!==0||1/e===1/r)||e!==e&&r!==r}var Me=typeof Object.is=="function"?Object.is:Bd;function Fn(e,r){if(Me(e,r))return!0;if(typeof e!="object"||e===null||typeof r!="object"||r===null)return!1;var n=Object.keys(e),t=Object.keys(r);if(n.length!==t.length)return!1;for(t=0;t<n.length;t++){var a=n[t];if(!Ha.call(r,a)||!Me(e[a],r[a]))return!1}return!0}function nl(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function tl(e,r){var n=nl(e);e=0;for(var t;n;){if(n.nodeType===3){if(t=e+n.textContent.length,e<=r&&t>=r)return{node:n,offset:r-e};e=t}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=nl(n)}}function Oo(e,r){return e&&r?e===r?!0:e&&e.nodeType===3?!1:r&&r.nodeType===3?Oo(e,r.parentNode):"contains"in e?e.contains(r):e.compareDocumentPosition?!!(e.compareDocumentPosition(r)&16):!1:!1}function jo(){for(var e=window,r=Bt();r instanceof e.HTMLIFrameElement;){try{var n=typeof r.contentWindow.location.href=="string"}catch{n=!1}if(n)e=r.contentWindow;else break;r=Bt(e.document)}return r}function ri(e){var r=e&&e.nodeName&&e.nodeName.toLowerCase();return r&&(r==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||r==="textarea"||e.contentEditable==="true")}function _d(e){var r=jo(),n=e.focusedElem,t=e.selectionRange;if(r!==n&&n&&n.ownerDocument&&Oo(n.ownerDocument.documentElement,n)){if(t!==null&&ri(n)){if(r=t.start,e=t.end,e===void 0&&(e=r),"selectionStart"in n)n.selectionStart=r,n.selectionEnd=Math.min(e,n.value.length);else if(e=(r=n.ownerDocument||document)&&r.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,s=Math.min(t.start,a);t=t.end===void 0?s:Math.min(t.end,a),!e.extend&&s>t&&(a=t,t=s,s=a),a=tl(n,s);var i=tl(n,t);a&&i&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(r=r.createRange(),r.setStart(a.node,a.offset),e.removeAllRanges(),s>t?(e.addRange(r),e.extend(i.node,i.offset)):(r.setEnd(i.node,i.offset),e.addRange(r)))}}for(r=[],e=n;e=e.parentNode;)e.nodeType===1&&r.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<r.length;n++)e=r[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ed=He&&"documentMode"in document&&11>=document.documentMode,Dr=null,os=null,Sn=null,cs=!1;function al(e,r,n){var t=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;cs||Dr==null||Dr!==Bt(t)||(t=Dr,"selectionStart"in t&&ri(t)?t={start:t.selectionStart,end:t.selectionEnd}:(t=(t.ownerDocument&&t.ownerDocument.defaultView||window).getSelection(),t={anchorNode:t.anchorNode,anchorOffset:t.anchorOffset,focusNode:t.focusNode,focusOffset:t.focusOffset}),Sn&&Fn(Sn,t)||(Sn=t,t=It(os,"onSelect"),0<t.length&&(r=new qs("onSelect","select",null,r,n),e.push({event:r,listeners:t}),r.target=Dr)))}function lt(e,r){var n={};return n[e.toLowerCase()]=r.toLowerCase(),n["Webkit"+e]="webkit"+r,n["Moz"+e]="moz"+r,n}var Ir={animationend:lt("Animation","AnimationEnd"),animationiteration:lt("Animation","AnimationIteration"),animationstart:lt("Animation","AnimationStart"),transitionend:lt("Transition","TransitionEnd")},Ta={},Wo={};He&&(Wo=document.createElement("div").style,"AnimationEvent"in window||(delete Ir.animationend.animation,delete Ir.animationiteration.animation,delete Ir.animationstart.animation),"TransitionEvent"in window||delete Ir.transitionend.transition);function ra(e){if(Ta[e])return Ta[e];if(!Ir[e])return e;var r=Ir[e],n;for(n in r)if(r.hasOwnProperty(n)&&n in Wo)return Ta[e]=r[n];return e}var Uo=ra("animationend"),Ho=ra("animationiteration"),Go=ra("animationstart"),Vo=ra("transitionend"),$o=new Map,sl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dr(e,r){$o.set(e,r),Br(r,[e])}for(var Ba=0;Ba<sl.length;Ba++){var _a=sl[Ba],zd=_a.toLowerCase(),Md=_a[0].toUpperCase()+_a.slice(1);dr(zd,"on"+Md)}dr(Uo,"onAnimationEnd");dr(Ho,"onAnimationIteration");dr(Go,"onAnimationStart");dr("dblclick","onDoubleClick");dr("focusin","onFocus");dr("focusout","onBlur");dr(Vo,"onTransitionEnd");Yr("onMouseEnter",["mouseout","mouseover"]);Yr("onMouseLeave",["mouseout","mouseover"]);Yr("onPointerEnter",["pointerout","pointerover"]);Yr("onPointerLeave",["pointerout","pointerover"]);Br("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Br("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Br("onBeforeInput",["compositionend","keypress","textInput","paste"]);Br("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Br("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Br("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pd=new Set("cancel close invalid load scroll toggle".split(" ").concat(bn));function il(e,r,n){var t=e.type||"unknown-event";e.currentTarget=n,zu(t,r,void 0,e),e.currentTarget=null}function Qo(e,r){r=(r&4)!==0;for(var n=0;n<e.length;n++){var t=e[n],a=t.event;t=t.listeners;e:{var s=void 0;if(r)for(var i=t.length-1;0<=i;i--){var l=t[i],o=l.instance,u=l.currentTarget;if(l=l.listener,o!==s&&a.isPropagationStopped())break e;il(a,l,u),s=o}else for(i=0;i<t.length;i++){if(l=t[i],o=l.instance,u=l.currentTarget,l=l.listener,o!==s&&a.isPropagationStopped())break e;il(a,l,u),s=o}}}if(Et)throw e=as,Et=!1,as=null,e}function D(e,r){var n=r[hs];n===void 0&&(n=r[hs]=new Set);var t=e+"__bubble";n.has(t)||(Ko(r,e,2,!1),n.add(t))}function Ea(e,r,n){var t=0;r&&(t|=4),Ko(n,e,t,r)}var ot="_reactListening"+Math.random().toString(36).slice(2);function Ln(e){if(!e[ot]){e[ot]=!0,eo.forEach(function(n){n!=="selectionchange"&&(Pd.has(n)||Ea(n,!1,e),Ea(n,!0,e))});var r=e.nodeType===9?e:e.ownerDocument;r===null||r[ot]||(r[ot]=!0,Ea("selectionchange",!1,r))}}function Ko(e,r,n,t){switch(zo(r)){case 1:var a=Qu;break;case 4:a=Ku;break;default:a=Xs}n=a.bind(null,r,n,e),a=void 0,!ts||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(a=!0),t?a!==void 0?e.addEventListener(r,n,{capture:!0,passive:a}):e.addEventListener(r,n,!0):a!==void 0?e.addEventListener(r,n,{passive:a}):e.addEventListener(r,n,!1)}function za(e,r,n,t,a){var s=t;if(!(r&1)&&!(r&2)&&t!==null)e:for(;;){if(t===null)return;var i=t.tag;if(i===3||i===4){var l=t.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(i===4)for(i=t.return;i!==null;){var o=i.tag;if((o===3||o===4)&&(o=i.stateNode.containerInfo,o===a||o.nodeType===8&&o.parentNode===a))return;i=i.return}for(;l!==null;){if(i=yr(l),i===null)return;if(o=i.tag,o===5||o===6){t=s=i;continue e}l=l.parentNode}}t=t.return}vo(function(){var u=s,m=$s(n),h=[];e:{var f=$o.get(e);if(f!==void 0){var y=qs,b=e;switch(e){case"keypress":if(wt(n)===0)break e;case"keydown":case"keyup":y=cd;break;case"focusin":b="focus",y=Sa;break;case"focusout":b="blur",y=Sa;break;case"beforeblur":case"afterblur":y=Sa;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Ki;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Ju;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=pd;break;case Uo:case Ho:case Go:y=ed;break;case Vo:y=hd;break;case"scroll":y=Yu;break;case"wheel":y=gd;break;case"copy":case"cut":case"paste":y=nd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Xi}var w=(r&4)!==0,F=!w&&e==="scroll",d=w?f!==null?f+"Capture":null:f;w=[];for(var c=u,p;c!==null;){p=c;var g=p.stateNode;if(p.tag===5&&g!==null&&(p=g,d!==null&&(g=zn(c,d),g!=null&&w.push(An(c,g,p)))),F)break;c=c.return}0<w.length&&(f=new y(f,b,null,n,m),h.push({event:f,listeners:w}))}}if(!(r&7)){e:{if(f=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",f&&n!==rs&&(b=n.relatedTarget||n.fromElement)&&(yr(b)||b[Ge]))break e;if((y||f)&&(f=m.window===m?m:(f=m.ownerDocument)?f.defaultView||f.parentWindow:window,y?(b=n.relatedTarget||n.toElement,y=u,b=b?yr(b):null,b!==null&&(F=_r(b),b!==F||b.tag!==5&&b.tag!==6)&&(b=null)):(y=null,b=u),y!==b)){if(w=Ki,g="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=Xi,g="onPointerLeave",d="onPointerEnter",c="pointer"),F=y==null?f:Fr(y),p=b==null?f:Fr(b),f=new w(g,c+"leave",y,n,m),f.target=F,f.relatedTarget=p,g=null,yr(m)===u&&(w=new w(d,c+"enter",b,n,m),w.target=p,w.relatedTarget=F,g=w),F=g,y&&b)r:{for(w=y,d=b,c=0,p=w;p;p=Er(p))c++;for(p=0,g=d;g;g=Er(g))p++;for(;0<c-p;)w=Er(w),c--;for(;0<p-c;)d=Er(d),p--;for(;c--;){if(w===d||d!==null&&w===d.alternate)break r;w=Er(w),d=Er(d)}w=null}else w=null;y!==null&&ll(h,f,y,w,!1),b!==null&&F!==null&&ll(h,F,b,w,!0)}}e:{if(f=u?Fr(u):window,y=f.nodeName&&f.nodeName.toLowerCase(),y==="select"||y==="input"&&f.type==="file")var k=Rd;else if(Zi(f))if(Lo)k=Td;else{k=Cd;var S=Sd}else(y=f.nodeName)&&y.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(k=Nd);if(k&&(k=k(e,u))){Fo(h,k,n,m);break e}S&&S(e,f,u),e==="focusout"&&(S=f._wrapperState)&&S.controlled&&f.type==="number"&&Xa(f,"number",f.value)}switch(S=u?Fr(u):window,e){case"focusin":(Zi(S)||S.contentEditable==="true")&&(Dr=S,os=u,Sn=null);break;case"focusout":Sn=os=Dr=null;break;case"mousedown":cs=!0;break;case"contextmenu":case"mouseup":case"dragend":cs=!1,al(h,n,m);break;case"selectionchange":if(Ed)break;case"keydown":case"keyup":al(h,n,m)}var C;if(ei)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Pr?Do(e,n)&&(N="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(N="onCompositionStart");N&&(Po&&n.locale!=="ko"&&(Pr||N!=="onCompositionStart"?N==="onCompositionEnd"&&Pr&&(C=Mo()):(Ze=m,Js="value"in Ze?Ze.value:Ze.textContent,Pr=!0)),S=It(u,N),0<S.length&&(N=new Yi(N,e,null,n,m),h.push({event:N,listeners:S}),C?N.data=C:(C=Io(n),C!==null&&(N.data=C)))),(C=yd?bd(e,n):wd(e,n))&&(u=It(u,"onBeforeInput"),0<u.length&&(m=new Yi("onBeforeInput","beforeinput",null,n,m),h.push({event:m,listeners:u}),m.data=C))}Qo(h,r)})}function An(e,r,n){return{instance:e,listener:r,currentTarget:n}}function It(e,r){for(var n=r+"Capture",t=[];e!==null;){var a=e,s=a.stateNode;a.tag===5&&s!==null&&(a=s,s=zn(e,n),s!=null&&t.unshift(An(e,s,a)),s=zn(e,r),s!=null&&t.push(An(e,s,a))),e=e.return}return t}function Er(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ll(e,r,n,t,a){for(var s=r._reactName,i=[];n!==null&&n!==t;){var l=n,o=l.alternate,u=l.stateNode;if(o!==null&&o===t)break;l.tag===5&&u!==null&&(l=u,a?(o=zn(n,s),o!=null&&i.unshift(An(n,o,l))):a||(o=zn(n,s),o!=null&&i.push(An(n,o,l)))),n=n.return}i.length!==0&&e.push({event:r,listeners:i})}var Dd=/\r\n?/g,Id=/\u0000|\uFFFD/g;function ol(e){return(typeof e=="string"?e:""+e).replace(Dd,`
`).replace(Id,"")}function ct(e,r,n){if(r=ol(r),ol(e)!==r&&n)throw Error(v(425))}function Ft(){}var us=null,ds=null;function ps(e,r){return e==="textarea"||e==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var fs=typeof setTimeout=="function"?setTimeout:void 0,Fd=typeof clearTimeout=="function"?clearTimeout:void 0,cl=typeof Promise=="function"?Promise:void 0,Ld=typeof queueMicrotask=="function"?queueMicrotask:typeof cl<"u"?function(e){return cl.resolve(null).then(e).catch(Ad)}:fs;function Ad(e){setTimeout(function(){throw e})}function Ma(e,r){var n=r,t=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(t===0){e.removeChild(a),Dn(r);return}t--}else n!=="$"&&n!=="$?"&&n!=="$!"||t++;n=a}while(n);Dn(r)}function ar(e){for(;e!=null;e=e.nextSibling){var r=e.nodeType;if(r===1||r===3)break;if(r===8){if(r=e.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return e}function ul(e){e=e.previousSibling;for(var r=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(r===0)return e;r--}else n==="/$"&&r++}e=e.previousSibling}return null}var an=Math.random().toString(36).slice(2),Ie="__reactFiber$"+an,On="__reactProps$"+an,Ge="__reactContainer$"+an,hs="__reactEvents$"+an,Od="__reactListeners$"+an,jd="__reactHandles$"+an;function yr(e){var r=e[Ie];if(r)return r;for(var n=e.parentNode;n;){if(r=n[Ge]||n[Ie]){if(n=r.alternate,r.child!==null||n!==null&&n.child!==null)for(e=ul(e);e!==null;){if(n=e[Ie])return n;e=ul(e)}return r}e=n,n=e.parentNode}return null}function Yn(e){return e=e[Ie]||e[Ge],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Fr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function na(e){return e[On]||null}var ms=[],Lr=-1;function pr(e){return{current:e}}function I(e){0>Lr||(e.current=ms[Lr],ms[Lr]=null,Lr--)}function P(e,r){Lr++,ms[Lr]=e.current,e.current=r}var ur={},te=pr(ur),ue=pr(!1),Rr=ur;function Xr(e,r){var n=e.type.contextTypes;if(!n)return ur;var t=e.stateNode;if(t&&t.__reactInternalMemoizedUnmaskedChildContext===r)return t.__reactInternalMemoizedMaskedChildContext;var a={},s;for(s in n)a[s]=r[s];return t&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=a),a}function de(e){return e=e.childContextTypes,e!=null}function Lt(){I(ue),I(te)}function dl(e,r,n){if(te.current!==ur)throw Error(v(168));P(te,r),P(ue,n)}function Yo(e,r,n){var t=e.stateNode;if(r=r.childContextTypes,typeof t.getChildContext!="function")return n;t=t.getChildContext();for(var a in t)if(!(a in r))throw Error(v(108,Su(e)||"Unknown",a));return j({},n,t)}function At(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||ur,Rr=te.current,P(te,e),P(ue,ue.current),!0}function pl(e,r,n){var t=e.stateNode;if(!t)throw Error(v(169));n?(e=Yo(e,r,Rr),t.__reactInternalMemoizedMergedChildContext=e,I(ue),I(te),P(te,e)):I(ue),P(ue,n)}var Oe=null,ta=!1,Pa=!1;function Xo(e){Oe===null?Oe=[e]:Oe.push(e)}function Wd(e){ta=!0,Xo(e)}function fr(){if(!Pa&&Oe!==null){Pa=!0;var e=0,r=M;try{var n=Oe;for(M=1;e<n.length;e++){var t=n[e];do t=t(!0);while(t!==null)}Oe=null,ta=!1}catch(a){throw Oe!==null&&(Oe=Oe.slice(e+1)),xo(Qs,fr),a}finally{M=r,Pa=!1}}return null}var Ar=[],Or=0,Ot=null,jt=0,be=[],we=0,Sr=null,je=1,We="";function gr(e,r){Ar[Or++]=jt,Ar[Or++]=Ot,Ot=e,jt=r}function Jo(e,r,n){be[we++]=je,be[we++]=We,be[we++]=Sr,Sr=e;var t=je;e=We;var a=32-Ee(t)-1;t&=~(1<<a),n+=1;var s=32-Ee(r)+a;if(30<s){var i=a-a%5;s=(t&(1<<i)-1).toString(32),t>>=i,a-=i,je=1<<32-Ee(r)+a|n<<a|t,We=s+e}else je=1<<s|n<<a|t,We=e}function ni(e){e.return!==null&&(gr(e,1),Jo(e,1,0))}function ti(e){for(;e===Ot;)Ot=Ar[--Or],Ar[Or]=null,jt=Ar[--Or],Ar[Or]=null;for(;e===Sr;)Sr=be[--we],be[we]=null,We=be[--we],be[we]=null,je=be[--we],be[we]=null}var me=null,he=null,L=!1,_e=null;function qo(e,r){var n=xe(5,null,null,0);n.elementType="DELETED",n.stateNode=r,n.return=e,r=e.deletions,r===null?(e.deletions=[n],e.flags|=16):r.push(n)}function fl(e,r){switch(e.tag){case 5:var n=e.type;return r=r.nodeType!==1||n.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(e.stateNode=r,me=e,he=ar(r.firstChild),!0):!1;case 6:return r=e.pendingProps===""||r.nodeType!==3?null:r,r!==null?(e.stateNode=r,me=e,he=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(n=Sr!==null?{id:je,overflow:We}:null,e.memoizedState={dehydrated:r,treeContext:n,retryLane:1073741824},n=xe(18,null,null,0),n.stateNode=r,n.return=e,e.child=n,me=e,he=null,!0):!1;default:return!1}}function gs(e){return(e.mode&1)!==0&&(e.flags&128)===0}function vs(e){if(L){var r=he;if(r){var n=r;if(!fl(e,r)){if(gs(e))throw Error(v(418));r=ar(n.nextSibling);var t=me;r&&fl(e,r)?qo(t,n):(e.flags=e.flags&-4097|2,L=!1,me=e)}}else{if(gs(e))throw Error(v(418));e.flags=e.flags&-4097|2,L=!1,me=e}}}function hl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;me=e}function ut(e){if(e!==me)return!1;if(!L)return hl(e),L=!0,!1;var r;if((r=e.tag!==3)&&!(r=e.tag!==5)&&(r=e.type,r=r!=="head"&&r!=="body"&&!ps(e.type,e.memoizedProps)),r&&(r=he)){if(gs(e))throw Zo(),Error(v(418));for(;r;)qo(e,r),r=ar(r.nextSibling)}if(hl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,r=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(r===0){he=ar(e.nextSibling);break e}r--}else n!=="$"&&n!=="$!"&&n!=="$?"||r++}e=e.nextSibling}he=null}}else he=me?ar(e.stateNode.nextSibling):null;return!0}function Zo(){for(var e=he;e;)e=ar(e.nextSibling)}function Jr(){he=me=null,L=!1}function ai(e){_e===null?_e=[e]:_e.push(e)}var Ud=Qe.ReactCurrentBatchConfig;function fn(e,r,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(v(309));var t=n.stateNode}if(!t)throw Error(v(147,e));var a=t,s=""+e;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===s?r.ref:(r=function(i){var l=a.refs;i===null?delete l[s]:l[s]=i},r._stringRef=s,r)}if(typeof e!="string")throw Error(v(284));if(!n._owner)throw Error(v(290,e))}return e}function dt(e,r){throw e=Object.prototype.toString.call(r),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":e))}function ml(e){var r=e._init;return r(e._payload)}function ec(e){function r(d,c){if(e){var p=d.deletions;p===null?(d.deletions=[c],d.flags|=16):p.push(c)}}function n(d,c){if(!e)return null;for(;c!==null;)r(d,c),c=c.sibling;return null}function t(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function a(d,c){return d=or(d,c),d.index=0,d.sibling=null,d}function s(d,c,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<c?(d.flags|=2,c):p):(d.flags|=2,c)):(d.flags|=1048576,c)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function l(d,c,p,g){return c===null||c.tag!==6?(c=ja(p,d.mode,g),c.return=d,c):(c=a(c,p),c.return=d,c)}function o(d,c,p,g){var k=p.type;return k===Mr?m(d,c,p.props.children,g,p.key):c!==null&&(c.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ye&&ml(k)===c.type)?(g=a(c,p.props),g.ref=fn(d,c,p),g.return=d,g):(g=Tt(p.type,p.key,p.props,null,d.mode,g),g.ref=fn(d,c,p),g.return=d,g)}function u(d,c,p,g){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=Wa(p,d.mode,g),c.return=d,c):(c=a(c,p.children||[]),c.return=d,c)}function m(d,c,p,g,k){return c===null||c.tag!==7?(c=kr(p,d.mode,g,k),c.return=d,c):(c=a(c,p),c.return=d,c)}function h(d,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=ja(""+c,d.mode,p),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case et:return p=Tt(c.type,c.key,c.props,null,d.mode,p),p.ref=fn(d,null,c),p.return=d,p;case zr:return c=Wa(c,d.mode,p),c.return=d,c;case Ye:var g=c._init;return h(d,g(c._payload),p)}if(vn(c)||on(c))return c=kr(c,d.mode,p,null),c.return=d,c;dt(d,c)}return null}function f(d,c,p,g){var k=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return k!==null?null:l(d,c,""+p,g);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case et:return p.key===k?o(d,c,p,g):null;case zr:return p.key===k?u(d,c,p,g):null;case Ye:return k=p._init,f(d,c,k(p._payload),g)}if(vn(p)||on(p))return k!==null?null:m(d,c,p,g,null);dt(d,p)}return null}function y(d,c,p,g,k){if(typeof g=="string"&&g!==""||typeof g=="number")return d=d.get(p)||null,l(c,d,""+g,k);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case et:return d=d.get(g.key===null?p:g.key)||null,o(c,d,g,k);case zr:return d=d.get(g.key===null?p:g.key)||null,u(c,d,g,k);case Ye:var S=g._init;return y(d,c,p,S(g._payload),k)}if(vn(g)||on(g))return d=d.get(p)||null,m(c,d,g,k,null);dt(c,g)}return null}function b(d,c,p,g){for(var k=null,S=null,C=c,N=c=0,U=null;C!==null&&N<p.length;N++){C.index>N?(U=C,C=null):U=C.sibling;var E=f(d,C,p[N],g);if(E===null){C===null&&(C=U);break}e&&C&&E.alternate===null&&r(d,C),c=s(E,c,N),S===null?k=E:S.sibling=E,S=E,C=U}if(N===p.length)return n(d,C),L&&gr(d,N),k;if(C===null){for(;N<p.length;N++)C=h(d,p[N],g),C!==null&&(c=s(C,c,N),S===null?k=C:S.sibling=C,S=C);return L&&gr(d,N),k}for(C=t(d,C);N<p.length;N++)U=y(C,d,N,p[N],g),U!==null&&(e&&U.alternate!==null&&C.delete(U.key===null?N:U.key),c=s(U,c,N),S===null?k=U:S.sibling=U,S=U);return e&&C.forEach(function(Ce){return r(d,Ce)}),L&&gr(d,N),k}function w(d,c,p,g){var k=on(p);if(typeof k!="function")throw Error(v(150));if(p=k.call(p),p==null)throw Error(v(151));for(var S=k=null,C=c,N=c=0,U=null,E=p.next();C!==null&&!E.done;N++,E=p.next()){C.index>N?(U=C,C=null):U=C.sibling;var Ce=f(d,C,E.value,g);if(Ce===null){C===null&&(C=U);break}e&&C&&Ce.alternate===null&&r(d,C),c=s(Ce,c,N),S===null?k=Ce:S.sibling=Ce,S=Ce,C=U}if(E.done)return n(d,C),L&&gr(d,N),k;if(C===null){for(;!E.done;N++,E=p.next())E=h(d,E.value,g),E!==null&&(c=s(E,c,N),S===null?k=E:S.sibling=E,S=E);return L&&gr(d,N),k}for(C=t(d,C);!E.done;N++,E=p.next())E=y(C,d,N,E.value,g),E!==null&&(e&&E.alternate!==null&&C.delete(E.key===null?N:E.key),c=s(E,c,N),S===null?k=E:S.sibling=E,S=E);return e&&C.forEach(function(sn){return r(d,sn)}),L&&gr(d,N),k}function F(d,c,p,g){if(typeof p=="object"&&p!==null&&p.type===Mr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case et:e:{for(var k=p.key,S=c;S!==null;){if(S.key===k){if(k=p.type,k===Mr){if(S.tag===7){n(d,S.sibling),c=a(S,p.props.children),c.return=d,d=c;break e}}else if(S.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ye&&ml(k)===S.type){n(d,S.sibling),c=a(S,p.props),c.ref=fn(d,S,p),c.return=d,d=c;break e}n(d,S);break}else r(d,S);S=S.sibling}p.type===Mr?(c=kr(p.props.children,d.mode,g,p.key),c.return=d,d=c):(g=Tt(p.type,p.key,p.props,null,d.mode,g),g.ref=fn(d,c,p),g.return=d,d=g)}return i(d);case zr:e:{for(S=p.key;c!==null;){if(c.key===S)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(d,c.sibling),c=a(c,p.children||[]),c.return=d,d=c;break e}else{n(d,c);break}else r(d,c);c=c.sibling}c=Wa(p,d.mode,g),c.return=d,d=c}return i(d);case Ye:return S=p._init,F(d,c,S(p._payload),g)}if(vn(p))return b(d,c,p,g);if(on(p))return w(d,c,p,g);dt(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(n(d,c.sibling),c=a(c,p),c.return=d,d=c):(n(d,c),c=ja(p,d.mode,g),c.return=d,d=c),i(d)):n(d,c)}return F}var qr=ec(!0),rc=ec(!1),Wt=pr(null),Ut=null,jr=null,si=null;function ii(){si=jr=Ut=null}function li(e){var r=Wt.current;I(Wt),e._currentValue=r}function ys(e,r,n){for(;e!==null;){var t=e.alternate;if((e.childLanes&r)!==r?(e.childLanes|=r,t!==null&&(t.childLanes|=r)):t!==null&&(t.childLanes&r)!==r&&(t.childLanes|=r),e===n)break;e=e.return}}function Qr(e,r){Ut=e,si=jr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&r&&(ce=!0),e.firstContext=null)}function Re(e){var r=e._currentValue;if(si!==e)if(e={context:e,memoizedValue:r,next:null},jr===null){if(Ut===null)throw Error(v(308));jr=e,Ut.dependencies={lanes:0,firstContext:e}}else jr=jr.next=e;return r}var br=null;function oi(e){br===null?br=[e]:br.push(e)}function nc(e,r,n,t){var a=r.interleaved;return a===null?(n.next=n,oi(r)):(n.next=a.next,a.next=n),r.interleaved=n,Ve(e,t)}function Ve(e,r){e.lanes|=r;var n=e.alternate;for(n!==null&&(n.lanes|=r),n=e,e=e.return;e!==null;)e.childLanes|=r,n=e.alternate,n!==null&&(n.childLanes|=r),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Xe=!1;function ci(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function tc(e,r){e=e.updateQueue,r.updateQueue===e&&(r.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ue(e,r){return{eventTime:e,lane:r,tag:0,payload:null,callback:null,next:null}}function sr(e,r,n){var t=e.updateQueue;if(t===null)return null;if(t=t.shared,z&2){var a=t.pending;return a===null?r.next=r:(r.next=a.next,a.next=r),t.pending=r,Ve(e,n)}return a=t.interleaved,a===null?(r.next=r,oi(t)):(r.next=a.next,a.next=r),t.interleaved=r,Ve(e,n)}function xt(e,r,n){if(r=r.updateQueue,r!==null&&(r=r.shared,(n&4194240)!==0)){var t=r.lanes;t&=e.pendingLanes,n|=t,r.lanes=n,Ks(e,n)}}function gl(e,r){var n=e.updateQueue,t=e.alternate;if(t!==null&&(t=t.updateQueue,n===t)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?a=s=i:s=s.next=i,n=n.next}while(n!==null);s===null?a=s=r:s=s.next=r}else a=s=r;n={baseState:t.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:t.shared,effects:t.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=r:e.next=r,n.lastBaseUpdate=r}function Ht(e,r,n,t){var a=e.updateQueue;Xe=!1;var s=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var o=l,u=o.next;o.next=null,i===null?s=u:i.next=u,i=o;var m=e.alternate;m!==null&&(m=m.updateQueue,l=m.lastBaseUpdate,l!==i&&(l===null?m.firstBaseUpdate=u:l.next=u,m.lastBaseUpdate=o))}if(s!==null){var h=a.baseState;i=0,m=u=o=null,l=s;do{var f=l.lane,y=l.eventTime;if((t&f)===f){m!==null&&(m=m.next={eventTime:y,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var b=e,w=l;switch(f=r,y=n,w.tag){case 1:if(b=w.payload,typeof b=="function"){h=b.call(y,h,f);break e}h=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=w.payload,f=typeof b=="function"?b.call(y,h,f):b,f==null)break e;h=j({},h,f);break e;case 2:Xe=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,f=a.effects,f===null?a.effects=[l]:f.push(l))}else y={eventTime:y,lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},m===null?(u=m=y,o=h):m=m.next=y,i|=f;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;f=l,l=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);if(m===null&&(o=h),a.baseState=o,a.firstBaseUpdate=u,a.lastBaseUpdate=m,r=a.shared.interleaved,r!==null){a=r;do i|=a.lane,a=a.next;while(a!==r)}else s===null&&(a.shared.lanes=0);Nr|=i,e.lanes=i,e.memoizedState=h}}function vl(e,r,n){if(e=r.effects,r.effects=null,e!==null)for(r=0;r<e.length;r++){var t=e[r],a=t.callback;if(a!==null){if(t.callback=null,t=n,typeof a!="function")throw Error(v(191,a));a.call(t)}}}var Xn={},Le=pr(Xn),jn=pr(Xn),Wn=pr(Xn);function wr(e){if(e===Xn)throw Error(v(174));return e}function ui(e,r){switch(P(Wn,r),P(jn,e),P(Le,Xn),e=r.nodeType,e){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:qa(null,"");break;default:e=e===8?r.parentNode:r,r=e.namespaceURI||null,e=e.tagName,r=qa(r,e)}I(Le),P(Le,r)}function Zr(){I(Le),I(jn),I(Wn)}function ac(e){wr(Wn.current);var r=wr(Le.current),n=qa(r,e.type);r!==n&&(P(jn,e),P(Le,n))}function di(e){jn.current===e&&(I(Le),I(jn))}var A=pr(0);function Gt(e){for(var r=e;r!==null;){if(r.tag===13){var n=r.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if(r.flags&128)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break;for(;r.sibling===null;){if(r.return===null||r.return===e)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Da=[];function pi(){for(var e=0;e<Da.length;e++)Da[e]._workInProgressVersionPrimary=null;Da.length=0}var kt=Qe.ReactCurrentDispatcher,Ia=Qe.ReactCurrentBatchConfig,Cr=0,O=null,$=null,Y=null,Vt=!1,Cn=!1,Un=0,Hd=0;function ee(){throw Error(v(321))}function fi(e,r){if(r===null)return!1;for(var n=0;n<r.length&&n<e.length;n++)if(!Me(e[n],r[n]))return!1;return!0}function hi(e,r,n,t,a,s){if(Cr=s,O=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,kt.current=e===null||e.memoizedState===null?Qd:Kd,e=n(t,a),Cn){s=0;do{if(Cn=!1,Un=0,25<=s)throw Error(v(301));s+=1,Y=$=null,r.updateQueue=null,kt.current=Yd,e=n(t,a)}while(Cn)}if(kt.current=$t,r=$!==null&&$.next!==null,Cr=0,Y=$=O=null,Vt=!1,r)throw Error(v(300));return e}function mi(){var e=Un!==0;return Un=0,e}function De(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Y===null?O.memoizedState=Y=e:Y=Y.next=e,Y}function Se(){if($===null){var e=O.alternate;e=e!==null?e.memoizedState:null}else e=$.next;var r=Y===null?O.memoizedState:Y.next;if(r!==null)Y=r,$=e;else{if(e===null)throw Error(v(310));$=e,e={memoizedState:$.memoizedState,baseState:$.baseState,baseQueue:$.baseQueue,queue:$.queue,next:null},Y===null?O.memoizedState=Y=e:Y=Y.next=e}return Y}function Hn(e,r){return typeof r=="function"?r(e):r}function Fa(e){var r=Se(),n=r.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=e;var t=$,a=t.baseQueue,s=n.pending;if(s!==null){if(a!==null){var i=a.next;a.next=s.next,s.next=i}t.baseQueue=a=s,n.pending=null}if(a!==null){s=a.next,t=t.baseState;var l=i=null,o=null,u=s;do{var m=u.lane;if((Cr&m)===m)o!==null&&(o=o.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),t=u.hasEagerState?u.eagerState:e(t,u.action);else{var h={lane:m,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};o===null?(l=o=h,i=t):o=o.next=h,O.lanes|=m,Nr|=m}u=u.next}while(u!==null&&u!==s);o===null?i=t:o.next=l,Me(t,r.memoizedState)||(ce=!0),r.memoizedState=t,r.baseState=i,r.baseQueue=o,n.lastRenderedState=t}if(e=n.interleaved,e!==null){a=e;do s=a.lane,O.lanes|=s,Nr|=s,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[r.memoizedState,n.dispatch]}function La(e){var r=Se(),n=r.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=e;var t=n.dispatch,a=n.pending,s=r.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do s=e(s,i.action),i=i.next;while(i!==a);Me(s,r.memoizedState)||(ce=!0),r.memoizedState=s,r.baseQueue===null&&(r.baseState=s),n.lastRenderedState=s}return[s,t]}function sc(){}function ic(e,r){var n=O,t=Se(),a=r(),s=!Me(t.memoizedState,a);if(s&&(t.memoizedState=a,ce=!0),t=t.queue,gi(cc.bind(null,n,t,e),[e]),t.getSnapshot!==r||s||Y!==null&&Y.memoizedState.tag&1){if(n.flags|=2048,Gn(9,oc.bind(null,n,t,a,r),void 0,null),X===null)throw Error(v(349));Cr&30||lc(n,r,a)}return a}function lc(e,r,n){e.flags|=16384,e={getSnapshot:r,value:n},r=O.updateQueue,r===null?(r={lastEffect:null,stores:null},O.updateQueue=r,r.stores=[e]):(n=r.stores,n===null?r.stores=[e]:n.push(e))}function oc(e,r,n,t){r.value=n,r.getSnapshot=t,uc(r)&&dc(e)}function cc(e,r,n){return n(function(){uc(r)&&dc(e)})}function uc(e){var r=e.getSnapshot;e=e.value;try{var n=r();return!Me(e,n)}catch{return!0}}function dc(e){var r=Ve(e,1);r!==null&&ze(r,e,1,-1)}function yl(e){var r=De();return typeof e=="function"&&(e=e()),r.memoizedState=r.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Hn,lastRenderedState:e},r.queue=e,e=e.dispatch=$d.bind(null,O,e),[r.memoizedState,e]}function Gn(e,r,n,t){return e={tag:e,create:r,destroy:n,deps:t,next:null},r=O.updateQueue,r===null?(r={lastEffect:null,stores:null},O.updateQueue=r,r.lastEffect=e.next=e):(n=r.lastEffect,n===null?r.lastEffect=e.next=e:(t=n.next,n.next=e,e.next=t,r.lastEffect=e)),e}function pc(){return Se().memoizedState}function Rt(e,r,n,t){var a=De();O.flags|=e,a.memoizedState=Gn(1|r,n,void 0,t===void 0?null:t)}function aa(e,r,n,t){var a=Se();t=t===void 0?null:t;var s=void 0;if($!==null){var i=$.memoizedState;if(s=i.destroy,t!==null&&fi(t,i.deps)){a.memoizedState=Gn(r,n,s,t);return}}O.flags|=e,a.memoizedState=Gn(1|r,n,s,t)}function bl(e,r){return Rt(8390656,8,e,r)}function gi(e,r){return aa(2048,8,e,r)}function fc(e,r){return aa(4,2,e,r)}function hc(e,r){return aa(4,4,e,r)}function mc(e,r){if(typeof r=="function")return e=e(),r(e),function(){r(null)};if(r!=null)return e=e(),r.current=e,function(){r.current=null}}function gc(e,r,n){return n=n!=null?n.concat([e]):null,aa(4,4,mc.bind(null,r,e),n)}function vi(){}function vc(e,r){var n=Se();r=r===void 0?null:r;var t=n.memoizedState;return t!==null&&r!==null&&fi(r,t[1])?t[0]:(n.memoizedState=[e,r],e)}function yc(e,r){var n=Se();r=r===void 0?null:r;var t=n.memoizedState;return t!==null&&r!==null&&fi(r,t[1])?t[0]:(e=e(),n.memoizedState=[e,r],e)}function bc(e,r,n){return Cr&21?(Me(n,r)||(n=So(),O.lanes|=n,Nr|=n,e.baseState=!0),r):(e.baseState&&(e.baseState=!1,ce=!0),e.memoizedState=n)}function Gd(e,r){var n=M;M=n!==0&&4>n?n:4,e(!0);var t=Ia.transition;Ia.transition={};try{e(!1),r()}finally{M=n,Ia.transition=t}}function wc(){return Se().memoizedState}function Vd(e,r,n){var t=lr(e);if(n={lane:t,action:n,hasEagerState:!1,eagerState:null,next:null},xc(e))kc(r,n);else if(n=nc(e,r,n,t),n!==null){var a=se();ze(n,e,t,a),Rc(n,r,t)}}function $d(e,r,n){var t=lr(e),a={lane:t,action:n,hasEagerState:!1,eagerState:null,next:null};if(xc(e))kc(r,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=r.lastRenderedReducer,s!==null))try{var i=r.lastRenderedState,l=s(i,n);if(a.hasEagerState=!0,a.eagerState=l,Me(l,i)){var o=r.interleaved;o===null?(a.next=a,oi(r)):(a.next=o.next,o.next=a),r.interleaved=a;return}}catch{}finally{}n=nc(e,r,a,t),n!==null&&(a=se(),ze(n,e,t,a),Rc(n,r,t))}}function xc(e){var r=e.alternate;return e===O||r!==null&&r===O}function kc(e,r){Cn=Vt=!0;var n=e.pending;n===null?r.next=r:(r.next=n.next,n.next=r),e.pending=r}function Rc(e,r,n){if(n&4194240){var t=r.lanes;t&=e.pendingLanes,n|=t,r.lanes=n,Ks(e,n)}}var $t={readContext:Re,useCallback:ee,useContext:ee,useEffect:ee,useImperativeHandle:ee,useInsertionEffect:ee,useLayoutEffect:ee,useMemo:ee,useReducer:ee,useRef:ee,useState:ee,useDebugValue:ee,useDeferredValue:ee,useTransition:ee,useMutableSource:ee,useSyncExternalStore:ee,useId:ee,unstable_isNewReconciler:!1},Qd={readContext:Re,useCallback:function(e,r){return De().memoizedState=[e,r===void 0?null:r],e},useContext:Re,useEffect:bl,useImperativeHandle:function(e,r,n){return n=n!=null?n.concat([e]):null,Rt(4194308,4,mc.bind(null,r,e),n)},useLayoutEffect:function(e,r){return Rt(4194308,4,e,r)},useInsertionEffect:function(e,r){return Rt(4,2,e,r)},useMemo:function(e,r){var n=De();return r=r===void 0?null:r,e=e(),n.memoizedState=[e,r],e},useReducer:function(e,r,n){var t=De();return r=n!==void 0?n(r):r,t.memoizedState=t.baseState=r,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},t.queue=e,e=e.dispatch=Vd.bind(null,O,e),[t.memoizedState,e]},useRef:function(e){var r=De();return e={current:e},r.memoizedState=e},useState:yl,useDebugValue:vi,useDeferredValue:function(e){return De().memoizedState=e},useTransition:function(){var e=yl(!1),r=e[0];return e=Gd.bind(null,e[1]),De().memoizedState=e,[r,e]},useMutableSource:function(){},useSyncExternalStore:function(e,r,n){var t=O,a=De();if(L){if(n===void 0)throw Error(v(407));n=n()}else{if(n=r(),X===null)throw Error(v(349));Cr&30||lc(t,r,n)}a.memoizedState=n;var s={value:n,getSnapshot:r};return a.queue=s,bl(cc.bind(null,t,s,e),[e]),t.flags|=2048,Gn(9,oc.bind(null,t,s,n,r),void 0,null),n},useId:function(){var e=De(),r=X.identifierPrefix;if(L){var n=We,t=je;n=(t&~(1<<32-Ee(t)-1)).toString(32)+n,r=":"+r+"R"+n,n=Un++,0<n&&(r+="H"+n.toString(32)),r+=":"}else n=Hd++,r=":"+r+"r"+n.toString(32)+":";return e.memoizedState=r},unstable_isNewReconciler:!1},Kd={readContext:Re,useCallback:vc,useContext:Re,useEffect:gi,useImperativeHandle:gc,useInsertionEffect:fc,useLayoutEffect:hc,useMemo:yc,useReducer:Fa,useRef:pc,useState:function(){return Fa(Hn)},useDebugValue:vi,useDeferredValue:function(e){var r=Se();return bc(r,$.memoizedState,e)},useTransition:function(){var e=Fa(Hn)[0],r=Se().memoizedState;return[e,r]},useMutableSource:sc,useSyncExternalStore:ic,useId:wc,unstable_isNewReconciler:!1},Yd={readContext:Re,useCallback:vc,useContext:Re,useEffect:gi,useImperativeHandle:gc,useInsertionEffect:fc,useLayoutEffect:hc,useMemo:yc,useReducer:La,useRef:pc,useState:function(){return La(Hn)},useDebugValue:vi,useDeferredValue:function(e){var r=Se();return $===null?r.memoizedState=e:bc(r,$.memoizedState,e)},useTransition:function(){var e=La(Hn)[0],r=Se().memoizedState;return[e,r]},useMutableSource:sc,useSyncExternalStore:ic,useId:wc,unstable_isNewReconciler:!1};function Te(e,r){if(e&&e.defaultProps){r=j({},r),e=e.defaultProps;for(var n in e)r[n]===void 0&&(r[n]=e[n]);return r}return r}function bs(e,r,n,t){r=e.memoizedState,n=n(t,r),n=n==null?r:j({},r,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var sa={isMounted:function(e){return(e=e._reactInternals)?_r(e)===e:!1},enqueueSetState:function(e,r,n){e=e._reactInternals;var t=se(),a=lr(e),s=Ue(t,a);s.payload=r,n!=null&&(s.callback=n),r=sr(e,s,a),r!==null&&(ze(r,e,a,t),xt(r,e,a))},enqueueReplaceState:function(e,r,n){e=e._reactInternals;var t=se(),a=lr(e),s=Ue(t,a);s.tag=1,s.payload=r,n!=null&&(s.callback=n),r=sr(e,s,a),r!==null&&(ze(r,e,a,t),xt(r,e,a))},enqueueForceUpdate:function(e,r){e=e._reactInternals;var n=se(),t=lr(e),a=Ue(n,t);a.tag=2,r!=null&&(a.callback=r),r=sr(e,a,t),r!==null&&(ze(r,e,t,n),xt(r,e,t))}};function wl(e,r,n,t,a,s,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(t,s,i):r.prototype&&r.prototype.isPureReactComponent?!Fn(n,t)||!Fn(a,s):!0}function Sc(e,r,n){var t=!1,a=ur,s=r.contextType;return typeof s=="object"&&s!==null?s=Re(s):(a=de(r)?Rr:te.current,t=r.contextTypes,s=(t=t!=null)?Xr(e,a):ur),r=new r(n,s),e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=sa,e.stateNode=r,r._reactInternals=e,t&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=s),r}function xl(e,r,n,t){e=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(n,t),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(n,t),r.state!==e&&sa.enqueueReplaceState(r,r.state,null)}function ws(e,r,n,t){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},ci(e);var s=r.contextType;typeof s=="object"&&s!==null?a.context=Re(s):(s=de(r)?Rr:te.current,a.context=Xr(e,s)),a.state=e.memoizedState,s=r.getDerivedStateFromProps,typeof s=="function"&&(bs(e,r,s,n),a.state=e.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&sa.enqueueReplaceState(a,a.state,null),Ht(e,n,a,t),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function en(e,r){try{var n="",t=r;do n+=Ru(t),t=t.return;while(t);var a=n}catch(s){a=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:r,stack:a,digest:null}}function Aa(e,r,n){return{value:e,source:null,stack:n??null,digest:r??null}}function xs(e,r){try{console.error(r.value)}catch(n){setTimeout(function(){throw n})}}var Xd=typeof WeakMap=="function"?WeakMap:Map;function Cc(e,r,n){n=Ue(-1,n),n.tag=3,n.payload={element:null};var t=r.value;return n.callback=function(){Kt||(Kt=!0,zs=t),xs(e,r)},n}function Nc(e,r,n){n=Ue(-1,n),n.tag=3;var t=e.type.getDerivedStateFromError;if(typeof t=="function"){var a=r.value;n.payload=function(){return t(a)},n.callback=function(){xs(e,r)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){xs(e,r),typeof t!="function"&&(ir===null?ir=new Set([this]):ir.add(this));var i=r.stack;this.componentDidCatch(r.value,{componentStack:i!==null?i:""})}),n}function kl(e,r,n){var t=e.pingCache;if(t===null){t=e.pingCache=new Xd;var a=new Set;t.set(r,a)}else a=t.get(r),a===void 0&&(a=new Set,t.set(r,a));a.has(n)||(a.add(n),e=up.bind(null,e,r,n),r.then(e,e))}function Rl(e){do{var r;if((r=e.tag===13)&&(r=e.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return e;e=e.return}while(e!==null);return null}function Sl(e,r,n,t,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===r?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(r=Ue(-1,1),r.tag=2,sr(n,r,1))),n.lanes|=1),e)}var Jd=Qe.ReactCurrentOwner,ce=!1;function ae(e,r,n,t){r.child=e===null?rc(r,null,n,t):qr(r,e.child,n,t)}function Cl(e,r,n,t,a){n=n.render;var s=r.ref;return Qr(r,a),t=hi(e,r,n,t,s,a),n=mi(),e!==null&&!ce?(r.updateQueue=e.updateQueue,r.flags&=-2053,e.lanes&=~a,$e(e,r,a)):(L&&n&&ni(r),r.flags|=1,ae(e,r,t,a),r.child)}function Nl(e,r,n,t,a){if(e===null){var s=n.type;return typeof s=="function"&&!Ci(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(r.tag=15,r.type=s,Tc(e,r,s,t,a)):(e=Tt(n.type,null,t,r,r.mode,a),e.ref=r.ref,e.return=r,r.child=e)}if(s=e.child,!(e.lanes&a)){var i=s.memoizedProps;if(n=n.compare,n=n!==null?n:Fn,n(i,t)&&e.ref===r.ref)return $e(e,r,a)}return r.flags|=1,e=or(s,t),e.ref=r.ref,e.return=r,r.child=e}function Tc(e,r,n,t,a){if(e!==null){var s=e.memoizedProps;if(Fn(s,t)&&e.ref===r.ref)if(ce=!1,r.pendingProps=t=s,(e.lanes&a)!==0)e.flags&131072&&(ce=!0);else return r.lanes=e.lanes,$e(e,r,a)}return ks(e,r,n,t,a)}function Bc(e,r,n){var t=r.pendingProps,a=t.children,s=e!==null?e.memoizedState:null;if(t.mode==="hidden")if(!(r.mode&1))r.memoizedState={baseLanes:0,cachePool:null,transitions:null},P(Ur,fe),fe|=n;else{if(!(n&1073741824))return e=s!==null?s.baseLanes|n:n,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:e,cachePool:null,transitions:null},r.updateQueue=null,P(Ur,fe),fe|=e,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},t=s!==null?s.baseLanes:n,P(Ur,fe),fe|=t}else s!==null?(t=s.baseLanes|n,r.memoizedState=null):t=n,P(Ur,fe),fe|=t;return ae(e,r,a,n),r.child}function _c(e,r){var n=r.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(r.flags|=512,r.flags|=2097152)}function ks(e,r,n,t,a){var s=de(n)?Rr:te.current;return s=Xr(r,s),Qr(r,a),n=hi(e,r,n,t,s,a),t=mi(),e!==null&&!ce?(r.updateQueue=e.updateQueue,r.flags&=-2053,e.lanes&=~a,$e(e,r,a)):(L&&t&&ni(r),r.flags|=1,ae(e,r,n,a),r.child)}function Tl(e,r,n,t,a){if(de(n)){var s=!0;At(r)}else s=!1;if(Qr(r,a),r.stateNode===null)St(e,r),Sc(r,n,t),ws(r,n,t,a),t=!0;else if(e===null){var i=r.stateNode,l=r.memoizedProps;i.props=l;var o=i.context,u=n.contextType;typeof u=="object"&&u!==null?u=Re(u):(u=de(n)?Rr:te.current,u=Xr(r,u));var m=n.getDerivedStateFromProps,h=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function";h||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==t||o!==u)&&xl(r,i,t,u),Xe=!1;var f=r.memoizedState;i.state=f,Ht(r,t,i,a),o=r.memoizedState,l!==t||f!==o||ue.current||Xe?(typeof m=="function"&&(bs(r,n,m,t),o=r.memoizedState),(l=Xe||wl(r,n,l,t,f,o,u))?(h||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(r.flags|=4194308)):(typeof i.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=t,r.memoizedState=o),i.props=t,i.state=o,i.context=u,t=l):(typeof i.componentDidMount=="function"&&(r.flags|=4194308),t=!1)}else{i=r.stateNode,tc(e,r),l=r.memoizedProps,u=r.type===r.elementType?l:Te(r.type,l),i.props=u,h=r.pendingProps,f=i.context,o=n.contextType,typeof o=="object"&&o!==null?o=Re(o):(o=de(n)?Rr:te.current,o=Xr(r,o));var y=n.getDerivedStateFromProps;(m=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==h||f!==o)&&xl(r,i,t,o),Xe=!1,f=r.memoizedState,i.state=f,Ht(r,t,i,a);var b=r.memoizedState;l!==h||f!==b||ue.current||Xe?(typeof y=="function"&&(bs(r,n,y,t),b=r.memoizedState),(u=Xe||wl(r,n,u,t,f,b,o)||!1)?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(t,b,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(t,b,o)),typeof i.componentDidUpdate=="function"&&(r.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(r.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(r.flags|=1024),r.memoizedProps=t,r.memoizedState=b),i.props=t,i.state=b,i.context=o,t=u):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(r.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(r.flags|=1024),t=!1)}return Rs(e,r,n,t,s,a)}function Rs(e,r,n,t,a,s){_c(e,r);var i=(r.flags&128)!==0;if(!t&&!i)return a&&pl(r,n,!1),$e(e,r,s);t=r.stateNode,Jd.current=r;var l=i&&typeof n.getDerivedStateFromError!="function"?null:t.render();return r.flags|=1,e!==null&&i?(r.child=qr(r,e.child,null,s),r.child=qr(r,null,l,s)):ae(e,r,l,s),r.memoizedState=t.state,a&&pl(r,n,!0),r.child}function Ec(e){var r=e.stateNode;r.pendingContext?dl(e,r.pendingContext,r.pendingContext!==r.context):r.context&&dl(e,r.context,!1),ui(e,r.containerInfo)}function Bl(e,r,n,t,a){return Jr(),ai(a),r.flags|=256,ae(e,r,n,t),r.child}var Ss={dehydrated:null,treeContext:null,retryLane:0};function Cs(e){return{baseLanes:e,cachePool:null,transitions:null}}function zc(e,r,n){var t=r.pendingProps,a=A.current,s=!1,i=(r.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(s=!0,r.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),P(A,a&1),e===null)return vs(r),e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(r.mode&1?e.data==="$!"?r.lanes=8:r.lanes=1073741824:r.lanes=1,null):(i=t.children,e=t.fallback,s?(t=r.mode,s=r.child,i={mode:"hidden",children:i},!(t&1)&&s!==null?(s.childLanes=0,s.pendingProps=i):s=oa(i,t,0,null),e=kr(e,t,n,null),s.return=r,e.return=r,s.sibling=e,r.child=s,r.child.memoizedState=Cs(n),r.memoizedState=Ss,e):yi(r,i));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return qd(e,r,i,t,l,a,n);if(s){s=t.fallback,i=r.mode,a=e.child,l=a.sibling;var o={mode:"hidden",children:t.children};return!(i&1)&&r.child!==a?(t=r.child,t.childLanes=0,t.pendingProps=o,r.deletions=null):(t=or(a,o),t.subtreeFlags=a.subtreeFlags&14680064),l!==null?s=or(l,s):(s=kr(s,i,n,null),s.flags|=2),s.return=r,t.return=r,t.sibling=s,r.child=t,t=s,s=r.child,i=e.child.memoizedState,i=i===null?Cs(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},s.memoizedState=i,s.childLanes=e.childLanes&~n,r.memoizedState=Ss,t}return s=e.child,e=s.sibling,t=or(s,{mode:"visible",children:t.children}),!(r.mode&1)&&(t.lanes=n),t.return=r,t.sibling=null,e!==null&&(n=r.deletions,n===null?(r.deletions=[e],r.flags|=16):n.push(e)),r.child=t,r.memoizedState=null,t}function yi(e,r){return r=oa({mode:"visible",children:r},e.mode,0,null),r.return=e,e.child=r}function pt(e,r,n,t){return t!==null&&ai(t),qr(r,e.child,null,n),e=yi(r,r.pendingProps.children),e.flags|=2,r.memoizedState=null,e}function qd(e,r,n,t,a,s,i){if(n)return r.flags&256?(r.flags&=-257,t=Aa(Error(v(422))),pt(e,r,i,t)):r.memoizedState!==null?(r.child=e.child,r.flags|=128,null):(s=t.fallback,a=r.mode,t=oa({mode:"visible",children:t.children},a,0,null),s=kr(s,a,i,null),s.flags|=2,t.return=r,s.return=r,t.sibling=s,r.child=t,r.mode&1&&qr(r,e.child,null,i),r.child.memoizedState=Cs(i),r.memoizedState=Ss,s);if(!(r.mode&1))return pt(e,r,i,null);if(a.data==="$!"){if(t=a.nextSibling&&a.nextSibling.dataset,t)var l=t.dgst;return t=l,s=Error(v(419)),t=Aa(s,t,void 0),pt(e,r,i,t)}if(l=(i&e.childLanes)!==0,ce||l){if(t=X,t!==null){switch(i&-i){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(t.suspendedLanes|i)?0:a,a!==0&&a!==s.retryLane&&(s.retryLane=a,Ve(e,a),ze(t,e,a,-1))}return Si(),t=Aa(Error(v(421))),pt(e,r,i,t)}return a.data==="$?"?(r.flags|=128,r.child=e.child,r=dp.bind(null,e),a._reactRetry=r,null):(e=s.treeContext,he=ar(a.nextSibling),me=r,L=!0,_e=null,e!==null&&(be[we++]=je,be[we++]=We,be[we++]=Sr,je=e.id,We=e.overflow,Sr=r),r=yi(r,t.children),r.flags|=4096,r)}function _l(e,r,n){e.lanes|=r;var t=e.alternate;t!==null&&(t.lanes|=r),ys(e.return,r,n)}function Oa(e,r,n,t,a){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:t,tail:n,tailMode:a}:(s.isBackwards=r,s.rendering=null,s.renderingStartTime=0,s.last=t,s.tail=n,s.tailMode=a)}function Mc(e,r,n){var t=r.pendingProps,a=t.revealOrder,s=t.tail;if(ae(e,r,t.children,n),t=A.current,t&2)t=t&1|2,r.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=r.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_l(e,n,r);else if(e.tag===19)_l(e,n,r);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===r)break e;for(;e.sibling===null;){if(e.return===null||e.return===r)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}t&=1}if(P(A,t),!(r.mode&1))r.memoizedState=null;else switch(a){case"forwards":for(n=r.child,a=null;n!==null;)e=n.alternate,e!==null&&Gt(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=r.child,r.child=null):(a=n.sibling,n.sibling=null),Oa(r,!1,a,n,s);break;case"backwards":for(n=null,a=r.child,r.child=null;a!==null;){if(e=a.alternate,e!==null&&Gt(e)===null){r.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Oa(r,!0,n,null,s);break;case"together":Oa(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function St(e,r){!(r.mode&1)&&e!==null&&(e.alternate=null,r.alternate=null,r.flags|=2)}function $e(e,r,n){if(e!==null&&(r.dependencies=e.dependencies),Nr|=r.lanes,!(n&r.childLanes))return null;if(e!==null&&r.child!==e.child)throw Error(v(153));if(r.child!==null){for(e=r.child,n=or(e,e.pendingProps),r.child=n,n.return=r;e.sibling!==null;)e=e.sibling,n=n.sibling=or(e,e.pendingProps),n.return=r;n.sibling=null}return r.child}function Zd(e,r,n){switch(r.tag){case 3:Ec(r),Jr();break;case 5:ac(r);break;case 1:de(r.type)&&At(r);break;case 4:ui(r,r.stateNode.containerInfo);break;case 10:var t=r.type._context,a=r.memoizedProps.value;P(Wt,t._currentValue),t._currentValue=a;break;case 13:if(t=r.memoizedState,t!==null)return t.dehydrated!==null?(P(A,A.current&1),r.flags|=128,null):n&r.child.childLanes?zc(e,r,n):(P(A,A.current&1),e=$e(e,r,n),e!==null?e.sibling:null);P(A,A.current&1);break;case 19:if(t=(n&r.childLanes)!==0,e.flags&128){if(t)return Mc(e,r,n);r.flags|=128}if(a=r.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),P(A,A.current),t)break;return null;case 22:case 23:return r.lanes=0,Bc(e,r,n)}return $e(e,r,n)}var Pc,Ns,Dc,Ic;Pc=function(e,r){for(var n=r.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break;for(;n.sibling===null;){if(n.return===null||n.return===r)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ns=function(){};Dc=function(e,r,n,t){var a=e.memoizedProps;if(a!==t){e=r.stateNode,wr(Le.current);var s=null;switch(n){case"input":a=Ka(e,a),t=Ka(e,t),s=[];break;case"select":a=j({},a,{value:void 0}),t=j({},t,{value:void 0}),s=[];break;case"textarea":a=Ja(e,a),t=Ja(e,t),s=[];break;default:typeof a.onClick!="function"&&typeof t.onClick=="function"&&(e.onclick=Ft)}Za(n,t);var i;n=null;for(u in a)if(!t.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var l=a[u];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(_n.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in t){var o=t[u];if(l=a!=null?a[u]:void 0,t.hasOwnProperty(u)&&o!==l&&(o!=null||l!=null))if(u==="style")if(l){for(i in l)!l.hasOwnProperty(i)||o&&o.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in o)o.hasOwnProperty(i)&&l[i]!==o[i]&&(n||(n={}),n[i]=o[i])}else n||(s||(s=[]),s.push(u,n)),n=o;else u==="dangerouslySetInnerHTML"?(o=o?o.__html:void 0,l=l?l.__html:void 0,o!=null&&l!==o&&(s=s||[]).push(u,o)):u==="children"?typeof o!="string"&&typeof o!="number"||(s=s||[]).push(u,""+o):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(_n.hasOwnProperty(u)?(o!=null&&u==="onScroll"&&D("scroll",e),s||l===o||(s=[])):(s=s||[]).push(u,o))}n&&(s=s||[]).push("style",n);var u=s;(r.updateQueue=u)&&(r.flags|=4)}};Ic=function(e,r,n,t){n!==t&&(r.flags|=4)};function hn(e,r){if(!L)switch(e.tailMode){case"hidden":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?r||e.tail===null?e.tail=null:e.tail.sibling=null:t.sibling=null}}function re(e){var r=e.alternate!==null&&e.alternate.child===e.child,n=0,t=0;if(r)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,t|=a.subtreeFlags&14680064,t|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,t|=a.subtreeFlags,t|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=t,e.childLanes=n,r}function ep(e,r,n){var t=r.pendingProps;switch(ti(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return re(r),null;case 1:return de(r.type)&&Lt(),re(r),null;case 3:return t=r.stateNode,Zr(),I(ue),I(te),pi(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(ut(r)?r.flags|=4:e===null||e.memoizedState.isDehydrated&&!(r.flags&256)||(r.flags|=1024,_e!==null&&(Ds(_e),_e=null))),Ns(e,r),re(r),null;case 5:di(r);var a=wr(Wn.current);if(n=r.type,e!==null&&r.stateNode!=null)Dc(e,r,n,t,a),e.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!t){if(r.stateNode===null)throw Error(v(166));return re(r),null}if(e=wr(Le.current),ut(r)){t=r.stateNode,n=r.type;var s=r.memoizedProps;switch(t[Ie]=r,t[On]=s,e=(r.mode&1)!==0,n){case"dialog":D("cancel",t),D("close",t);break;case"iframe":case"object":case"embed":D("load",t);break;case"video":case"audio":for(a=0;a<bn.length;a++)D(bn[a],t);break;case"source":D("error",t);break;case"img":case"image":case"link":D("error",t),D("load",t);break;case"details":D("toggle",t);break;case"input":Ai(t,s),D("invalid",t);break;case"select":t._wrapperState={wasMultiple:!!s.multiple},D("invalid",t);break;case"textarea":ji(t,s),D("invalid",t)}Za(n,s),a=null;for(var i in s)if(s.hasOwnProperty(i)){var l=s[i];i==="children"?typeof l=="string"?t.textContent!==l&&(s.suppressHydrationWarning!==!0&&ct(t.textContent,l,e),a=["children",l]):typeof l=="number"&&t.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&ct(t.textContent,l,e),a=["children",""+l]):_n.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&D("scroll",t)}switch(n){case"input":rt(t),Oi(t,s,!0);break;case"textarea":rt(t),Wi(t);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(t.onclick=Ft)}t=a,r.updateQueue=t,t!==null&&(r.flags|=4)}else{i=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=oo(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof t.is=="string"?e=i.createElement(n,{is:t.is}):(e=i.createElement(n),n==="select"&&(i=e,t.multiple?i.multiple=!0:t.size&&(i.size=t.size))):e=i.createElementNS(e,n),e[Ie]=r,e[On]=t,Pc(e,r,!1,!1),r.stateNode=e;e:{switch(i=es(n,t),n){case"dialog":D("cancel",e),D("close",e),a=t;break;case"iframe":case"object":case"embed":D("load",e),a=t;break;case"video":case"audio":for(a=0;a<bn.length;a++)D(bn[a],e);a=t;break;case"source":D("error",e),a=t;break;case"img":case"image":case"link":D("error",e),D("load",e),a=t;break;case"details":D("toggle",e),a=t;break;case"input":Ai(e,t),a=Ka(e,t),D("invalid",e);break;case"option":a=t;break;case"select":e._wrapperState={wasMultiple:!!t.multiple},a=j({},t,{value:void 0}),D("invalid",e);break;case"textarea":ji(e,t),a=Ja(e,t),D("invalid",e);break;default:a=t}Za(n,a),l=a;for(s in l)if(l.hasOwnProperty(s)){var o=l[s];s==="style"?po(e,o):s==="dangerouslySetInnerHTML"?(o=o?o.__html:void 0,o!=null&&co(e,o)):s==="children"?typeof o=="string"?(n!=="textarea"||o!=="")&&En(e,o):typeof o=="number"&&En(e,""+o):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(_n.hasOwnProperty(s)?o!=null&&s==="onScroll"&&D("scroll",e):o!=null&&Us(e,s,o,i))}switch(n){case"input":rt(e),Oi(e,t,!1);break;case"textarea":rt(e),Wi(e);break;case"option":t.value!=null&&e.setAttribute("value",""+cr(t.value));break;case"select":e.multiple=!!t.multiple,s=t.value,s!=null?Hr(e,!!t.multiple,s,!1):t.defaultValue!=null&&Hr(e,!!t.multiple,t.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Ft)}switch(n){case"button":case"input":case"select":case"textarea":t=!!t.autoFocus;break e;case"img":t=!0;break e;default:t=!1}}t&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return re(r),null;case 6:if(e&&r.stateNode!=null)Ic(e,r,e.memoizedProps,t);else{if(typeof t!="string"&&r.stateNode===null)throw Error(v(166));if(n=wr(Wn.current),wr(Le.current),ut(r)){if(t=r.stateNode,n=r.memoizedProps,t[Ie]=r,(s=t.nodeValue!==n)&&(e=me,e!==null))switch(e.tag){case 3:ct(t.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ct(t.nodeValue,n,(e.mode&1)!==0)}s&&(r.flags|=4)}else t=(n.nodeType===9?n:n.ownerDocument).createTextNode(t),t[Ie]=r,r.stateNode=t}return re(r),null;case 13:if(I(A),t=r.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(L&&he!==null&&r.mode&1&&!(r.flags&128))Zo(),Jr(),r.flags|=98560,s=!1;else if(s=ut(r),t!==null&&t.dehydrated!==null){if(e===null){if(!s)throw Error(v(318));if(s=r.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(v(317));s[Ie]=r}else Jr(),!(r.flags&128)&&(r.memoizedState=null),r.flags|=4;re(r),s=!1}else _e!==null&&(Ds(_e),_e=null),s=!0;if(!s)return r.flags&65536?r:null}return r.flags&128?(r.lanes=n,r):(t=t!==null,t!==(e!==null&&e.memoizedState!==null)&&t&&(r.child.flags|=8192,r.mode&1&&(e===null||A.current&1?Q===0&&(Q=3):Si())),r.updateQueue!==null&&(r.flags|=4),re(r),null);case 4:return Zr(),Ns(e,r),e===null&&Ln(r.stateNode.containerInfo),re(r),null;case 10:return li(r.type._context),re(r),null;case 17:return de(r.type)&&Lt(),re(r),null;case 19:if(I(A),s=r.memoizedState,s===null)return re(r),null;if(t=(r.flags&128)!==0,i=s.rendering,i===null)if(t)hn(s,!1);else{if(Q!==0||e!==null&&e.flags&128)for(e=r.child;e!==null;){if(i=Gt(e),i!==null){for(r.flags|=128,hn(s,!1),t=i.updateQueue,t!==null&&(r.updateQueue=t,r.flags|=4),r.subtreeFlags=0,t=n,n=r.child;n!==null;)s=n,e=t,s.flags&=14680066,i=s.alternate,i===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=i.childLanes,s.lanes=i.lanes,s.child=i.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=i.memoizedProps,s.memoizedState=i.memoizedState,s.updateQueue=i.updateQueue,s.type=i.type,e=i.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return P(A,A.current&1|2),r.child}e=e.sibling}s.tail!==null&&G()>rn&&(r.flags|=128,t=!0,hn(s,!1),r.lanes=4194304)}else{if(!t)if(e=Gt(i),e!==null){if(r.flags|=128,t=!0,n=e.updateQueue,n!==null&&(r.updateQueue=n,r.flags|=4),hn(s,!0),s.tail===null&&s.tailMode==="hidden"&&!i.alternate&&!L)return re(r),null}else 2*G()-s.renderingStartTime>rn&&n!==1073741824&&(r.flags|=128,t=!0,hn(s,!1),r.lanes=4194304);s.isBackwards?(i.sibling=r.child,r.child=i):(n=s.last,n!==null?n.sibling=i:r.child=i,s.last=i)}return s.tail!==null?(r=s.tail,s.rendering=r,s.tail=r.sibling,s.renderingStartTime=G(),r.sibling=null,n=A.current,P(A,t?n&1|2:n&1),r):(re(r),null);case 22:case 23:return Ri(),t=r.memoizedState!==null,e!==null&&e.memoizedState!==null!==t&&(r.flags|=8192),t&&r.mode&1?fe&1073741824&&(re(r),r.subtreeFlags&6&&(r.flags|=8192)):re(r),null;case 24:return null;case 25:return null}throw Error(v(156,r.tag))}function rp(e,r){switch(ti(r),r.tag){case 1:return de(r.type)&&Lt(),e=r.flags,e&65536?(r.flags=e&-65537|128,r):null;case 3:return Zr(),I(ue),I(te),pi(),e=r.flags,e&65536&&!(e&128)?(r.flags=e&-65537|128,r):null;case 5:return di(r),null;case 13:if(I(A),e=r.memoizedState,e!==null&&e.dehydrated!==null){if(r.alternate===null)throw Error(v(340));Jr()}return e=r.flags,e&65536?(r.flags=e&-65537|128,r):null;case 19:return I(A),null;case 4:return Zr(),null;case 10:return li(r.type._context),null;case 22:case 23:return Ri(),null;case 24:return null;default:return null}}var ft=!1,ne=!1,np=typeof WeakSet=="function"?WeakSet:Set,x=null;function Wr(e,r){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(t){W(e,r,t)}else n.current=null}function Ts(e,r,n){try{n()}catch(t){W(e,r,t)}}var El=!1;function tp(e,r){if(us=Pt,e=jo(),ri(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var t=n.getSelection&&n.getSelection();if(t&&t.rangeCount!==0){n=t.anchorNode;var a=t.anchorOffset,s=t.focusNode;t=t.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var i=0,l=-1,o=-1,u=0,m=0,h=e,f=null;r:for(;;){for(var y;h!==n||a!==0&&h.nodeType!==3||(l=i+a),h!==s||t!==0&&h.nodeType!==3||(o=i+t),h.nodeType===3&&(i+=h.nodeValue.length),(y=h.firstChild)!==null;)f=h,h=y;for(;;){if(h===e)break r;if(f===n&&++u===a&&(l=i),f===s&&++m===t&&(o=i),(y=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=y}n=l===-1||o===-1?null:{start:l,end:o}}else n=null}n=n||{start:0,end:0}}else n=null;for(ds={focusedElem:e,selectionRange:n},Pt=!1,x=r;x!==null;)if(r=x,e=r.child,(r.subtreeFlags&1028)!==0&&e!==null)e.return=r,x=e;else for(;x!==null;){r=x;try{var b=r.alternate;if(r.flags&1024)switch(r.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var w=b.memoizedProps,F=b.memoizedState,d=r.stateNode,c=d.getSnapshotBeforeUpdate(r.elementType===r.type?w:Te(r.type,w),F);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=r.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(g){W(r,r.return,g)}if(e=r.sibling,e!==null){e.return=r.return,x=e;break}x=r.return}return b=El,El=!1,b}function Nn(e,r,n){var t=r.updateQueue;if(t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var s=a.destroy;a.destroy=void 0,s!==void 0&&Ts(r,n,s)}a=a.next}while(a!==t)}}function ia(e,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var n=r=r.next;do{if((n.tag&e)===e){var t=n.create;n.destroy=t()}n=n.next}while(n!==r)}}function Bs(e){var r=e.ref;if(r!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof r=="function"?r(e):r.current=e}}function Fc(e){var r=e.alternate;r!==null&&(e.alternate=null,Fc(r)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(r=e.stateNode,r!==null&&(delete r[Ie],delete r[On],delete r[hs],delete r[Od],delete r[jd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Lc(e){return e.tag===5||e.tag===3||e.tag===4}function zl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Lc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _s(e,r,n){var t=e.tag;if(t===5||t===6)e=e.stateNode,r?n.nodeType===8?n.parentNode.insertBefore(e,r):n.insertBefore(e,r):(n.nodeType===8?(r=n.parentNode,r.insertBefore(e,n)):(r=n,r.appendChild(e)),n=n._reactRootContainer,n!=null||r.onclick!==null||(r.onclick=Ft));else if(t!==4&&(e=e.child,e!==null))for(_s(e,r,n),e=e.sibling;e!==null;)_s(e,r,n),e=e.sibling}function Es(e,r,n){var t=e.tag;if(t===5||t===6)e=e.stateNode,r?n.insertBefore(e,r):n.appendChild(e);else if(t!==4&&(e=e.child,e!==null))for(Es(e,r,n),e=e.sibling;e!==null;)Es(e,r,n),e=e.sibling}var J=null,Be=!1;function Ke(e,r,n){for(n=n.child;n!==null;)Ac(e,r,n),n=n.sibling}function Ac(e,r,n){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(qt,n)}catch{}switch(n.tag){case 5:ne||Wr(n,r);case 6:var t=J,a=Be;J=null,Ke(e,r,n),J=t,Be=a,J!==null&&(Be?(e=J,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):J.removeChild(n.stateNode));break;case 18:J!==null&&(Be?(e=J,n=n.stateNode,e.nodeType===8?Ma(e.parentNode,n):e.nodeType===1&&Ma(e,n),Dn(e)):Ma(J,n.stateNode));break;case 4:t=J,a=Be,J=n.stateNode.containerInfo,Be=!0,Ke(e,r,n),J=t,Be=a;break;case 0:case 11:case 14:case 15:if(!ne&&(t=n.updateQueue,t!==null&&(t=t.lastEffect,t!==null))){a=t=t.next;do{var s=a,i=s.destroy;s=s.tag,i!==void 0&&(s&2||s&4)&&Ts(n,r,i),a=a.next}while(a!==t)}Ke(e,r,n);break;case 1:if(!ne&&(Wr(n,r),t=n.stateNode,typeof t.componentWillUnmount=="function"))try{t.props=n.memoizedProps,t.state=n.memoizedState,t.componentWillUnmount()}catch(l){W(n,r,l)}Ke(e,r,n);break;case 21:Ke(e,r,n);break;case 22:n.mode&1?(ne=(t=ne)||n.memoizedState!==null,Ke(e,r,n),ne=t):Ke(e,r,n);break;default:Ke(e,r,n)}}function Ml(e){var r=e.updateQueue;if(r!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new np),r.forEach(function(t){var a=pp.bind(null,e,t);n.has(t)||(n.add(t),t.then(a,a))})}}function Ne(e,r){var n=r.deletions;if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];try{var s=e,i=r,l=i;e:for(;l!==null;){switch(l.tag){case 5:J=l.stateNode,Be=!1;break e;case 3:J=l.stateNode.containerInfo,Be=!0;break e;case 4:J=l.stateNode.containerInfo,Be=!0;break e}l=l.return}if(J===null)throw Error(v(160));Ac(s,i,a),J=null,Be=!1;var o=a.alternate;o!==null&&(o.return=null),a.return=null}catch(u){W(a,r,u)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Oc(r,e),r=r.sibling}function Oc(e,r){var n=e.alternate,t=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ne(r,e),Pe(e),t&4){try{Nn(3,e,e.return),ia(3,e)}catch(w){W(e,e.return,w)}try{Nn(5,e,e.return)}catch(w){W(e,e.return,w)}}break;case 1:Ne(r,e),Pe(e),t&512&&n!==null&&Wr(n,n.return);break;case 5:if(Ne(r,e),Pe(e),t&512&&n!==null&&Wr(n,n.return),e.flags&32){var a=e.stateNode;try{En(a,"")}catch(w){W(e,e.return,w)}}if(t&4&&(a=e.stateNode,a!=null)){var s=e.memoizedProps,i=n!==null?n.memoizedProps:s,l=e.type,o=e.updateQueue;if(e.updateQueue=null,o!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&io(a,s),es(l,i);var u=es(l,s);for(i=0;i<o.length;i+=2){var m=o[i],h=o[i+1];m==="style"?po(a,h):m==="dangerouslySetInnerHTML"?co(a,h):m==="children"?En(a,h):Us(a,m,h,u)}switch(l){case"input":Ya(a,s);break;case"textarea":lo(a,s);break;case"select":var f=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!s.multiple;var y=s.value;y!=null?Hr(a,!!s.multiple,y,!1):f!==!!s.multiple&&(s.defaultValue!=null?Hr(a,!!s.multiple,s.defaultValue,!0):Hr(a,!!s.multiple,s.multiple?[]:"",!1))}a[On]=s}catch(w){W(e,e.return,w)}}break;case 6:if(Ne(r,e),Pe(e),t&4){if(e.stateNode===null)throw Error(v(162));a=e.stateNode,s=e.memoizedProps;try{a.nodeValue=s}catch(w){W(e,e.return,w)}}break;case 3:if(Ne(r,e),Pe(e),t&4&&n!==null&&n.memoizedState.isDehydrated)try{Dn(r.containerInfo)}catch(w){W(e,e.return,w)}break;case 4:Ne(r,e),Pe(e);break;case 13:Ne(r,e),Pe(e),a=e.child,a.flags&8192&&(s=a.memoizedState!==null,a.stateNode.isHidden=s,!s||a.alternate!==null&&a.alternate.memoizedState!==null||(xi=G())),t&4&&Ml(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(ne=(u=ne)||m,Ne(r,e),ne=u):Ne(r,e),Pe(e),t&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!m&&e.mode&1)for(x=e,m=e.child;m!==null;){for(h=x=m;x!==null;){switch(f=x,y=f.child,f.tag){case 0:case 11:case 14:case 15:Nn(4,f,f.return);break;case 1:Wr(f,f.return);var b=f.stateNode;if(typeof b.componentWillUnmount=="function"){t=f,n=f.return;try{r=t,b.props=r.memoizedProps,b.state=r.memoizedState,b.componentWillUnmount()}catch(w){W(t,n,w)}}break;case 5:Wr(f,f.return);break;case 22:if(f.memoizedState!==null){Dl(h);continue}}y!==null?(y.return=f,x=y):Dl(h)}m=m.sibling}e:for(m=null,h=e;;){if(h.tag===5){if(m===null){m=h;try{a=h.stateNode,u?(s=a.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=h.stateNode,o=h.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null,l.style.display=uo("display",i))}catch(w){W(e,e.return,w)}}}else if(h.tag===6){if(m===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(w){W(e,e.return,w)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;m===h&&(m=null),h=h.return}m===h&&(m=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ne(r,e),Pe(e),t&4&&Ml(e);break;case 21:break;default:Ne(r,e),Pe(e)}}function Pe(e){var r=e.flags;if(r&2){try{e:{for(var n=e.return;n!==null;){if(Lc(n)){var t=n;break e}n=n.return}throw Error(v(160))}switch(t.tag){case 5:var a=t.stateNode;t.flags&32&&(En(a,""),t.flags&=-33);var s=zl(e);Es(e,s,a);break;case 3:case 4:var i=t.stateNode.containerInfo,l=zl(e);_s(e,l,i);break;default:throw Error(v(161))}}catch(o){W(e,e.return,o)}e.flags&=-3}r&4096&&(e.flags&=-4097)}function ap(e,r,n){x=e,jc(e)}function jc(e,r,n){for(var t=(e.mode&1)!==0;x!==null;){var a=x,s=a.child;if(a.tag===22&&t){var i=a.memoizedState!==null||ft;if(!i){var l=a.alternate,o=l!==null&&l.memoizedState!==null||ne;l=ft;var u=ne;if(ft=i,(ne=o)&&!u)for(x=a;x!==null;)i=x,o=i.child,i.tag===22&&i.memoizedState!==null?Il(a):o!==null?(o.return=i,x=o):Il(a);for(;s!==null;)x=s,jc(s),s=s.sibling;x=a,ft=l,ne=u}Pl(e)}else a.subtreeFlags&8772&&s!==null?(s.return=a,x=s):Pl(e)}}function Pl(e){for(;x!==null;){var r=x;if(r.flags&8772){var n=r.alternate;try{if(r.flags&8772)switch(r.tag){case 0:case 11:case 15:ne||ia(5,r);break;case 1:var t=r.stateNode;if(r.flags&4&&!ne)if(n===null)t.componentDidMount();else{var a=r.elementType===r.type?n.memoizedProps:Te(r.type,n.memoizedProps);t.componentDidUpdate(a,n.memoizedState,t.__reactInternalSnapshotBeforeUpdate)}var s=r.updateQueue;s!==null&&vl(r,s,t);break;case 3:var i=r.updateQueue;if(i!==null){if(n=null,r.child!==null)switch(r.child.tag){case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}vl(r,i,n)}break;case 5:var l=r.stateNode;if(n===null&&r.flags&4){n=l;var o=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":o.autoFocus&&n.focus();break;case"img":o.src&&(n.src=o.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var u=r.alternate;if(u!==null){var m=u.memoizedState;if(m!==null){var h=m.dehydrated;h!==null&&Dn(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}ne||r.flags&512&&Bs(r)}catch(f){W(r,r.return,f)}}if(r===e){x=null;break}if(n=r.sibling,n!==null){n.return=r.return,x=n;break}x=r.return}}function Dl(e){for(;x!==null;){var r=x;if(r===e){x=null;break}var n=r.sibling;if(n!==null){n.return=r.return,x=n;break}x=r.return}}function Il(e){for(;x!==null;){var r=x;try{switch(r.tag){case 0:case 11:case 15:var n=r.return;try{ia(4,r)}catch(o){W(r,n,o)}break;case 1:var t=r.stateNode;if(typeof t.componentDidMount=="function"){var a=r.return;try{t.componentDidMount()}catch(o){W(r,a,o)}}var s=r.return;try{Bs(r)}catch(o){W(r,s,o)}break;case 5:var i=r.return;try{Bs(r)}catch(o){W(r,i,o)}}}catch(o){W(r,r.return,o)}if(r===e){x=null;break}var l=r.sibling;if(l!==null){l.return=r.return,x=l;break}x=r.return}}var sp=Math.ceil,Qt=Qe.ReactCurrentDispatcher,bi=Qe.ReactCurrentOwner,ke=Qe.ReactCurrentBatchConfig,z=0,X=null,V=null,q=0,fe=0,Ur=pr(0),Q=0,Vn=null,Nr=0,la=0,wi=0,Tn=null,oe=null,xi=0,rn=1/0,Ae=null,Kt=!1,zs=null,ir=null,ht=!1,er=null,Yt=0,Bn=0,Ms=null,Ct=-1,Nt=0;function se(){return z&6?G():Ct!==-1?Ct:Ct=G()}function lr(e){return e.mode&1?z&2&&q!==0?q&-q:Ud.transition!==null?(Nt===0&&(Nt=So()),Nt):(e=M,e!==0||(e=window.event,e=e===void 0?16:zo(e.type)),e):1}function ze(e,r,n,t){if(50<Bn)throw Bn=0,Ms=null,Error(v(185));Qn(e,n,t),(!(z&2)||e!==X)&&(e===X&&(!(z&2)&&(la|=n),Q===4&&qe(e,q)),pe(e,t),n===1&&z===0&&!(r.mode&1)&&(rn=G()+500,ta&&fr()))}function pe(e,r){var n=e.callbackNode;Uu(e,r);var t=Mt(e,e===X?q:0);if(t===0)n!==null&&Gi(n),e.callbackNode=null,e.callbackPriority=0;else if(r=t&-t,e.callbackPriority!==r){if(n!=null&&Gi(n),r===1)e.tag===0?Wd(Fl.bind(null,e)):Xo(Fl.bind(null,e)),Ld(function(){!(z&6)&&fr()}),n=null;else{switch(Co(t)){case 1:n=Qs;break;case 4:n=ko;break;case 16:n=zt;break;case 536870912:n=Ro;break;default:n=zt}n=Kc(n,Wc.bind(null,e))}e.callbackPriority=r,e.callbackNode=n}}function Wc(e,r){if(Ct=-1,Nt=0,z&6)throw Error(v(327));var n=e.callbackNode;if(Kr()&&e.callbackNode!==n)return null;var t=Mt(e,e===X?q:0);if(t===0)return null;if(t&30||t&e.expiredLanes||r)r=Xt(e,t);else{r=t;var a=z;z|=2;var s=Hc();(X!==e||q!==r)&&(Ae=null,rn=G()+500,xr(e,r));do try{op();break}catch(l){Uc(e,l)}while(!0);ii(),Qt.current=s,z=a,V!==null?r=0:(X=null,q=0,r=Q)}if(r!==0){if(r===2&&(a=ss(e),a!==0&&(t=a,r=Ps(e,a))),r===1)throw n=Vn,xr(e,0),qe(e,t),pe(e,G()),n;if(r===6)qe(e,t);else{if(a=e.current.alternate,!(t&30)&&!ip(a)&&(r=Xt(e,t),r===2&&(s=ss(e),s!==0&&(t=s,r=Ps(e,s))),r===1))throw n=Vn,xr(e,0),qe(e,t),pe(e,G()),n;switch(e.finishedWork=a,e.finishedLanes=t,r){case 0:case 1:throw Error(v(345));case 2:vr(e,oe,Ae);break;case 3:if(qe(e,t),(t&130023424)===t&&(r=xi+500-G(),10<r)){if(Mt(e,0)!==0)break;if(a=e.suspendedLanes,(a&t)!==t){se(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=fs(vr.bind(null,e,oe,Ae),r);break}vr(e,oe,Ae);break;case 4:if(qe(e,t),(t&4194240)===t)break;for(r=e.eventTimes,a=-1;0<t;){var i=31-Ee(t);s=1<<i,i=r[i],i>a&&(a=i),t&=~s}if(t=a,t=G()-t,t=(120>t?120:480>t?480:1080>t?1080:1920>t?1920:3e3>t?3e3:4320>t?4320:1960*sp(t/1960))-t,10<t){e.timeoutHandle=fs(vr.bind(null,e,oe,Ae),t);break}vr(e,oe,Ae);break;case 5:vr(e,oe,Ae);break;default:throw Error(v(329))}}}return pe(e,G()),e.callbackNode===n?Wc.bind(null,e):null}function Ps(e,r){var n=Tn;return e.current.memoizedState.isDehydrated&&(xr(e,r).flags|=256),e=Xt(e,r),e!==2&&(r=oe,oe=n,r!==null&&Ds(r)),e}function Ds(e){oe===null?oe=e:oe.push.apply(oe,e)}function ip(e){for(var r=e;;){if(r.flags&16384){var n=r.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var t=0;t<n.length;t++){var a=n[t],s=a.getSnapshot;a=a.value;try{if(!Me(s(),a))return!1}catch{return!1}}}if(n=r.child,r.subtreeFlags&16384&&n!==null)n.return=r,r=n;else{if(r===e)break;for(;r.sibling===null;){if(r.return===null||r.return===e)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function qe(e,r){for(r&=~wi,r&=~la,e.suspendedLanes|=r,e.pingedLanes&=~r,e=e.expirationTimes;0<r;){var n=31-Ee(r),t=1<<n;e[n]=-1,r&=~t}}function Fl(e){if(z&6)throw Error(v(327));Kr();var r=Mt(e,0);if(!(r&1))return pe(e,G()),null;var n=Xt(e,r);if(e.tag!==0&&n===2){var t=ss(e);t!==0&&(r=t,n=Ps(e,t))}if(n===1)throw n=Vn,xr(e,0),qe(e,r),pe(e,G()),n;if(n===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=r,vr(e,oe,Ae),pe(e,G()),null}function ki(e,r){var n=z;z|=1;try{return e(r)}finally{z=n,z===0&&(rn=G()+500,ta&&fr())}}function Tr(e){er!==null&&er.tag===0&&!(z&6)&&Kr();var r=z;z|=1;var n=ke.transition,t=M;try{if(ke.transition=null,M=1,e)return e()}finally{M=t,ke.transition=n,z=r,!(z&6)&&fr()}}function Ri(){fe=Ur.current,I(Ur)}function xr(e,r){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Fd(n)),V!==null)for(n=V.return;n!==null;){var t=n;switch(ti(t),t.tag){case 1:t=t.type.childContextTypes,t!=null&&Lt();break;case 3:Zr(),I(ue),I(te),pi();break;case 5:di(t);break;case 4:Zr();break;case 13:I(A);break;case 19:I(A);break;case 10:li(t.type._context);break;case 22:case 23:Ri()}n=n.return}if(X=e,V=e=or(e.current,null),q=fe=r,Q=0,Vn=null,wi=la=Nr=0,oe=Tn=null,br!==null){for(r=0;r<br.length;r++)if(n=br[r],t=n.interleaved,t!==null){n.interleaved=null;var a=t.next,s=n.pending;if(s!==null){var i=s.next;s.next=a,t.next=i}n.pending=t}br=null}return e}function Uc(e,r){do{var n=V;try{if(ii(),kt.current=$t,Vt){for(var t=O.memoizedState;t!==null;){var a=t.queue;a!==null&&(a.pending=null),t=t.next}Vt=!1}if(Cr=0,Y=$=O=null,Cn=!1,Un=0,bi.current=null,n===null||n.return===null){Q=1,Vn=r,V=null;break}e:{var s=e,i=n.return,l=n,o=r;if(r=q,l.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){var u=o,m=l,h=m.tag;if(!(m.mode&1)&&(h===0||h===11||h===15)){var f=m.alternate;f?(m.updateQueue=f.updateQueue,m.memoizedState=f.memoizedState,m.lanes=f.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Rl(i);if(y!==null){y.flags&=-257,Sl(y,i,l,s,r),y.mode&1&&kl(s,u,r),r=y,o=u;var b=r.updateQueue;if(b===null){var w=new Set;w.add(o),r.updateQueue=w}else b.add(o);break e}else{if(!(r&1)){kl(s,u,r),Si();break e}o=Error(v(426))}}else if(L&&l.mode&1){var F=Rl(i);if(F!==null){!(F.flags&65536)&&(F.flags|=256),Sl(F,i,l,s,r),ai(en(o,l));break e}}s=o=en(o,l),Q!==4&&(Q=2),Tn===null?Tn=[s]:Tn.push(s),s=i;do{switch(s.tag){case 3:s.flags|=65536,r&=-r,s.lanes|=r;var d=Cc(s,o,r);gl(s,d);break e;case 1:l=o;var c=s.type,p=s.stateNode;if(!(s.flags&128)&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(ir===null||!ir.has(p)))){s.flags|=65536,r&=-r,s.lanes|=r;var g=Nc(s,l,r);gl(s,g);break e}}s=s.return}while(s!==null)}Vc(n)}catch(k){r=k,V===n&&n!==null&&(V=n=n.return);continue}break}while(!0)}function Hc(){var e=Qt.current;return Qt.current=$t,e===null?$t:e}function Si(){(Q===0||Q===3||Q===2)&&(Q=4),X===null||!(Nr&268435455)&&!(la&268435455)||qe(X,q)}function Xt(e,r){var n=z;z|=2;var t=Hc();(X!==e||q!==r)&&(Ae=null,xr(e,r));do try{lp();break}catch(a){Uc(e,a)}while(!0);if(ii(),z=n,Qt.current=t,V!==null)throw Error(v(261));return X=null,q=0,Q}function lp(){for(;V!==null;)Gc(V)}function op(){for(;V!==null&&!Pu();)Gc(V)}function Gc(e){var r=Qc(e.alternate,e,fe);e.memoizedProps=e.pendingProps,r===null?Vc(e):V=r,bi.current=null}function Vc(e){var r=e;do{var n=r.alternate;if(e=r.return,r.flags&32768){if(n=rp(n,r),n!==null){n.flags&=32767,V=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Q=6,V=null;return}}else if(n=ep(n,r,fe),n!==null){V=n;return}if(r=r.sibling,r!==null){V=r;return}V=r=e}while(r!==null);Q===0&&(Q=5)}function vr(e,r,n){var t=M,a=ke.transition;try{ke.transition=null,M=1,cp(e,r,n,t)}finally{ke.transition=a,M=t}return null}function cp(e,r,n,t){do Kr();while(er!==null);if(z&6)throw Error(v(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var s=n.lanes|n.childLanes;if(Hu(e,s),e===X&&(V=X=null,q=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ht||(ht=!0,Kc(zt,function(){return Kr(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ke.transition,ke.transition=null;var i=M;M=1;var l=z;z|=4,bi.current=null,tp(e,n),Oc(n,e),_d(ds),Pt=!!us,ds=us=null,e.current=n,ap(n),Du(),z=l,M=i,ke.transition=s}else e.current=n;if(ht&&(ht=!1,er=e,Yt=a),s=e.pendingLanes,s===0&&(ir=null),Lu(n.stateNode),pe(e,G()),r!==null)for(t=e.onRecoverableError,n=0;n<r.length;n++)a=r[n],t(a.value,{componentStack:a.stack,digest:a.digest});if(Kt)throw Kt=!1,e=zs,zs=null,e;return Yt&1&&e.tag!==0&&Kr(),s=e.pendingLanes,s&1?e===Ms?Bn++:(Bn=0,Ms=e):Bn=0,fr(),null}function Kr(){if(er!==null){var e=Co(Yt),r=ke.transition,n=M;try{if(ke.transition=null,M=16>e?16:e,er===null)var t=!1;else{if(e=er,er=null,Yt=0,z&6)throw Error(v(331));var a=z;for(z|=4,x=e.current;x!==null;){var s=x,i=s.child;if(x.flags&16){var l=s.deletions;if(l!==null){for(var o=0;o<l.length;o++){var u=l[o];for(x=u;x!==null;){var m=x;switch(m.tag){case 0:case 11:case 15:Nn(8,m,s)}var h=m.child;if(h!==null)h.return=m,x=h;else for(;x!==null;){m=x;var f=m.sibling,y=m.return;if(Fc(m),m===u){x=null;break}if(f!==null){f.return=y,x=f;break}x=y}}}var b=s.alternate;if(b!==null){var w=b.child;if(w!==null){b.child=null;do{var F=w.sibling;w.sibling=null,w=F}while(w!==null)}}x=s}}if(s.subtreeFlags&2064&&i!==null)i.return=s,x=i;else e:for(;x!==null;){if(s=x,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Nn(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,x=d;break e}x=s.return}}var c=e.current;for(x=c;x!==null;){i=x;var p=i.child;if(i.subtreeFlags&2064&&p!==null)p.return=i,x=p;else e:for(i=c;x!==null;){if(l=x,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:ia(9,l)}}catch(k){W(l,l.return,k)}if(l===i){x=null;break e}var g=l.sibling;if(g!==null){g.return=l.return,x=g;break e}x=l.return}}if(z=a,fr(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(qt,e)}catch{}t=!0}return t}finally{M=n,ke.transition=r}}return!1}function Ll(e,r,n){r=en(n,r),r=Cc(e,r,1),e=sr(e,r,1),r=se(),e!==null&&(Qn(e,1,r),pe(e,r))}function W(e,r,n){if(e.tag===3)Ll(e,e,n);else for(;r!==null;){if(r.tag===3){Ll(r,e,n);break}else if(r.tag===1){var t=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof t.componentDidCatch=="function"&&(ir===null||!ir.has(t))){e=en(n,e),e=Nc(r,e,1),r=sr(r,e,1),e=se(),r!==null&&(Qn(r,1,e),pe(r,e));break}}r=r.return}}function up(e,r,n){var t=e.pingCache;t!==null&&t.delete(r),r=se(),e.pingedLanes|=e.suspendedLanes&n,X===e&&(q&n)===n&&(Q===4||Q===3&&(q&130023424)===q&&500>G()-xi?xr(e,0):wi|=n),pe(e,r)}function $c(e,r){r===0&&(e.mode&1?(r=at,at<<=1,!(at&130023424)&&(at=4194304)):r=1);var n=se();e=Ve(e,r),e!==null&&(Qn(e,r,n),pe(e,n))}function dp(e){var r=e.memoizedState,n=0;r!==null&&(n=r.retryLane),$c(e,n)}function pp(e,r){var n=0;switch(e.tag){case 13:var t=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:t=e.stateNode;break;default:throw Error(v(314))}t!==null&&t.delete(r),$c(e,n)}var Qc;Qc=function(e,r,n){if(e!==null)if(e.memoizedProps!==r.pendingProps||ue.current)ce=!0;else{if(!(e.lanes&n)&&!(r.flags&128))return ce=!1,Zd(e,r,n);ce=!!(e.flags&131072)}else ce=!1,L&&r.flags&1048576&&Jo(r,jt,r.index);switch(r.lanes=0,r.tag){case 2:var t=r.type;St(e,r),e=r.pendingProps;var a=Xr(r,te.current);Qr(r,n),a=hi(null,r,t,e,a,n);var s=mi();return r.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,de(t)?(s=!0,At(r)):s=!1,r.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ci(r),a.updater=sa,r.stateNode=a,a._reactInternals=r,ws(r,t,e,n),r=Rs(null,r,t,!0,s,n)):(r.tag=0,L&&s&&ni(r),ae(null,r,a,n),r=r.child),r;case 16:t=r.elementType;e:{switch(St(e,r),e=r.pendingProps,a=t._init,t=a(t._payload),r.type=t,a=r.tag=hp(t),e=Te(t,e),a){case 0:r=ks(null,r,t,e,n);break e;case 1:r=Tl(null,r,t,e,n);break e;case 11:r=Cl(null,r,t,e,n);break e;case 14:r=Nl(null,r,t,Te(t.type,e),n);break e}throw Error(v(306,t,""))}return r;case 0:return t=r.type,a=r.pendingProps,a=r.elementType===t?a:Te(t,a),ks(e,r,t,a,n);case 1:return t=r.type,a=r.pendingProps,a=r.elementType===t?a:Te(t,a),Tl(e,r,t,a,n);case 3:e:{if(Ec(r),e===null)throw Error(v(387));t=r.pendingProps,s=r.memoizedState,a=s.element,tc(e,r),Ht(r,t,null,n);var i=r.memoizedState;if(t=i.element,s.isDehydrated)if(s={element:t,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},r.updateQueue.baseState=s,r.memoizedState=s,r.flags&256){a=en(Error(v(423)),r),r=Bl(e,r,t,n,a);break e}else if(t!==a){a=en(Error(v(424)),r),r=Bl(e,r,t,n,a);break e}else for(he=ar(r.stateNode.containerInfo.firstChild),me=r,L=!0,_e=null,n=rc(r,null,t,n),r.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Jr(),t===a){r=$e(e,r,n);break e}ae(e,r,t,n)}r=r.child}return r;case 5:return ac(r),e===null&&vs(r),t=r.type,a=r.pendingProps,s=e!==null?e.memoizedProps:null,i=a.children,ps(t,a)?i=null:s!==null&&ps(t,s)&&(r.flags|=32),_c(e,r),ae(e,r,i,n),r.child;case 6:return e===null&&vs(r),null;case 13:return zc(e,r,n);case 4:return ui(r,r.stateNode.containerInfo),t=r.pendingProps,e===null?r.child=qr(r,null,t,n):ae(e,r,t,n),r.child;case 11:return t=r.type,a=r.pendingProps,a=r.elementType===t?a:Te(t,a),Cl(e,r,t,a,n);case 7:return ae(e,r,r.pendingProps,n),r.child;case 8:return ae(e,r,r.pendingProps.children,n),r.child;case 12:return ae(e,r,r.pendingProps.children,n),r.child;case 10:e:{if(t=r.type._context,a=r.pendingProps,s=r.memoizedProps,i=a.value,P(Wt,t._currentValue),t._currentValue=i,s!==null)if(Me(s.value,i)){if(s.children===a.children&&!ue.current){r=$e(e,r,n);break e}}else for(s=r.child,s!==null&&(s.return=r);s!==null;){var l=s.dependencies;if(l!==null){i=s.child;for(var o=l.firstContext;o!==null;){if(o.context===t){if(s.tag===1){o=Ue(-1,n&-n),o.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var m=u.pending;m===null?o.next=o:(o.next=m.next,m.next=o),u.pending=o}}s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ys(s.return,n,r),l.lanes|=n;break}o=o.next}}else if(s.tag===10)i=s.type===r.type?null:s.child;else if(s.tag===18){if(i=s.return,i===null)throw Error(v(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),ys(i,n,r),i=s.sibling}else i=s.child;if(i!==null)i.return=s;else for(i=s;i!==null;){if(i===r){i=null;break}if(s=i.sibling,s!==null){s.return=i.return,i=s;break}i=i.return}s=i}ae(e,r,a.children,n),r=r.child}return r;case 9:return a=r.type,t=r.pendingProps.children,Qr(r,n),a=Re(a),t=t(a),r.flags|=1,ae(e,r,t,n),r.child;case 14:return t=r.type,a=Te(t,r.pendingProps),a=Te(t.type,a),Nl(e,r,t,a,n);case 15:return Tc(e,r,r.type,r.pendingProps,n);case 17:return t=r.type,a=r.pendingProps,a=r.elementType===t?a:Te(t,a),St(e,r),r.tag=1,de(t)?(e=!0,At(r)):e=!1,Qr(r,n),Sc(r,t,a),ws(r,t,a,n),Rs(null,r,t,!0,e,n);case 19:return Mc(e,r,n);case 22:return Bc(e,r,n)}throw Error(v(156,r.tag))};function Kc(e,r){return xo(e,r)}function fp(e,r,n,t){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=t,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xe(e,r,n,t){return new fp(e,r,n,t)}function Ci(e){return e=e.prototype,!(!e||!e.isReactComponent)}function hp(e){if(typeof e=="function")return Ci(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Gs)return 11;if(e===Vs)return 14}return 2}function or(e,r){var n=e.alternate;return n===null?(n=xe(e.tag,r,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=r,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,r=e.dependencies,n.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Tt(e,r,n,t,a,s){var i=2;if(t=e,typeof e=="function")Ci(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Mr:return kr(n.children,a,s,r);case Hs:i=8,a|=8;break;case Ga:return e=xe(12,n,r,a|2),e.elementType=Ga,e.lanes=s,e;case Va:return e=xe(13,n,r,a),e.elementType=Va,e.lanes=s,e;case $a:return e=xe(19,n,r,a),e.elementType=$a,e.lanes=s,e;case to:return oa(n,a,s,r);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ro:i=10;break e;case no:i=9;break e;case Gs:i=11;break e;case Vs:i=14;break e;case Ye:i=16,t=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return r=xe(i,n,r,a),r.elementType=e,r.type=t,r.lanes=s,r}function kr(e,r,n,t){return e=xe(7,e,t,r),e.lanes=n,e}function oa(e,r,n,t){return e=xe(22,e,t,r),e.elementType=to,e.lanes=n,e.stateNode={isHidden:!1},e}function ja(e,r,n){return e=xe(6,e,null,r),e.lanes=n,e}function Wa(e,r,n){return r=xe(4,e.children!==null?e.children:[],e.key,r),r.lanes=n,r.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},r}function mp(e,r,n,t,a){this.tag=r,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xa(0),this.expirationTimes=xa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xa(0),this.identifierPrefix=t,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Ni(e,r,n,t,a,s,i,l,o){return e=new mp(e,r,n,l,o),r===1?(r=1,s===!0&&(r|=8)):r=0,s=xe(3,null,null,r),e.current=s,s.stateNode=e,s.memoizedState={element:t,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ci(s),e}function gp(e,r,n){var t=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zr,key:t==null?null:""+t,children:e,containerInfo:r,implementation:n}}function Yc(e){if(!e)return ur;e=e._reactInternals;e:{if(_r(e)!==e||e.tag!==1)throw Error(v(170));var r=e;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(de(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(v(171))}if(e.tag===1){var n=e.type;if(de(n))return Yo(e,n,r)}return r}function Xc(e,r,n,t,a,s,i,l,o){return e=Ni(n,t,!0,e,a,s,i,l,o),e.context=Yc(null),n=e.current,t=se(),a=lr(n),s=Ue(t,a),s.callback=r??null,sr(n,s,a),e.current.lanes=a,Qn(e,a,t),pe(e,t),e}function ca(e,r,n,t){var a=r.current,s=se(),i=lr(a);return n=Yc(n),r.context===null?r.context=n:r.pendingContext=n,r=Ue(s,i),r.payload={element:e},t=t===void 0?null:t,t!==null&&(r.callback=t),e=sr(a,r,i),e!==null&&(ze(e,a,i,s),xt(e,a,i)),i}function Jt(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Al(e,r){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<r?n:r}}function Ti(e,r){Al(e,r),(e=e.alternate)&&Al(e,r)}function vp(){return null}var Jc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Bi(e){this._internalRoot=e}ua.prototype.render=Bi.prototype.render=function(e){var r=this._internalRoot;if(r===null)throw Error(v(409));ca(e,r,null,null)};ua.prototype.unmount=Bi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var r=e.containerInfo;Tr(function(){ca(null,e,null,null)}),r[Ge]=null}};function ua(e){this._internalRoot=e}ua.prototype.unstable_scheduleHydration=function(e){if(e){var r=Bo();e={blockedOn:null,target:e,priority:r};for(var n=0;n<Je.length&&r!==0&&r<Je[n].priority;n++);Je.splice(n,0,e),n===0&&Eo(e)}};function _i(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function da(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ol(){}function yp(e,r,n,t,a){if(a){if(typeof t=="function"){var s=t;t=function(){var u=Jt(i);s.call(u)}}var i=Xc(r,t,e,0,null,!1,!1,"",Ol);return e._reactRootContainer=i,e[Ge]=i.current,Ln(e.nodeType===8?e.parentNode:e),Tr(),i}for(;a=e.lastChild;)e.removeChild(a);if(typeof t=="function"){var l=t;t=function(){var u=Jt(o);l.call(u)}}var o=Ni(e,0,!1,null,null,!1,!1,"",Ol);return e._reactRootContainer=o,e[Ge]=o.current,Ln(e.nodeType===8?e.parentNode:e),Tr(function(){ca(r,o,n,t)}),o}function pa(e,r,n,t,a){var s=n._reactRootContainer;if(s){var i=s;if(typeof a=="function"){var l=a;a=function(){var o=Jt(i);l.call(o)}}ca(r,i,e,a)}else i=yp(n,r,e,a,t);return Jt(i)}No=function(e){switch(e.tag){case 3:var r=e.stateNode;if(r.current.memoizedState.isDehydrated){var n=yn(r.pendingLanes);n!==0&&(Ks(r,n|1),pe(r,G()),!(z&6)&&(rn=G()+500,fr()))}break;case 13:Tr(function(){var t=Ve(e,1);if(t!==null){var a=se();ze(t,e,1,a)}}),Ti(e,1)}};Ys=function(e){if(e.tag===13){var r=Ve(e,134217728);if(r!==null){var n=se();ze(r,e,134217728,n)}Ti(e,134217728)}};To=function(e){if(e.tag===13){var r=lr(e),n=Ve(e,r);if(n!==null){var t=se();ze(n,e,r,t)}Ti(e,r)}};Bo=function(){return M};_o=function(e,r){var n=M;try{return M=e,r()}finally{M=n}};ns=function(e,r,n){switch(r){case"input":if(Ya(e,n),r=n.name,n.type==="radio"&&r!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<n.length;r++){var t=n[r];if(t!==e&&t.form===e.form){var a=na(t);if(!a)throw Error(v(90));so(t),Ya(t,a)}}}break;case"textarea":lo(e,n);break;case"select":r=n.value,r!=null&&Hr(e,!!n.multiple,r,!1)}};mo=ki;go=Tr;var bp={usingClientEntryPoint:!1,Events:[Yn,Fr,na,fo,ho,ki]},mn={findFiberByHostInstance:yr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wp={bundleType:mn.bundleType,version:mn.version,rendererPackageName:mn.rendererPackageName,rendererConfig:mn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=bo(e),e===null?null:e.stateNode},findFiberByHostInstance:mn.findFiberByHostInstance||vp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var mt=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!mt.isDisabled&&mt.supportsFiber)try{qt=mt.inject(wp),Fe=mt}catch{}}ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bp;ve.createPortal=function(e,r){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_i(r))throw Error(v(200));return gp(e,r,null,n)};ve.createRoot=function(e,r){if(!_i(e))throw Error(v(299));var n=!1,t="",a=Jc;return r!=null&&(r.unstable_strictMode===!0&&(n=!0),r.identifierPrefix!==void 0&&(t=r.identifierPrefix),r.onRecoverableError!==void 0&&(a=r.onRecoverableError)),r=Ni(e,1,!1,null,null,n,!1,t,a),e[Ge]=r.current,Ln(e.nodeType===8?e.parentNode:e),new Bi(r)};ve.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var r=e._reactInternals;if(r===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=bo(r),e=e===null?null:e.stateNode,e};ve.flushSync=function(e){return Tr(e)};ve.hydrate=function(e,r,n){if(!da(r))throw Error(v(200));return pa(null,e,r,!0,n)};ve.hydrateRoot=function(e,r,n){if(!_i(e))throw Error(v(405));var t=n!=null&&n.hydratedSources||null,a=!1,s="",i=Jc;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),r=Xc(r,null,e,1,n??null,a,!1,s,i),e[Ge]=r.current,Ln(e),t)for(e=0;e<t.length;e++)n=t[e],a=n._getVersion,a=a(n._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[n,a]:r.mutableSourceEagerHydrationData.push(n,a);return new ua(r)};ve.render=function(e,r,n){if(!da(r))throw Error(v(200));return pa(null,e,r,!1,n)};ve.unmountComponentAtNode=function(e){if(!da(e))throw Error(v(40));return e._reactRootContainer?(Tr(function(){pa(null,null,e,!1,function(){e._reactRootContainer=null,e[Ge]=null})}),!0):!1};ve.unstable_batchedUpdates=ki;ve.unstable_renderSubtreeIntoContainer=function(e,r,n,t){if(!da(n))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return pa(e,r,n,!1,t)};ve.version="18.3.1-next-f1338f8080-20240426";function qc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qc)}catch(e){console.error(e)}}qc(),Jl.exports=ve;var xp=Jl.exports,Zc,jl=xp;Zc=jl.createRoot,jl.hydrateRoot;const kp=`/* Release Center native DSH Client UI (v4: rich styling + branch pickers).\r
 * Mounts as tRc("打包中心") in conversation.view next to Chat / Trajectory.\r
 * Pure React via module loader; all colors come from --dsw-alias-* theme tokens (+ color-mix).\r
 * Communicates only with the Host route /dsh-release-center/api/* (no external webpage). */\r
window.__ModuleLoader__.load({\r
  id: "dsh-release-center",\r
  factory(require) {\r
    const React = require("react");\r
    const h = React.createElement;\r
    const { useState, useEffect, useRef, useCallback, useMemo } = React;\r
    // ---- i18n (zh default, en optional) ----\r
    const RC_EN = {"打包中心":"Build Center","生产":"Production","归档":"Archived","独立":"Independent","成功":"Success","失败":"Failed","已取消":"Cancelled","取消中":"Cancelling","排队中":"Queued","构建中":"Building","已跟随会话":"Synced with session","默认打包分支（保存后仅当前项目生效）":"Default build branch (saved per project)","保存后仅对当前项目生效；未设置时自动采用仓库探测的默认分支（origin/HEAD），无可用项目时回退全局默认。":"Applies to this project only; when unset the repo-detected default (origin/HEAD) is used, falling back to the global default.","已将当前项目默认分支设为「":"Default branch for this project set to ","（仅当前项目生效）。":" (this project only).","已设为全局默认打包分支「":"Global default build branch set to ","当前项目生效：":"Active for this project: ","请先选择一个默认分支":"Please pick a default branch first","保存默认分支失败：":"Failed to save default branch: ","当前生效：":"Active: ","当前项目默认：":"Project default: ","响应解析失败 HTTP ":"Failed to parse response (HTTP ","请求超时（超过 ":"Request timed out (over "," 秒），请稍后重试或检查服务状态":" s). Please retry later or check the service status","选择分支":"Select branch","重新拉取远程分支列表":"Refresh remote branch list","搜索分支名称（或输入新分支名回车）":"Search branches (or type a new name and press Enter)","无匹配分支（可回车使用输入的分支名）":"No match (press Enter to use the typed name)","正在加载分支列表…（也可直接输入分支名后按 Enter）":"Loading branches… (or type a name and press Enter)","分支":"Branch","使用分支名：":"Use branch name: ","路径与目录":"Paths & directories","默认工作区目录":"Default workspace directory","如 D:/workspace/demo（留空走干净 worktree 打包）":"e.g. D:/workspace/demo (empty = clean worktree builds)","数据与产物存放根目录":"Root directory for data & artifacts","默认 ~/.release-center-plugin/data":"Default ~/.release-center-plugin/data","默认打包分支（可在工作台一键选择）":"Default build branch (also pickable in the workbench)","如 feat-integration-test":"e.g. feat-integration-test","内部服务端口（默认 18765）":"Internal service port (default 18765)","后端子目录名":"Backend subdirectory name","前端子目录名":"Frontend subdirectory name","Maven / JDK 工具链":"Maven / JDK toolchain","Maven 本地仓库路径":"Maven local repository path","如 D:/maven-repo":"e.g. D:/maven-repo","Maven 额外参数":"Extra Maven arguments","JDK 路径（JAVA_HOME）":"JDK path (JAVA_HOME)","如 D:/jdks/corretto-8":"e.g. D:/jdks/corretto-8","Maven JVM 参数（MAVEN_OPTS）":"Maven JVM options (MAVEN_OPTS)","如 -Xmx1536m":"e.g. -Xmx1536m","Maven 命令或路径":"Maven command or path","mvn（Windows 自动用 mvn.cmd）":"mvn (mvn.cmd is used automatically on Windows)","使用内置 maven-settings.xml（私服镜像）":"Use the bundled maven-settings.xml (private mirror)","打包时跳过测试编译与执行（-Dmaven.test.skip=true，避免残留测试文件导致打包失败）":"Skip test compilation & execution when building (-Dmaven.test.skip=true; avoids stale test files breaking builds)","前端脚本与运行环境":"Frontend scripts & runtime","前端包管理器":"Frontend package manager","前端测试脚本名（留空按系统选）":"Frontend test script name (blank = auto by OS)","Windows: build:win / 其他: build":"Windows: build:win / others: build","前端生产脚本名（留空按系统选）":"Frontend production script name (blank = auto by OS)","Windows: prod:win / 其他: prod":"Windows: prod:win / others: prod","pnpm 命令或路径":"pnpm command or path","npm 命令或路径":"npm command or path","Python 解释器路径（留空自动检测）":"Python interpreter path (blank = auto-detect)","python 或 python3 绝对路径":"Absolute path to python / python3","网页端":"Web console","启用浏览器网页端（默认开启；关闭后仍可在 DSH 面板与对话工具中使用，浏览器打开内部端口将显示禁用提示）":"Enable the browser web console (on by default; when off, the DSH panel and Agent tools still work and the browser shows a disabled page)","端口必须是 1024–65535 之间的整数（建议保留默认 18765）":"Port must be an integer between 1024 and 65535 (keep the default 18765)","没有需要保存的修改":"No changes to save","配置已保存并生效":"Configuration saved and applied","保存失败：":"Save failed: ","放弃未保存修改":"Discard unsaved changes","有未保存的配置修改，确定放弃并重新读取吗？":"There are unsaved changes. Discard them and reload?","放弃修改":"Discard changes","已重新读取当前生效配置":"Reloaded the effective configuration","所有参数保存在用户插件配置（~/.release-center-plugin/config.json），保存后 Agent 工具与本面板同时生效。工作区、Maven、前端脚本与网页端开关立即生效；端口、数据目录、仓库目录等启动参数保存后请重启本地打包服务（如正在构建，会在任务结束后由插件自动重启）。":"All settings live in the user plugin config (~/.release-center-plugin/config.json) and apply to both Agent tools and this panel once saved. Workspace, Maven, frontend scripts and the web-console toggle apply immediately; startup options such as port, data directory and repo directory require restarting the local build service (if a build is running, the plugin restarts it automatically when the task finishes).","● 已修改":"● Modified","有 ":""," 项参数已修改待保存":" setting(s) modified, pending save","所有配置项与已生效参数一致":"All settings match the effective values","重新读取":"Reload","保存中…":"Saving…","保存配置":"Save settings","请确认操作":"Please confirm","确认":"Confirm","取消":"Cancel","本地分支：":"Local branch: ","远程分支：":"Remote branch: ","标签：":"Tags: ","查看此标签提交":"View commits of this tag","基于此标签新建分支…":"New branch from this tag…","删除本地标签 ":"Delete local tag ","删除本地标签":"Delete local tag","确认删除本地标签 ":"Delete local tag ","？（不影响远程标签）":"? (remote tags untouched)","删除":"Delete","删除标签":"Delete tag","更新合并此分支与同名远程 ":"Update-merge this branch with its remote ","（当前分支更新工作区）":" (updates the current worktree)","（不切换当前分支）":" (current branch not switched)","已最新":"Up to date","推送此分支到远程 ":"Push this branch to remote ","推送分支到远程":"Push branch to remote","将本地分支 ":"Push local branch "," 推送到 ":" to ","\\n\\n将推送 ":"\\n\\nWill push "," 个未推送提交。":" unpushed commit(s).","确认推送":"Confirm push","推送分支":"Push branch","自定义推送选项…（改目标分支名 / 安全强推）":"Advanced push options… (target branch name / safe force-push)","检出此分支（切换当前分支到 ":"Check out this branch (switch current branch to ","检出分支":"Check out branch","切换到分支 ":"Switch to branch ","？":"?","（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":" (git refuses if uncommitted changes would conflict)","检出":"Check out","当前已检出的分支":"Currently checked-out branch","查看此分支相对 ":"View commits this branch is ahead of "," 多出的未推送提交":" (unpushed)","合并与变基（作用于当前分支 ":"Merge & rebase (apply to current branch ","，与「更新此分支」不同)":", unlike \\"update this branch\\")","直接合并本地 ":"Merge local branch "," 到当前分支（Merge）":" into the current branch (Merge)","当前分支变基到此分支（Rebase onto ":"Rebase current branch onto this branch (Rebase onto ","基于此分支新建分支…":"New branch from this branch…","重命名此分支…":"Rename this branch…","删除本地分支（安全 -d）…":"Delete local branch (safe -d)…","删除本地分支":"Delete local branch","确认删除本地分支 ":"Delete local branch ","（未合并的分支 git 会拒绝）？":"? (git refuses unmerged branches)","删除分支":"Delete branch","强制删除本地分支（-D）…":"Force-delete local branch (-D)…","强制删除分支":"Force-delete branch","强制删除分支 ":"Force-delete branch "," 可能会丢失未合并的提交！确认？":" may lose unmerged commits! Confirm?","强制删除":"Force delete","抓取此远程分支最新提交（git fetch ":"Fetch latest commits of this remote branch (git fetch ","更新合并本地同名分支 ":"Update-merge local branch "," 与 ":" with ","推送当前分支到此远程分支 ":"Push the current branch to this remote branch ","检出为本地分支并跟踪（会切换分支）…":"Check out as local branch with tracking (switches branch)…","合并与变基到当前分支 ":"Merge & rebase into current branch ","合并到当前分支（Merge ":"Merge into current branch (Merge ","删除远程分支 ":"Delete remote branch ","删除远程分支":"Delete remote branch","确认从远程删除分支 ":"Delete remote branch ","会执行 git push ":"It runs git push ","，协作者也会受影响！":" — collaborators are affected too!","删除远程分支（基线分支受保护）":"Delete remote branch (baseline branches are protected)","优选到当前分支（Cherry-pick）":"Cherry-pick onto current branch","回退此提交（Revert，生成反向提交）":"Revert this commit (creates a reverse commit)","重置当前分支到此提交…":"Reset current branch to this commit…","基于此提交新建分支…":"New branch from this commit…","在此提交上创建标签…":"Create tag on this commit…","复制提交哈希 ":"Copy commit hash ","抓取远程分支 ":"Fetch remote branch ","已抓取远程分支 ":"Fetched remote branch "," 最新提交（本地没有同名分支，未切换分支）。如需修改可右键「检出为本地分支并跟踪」。":" latest commits (no local branch of the same name; current branch unchanged). Right-click \\"Check out as local branch with tracking\\" to work on it.","抓取远程分支失败：":"Failed to fetch remote branch: ","更新分支 ":"Update branch "," 到 ":" to ","分支 ":"Branch "," 已是其远程对应分支 ":" is already in sync with its remote branch "," 的最新状态（无需更新）。":" (nothing to update).","\\n\\n提示：该分支本地还有 ":"\\n\\nNote: this branch also has "," 个提交未推送到远程（可右键「推送此分支到远程」）。":" unpushed commit(s) locally (right-click \\"Push this branch to remote\\").","\\n\\n当前检出分支保持为 ":"\\n\\nThe current checked-out branch stays ","已将分支「":"Updated branch \\"","」更新到远程对应分支 ":"\\" to its remote branch "," 最新（拉入 ":" latest (pulled "," 个提交）✓":" commits) ✓","未切换分支：当前仍在 ":"Branch not switched: still on ","，工作区文件未改动。":", worktree untouched.","分支「":"Branch \\"","」与其远程已分叉":"\\" has diverged from its remote","对比对象是该分支自身的远程对应分支（不是当前分支）：":"The comparison is against this branch's own remote counterpart (not the current branch):","• 本地分支 ":"• Local branch "," 有 ":" has "," 个未推送提交":" unpushed commit(s)","• 远程 ":"• Remote "," 个新提交":" new commit(s)","\\n\\n选择「以远程为准更新」会把本地分支 ":"\\n\\nChoosing \\"Update to remote\\" resets the local branch "," 重置指向远程最新（覆盖本地未推送提交）；选择「取消」则不改动任何分支。当前分支 ":" to the remote latest (overwriting local unpushed commits); \\"Cancel\\" changes nothing. The current branch "," 始终保持不变。":" is never touched.","以远程为准更新此分支":"Update this branch to remote","取消更新":"Cancel update","确认覆盖本地分支 ":"Overwrite local branch ","再次确认：本地分支 ":"Final confirm: the "," 上未推送的 ":" branch's "," 个提交将不在该分支上保留（git reflog 仍可找回），覆盖为 ":" unpushed commit(s) will not stay on it (still recoverable via git reflog); it will be overwritten to "," 最新。确认执行？":" latest. Proceed?","确认覆盖":"Overwrite","已取消更新，分支 ":"Update cancelled; branch "," 保持原样。":" is untouched.","已将本地分支 ":"Aligned local branch "," 更新对齐到 ":" to ","（当前分支仍为 ":" (current branch still ","已取消更新：分支 ":"Update cancelled: branch "," 与当前分支 ":" and the current branch "," 均未改动。":" are both untouched.","当前分支 ":"Current branch "," 已快进到其远程对应分支 ":" has fast-forwarded to its remote branch "," 最新（更新 ":" latest (updated "," 分叉":" diverged","本地有 ":"Local: "," 个未推送提交，远程对应分支 ":" unpushed commit(s); its remote branch has "," 个新提交，无法直接快进。":" new commit(s); fast-forward is impossible.","请选择合并方式（只涉及当前分支与 ":"Choose how to integrate (only the current branch and ","Merge 合并远程更新":"Merge remote updates","Rebase 变基到远程":"Rebase onto remote","已取消更新，仓库保持原样。":"Update cancelled; repository untouched."," 已通过 ":" was updated via "," 更新到远程最新 ✓":" to the remote latest ✓","更新分支「":"Update branch \\"","」失败：":"\\" failed: ","\\n\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\\n\\n(If it says local changes would be overwritten, commit or stash them first)"," 最新提交（本地无同名分支，未切换分支）。":" latest commits (no same-name local branch; current branch unchanged).","更新合并分支 ":"Update-merge branch "," 与它的远程对应分支 ":" with its remote branch "," 合并时发生冲突，已自动中止该分支合并并保持原样；当前分支 ":" hit merge conflicts; that merge was aborted and left as-is; the current branch "," 未切换。":" was not switched."," 已是最新（与 ":" is up to date (matches "," 一致）":")","，当前分支工作区无需更新。":"; the current worktree needs no update.","；当前分支仍为 ":"; the current branch is still "," 已与同名远程分支 ":" has been update-merged with its remote branch "," 更新合并成功 ✓":" successfully ✓","（当前分支工作区已更新）":" (the current worktree was updated)","（未切换当前分支 ":" (current branch ","，工作区未受影响）":" untouched; worktree unaffected)","（提示：该操作需要重启一次 DSH 让最新后端动作生效）":" (Tip: restart DSH once so the latest backend takes effect)"," 失败：":" failed: ","更新合并所有本地分支（各自同名远程分支）":"Update-merge all local branches (each with its own remote)","将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\\n\\n• 各分支独立处理，不会互相合并\\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\\n• 有冲突的分支会自动中止并跳过，其它分支继续\\n\\n确认开始批量更新合并？":"For every local branch: fetch its own remote counterpart (origin/<branch>) and merge it into that local branch.\\n\\n• Branches are handled independently and never merged into each other\\n• Your current branch is not switched; its uncommitted changes are untouched (a dirty current branch is skipped for safety)\\n• Branches with conflicts are aborted and skipped; others continue\\n\\nStart the batch update-merge?","开始更新合并":"Start update-merge","更新合并全部本地分支":"Update-merge all local branches","已合并":"Merged","合并冲突已跳过":"Conflict skipped","有未提交改动已跳过":"Skipped (dirty worktree)","无远程分支":"No remote branch","全部同名分支更新合并完成：共 ":"Batch update-merge finished: "," 个，已合并 ":" total, ","，已最新 ":" up to date, ","，冲突跳过 ":" conflict-skipped, ","，其它跳过 ":" other-skipped, ","，失败 ":" failed ","更新合并全部本地分支失败：":"Batch update-merge failed: ","读取领先提交失败：":"Failed to read ahead commits: ","Git 读取失败：":"Git read failed: ","Git 操作":"Git operation"," 产生了合并冲突，请在「本地变更」中解决冲突后提交，或点击工具栏中止本次操作。":" hit merge conflicts. Resolve them under \\"Local changes\\" and commit, or abort the operation from the toolbar.","Git 操作完成":"Git operation finished"," 成功 ✓":" succeeded ✓","（提示：新操作需要重启一次 DSH 使最新后端动作生效）":" (Tip: restart DSH once so the latest backend takes effect)","Git 操作失败":"Git operation failed","请填写分支名":"Branch name is required","创建并切换分支":"Create & switch to branch","创建分支":"Create branch","请填写标签名":"Tag name is required","创建标签":"Create tag","请选择要合入的来源分支":"Pick a source branch to merge","合并分支":"Merge branch","请填写变基目标分支/基点":"Rebase target branch / base is required","变基 Rebase":"Rebase","请填写新的分支名称":"New branch name is required","重命名分支":"Rename branch","推送到远程":"Push to remote","确认推送以下分支到远程？":"Push the following branch to the remote?","远程仓库：":"Remote: ","当前分支":"Current branch","目标远程分支：":"Target remote branch: ","推送 Push":"Push","拉取 Pull":"Pull","硬重置确认":"Hard reset confirm","硬重置 --hard 会丢弃当前未提交的工作区改动！确认继续？":"Hard reset (--hard) discards uncommitted worktree changes! Continue?","继续硬重置":"Continue hard reset","重置 Reset":"Reset","Cherry-pick 确认":"Cherry-pick confirm","确认将 ":"Cherry-pick "," 个提交优选到当前分支（":" commit(s) onto the current branch (","）？\\n注意：请遵守团队分支合并规范。":")?\\nNote: follow your team's merge conventions.","确认优选":"Confirm cherry-pick","优选 Cherry-pick":"Cherry-pick","Revert 回退确认":"Revert confirm","确认生成反向提交以回退 ":"Create a reverse commit to revert ","确认回退":"Confirm revert","回退 Revert":"Revert","请填写提交说明":"Commit message is required","测试集成分支提交确认":"Integration branch commit confirm","当前在测试集成分支 feat-integration-test（按团队分支规范禁止直接提交）。确认这是你明确要求的临时提交吗？":"You are on the integration branch feat-integration-test (direct commits are forbidden by team policy). Confirm this is an explicitly requested temporary commit?","确认临时提交":"Confirm temporary commit","提交并推送确认":"Commit & push confirm","确认提交后立即推送分支 ":"Commit and immediately push branch "," 到远程？":" to the remote?","提交并推送":"Commit & push","提交":"Commit","(顶层)":"(top level)","单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"Click: update-merge with its remote (current branch not switched); right-click: full menu","该分支领先远程对应分支 ":"This branch is ahead of its remote by "," 个提交（未推送）":" commit(s) (unpushed)","该分支落后远程对应分支 ":"This branch is behind its remote by "," 个提交，点击直接更新此分支（不切换分支）":" commit(s) — click to update it in place (branch not switched)","更新合并此分支与同名远程分支（不切换当前分支）":"Update-merge this branch with its remote (current branch not switched)","推送此分支到远程 origin":"Push this branch to origin","推送当前分支到远程":"Push the current branch to remote","更多操作（同右键菜单）":"More actions (same as context menu)","无匹配分支":"No matching branch","切换分支":"Switch branch","确认切换到分支 ":"Switch to branch ","切换":"Switch","后端仓库":"Backend repository","前端仓库":"Frontend repository","指定目录":"Custom directory","输入本地 Git 仓库绝对路径":"Absolute path of a local Git repository","打开":"Open","跟踪 ":"Tracking ","本地领先远程":"Local ahead of remote","本地落后远程":"Local behind remote","进行中: ":"In progress: ","中止合并":"Abort merge","确认中止当前正在进行的 Merge？":"Abort the in-progress merge?","中止变基":"Abort rebase","确认中止当前正在进行的 Rebase？":"Abort the in-progress rebase?","抓取 Fetch":"Fetch","抓取":"Fetch","把仓库所有本地分支分别与它同名的远程分支(origin/分支名)更新并合并（各自独立，不切换当前分支）":"Update-merge every local branch with its same-name remote (origin/<branch>), independently, without switching the current branch","更新合并":"Update-merge","拉取":"Pull","推送":"Push","新分支":"New branch","合并":"Merge","变基":"Rebase","标签":"Tag","贮藏":"Stash","本地变更":"Local changes","刷新":"Refresh","仓库规范提示：":"Repository policy note: ","正在执行：":"Running: ","（如远程推送/拉取涉及网络传输，请稍候…）":" (remote push/pull may take a moment…)","分支与标签":"Branches & tags"," 本地":" local","搜索分支/标签…":"Search branches/tags…","本地分支 ":"Local branch ","远程分支 ":"Remote branch ","标签 ":"Tag ","本地分支":"Local branches","远程分支":"Remote branches","拉取更新":"Pull updates","推送此分支到远程":"Push this branch to remote","合并此分支到当前分支":"Merge this branch into the current branch","更多分支操作（重命名、变基、删除、删除远程分支等）":"More branch actions (rename, rebase, delete, delete remote…)","更多操作 ⋯":"More ⋯","提交历史":"Commit history","当前 HEAD":"Current HEAD","选中分支：":"Selected branch: ","未选":"None","全部本地与远程分支":"All local & remote branches","清除筛选":"Clear filters","文本 / 提交号 / 分支标签筛选…":"Filter by text / SHA / branch/tag…","全部作者":"All authors","日期：不限":"Date: any","近 1 周":"Last week","近 1 个月":"Last month","近 3 个月":"Last 3 months","自定义起始日 →":"Custom since →","按文件路径筛选（仓库内相对路径）":"Filter by file path (repo-relative)","正在读取提交历史…":"Loading commit history…","没有符合筛选条件的提交":"No commits match the filters","加载更早提交…":"Load earlier commits…","提交详情与逐文件 Diff":"Commit details & per-file diff","文件 Diff":"File diff","优选":"Cherry-pick","回退":"Revert","重置":"Reset","打标签":"Tag","父 ":"Parent ","关闭":"Close","点击左侧任意提交查看逐文件行级 Diff；或点击顶部「本地变更」查看未提交修改。":"Click any commit on the left for per-file diffs, or open \\"Local changes\\" above for uncommitted edits.","该文件无文本补丁内容（可能是二进制或无变更）。":"No text patch for this file (binary or unchanged).","本地变更与提交":"Local changes & commit","工作区很干净，没有未提交的文件改动。":"The worktree is clean — no uncommitted changes.","冲突文件（需先解决）":"Conflicted files (resolve first)","已暂存更改 (Staged)":"Staged changes","未暂存更改 (Unstaged)":"Unstaged changes","未跟踪文件 (Untracked)":"Untracked files","暂存文件":"Stage files","暂存全部":"Stage all","取消暂存":"Unstage","全部取消暂存":"Unstage all","丢弃本地改动":"Discard local changes","确认丢弃所选分组的文件改动？此操作不可恢复！":"Discard the selected group's file changes? This cannot be undone!","丢弃改动":"Discard changes","丢弃":"Discard","（点击查看行级 diff）":" (click for line diff)","暂存":"Stage","点击左侧文件名预览行级 Diff；勾选文件后可只提交勾选部分（留空则提交已暂存文件）。":"Click a file on the left to preview its diff; check files to commit only those (empty selection commits staged files).","提交说明（Git Hooks 正常执行，不会绕过 check-merge-loss）":"Commit message (Git hooks run normally; check-merge-loss is never bypassed)","例如：fix(app-module): 修复某业务逻辑":"e.g. fix(app-module): fix a business logic bug","--amend 修订上次提交":"--amend last commit","提交后推送到远程":"Push after commit","请先勾选文件":"Check files first","暂存勾选":"Stage checked","新建 / 检出分支":"New / check out branch","创建 Git 标签":"Create Git tag","合并分支 (Merge)":"Merge branch","变基 (Rebase)":"Rebase","推送到远程 (Push)":"Push to remote","拉取更新 (Pull)":"Pull updates","重置分支 (Reset)":"Reset branch","优选提交 (Cherry-pick)":"Cherry-pick commits","反向回退 (Revert)":"Revert","贮藏管理 (Stash)":"Stash manager","重命名分支 (Rename)":"Rename branch","新分支名称":"New branch name","如 feat/my-feature":"e.g. feat/my-feature","起点分支 / 提交（Start point）":"Start point (branch / commit)","\\n将推送 ":"\\nWill push ","\\n提示：该分支本地还有 ":"\\nNote: this branch also has ","\\n当前检出分支保持为 ":"\\nThe current checked-out branch stays ","\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\\n(If it says local changes would be overwritten, commit or stash them first)","\\n本地分支：":"\\nLocal branch: ","\\n目标远程分支：":"\\nTarget remote branch: ","Git 提交历史":"Git History","任务与日志":"Tasks & Logs","路径与参数配置":"Paths & Settings","改用干净 worktree 模式打包远程代码":"Switch to clean-worktree mode to build remote code","重新检查工作区":"Re-inspect workspace","本地打包引擎":"Local build engine","运行中":"Running","连接中…":"Connecting…"," · 本机服务":" · local service","默认打包分支":"Default build branch","当前生效：":"Effective: ","可在下方切换并保存":"Switch and save below","当前工作区":"Current workspace","干净 worktree 模式":"Clean worktree mode"," 个项目有未提交改动":" project(s) with uncommitted changes","工作区干净":"Worktree clean","待检查":"Not inspected","留空时使用远端干净隔离 worktree 打包":"When empty, builds run in a clean isolated worktree of the remote code","最近成功构建":"Latest successful build","暂无成功记录":"No successful build yet","打开该构建的任务详情与日志":"Open this build's task details & logs","工作区与默认打包分支":"Workspace & default build branch","分支列表实时来自远程仓库，可直接下拉选择或搜索":"Branches come live from the remote; pick from the dropdown or search","默认打包分支（保存后全局生效）":"Default build branch (applies globally once saved)","生效：":"Effective: ","选择或输入默认分支":"Pick or type the default branch","设为默认分支":"Set as default branch","保存后立即写入用户配置，作为对话工具与面板默认分支。":"Saved immediately to the user config as the default branch for Agent tools and the panel.","工作区目录（可选）":"Workspace directory (optional)","留空 = 干净隔离 worktree 打包远端代码":"Empty = build remote code in a clean isolated worktree","检查":"Inspect","清空路径，使用干净 worktree 打包远端已提交代码":"Clear the path and build committed remote code in a clean worktree","干净模式":"Clean mode","工作区检查报错：":"Workspace inspection error: ","工作区路径已修改，点击右侧「检查」查看最新分支与未提交改动状态。":"Workspace path changed — click \\"Inspect\\" to see the latest branch and dirty status.","目录未找到":"Directory not found","有未提交改动":"Has uncommitted changes","依赖已装":"Dependencies installed","需装依赖":"Dependencies missing","选择打包环境与构建内容":"Build environment & contents","test · 测试打包":"test · test build","prod · 生产打包":"prod · production build","生产打包仅允许生产分支（":"Production builds only allow the production branch (","），归档与独立分支会被策略拒绝。":"); archived and independent branches are rejected by policy.","后端打包":"Backend build","打包后端":"Include backend","不打包后端":"Skip backend","后端打包分支（直接选择或搜索）":"Backend build branch (pick or search)","选择后端分支":"Select backend branch","已选 ":"Selected "," 个模块":" module(s)","不勾 = 全部模块":"None checked = all modules","全部模块":"All modules","全选":"Select all","本次跳过后端打包。选好分支或点击右上角「打包后端」即可加入。":"Backend build is skipped this time. Pick a branch or click \\"Include backend\\" to add it.","前端打包":"Frontend build","打包前端":"Include frontend","启用前端打包":"Enable frontend build","前端打包分支（选择分支会自动启用前端打包）":"Frontend build branch (picking one enables the frontend build)","选择前端分支":"Select frontend branch","✓ 已加入本次构建 · Windows 自动用 build:win，macOS/Linux 自动用 build（按 OS 自动匹配脚本）":"✓ Added to this build · Windows uses build:win, macOS/Linux use build (matched by OS automatically)","本次暂不打包前端（前端代码未改动时可跳过）。选上面分支或点「启用前端打包」即加入。":"Frontend build is skipped this time (safe when frontend code is unchanged). Pick a branch above or click \\"Enable frontend build\\" to add it.","启动中… (":"Starting… (","开始打包":"Start build","预演中… (":"Previewing… (","预览打包命令":"Preview build commands","当前模式：本地工作区打包（请留意未提交改动提示）":"Mode: local workspace build (watch the uncommitted-changes warnings)","当前模式：干净 worktree 打包远程已提交代码":"Mode: clean-worktree build of committed remote code","打包命令预演（不执行构建）":"Build command preview (nothing is executed)","已复制预演命令":"Preview commands copied","复制失败，请手动选中复制":"Copy failed — please select and copy manually","复制命令":"Copy commands","后端 ":"Backend ","前端 ":"Frontend ","构建历史":"Build history","暂无构建记录，去「打包工作台」发起一次吧":"No builds yet — start one from the Build Workbench","最近一次成功构建默认保留，不可删除":"The latest successful build is always kept","最近成功 · 保留":"Latest success · kept","构建仍在进行中，必须保留，不能删除":"Build still in progress — must be kept","分支策略（branch-policy.json）":"Branch Policy (branch-policy.json)","生产基线分支（prod 打包唯一允许的分支）":"Production branch (the only branch allowed for prod builds)","如 main 或 main-dev":"e.g. main or main-dev","独立功能分支（逗号分隔，仅允许 test 打包）":"Independent feature branches (comma-separated, test builds only)","如 feat/my-feature, feat/other":"e.g. feat/my-feature, feat/other","归档分支前缀（逗号分隔，禁止任何打包）":"Archived branch prefixes (comma-separated, no builds allowed)","数据盘最低可用空间（GB，低于禁止新构建）":"Minimum free disk space (GB; builds blocked below this)","保存后立即写入 branch-policy.json 并热更新打包服务与 Git 保护规则，无需重启。":"Saved instantly to branch-policy.json and hot-applied to the build service and git guards — no restart needed.","保存分支策略":"Save Branch Policy","修改分支策略":"Modify Branch Policy","保存后立即生效：生产分支决定 prod 打包允许的分支；归档前缀分支禁止打包；独立分支仅允许 test 打包。确定保存吗？":"Takes effect immediately: the production branch controls which branch may be built for prod; archived prefixes are blocked entirely; independent branches allow test builds only. Save now?","分支策略已保存并即时生效":"Branch policy saved and applied instantly","生产分支不能为空":"Production branch cannot be empty","最低可用空间必须是不小于 1 的整数（GB）":"Minimum free space must be an integer ≥ 1 (GB)","读取分支策略失败：":"Failed to read branch policy: ","进行中 · 保留":"In progress · kept","删除此历史构建记录及其产物目录（不可恢复）":"Delete this build record and its artifact directory (irreversible)","删除历史构建 ":"Delete build ","后端(":"Backend (","构建详情与实时日志":"Build details & live logs","最近成功 · 默认保留":"Latest success · always kept","拉到底部":"Scroll to bottom","在浏览器中下载该任务的完整构建日志":"Download the full build log in the browser","下载日志":"Download log","产物目录":"Artifacts folder","物料包":"Bundle","删除中…":"Deleting…","取消构建":"Cancel build","失败原因：":"Failure reason: ","正在加载日志…":"Loading logs…","请选择左侧任务查看日志与产物":"Select a build on the left to view logs and artifacts","构建产物（":"Artifacts (","在浏览器中下载该物料":"Download this artifact in the browser","下载":"Download","已复制产物路径：":"Artifact path copied: ","复制失败，请手动选中路径复制":"Copy failed — please select the path and copy manually","复制":"Copy","？\\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":"?\\n(git refuses if uncommitted changes would conflict)","，与「更新此分支」不同）":", unlike \\"update this branch\\")","（不切换分支）":" (branch not switched)","？\\n会执行 git push ":"?\\nIt runs git push "," 个提交）✓\\n未切换分支：当前仍在 ":" commits) ✓\\nBranch not switched: still on ","对比对象是该分支自身的远程对应分支（不是当前分支）：\\n• 本地分支 ":"The comparison is against this branch's own remote counterpart (not the current branch):\\n• Local branch "," 个未推送提交\\n• 远程 ":" unpushed commit(s)\\n• Remote "," 个新提交\\n\\n选择「以远程为准更新」会把本地分支 ":" new commit(s)\\n\\nChoosing \\"Update to remote\\" resets the local branch "," 个新提交，无法直接快进。\\n请选择合并方式（只涉及当前分支与 ":" new commit(s); fast-forward is impossible.\\nChoose how to integrate (only the current branch and ","确认推送以下分支到远程？\\n远程仓库：":"Push the following branch to the remote?\\nRemote: ","\\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"\\nClick: update-merge with its remote (current branch not switched); right-click: full menu","当前检出分支":"Current branch","创建后立即切换":"Switch immediately after creating","跟踪远程上游 (--track)":"Track remote upstream (--track)","原分支名":"Original branch name","输入新分支名":"Enter the new branch name","标签名称":"Tag name","如 v1.0.0":"e.g. v1.0.0","目标提交（留空为 HEAD）":"Target commit (blank = HEAD)","附注信息（填写则创建带注释标签 -a）":"Annotation (if filled, creates an annotated tag -a)","将来源分支合入当前分支：":"Merge the source branch into the current branch:","来源分支（本地或远程，如 main-dev）":"Source branch (local or remote, e.g. main)","输入或选择来源分支":"Type or pick a source branch","仅快进 (--ff-only)":"Fast-forward only (--ff-only)","强制生成合并提交 (--no-ff)":"Force a merge commit (--no-ff)","我已确认合并方向（覆盖分支方向保护提示）":"I confirm the merge direction (overrides the direction guard)","变基到目标分支 / 提交（onto）":"Rebase onto target branch / commit (onto)","拉取模式":"Pull mode","仅快进 (--ff-only，最安全)":"Fast-forward only (--ff-only, safest)","合并拉取 (--no-rebase)":"Merge pull (--no-rebase)","变基拉取 (--rebase)":"Rebase pull (--rebase)","远程名称":"Remote name","要推送的本地分支":"Local branch to push","目标远程分支名（默认同本地分支名）":"Target remote branch name (defaults to the local name)","设置上游 (--set-upstream)":"Set upstream (--set-upstream)","安全强推 (--force-with-lease，main-dev 禁用)":"Safe force-push (--force-with-lease; disabled on the production branch)","重置模式（目标 ":"Reset mode (target ","--soft 保留工作区与暂存区":"--soft keep worktree & index","--mixed 保留工作区（默认）":"--mixed keep worktree (default)","--hard 丢弃工作区改动":"--hard discard worktree changes","将优选提交 ":"Cherry-pick commit "," 到当前分支（":" onto the current branch (","提交来源于测试集成分支":"The commit comes from the integration branch","将对提交 ":"Create a reverse commit for "," 生成一个反向提交来撤销其改动，不改写历史。":" to undo its changes without rewriting history.","保存当前工作区改动为新贮藏":"Save current worktree changes as a new stash","贮藏备注（可选）":"Stash note (optional)","保存贮藏":"Save stash","包含未跟踪文件":"Include untracked files","贮藏列表 (":"Stashes (","暂无贮藏":"No stashes","应用贮藏":"Apply stash","应用":"Apply","弹出贮藏":"Pop stash","弹出":"Pop","删除贮藏":"Delete stash","确认删除贮藏记录 ":"Delete stash record ","执行中…":"Running…","确认执行":"Confirm","」相对当前分支领先的提交（共 ":"\\" commits ahead of the current branch ("," 个）":" in total)","当前分支已包含该分支的全部提交（或两者一致）。":"The current branch already contains all of its commits (or they are identical).","加载打包中心状态失败：":"Failed to load build-center status: ","日志连接暂时中断：":"Log connection interrupted: ","（自动重试中）":" (auto-retrying)","工作区检查失败：":"Workspace inspection failed: ","请先选择一个默认分支":"Pick a default branch first","默认打包分支已设为「":"Default build branch set to \\"","保存默认分支失败：":"Failed to save the default branch: ","请至少开启后端或前端一项构建":"Enable at least the backend or frontend build","预演未通过：":"Preview failed: ","构建已开始（任务 ":"Build started (task ","），下方实时跟踪日志与产物。":"); live logs and artifacts stream below.","创建构建任务失败：":"Failed to create the build task: ","取消失败：":"Cancel failed: ","该构建任务受保留规则保护，不能删除":"This build is protected by the retention rule and cannot be deleted","删除历史构建":"Delete build history","确认删除历史构建 ":"Delete build "," 及其产物吗？\\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。":" and its artifacts?\\nThis permanently deletes the task record and its whole artifact directory (logs, JARs, full bundles, etc.) and cannot be undone.\\nRetention rule: the latest successful build and in-progress tasks are always kept; failed/cancelled finished builds can be deleted.","删除构建与产物":"Delete build & artifacts","已删除历史构建 ":"Deleted build "," 及其产物。":" and its artifacts.","删除历史构建失败：":"Failed to delete build history: ","当前环境无法唤起文件管理器，请复制路径手动打开":"Cannot open a file manager in this environment; copy the path and open it manually","已定位物料压缩包：":"Bundle archive located: ","打开产物失败：":"Failed to open artifacts: ","离开配置页签":"Leave settings tab","「路径与参数配置」有未保存的修改，确定要离开吗？":"\\"Paths & settings\\" has unsaved changes. Leave anyway?","离开":"Leave","后端":"Backend","前端":"Frontend"," 当前就在目标分支 ":" is already on the target branch "," 且存在未提交改动——本地模式下这些未提交改动也会被打进包里！":" with uncommitted changes — in local mode those changes are included in the build!"," 当前在 ":" is currently on "," 且有未提交改动，切换到 ":" with uncommitted changes; switching to "," 会被后端拒绝（409）以保护现场。建议先提交/stash，或点击「干净模式打包」。":" will be refused by the backend (409) to protect the worktree. Commit/stash first, or use \\"Clean-mode build\\".","完成一次成功构建后会在这里显示":"Shows here after the first successful build","本地打包引擎运行中":"Local build engine running","正在连接打包引擎…":"Connecting to build engine…","内部端口 ":"Internal port ","默认 ":"Default ","刷新中…":"Refreshing…","刷新状态":"Refresh status","打包工作台":"Build Workbench","启用浏览器网页端（默认关闭；开启后可从浏览器访问内部端口网页端，保存后自动重启服务生效）":"Browser web console (off by default; when on, the internal port serves the web console; saving auto-restarts the service to apply)","检索项目仓库失败：":"Failed to discover project repos: ","已保存，仅对当前项目生效（切换项目自动重新检索）":"Saved — applies to this project only (other projects are re-discovered automatically)","恢复自动检索":"Restore auto-discovery","将清除本项目的手动修改，恢复为按工作区自动检索的仓库信息。确定吗？":"This clears manual edits for this project and restores auto-discovered repo info from the workspace. Continue?","恢复":"Restore","已恢复自动检索":"Auto-discovery restored","重置失败：":"Reset failed: ","自动检索":"Auto-discovered","手动配置 · 仅当前项目":"Manual · this project only","全局配置":"Global config","项目仓库（按当前工作区自动检索）":"Project repos (auto-discovered from workspace)","工作区目录（留空用默认工作区）":"Workspace dir (empty = default workspace)","检索该项目":"Discover","检索中…":"Discovering…","该工作区未发现带 git 远程的前后端仓库（pom.xml / package.json）":"No backend/frontend git repos (pom.xml / package.json) found in this workspace","子目录":"Subdirectory","远程地址":"Remote URL","默认分支":"Default branch","Maven 模块 ":"Maven modules ","修改仅对当前项目生效并按工作区记忆；切换其他项目自动重新检索。":"Edits apply to this project only and are remembered per workspace; switching projects re-discovers automatically.","保存（仅当前项目）":"Save (this project)","保存":"Save","\\\\n将推送 ":"\\\\nWill push ","？\\\\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）":"?\\\\n(Git protects uncommitted changes and refuses the switch on conflict)","？\\\\n会执行 git push ":"?\\\\nRuns git push ","\\\\n提示：该分支本地还有 ":"\\\\nNote: this branch has ","\\\\n当前检出分支保持为 ":"\\\\nCurrent checkout stays at "," 个提交）✓\\\\n未切换分支：当前仍在 ":" commits) ✓\\\\nBranch not switched: still at ","对比对象是该分支自身的远程对应分支（不是当前分支）：\\\\n• 本地分支 ":" compared against its own remote counterpart (not the current branch):\\\\n• Local branch "," 个未推送提交\\\\n• 远程 ":" unpushed commits\\\\n• Remote "," 个新提交\\\\n\\\\n选择「以远程为准更新」会把本地分支 ":" new commits\\\\n\\\\nChoosing \\"update from remote\\" will make local branch "," 个新提交，无法直接快进。\\\\n请选择合并方式（只涉及当前分支与 ":" new commits and cannot fast-forward.\\\\nChoose a merge strategy (only involves this branch and ","\\\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）":"\\\\n(If local changes would be overwritten, commit or stash them first)","将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\\\\n\\\\n• 各分支独立处理，不会互相合并\\\\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\\\\n• 有冲突的分支会自动中止并跳过，其它分支继续\\\\n\\\\n确认开始批量更新合并？":"For every local branch: fetch its own remote counterpart (origin/<branch>) and merge it into that branch only.\\\\n\\\\n• Branches are handled independently; nothing is merged across branches\\\\n• Your current checkout and uncommitted changes are untouched (branches with dirty state are skipped for safety)\\\\n• Branches with conflicts abort themselves and are skipped; the rest continue\\\\n\\\\nStart the batch update-merge?","确认推送以下分支到远程？\\\\n远程仓库：":"Push these branches to the remote?\\\\nRemote: ","\\\\n本地分支：":"\\\\nLocal branch: ","\\\\n目标远程分支：":"\\\\nTarget remote branch: ","）？\\\\n注意：请遵守团队分支合并规范。":")?\\\\nNote: follow your team's branch merge policy.","\\\\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单":"\\\\nClick: update-merge this branch (against its own remote, without switching); Right-click: full action menu"," 及其产物吗？\\\\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\\\\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。":" and its artifacts?\\\\nThis permanently deletes the build record and the whole artifact directory (logs, JARs, bundles — irreversible).\\\\nRetention: the latest successful build and in-progress tasks are always kept; failed/cancelled finished builds can be deleted."};\r
    const RC_LANG_KEY = "rc-lang";\r
    function rcDetectLang() { try { const saved = window.localStorage.getItem(RC_LANG_KEY); if (saved === "zh" || saved === "en") return saved; } catch {} return (typeof navigator !== "undefined" && /^en/i.test(navigator.language || "")) ? "en" : "zh"; }\r
    let rcLang = rcDetectLang();\r
    function tRc(zh) { if (rcLang !== "en") return zh; const en = RC_EN[zh]; return en === undefined ? zh : en; }\r
    function setRcLang(lang) { rcLang = (lang === "en") ? "en" : "zh"; try { window.localStorage.setItem(RC_LANG_KEY, rcLang); } catch {} try { window.dispatchEvent(new CustomEvent("rc-lang-change")); } catch {} }\r
\r
\r
    const API_BASE = (typeof document !== "undefined" && document.baseURI ? new URL("dsh-release-center/api", document.baseURI).href : "/dsh-release-center/api").replace(/\\/+$/, "");\r
    const CSS = [\r
      ".rc-tasks-grid { align-items:stretch; }",\r
      ".rc-tasks-grid > .rc-card { display:flex; flex-direction:column; min-height:0; height:calc(100vh - 215px); max-height:1100px; min-height:520px; }",\r
      ".rc-tasks-grid > .rc-card > .rc-card-head { flex-shrink:0; }",\r
      ".rc-task-history-scroll { flex:1 1 50%; min-height:140px; max-height:none; }",\r
      ".rc-task-arts { flex:1 1 50%; min-height:120px; max-height:none; overflow-y:auto; border-top:1px solid var(--dsw-alias-border-l2); margin-top:10px; padding-top:10px; scrollbar-width:thin; }",\r
      ".rc-task-log-term { flex:1 1 auto; min-height:0; height:auto !important; max-height:none; }",\r
      ".rc-git-col-log .rc-git-scroll { min-height:0; max-height:calc(100vh - 430px); }",\r
      "@media (max-width:1100px) { .rc-tasks-grid { grid-template-columns:1fr; } .rc-tasks-grid > .rc-card { height:auto; max-height:none; min-height:0; } .rc-git-col-log .rc-git-scroll { max-height:60vh; } }",\r
      '.rc-root { display:flex; flex-direction:column; height:100%; background:var(--dsw-alias-bg-base); color:var(--dsw-alias-label-primary); font-family:inherit; font-size:13px; overflow:hidden; }',\r
      '.rc-scroll { scrollbar-width:thin; scrollbar-color:var(--dsw-alias-border-l2) transparent; }',\r
      '.rc-scroll::-webkit-scrollbar { width:8px; height:8px; }',\r
      '.rc-scroll::-webkit-scrollbar-thumb { background:var(--dsw-alias-border-l2); border-radius:8px; }',\r
      '.rc-scroll::-webkit-scrollbar-thumb:hover { background:var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); }',\r
      '.rc-header { padding:16px 24px 0; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-base)), var(--dsw-alias-bg-base)); border-bottom:1px solid var(--dsw-alias-border-l2); }',\r
      '.rc-hero { display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; }',\r
      '.rc-logo { width:42px; height:42px; border-radius:12px; display:flex; align-items:center; justify-content:center; background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); box-shadow:0 6px 16px color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); flex-shrink:0; }',\r
      '.rc-title { margin:0; font-size:18px; font-weight:700; letter-spacing:.2px; color:var(--dsw-alias-label-primary); }',\r
      '.rc-subtitle { font-size:12px; color:var(--dsw-alias-label-secondary); margin-top:5px; display:flex; align-items:center; gap:10px; flex-wrap:wrap; }',\r
      '.rc-tabs { display:flex; gap:4px; margin-top:14px; align-items:center; }',\r
      '.rc-tab { display:flex; align-items:center; gap:7px; padding:10px 16px 11px; border:none; background:transparent; color:var(--dsw-alias-label-secondary); font-size:13px; font-weight:500; cursor:pointer; border-bottom:2px solid transparent; border-radius:8px 8px 0 0; transition:all .18s ease; font-family:inherit; }',\r
      '.rc-tab:hover { background:var(--dsw-alias-interactive-bg-hover); color:var(--dsw-alias-label-primary); }',\r
      '.rc-tab-active { color:var(--dsw-alias-brand-primary); border-bottom-color:var(--dsw-alias-brand-primary); background:color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent); font-weight:600; }',\r
      '.rc-body { flex:1; overflow-y:auto; padding:20px 24px 40px; }',\r
      '.rc-wrap { max-width:1140px; margin:0 auto; }',\r
      '.rc-card { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border:1px solid var(--dsw-alias-border-l2); border-radius:14px; padding:18px 20px; margin-bottom:16px; box-shadow:0 2px 10px color-mix(in srgb, var(--dsw-alias-bg-layer-3) 45%, transparent); transition:border-color .2s ease, box-shadow .2s ease; }',\r
      '.rc-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); }',\r
      '.rc-card-head { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:16px; flex-wrap:wrap; }',\r
      '.rc-card-title { display:flex; align-items:center; gap:10px; font-size:14px; font-weight:650; color:var(--dsw-alias-label-primary); }',\r
      '.rc-step { width:24px; height:24px; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent); color:var(--dsw-alias-brand-primary); flex-shrink:0; }',\r
      '.rc-icon-box { width:28px; height:28px; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; background:color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); color:var(--dsw-alias-brand-primary); flex-shrink:0; }',\r
      '.rc-label { display:block; font-size:12px; font-weight:500; color:var(--dsw-alias-label-secondary); margin-bottom:6px; }',\r
      '.rc-input, .rc-select { width:100%; box-sizing:border-box; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:9px; padding:9px 12px; font-size:13px; outline:none; transition:border-color .15s ease, box-shadow .15s ease, background .15s ease; font-family:inherit; }',\r
      '.rc-input:hover, .rc-select:hover { border-color:var(--dsw-alias-border-l3, var(--dsw-alias-brand-primary)); }',\r
      '.rc-input:focus, .rc-select:focus { border-color:var(--dsw-alias-brand-primary); box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); background:var(--dsw-alias-bg-base); }',\r
      '.rc-input::placeholder { color:var(--dsw-alias-label-tertiary); }',\r
      '.rc-btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; background:var(--dsw-alias-button-tool-bar-fill, var(--dsw-alias-bg-layer-2)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:9px; padding:8px 14px; font-size:12.5px; font-weight:550; cursor:pointer; transition:all .16s ease; font-family:inherit; white-space:nowrap; }',\r
      '.rc-btn:hover:not(:disabled) { background:var(--dsw-alias-button-tool-bar-hover, var(--dsw-alias-interactive-bg-hover)); border-color:var(--dsw-alias-border-l3, var(--dsw-alias-brand-primary)); transform:translateY(-1px); }',\r
      '.rc-btn:active:not(:disabled) { transform:translateY(0); }',\r
      '.rc-btn:disabled { opacity:.5; cursor:not-allowed; }',\r
      '.rc-btn-primary { display:inline-flex; align-items:center; justify-content:center; gap:7px; background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); border:1px solid transparent; border-radius:10px; padding:10px 20px; font-size:13px; font-weight:650; cursor:pointer; transition:all .18s ease; font-family:inherit; box-shadow:0 4px 12px color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); }',\r
      '.rc-btn-primary:hover:not(:disabled) { filter:brightness(1.12); transform:translateY(-1px); box-shadow:0 6px 18px color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, transparent); }',\r
      '.rc-btn-primary:disabled { opacity:.55; cursor:not-allowed; }',\r
      '.rc-btn-danger { color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent); background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-base)); }',\r
      '.rc-btn-sm { padding:4px 10px; font-size:11.5px; border-radius:7px; }',\r
      '.rc-seg { display:inline-flex; background:var(--dsw-alias-bg-layer-2); border:1px solid var(--dsw-alias-border-l2); border-radius:10px; padding:3px; gap:3px; }',\r
      '.rc-seg-btn { border:none; background:transparent; color:var(--dsw-alias-label-secondary); padding:6px 16px; border-radius:7px; font-size:12.5px; font-weight:550; cursor:pointer; transition:all .16s ease; font-family:inherit; display:flex; align-items:center; gap:6px; }',\r
      '.rc-seg-btn:hover { color:var(--dsw-alias-label-primary); }',\r
      '.rc-seg-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-brand-primary); box-shadow:0 1px 4px color-mix(in srgb, var(--dsw-alias-bg-base) 40%, transparent); font-weight:650; }',\r
      '.rc-chip { display:flex; align-items:center; gap:6px; padding:7px 12px; border-radius:9px; border:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary); font-size:12px; font-weight:500; cursor:pointer; transition:all .15s ease; font-family:inherit; text-align:left; }',\r
      '.rc-chip:hover { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-interactive-bg-hover); }',\r
      '.rc-chip-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)); border-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-brand-primary); font-weight:600; }',\r
      '.rc-chip-check { width:15px; height:15px; border-radius:4px; border:1.5px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; }',\r
      '.rc-chip-on .rc-chip-check { background:var(--dsw-alias-brand-primary); border-color:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary-foreground); }',\r
      '.rc-pill { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:999px; font-size:11.5px; font-weight:600; line-height:1.5; white-space:nowrap; }',\r
      '.rc-dot { width:7px; height:7px; border-radius:50%; display:inline-block; }',\r
      '.rc-dot-pulse { animation:rc-pulse 1.6s ease-in-out infinite; }',\r
      '@keyframes rc-pulse { 0%,100% { box-shadow:0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-success-primary) 40%, transparent); } 50% { box-shadow:0 0 0 5px transparent; } }',\r
      '.rc-progress { height:5px; border-radius:6px; background:var(--dsw-alias-bg-layer-2); overflow:hidden; position:relative; }',\r
      '.rc-progress-bar { height:100%; width:40%; border-radius:6px; background:var(--dsw-alias-brand-primary); animation:rc-slide 1.4s ease-in-out infinite; position:absolute; top:0; left:0; opacity:.75; }',\r
      '@keyframes rc-slide { 0% { left:-40%; } 100% { left:100%; } }',\r
      '.rc-spin { animation:rc-rotate 1.1s linear infinite; display:inline-flex; }',\r
      '@keyframes rc-rotate { 0% { transform:rotate(0deg); } 100% { transform:rotate(360deg); } }',\r
      '.rc-switch { position:relative; width:34px; height:19px; border-radius:999px; background:var(--dsw-alias-bg-layer-3); border:none; cursor:pointer; transition:background .18s ease; padding:0; flex-shrink:0; }',\r
      '.rc-switch-on { background:var(--dsw-alias-brand-primary); }',\r
      '.rc-switch-knob { position:absolute; top:2.5px; left:2.5px; width:14px; height:14px; border-radius:50%; background:var(--dsw-alias-card-fill, var(--dsw-alias-label-primary-foreground)); transition:transform .18s ease; }',\r
      '.rc-switch-on .rc-switch-knob { transform:translateX(15px); }',\r
      '.rc-branch-pop { position:absolute; z-index:120; top:calc(100% + 6px); left:0; right:0; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l3, var(--dsw-alias-border-l2)); border-radius:12px; box-shadow:0 14px 34px -8px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 65%, transparent), 0 3px 10px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 35%, transparent); overflow:hidden; min-width:260px; isolation:isolate; }',\r
      '.rc-branch-head { padding:10px; border-bottom:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); }',\r
      '.rc-branch-list { max-height:280px; overflow-y:auto; padding:6px 4px; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); }',\r
      '.rc-branch-item { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:2px 4px; padding:8px 10px; border-radius:8px; cursor:pointer; transition:background .14s ease; background:transparent; color:var(--dsw-alias-label-primary); border:1px solid transparent; }',\r
      '.rc-branch-item:hover { background:var(--dsw-alias-interactive-bg-hover); border-color:var(--dsw-alias-border-l2); }',\r
      '.rc-branch-item-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent); }',\r
      '.rc-branch-item-on:hover { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); }',\r
      '.rc-branch-lead { width:22px; height:22px; border-radius:6px; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }',\r
      '.rc-branch-lead-on { background:var(--dsw-alias-brand-primary); color:var(--dsw-alias-label-primary-foreground); }',\r
      '.rc-task-item { padding:11px 13px; border-radius:10px; border:1px solid transparent; background:transparent; cursor:pointer; transition:all .15s ease; margin-bottom:6px; }',\r
      '.rc-task-item:hover { background:var(--dsw-alias-interactive-bg-hover); }',\r
      '.rc-task-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base)); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent); }',\r
      '.rc-term-body { background:var(--dsw-alias-bg-layer-2); border:1px solid var(--dsw-alias-border-l2); border-radius:10px; padding:12px 14px; height:380px; overflow-y:auto; font-family:ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size:12px; white-space:pre-wrap; word-break:break-word; line-height:1.6; color:var(--dsw-alias-label-primary); }',\r
      '.rc-field-card { background:var(--dsw-alias-bg-layer-2); border:1px solid transparent; border-radius:10px; padding:10px 12px 11px; transition:border-color .15s ease, background .15s ease; }',\r
      '.rc-field-card:focus-within { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-bg-base); }',\r
      '.rc-banner { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:12px 15px; border-radius:11px; margin-bottom:16px; font-size:12.5px; line-height:1.55; border:1px solid; }',\r
      '.rc-banner-ok { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-success-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-success-primary) 28%, transparent); }',\r
      '.rc-banner-err { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 11%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 28%, transparent); }',\r
      '.rc-banner-warn { background:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-warn-label, var(--dsw-alias-label-primary)); border-color:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 30%, transparent); }',\r
      '.rc-banner-warn-inner { color:var(--dsw-alias-label-primary); }',\r
      '.rc-grid2 { display:grid; grid-template-columns:repeat(auto-fit, minmax(310px, 1fr)); gap:14px; }',\r
      '.rc-grid-fields { display:grid; grid-template-columns:repeat(auto-fill, minmax(290px, 1fr)); gap:12px; }',\r
      "/* Git Workbench styles (JetBrains-inspired, theme-token safe) */",\r
      "      .rc-git-shell { display:flex; flex-direction:column; gap:10px; height:calc(100vh - 175px); min-height:640px; }",\r
      "      .rc-git-toolbar { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 14px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:12px; flex-wrap:wrap; }",\r
      "      .rc-git-repos { display:flex; gap:4px; background:var(--dsw-alias-bg-layer-2); padding:3px; border-radius:9px; }",\r
      "      .rc-git-repo-btn { border:none; background:transparent; color:var(--dsw-alias-label-secondary); padding:6px 12px; border-radius:7px; cursor:pointer; font-size:12px; font-weight:550; display:flex; align-items:center; gap:6px; transition:all .15s; font-family:inherit; }",\r
      "      .rc-git-repo-btn-on { background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); box-shadow:0 1px 4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.2)) 18%, transparent); }",\r
      "      .rc-git-op-btn { display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius:7px; border:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); font-size:12px; cursor:pointer; font-family:inherit; transition:background .14s, border-color .14s; }",\r
      "      .rc-git-op-btn:hover { background:var(--dsw-alias-interactive-bg-hover); border-color:var(--dsw-alias-brand-primary); }",\r
      "      .rc-git-op-btn:disabled { opacity:0.5; cursor:not-allowed; }",\r
      "      .rc-git-op-primary { background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); color:var(--dsw-alias-label-primary-foreground); border-color:transparent; }",\r
      "      .rc-git-op-primary:hover { background:var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)); opacity:.9; }",\r
      "      .rc-git-op-danger { color:var(--dsw-alias-state-error-primary); border-color:color-mix(in srgb, var(--dsw-alias-state-error-primary) 30%, transparent); }",\r
      "      .rc-git-ab { display:inline-flex; gap:3px; font-size:10.5px; font-family:monospace; font-weight:600; }",\r
      "      .rc-git-ab span { padding:0 5px; border-radius:5px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }",\r
      "      .rc-git-shell { width:100%; min-width:0; height:calc(100vh - 168px); min-height:560px; } .rc-git-main { flex:1; display:grid; grid-template-columns:248px minmax(380px, 1.3fr) minmax(360px, 1.15fr); gap:12px; min-height:0; width:100%; min-width:0; }",\r
      "      @media (max-width: 1040px) { .rc-git-main { grid-template-columns:220px minmax(320px, 1fr); } .rc-git-col-diff { grid-column: 1 / -1; min-height:420px; } }",\r
      "      .rc-git-col { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:12px; display:flex; flex-direction:column; min-height:0; overflow:hidden; }",\r
      "      .rc-git-col-head { padding:10px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); display:flex; align-items:center; justify-content:space-between; gap:8px; font-weight:600; font-size:12.5px; }",\r
      "      .rc-git-scroll { overflow-y:auto; scrollbar-width:thin; scrollbar-color:var(--dsw-alias-border-l2) transparent; }",\r
      "      .rc-git-tree-sec { padding:8px 10px 4px; font-size:11px; font-weight:650; color:var(--dsw-alias-label-secondary); display:flex; align-items:center; justify-content:space-between; cursor:pointer; user-select:none; border-radius:6px; }",\r
      "      .rc-git-tree-sec:hover { background:var(--dsw-alias-interactive-bg-hover); }",\r
      "      .rc-git-tree-row { display:flex; align-items:center; justify-content:space-between; gap:6px; padding:5px 10px; margin:1px 5px; border-radius:7px; font-size:12px; cursor:pointer; color:var(--dsw-alias-label-primary); border:1px solid transparent; }",\r
      "      .rc-git-tree-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",\r
      "      .rc-git-tree-row-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 25%, transparent); color:var(--dsw-alias-brand-primary); font-weight:600; }",\r
      "      .rc-git-filter { padding:8px 10px; border-bottom:1px solid var(--dsw-alias-border-l2); display:flex; flex-direction:column; gap:6px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 55%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))); }",\r
      "      .rc-git-frow { display:grid; gap:6px; grid-template-columns:1fr 1fr; }",\r
      "      .rc-git-input { width:100%; box-sizing:border-box; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); border:1px solid var(--dsw-alias-border-l2); border-radius:7px; padding:5px 9px; font-size:12px; outline:none; font-family:inherit; }",\r
      "      .rc-git-input:focus { border-color:var(--dsw-alias-brand-primary); box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); }",\r
      "      .rc-git-log-row { display:flex; align-items:stretch; min-height:34px; border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 55%, transparent); cursor:pointer; font-size:12px; background:transparent; }",\r
      "      .rc-git-log-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",\r
      "      .rc-git-log-row-on { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))) !important; }",\r
      "      .rc-git-meta { padding:9px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); font-size:12px; line-height:1.55; max-height:170px; overflow-y:auto; }",\r
      "      .rc-git-files { height:190px; overflow-y:auto; border-bottom:1px solid var(--dsw-alias-border-l2); }",\r
      "      .rc-git-file-row { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 10px; font-size:11.5px; cursor:pointer; border-left:2px solid transparent; }",\r
      "      .rc-git-file-row:hover { background:var(--dsw-alias-interactive-bg-hover); }",\r
      "      .rc-git-file-on { background:var(--dsw-alias-interactive-bg-hover); border-left-color:var(--dsw-alias-brand-primary); font-weight:600; }",\r
      "      .rc-git-diffbox { flex:1; overflow:auto; max-height:calc(100vh - 470px); min-height:180px; font-family:ui-monospace, SFMono-Regular, Consolas, monospace; font-size:11.5px; line-height:1.5; background:var(--dsw-alias-bg-base); }",\r
      "      .rc-git-diffline { display:flex; min-width:max-content; white-space:pre; }",\r
      "      .rc-git-ln { width:46px; flex-shrink:0; text-align:right; padding-right:8px; color:var(--dsw-alias-label-tertiary); user-select:none; border-right:1px solid var(--dsw-alias-border-l2); font-size:10.5px; background:var(--dsw-alias-bg-base); }",\r
      "      .rc-git-dtext { padding:0 12px 0 8px; }",\r
      "      .rc-git-hunk { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-brand-primary); }",\r
      "      .rc-git-hunk .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)); }",\r
      "      .rc-git-add { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 13%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); }",\r
      "      .rc-git-add .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-state-success-primary) 20%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-success-primary); }",\r
      "      .rc-git-del { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-label-primary); }",\r
      "      .rc-git-del .rc-git-ln { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 19%, var(--dsw-alias-bg-base)); color:var(--dsw-alias-state-error-primary); }",\r
      "      .rc-git-tagpill { display:inline-flex; align-items:center; gap:3px; font-size:10px; padding:0 6px; border-radius:5px; line-height:17px; max-width:180px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex-shrink:0; font-weight:550; }",\r
      "      .rc-git-drawer { position:fixed; top:0; right:0; bottom:0; width:min(940px, 92vw); background:var(--dsw-alias-bg-base); border-left:1px solid var(--dsw-alias-border-l2); box-shadow:-16px 0 48px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.25)) 45%, transparent); z-index:900; display:flex; flex-direction:column; }",\r
      "      .rc-git-mask { position:fixed; inset:0; background:var(--dsw-alias-bg-mask-1, rgba(0,0,0,0.35)); z-index:850; display:flex; align-items:center; justify-content:center; padding:20px; }",\r
      "      .rc-git-modal { background:var(--dsw-alias-bg-base); border:1px solid var(--dsw-alias-border-l2); border-radius:14px; padding:20px; width:min(520px, 95vw); max-height:88vh; overflow-y:auto; box-shadow:0 20px 50px rgba(0,0,0,0.22); }",\r
      ".rc-git-ctx { position:fixed; z-index:1200; background:var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); border-radius:11px; box-shadow:0 16px 42px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,0.35)) 32%, transparent), 0 2px 8px color-mix(in srgb, var(--dsw-alias-bg-mask-1, rgba(0,0,0,0.15)) 22%, transparent); padding:5px; user-select:none; }",\r
      ".rc-git-ctx-head { display:flex; align-items:center; gap:7px; padding:6px 10px 3px; font-size:12px; font-weight:650; color:var(--dsw-alias-label-primary); }",\r
      ".rc-git-ctx-sub { padding:0 10px 5px; font-size:11px; color:var(--dsw-alias-label-secondary); }",\r
      ".rc-git-ctx-list { max-height:calc(100vh - 160px); overflow-y:auto; }",\r
      ".rc-git-ctx-item { display:flex; align-items:center; gap:8px; width:100%; text-align:left; padding:6px 10px; border:none; background:transparent; color:var(--dsw-alias-label-primary); border-radius:7px; font-size:12px; cursor:pointer; transition:background 0.12s ease, color 0.12s ease; font-family:inherit; }",\r
      ".rc-git-ctx-item:hover:not(:disabled) { background:var(--dsw-alias-interactive-bg-hover); }",\r
      ".rc-git-ctx-item:disabled { opacity:0.45; cursor:default; }",\r
      ".rc-git-ctx-item.rc-git-ctx-danger { color:var(--dsw-alias-state-error-primary); }",\r
      ".rc-git-ctx-item.rc-git-ctx-danger:hover:not(:disabled) { background:color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); }",\r
      ".rc-git-ctx-icon { width:16px; display:inline-flex; align-items:center; justify-content:center; color:var(--dsw-alias-label-secondary); flex-shrink:0; }",\r
      ".rc-git-ctx-danger .rc-git-ctx-icon { color:var(--dsw-alias-state-error-primary); }",\r
      ".rc-git-ctx-sep { height:1px; background:var(--dsw-alias-border-l1, var(--dsw-alias-border-l2)); margin:4px 6px; opacity:0.7; }",\r
      ".rc-git-ctx-group { font-size:10.5px; font-weight:600; color:var(--dsw-alias-label-tertiary); padding:4px 10px 2px; letter-spacing:0.2px; }",\r
      ".rc-git-ctx-badge { font-size:10px; padding:0 6px; border-radius:4px; background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-secondary); }",\r
      ".rc-git-ctx-head:not(:has(span)):after { display:none; }",\r
      ".rc-git-tree-row { position:relative; }",\r
      ".rc-git-row-quick { display:none; align-items:center; gap:2px; flex-shrink:0; }",\r
      ".rc-git-tree-row:hover .rc-git-row-quick { display:inline-flex; }",\r
      ".rc-git-quick-btn { display:inline-flex; align-items:center; justify-content:center; width:22px; height:22px; border-radius:5px; border:1px solid transparent; background:transparent; color:var(--dsw-alias-label-secondary); cursor:pointer; padding:0; transition:all 0.12s; }",\r
      ".rc-git-quick-btn:hover { background:var(--dsw-alias-bg-layer-3); color:var(--dsw-alias-brand-primary); border-color:var(--dsw-alias-border-l2); }",\r
      ".rc-git-branch-detail { border-top:1px solid var(--dsw-alias-border-l2); background:var(--dsw-alias-bg-layer-2); padding:9px 10px; }",\r
      ".rc-git-detail-actions { display:flex; flex-wrap:wrap; gap:4px; margin-top:7px; }",\r
      ".rc-git-more-menu-btn { font-size:11px; font-weight:600; }",\r
      ".rc-git-col { min-width:0; overflow:hidden; }",\r
      ".rc-git-col-log .rc-git-log-row { min-width:0; overflow:hidden; }",\r
      ".rc-git-col-log .rc-git-tagpill { max-width:170px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; flex-shrink:0; display:inline-block; }",\r
      ".rc-git-filter { display:flex; flex-direction:column; gap:7px; padding:10px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); }",\r
      ".rc-git-frow { display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1fr); gap:7px; align-items:center; min-width:0; }",\r
      ".rc-git-frow .rc-git-input { min-width:0; width:100%; }",\r
      ".rc-git-tree-group { padding:4px 12px; font-size:11px; color:var(--dsw-alias-label-tertiary); font-weight:600; }",\r
      ".rc-git-row-label { display:flex; align-items:center; gap:6px; min-width:0; flex:1; overflow:hidden; }",\r
      ".rc-git-row-name { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }",\r
      ".rc-git-row-right { display:flex; align-items:center; gap:4px; flex-shrink:0; }",\r
      ".rc-git-cur-dot { font-size:9px; color:var(--dsw-alias-state-success-primary); flex-shrink:0; }",\r
      ".rc-git-tree-row:hover .rc-git-ab-inline { display:none; }",\r
      "/* ===== Full-width immersive layout & visual polish (overrides above) ===== */",\r
      ".rc-root { background:radial-gradient(1200px 480px at 8% -10%, color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent), transparent 62%), radial-gradient(900px 380px at 100% 0%, color-mix(in srgb, var(--dsw-alias-state-success-primary) 8%, transparent), transparent 58%), var(--dsw-alias-bg-base); }",\r
      ".rc-header { position:relative; padding:20px clamp(20px, 2.8vw, 40px) 16px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 82%, var(--dsw-alias-brand-primary) 6%), color-mix(in srgb, var(--dsw-alias-bg-base) 92%, var(--dsw-alias-brand-primary) 4%)); border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 85%, transparent); box-shadow:0 18px 40px -32px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 60%, transparent); }",\r
      ".rc-hero { gap:18px; }",\r
      ".rc-logo { width:46px; height:46px; border-radius:14px; border:1px solid color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 28%, transparent); background:linear-gradient(135deg, var(--dsw-alias-brand-primary) 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 62%, var(--dsw-alias-state-success-primary)) 100%); box-shadow:0 12px 26px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent), inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 32%, transparent); }",\r
      ".rc-title { font-size:21px; letter-spacing:.4px; }",\r
      ".rc-subtitle { margin-top:7px; gap:9px; }",\r
      ".rc-tabs { display:flex; gap:5px; width:fit-content; max-width:100%; margin-top:16px; padding:5px; overflow-x:auto; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 78%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 80%, transparent); border-radius:13px; box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 35%, transparent), 0 2px 8px -4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 35%, transparent); }",\r
      ".rc-tab { padding:8px 15px 9px; border:1px solid transparent; border-radius:9px; font-weight:550; white-space:nowrap; }",\r
      ".rc-tab:hover { background:color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 65%, transparent); }",\r
      ".rc-tab-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); border-bottom-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, var(--dsw-alias-border-l2)); color:var(--dsw-alias-brand-primary); font-weight:650; box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.16)) 16%, transparent); }",\r
      ".rc-body { padding:24px clamp(18px, 2.8vw, 44px) 52px; }",\r
      ".rc-wrap { width:100%; max-width:none; margin:0; }",\r
      ".rc-tasks-grid { display:grid; grid-template-columns:minmax(310px, 390px) minmax(0, 1fr); gap:18px; align-items:start; width:100%; }",\r
      ".rc-task-history-scroll { max-height:none; overflow-y:auto; padding-right:2px; }",\r
      "@media (max-width: 1100px) { .rc-tasks-grid { grid-template-columns:minmax(260px, 330px) minmax(0, 1fr); gap:14px; } }",\r
      "@media (max-width: 780px) { .rc-tasks-grid { grid-template-columns:1fr; } .rc-body { padding:16px 12px 36px; } .rc-header { padding:16px 14px 12px; } }",\r
      ".rc-card { position:relative; border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 86%, transparent); border-radius:18px; padding:22px 24px; margin-bottom:18px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 3%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1))), var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)) 42%); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 7%, transparent), 0 18px 42px -32px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 55%, transparent); transition:border-color .2s ease, box-shadow .2s ease; }",\r
      ".rc-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, var(--dsw-alias-border-l2)); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent), 0 24px 50px -32px color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, transparent); }",\r
      ".rc-card-head { margin-bottom:18px; padding-bottom:14px; border-bottom:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 62%, transparent); }",\r
      ".rc-card-title { font-size:15px; letter-spacing:.2px; gap:11px; }",\r
      ".rc-icon-box { width:32px; height:32px; border-radius:10px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 38%, transparent); }",\r
      ".rc-step { width:28px; height:28px; border-radius:9px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent); background:linear-gradient(140deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 92%, var(--dsw-alias-label-primary-foreground)), color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, var(--dsw-alias-state-success-primary))); color:var(--dsw-alias-label-primary-foreground); box-shadow:0 6px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent); }",\r
      ".rc-grid2 { gap:16px; }",\r
      ".rc-grid-fields { grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:14px; }",\r
      ".rc-field-card { border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 62%, transparent); border-radius:12px; padding:12px 14px 13px; background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 88%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), var(--dsw-alias-bg-layer-2)); box-shadow:inset 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",\r
      ".rc-field-card:hover { border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l2)); }",\r
      ".rc-field-card:focus-within { border-color:var(--dsw-alias-brand-primary); background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)); box-shadow:0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); }",\r
      ".rc-input, .rc-select { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); border-radius:10px; padding:10px 12px; box-shadow:inset 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 6%, transparent); }",\r
      ".rc-label { font-weight:550; }",\r
      ".rc-btn { border-radius:10px; background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2)); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent); }",\r
      ".rc-btn:hover:not(:disabled) { box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 50%, transparent); }",\r
      ".rc-btn-primary { border-radius:11px; padding:10px 22px; background:linear-gradient(135deg, var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary)) 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 74%, var(--dsw-alias-state-success-primary)) 100%); box-shadow:0 8px 22px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, transparent), inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 26%, transparent); }",\r
      ".rc-btn-primary:hover:not(:disabled) { filter:brightness(1.07) saturate(1.04); box-shadow:0 12px 28px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 78%, transparent); }",\r
      ".rc-seg { padding:4px; border-radius:11px; background:color-mix(in srgb, var(--dsw-alias-bg-layer-2) 82%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); }",\r
      ".rc-seg-active { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1)); box-shadow:0 4px 10px -6px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 35%, transparent); }",\r
      ".rc-chip { background:var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-2)); border-color:var(--dsw-alias-border-l2); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 6%, transparent); }",\r
      ".rc-chip-on { background:linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent); }",\r
      ".rc-task-item { padding:13px 14px; margin-bottom:8px; border:1px solid transparent; border-radius:12px; background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-bg-layer-2) 56%, transparent), transparent 155%); }",\r
      ".rc-task-item:hover { background:color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 86%, var(--dsw-alias-bg-base)); border-color:color-mix(in srgb, var(--dsw-alias-border-l2) 75%, transparent); }",\r
      ".rc-task-on { background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 36%, transparent); box-shadow:inset 3px 0 0 var(--dsw-alias-brand-primary), 0 8px 18px -16px color-mix(in srgb, var(--dsw-alias-brand-primary) 70%, transparent); }",\r
      ".rc-term-body { height:clamp(360px, 48vh, 660px); border-radius:12px; border-color:color-mix(in srgb, var(--dsw-alias-border-l2) 82%, transparent); background:color-mix(in srgb, var(--dsw-alias-bg-base) 70%, var(--dsw-alias-bg-layer-2)); box-shadow:inset 0 2px 10px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 10%, transparent), 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 40%, transparent); line-height:1.65; }",\r
      ".rc-banner { border-radius:13px; box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",\r
      ".rc-switch { width:36px; height:20px; }",\r
      ".rc-switch-knob { width:15px; height:15px; top:2.5px; left:2.5px; }",\r
      ".rc-switch-on .rc-switch-knob { transform:translateX(16px); }",\r
      ".rc-git-shell { height:auto; flex:1; min-height:0; }",\r
      ".rc-stats { display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin-bottom:18px; }",\r
      ".rc-stat { position:relative; overflow:hidden; display:flex; align-items:flex-start; gap:13px; min-width:0; padding:17px 18px; border-radius:16px; border:1px solid color-mix(in srgb, var(--dsw-alias-border-l2) 84%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)) 95%, var(--dsw-alias-brand-primary) 5%), var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))); box-shadow:0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 7%, transparent), 0 16px 36px -30px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 55%, transparent); transition:transform .18s ease, border-color .18s ease, box-shadow .18s ease; }",\r
      ".rc-stat::after { content:\\"\\"; position:absolute; right:-34px; top:-46px; width:130px; height:130px; border-radius:50%; background:radial-gradient(circle, color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent), transparent 68%); pointer-events:none; }",\r
      ".rc-stat:hover { transform:translateY(-2px); border-color:color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l2)); box-shadow:0 2px 4px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 8%, transparent), 0 22px 42px -28px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent); }",\r
      ".rc-stat-click { cursor:pointer; }",\r
      ".rc-stat-icon { width:42px; height:42px; border-radius:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-brand-primary); box-shadow:inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary-foreground) 42%, transparent), 0 6px 14px -10px color-mix(in srgb, var(--dsw-alias-brand-primary) 65%, transparent); }",\r
      ".rc-stat-tone-ok { border-color:color-mix(in srgb, var(--dsw-alias-state-success-primary) 20%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-state-success-primary) 22%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-state-success-primary); }",\r
      ".rc-stat-tone-warn { border-color:color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 22%, transparent); background:linear-gradient(145deg, color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 9%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary))); }",\r
      ".rc-stat-body { min-width:0; flex:1; }",\r
      ".rc-stat-label { font-size:11.5px; font-weight:600; color:var(--dsw-alias-label-secondary); letter-spacing:.3px; }",\r
      ".rc-stat-value { margin-top:5px; font-size:17px; font-weight:720; line-height:1.25; color:var(--dsw-alias-label-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }",\r
      ".rc-stat-hint { margin-top:5px; font-size:11px; color:var(--dsw-alias-label-tertiary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }",\r
      ".rc-tasks-grid { grid-template-columns:minmax(0, 1fr) minmax(0, 1fr) !important; }",\r
      "@media (max-width:1100px) { .rc-tasks-grid { grid-template-columns:1fr !important; } }",\r
      "@media (max-width: 780px) { .rc-stats { grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px; } .rc-stat { padding:14px; } }",\r
      "/* ===== Richer color palette & accents ===== */",\r
      ".rc-root { --rc-hue-violet:#7c5cf0; --rc-hue-blue:#2f7fd6; --rc-hue-amber:#d98a1f; --rc-hue-pink:#d64f8e; --rc-hue-cyan:#0e9bb5; }",\r
      ".rc-header { background:linear-gradient(115deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)) 0%, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 9%, var(--dsw-alias-bg-base)) 34%, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 8%, var(--dsw-alias-bg-base)) 62%, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 7%, var(--dsw-alias-bg-base)) 100%); }",\r
      ".rc-header::after { content:\\"\\"; position:absolute; left:0; right:0; bottom:0; height:2px; background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6), var(--rc-hue-amber, #d98a1f), var(--rc-hue-pink, #d64f8e), var(--dsw-alias-brand-primary)); background-size:200% 100%; animation:rc-rainbow 14s linear infinite; opacity:.55; }",\r
      "@keyframes rc-rainbow { 0% { background-position:0% 50%; } 100% { background-position:200% 50%; } }",\r
      ".rc-root { background:radial-gradient(1200px 480px at 6% -12%, color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent), transparent 60%), radial-gradient(1000px 420px at 90% -6%, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 11%, transparent), transparent 58%), radial-gradient(900px 420px at 55% 110%, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 8%, transparent), transparent 60%), var(--dsw-alias-bg-base); }",\r
      ".rc-tab:nth-child(2):hover, .rc-tab:nth-child(2).rc-tab-active { color:var(--rc-hue-violet, #7c5cf0); }",\r
      ".rc-tab:nth-child(2).rc-tab-active { border-bottom-color:var(--rc-hue-violet, #7c5cf0); border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 30%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, transparent); }",\r
      ".rc-tab:nth-child(3):hover, .rc-tab:nth-child(3).rc-tab-active { color:var(--rc-hue-blue, #2f7fd6); }",\r
      ".rc-tab:nth-child(3).rc-tab-active { border-bottom-color:var(--rc-hue-blue, #2f7fd6); border-color:color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 30%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 55%, transparent); }",\r
      ".rc-tab:nth-child(4):hover, .rc-tab:nth-child(4).rc-tab-active { color:var(--rc-hue-amber, #d98a1f); }",\r
      ".rc-tab:nth-child(4).rc-tab-active { border-bottom-color:var(--rc-hue-amber, #d98a1f); border-color:color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 32%, var(--dsw-alias-border-l2)); box-shadow:0 5px 14px -8px color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 55%, transparent); }",\r
      ".rc-wrap .rc-card:nth-of-type(2) .rc-step { background:linear-gradient(140deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 88%, var(--dsw-alias-label-primary-foreground)), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 62%, var(--rc-hue-pink, #d64f8e))); }",\r
      ".rc-stat:nth-child(2) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 10%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-violet, #7c5cf0); border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 22%, transparent); }",\r
      ".rc-stat:nth-child(3) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 24%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 10%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-blue, #2f7fd6); border-color:color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 22%, transparent); }",\r
      ".rc-stat:nth-child(4) .rc-stat-icon { background:linear-gradient(145deg, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 26%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 11%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); color:var(--rc-hue-amber, #d98a1f); border-color:color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 24%, transparent); }",\r
      ".rc-stat::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 16%, transparent), transparent 68%); }",\r
      ".rc-stat:nth-child(3)::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 15%, transparent), transparent 68%); }",\r
      ".rc-stat:nth-child(4)::after { background:radial-gradient(circle, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 14%, transparent), transparent 68%); }",\r
      ".rc-banner-ok { box-shadow:inset 3px 0 0 var(--dsw-alias-state-success-primary), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",\r
      ".rc-banner-err { box-shadow:inset 3px 0 0 var(--dsw-alias-state-error-primary), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",\r
      ".rc-banner-warn { box-shadow:inset 3px 0 0 var(--dsw-alias-state-warn-primary, var(--rc-hue-amber, #d98a1f)), 0 1px 2px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 5%, transparent); }",\r
      ".rc-progress-bar { background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6)); }",\r
      ".rc-switch-on { background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); }",\r
      ".rc-btn-primary { background:linear-gradient(135deg, var(--dsw-alias-brand-primary) 0%, var(--rc-hue-violet, #7c5cf0) 100%); }",\r
      ".rc-chip-on { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, transparent); color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 78%, var(--dsw-alias-label-primary)); }",\r
      ".rc-chip-on .rc-chip-check { background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); border-color:transparent; }",\r
      ".rc-task-on { background:linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 8%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); }",\r
      ".rc-term-body { background:linear-gradient(180deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 5%, var(--dsw-alias-bg-base)), color-mix(in srgb, var(--dsw-alias-bg-base) 72%, var(--dsw-alias-bg-layer-2)) 40px); box-shadow:inset 0 2px 12px color-mix(in srgb, var(--dsw-alias-bg-mask-2, rgba(0,0,0,.2)) 12%, transparent), inset 0 1px 0 color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 22%, transparent); }",\r
      ".rc-git-main > .rc-git-col:nth-child(1) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 9%, transparent), transparent 70%); }",\r
      ".rc-git-main > .rc-git-col:nth-child(2) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 10%, transparent), transparent 70%); }",\r
      ".rc-git-main > .rc-git-col:nth-child(3) .rc-git-col-head { background:linear-gradient(90deg, color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 10%, transparent), transparent 70%); }",\r
      ".rc-git-toolbar { background:linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))), color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 5%, var(--dsw-alias-card-fill, var(--dsw-alias-bg-base)))); }",\r
      ".rc-field-card:focus-within { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 60%, var(--dsw-alias-brand-primary)); box-shadow:0 0 0 3px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 14%, transparent); }",\r
      ".rc-input:focus, .rc-select:focus { border-color:color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 55%, var(--dsw-alias-brand-primary)); box-shadow:0 0 0 3px color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 15%, transparent); }",\r
      "@media (prefers-reduced-motion: reduce) { .rc-header::after { animation:none; } }",\r
          ".rc-lang-seg { position:relative; display:inline-flex; align-items:center; padding:3px; border-radius:999px; background:color-mix(in srgb, var(--dsw-alias-label-primary) 9%, var(--dsw-alias-bg-base)); border:1px solid var(--dsw-alias-border-l2); }",\r
      ".rc-lang-thumb { position:absolute; left:3px; top:3px; bottom:3px; width:calc(50% - 3px); border-radius:999px; background:linear-gradient(135deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0)); transition:transform .22s ease; box-shadow:0 2px 10px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent); }",\r
      ".rc-lang-thumb-en { transform:translateX(100%); }",\r
      ".rc-lang-opt { position:relative; z-index:1; border:none; background:transparent; padding:5px 16px; border-radius:999px; font-size:12px; font-weight:650; color:var(--dsw-alias-label-secondary); cursor:pointer; transition:color .18s ease; }",\r
      ".rc-lang-opt:hover { color:var(--dsw-alias-label-primary); }",\r
      ".rc-lang-opt-on { color:#fff !important; text-shadow:0 1px 2px rgba(0,0,0,.25); }",\r
      /* selected-state visibility & effects for all selectable controls */\r
      ".rc-tab-active { transform:translateY(-1px); }",\r
      ".rc-tab-active, .rc-git-tree-row-on, .rc-pill-on, .rc-chip-on, .rc-seg-on { color:var(--dsw-alias-label-primary) !important; font-weight:700; }",\r
      ".rc-tab-active::after { content:\\"\\"; position:absolute; left:16px; right:16px; bottom:4px; height:3px; border-radius:3px; background:linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--rc-hue-violet, #7c5cf0), var(--rc-hue-blue, #2f7fd6)); }",\r
      ".rc-git-tree-row-on { box-shadow:0 0 0 1px color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent), 0 3px 10px -6px color-mix(in srgb, var(--dsw-alias-brand-primary) 60%, transparent); transform:translateX(1px); }",\r
      ".rc-switch-on { box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, transparent); }",\r
      ".rc-btn:active:not(:disabled) { transform:scale(.96); }",\r
      ".rc-btn { transition:transform .12s ease, box-shadow .15s ease, background .15s ease; }",\r
      ".rc-tab, .rc-git-tree-row, .rc-switch { transition:transform .15s ease, box-shadow .18s ease, background .18s ease, color .15s ease; }",\r
    ].join("\\n");\r
\r
    const T = {\r
      ok: "var(--dsw-alias-state-success-primary)",\r
      okBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-success-primary) 26%, transparent), color-mix(in srgb, var(--dsw-alias-state-success-primary) 9%, var(--dsw-alias-bg-base)))",\r
      err: "var(--dsw-alias-state-error-primary)",\r
      errBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent), color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-base)))",\r
      warn: "var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warn-primary, var(--dsw-alias-label-primary)))",\r
      warnBg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 26%, transparent), color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 9%, var(--dsw-alias-bg-base)))",\r
      brand: "var(--dsw-alias-brand-primary)",\r
      brandBg: "linear-gradient(135deg, color-mix(in srgb, var(--rc-hue-violet, #7c5cf0) 20%, transparent), color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-base)))",\r
      mutedBg: "var(--dsw-alias-bg-layer-2)",\r
      sub: "var(--dsw-alias-label-secondary)",\r
      dim: "var(--dsw-alias-label-tertiary)",\r
      text: "var(--dsw-alias-label-primary)",\r
      border: "var(--dsw-alias-border-l2)",\r
      card: "var(--dsw-alias-card-fill, var(--dsw-alias-bg-layer-1))",\r
    };\r
\r
    function Icon({ name, size = 16, strokeWidth = 1.8 }) {\r
      const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, style: { display: "block", flexShrink: 0 } };\r
      const P = {\r
        rocket: h("g", null, h("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }), h("path", { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" }), h("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" }), h("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" })),\r
        branch: h("g", null, h("line", { x1: 6, y1: 3, x2: 6, y2: 15 }), h("circle", { cx: 18, cy: 6, r: 3 }), h("circle", { cx: 6, cy: 18, r: 3 }), h("path", { d: "M18 9a9 9 0 0 1-9 9" })),\r
        settings: h("g", null, h("circle", { cx: 12, cy: 12, r: 3 }), h("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" })),\r
        terminal: h("g", null, h("polyline", { points: "4 17 10 11 4 5" }), h("line", { x1: 12, y1: 19, x2: 20, y2: 19 })),\r
        folder: h("g", null, h("path", { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" })),\r
        search: h("g", null, h("circle", { cx: 11, cy: 11, r: 8 }), h("line", { x1: 21, y1: 21, x2: 16.65, y2: 16.65 })),\r
        refresh: h("g", null, h("polyline", { points: "23 4 23 10 17 10" }), h("polyline", { points: "1 20 1 14 7 14" }), h("path", { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" })),\r
        chevron: h("polyline", { points: "6 9 12 15 18 9" }),\r
        check: h("polyline", { points: "20 6 9 17 4 12" }),\r
        alert: h("g", null, h("path", { d: "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }), h("line", { x1: 12, y1: 9, x2: 12, y2: 13 }), h("line", { x1: 12, y1: 17, x2: 12.01, y2: 17 })),\r
        x: h("g", null, h("line", { x1: 18, y1: 6, x2: 6, y2: 18 }), h("line", { x1: 6, y1: 6, x2: 18, y2: 18 })),\r
        server: h("g", null, h("rect", { x: 2, y: 2, width: 20, height: 8, rx: 2, ry: 2 }), h("rect", { x: 2, y: 14, width: 20, height: 8, rx: 2, ry: 2 }), h("line", { x1: 6, y1: 6, x2: 6.01, y2: 6 }), h("line", { x1: 6, y1: 18, x2: 6.01, y2: 18 })),\r
        package: h("g", null, h("path", { d: "M16.5 9.4 7.55 4.24" }), h("path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }), h("polyline", { points: "3.27 6.96 12 12.01 20.73 6.96" }), h("line", { x1: 12, y1: 22.08, x2: 12, y2: 12 })),\r
        star: h("polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }),\r
        shield: h("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),\r
        copy: h("g", null, h("rect", { x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 }), h("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })),\r
        clock: h("g", null, h("circle", { cx: 12, cy: 12, r: 10 }), h("polyline", { points: "12 6 12 12 16 14" })),\r
        stop: h("rect", { x: 6, y: 6, width: 12, height: 12, rx: 2 }),\r
        layers: h("g", null, h("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }), h("polyline", { points: "2 17 12 22 22 17" }), h("polyline", { points: "2 12 12 17 22 12" })),\r
        download: h("g", null, h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), h("polyline", { points: "7 10 12 15 17 10" }), h("line", { x1: 12, y1: 15, x2: 12, y2: 3 })),\r
        trash: h("g", null, h("polyline", { points: "3 6 5 6 21 6" }), h("path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }), h("path", { d: "M10 11v6M14 11v6" }), h("path", { d: "M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" })),\r
      };\r
      return h("svg", common, P[name] || P.package);\r
    }\r
\r
    function policyStyle(label) {\r
      const s = label || "";\r
      if (s.includes(tRc("生产"))) return { background: T.brandBg, color: T.brand };\r
      if (s.includes(tRc("归档"))) return { background: T.mutedBg, color: T.dim };\r
      if (s.includes(tRc("独立"))) return { background: T.warnBg, color: T.warn };\r
      return { background: T.okBg, color: T.ok };\r
    }\r
    function statusMeta(st) {\r
      if (st === "success") return { text: tRc("成功"), bg: T.okBg, color: T.ok, dot: T.ok, pulse: false, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-success-primary) 55%, transparent)" };\r
      if (st === "failed") return { text: tRc("失败"), bg: T.errBg, color: T.err, dot: T.err, pulse: false, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, transparent)" };\r
      if (st === "cancelled") return { text: tRc("已取消"), bg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-label-tertiary) 18%, transparent), color-mix(in srgb, var(--dsw-alias-label-tertiary) 6%, var(--dsw-alias-bg-base)))", color: T.sub, dot: T.dim, pulse: false };\r
      if (st === "cancel_requested") return { text: tRc("取消中"), bg: T.warnBg, color: T.warn, dot: T.warn, pulse: true, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 50%, transparent)" };\r
      return { text: st === "queued" ? tRc("排队中") : tRc("构建中"), bg: T.brandBg, color: T.brand, dot: T.brand, pulse: true, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent)" };\r
    }\r
    function fmtSize(n) {\r
      if (!n) return "0 B";\r
      if (n >= 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + " MB";\r
      if (n >= 1024) return (n / 1024).toFixed(1) + " KB";\r
      return n + " B";\r
    }\r
    function camelize(k) { return k.replace(/_([a-z])/g, (_, c) => c.toUpperCase()); }\r
\r
    async function callApi(path, body, timeoutMs = 180000) {\r
      const ctrl = new AbortController();\r
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);\r
      try {\r
        const res = await fetch(API_BASE + path, {\r
          method: "POST",\r
          headers: { "Content-Type": "application/json", "x-requested-with": "release-center" },\r
          credentials: "same-origin",\r
          signal: ctrl.signal,\r
          body: JSON.stringify(body || {}),\r
        });\r
        const data = await res.json().catch(() => ({ ok: false, error: tRc("响应解析失败 HTTP ") + res.status }));\r
        if (!res.ok || data.ok === false) {\r
          const err = new Error(typeof data.error === "string" ? data.error : JSON.stringify(data.error || ("HTTP " + res.status)));\r
          err.status = res.status;\r
          throw err;\r
        }\r
        return data.data;\r
      } catch (e) {\r
        if (e && e.name === "AbortError") throw new Error(tRc("请求超时（超过 ") + Math.round(timeoutMs / 1000) + tRc(" 秒），请稍后重试或检查服务状态"));\r
        throw e;\r
      } finally { clearTimeout(timer); }\r
    }\r
    async function runTool(tool, args, timeoutMs) {\r
      return callApi("/execute", { tool, args: args || {} }, timeoutMs);\r
    }\r
\r
    async function copyText(text) {\r
      try {\r
        if (navigator.clipboard && navigator.clipboard.writeText) {\r
          await navigator.clipboard.writeText(text);\r
          return true;\r
        }\r
      } catch (_) {}\r
      return false;\r
    }\r
\r
    function Switch({ checked, onChange }) {\r
      return h("button", { type: "button", className: "rc-switch" + (checked ? " rc-switch-on" : ""), onClick: (e) => { if (e && e.stopPropagation) e.stopPropagation(); onChange(!checked); }, "aria-pressed": checked },\r
        h("span", { className: "rc-switch-knob" }));\r
    }\r
\r
    function BranchPicker({ value, onChange, branches, placeholder, onRefresh, loading }) {\r
      const [open, setOpen] = useState(false);\r
      const [q, setQ] = useState("");\r
      const wrapRef = useRef(null);\r
      useEffect(() => {\r
        if (!open) return;\r
        function onDoc(e) {\r
          if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);\r
        }\r
        document.addEventListener("mousedown", onDoc);\r
        return () => document.removeEventListener("mousedown", onDoc);\r
      }, [open]);\r
\r
      const list = branches || [];\r
      const filtered = useMemo(() => {\r
        const kw = q.trim().toLowerCase();\r
        const ordered = [...list].sort((a, b) => {\r
          const aA = (a.branch || "").startsWith("archive/") ? 1 : 0;\r
          const bA = (b.branch || "").startsWith("archive/") ? 1 : 0;\r
          return aA - bA;\r
        });\r
        if (!kw) return ordered;\r
        return ordered.filter(b => (b.branch || "").toLowerCase().includes(kw) || (b.policy_label || "").toLowerCase().includes(kw));\r
      }, [list, q]);\r
\r
      const exactMatch = list.some(b => b.branch === value);\r
      return h("div", { ref: wrapRef, style: { position: "relative" } },\r
        h("div", { style: { display: "flex", gap: 6 } },\r
          h("button", {\r
            type: "button",\r
            onClick: () => { setOpen(o => !o); setQ(""); },\r
            className: "rc-input",\r
            style: { textAlign: "left", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", minHeight: 40 },\r
          },\r
            h("span", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0, overflow: "hidden" } },\r
              h(Icon, { name: "branch", size: 14 }),\r
              h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: value ? 600 : 400, color: value ? "var(--dsw-alias-label-primary)" : "var(--dsw-alias-label-tertiary)" } }, value || placeholder || tRc("选择分支"))\r
            ),\r
            h("span", { style: { color: "var(--dsw-alias-label-secondary)" } }, h(Icon, { name: "chevron", size: 14 }))\r
          ),\r
          onRefresh && h("button", { type: "button", className: "rc-btn", title: tRc("重新拉取远程分支列表"), onClick: onRefresh, disabled: loading, style: { padding: "0 10px" } },\r
            h("span", { className: loading ? "rc-spin" : "", style: { display: "inline-flex" } }, h(Icon, { name: "refresh", size: 14 })))\r
        ),\r
        open && h("div", { className: "rc-branch-pop" },\r
          h("div", { className: "rc-branch-head" },\r
            h("div", { style: { position: "relative" } },\r
              h("input", { autoFocus: true, className: "rc-input", style: { paddingLeft: 32, paddingTop: 7, paddingBottom: 7 }, placeholder: tRc("搜索分支名称（或输入新分支名回车）"), value: q, onChange: e => setQ(e.target.value), onKeyDown: e => {\r
                if (e.key === "Enter" && q.trim()) { onChange(q.trim()); setOpen(false); }\r
                if (e.key === "Escape") setOpen(false);\r
              } }),\r
              h("span", { style: { position: "absolute", left: 10, top: 10, color: "var(--dsw-alias-label-tertiary)" } }, h(Icon, { name: "search", size: 14 }))\r
            )\r
          ),\r
          h("div", { className: "rc-scroll rc-branch-list" },\r
            filtered.length === 0 && h("div", { style: { padding: "12px 10px", fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, list.length ? tRc("无匹配分支（可回车使用输入的分支名）") : tRc("正在加载分支列表…（也可直接输入分支名后按 Enter）")),\r
            filtered.map(b => {\r
              const isArchive = (b.branch || "").startsWith("archive/");\r
              return h("div", {\r
                key: b.branch,\r
                className: "rc-branch-item" + (b.branch === value ? " rc-branch-item-on" : ""),\r
                onClick: () => { onChange(b.branch); setOpen(false); },\r
              },\r
                h("div", { style: { display: "flex", alignItems: "center", gap: 9, minWidth: 0, flex: 1 } },\r
                  h("span", { className: "rc-branch-lead" + (b.branch === value ? " rc-branch-lead-on" : "") }, h(Icon, { name: b.branch === value ? "check" : "branch", size: 12, strokeWidth: b.branch === value ? 3 : 1.8 })),\r
                  h("div", { style: { minWidth: 0, flex: 1 } },\r
                    h("div", { style: { fontSize: 12.5, fontWeight: b.branch === value ? 650 : 500, color: isArchive && b.branch !== value ? "var(--dsw-alias-label-secondary)" : "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, b.branch),\r
                    b.sha && h("div", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-secondary)", marginTop: 2, fontFamily: "monospace", opacity: 0.85 } }, String(b.sha).slice(0, 8))\r
                  )\r
                ),\r
                h("span", { className: "rc-pill", style: { ...policyStyle(b.policy_label), fontSize: 10.5, padding: "1px 8px" } }, b.policy_label || tRc("分支"))\r
              );\r
            }),\r
            q.trim() && !exactMatch && h("div", { className: "rc-branch-item", onClick: () => { onChange(q.trim()); setOpen(false); }, style: { borderTop: "1px solid var(--dsw-alias-border-l2)", marginTop: 4 } },\r
              h("span", { style: { fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, color: T.brand } }, h(Icon, { name: "branch", size: 13 }), tRc("使用分支名：") + q.trim())\r
            )\r
          )\r
        )\r
      );\r
    }\r
\r
    const CONFIG_GROUPS = [\r
      { title: tRc("路径与目录"), icon: "folder", fields: [\r
        { key: "workspace_dir", label: tRc("默认工作区目录"), placeholder: tRc("如 D:/workspace/demo（留空走干净 worktree 打包）") },\r
        { key: "data_dir", label: tRc("数据与产物存放根目录"), placeholder: tRc("默认 ~/.release-center-plugin/data") },\r
        { key: "default_branch", label: tRc("默认打包分支（可在工作台一键选择）"), placeholder: tRc("如 feat-integration-test") },\r
        { key: "port", label: tRc("内部服务端口（默认 18765）"), placeholder: "18765", type: "number" },\r
        { key: "backend_dir_name", label: tRc("后端子目录名"), placeholder: "data-platform-server" },\r
        { key: "frontend_dir_name", label: tRc("前端子目录名"), placeholder: "data-platform-ui-admin" },\r
      ]},\r
      { title: tRc("Maven / JDK 工具链"), icon: "server", fields: [\r
        { key: "maven_repo", label: tRc("Maven 本地仓库路径"), placeholder: tRc("如 D:/maven-repo") },\r
        { key: "maven_extra_args", label: tRc("Maven 额外参数"), placeholder: "-o -llr -T 4" },\r
        { key: "java_home", label: tRc("JDK 路径（JAVA_HOME）"), placeholder: tRc("如 D:/jdks/corretto-8") },\r
        { key: "maven_jvm_opts", label: tRc("Maven JVM 参数（MAVEN_OPTS）"), placeholder: tRc("如 -Xmx1536m") },\r
        { key: "maven_bin", label: tRc("Maven 命令或路径"), placeholder: tRc("mvn（Windows 自动用 mvn.cmd）") },\r
        { key: "use_maven_settings", type: "switch", label: tRc("使用内置 maven-settings.xml（私服镜像）") },\r
        { key: "maven_test_skip", type: "switch", label: tRc("打包时跳过测试编译与执行（-Dmaven.test.skip=true，避免残留测试文件导致打包失败）") },\r
      ]},\r
      { title: tRc("前端脚本与运行环境"), icon: "layers", fields: [\r
        { key: "frontend_pm", label: tRc("前端包管理器"), type: "select", options: ["auto", "pnpm", "npm"] },\r
        { key: "frontend_build_script", label: tRc("前端测试脚本名（留空按系统选）"), placeholder: tRc("Windows: build:win / 其他: build") },\r
        { key: "frontend_prod_script", label: tRc("前端生产脚本名（留空按系统选）"), placeholder: tRc("Windows: prod:win / 其他: prod") },\r
        { key: "pnpm_bin", label: tRc("pnpm 命令或路径"), placeholder: "pnpm" },\r
        { key: "npm_bin", label: tRc("npm 命令或路径"), placeholder: "npm" },\r
        { key: "python_bin", label: tRc("Python 解释器路径（留空自动检测）"), placeholder: tRc("python 或 python3 绝对路径") },\r
      ]},\r
      { title: tRc("网页端"), icon: "terminal", fields: [\r
        { key: "web_enabled", type: "switch", label: tRc("启用浏览器网页端（默认关闭；开启后可从浏览器访问内部端口网页端，保存后自动重启服务生效）") },\r
      ]},\r
    ];\r
\r
    function ConfigPanel({ effective, onSaved, onDirtyChange }) {\r
      const initialRef = useRef(null);\r
      const [form, setForm] = useState({});\r
      const [dirtyKeys, setDirtyKeys] = useState(new Set());\r
      const [saving, setSaving] = useState(false);\r
      const [msg, setMsg] = useState("");\r
      const [msgType, setMsgType] = useState("ok");\r
      const [hint, setHint] = useState(null); // shown only right after clicking 保存配置, auto-dismisses\r
      useEffect(() => {\r
        if (!hint) return undefined;\r
        const timer = window.setTimeout(() => setHint(null), 5000);\r
        return () => window.clearTimeout(timer);\r
      }, [hint]);\r
\r
      const buildFormFrom = useCallback((eff) => {\r
        const next = {};\r
        for (const g of CONFIG_GROUPS) for (const f of g.fields) {\r
          if (f.type === "switch") { next[f.key] = eff ? (eff[camelize(f.key)] !== false) : true; continue; }\r
          let v = eff ? eff[camelize(f.key)] : undefined;\r
          if (v === undefined || v === null || v === "(auto)") v = "";\r
          if (f.key === "maven_extra_args" && Array.isArray(v)) v = v.join(" ");\r
          next[f.key] = v;\r
        }\r
        return next;\r
      }, []);\r
\r
      useEffect(() => {\r
        const nf = buildFormFrom(effective);\r
        initialRef.current = nf;\r
        setForm(nf);\r
        setDirtyKeys(new Set());\r
        if (onDirtyChange) onDirtyChange(false);\r
      }, []);\r
\r
      function updateField(key, val) {\r
        const next = { ...form, [key]: val };\r
        setForm(next);\r
        const base = initialRef.current || {};\r
        const nextDirty = new Set(dirtyKeys);\r
        if (String(base[key] ?? "") === String(val ?? "")) nextDirty.delete(key); else nextDirty.add(key);\r
        setDirtyKeys(nextDirty);\r
        if (onDirtyChange) onDirtyChange(nextDirty.size > 0);\r
      }\r
\r
      async function save() {\r
        if (dirtyKeys.has("port")) {\r
          const p = Number(form.port);\r
          if (!Number.isInteger(p) || p < 1024 || p > 65535) { setMsg(tRc("端口必须是 1024–65535 之间的整数（建议保留默认 18765）")); setMsgType("err"); return; }\r
        }\r
        setSaving(true); setMsg("");\r
        try {\r
          const values = {};\r
          for (const k of dirtyKeys) {\r
            let v = form[k];\r
            if (k === "port") v = Number(v);\r
            values[k] = v;\r
          }\r
          if (Object.keys(values).length === 0) { setMsg(tRc("没有需要保存的修改")); setMsgType("ok"); setSaving(false); return; }\r
          const res = await runTool("rc_config_set", { values });\r
          setMsg("✓ " + (res.note || tRc("配置已保存并生效")));\r
          setMsgType("ok");\r
          setHint(SAVE_HINT);\r
          initialRef.current = { ...form };\r
          setDirtyKeys(new Set());\r
          if (onDirtyChange) onDirtyChange(false);\r
          if (res && res.restart_scheduled) {\r
            setTimeout(() => { window.location.href = res.restart_url || "/"; }, Math.max(1200, Number(res.restart_delay_ms) || 2200));\r
            return;\r
          }\r
          if (onSaved) await onSaved();\r
        } catch (e) {\r
          setMsg(tRc("保存失败：") + e.message); setMsgType("err");\r
        } finally { setSaving(false); }\r
      }\r
\r
      async function reload() {\r
        if (dirtyKeys.size > 0 && !(await uiConfirm({ title: tRc("放弃未保存修改"), message: tRc("有未保存的配置修改，确定放弃并重新读取吗？"), okText: tRc("放弃修改") }))) return;\r
        const nf = buildFormFrom(effective);\r
        initialRef.current = nf; setForm(nf); setDirtyKeys(new Set());\r
        if (onDirtyChange) onDirtyChange(false);\r
        setMsg(tRc("已重新读取当前生效配置")); setMsgType("ok");\r
      }\r
\r
      const SAVE_HINT = tRc("所有参数保存在用户插件配置（~/.release-center-plugin/config.json），保存后 Agent 工具与本面板同时生效。工作区、Maven、前端脚本与网页端开关立即生效；端口、数据目录、仓库目录等启动参数保存后请重启本地打包服务（如正在构建，会在任务结束后由插件自动重启）。");\r
      return h("div", null,\r
        hint && h("div", { className: "rc-banner rc-banner-warn" },\r
          h("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" } },\r
            h(Icon, { name: "shield", size: 17 }),\r
            h("div", { className: "rc-banner-warn-inner" }, hint)\r
          )\r
        ),\r
        CONFIG_GROUPS.map(g => h("div", { className: "rc-card", key: g.title },\r
          h("div", { className: "rc-card-head" },\r
            h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: g.icon, size: 15 })), g.title)\r
          ),\r
          h("div", { className: "rc-grid-fields" },\r
            g.fields.map(f => {\r
              if (f.type === "switch") {\r
                return h("div", { className: "rc-field-card", key: f.key, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gridColumn: "1 / -1" } },\r
                  h("span", { style: { fontSize: 12.5, color: "var(--dsw-alias-label-primary)" } }, f.label),\r
                  h(Switch, { checked: form[f.key] !== false, onChange: v => updateField(f.key, v) })\r
                );\r
              }\r
              return h("div", { className: "rc-field-card", key: f.key },\r
                h("label", { className: "rc-label" }, f.label, dirtyKeys.has(f.key) ? h("span", { style: { color: "var(--dsw-alias-brand-primary)", marginLeft: 6 } }, tRc("● 已修改")) : null),\r
                f.type === "select"\r
                  ? h("select", { className: "rc-select", value: form[f.key] || "auto", onChange: e => updateField(f.key, e.target.value) }, f.options.map(o => h("option", { key: o, value: o }, o)))\r
                  : h("input", { className: "rc-input", type: f.type || "text", value: form[f.key] !== undefined ? form[f.key] : "", placeholder: f.placeholder || "", onChange: e => updateField(f.key, e.target.value) })\r
              );\r
            })\r
          )\r
        )),\r
        h("div", { className: "rc-card", style: { position: "sticky", bottom: 0, boxShadow: "0 -6px 20px color-mix(in srgb, var(--dsw-alias-bg-base) 85%, transparent)" } },\r
          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } },\r
            h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-secondary)" } }, msg || (dirtyKeys.size ? tRc("有 ") + dirtyKeys.size + tRc(" 项参数已修改待保存") : tRc("所有配置项与已生效参数一致"))),\r
            h("div", { style: { display: "flex", gap: 10 } },\r
              h("button", { className: "rc-btn", onClick: reload }, tRc("重新读取")),\r
              h("button", { className: "rc-btn-primary", disabled: saving || dirtyKeys.size === 0, onClick: save }, h(Icon, { name: "check", size: 15 }), saving ? tRc("保存中…") : tRc("保存配置"))\r
            )\r
          )\r
        )\r
      );\r
    }\r
\r
    function ProjectReposPanel({ sessionCwd } = {}) {\r
      const [wsInput, setWsInput] = useState(sessionCwd || "");\r
      const [profile, setProfile] = useState(null);\r
      const [repos, setRepos] = useState([]);\r
      const [loading, setLoading] = useState(true);\r
      const [saving, setSaving] = useState(false);\r
      const [msg, setMsg] = useState("");\r
      const [msgType, setMsgType] = useState("ok");\r
\r
      const load = useCallback(async (ws) => {\r
        setLoading(true); setMsg("");\r
        try {\r
          const res = await runTool("rc_project_repos", { action: "get", workspace_dir: ws || undefined });\r
          setProfile(res);\r
          const list = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {});\r
          setRepos(JSON.parse(JSON.stringify(list)));\r
          if (!ws) setWsInput(res.workspace_dir || "");\r
        } catch (e) { setMsg(tRc("检索项目仓库失败：") + e.message); setMsgType("err"); }\r
        finally { setLoading(false); }\r
      }, []);\r
      useEffect(() => { load(sessionCwd || ""); }, [load, sessionCwd]);\r
\r
      async function saveChanges() {\r
        setSaving(true); setMsg("");\r
        try {\r
          const res = await runTool("rc_project_repos", { action: "save", workspace_dir: wsInput, repos });\r
          setProfile(res); const l1 = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {}); setRepos(JSON.parse(JSON.stringify(l1)));\r
          setMsg("✓ " + tRc("已保存，仅对当前项目生效（切换项目自动重新检索）"));\r
          setMsgType("ok");\r
        } catch (e) { setMsg(tRc("保存失败：") + e.message); setMsgType("err"); }\r
        finally { setSaving(false); }\r
      }\r
      async function resetToAuto() {\r
        if (!(await uiConfirm({ title: tRc("恢复自动检索"), message: tRc("将清除本项目的手动修改，恢复为按工作区自动检索的仓库信息。确定吗？"), okText: tRc("恢复") }))) return;\r
        setSaving(true); setMsg("");\r
        try {\r
          const res = await runTool("rc_project_repos", { action: "reset", workspace_dir: wsInput });\r
          setProfile(res); const l2 = Array.isArray(res.repos) ? res.repos : Object.values(res.repos || {}); setRepos(JSON.parse(JSON.stringify(l2)));\r
          setMsg("✓ " + tRc("已恢复自动检索"));\r
          setMsgType("ok");\r
        } catch (e) { setMsg(tRc("重置失败：") + e.message); setMsgType("err"); }\r
        finally { setSaving(false); }\r
      }\r
      function updRepo(idx, key, val) { setRepos(repos.map((r, i) => i === idx ? { ...r, [key]: val } : r)); }\r
\r
      const sourceBadge = profile ? { discovered: tRc("自动检索"), override: tRc("手动配置 · 仅当前项目"), config: tRc("全局配置") }[profile.source] || profile.source : "";\r
      return h("div", { className: "rc-card" },\r
        h("div", { className: "rc-card-head" },\r
          h("div", { className: "rc-card-title" },\r
            h("span", { className: "rc-icon-box", style: { background: "color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 14%, transparent)" } }, h(Icon, { name: "branch", size: 15 })),\r
            tRc("项目仓库（按当前工作区自动检索）")),\r
          sessionCwd && h("span", { className: "rc-pill", style: { background: "color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 16%, transparent)", color: "var(--dsw-alias-label-primary)", maxWidth: 460, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, title: sessionCwd }, tRc("已跟随会话") + " · " + sessionCwd),\r
          h("span", { className: "rc-pill", style: { background: "color-mix(in srgb, var(--rc-hue-blue, #2f7fd6) 12%, transparent)", color: "var(--dsw-alias-label-secondary)" } }, sourceBadge)\r
        ),\r
        h("div", { className: "rc-field-card", style: { display: "flex", gap: 10, alignItems: "center" } },\r
          h("input", { className: "rc-input", value: wsInput, placeholder: tRc("工作区目录（留空用默认工作区）"), onChange: e => setWsInput(e.target.value) }),\r
          h("button", { className: "rc-btn rc-btn-sm", disabled: loading, onClick: () => load(wsInput) }, h(Icon, { name: "refresh", size: 12 }), tRc("检索该项目"))\r
        ),\r
        loading ? h("div", { style: { padding: "14px 2px", fontSize: 12.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("检索中…"))\r
          : (repos.length === 0 ? h("div", { style: { padding: "14px 2px", fontSize: 12.5, color: T.warn } }, tRc("该工作区未发现带 git 远程的前后端仓库（pom.xml / package.json）"))\r
            : repos.map((r, idx) => h("div", { key: (r.id || "") + idx, className: "rc-field-card", style: { display: "grid", gridTemplateColumns: "110px 1fr", gap: "8px 12px", alignItems: "center" } },\r
              h("span", { className: "rc-pill", style: { background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent)", color: "var(--dsw-alias-brand-primary)", justifySelf: "start" } }, r.id),\r
              h("div", { style: { display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.4fr)", gap: "6px 10px" } },\r
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("子目录") + " (" + (r.dirName || "-") + ")"),\r
                h("input", { className: "rc-input", value: r.dirName || "", onChange: e => updRepo(idx, "dirName", e.target.value) }),\r
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("远程地址")),\r
                h("input", { className: "rc-input", value: r.url || "", placeholder: "ssh://git@…", onChange: e => updRepo(idx, "url", e.target.value) }),\r
                h("label", { className: "rc-label", style: { margin: 0 } }, tRc("默认分支")),\r
                h("input", { className: "rc-input", value: r.defaultBranch || "", onChange: e => updRepo(idx, "defaultBranch", e.target.value) })\r
              ),\r
              Array.isArray(r.modules) && r.modules.length ? h("div", { style: { gridColumn: "1 / -1", fontSize: 11.5, color: "var(--dsw-alias-label-tertiary)" } },\r
                tRc("Maven 模块 ") + r.modules.length + "：" + r.modules.map(m => m.id).join(", ")) : null\r
            ))),\r
        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12, flexWrap: "wrap" } },\r
          h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-tertiary)" } },\r
            msg || tRc("修改仅对当前项目生效并按工作区记忆；切换其他项目自动重新检索。")),\r
          h("div", { style: { display: "flex", gap: 10 } },\r
            h("button", { className: "rc-btn", disabled: saving || loading, onClick: resetToAuto }, tRc("恢复自动检索")),\r
            h("button", { className: "rc-btn-primary", disabled: saving || loading || repos.length === 0, onClick: saveChanges }, h(Icon, { name: "check", size: 14 }), saving ? tRc("保存中…") : tRc("保存（仅当前项目）"))\r
          )\r
        )\r
      );\r
    }\r
\r
    function PolicyPanel() {\r
      const [policy, setPolicy] = useState(null);\r
      const [form, setForm] = useState({ productionBranch: "", independentBranches: "", archivePrefixes: "", minimumFreeGb: "" });\r
      const [loading, setLoading] = useState(true);\r
      const [saving, setSaving] = useState(false);\r
      const [msg, setMsg] = useState("");\r
      const [msgType, setMsgType] = useState("ok");\r
\r
      const load = useCallback(async () => {\r
        setLoading(true);\r
        try {\r
          const res = await runTool("rc_policy_get");\r
          const pol = res && res.policy ? res.policy : {};\r
          setPolicy(pol);\r
          setForm({\r
            productionBranch: pol.productionBranch || "main",\r
            independentBranches: Array.isArray(pol.independentBranches) ? pol.independentBranches.join(", ") : "",\r
            archivePrefixes: Array.isArray(pol.archivePrefixes) ? pol.archivePrefixes.join(", ") : "archive/",\r
            minimumFreeGb: pol.minimumFreeGb !== undefined ? String(pol.minimumFreeGb) : "15",\r
          });\r
          setMsg("");\r
        } catch (e) { setMsg(tRc("读取分支策略失败：") + e.message); setMsgType("err"); }\r
        finally { setLoading(false); }\r
      }, []);\r
      useEffect(() => { load(); }, [load]);\r
\r
      async function save() {\r
        const payload = {};\r
        const pb = form.productionBranch.trim();\r
        if (!pb) { setMsg(tRc("生产分支不能为空")); setMsgType("err"); return; }\r
        payload.productionBranch = pb;\r
        const splitList = (s) => s.split(/[,，]/).map(x => x.trim()).filter(Boolean);\r
        payload.independentBranches = splitList(form.independentBranches);\r
        payload.archivePrefixes = splitList(form.archivePrefixes);\r
        const gb = Number(form.minimumFreeGb);\r
        if (!Number.isInteger(gb) || gb < 1) { setMsg(tRc("最低可用空间必须是不小于 1 的整数（GB）")); setMsgType("err"); return; }\r
        payload.minimumFreeGb = gb;\r
        if (!(await uiConfirm({ title: tRc("修改分支策略"), message: tRc("保存后立即生效：生产分支决定 prod 打包允许的分支；归档前缀分支禁止打包；独立分支仅允许 test 打包。确定保存吗？"), okText: tRc("保存") }))) return;\r
        setSaving(true); setMsg("");\r
        try {\r
          await runTool("rc_policy_set", { policy: payload });\r
          setMsg("✓ " + tRc("分支策略已保存并即时生效"));\r
          setMsgType("ok");\r
          await load();\r
        } catch (e) { setMsg(tRc("保存失败：") + e.message); setMsgType("err"); }\r
        finally { setSaving(false); }\r
      }\r
\r
      const field = (key, label, placeholder, inputMode) => h("div", { className: "rc-field-card", key: key },\r
        h("label", { className: "rc-label" }, label),\r
        h("input", { className: "rc-input", value: form[key], placeholder: placeholder || "", inputMode: inputMode, onChange: e => setForm({ ...form, [key]: e.target.value }) })\r
      );\r
      return h("div", { className: "rc-card" },\r
        h("div", { className: "rc-card-head" },\r
          h("div", { className: "rc-card-title" },\r
            h("span", { className: "rc-icon-box", style: { background: "color-mix(in srgb, var(--rc-hue-amber, #d98a1f) 14%, transparent)" } }, h(Icon, { name: "shield", size: 15 })),\r
            tRc("分支策略（branch-policy.json）")),\r
          h("button", { className: "rc-btn rc-btn-sm", onClick: load, disabled: loading }, h(Icon, { name: "refresh", size: 12 }), tRc("重新读取"))\r
        ),\r
        h("div", { className: "rc-grid-fields" },\r
          field("productionBranch", tRc("生产基线分支（prod 打包唯一允许的分支）"), tRc("如 main 或 main-dev")),\r
          field("independentBranches", tRc("独立功能分支（逗号分隔，仅允许 test 打包）"), tRc("如 feat/my-feature, feat/other")),\r
          field("archivePrefixes", tRc("归档分支前缀（逗号分隔，禁止任何打包）"), "archive/"),\r
          field("minimumFreeGb", tRc("数据盘最低可用空间（GB，低于禁止新构建）"), "15", "numeric")\r
        ),\r
        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12, flexWrap: "wrap" } },\r
          h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-tertiary)" } },\r
            msg || tRc("保存后立即写入 branch-policy.json 并热更新打包服务与 Git 保护规则，无需重启。")),\r
          h("button", { className: "rc-btn-primary", disabled: saving || loading, onClick: save }, h(Icon, { name: "check", size: 14 }), saving ? tRc("保存中…") : tRc("保存分支策略"))\r
        )\r
      );\r
    }\r
\r
    const GIT_LANE_COLORS = ["#4d6bfe", "#e2a03f", "#3fb950", "#d2679b", "#59b0d6", "#b083f0", "#d2694a", "#8a9aa8"];\r
    function buildGitRows(commits) {\r
      const present = new Set();\r
      for (const c of commits) present.add(c.hash);\r
      const lanes = [];\r
      const headCommit = commits.find(c => Array.isArray(c.refs) && c.refs.some(r => String(r).indexOf("HEAD") >= 0));\r
      if (headCommit) lanes.push(headCommit.hash);\r
      const rows = [];\r
      for (const commit of commits) {\r
        const before = lanes.slice();\r
        let lane = lanes.indexOf(commit.hash);\r
        if (lane === -1) {\r
          lane = lanes.indexOf(null);\r
          if (lane === -1) { lanes.push(null); lane = lanes.length - 1; }\r
        }\r
        const parents = Array.isArray(commit.parents) ? commit.parents : [];\r
        const parentLanes = [];\r
        if (parents.length > 0) {\r
          const first = lanes.indexOf(parents[0]);\r
          if (first !== -1 && first !== lane) { lanes[lane] = null; parentLanes.push(first); }\r
          else if (present.has(parents[0])) lanes[lane] = parents[0];\r
          else lanes[lane] = null;\r
        } else lanes[lane] = null;\r
        for (let i = 1; i < parents.length; i++) {\r
          const p = parents[i];\r
          if (!present.has(p)) continue;\r
          let slot = lanes.indexOf(p);\r
          if (slot === -1) {\r
            slot = lanes.indexOf(null);\r
            if (slot === -1) { lanes.push(p); slot = lanes.length - 1; }\r
            else lanes[slot] = p;\r
          }\r
          parentLanes.push(slot);\r
        }\r
        rows.push({ commit, lane, parentLanes, before, after: lanes.slice(), width: 1 });\r
      }\r
      let laneCount = 1;\r
      for (const r of rows) laneCount = Math.max(laneCount, r.before.length, r.after.length);\r
      for (const r of rows) r.width = laneCount;\r
      return rows;\r
    }\r
\r
    function gitLaneSegments(row, height) {\r
      const middle = height / 2;\r
      const depth = Math.max(row.before.length, row.after.length);\r
      const segs = [];\r
      for (let lane = 0; lane < depth; lane++) {\r
        const above = lane < row.before.length ? row.before[lane] : null;\r
        const below = lane < row.after.length ? row.after[lane] : null;\r
        const hasTop = above !== null && above !== undefined;\r
        const hasBottom = below !== null && below !== undefined;\r
        if (!hasTop && !hasBottom) continue;\r
        if (hasTop === false && row.parentLanes.indexOf(lane) >= 0) continue;\r
        const y1 = hasTop ? 0 : middle, y2 = hasBottom ? height : middle;\r
        if (y1 !== y2) segs.push({ lane, y1, y2 });\r
      }\r
      return segs;\r
    }\r
\r
    const GitGraphCell = React.memo(function GitGraphCell({ row }) {\r
      const height = 34, width = Math.min(Math.max(1, row.width), 7) * 14 + 8;\r
      const middle = height / 2;\r
      const x = lane => 8 + Math.min(lane, 6) * 14;\r
      const color = lane => GIT_LANE_COLORS[lane % GIT_LANE_COLORS.length];\r
      const ch = [];\r
      for (const seg of gitLaneSegments(row, height)) {\r
        ch.push(h("line", { key: "s" + seg.lane, x1: x(seg.lane), y1: seg.y1, x2: x(seg.lane), y2: seg.y2, stroke: color(seg.lane), strokeWidth: 2, strokeLinecap: "round" }));\r
      }\r
      for (const pl of row.parentLanes) {\r
        if (pl === row.lane) continue;\r
        ch.push(h("path", { key: "e" + pl, d: "M " + x(row.lane) + " " + middle + " C " + x(row.lane) + " " + height + ", " + x(pl) + " " + middle + ", " + x(pl) + " " + height, fill: "none", stroke: color(pl), strokeWidth: 2, strokeLinecap: "round" }));\r
      }\r
      ch.push(h("circle", { key: "dot", cx: x(row.lane), cy: middle, r: 3.8, fill: color(row.lane), stroke: "var(--dsw-alias-bg-base)", strokeWidth: 1.2 }));\r
      return h("svg", { width, height, viewBox: "0 0 " + width + " " + height, style: { display: "block", flexShrink: 0, marginLeft: 4 } }, ch);\r
    });\r
\r
    function parseDiffLines(patch) {\r
      if (!patch) return [];\r
      const out = [];\r
      let oldLine = 0, newLine = 0;\r
      for (const raw of patch.split("\\n")) {\r
        if (raw.startsWith("@@")) {\r
          const m = /@@ -(\\d+)(?:,\\d+)? \\+(\\d+)(?:,\\d+)? @@/.exec(raw);\r
          if (m) { oldLine = parseInt(m[1], 10); newLine = parseInt(m[2], 10); }\r
          out.push({ type: "hunk", text: raw, o: "", n: "" });\r
        } else if (raw.startsWith("+") && !raw.startsWith("+++")) {\r
          out.push({ type: "add", text: raw.slice(1), o: "", n: String(newLine++) });\r
        } else if (raw.startsWith("-") && !raw.startsWith("---")) {\r
          out.push({ type: "del", text: raw.slice(1), o: String(oldLine++), n: "" });\r
        } else if (raw.startsWith("diff --git") || raw.startsWith("index ") || raw.startsWith("--- ") || raw.startsWith("+++ ") || raw.startsWith("new file") || raw.startsWith("deleted file") || raw.startsWith("rename ")) {\r
          out.push({ type: "meta", text: raw, o: "", n: "" });\r
        } else if (raw !== "" || out.length) {\r
          const t = raw.startsWith(" ") ? raw.slice(1) : raw;\r
          out.push({ type: "ctx", text: t, o: String(oldLine++), n: String(newLine++) });\r
        }\r
      }\r
      return out.slice(0, 8000);\r
    }\r
\r
    function refBadgeStyle(ref) {\r
      const r = String(ref || "");\r
      const base = { fontSize: 10, lineHeight: "17px", padding: "0 6px", borderRadius: 5 };\r
      if (r.startsWith("tag:")) return { ...base, background: "color-mix(in srgb, var(--dsw-alias-state-warn-primary, #e2a03f) 22%, transparent)", color: "var(--dsw-alias-state-warn-label, var(--dsw-alias-label-primary))" };\r
      if (r.includes("HEAD")) return { ...base, background: "var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary))", color: "var(--dsw-alias-label-primary-foreground)" };\r
      return { ...base, background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base))", color: "var(--dsw-alias-brand-primary)" };\r
    }\r
\r
    function fmtDateShort(d) {\r
      if (!d) return "";\r
      const t = String(d);\r
      return t.length >= 16 ? t.slice(0, 16).replace("T", " ") : t;\r
    }\r
\r
    let _confirmSet = null;\r
    function uiConfirm(opts) {\r
      return new Promise(resolve => {\r
        if (typeof _confirmSet !== "function") { resolve(false); return; }\r
        _confirmSet({\r
          title: (opts && opts.title) || tRc("请确认操作"),\r
          message: (opts && opts.message) || "",\r
          okText: (opts && opts.okText) || tRc("确认"),\r
          altText: (opts && opts.altText) || "",\r
          cancelText: (opts && opts.cancelText) || tRc("取消"),\r
          danger: !!(opts && opts.danger),\r
          resolve,\r
        });\r
      });\r
    }\r
    function ConfirmHost() {\r
      const [st, setSt] = React.useState(null);\r
      _confirmSet = setSt;\r
      if (!st) return null;\r
      const finish = (ok) => { const fn = st.resolve; setSt(null); if (fn) fn(ok); };\r
      return h("div", { className: "rc-git-mask", style: { zIndex: 3000 }, onClick: e => { if (e.target === e.currentTarget) finish(false); } },\r
        h("div", { className: "rc-git-modal", style: { width: "min(470px, 92vw)", background: "var(--dsw-alias-button-floating-fill, var(--dsw-alias-bg-base))", border: "1px solid var(--dsw-alias-border-l2)" } },\r
          h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 650, color: "var(--dsw-alias-label-primary)" } },\r
            h(Icon, { name: st.danger ? "shield" : "branch", size: 16 }), st.title\r
          ),\r
          h("div", { style: { margin: "12px 0 18px", fontSize: 12.5, lineHeight: 1.65, whiteSpace: "pre-wrap", wordBreak: "break-word", color: "var(--dsw-alias-label-primary)" } }, st.message),\r
          h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 } },\r
            h("button", { className: "rc-btn", onClick: () => finish(false) }, st.cancelText),\r
            st.altText ? h("button", { className: "rc-btn", onClick: () => { const fn = st.resolve; setSt(null); if (fn) fn("alt"); } }, st.altText) : null,\r
            h("button", {\r
              className: "rc-btn rc-btn-primary", autoFocus: true,\r
              style: st.danger ? { background: "var(--dsw-alias-state-error-primary)", borderColor: "transparent", color: "var(--dsw-alias-label-primary-foreground)" } : null,\r
              onClick: () => finish(true),\r
            }, st.okText)\r
          )\r
        )\r
      );\r
    }\r
    function GitContextMenu({ menu, onClose, actions }) {\r
      const ref = React.useRef(null);\r
      const [inCommits, setInCommits] = React.useState(null);\r
      React.useEffect(() => {\r
        if (!menu) return;\r
        function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) onClose(); }\r
        function onKey(e) { if (e.key === "Escape") onClose(); }\r
        function onScroll() { onClose(); }\r
        document.addEventListener("mousedown", onDoc);\r
        document.addEventListener("keydown", onKey);\r
        window.addEventListener("blur", onClose);\r
        return () => {\r
          document.removeEventListener("mousedown", onDoc);\r
          document.removeEventListener("keydown", onKey);\r
          window.removeEventListener("blur", onClose);\r
        };\r
      }, [menu]);\r
      if (!menu) return null;\r
      const vw = (typeof window !== "undefined" && window.innerWidth) || 1280;\r
      const vh = (typeof window !== "undefined" && window.innerHeight) || 800;\r
      const menuW = menu.kind === "branch" ? 264 : 232;\r
      const left = Math.max(8, Math.min(menu.x || 0, vw - menuW - 12));\r
      const top = Math.max(8, Math.min(menu.y || 0, vh - 430));\r
      return h("div", { ref, className: "rc-git-ctx", style: { left, top, width: menuW } },\r
        h("div", { className: "rc-git-ctx-head" },\r
          h(Icon, { name: menu.kind === "branch" ? "branch" : menu.kind === "tag" ? "star" : "git", size: 13 }),\r
          h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, menu.title)\r
        ),\r
        menu.subtitle && h("div", { className: "rc-git-ctx-sub" }, menu.subtitle),\r
        h("div", { className: "rc-git-ctx-list rc-scroll" },\r
          menu.items.map((it, idx) => {\r
            if (it === "-" || it.sep) return h("div", { key: "sep" + idx, className: "rc-git-ctx-sep" });\r
            if (it.header) return h("div", { key: "h" + idx, className: "rc-git-ctx-group" }, it.header);\r
            return h("button", {\r
              key: idx, type: "button", className: "rc-git-ctx-item" + (it.danger ? " rc-git-ctx-danger" : ""),\r
              disabled: !!it.disabled, title: it.hint || it.label,\r
              onClick: () => { onClose(); it.run(actions); },\r
            },\r
              h("span", { className: "rc-git-ctx-icon" }, it.icon ? h(Icon, { name: it.icon, size: 13 }) : h("span", { style: { width: 13, display: "inline-block" } })),\r
              h("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, it.label),\r
              it.badge ? h("span", { className: "rc-git-ctx-badge" }, it.badge) : null\r
            );\r
          })\r
        )\r
      );\r
    }\r
\r
    function buildBranchMenuItems(kind, b, env) {\r
      const { curBranch, openModal, doAction, doPullBranch, doSyncBranch, showBranchCommits, setScopeMode, setSelBranch, brLocalNames = [] } = env;\r
      const name = b.name;\r
      const remotePrefix = (name.match(/^[^/]+/) || ["origin"])[0];\r
      const localName = kind === "remote" ? name.replace(/^[^/]+\\//, "") : name;\r
      const remoteShort = localName;\r
      const isCur = kind === "local" && (b.head || name === curBranch);\r
      const items = [];\r
      items.push({ label: (kind === "local" ? tRc("本地分支：") : kind === "remote" ? tRc("远程分支：") : tRc("标签：")) + name, icon: kind === "local" ? "branch" : "star", disabled: true, run: () => {} });\r
\r
      if (kind === "tag") {\r
        items.push({ label: tRc("查看此标签提交"), icon: "git", run: () => { setSelBranch(name); setScopeMode("branch"); } });\r
        items.push({ label: tRc("基于此标签新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: name, checkoutNow: true, track: false }) });\r
        items.push({ sep: true });\r
        items.push({ label: tRc("删除本地标签 ") + name, icon: "x", danger: true, run: async () => { if (await uiConfirm({ title: tRc("删除本地标签"), message: tRc("确认删除本地标签 ") + name + tRc("？（不影响远程标签）"), danger: true, okText: tRc("删除") })) doAction("tagDelete", { name, confirm: true }, tRc("删除标签")); } });\r
        return items;\r
      }\r
\r
      if (kind === "local") {\r
        const cmpRef = b.compareRef || b.upstream || ("origin/" + name);\r
        items.push({ label: tRc("更新合并此分支与同名远程 ") + cmpRef + (isCur ? tRc("（当前分支更新工作区）") : tRc("（不切换当前分支）")), icon: "refresh", badge: b.behind ? ("↓" + b.behind) : tRc("已最新"), run: () => doSyncBranch(name) });\r
        items.push({ label: tRc("推送此分支到远程 ") + cmpRef, icon: "rocket", badge: b.ahead ? ("↑" + b.ahead) : "", run: async () => {\r
          if (await uiConfirm({ title: tRc("推送分支到远程"), message: tRc("将本地分支 ") + name + tRc(" 推送到 ") + cmpRef + "？" + (b.ahead ? tRc("\\n将推送 ") + b.ahead + tRc(" 个未推送提交。") : ""), okText: tRc("确认推送") })) doAction("push", { remote: cmpRef.split("/")[0], branch: name, setUpstream: true, confirm: true }, tRc("推送分支"));\r
        } });\r
        items.push({ label: tRc("自定义推送选项…（改目标分支名 / 安全强推）"), icon: "rocket", run: () => openModal("push", { remote: "origin", branch: name, dstBranch: name, setUpstream: true, force: false }) });\r
        items.push({ sep: true });\r
        if (!isCur) {\r
          items.push({ label: tRc("检出此分支（切换当前分支到 ") + name + "）", icon: "check", run: async () => {\r
            if (await uiConfirm({ title: tRc("检出分支"), message: tRc("切换到分支 ") + name + tRc("？\\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）"), okText: tRc("检出") })) doAction("checkout", { branch: name }, tRc("检出分支"));\r
          } });\r
        } else {\r
          items.push({ label: tRc("当前已检出的分支"), icon: "check", disabled: true, run: () => {} });\r
        }\r
        items.push({ label: tRc("查看此分支相对 ") + cmpRef + tRc(" 多出的未推送提交"), icon: "git", run: () => showBranchCommits(name, cmpRef) });\r
        items.push({ sep: true });\r
        items.push({ header: tRc("合并与变基（作用于当前分支 ") + (curBranch || "") + tRc("，与「更新此分支」不同）") });\r
        if (!isCur) {\r
          items.push({ label: tRc("直接合并本地 ") + name + tRc(" 到当前分支（Merge）"), icon: "merge", run: () => openModal("merge", { branch: name, ffOnly: false, noFf: false, allowDir: false }) });\r
          items.push({ label: tRc("当前分支变基到此分支（Rebase onto ") + name + "）", icon: "branch", run: () => openModal("rebase", { onto: name }) });\r
        }\r
        items.push({ label: tRc("基于此分支新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: name, checkoutNow: true, track: false }) });\r
        items.push({ label: tRc("重命名此分支…"), icon: "edit", disabled: isCur, run: () => openModal("renameBranch", { oldName: name, name: name }) });\r
        if (!isCur) {\r
          items.push({ sep: true });\r
          items.push({ label: tRc("删除本地分支（安全 -d）…"), icon: "x", danger: true, run: async () => {\r
            if (await uiConfirm({ title: tRc("删除本地分支"), message: tRc("确认删除本地分支 ") + name + tRc("（未合并的分支 git 会拒绝）？"), danger: true, okText: tRc("删除分支") })) doAction("branchDelete", { name, force: false, confirm: true }, tRc("删除分支"));\r
          } });\r
          items.push({ label: tRc("强制删除本地分支（-D）…"), icon: "x", danger: true, run: async () => {\r
            if (await uiConfirm({ title: tRc("强制删除分支"), message: tRc("强制删除分支 ") + name + tRc(" 可能会丢失未合并的提交！确认？"), danger: true, okText: tRc("强制删除") })) doAction("branchDelete", { name, force: true, confirm: true }, tRc("强制删除分支"));\r
          } });\r
        }\r
      } else {\r
        const localExists = brLocalNames.includes(localName);\r
        items.push({ label: tRc("抓取此远程分支最新提交（git fetch ") + name + "）", icon: "refresh", run: () => doPullBranch(name) });\r
        if (localExists) {\r
          items.push({ label: tRc("更新合并本地同名分支 ") + localName + tRc(" 与 ") + name + tRc("（不切换分支）"), icon: "refresh", run: () => doSyncBranch(localName) });\r
        }\r
        items.push({ label: tRc("推送当前分支到此远程分支 ") + name + "…", icon: "rocket", run: () => openModal("push", { remote: remotePrefix, branch: curBranch || "main-dev", dstBranch: remoteShort, setUpstream: false, force: false }) });\r
        items.push({ sep: true });\r
        items.push({ label: tRc("检出为本地分支并跟踪（会切换分支）…"), icon: "check", run: () => openModal("newBranch", { name: localName, startPoint: name, checkoutNow: true, track: true }) });\r
        items.push({ sep: true });\r
        items.push({ header: tRc("合并与变基到当前分支 ") + (curBranch || "") });\r
        items.push({ label: tRc("合并到当前分支（Merge ") + name + "）", icon: "merge", run: () => openModal("merge", { branch: name, ffOnly: false, noFf: false, allowDir: false }) });\r
        items.push({ label: tRc("当前分支变基到此分支（Rebase onto ") + name + "）", icon: "branch", run: () => openModal("rebase", { onto: name }) });\r
        if (remoteShort !== "main-dev" && remoteShort !== "master") {\r
          items.push({ sep: true });\r
          items.push({ label: tRc("删除远程分支 ") + name + "…", icon: "x", danger: true, run: async () => {\r
            if (await uiConfirm({ title: tRc("删除远程分支"), message: tRc("确认从远程删除分支 ") + name + tRc("？\\n会执行 git push ") + remotePrefix + " --delete " + remoteShort + tRc("，协作者也会受影响！"), danger: true, okText: tRc("删除远程分支") })) doAction("deleteRemoteBranch", { remote: remotePrefix, branch: remoteShort, confirm: true }, tRc("删除远程分支"));\r
          } });\r
        } else {\r
          items.push({ label: tRc("删除远程分支（基线分支受保护）"), icon: "shield", disabled: true, run: () => {} });\r
        }\r
      }\r
      return items;\r
    }\r
    function buildCommitMenuItems(c, env) {\r
      const { curBranch, openModal, doAction, setScopeMode, setSelBranch } = env;\r
      return [\r
        { label: c.shortHash + " · " + String(c.subject || "").slice(0, 36) },\r
        { label: tRc("优选到当前分支（Cherry-pick）"), icon: "git", run: () => openModal("cherryPick", { hash: c.hash, hashes: [c.hash], fromTest: curBranch === "feat-integration-test" }) },\r
        { label: tRc("回退此提交（Revert，生成反向提交）"), icon: "refresh", run: () => openModal("revert", { hash: c.hash }) },\r
        { sep: true },\r
        { label: tRc("重置当前分支到此提交…"), icon: "branch", run: () => openModal("reset", { hash: c.hash, mode: "mixed" }) },\r
        { label: tRc("基于此提交新建分支…"), icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: c.hash, checkoutNow: true, track: false }) },\r
        { label: tRc("在此提交上创建标签…"), icon: "star", run: () => openModal("tag", { name: "", message: "", hash: c.hash }) },\r
        { sep: true },\r
        { label: tRc("复制提交哈希 ") + c.shortHash, icon: "edit", run: () => { try { if (navigator.clipboard) navigator.clipboard.writeText(c.hash); } catch (_) {} } },\r
      ];\r
    }\r
\r
    function GitPanel({ workspaceDir, effective, setBanner }) {\r
      const [repoMode, setRepoMode] = useState("backend");\r
      const [customRepo, setCustomRepo] = useState("");\r
      const [customDraft, setCustomDraft] = useState("");\r
      const [sum, setSum] = useState(null);\r
      const [br, setBr] = useState({ local: [], remote: [], tags: [] });\r
      const [commits, setCommits] = useState([]);\r
      const [hasMore, setHasMore] = useState(false);\r
      const [loading, setLoading] = useState(false);\r
      const [treeFilter, setTreeFilter] = useState("");\r
      const [openSecs, setOpenSecs] = useState({ local: true, remote: true, tags: false });\r
      const [selBranch, setSelBranch] = useState("");\r
      const [scopeMode, setScopeMode] = useState("current");\r
      const [fText, setFText] = useState("");\r
      const [fAuthor, setFAuthor] = useState("");\r
      const [fSince, setFSince] = useState("");\r
      const [fUntil, setFUntil] = useState("");\r
      const [fPath, setFPath] = useState("");\r
      const [skip, setSkip] = useState(0);\r
      const [selHash, setSelHash] = useState("");\r
      const [detail, setDetail] = useState(null);\r
      const [activeFile, setActiveFile] = useState("");\r
      const [patch, setPatch] = useState("");\r
      const [fileMeta, setFileMeta] = useState({ untracked: false, staged: false });\r
      const [diffErr, setDiffErr] = useState("");\r
      const [modal, setModal] = useState(null);\r
      const [mForm, setMForm] = useState({});\r
      const [busy, setBusy] = useState("");\r
      const [drawerOpen, setDrawerOpen] = useState(false);\r
      const [stashList, setStashList] = useState([]);\r
      const [msg, setMsg] = useState("");\r
      const [amend, setAmend] = useState(false);\r
      const [commitPush, setCommitPush] = useState(false);\r
      const [selPaths, setSelPaths] = useState({});\r
      const [branchActionRef, setBranchActionRef] = useState(null);\r
      const [ctxMenu, setCtxMenu] = useState(null);\r
      const [incomingInfo, setIncomingInfo] = useState(null);\r
      function openBranchMenu(e, kind, b) {\r
        e.preventDefault(); e.stopPropagation();\r
        setBranchActionRef({ ...b, kind });\r
        const env = getMenuEnv();\r
        setCtxMenu({ kind, title: b.name, subtitle: (b.shortHash ? b.shortHash + " · " : "") + (b.subject || ""), x: e.clientX, y: e.clientY, items: buildBranchMenuItems(kind, b, env) });\r
      }\r
      function openCommitMenu(e, c) {\r
        e.preventDefault(); e.stopPropagation();\r
        setCtxMenu({ kind: "commit", title: c.shortHash, subtitle: c.subject, x: e.clientX, y: e.clientY, items: buildCommitMenuItems(c, getMenuEnv()) });\r
      }\r
      function getMenuEnv() {\r
        return {\r
          curBranch: (sum && sum.branch) || "", defaultBranch: (effective && effective.defaultBranch) || "main-dev",\r
          openModal, doAction, doPullBranch, doSyncBranch, showBranchCommits,\r
          setScopeMode, setSelBranch, brLocalNames: (br.local || []).map(x => x.name),\r
        };\r
      }\r
      async function computeBranchVsRemote(localBranch, remoteRef) {\r
        const [a, b] = await Promise.all([\r
          callGit("branchIncoming", { branch: localBranch, base: remoteRef }),\r
          callGit("branchIncoming", { branch: remoteRef, base: localBranch }),\r
        ]);\r
        return { ahead: a ? (a.count || 0) : 0, behind: b ? (b.count || 0) : 0 };\r
      }\r
\r
      async function doPullBranch(targetBranch) {\r
        const curBr = (sum && sum.branch) || "";\r
        const raw = String(targetBranch || curBr).trim();\r
        const slashIdx = raw.indexOf("/");\r
        const looksRemote = slashIdx !== -1 && (br.remote || []).some(r => r.name === raw);\r
        const remoteName = looksRemote ? raw.slice(0, slashIdx) : "origin";\r
        const remoteShort = looksRemote ? raw.slice(slashIdx + 1) : raw;\r
        const localName = looksRemote ? remoteShort : raw;\r
        const localExists = !looksRemote || (br.local || []).some(l => l.name === remoteShort);\r
\r
        if (!localExists) {\r
          setBusy(tRc("抓取远程分支 ") + remoteName + "/" + remoteShort);\r
          try {\r
            await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort });\r
            setBanner({ type: "ok", text: tRc("已抓取远程分支 ") + remoteName + "/" + remoteShort + tRc(" 最新提交（本地没有同名分支，未切换分支）。如需修改可右键「检出为本地分支并跟踪」。") });\r
            await refreshAll();\r
          } catch (e) {\r
            setBanner({ type: "err", text: tRc("抓取远程分支失败：") + e.message });\r
          } finally { setBusy(""); }\r
          return;\r
        }\r
\r
        const remoteRef = remoteName + "/" + remoteShort;\r
        const isCurrent = localName === curBr;\r
        setBusy(tRc("更新分支 ") + localName + tRc(" 到 ") + remoteRef);\r
        try {\r
          await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort });\r
          const { ahead, behind } = await computeBranchVsRemote(localName, remoteRef);\r
\r
          if (behind === 0) {\r
            setBanner({ type: "ok", text: tRc("分支 ") + localName + tRc(" 已是其远程对应分支 ") + remoteRef + tRc(" 的最新状态（无需更新）。") + (ahead > 0 ? (tRc("\\n提示：该分支本地还有 ") + ahead + tRc(" 个提交未推送到远程（可右键「推送此分支到远程」）。")) : "") + tRc("\\n当前检出分支保持为 ") + curBr });\r
            await refreshAll();\r
            return;\r
          }\r
\r
          if (!isCurrent) {\r
            if (ahead === 0) {\r
              await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/heads/" + localName });\r
              setBanner({ type: "ok", text: tRc("已将分支「") + localName + tRc("」更新到远程对应分支 ") + remoteRef + tRc(" 最新（拉入 ") + behind + tRc(" 个提交）✓\\n未切换分支：当前仍在 ") + curBr + tRc("，工作区文件未改动。") });\r
              await refreshAll();\r
            } else {\r
              const choice = await uiConfirm({\r
                title: tRc("分支「") + localName + tRc("」与其远程已分叉"),\r
                message: tRc("对比对象是该分支自身的远程对应分支（不是当前分支）：\\n• 本地分支 ") + localName + tRc(" 有 ") + ahead + tRc(" 个未推送提交\\n• 远程 ") + remoteRef + tRc(" 有 ") + behind + tRc(" 个新提交\\n\\n选择「以远程为准更新」会把本地分支 ") + localName + tRc(" 重置指向远程最新（覆盖本地未推送提交）；选择「取消」则不改动任何分支。当前分支 ") + curBr + tRc(" 始终保持不变。"),\r
                okText: tRc("以远程为准更新此分支"),\r
                cancelText: tRc("取消更新"),\r
                danger: true,\r
              });\r
              if (choice === true) {\r
                const confirm2 = await uiConfirm({\r
                  title: tRc("确认覆盖本地分支 ") + localName,\r
                  message: tRc("再次确认：本地分支 ") + localName + tRc(" 上未推送的 ") + ahead + tRc(" 个提交将不在该分支上保留（git reflog 仍可找回），覆盖为 ") + remoteRef + tRc(" 最新。确认执行？"),\r
                  okText: tRc("确认覆盖"), danger: true,\r
                });\r
                if (!confirm2) { setBanner({ type: "warn", text: tRc("已取消更新，分支 ") + localName + tRc(" 保持原样。") }); return; }\r
                await callGit("fetch", { branch: "+refs/heads/" + remoteShort + ":refs/heads/" + localName });\r
                setBanner({ type: "ok", text: tRc("已将本地分支 ") + localName + tRc(" 更新对齐到 ") + remoteRef + tRc("（当前分支仍为 ") + curBr + "）" });\r
                await refreshAll();\r
              } else {\r
                setBanner({ type: "warn", text: tRc("已取消更新：分支 ") + localName + tRc(" 与当前分支 ") + curBr + tRc(" 均未改动。") });\r
              }\r
            }\r
          } else {\r
            if (ahead === 0) {\r
              await callGit("pull", { remote: remoteName, branch: remoteShort, mode: "ff-only" });\r
              setBanner({ type: "ok", text: tRc("当前分支 ") + localName + tRc(" 已快进到其远程对应分支 ") + remoteRef + tRc(" 最新（更新 ") + behind + tRc(" 个提交）✓") });\r
            } else {\r
              const choice = await uiConfirm({\r
                title: tRc("当前分支 ") + localName + tRc(" 与 ") + remoteRef + tRc(" 分叉"),\r
                message: tRc("本地有 ") + ahead + tRc(" 个未推送提交，远程对应分支 ") + remoteRef + tRc(" 有 ") + behind + tRc(" 个新提交，无法直接快进。\\n请选择合并方式（只涉及当前分支与 ") + remoteRef + "）：",\r
                okText: tRc("Merge 合并远程更新"), altText: tRc("Rebase 变基到远程"), cancelText: tRc("取消"),\r
              });\r
              if (!choice) { setBanner({ type: "warn", text: tRc("已取消更新，仓库保持原样。") }); return; }\r
              const mode = choice === "alt" ? "rebase" : "merge";\r
              await callGit("pull", { remote: remoteName, branch: remoteShort, mode });\r
              setBanner({ type: "ok", text: tRc("当前分支 ") + localName + tRc(" 已通过 ") + (mode === "merge" ? "Merge" : "Rebase") + tRc(" 更新到远程最新 ✓") });\r
            }\r
            await refreshAll();\r
          }\r
        } catch (err) {\r
          setBanner({ type: "err", text: tRc("更新分支「") + localName + tRc("」失败：") + String(err && err.message || err) + tRc("\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）") });\r
        } finally { setBusy(""); }\r
      }\r
      async function doSyncBranch(branchName) {\r
        const curBr = (sum && sum.branch) || "";\r
        const localNames = (br.local || []).map(x => x.name);\r
        let target = String(branchName || "").trim();\r
        if (!target) return;\r
        const looksRemote = (br.remote || []).some(r => r.name === target);\r
        if (looksRemote) {\r
          const remoteShort = target.slice(target.indexOf("/") + 1);\r
          if (localNames.includes(remoteShort)) target = remoteShort;\r
          else {\r
            setBusy(tRc("抓取远程分支 ") + target);\r
            try {\r
              await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + target });\r
              setBanner({ type: "ok", text: tRc("已抓取远程分支 ") + target + tRc(" 最新提交（本地无同名分支，未切换分支）。") });\r
              await refreshAll();\r
            } catch (e) { setBanner({ type: "err", text: tRc("抓取远程分支失败：") + e.message }); }\r
            finally { setBusy(""); }\r
            return;\r
          }\r
        }\r
        if (!localNames.includes(target) && target !== curBr) {\r
          return doPullBranch(target);\r
        }\r
        setBusy(tRc("更新合并分支 ") + target + tRc("（不切换当前分支）"));\r
        try {\r
          const r = await callGit("syncBranch", { branch: target, mode: "merge" });\r
          if (r && r.conflicted) setBanner({ type: "warn", text: tRc("分支 ") + target + tRc(" 与它的远程对应分支 ") + (r.remoteRef || "") + tRc(" 合并时发生冲突，已自动中止该分支合并并保持原样；当前分支 ") + curBr + tRc(" 未切换。") });\r
          else if (r && r.upToDate) setBanner({ type: "ok", text: tRc("分支 ") + target + tRc(" 已是最新（与 ") + (r.remoteRef || "") + tRc(" 一致）") + (r.inCurrent ? tRc("，当前分支工作区无需更新。") : tRc("；当前分支仍为 ") + curBr + "。") });\r
          else setBanner({ type: "ok", text: tRc("分支 ") + target + tRc(" 已与同名远程分支 ") + (r.remoteRef || "") + tRc(" 更新合并成功 ✓") + (r.inCurrent ? tRc("（当前分支工作区已更新）") : tRc("（未切换当前分支 ") + curBr + tRc("，工作区未受影响）")) });\r
          await refreshAll();\r
        } catch (err) {\r
          const msg = String(err && err.message || err);\r
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：该操作需要重启一次 DSH 让最新后端动作生效）") : "";\r
          setBanner({ type: "err", text: tRc("更新合并分支 ") + target + tRc(" 失败：") + msg + needRestart });\r
        } finally { setBusy(""); }\r
      }\r
\r
      async function doSyncAllBranches() {\r
        const ok = await uiConfirm({\r
          title: tRc("更新合并所有本地分支（各自同名远程分支）"),\r
          message: tRc("将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\\n\\n• 各分支独立处理，不会互相合并\\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\\n• 有冲突的分支会自动中止并跳过，其它分支继续\\n\\n确认开始批量更新合并？"),\r
          okText: tRc("开始更新合并"),\r
          cancelText: tRc("取消"),\r
        });\r
        if (!ok) return;\r
        setBusy(tRc("更新合并全部本地分支"));\r
        try {\r
          const r = await callGit("syncAllBranches", { confirm: true });\r
          const lines = (r.results || []).map(x => "• " + x.branch + " [" + (x.status === "merged" ? tRc("已合并") : x.status === "up-to-date" ? tRc("已最新") : x.status === "conflicted" ? tRc("合并冲突已跳过") : x.status === "dirty-skipped" ? tRc("有未提交改动已跳过") : x.status === "no-remote" ? tRc("无远程分支") : tRc("失败")) + "] " + (x.detail || ""));\r
          setBanner({ type: (r.failed || r.conflicted || r.skipped) ? "warn" : "ok", text: tRc("全部同名分支更新合并完成：共 ") + r.total + tRc(" 个，已合并 ") + r.merged + tRc("，已最新 ") + r.upToDate + tRc("，冲突跳过 ") + r.conflicted + tRc("，其它跳过 ") + r.skipped + tRc("，失败 ") + r.failed + "\\n" + lines.join("\\n") });\r
          await refreshAll();\r
        } catch (err) {\r
          const msg = String(err && err.message || err);\r
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：该操作需要重启一次 DSH 让最新后端动作生效）") : "";\r
          setBanner({ type: "err", text: tRc("更新合并全部本地分支失败：") + msg + needRestart });\r
        } finally { setBusy(""); }\r
      }\r
\r
      async function showBranchCommits(bName, baseRef) {\r
        try {\r
          const r = await callGit("branchIncoming", { branch: bName, base: baseRef || "HEAD" });\r
          setIncomingInfo(r);\r
        } catch (e) { setBanner({ type: "err", text: tRc("读取领先提交失败：") + e.message }); }\r
      }\r
\r
      const baseArgs = useCallback(() => {\r
        if (repoMode === "custom") return { repo_path: customRepo };\r
        const ws = (workspaceDir || (effective && effective.workspaceDir) || "").trim();\r
        if (ws) return { repo_id: repoMode, workspace_dir: ws };\r
        const dir = repoMode === "backend" ? (effective && effective.backendDirName) || "data-platform-server" : (effective && effective.frontendDirName) || "data-platform-ui-admin";\r
        return { repo_path: dir };\r
      }, [repoMode, workspaceDir, effective, customRepo]);\r
\r
      async function callGit(action, payload = {}) {\r
        const r = await fetch("/dsh-release-center/api/git", {\r
          method: "POST", headers: { "Content-Type": "application/json", "x-requested-with": "release-center" }, credentials: "same-origin",\r
          body: JSON.stringify({ action, payload: { ...baseArgs(), ...payload } }),\r
        });\r
        const j = await r.json();\r
        if (!j.ok) throw new Error(typeof j.error === "string" ? j.error : JSON.stringify(j.error));\r
        return j.data;\r
      }\r
\r
      const loadGraph = useCallback(async (append = false) => {\r
        const nextSkip = append ? skip + 80 : 0;\r
        const p = { limit: 80, skip: nextSkip };\r
        if (scopeMode === "all") p.all_branches = true;\r
        else if (scopeMode === "branch" && selBranch) p.rev = selBranch;\r
        if (fText.trim()) p.text = fText.trim();\r
        if (fAuthor) p.author = fAuthor;\r
        if (fSince) p.since = fSince;\r
        if (fUntil) p.until = fUntil;\r
        if (fPath.trim()) p.path = fPath.trim();\r
        const res = await callGit("log", p);\r
        setCommits(prev => append ? [...prev, ...res.commits] : res.commits);\r
        setHasMore(!!res.hasMore);\r
        setSkip(nextSkip);\r
      }, [baseArgs, scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath, skip]);\r
\r
      const refreshAll = useCallback(async () => {\r
        setLoading(true);\r
        try {\r
          const [s, b] = await Promise.all([callGit("summary"), callGit("branches")]);\r
          setSum(s);\r
          const remotes = (b.remote || []).map(r => r.name);\r
          const localList = (b.local || []).slice();\r
          await Promise.all(localList.map(async lb => {\r
            let remoteRef = lb.upstream || ("origin/" + lb.name);\r
            if (!lb.upstream) {\r
              const found = remotes.find(r => r === "origin/" + lb.name) || remotes.find(r => r.endsWith("/" + lb.name));\r
              if (found) remoteRef = found;\r
            }\r
            lb.compareRef = remoteRef;\r
            try {\r
              const [lAhead, lBehind] = await Promise.all([\r
                callGit("branchIncoming", { branch: lb.name, base: remoteRef }),\r
                callGit("branchIncoming", { branch: remoteRef, base: lb.name }),\r
              ]);\r
              lb.ahead = lAhead ? (lAhead.count || 0) : 0;\r
              lb.behind = lBehind ? (lBehind.count || 0) : 0;\r
            } catch (_) { lb.ahead = 0; lb.behind = 0; }\r
          }));\r
          b.local = localList;\r
          setBr(b);\r
          if (!selBranch && s.branch) setSelBranch(s.branch);\r
          await loadGraph(false);\r
          setBranchActionRef(null);\r
        } catch (e) {\r
          setBanner({ type: "err", text: tRc("Git 读取失败：") + e.message });\r
        } finally { setLoading(false); }\r
      }, [baseArgs, scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath, skip]);\r
\r
      useEffect(() => { setCommits([]); setSelHash(""); setDetail(null); setPatch(""); setActiveFile(""); refreshAll(); }, [repoMode, customRepo]);\r
      useEffect(() => { const t = setTimeout(() => { loadGraph(false).catch(e => setBanner({ type: "err", text: e.message })); }, 280); return () => clearTimeout(t); }, [scopeMode, selBranch, fText, fAuthor, fSince, fUntil, fPath]);\r
\r
      const authors = useMemo(() => {\r
        const seen = []; for (const c of commits) if (c.author && !seen.includes(c.author)) seen.push(c.author);\r
        return seen;\r
      }, [commits]);\r
\r
      const graphRows = useMemo(() => buildGitRows(commits), [commits]);\r
      const diffLines = useMemo(() => parseDiffLines(patch), [patch]);\r
\r
      async function selectCommit(c) {\r
        setSelHash(c.hash); setFileMeta({ untracked: false, staged: false }); setDiffErr("");\r
        try {\r
          const d = await callGit("commitDetail", { hash: c.hash });\r
          setDetail(d);\r
          if (d.files && d.files.length) {\r
            const fp = d.files[0].path;\r
            setActiveFile(fp);\r
            const df = await callGit("diff", { hash: c.hash, path: fp });\r
            setPatch(df.patch || "");\r
          } else { setActiveFile(""); setPatch(""); }\r
        } catch (e) { setDiffErr(e.message); setDetail(null); }\r
      }\r
\r
      async function openChangeFile(f, groupType) {\r
        setFileMeta({ untracked: groupType === "untracked", staged: groupType === "staged" });\r
        setActiveFile(f.path); setDetail(null); setDiffErr("");\r
        try {\r
          const df = await callGit("diff", { path: f.path, untracked: groupType === "untracked", staged: groupType === "staged" });\r
          setPatch(df.patch || "");\r
        } catch (e) { setDiffErr(e.message); }\r
      }\r
\r
      async function doAction(action, payload = {}, label = "", opts = {}) {\r
        setBusy(label || action);\r
        try {\r
          const r = await callGit(action, payload);\r
          if (r && r.conflicted) {\r
            setBanner({ type: "warn", text: (label || tRc("Git 操作")) + tRc(" 产生了合并冲突，请在「本地变更」中解决冲突后提交，或点击工具栏中止本次操作。") });\r
          } else if (!opts.silent) {\r
            setBanner({ type: "ok", text: (label || tRc("Git 操作完成")) + tRc(" 成功 ✓") + (r && r.output ? "\\n" + String(r.output).slice(0, 800) : "") });\r
          }\r
          await refreshAll();\r
          return r;\r
        } catch (e) {\r
          const msg = String(e.message || e);\r
          const needRestart = /unknown git action|未知 git/.test(msg) ? tRc("（提示：新操作需要重启一次 DSH 使最新后端动作生效）") : "";\r
          setBanner({ type: "err", text: (label || tRc("Git 操作失败")) + "：" + msg + needRestart });\r
          return null;\r
        } finally { setBusy(""); }\r
      }\r
\r
      function openModal(kind, init) {\r
        setMForm(init || {});\r
        if (kind === "stash") callGit("stashList").then(r => setStashList(r.stashes || [])).catch(() => {});\r
        setModal({ kind });\r
      }\r
\r
      async function submitModal() {\r
        if (!modal) return;\r
        const k = modal.kind, f = mForm;\r
        let r = null;\r
        if (k === "newBranch") {\r
          if (!f.name || !f.name.trim()) return setBanner({ type: "warn", text: tRc("请填写分支名") });\r
          if (f.checkoutNow !== false) r = await doAction("checkout", { branch: f.name.trim(), create: true, startPoint: f.startPoint || "", track: !!f.track }, tRc("创建并切换分支"));\r
          else r = await doAction("branchCreate", { name: f.name.trim(), startPoint: f.startPoint || "" }, tRc("创建分支"));\r
        } else if (k === "tag") {\r
          if (!f.name) return setBanner({ type: "warn", text: tRc("请填写标签名") });\r
          r = await doAction("tagCreate", { name: f.name.trim(), message: f.message || "", hash: f.hash || "" }, tRc("创建标签"));\r
        } else if (k === "merge") {\r
          if (!f.branch) return setBanner({ type: "warn", text: tRc("请选择要合入的来源分支") });\r
          r = await doAction("merge", { branch: f.branch, ffOnly: !!f.ffOnly, noFf: !!f.noFf, allow_direction_override: !!f.allowDir }, tRc("合并分支"));\r
        } else if (k === "rebase") {\r
          if (!f.onto) return setBanner({ type: "warn", text: tRc("请填写变基目标分支/基点") });\r
          r = await doAction("rebase", { onto: f.onto.trim() }, tRc("变基 Rebase"));\r
        } else if (k === "renameBranch") {\r
          if (!f.name || !f.name.trim()) return setBanner({ type: "warn", text: tRc("请填写新的分支名称") });\r
          if (f.newName === f.oldName) { setModal(null); return; }\r
          r = await doAction("branchRename", { oldName: f.oldName || "", name: f.name.trim() }, tRc("重命名分支"));\r
        } else if (k === "pullBranch") {\r
          await doPullBranch(f.branch);\r
          r = true;\r
        } else if (k === "push") {\r
          if (await uiConfirm({ title: tRc("推送到远程"), message: tRc("确认推送以下分支到远程？\\n远程仓库：") + (f.remote || "origin") + tRc("\\n本地分支：") + (f.branch || (sum && sum.branch) || tRc("当前分支")) + tRc("\\n目标远程分支：") + (f.dstBranch || f.branch || (sum && sum.branch) || ""), okText: tRc("确认推送") })) {\r
            const spec = (f.dstBranch && f.dstBranch !== f.branch) ? ((f.branch || "") + ":" + f.dstBranch) : (f.branch || "");\r
            r = await doAction("push", { remote: f.remote || "origin", branch: spec, setUpstream: !!f.setUpstream, force: !!f.force, confirm: true }, tRc("推送 Push"));\r
          }\r
        } else if (k === "pull") {\r
          r = await doAction("pull", { mode: f.mode || "ff-only" }, tRc("拉取 Pull"));\r
        } else if (k === "reset") {\r
          if (!f.hash) return;\r
          if (f.mode === "hard" && !(await uiConfirm({ title: tRc("硬重置确认"), message: tRc("硬重置 --hard 会丢弃当前未提交的工作区改动！确认继续？"), danger: true, okText: tRc("继续硬重置") }))) return;\r
          r = await doAction("reset", { hash: f.hash, mode: f.mode || "mixed", confirm: true }, tRc("重置 Reset"));\r
        } else if (k === "cherryPick") {\r
          const hashes = f.hashes || [f.hash];\r
          if (!(await uiConfirm({ title: tRc("Cherry-pick 确认"), message: tRc("确认将 ") + hashes.length + tRc(" 个提交优选到当前分支（") + (sum && sum.branch || "") + tRc("）？\\n注意：请遵守团队分支合并规范。"), okText: tRc("确认优选") }))) return;\r
          r = await doAction("cherryPick", { hashes, confirm: true, allow_branch_rule: !!f.allowRule, from_test_branch: !!f.fromTest }, tRc("优选 Cherry-pick"));\r
        } else if (k === "revert") {\r
          if (!(await uiConfirm({ title: tRc("Revert 回退确认"), message: tRc("确认生成反向提交以回退 ") + String(f.hash).slice(0, 8) + "？", okText: tRc("确认回退") }))) return;\r
          r = await doAction("revert", { hash: f.hash }, tRc("回退 Revert"));\r
        }\r
        if (r || (["push", "reset", "cherryPick", "revert", "renameBranch"].includes(k) && !r)) {\r
          if (r || (k !== "push" && k !== "pullBranch")) setModal(null);\r
        }\r
      }\r
\r
      async function doCommit() {\r
        const paths = Object.keys(selPaths).filter(p => selPaths[p]);\r
        if (!msg.trim()) { setBanner({ type: "warn", text: tRc("请填写提交说明") }); return; }\r
        const curBr = sum ? sum.branch : "";\r
        let allowRule = false;\r
        if (curBr === "feat-integration-test") {\r
          allowRule = await uiConfirm({ title: tRc("测试集成分支提交确认"), message: tRc("当前在测试集成分支 feat-integration-test（按团队分支规范禁止直接提交）。确认这是你明确要求的临时提交吗？"), danger: true, okText: tRc("确认临时提交") });\r
          if (!allowRule) return;\r
        }\r
        const payload = { message: msg, paths, amend, push: commitPush, allow_branch_rule: allowRule };\r
        if (commitPush) {\r
          if (!(await uiConfirm({ title: tRc("提交并推送确认"), message: tRc("确认提交后立即推送分支 ") + curBr + tRc(" 到远程？"), okText: tRc("提交并推送") }))) return;\r
          payload.confirm = true;\r
        }\r
        const r = await doAction("commit", payload, commitPush ? tRc("提交并推送") : tRc("提交"));\r
        if (r) { setMsg(""); setAmend(false); setCommitPush(false); setSelPaths({}); }\r
      }\r
\r
      async function openChanges() {\r
        try { const s = await callGit("summary"); setSum(s); setSelPaths({}); } catch (e) { setBanner({ type: "err", text: e.message }); }\r
        setDrawerOpen(true);\r
      }\r
\r
      const allChangeCount = sum ? (sum.changes.staged.length + sum.changes.unstaged.length + sum.changes.untracked.length + sum.changes.conflicted.length) : 0;\r
\r
      function renderBranchGroup(list, kind) {\r
        const tf = treeFilter.trim().toLowerCase();\r
        const rows = list.filter(b => !tf || b.name.toLowerCase().includes(tf));\r
        const groups = new Map();\r
        for (const b of rows) {\r
          const parts = b.name.split("/");\r
          const prefix = parts.length > 1 ? parts[0] : (kind === "remote" ? "origin" : tRc("(顶层)"));\r
          if (!groups.has(prefix)) groups.set(prefix, []);\r
          groups.get(prefix).push(b);\r
        }\r
        const keys = [...groups.keys()].sort();\r
        const out = [];\r
        for (const gk of keys) {\r
          const items = groups.get(gk);\r
          if (items.length >= 4) out.push(h("div", { key: kind + gk, className: "rc-git-tree-group" }, gk + " (" + items.length + ")"));\r
          for (const b of items) {\r
            const isLocal = kind === "local";\r
            const activeInTree = branchActionRef && branchActionRef.kind === kind && branchActionRef.name === b.name;\r
            const isCur = isLocal && (b.head || b.name === (sum && sum.branch));\r
            out.push(h("div", {\r
              key: kind + b.name, className: "rc-git-tree-row" + (activeInTree ? " rc-git-tree-row-on" : ""),\r
              title: b.name + (b.shortHash ? " · " + b.shortHash : "") + (b.subject ? "\\n" + b.subject : "") + tRc("\\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单"),\r
              onClick: () => { setSelBranch(b.name); setScopeMode("branch"); setBranchActionRef({ ...b, kind }); if (kind !== "tag") doSyncBranch(b.name); },\r
              onContextMenu: e => openBranchMenu(e, kind, b),\r
            },\r
              h("div", { className: "rc-git-row-label" },\r
                h(Icon, { name: kind === "tag" ? "star" : "branch", size: 12 }),\r
                h("span", { className: "rc-git-row-name" }, b.name),\r
                isCur ? h("span", { className: "rc-git-cur-dot", title: tRc("当前检出分支") }, "●") : null\r
              ),\r
              h("div", { className: "rc-git-row-right" },\r
                (b.ahead || b.behind) && kind !== "tag" ? h("div", { className: "rc-git-ab rc-git-ab-inline" },\r
                  b.ahead ? h("span", { style: { color: "var(--dsw-alias-state-success-primary)", fontSize: 11 }, title: tRc("该分支领先远程对应分支 ") + (b.compareRef || "") + " " + b.ahead + tRc(" 个提交（未推送）") }, "↑" + b.ahead) : null,\r
                  b.behind ? h("button", { onClick: e => { e.stopPropagation(); doSyncBranch(b.name); }, style: { background: "none", border: "none", padding: 0, cursor: "pointer", fontSize: 11, fontWeight: 650, color: "var(--dsw-alias-state-warn-label, #d67d00)" }, title: tRc("该分支落后远程对应分支 ") + (b.compareRef || "") + " " + b.behind + tRc(" 个提交，点击直接更新此分支（不切换分支）") }, "↓" + b.behind) : null\r
                ) : null,\r
                h("div", { className: "rc-git-row-quick", onClick: e => e.stopPropagation() },\r
                  kind === "tag" ? null : h("button", { className: "rc-git-quick-btn", title: tRc("更新合并此分支与同名远程分支（不切换当前分支）"), onClick: () => doSyncBranch(b.name) }, h(Icon, { name: "refresh", size: 12 })),\r
                  kind === "local" && !isCur ? h("button", { className: "rc-git-quick-btn", title: tRc("推送此分支到远程 origin"), onClick: () => openModal("push", { remote: "origin", branch: b.name, dstBranch: b.name, setUpstream: true, force: false }) }, h(Icon, { name: "rocket", size: 12 })) : null,\r
                  kind === "local" && isCur ? h("button", { className: "rc-git-quick-btn", title: tRc("推送当前分支到远程"), onClick: () => openModal("push", { remote: "origin", branch: b.name, dstBranch: b.name, setUpstream: false, force: false }) }, h(Icon, { name: "rocket", size: 12 })) : null,\r
                  h("button", { className: "rc-git-quick-btn", title: tRc("更多操作（同右键菜单）"), onClick: e => openBranchMenu({ ...e, preventDefault: () => {}, stopPropagation: () => {} }, kind, b) }, h("span", { style: { fontSize: 13, lineHeight: 1, fontWeight: 700 } }, "⋯"))\r
                )\r
              )\r
            ));\r
          }\r
        }\r
        if (!rows.length) out.push(h("div", { key: kind + "empty", style: { padding: "6px 12px", fontSize: 11.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("无匹配分支")));\r
        return out;\r
      }\r
\r
      async function openBranchCheckout(b) {\r
        if (await uiConfirm({ title: tRc("切换分支"), message: tRc("确认切换到分支 ") + b.name + "？", okText: tRc("切换") })) doAction("checkout", { branch: b.name }, tRc("切换分支"));\r
      }\r
      return h("div", { className: "rc-git-shell" },\r
        h("div", { className: "rc-git-toolbar" },\r
          h("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" } },\r
            h("div", { className: "rc-git-repos" },\r
              [["backend", tRc("后端仓库")], ["frontend", tRc("前端仓库")], ["custom", tRc("指定目录")]].map(([k, label]) =>\r
                h("button", { key: k, className: "rc-git-repo-btn" + (repoMode === k ? " rc-git-repo-btn-on" : ""), onClick: () => setRepoMode(k) }, h(Icon, { name: k === "backend" ? "server" : (k === "frontend" ? "layers" : "folder"), size: 13 }), label)\r
              )\r
            ),\r
            repoMode === "custom" && h("div", { style: { display: "flex", gap: 6 } },\r
              h("input", { className: "rc-git-input", style: { width: 260 }, value: customDraft, placeholder: tRc("输入本地 Git 仓库绝对路径"), onChange: e => setCustomDraft(e.target.value) }),\r
              h("button", { className: "rc-git-op-btn", onClick: () => customDraft.trim() && setCustomRepo(customDraft.trim()) }, tRc("打开"))\r
            ),\r
            sum && h("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "4px 10px", borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", fontSize: 12, flexWrap: "wrap" } },\r
              h(Icon, { name: "branch", size: 14 }),\r
              h("span", { style: { fontWeight: 650, color: "var(--dsw-alias-brand-primary)" } }, sum.branch),\r
              sum.upstream && h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-secondary)" } }, tRc("跟踪 ") + sum.upstream),\r
              h("div", { className: "rc-git-ab" },\r
                h("span", { title: tRc("本地领先远程") }, "↑" + (sum.ahead || 0)),\r
                h("span", { title: tRc("本地落后远程") }, "↓" + (sum.behind || 0))\r
              ),\r
              sum.operation && h("span", { className: "rc-git-tagpill", style: { background: "color-mix(in srgb, var(--dsw-alias-state-error-primary) 18%, transparent)", color: "var(--dsw-alias-state-error-primary)" } }, tRc("进行中: ") + sum.operation)\r
            )\r
          ),\r
          h("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" } },\r
            sum && sum.operation === "merge" && h("button", { className: "rc-git-op-btn rc-git-op-danger", onClick: async () => { if (await uiConfirm({ title: tRc("中止合并"), message: tRc("确认中止当前正在进行的 Merge？"), danger: true, okText: tRc("中止合并") })) doAction("mergeAbort", {}, tRc("中止合并")); } }, tRc("中止合并")),\r
            sum && sum.operation === "rebase" && h("button", { className: "rc-git-op-btn rc-git-op-danger", onClick: async () => { if (await uiConfirm({ title: tRc("中止变基"), message: tRc("确认中止当前正在进行的 Rebase？"), danger: true, okText: tRc("中止变基") })) doAction("rebaseAbort", {}, tRc("中止变基")); } }, tRc("中止变基")),\r
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => doAction("fetch", {}, tRc("抓取 Fetch")) }, h(Icon, { name: "refresh", size: 13 }), tRc("抓取")),\r
            h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", title: tRc("把仓库所有本地分支分别与它同名的远程分支(origin/分支名)更新并合并（各自独立，不切换当前分支）"), onClick: doSyncAllBranches }, h(Icon, { name: "refresh", size: 13 }), tRc("更新合并")),\r
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => openModal("pull", { mode: "ff-only" }) }, tRc("拉取")),\r
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => openModal("push", { remote: "origin", branch: sum && sum.branch || "" }) }, h(Icon, { name: "rocket", size: 13 }), tRc("推送")),\r
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("newBranch", { name: "", startPoint: sum && sum.branch || "HEAD", checkoutNow: true, track: false }) }, h(Icon, { name: "branch", size: 13 }), tRc("新分支")),\r
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("merge", { branch: "", ffOnly: false, noFf: false, allowDir: false }) }, tRc("合并")),\r
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("rebase", { onto: "origin/main-dev" }) }, tRc("变基")),\r
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("tag", { name: "", message: "", hash: selHash || "" }) }, h(Icon, { name: "star", size: 12 }), tRc("标签")),\r
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("stash", { message: "", includeUntracked: true }) }, tRc("贮藏") + (sum && sum.stashCount ? "(" + sum.stashCount + ")" : "")),\r
            h("button", { className: "rc-git-op-btn", style: allChangeCount ? { borderColor: "var(--dsw-alias-brand-primary)", color: "var(--dsw-alias-brand-primary)", fontWeight: 650 } : null, onClick: openChanges },\r
              h(Icon, { name: "package", size: 13 }), tRc("本地变更") + (allChangeCount ? " (" + allChangeCount + ")" : "")),\r
            h("button", { className: "rc-git-op-btn", onClick: refreshAll, disabled: loading, title: tRc("刷新") }, h("span", { className: loading ? "rc-spin" : "" }, h(Icon, { name: "refresh", size: 13 })))\r
          )\r
        ),\r
\r
        sum && sum.policyNote && h("div", { style: { padding: "7px 12px", borderRadius: 8, background: T.warnBg, color: "var(--dsw-alias-label-primary)", fontSize: 11.5, display: "flex", gap: 8, alignItems: "center", flexShrink: 0 } },\r
          h(Icon, { name: "shield", size: 14 }), h("span", null, tRc("仓库规范提示：") + sum.policyNote)\r
        ),\r
\r
        busy && h("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 8, background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base))", color: "var(--dsw-alias-label-primary)", fontSize: 12, fontWeight: 600 } }, h("span", { className: "rc-spin" }, "⟳"), tRc("正在执行：") + busy + tRc("（如远程推送/拉取涉及网络传输，请稍候…）")),\r
        h("div", { className: "rc-git-main" },\r
          h("div", { className: "rc-git-col" },\r
            h("div", { className: "rc-git-col-head" }, h("span", null, tRc("分支与标签")), h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", fontWeight: 400 } }, (br.local || []).length + tRc(" 本地"))),\r
            h("div", { style: { padding: "7px 9px 3px" } }, h("input", { className: "rc-git-input", placeholder: tRc("搜索分支/标签…"), value: treeFilter, onChange: e => setTreeFilter(e.target.value) })),\r
            h("div", { className: "rc-git-scroll", style: { flex: 1 } },\r
              [["local", tRc("本地分支 ") + (br.local || []).length], ["remote", tRc("远程分支 ") + (br.remote || []).length], ["tags", tRc("标签 ") + (br.tags || []).length]].map(([k, label]) =>\r
                h(React.Fragment, { key: k },\r
                  h("div", { className: "rc-git-tree-sec", onClick: () => setOpenSecs(s => ({ ...s, [k]: !s[k] })) }, h("span", { style: { display: "flex", alignItems: "center", gap: 5 } }, h(Icon, { name: "chevron", size: 11 }), label)),\r
                  openSecs[k] && renderBranchGroup(k === "tags" ? (br.tags || []) : (br[k] || []), k)\r
                )\r
              )\r
            ),\r
            branchActionRef && h("div", { className: "rc-git-branch-detail" },\r
              h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 } },\r
                h("span", { style: { fontSize: 11.5, fontWeight: 650, color: "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, title: branchActionRef.name }, branchActionRef.name),\r
                h("button", { style: { background: "none", border: "none", color: "var(--dsw-alias-label-tertiary)", cursor: "pointer", fontSize: 13, padding: 0 }, onClick: () => setBranchActionRef(null) }, "✕")\r
              ),\r
              h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-secondary)", marginTop: 3 } },\r
                (branchActionRef.kind === "local" ? tRc("本地分支") : branchActionRef.kind === "remote" ? tRc("远程分支") : tRc("标签")) + (branchActionRef.shortHash ? " · " + branchActionRef.shortHash : ""),\r
                (branchActionRef.ahead || branchActionRef.behind) ? " · ↑" + (branchActionRef.ahead || 0) + " ↓" + (branchActionRef.behind || 0) : ""\r
              ),\r
              h("div", { className: "rc-git-detail-actions" },\r
                branchActionRef.kind === "local" && !(branchActionRef.head || branchActionRef.name === (sum && sum.branch)) && h("button", { className: "rc-git-op-btn", onClick: () => openBranchCheckout(branchActionRef) }, tRc("检出")),\r
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("更新合并此分支与同名远程分支（不切换当前分支）"), onClick: () => doSyncBranch(branchActionRef.name) }, tRc("拉取更新")),\r
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("推送此分支到远程"), onClick: () => openModal("push", { remote: "origin", branch: branchActionRef.kind === "local" ? branchActionRef.name : (sum && sum.branch || branchActionRef.name.replace(/^[^/]+\\//, "")), dstBranch: branchActionRef.name.replace(/^[^/]+\\//, ""), setUpstream: true, force: false }) }, tRc("推送")),\r
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: tRc("合并此分支到当前分支"), onClick: () => openModal("merge", { branch: branchActionRef.name, ffOnly: false, noFf: false, allowDir: false }) }, tRc("合并")),\r
                h("button", { className: "rc-git-op-btn rc-git-more-menu-btn", title: tRc("更多分支操作（重命名、变基、删除、删除远程分支等）"), onClick: e => {\r
                  const r = e.currentTarget.getBoundingClientRect();\r
                  openBranchMenu({ clientX: r.right - 250, clientY: r.bottom + 4, preventDefault: () => {}, stopPropagation: () => {} }, branchActionRef.kind, branchActionRef);\r
                } }, tRc("更多操作 ⋯"))\r
              )\r
            )\r
          ),\r
\r
          h("div", { className: "rc-git-col rc-git-col-log" },\r
            h("div", { className: "rc-git-filter" },\r
              h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 } },\r
                h("div", { style: { display: "flex", alignItems: "center", gap: 6 } },\r
                  h("span", { style: { fontSize: 12, fontWeight: 650 } }, tRc("提交历史")),\r
                  h("select", { className: "rc-git-input", style: { width: "auto", maxWidth: 210, padding: "4px 8px" }, value: scopeMode, onChange: e => setScopeMode(e.target.value) },\r
                    h("option", { value: "current" }, tRc("当前 HEAD")),\r
                    h("option", { value: "branch" }, tRc("选中分支：") + (selBranch || tRc("未选"))),\r
                    h("option", { value: "all" }, tRc("全部本地与远程分支"))\r
                  )\r
                ),\r
                (fText || fAuthor || fSince || fUntil || fPath) && h("button", { className: "rc-git-op-btn", style: { padding: "3px 8px", fontSize: 11 }, onClick: () => { setFText(""); setFAuthor(""); setFSince(""); setFUntil(""); setFPath(""); } }, tRc("清除筛选"))\r
              ),\r
              h("div", { className: "rc-git-frow" },\r
                h("input", { className: "rc-git-input", placeholder: tRc("文本 / 提交号 / 分支标签筛选…"), value: fText, onChange: e => setFText(e.target.value) }),\r
                h("select", { className: "rc-git-input", value: fAuthor, onChange: e => setFAuthor(e.target.value) }, h("option", { value: "" }, tRc("全部作者")), authors.map(a => h("option", { key: a, value: a }, a)))\r
              ),\r
              h("div", { className: "rc-git-frow" },\r
                h("select", { className: "rc-git-input", value: fSince.indexOf("ago") !== -1 || fSince === "" ? fSince : "custom", onChange: e => { const v = e.target.value; if (v === "custom") return; setFSince(v === "all" ? "" : v); } },\r
                  h("option", { value: "all" }, tRc("日期：不限")),\r
                  h("option", { value: "1.week.ago" }, tRc("近 1 周")),\r
                  h("option", { value: "1.month.ago" }, tRc("近 1 个月")),\r
                  h("option", { value: "3.months.ago" }, tRc("近 3 个月")),\r
                  h("option", { value: "custom" }, tRc("自定义起始日 →"))\r
                ),\r
                h("input", { className: "rc-git-input", type: "date", value: /^\\d{4}-\\d{2}-\\d{2}/.test(fSince) ? fSince.slice(0, 10) : "", onChange: e => setFSince(e.target.value ? e.target.value + " 00:00:00" : "") })\r
              ),\r
              h("input", { className: "rc-git-input", placeholder: tRc("按文件路径筛选（仓库内相对路径）"), value: fPath, onChange: e => setFPath(e.target.value) })\r
            ),\r
            h("div", { className: "rc-git-scroll", style: { flex: 1 } },\r
              commits.length === 0 && h("div", { style: { padding: 22, textAlign: "center", color: "var(--dsw-alias-label-tertiary)", fontSize: 12 } }, loading ? tRc("正在读取提交历史…") : tRc("没有符合筛选条件的提交")),\r
              graphRows.map(row => {\r
                const c = row.commit;\r
                const isSel = c.hash === selHash;\r
                return h("div", { key: c.hash, className: "rc-git-log-row" + (isSel ? " rc-git-log-row-on" : ""), onClick: () => selectCommit(c), onContextMenu: e => { selectCommit(c); openCommitMenu(e, c); } },\r
                  h(GitGraphCell, { row }),\r
                  h("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "4px 8px 4px 4px" } },\r
                    h("div", { style: { display: "flex", alignItems: "center", gap: 4, minWidth: 0 } },\r
                      (c.refs || []).slice(0, 3).map(r => h("span", { key: r, className: "rc-git-tagpill", style: refBadgeStyle(r), title: r }, r.replace("tag: ", "tag "))),\r
                      h("span", { style: { fontSize: 12, fontWeight: isSel ? 650 : 500, color: "var(--dsw-alias-label-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, title: c.subject }, c.subject)\r
                    ),\r
                    h("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 10.5, color: "var(--dsw-alias-label-secondary)", marginTop: 2 } },\r
                      h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, c.author),\r
                      h("span", { style: { fontFamily: "monospace", marginLeft: 8 } }, fmtDateShort(c.date) + " · " + c.shortHash)\r
                    )\r
                  )\r
                );\r
              }),\r
              hasMore && h("div", { style: { padding: 10, textAlign: "center" } }, h("button", { className: "rc-git-op-btn", disabled: loading, onClick: () => loadGraph(true) }, tRc("加载更早提交…")))\r
            )\r
          ),\r
\r
          h("div", { className: "rc-git-col rc-git-col-diff" },\r
            h("div", { className: "rc-git-col-head" },\r
              h("span", null, detail ? tRc("提交详情与逐文件 Diff") : (activeFile ? tRc("文件 Diff") : tRc("提交详情与逐文件 Diff"))),\r
              selHash && h("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" } },\r
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("cherryPick", { hashes: [selHash] }) }, tRc("优选")),\r
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("revert", { hash: selHash }) }, tRc("回退")),\r
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("reset", { hash: selHash, mode: "mixed" }) }, tRc("重置")),\r
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("tag", { name: "", message: "", hash: selHash }) }, tRc("打标签"))\r
              )\r
            ),\r
            detail && h("div", { className: "rc-git-meta rc-git-scroll" },\r
              h("div", { style: { fontWeight: 650, fontSize: 12.5, color: "var(--dsw-alias-label-primary)", marginBottom: 4 } }, detail.subject),\r
              h("div", { style: { color: "var(--dsw-alias-label-secondary)", fontSize: 11.5 } }, detail.author + " <" + detail.email + "> · " + fmtDateShort(detail.date)),\r
              h("div", { style: { display: "flex", gap: 5, flexWrap: "wrap", marginTop: 4, alignItems: "center" } },\r
                h("span", { className: "rc-git-tagpill", style: { background: "var(--dsw-alias-bg-layer-2)", fontFamily: "monospace" } }, detail.shortHash),\r
                (detail.refs || []).map(r => h("span", { key: r, className: "rc-git-tagpill", style: refBadgeStyle(r) }, r)),\r
                (detail.parents || []).length > 0 && h("span", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-tertiary)" } }, tRc("父 ") + (detail.parents || []).map(p => p.slice(0, 8)).join(", "))\r
              ),\r
              detail.body && h("div", { style: { marginTop: 5, fontSize: 11.5, whiteSpace: "pre-wrap", color: "var(--dsw-alias-label-secondary)" } }, detail.body)\r
            ),\r
            (detail && detail.files && detail.files.length > 0) ? h("div", { className: "rc-git-files rc-git-scroll" },\r
              detail.files.map(f => h("div", { key: f.path, className: "rc-git-file-row" + (activeFile === f.path ? " rc-git-file-on" : ""), onClick: async () => {\r
                setActiveFile(f.path); setDiffErr("");\r
                try { const df = await callGit("diff", { hash: detail.hash, path: f.path }); setPatch(df.patch || ""); } catch (e) { setDiffErr(e.message); }\r
              } },\r
                h("span", { style: { fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, title: f.path }, f.path),\r
                h("span", { style: { fontFamily: "monospace", flexShrink: 0 } }, f.binary ? "BIN" : h(React.Fragment, null, h("span", { style: { color: "var(--dsw-alias-state-success-primary)" } }, "+" + f.additions), h("span", { style: { color: "var(--dsw-alias-state-error-primary)", marginLeft: 4 } }, "-" + f.deletions)))\r
              ))\r
            ) : (!detail && activeFile ? h("div", { style: { padding: "8px 10px", borderBottom: "1px solid var(--dsw-alias-border-l2)", fontSize: 11.5, display: "flex", justifyContent: "space-between", alignItems: "center" } }, h("span", { style: { fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, activeFile), h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => { setActiveFile(""); setPatch(""); } }, tRc("关闭"))) : h("div", { style: { padding: "12px 12px", fontSize: 12, color: "var(--dsw-alias-label-tertiary)", borderBottom: "1px solid var(--dsw-alias-border-l2)" } }, tRc("点击左侧任意提交查看逐文件行级 Diff；或点击顶部「本地变更」查看未提交修改。"))),\r
            h("div", { className: "rc-git-diffbox rc-git-scroll" },\r
              diffErr ? h("div", { style: { padding: 12, color: "var(--dsw-alias-state-error-primary)", fontFamily: "inherit" } }, diffErr) :\r
              diffLines.length === 0 ? h("div", { style: { padding: 14, color: "var(--dsw-alias-label-tertiary)", fontFamily: "inherit", fontSize: 12 } }, activeFile ? tRc("该文件无文本补丁内容（可能是二进制或无变更）。") : "") :\r
              diffLines.map((ln, idx) => {\r
                if (ln.type === "meta") return null;\r
                const cls = ln.type === "hunk" ? "rc-git-hunk" : ln.type === "add" ? "rc-git-add" : ln.type === "del" ? "rc-git-del" : "";\r
                const sign = ln.type === "add" ? "+" : ln.type === "del" ? "-" : " ";\r
                return h("div", { key: idx, className: ("rc-git-diffline " + cls).trim() },\r
                  h("span", { className: "rc-git-ln" }, ln.o), h("span", { className: "rc-git-ln" }, ln.n),\r
                  h("span", { className: "rc-git-dtext" }, ln.type === "hunk" ? ln.text : sign + " " + ln.text)\r
                );\r
              })\r
            )\r
          )\r
        ),\r
\r
        drawerOpen && h(React.Fragment, null,\r
          h("div", { className: "rc-git-mask", onClick: () => setDrawerOpen(false), style: { zIndex: 899 } }),\r
          h("div", { className: "rc-git-drawer" },\r
            h("div", { className: "rc-git-toolbar", style: { borderRadius: 0 } },\r
              h("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, h("span", { style: { fontWeight: 700, fontSize: 14 } }, tRc("本地变更与提交")), sum && h("span", { className: "rc-git-tagpill", style: { background: "var(--dsw-alias-bg-layer-2)" } }, sum.branch)),\r
              h("div", { style: { display: "flex", gap: 6 } },\r
                h("button", { className: "rc-git-op-btn", onClick: async () => { const s = await callGit("summary"); setSum(s); } }, tRc("刷新")),\r
                h("button", { className: "rc-git-op-btn", onClick: () => setDrawerOpen(false) }, h(Icon, { name: "x", size: 14 }))\r
              )\r
            ),\r
            h("div", { style: { flex: 1, overflow: "hidden", display: "grid", gridTemplateColumns: "1.05fr 1fr", minHeight: 0 } },\r
              h("div", { className: "rc-git-scroll", style: { padding: 12, borderRight: "1px solid var(--dsw-alias-border-l2)", overflowY: "auto" } },\r
                allChangeCount === 0 && h("div", { style: { padding: 20, fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("工作区很干净，没有未提交的文件改动。")),\r
                [["conflicted", tRc("冲突文件（需先解决）")], ["staged", tRc("已暂存更改 (Staged)")], ["unstaged", tRc("未暂存更改 (Unstaged)")], ["untracked", tRc("未跟踪文件 (Untracked)")]].map(([gk, title]) => {\r
                  const list = (sum && sum.changes && sum.changes[gk]) || [];\r
                  if (!list.length) return null;\r
                  return h("div", { key: gk, style: { marginBottom: 14 } },\r
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 4 } },\r
                      h("span", { style: { fontSize: 12, fontWeight: 650 } }, title + " (" + list.length + ")"),\r
                      h("div", { style: { display: "flex", gap: 4 } },\r
                        gk !== "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => doAction("stage", { paths: list.map(f => f.path) }, tRc("暂存文件")) }, tRc("暂存全部")),\r
                        gk === "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => doAction("unstage", { paths: list.map(f => f.path) }, tRc("取消暂存")) }, tRc("全部取消暂存")),\r
                        (gk === "unstaged" || gk === "untracked") && h("button", { className: "rc-git-op-btn rc-git-op-danger", style: { fontSize: 11, padding: "2px 6px" }, onClick: async () => { if (await uiConfirm({ title: tRc("丢弃本地改动"), message: tRc("确认丢弃所选分组的文件改动？此操作不可恢复！"), danger: true, okText: tRc("丢弃改动") })) doAction("discard", { paths: list.map(f => f.path), untracked: gk === "untracked", confirm: true }, tRc("丢弃改动")); } }, tRc("丢弃"))\r
                      )\r
                    ),\r
                    list.map(f => h("div", { key: gk + f.path, style: { display: "flex", alignItems: "center", gap: 6, padding: "5px 6px", borderRadius: 6, background: "transparent" } },\r
                      h("input", { type: "checkbox", checked: !!selPaths[f.path], onChange: e => setSelPaths(s => ({ ...s, [f.path]: e.target.checked })) }),\r
                      h("span", { className: "rc-git-tagpill", style: { minWidth: 22, justifyContent: "center", background: "var(--dsw-alias-bg-layer-2)", fontFamily: "monospace" } }, (f.index || " ").trim() || (f.worktree || " ").trim()),\r
                      h("span", { style: { flex: 1, fontSize: 11.5, fontFamily: "monospace", cursor: "pointer", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, onClick: () => openChangeFile(f, gk), title: f.path + tRc("（点击查看行级 diff）") }, f.path),\r
                      h("span", { style: { fontSize: 10.5, fontFamily: "monospace", flexShrink: 0 } }, h("span", { style: { color: "var(--dsw-alias-state-success-primary)" } }, "+" + (f.additions || 0)), " ", h("span", { style: { color: "var(--dsw-alias-state-error-primary)" } }, "-" + (f.deletions || 0))),\r
                      gk !== "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 10, padding: "1px 5px" }, onClick: () => doAction("stage", { paths: [f.path] }, tRc("暂存")) }, tRc("暂存")),\r
                      gk === "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 10, padding: "1px 5px" }, onClick: () => doAction("unstage", { paths: [f.path] }, tRc("取消暂存")) }, tRc("取消"))\r
                    ))\r
                  );\r
                })\r
              ),\r
              h("div", { style: { display: "flex", flexDirection: "column", minHeight: 0 } },\r
                h("div", { className: "rc-git-diffbox rc-git-scroll" },\r
                  diffLines.length === 0 ? h("div", { style: { padding: 14, fontFamily: "inherit", fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("点击左侧文件名预览行级 Diff；勾选文件后可只提交勾选部分（留空则提交已暂存文件）。")) :\r
                  diffLines.map((ln, idx) => {\r
                    if (ln.type === "meta") return null;\r
                    const cls = ln.type === "hunk" ? "rc-git-hunk" : ln.type === "add" ? "rc-git-add" : ln.type === "del" ? "rc-git-del" : "";\r
                    const sign = ln.type === "add" ? "+" : ln.type === "del" ? "-" : " ";\r
                    return h("div", { key: idx, className: ("rc-git-diffline " + cls).trim() }, h("span", { className: "rc-git-ln" }, ln.o), h("span", { className: "rc-git-ln" }, ln.n), h("span", { className: "rc-git-dtext" }, ln.type === "hunk" ? ln.text : sign + " " + ln.text));\r
                  })\r
                ),\r
                h("div", { style: { borderTop: "1px solid var(--dsw-alias-border-l2)", padding: 12, background: "var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))" } },\r
                  h("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 } }, tRc("提交说明（Git Hooks 正常执行，不会绕过 check-merge-loss）")),\r
                  h("textarea", { className: "rc-git-input", rows: 3, placeholder: tRc("例如：fix(app-module): 修复某业务逻辑"), value: msg, onChange: e => setMsg(e.target.value), style: { resize: "vertical" } }),\r
                  h("div", { style: { display: "flex", gap: 12, marginTop: 8, fontSize: 11.5, flexWrap: "wrap" } },\r
                    h("label", { style: { display: "flex", gap: 5, alignItems: "center", cursor: "pointer" } }, h("input", { type: "checkbox", checked: amend, onChange: e => setAmend(e.target.checked) }), tRc("--amend 修订上次提交")),\r
                    h("label", { style: { display: "flex", gap: 5, alignItems: "center", cursor: "pointer" } }, h("input", { type: "checkbox", checked: commitPush, onChange: e => setCommitPush(e.target.checked) }), tRc("提交后推送到远程"))\r
                  ),\r
                  h("div", { style: { display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" } },\r
                    h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", onClick: doCommit }, h(Icon, { name: "check", size: 13 }), tRc("提交")),\r
                    h("button", { className: "rc-git-op-btn", onClick: () => { const paths = Object.keys(selPaths).filter(p => selPaths[p]); if (!paths.length) return setBanner({ type: "warn", text: tRc("请先勾选文件") }); doAction("stage", { paths }, tRc("暂存勾选")); } }, tRc("暂存勾选")),\r
                    h("button", { className: "rc-git-op-btn", onClick: () => { const paths = Object.keys(selPaths).filter(p => selPaths[p]); if (!paths.length) return setBanner({ type: "warn", text: tRc("请先勾选文件") }); doAction("unstage", { paths }, tRc("取消暂存")); } }, tRc("取消暂存"))\r
                  )\r
                )\r
              )\r
            )\r
          )\r
        ),\r
\r
        modal && h("div", { className: "rc-git-mask", onClick: e => { if (e.target === e.currentTarget) setModal(null); } },\r
          h("div", { className: "rc-git-modal" },\r
            h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } },\r
              h("h3", { style: { margin: 0, fontSize: 15, color: "var(--dsw-alias-label-primary)" } },\r
                ({ newBranch: tRc("新建 / 检出分支"), tag: tRc("创建 Git 标签"), merge: tRc("合并分支 (Merge)"), rebase: tRc("变基 (Rebase)"), push: tRc("推送到远程 (Push)"), pull: tRc("拉取更新 (Pull)"), reset: tRc("重置分支 (Reset)"), cherryPick: tRc("优选提交 (Cherry-pick)"), revert: tRc("反向回退 (Revert)"), stash: tRc("贮藏管理 (Stash)"), renameBranch: tRc("重命名分支 (Rename)") })[modal.kind] || modal.kind\r
              ),\r
              h("button", { className: "rc-git-op-btn", onClick: () => setModal(null) }, h(Icon, { name: "x", size: 13 }))\r
            ),\r
            h("div", { style: { display: "flex", flexDirection: "column", gap: 11 } },\r
              modal.kind === "newBranch" && h(React.Fragment, null,\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("新分支名称")), h("input", { className: "rc-git-input", placeholder: tRc("如 feat/my-feature"), value: mForm.name || "", onChange: e => setMForm({ ...mForm, name: e.target.value }) })),\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("起点分支 / 提交（Start point）")), h("input", { className: "rc-git-input", value: mForm.startPoint || "", onChange: e => setMForm({ ...mForm, startPoint: e.target.value }) })),\r
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: mForm.checkoutNow !== false, onChange: e => setMForm({ ...mForm, checkoutNow: e.target.checked }) }), tRc("创建后立即切换")),\r
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.track, onChange: e => setMForm({ ...mForm, track: e.target.checked }) }), tRc("跟踪远程上游 (--track)"))\r
              ),\r
              modal.kind === "renameBranch" && h("div", null,\r
                h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("原分支名")), h("input", { className: "rc-git-input", value: mForm.oldName || "", readOnly: true }),\r
                h("div", { style: { fontSize: 12, margin: "10px 0 4px" } }, tRc("新分支名称")), h("input", { className: "rc-git-input", value: mForm.name || "", autoFocus: true, placeholder: tRc("输入新分支名"), onChange: e => setMForm({ ...mForm, name: e.target.value }) })\r
              ),\r
              modal.kind === "tag" && h(React.Fragment, null,\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("标签名称")), h("input", { className: "rc-git-input", placeholder: tRc("如 v1.0.0"), value: mForm.name || "", onChange: e => setMForm({ ...mForm, name: e.target.value }) })),\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("目标提交（留空为 HEAD）")), h("input", { className: "rc-git-input", value: mForm.hash || "", onChange: e => setMForm({ ...mForm, hash: e.target.value }) })),\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("附注信息（填写则创建带注释标签 -a）")), h("input", { className: "rc-git-input", value: mForm.message || "", onChange: e => setMForm({ ...mForm, message: e.target.value }) }))\r
              ),\r
              modal.kind === "merge" && h(React.Fragment, null,\r
                h("div", { style: { padding: 9, borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", fontSize: 12 } }, tRc("将来源分支合入当前分支："), h("b", null, sum && sum.branch)),\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("来源分支（本地或远程，如 main-dev）")),\r
                  h("input", { className: "rc-git-input", list: "rc-git-merge-refs", value: mForm.branch || "", onChange: e => setMForm({ ...mForm, branch: e.target.value }), placeholder: tRc("输入或选择来源分支") }),\r
                  h("datalist", { id: "rc-git-merge-refs" }, [...(br.local || []), ...(br.remote || [])].map(b => h("option", { key: b.name, value: b.name })))\r
                ),\r
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.ffOnly, onChange: e => setMForm({ ...mForm, ffOnly: e.target.checked, noFf: false }) }), tRc("仅快进 (--ff-only)")),\r
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.noFf, onChange: e => setMForm({ ...mForm, noFf: e.target.checked, ffOnly: false }) }), tRc("强制生成合并提交 (--no-ff)")),\r
                h("label", { style: { display: "flex", gap: 6, fontSize: 11.5 } }, h("input", { type: "checkbox", checked: !!mForm.allowDir, onChange: e => setMForm({ ...mForm, allowDir: e.target.checked }) }), tRc("我已确认合并方向（覆盖分支方向保护提示）"))\r
              ),\r
              modal.kind === "rebase" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("变基到目标分支 / 提交（onto）")), h("input", { className: "rc-git-input", value: mForm.onto || "", onChange: e => setMForm({ ...mForm, onto: e.target.value }) })),\r
              modal.kind === "pull" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("拉取模式")),\r
                h("select", { className: "rc-git-input", value: mForm.mode || "ff-only", onChange: e => setMForm({ ...mForm, mode: e.target.value }) },\r
                  h("option", { value: "ff-only" }, tRc("仅快进 (--ff-only，最安全)")), h("option", { value: "merge" }, tRc("合并拉取 (--no-rebase)")), h("option", { value: "rebase" }, tRc("变基拉取 (--rebase)")))\r
              ),\r
              modal.kind === "push" && h(React.Fragment, null,\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("远程名称")), h("input", { className: "rc-git-input", value: mForm.remote || "origin", onChange: e => setMForm({ ...mForm, remote: e.target.value }) })),\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("要推送的本地分支")), h("input", { className: "rc-git-input", value: mForm.branch || "", onChange: e => setMForm({ ...mForm, branch: e.target.value, dstBranch: e.target.value }) })), h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("目标远程分支名（默认同本地分支名）")), h("input", { className: "rc-git-input", value: mForm.dstBranch || mForm.branch || "", onChange: e => setMForm({ ...mForm, dstBranch: e.target.value }) })),\r
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.setUpstream, onChange: e => setMForm({ ...mForm, setUpstream: e.target.checked }) }), tRc("设置上游 (--set-upstream)")),\r
                (mForm.branch || (sum && sum.branch)) !== "main-dev" && h("label", { style: { display: "flex", gap: 6, fontSize: 12, color: "var(--dsw-alias-state-error-primary)" } }, h("input", { type: "checkbox", checked: !!mForm.force, onChange: e => setMForm({ ...mForm, force: e.target.checked }) }), tRc("安全强推 (--force-with-lease，main-dev 禁用)"))\r
              ),\r
              modal.kind === "reset" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 6 } }, tRc("重置模式（目标 ") + String(mForm.hash || "").slice(0, 10) + "）"),\r
                h("select", { className: "rc-git-input", value: mForm.mode || "mixed", onChange: e => setMForm({ ...mForm, mode: e.target.value }) }, h("option", { value: "soft" }, tRc("--soft 保留工作区与暂存区")), h("option", { value: "mixed" }, tRc("--mixed 保留工作区（默认）")), h("option", { value: "hard" }, tRc("--hard 丢弃工作区改动")))\r
              ),\r
              modal.kind === "cherryPick" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 8 } }, tRc("将优选提交 ") + ((mForm.hashes || []).join(", ")) + tRc(" 到当前分支（") + (sum && sum.branch) + "）"),\r
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.fromTest, onChange: e => setMForm({ ...mForm, fromTest: e.target.checked, allowRule: true }) }), tRc("提交来源于测试集成分支"))\r
              ),\r
              modal.kind === "revert" && h("div", { style: { fontSize: 12.5 } }, tRc("将对提交 ") + String(mForm.hash || "").slice(0, 10) + tRc(" 生成一个反向提交来撤销其改动，不改写历史。")),\r
              modal.kind === "stash" && h(React.Fragment, null,\r
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, tRc("保存当前工作区改动为新贮藏")),\r
                  h("input", { className: "rc-git-input", placeholder: tRc("贮藏备注（可选）"), value: mForm.message || "", onChange: e => setMForm({ ...mForm, message: e.target.value }) }),\r
                  h("div", { style: { display: "flex", gap: 8, marginTop: 8, alignItems: "center" } },\r
                    h("button", { className: "rc-git-op-btn rc-git-op-primary", onClick: async () => { await doAction("stashPush", { message: mForm.message, includeUntracked: mForm.includeUntracked !== false }, tRc("保存贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("保存贮藏")),\r
                    h("label", { style: { display: "flex", gap: 4, fontSize: 11.5 } }, h("input", { type: "checkbox", checked: mForm.includeUntracked !== false, onChange: e => setMForm({ ...mForm, includeUntracked: e.target.checked }) }), tRc("包含未跟踪文件"))\r
                  )\r
                ),\r
                h("div", { style: { marginTop: 8 } }, h("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 } }, tRc("贮藏列表 (") + stashList.length + ")"),\r
                  stashList.length === 0 ? h("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, tRc("暂无贮藏")) :\r
                  stashList.map(s => h("div", { key: s.ref, style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, padding: "7px 8px", borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", marginBottom: 6 } },\r
                    h("div", { style: { minWidth: 0, flex: 1 } }, h("div", { style: { fontSize: 12, fontWeight: 600 } }, s.ref + " " + s.subject), h("div", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-tertiary)" } }, fmtDateShort(s.date))),\r
                    h("div", { style: { display: "flex", gap: 4 } },\r
                      h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { await doAction("stashApply", { ref: s.ref, pop: false }, tRc("应用贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("应用")),\r
                      h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { await doAction("stashApply", { ref: s.ref, pop: true }, tRc("弹出贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, tRc("弹出")),\r
                      h("button", { className: "rc-git-op-btn rc-git-op-danger", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { if (await uiConfirm({ title: tRc("删除贮藏"), message: tRc("确认删除贮藏记录 ") + s.ref + "？", danger: true, okText: tRc("删除") })) { await doAction("stashDrop", { ref: s.ref, confirm: true }, tRc("删除贮藏")); const r = await callGit("stashList"); setStashList(r.stashes || []); } } }, tRc("删除"))\r
                    )\r
                  ))\r
                )\r
              )\r
            ),\r
            modal.kind !== "stash" && h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 18 } },\r
              h("button", { className: "rc-git-op-btn", onClick: () => setModal(null) }, tRc("取消")),\r
              h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", onClick: submitModal }, busy ? tRc("执行中…") : tRc("确认执行"))\r
            )\r
          )\r
        ),\r
        h(GitContextMenu, { menu: ctxMenu, onClose: () => setCtxMenu(null), actions: {} }),\r
        incomingInfo && h("div", { className: "rc-git-mask", onClick: e => { if (e.target === e.currentTarget) setIncomingInfo(null); } },\r
          h("div", { className: "rc-git-modal", style: { width: "min(640px, 92vw)" } },\r
            h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 } },\r
              h("div", { style: { fontWeight: 650, fontSize: 13, color: "var(--dsw-alias-label-primary)" } }, "「" + incomingInfo.branch + tRc("」相对当前分支领先的提交（共 ") + incomingInfo.count + tRc(" 个）")),\r
              h("button", { className: "rc-git-op-btn", onClick: () => setIncomingInfo(null) }, tRc("关闭"))\r
            ),\r
            incomingInfo.commits.length === 0\r
              ? h("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)", padding: "18px 0" } }, tRc("当前分支已包含该分支的全部提交（或两者一致）。"))\r
              : h("div", { style: { maxHeight: "52vh", overflowY: "auto", border: "1px solid var(--dsw-alias-border-l2)", borderRadius: 8 } },\r
                  incomingInfo.commits.map((c, i) => h("div", { key: c.hash, style: { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderTop: i ? "1px solid var(--dsw-alias-border-l1)" : "none", fontSize: 12, color: "var(--dsw-alias-label-primary)" } },\r
                    h("span", { style: { fontFamily: "monospace", color: "var(--dsw-alias-brand-primary)", flexShrink: 0 } }, c.shortHash),\r
                    h("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, c.subject),\r
                    h("span", { style: { color: "var(--dsw-alias-label-tertiary)", fontSize: 11, flexShrink: 0 } }, c.author),\r
                    h("button", { className: "rc-git-op-btn", onClick: () => { openModal("cherryPick", { hash: c.hash, hashes: [c.hash] }); setIncomingInfo(null); } }, tRc("优选"))\r
                  ))\r
                )\r
          )\r
        )\r
      );\r
    }\r
\r
\r
    function ReleaseCenterView(slotProps = {}) {\r
      const { useProjection } = slotProps;\r
      // DSH passes slot props to conversation.view components; useProjection("workingDirectoryHost")\r
      // yields the calling session's working directory so the panel auto-follows the session project.\r
      const execHost = useProjection ? useProjection("workingDirectoryHost") : undefined;\r
      const sessionCwd = (execHost && execHost.cwd) || "";\r
      const [langVer, setLangVer] = useState(rcLang);\r
      useEffect(() => {\r
        const onLangChange = () => setLangVer(rcLang);\r
        window.addEventListener("rc-lang-change", onLangChange);\r
        return () => window.removeEventListener("rc-lang-change", onLangChange);\r
      }, []);\r
      const [tab, setTab] = useState("build");\r
      const [dash, setDash] = useState(null);\r
      const [loading, setLoading] = useState(true);\r
      const [banner, setBanner] = useState(null);\r
      useEffect(() => {\r
        if (sessionCwd && sessionCwd !== wsDir) { setWsDir(sessionCwd); refreshDashboard(sessionCwd); refreshTasks(); loadBranches(sessionCwd); }\r
      }, [sessionCwd]);\r
      // All banners (ok / warn / err) auto-dismiss after 5 seconds.\r
      useEffect(() => {\r
        if (!banner) return undefined;\r
        const timer = window.setTimeout(() => setBanner(null), 5000);\r
        return () => window.clearTimeout(timer);\r
      }, [banner]);\r
\r
      const [wsDir, setWsDir] = useState("");\r
      const [inspectedDir, setInspectedDir] = useState(null);\r
      const [wsInspect, setWsInspect] = useState(null);\r
      const [env, setEnv] = useState("test");\r
      const [bEnabled, setBEnabled] = useState(true);\r
      const [bBranch, setBBranch] = useState("");\r
      const [mods, setMods] = useState([]);\r
      const [fEnabled, setFEnabled] = useState(false);\r
      const [fBranch, setFBranch] = useState("");\r
      const [defaultBranch, setDefaultBranch] = useState("");\r
      const [preview, setPreview] = useState(null);\r
      const [busyAction, setBusyAction] = useState("");\r
      const [elapsedSec, setElapsedSec] = useState(0);\r
      const [branches, setBranches] = useState({ backend: [], frontend: [] });\r
      const [branchesLoading, setBranchesLoading] = useState(false);\r
      const [tasks, setTasks] = useState([]);\r
      const [selectedId, setSelectedId] = useState("");\r
      const [detail, setDetail] = useState(null);\r
      const [logText, setLogText] = useState("");\r
      const [logErr, setLogErr] = useState("");\r
      const logOffsetRef = useRef(0);\r
      const logBoxRef = useRef(null);\r
      const autoScrollRef = useRef(true);\r
      const effectiveInitRef = useRef(false);\r
      const defaultBranchRef = useRef("");\r
      const configDirtyRef = useRef(false);\r
\r
      const effective = dash && dash.config ? dash.config.effective : null;\r
      const modulesMeta = (dash && dash.repos && dash.repos.repos && dash.repos.repos[0] && dash.repos.repos[0].modules) || [];\r
      const policy = (dash && dash.repos && dash.repos.branch_policy) || {};\r
\r
      useEffect(() => {\r
        if (!busyAction) { setElapsedSec(0); return; }\r
        const t = setInterval(() => setElapsedSec(s => s + 1), 1000);\r
        return () => clearInterval(t);\r
      }, [busyAction]);\r
\r
      useEffect(() => { setPreview(null); }, [wsDir, env, bEnabled, bBranch, mods, fEnabled, fBranch]);\r
\r
      const loadBranches = useCallback(async (dirOverride) => {\r
        setBranchesLoading(true);\r
        try {\r
          const q = dirOverride !== undefined ? dirOverride : "";\r
          const [bb, fb] = await Promise.all([\r
            runTool("rc_branches", { repo_id: "backend", workspace_dir: q }, 120000).catch(() => ({ branches: [] })),\r
            runTool("rc_branches", { repo_id: "frontend", workspace_dir: q }, 120000).catch(() => ({ branches: [] })),\r
          ]);\r
          setBranches(prev => ({\r
            backend: (bb.branches && bb.branches.length) ? bb.branches : prev.backend,\r
            frontend: (fb.branches && fb.branches.length) ? fb.branches : prev.frontend,\r
          }));\r
        } finally { setBranchesLoading(false); }\r
      }, []);\r
\r
      const refreshDashboard = useCallback(async (wsOverride) => {\r
        setLoading(true);\r
        try {\r
          const d = await callApi("/dashboard", wsOverride !== undefined ? { workspace_dir: wsOverride } : {});\r
          setDash(d);\r
          if (d.branches) setBranches(prev => ({\r
            backend: (d.branches.backend && d.branches.backend.length) ? d.branches.backend : prev.backend,\r
            frontend: (d.branches.frontend && d.branches.frontend.length) ? d.branches.frontend : prev.frontend,\r
          }));\r
          const ed = (d.config && d.config.effective) || {};\r
          const prof = d.profile || {};\r
          const projWs = String(prof.workspace_dir || "").trim();\r
          const projDefault = (typeof prof.default_branch === "string" && prof.default_branch) || ed.defaultBranch || "main";\r
          if (!effectiveInitRef.current) {\r
            effectiveInitRef.current = true;\r
            const iw = (wsOverride !== undefined ? String(wsOverride).trim() : "") || projWs || ed.workspaceDir || "";\r
            setWsDir(iw);\r
            setBBranch(projDefault);\r
            setFBranch(projDefault);\r
            setDefaultBranch(projDefault);\r
            defaultBranchRef.current = projDefault;\r
            setInspectedDir(iw.trim());\r
            setWsInspect(d.workspace || null);\r
          } else {\r
            const prevDefault = defaultBranchRef.current;\r
            if (projDefault && projDefault !== prevDefault) {\r
              setDefaultBranch(projDefault);\r
              setBBranch(prev => (!prev || prev === prevDefault) ? projDefault : prev);\r
              setFBranch(prev => (!prev || prev === prevDefault) ? projDefault : prev);\r
              defaultBranchRef.current = projDefault;\r
            }\r
            const targetWs = wsOverride !== undefined ? String(wsOverride).trim() : projWs;\r
            if (targetWs !== undefined && targetWs !== null && targetWs !== wsDir) setWsDir(targetWs);\r
            if (d.workspace && (d.workspace.workspace_dir || "").trim() === String(targetWs || wsDir || "").trim()) {\r
              setWsInspect(d.workspace); setInspectedDir(String(targetWs || wsDir || "").trim());\r
            }\r
          }\r
        } catch (e) {\r
          setBanner({ type: "err", text: tRc("加载打包中心状态失败：") + e.message });\r
        } finally { setLoading(false); }\r
      }, [wsDir]);\r
\r
      const refreshTasks = useCallback(async () => {\r
        try {\r
          const res = await runTool("rc_builds", { limit: 50 });\r
          const list = (res && res.items) || [];\r
          setTasks(list);\r
          setSelectedId(prev => (list.some(t => t.task_id === prev) ? prev : ((list[0] && list[0].task_id) || "")));\r
          return list;\r
        } catch (_) { return []; }\r
      }, []);\r
\r
      useEffect(() => { refreshDashboard(); refreshTasks(); loadBranches(""); }, []);\r
\r
      const hasActiveTask = tasks.some(t => ["queued", "running", "cancel_requested"].includes(t.status));\r
      useEffect(() => {\r
        if (tab !== "tasks" && !hasActiveTask) return;\r
        let stopped = false; let timer = null; let inFlight = false;\r
        async function tick() {\r
          if (stopped || inFlight) return;\r
          inFlight = true;\r
          try { await refreshTasks(); } finally { inFlight = false; }\r
          if (!stopped) timer = setTimeout(tick, 3500);\r
        }\r
        timer = setTimeout(tick, 2500);\r
        return () => { stopped = true; if (timer) clearTimeout(timer); };\r
      }, [tab, hasActiveTask, refreshTasks]);\r
\r
      useEffect(() => {\r
        if (!selectedId) { setLogText(""); setDetail(null); return; }\r
        const myTask = selectedId;\r
        let stopped = false; let timer = null;\r
        logOffsetRef.current = 0;\r
        setLogText(""); setLogErr(""); setDetail(null);\r
        async function tick() {\r
          try {\r
            const [d, lg] = await Promise.all([\r
              runTool("rc_build_status", { task_id: myTask, log_tail_chars: 0 }),\r
              runTool("rc_logs", logOffsetRef.current > 0 ? { task_id: myTask, offset: logOffsetRef.current } : { task_id: myTask, tail_bytes: 65536 }),\r
            ]);\r
            if (stopped) return;\r
            setDetail(d); setLogErr("");\r
            if (lg && typeof lg.content === "string") {\r
              if (logOffsetRef.current === 0 || lg.reset) setLogText(lg.content);\r
              else if (lg.content) setLogText(prev => (prev + lg.content).slice(-400000));\r
              logOffsetRef.current = lg.offset || logOffsetRef.current;\r
            }\r
          } catch (e) {\r
            if (!stopped) setLogErr(tRc("日志连接暂时中断：") + e.message + tRc("（自动重试中）"));\r
          }\r
          if (!stopped) timer = setTimeout(tick, 2200);\r
        }\r
        tick();\r
        return () => { stopped = true; if (timer) clearTimeout(timer); };\r
      }, [selectedId]);\r
\r
      useEffect(() => {\r
        if (autoScrollRef.current && logBoxRef.current) logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight;\r
      }, [logText, tab]);\r
\r
      async function doInspect() {\r
        setBusyAction("inspect");\r
        try {\r
          const d = await runTool("rc_workspace_inspect", { workspace_dir: wsDir });\r
          setWsInspect(d); setInspectedDir((wsDir || "").trim());\r
        } catch (e) { setBanner({ type: "err", text: tRc("工作区检查失败：") + e.message }); }\r
        finally { setBusyAction(""); }\r
      }\r
\r
      async function saveDefaultBranch(branchToSave) {\r
        const val = (branchToSave !== undefined ? branchToSave : defaultBranch) || bBranch || fBranch;\r
        if (!val) { setBanner({ type: "err", text: tRc("请先选择一个默认分支") }); return; }\r
        setBusyAction("saveDefault");\r
        try {\r
          const prevDefault = defaultBranchRef.current || defaultBranch;\r
          const wsNow = String(wsDir || sessionCwd || "").trim();\r
          let msg = "";\r
          if (wsNow) {\r
            await runTool("rc_project_repos", { action: "set_default_branch", workspace_dir: wsNow, default_branch: val });\r
            msg = tRc("已将当前项目默认分支设为「") + val + tRc("」（仅当前项目生效）。");\r
          } else {\r
            const r = await runTool("rc_config_set", { values: { default_branch: val } });\r
            msg = tRc("已设为全局默认打包分支「") + val + "」。" + (r.note || "");\r
          }\r
          setDefaultBranch(val);\r
          defaultBranchRef.current = val;\r
          if (!bBranch || bBranch === prevDefault) setBBranch(val);\r
          if (!fBranch || fBranch === prevDefault) setFBranch(val);\r
          setBanner({ type: "ok", text: msg });\r
          await refreshDashboard(wsDir);\r
        } catch (e) { setBanner({ type: "err", text: tRc("保存默认分支失败：") + e.message }); }\r
        finally { setBusyAction(""); }\r
      }\r
\r
      function buildArgs(useSha) {\r
        const out = {\r
          workspace_dir: wsDir || "",\r
          environment: env,\r
          backend_enabled: bEnabled,\r
          backend_branch: bBranch || defaultBranch || (effective && effective.defaultBranch) || "feat-integration-test",\r
          backend_modules: mods.length ? mods : undefined,\r
          frontend_enabled: fEnabled,\r
          frontend_branch: fBranch || defaultBranch || (effective && effective.defaultBranch) || "feat-integration-test",\r
        };\r
        if (useSha && preview && preview._sig === formSig()) {\r
          if (preview.plan && preview.plan.backend && preview.plan.backend.sha) out.backend_expected_sha = preview.plan.backend.sha;\r
          if (preview.plan && preview.plan.frontend && preview.plan.frontend.sha) out.frontend_expected_sha = preview.plan.frontend.sha;\r
        }\r
        return out;\r
      }\r
      function formSig() {\r
        return JSON.stringify([wsDir, env, bEnabled, bBranch, mods.slice().sort().join(","), fEnabled, fBranch]);\r
      }\r
\r
      async function doPreview() {\r
        if (!bEnabled && !fEnabled) { setBanner({ type: "err", text: tRc("请至少开启后端或前端一项构建") }); return; }\r
        setBusyAction("preview"); setBanner(null);\r
        try {\r
          const sig = formSig();\r
          const p = await runTool("rc_preview", buildArgs(false), 120000);\r
          p._sig = sig; setPreview(p);\r
        } catch (e) { setPreview(null); setBanner({ type: "err", text: tRc("预演未通过：") + e.message, is409: /409|未提交|切换/.test(e.message) }); }\r
        finally { setBusyAction(""); }\r
      }\r
\r
      async function doStartBuild(opts = {}) {\r
        if (!bEnabled && !fEnabled) { setBanner({ type: "err", text: tRc("请至少开启后端或前端一项构建") }); return; }\r
        const cleanMode = !!opts.cleanMode;\r
        setBusyAction("build"); setBanner(null);\r
        try {\r
          const args = buildArgs(true);\r
          if (cleanMode) args.workspace_dir = "";\r
          const b = await runTool("rc_build", args);\r
          logOffsetRef.current = 0;\r
          setSelectedId(b.task_id);\r
          await refreshTasks();\r
          setTab("tasks");\r
          setBanner({ type: "ok", text: tRc("构建已开始（任务 ") + b.task_id.slice(0, 8) + tRc("），下方实时跟踪日志与产物。") });\r
        } catch (e) {\r
          const is409 = /409|未提交|切换/.test(e.message);\r
          setBanner({ type: "err", text: tRc("创建构建任务失败：") + e.message, is409 });\r
        } finally { setBusyAction(""); }\r
      }\r
\r
      async function doCancel() {\r
        if (!selectedId) return;\r
        try { await runTool("rc_cancel", { task_id: selectedId }); await refreshTasks(); }\r
        catch (e) { setBanner({ type: "err", text: tRc("取消失败：") + e.message }); }\r
      }\r
\r
      async function doDeleteTask(task) {\r
        if (!task || !task.task_id || busyAction === "delete") return;\r
        if (!task.can_delete) {\r
          setBanner({ type: "warn", text: task.delete_block_reason || tRc("该构建任务受保留规则保护，不能删除") });\r
          return;\r
        }\r
        const short = "#" + String(task.task_id).slice(0, 8);\r
        const ok = await uiConfirm({\r
          title: tRc("删除历史构建"),\r
          message: tRc("确认删除历史构建 ") + short + tRc(" 及其产物吗？\\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。"),\r
          danger: true,\r
          okText: tRc("删除构建与产物"),\r
        });\r
        if (!ok) return;\r
        setBusyAction("delete");\r
        try {\r
          await runTool("rc_delete_build", { task_id: task.task_id });\r
          if (selectedId === task.task_id) {\r
            logOffsetRef.current = 0;\r
            setSelectedId("");\r
            setDetail(null);\r
            setLogText("");\r
          }\r
          await refreshTasks();\r
          setBanner({ type: "ok", text: tRc("已删除历史构建 ") + short + tRc(" 及其产物。") });\r
        } catch (e) {\r
          setBanner({ type: "err", text: tRc("删除历史构建失败：") + e.message });\r
          await refreshTasks();\r
        } finally {\r
          setBusyAction("");\r
        }\r
      }\r
\r
      async function doOpen(target) {\r
        if (!selectedId || busyAction === "open") return;\r
        setBusyAction("open");\r
        try {\r
          const r = await runTool("rc_open_artifacts", { task_id: selectedId, target });\r
          if (r && r.opened === false) setBanner({ type: "err", text: r.detail || tRc("当前环境无法唤起文件管理器，请复制路径手动打开") });\r
          else if (target === "bundle") setBanner({ type: "ok", text: tRc("已定位物料压缩包：") + (r.path || "") });\r
        } catch (e) { setBanner({ type: "err", text: tRc("打开产物失败：") + e.message }); }\r
        finally { setBusyAction(""); }\r
      }\r
\r
      function toggleMod(id) { setMods(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]); }\r
\r
      async function switchTab(id) {\r
        if (id === tab) return;\r
        if (tab === "config" && configDirtyRef.current && !(await uiConfirm({ title: tRc("离开配置页签"), message: tRc("「路径与参数配置」有未保存的修改，确定要离开吗？"), okText: tRc("离开") }))) return;\r
        setTab(id);\r
        if (id === "tasks") refreshTasks();\r
      }\r
\r
      const warnings = [];\r
      if (wsDir.trim() && wsInspect && !wsInspect.error && inspectedDir === wsDir.trim()) {\r
        for (const key of ["backend", "frontend"]) {\r
          const info = wsInspect[key];\r
          if (!info || !info.exists) continue;\r
          if (key === "backend" && !bEnabled) continue;\r
          if (key === "frontend" && !fEnabled) continue;\r
          const tb = key === "backend" ? (bBranch || defaultBranch) : (fBranch || defaultBranch);\r
          const name = key === "backend" ? tRc("后端") : tRc("前端");\r
          if (info.dirty && info.branch === tb) warnings.push(name + tRc(" 当前就在目标分支 ") + tb + tRc(" 且存在未提交改动——本地模式下这些未提交改动也会被打进包里！"));\r
          else if (info.dirty && info.branch !== tb) warnings.push(name + tRc(" 当前在 ") + info.branch + tRc(" 且有未提交改动，切换到 ") + tb + tRc(" 会被后端拒绝（409）以保护现场。建议先提交/stash，或点击「干净模式打包」。"));\r
        }\r
      }\r
      const wsFresh = !!wsDir.trim() && !!wsInspect && inspectedDir === wsDir.trim() && !wsInspect.error;\r
      const isActiveDetail = detail && ["queued", "running", "cancel_requested"].includes(detail.status);\r
      const backendBase = String((dash && dash.webConsoleUrl) || "").replace(/\\/+$/, "");\r
      const activeCount = tasks.filter(t => ["queued", "running"].includes(t.status)).length;\r
      const serviceOk = !!(dash && dash.service && dash.service.ok !== false);\r
      const latestSuccessTask = tasks.find(t => t.is_latest_success);\r
      const wsDirtyCount = (wsFresh && wsInspect) ? ["backend", "frontend"].reduce((n, k) => n + (wsInspect[k] && wsInspect[k].dirty ? 1 : 0), 0) : 0;\r
      const uiPort = (effective && effective.port) || 18765;\r
      const latestSuccessSummary = latestSuccessTask ? (latestSuccessTask.plan_summary || {}) : null;\r
      const latestSuccessHint = latestSuccessTask\r
        ? [(latestSuccessSummary && latestSuccessSummary.environment || "test").toUpperCase(), ((latestSuccessSummary && latestSuccessSummary.backend && latestSuccessSummary.backend.branch) || (latestSuccessSummary && latestSuccessSummary.frontend && latestSuccessSummary.frontend.branch) || "-"), String(latestSuccessTask.created_at || "").replace("T", " ").slice(5, 16)].filter(Boolean).join(" · ")\r
        : tRc("完成一次成功构建后会在这里显示");\r
\r
      return h("div", { className: "rc-root" },\r
        h("style", null, CSS),\r
\r
        h("div", { className: "rc-header" },\r
          h("div", { className: "rc-hero" },\r
            h("div", { style: { display: "flex", alignItems: "center", gap: 14 } },\r
              h("div", { className: "rc-logo" }, h(Icon, { name: "rocket", size: 23, strokeWidth: 2 })),\r
              h("div", null,\r
                h("h2", { className: "rc-title" }, tRc("打包中心")),\r
                h("div", { className: "rc-subtitle" },\r
                  h("span", { className: "rc-pill", style: serviceOk ? { background: T.okBg, color: T.ok } : { background: T.mutedBg, color: T.sub } },\r
                    h("span", { className: "rc-dot" + (serviceOk ? " rc-dot-pulse" : ""), style: { background: serviceOk ? T.ok : T.dim } }),\r
                    serviceOk ? tRc("本地打包引擎运行中") : tRc("正在连接打包引擎…")),\r
                  h("span", null, tRc("内部端口 ") + ((effective && effective.port) || 18765)),\r
                  defaultBranch && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, h(Icon, { name: "branch", size: 11 }), tRc("默认 ") + defaultBranch)\r
                )\r
              )\r
            ),\r
            h("div", { className: "rc-lang-seg", title: "切换语言 / Switch language", style: { display: "inline-flex", alignItems: "center" } },\r
              h("span", { className: "rc-lang-thumb" + (rcLang === "en" ? " rc-lang-thumb-en" : "") }),\r
              h("button", { type: "button", className: "rc-lang-opt" + (rcLang === "zh" ? " rc-lang-opt-on" : ""), onClick: () => setRcLang("zh") }, "中文"),\r
              h("button", { type: "button", className: "rc-lang-opt" + (rcLang === "en" ? " rc-lang-opt-on" : ""), onClick: () => setRcLang("en") }, "EN")),\r
            h("button", { className: "rc-btn", onClick: () => { refreshDashboard(wsDir); refreshTasks(); loadBranches(wsDir); }, disabled: loading },\r
              h("span", { className: loading ? "rc-spin" : "", style: { display: "inline-flex" } }, h(Icon, { name: "refresh", size: 14 })), loading ? tRc("刷新中…") : tRc("刷新状态"))\r
          ),\r
          h("div", { className: "rc-tabs" },\r
            [["build", tRc("打包工作台"), "rocket"], ["git", tRc("Git 提交历史"), "branch"], ["tasks", tRc("任务与日志") + (activeCount ? " (" + activeCount + ")" : ""), "terminal"], ["config", tRc("路径与参数配置"), "settings"]].map(([id, label, icon]) =>\r
              h("button", { key: id, className: "rc-tab" + (tab === id ? " rc-tab-active" : ""), onClick: () => switchTab(id) }, h(Icon, { name: icon, size: 15 }), label)\r
            )\r
          )\r
        ),\r
\r
        banner && h("div", { className: "rc-banner " + (banner.type === "ok" ? "rc-banner-ok" : banner.type === "warn" ? "rc-banner-warn" : "rc-banner-err"), style: { margin: "8px 16px 0" } },\r
          h("div", { style: { flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-word" } },\r
            h("div", null, banner.text),\r
            tab !== "git" && banner.is409 && h("div", { style: { marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" } },\r
              h("button", { className: "rc-btn rc-btn-sm", onClick: () => { setWsDir(""); setWsInspect(null); setInspectedDir(""); doStartBuild({ cleanMode: true }); } }, h(Icon, { name: "shield", size: 12 }), tRc("改用干净 worktree 模式打包远程代码")),\r
              h("button", { className: "rc-btn rc-btn-sm", onClick: doInspect }, tRc("重新检查工作区"))\r
            )\r
          ),\r
          h("button", { className: "rc-btn rc-btn-sm", style: { padding: "2px 6px", background: "transparent", border: "none" }, onClick: () => setBanner(null) }, h(Icon, { name: "x", size: 14 }))\r
        ),\r
        h(ConfirmHost, null),\r
        tab === "git" && h("div", { className: "rc-body", style: { paddingTop: 12, paddingBottom: 14, overflow: "hidden", display: "flex", flexDirection: "column" } },\r
          h("div", { style: { maxWidth: 1760, margin: "0 auto", width: "100%", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" } },\r
            h(GitPanel, { workspaceDir: effective && effective.workspaceDir || "", effective: effective || {}, setBanner: setBanner })\r
          )\r
        ),\r
        tab !== "git" && h("div", { className: "rc-body rc-scroll" },\r
          h("div", { className: "rc-wrap" },\r
            tab === "build" && h("div", null,\r
              h("div", { className: "rc-stats" },\r
                [\r
                  { icon: "server", tone: "ok", label: tRc("本地打包引擎"), value: serviceOk ? tRc("运行中") : tRc("连接中…"), hint: tRc("内部端口 ") + uiPort + tRc(" · 本机服务") },\r
                  { icon: "branch", tone: "brand", label: tRc("默认打包分支"), value: defaultBranch || "-", hint: defaultBranch ? tRc("当前项目生效：") + defaultBranch : tRc("可在下方切换并保存") },\r
                  { icon: "folder", tone: wsDirtyCount ? "warn" : "brand", label: tRc("当前工作区"), value: !wsDir.trim() ? tRc("干净 worktree 模式") : (wsFresh ? (wsDirtyCount ? wsDirtyCount + tRc(" 个项目有未提交改动") : tRc("工作区干净")) : tRc("待检查")), hint: wsDir.trim() || tRc("留空时使用远端干净隔离 worktree 打包") },\r
                  { icon: "clock", tone: latestSuccessTask ? "ok" : "brand", label: tRc("最近成功构建"), value: latestSuccessTask ? "#" + latestSuccessTask.task_id.slice(0, 8) : tRc("暂无成功记录"), hint: latestSuccessHint, onClick: latestSuccessTask ? () => { logOffsetRef.current = 0; setSelectedId(latestSuccessTask.task_id); switchTab("tasks"); } : null },\r
                ].map((s, i) => h("div", { key: "stat-" + i, className: "rc-stat" + (s.onClick ? " rc-stat-click" : ""), onClick: s.onClick || undefined, title: s.onClick ? tRc("打开该构建的任务详情与日志") : s.hint },\r
                  h("div", { className: "rc-stat-icon rc-stat-tone-" + s.tone }, h(Icon, { name: s.icon, size: 18 })),\r
                  h("div", { className: "rc-stat-body" },\r
                    h("div", { className: "rc-stat-label" }, s.label),\r
                    h("div", { className: "rc-stat-value" }, s.value),\r
                    h("div", { className: "rc-stat-hint" }, s.hint)\r
                  )\r
                ))\r
              ),\r
              h("div", { className: "rc-card" },\r
                h("div", { className: "rc-card-head" },\r
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-step" }, "1"), tRc("工作区与默认打包分支")),\r
                  h("span", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)" } }, tRc("分支列表实时来自远程仓库，可直接下拉选择或搜索"))\r
                ),\r
                h("div", { className: "rc-grid2" },\r
                  h("div", { style: { background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-layer-2))", borderRadius: 11, padding: "12px 14px", border: "1px solid var(--dsw-alias-border-l2)" } },\r
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 } },\r
                      h("label", { className: "rc-label", style: { marginBottom: 0, display: "flex", alignItems: "center", gap: 6 } }, h(Icon, { name: "star", size: 13 }), tRc("默认打包分支（保存后仅当前项目生效）")),\r
                      h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" } }, tRc("生效：") + ((effective && effective.defaultBranch) || defaultBranch || "-"))\r
                    ),\r
                    h("div", { style: { display: "flex", gap: 8 } },\r
                      h("div", { style: { flex: 1, minWidth: 0 } },\r
                        h(BranchPicker, { value: defaultBranch, onChange: v => setDefaultBranch(v), branches: branches.backend || [], placeholder: tRc("选择或输入默认分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })\r
                      ),\r
                      h("button", { className: "rc-btn-primary", style: { padding: "8px 14px" }, disabled: busyAction !== "" || !defaultBranch, onClick: () => saveDefaultBranch() }, busyAction === "saveDefault" ? tRc("保存中…") : tRc("设为默认分支"))\r
                    ),\r
                    h("div", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)", marginTop: 8 } }, tRc("保存后仅对当前项目生效；未设置时自动采用仓库探测的默认分支（origin/HEAD），无可用项目时回退全局默认。"))\r
                  ),\r
                  h("div", { style: { background: "var(--dsw-alias-bg-layer-2)", borderRadius: 11, padding: "12px 14px", border: "1px solid var(--dsw-alias-border-l2)" } },\r
                    h("label", { className: "rc-label", style: { display: "flex", alignItems: "center", gap: 6 } }, h(Icon, { name: "folder", size: 13 }), tRc("工作区目录（可选）")),\r
                    h("div", { style: { display: "flex", gap: 8 } },\r
                      h("input", { className: "rc-input", style: { flex: 1 }, value: wsDir, placeholder: tRc("留空 = 干净隔离 worktree 打包远端代码"), onChange: e => { setWsDir(e.target.value); setWsInspect(null); } }),\r
                      h("button", { className: "rc-btn", disabled: busyAction === "inspect", onClick: doInspect }, busyAction === "inspect" ? "…" : tRc("检查")),\r
                      wsDir && h("button", { className: "rc-btn", title: tRc("清空路径，使用干净 worktree 打包远端已提交代码"), onClick: () => { setWsDir(""); setWsInspect(null); setInspectedDir(""); } }, tRc("干净模式"))\r
                    )\r
                  )\r
                ),\r
\r
                wsDir.trim() && wsInspect && wsInspect.error && h("div", { className: "rc-banner rc-banner-err", style: { marginTop: 12, marginBottom: 0 } },\r
                  h("span", null, tRc("工作区检查报错：") + wsInspect.error)\r
                ),\r
                wsDir.trim() && wsInspect && !wsInspect.error && !wsFresh && h("div", { className: "rc-banner rc-banner-warn", style: { marginTop: 12, marginBottom: 0 } },\r
                  h("span", { className: "rc-banner-warn-inner" }, tRc("工作区路径已修改，点击右侧「检查」查看最新分支与未提交改动状态。"))\r
                ),\r
                wsFresh && wsInspect && h("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 } },\r
                  [["backend", tRc("后端")], ["frontend", tRc("前端")]].map(([k, label]) => {\r
                    const info = wsInspect[k];\r
                    if (!info || !info.exists) return h("span", { key: k, className: "rc-pill", style: { background: T.mutedBg, color: T.dim } }, label + tRc("目录未找到"));\r
                    return h("div", { key: k, style: { display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-layer-2)", border: "1px solid var(--dsw-alias-border-l2)", fontSize: 12, flexWrap: "wrap" } },\r
                      h(Icon, { name: "branch", size: 13 }),\r
                      h("span", { style: { fontWeight: 600, color: "var(--dsw-alias-label-primary)" } }, label + "：" + info.branch),\r
                      h("span", { style: { fontFamily: "monospace", color: "var(--dsw-alias-label-tertiary)", fontSize: 11 } }, String(info.head || "").slice(0, 7)),\r
                      h("span", { className: "rc-pill", style: info.dirty ? { background: T.warnBg, color: T.warn } : { background: T.okBg, color: T.ok }, padding: "1px 8px" }, info.dirty ? tRc("有未提交改动") : tRc("工作区干净")),\r
                      k === "frontend" && h("span", { style: { fontSize: 11, color: info.has_node_modules ? T.ok : T.warn } }, info.has_node_modules ? tRc("依赖已装") : tRc("需装依赖"))\r
                    );\r
                  })\r
                ),\r
                warnings.map((w, i) => h("div", { key: i, className: "rc-banner rc-banner-warn", style: { marginTop: 10, marginBottom: 0 } },\r
                  h("div", { style: { display: "flex", gap: 8, alignItems: "flex-start" } }, h(Icon, { name: "alert", size: 15 }), h("span", { className: "rc-banner-warn-inner" }, w))\r
                ))\r
              ),\r
\r
              h("div", { className: "rc-card" },\r
                h("div", { className: "rc-card-head" },\r
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-step" }, "2"), tRc("选择打包环境与构建内容")),\r
                  h("div", { className: "rc-seg" },\r
                    [["test", tRc("test · 测试打包")], ["prod", tRc("prod · 生产打包")]].map(([v, label]) =>\r
                      h("button", { key: v, className: "rc-seg-btn" + (env === v ? " rc-seg-active" : ""), onClick: () => setEnv(v) }, h(Icon, { name: "shield", size: 13 }), label)\r
                    )\r
                  )\r
                ),\r
                env === "prod" && h("div", { className: "rc-banner rc-banner-warn", style: { marginBottom: 14 } }, h(Icon, { name: "alert", size: 15 }), h("span", { className: "rc-banner-warn-inner" }, tRc("生产打包仅允许生产分支（") + (policy.productionBranch || "main-dev") + tRc("），归档与独立分支会被策略拒绝。"))),\r
\r
                h("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 14 } },\r
\r
                  // Backend card: branch picker ALWAYS visible & editable\r
                  h("div", { style: { border: "1px solid " + (bEnabled ? "color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, var(--dsw-alias-border-l2))" : "var(--dsw-alias-border-l2)"), borderRadius: 12, padding: 14, background: bEnabled ? "transparent" : "var(--dsw-alias-bg-layer-2)" } },\r
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12, flexWrap: "wrap" } },\r
                      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 13.5 } },\r
                        h("span", { className: "rc-icon-box" }, h(Icon, { name: "server", size: 15 })),\r
                        tRc("后端打包"),\r
                      ),\r
                      h("button", {\r
                        type: "button",\r
                        className: "rc-btn rc-btn-sm",\r
                        style: bEnabled\r
                          ? { background: T.brandBg, color: T.brand, borderColor: "color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)", fontWeight: 650 }\r
                          : { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", borderColor: "var(--dsw-alias-border-l2)" },\r
                        onClick: () => setBEnabled(!bEnabled),\r
                      },\r
                        h(Icon, { name: bEnabled ? "check" : "x", size: 13 }), bEnabled ? tRc("打包后端") : tRc("不打包后端")\r
                      )\r
                    ),\r
                    h("div", { style: { marginBottom: 12 } },\r
                      h("label", { className: "rc-label" }, tRc("后端打包分支（直接选择或搜索）")),\r
                      h(BranchPicker, { value: bBranch, onChange: v => { setBBranch(v); setBEnabled(true); }, branches: branches.backend || [], placeholder: defaultBranch || tRc("选择后端分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })\r
                    ),\r
                    bEnabled\r
                      ? h("div", null,\r
                          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 6 } },\r
                            h("span", { className: "rc-label", style: { marginBottom: 0 } }, mods.length ? tRc("已选 ") + mods.length + tRc(" 个模块") : tRc("不勾 = 全部模块")),\r
                            h("div", { style: { display: "flex", gap: 6 } },\r
                              h("button", { className: "rc-btn rc-btn-sm", onClick: () => setMods([]) }, tRc("全部模块")),\r
                              h("button", { className: "rc-btn rc-btn-sm", onClick: () => setMods(modulesMeta.map(m => m.id)) }, tRc("全选"))\r
                            )\r
                          ),\r
                          h("div", { style: { display: "flex", flexWrap: "wrap", gap: 7 } },\r
                            modulesMeta.map(m => {\r
                              const on = mods.includes(m.id);\r
                              return h("button", { key: m.id, className: "rc-chip" + (on ? " rc-chip-on" : ""), style: { flex: "1 1 135px" }, onClick: () => { setBEnabled(true); toggleMod(m.id); }, title: m.reactor || m.id },\r
                                h("span", { className: "rc-chip-check" }, on ? h(Icon, { name: "check", size: 11, strokeWidth: 3 }) : null),\r
                                h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, m.label || m.id)\r
                              );\r
                            })\r
                          )\r
                        )\r
                      : h("div", { style: { padding: "10px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-base)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", border: "1px dashed var(--dsw-alias-border-l2)" } }, tRc("本次跳过后端打包。选好分支或点击右上角「打包后端」即可加入。"))\r
                  ),\r
\r
                  // Frontend card: branch picker ALWAYS visible & editable (same as backend)\r
                  h("div", { style: { border: "1px solid " + (fEnabled ? "color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, var(--dsw-alias-border-l2))" : "var(--dsw-alias-border-l2)"), borderRadius: 12, padding: 14, background: fEnabled ? "transparent" : "var(--dsw-alias-bg-layer-2)" } },\r
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12, flexWrap: "wrap" } },\r
                      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 13.5 } },\r
                        h("span", { className: "rc-icon-box" }, h(Icon, { name: "layers", size: 15 })),\r
                        tRc("前端打包"),\r
                      ),\r
                      h("button", {\r
                        type: "button",\r
                        className: "rc-btn rc-btn-sm",\r
                        style: fEnabled\r
                          ? { background: T.brandBg, color: T.brand, borderColor: "color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)", fontWeight: 650 }\r
                          : { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", borderColor: "var(--dsw-alias-border-l2)" },\r
                        onClick: () => setFEnabled(!fEnabled),\r
                      },\r
                        h(Icon, { name: fEnabled ? "check" : "x", size: 13 }), fEnabled ? tRc("打包前端") : tRc("启用前端打包")\r
                      )\r
                    ),\r
                    h("div", { style: { marginBottom: 12 } },\r
                      h("label", { className: "rc-label" }, tRc("前端打包分支（选择分支会自动启用前端打包）")),\r
                      h(BranchPicker, { value: fBranch, onChange: v => { setFBranch(v); setFEnabled(true); }, branches: branches.frontend || [], placeholder: defaultBranch || tRc("选择前端分支"), onRefresh: () => loadBranches(wsDir), loading: branchesLoading })\r
                    ),\r
                    fEnabled\r
                      ? h("div", { style: { padding: "9px 12px", borderRadius: 9, background: T.brandBg, color: T.brand, fontSize: 12, lineHeight: 1.5 } }, tRc("✓ 已加入本次构建 · Windows 自动用 build:win，macOS/Linux 自动用 build（按 OS 自动匹配脚本）"))\r
                      : h("div", { style: { padding: "10px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-base)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", border: "1px dashed var(--dsw-alias-border-l2)" } }, tRc("本次暂不打包前端（前端代码未改动时可跳过）。选上面分支或点「启用前端打包」即加入。"))\r
                  )\r
                )\r
              ),\r
\r
              h("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" } },\r
                h("button", { className: "rc-btn-primary", disabled: busyAction !== "", onClick: () => doStartBuild() }, h(Icon, { name: "rocket", size: 16 }), busyAction === "build" ? tRc("启动中… (") + elapsedSec + "s)" : tRc("开始打包")),\r
                h("button", { className: "rc-btn", style: { padding: "10px 16px" }, disabled: busyAction !== "", onClick: doPreview }, h(Icon, { name: "terminal", size: 15 }), busyAction === "preview" ? tRc("预演中… (") + elapsedSec + "s)" : tRc("预览打包命令")),\r
                h("span", { style: { fontSize: 12, color: "var(--dsw-alias-label-secondary)" } }, wsDir.trim() ? tRc("当前模式：本地工作区打包（请留意未提交改动提示）") : tRc("当前模式：干净 worktree 打包远程已提交代码"))\r
              ),\r
\r
              preview && h("div", { className: "rc-card" },\r
                h("div", { className: "rc-card-head" },\r
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: "terminal", size: 14 })), tRc("打包命令预演（不执行构建）")),\r
                  h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const ok = await copyText(preview.command_text || ""); setBanner(ok ? { type: "ok", text: tRc("已复制预演命令") } : { type: "warn", text: tRc("复制失败，请手动选中复制") }); } }, h(Icon, { name: "copy", size: 12 }), tRc("复制命令"))\r
                ),\r
                h("div", { className: "rc-term-body rc-scroll", style: { height: "auto", maxHeight: 240 } }, preview.command_text || JSON.stringify(preview, null, 2)),\r
                preview.plan && h("div", { style: { marginTop: 10, fontSize: 12, color: "var(--dsw-alias-label-secondary)", display: "flex", gap: 12, flexWrap: "wrap" } },\r
                  preview.plan.backend && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, tRc("后端 ") + preview.plan.backend.branch + " @ " + preview.plan.backend.short_sha),\r
                  preview.plan.frontend && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, tRc("前端 ") + preview.plan.frontend.branch + " @ " + preview.plan.frontend.short_sha)\r
                )\r
              )\r
            ),\r
\r
            tab === "tasks" && h("div", { className: "rc-tasks-grid" },\r
              h("div", { className: "rc-card", style: { marginBottom: 0 } },\r
                h("div", { className: "rc-card-head" },\r
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: "clock", size: 14 })), tRc("构建历史")),\r
                  h("button", { className: "rc-btn rc-btn-sm", onClick: refreshTasks }, tRc("刷新"))\r
                ),\r
                tasks.length === 0 ? h("div", { style: { padding: "24px 6px", textAlign: "center", color: "var(--dsw-alias-label-tertiary)", fontSize: 12 } }, tRc("暂无构建记录，去「打包工作台」发起一次吧")) :\r
                  h("div", { className: "rc-scroll rc-task-history-scroll" },\r
                    tasks.map(t => {\r
                      const sm = statusMeta(t.status);\r
                      const ps = t.plan_summary || {};\r
                      return h("div", { key: t.task_id, className: "rc-task-item" + (t.task_id === selectedId ? " rc-task-on" : ""), onClick: () => { logOffsetRef.current = 0; setSelectedId(t.task_id); } },\r
                        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 5, marginBottom: 5 } },\r
                          h("div", { style: { display: "flex", alignItems: "center", gap: 5, minWidth: 0 } },\r
                            h("span", { style: { fontWeight: 600, fontSize: 12.5 } }, (ps.environment || "test").toUpperCase() + " · " + t.task_id.slice(0, 8)),\r
                            t.is_latest_success && h("span", { className: "rc-pill", title: t.delete_block_reason || tRc("最近一次成功构建默认保留，不可删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 7px", fontSize: 10.5 } }, tRc("最近成功 · 保留")),\r
                            !t.is_latest_success && !t.can_delete && ["queued", "running", "cancel_requested"].includes(t.status) && h("span", { className: "rc-pill", title: t.delete_block_reason || tRc("构建仍在进行中，必须保留，不能删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 7px", fontSize: 10.5 } }, tRc("进行中 · 保留"))\r
                          ),\r
                          h("div", { style: { display: "flex", alignItems: "center", gap: 5, flexShrink: 0 } },\r
                            h("span", { className: "rc-pill", style: { background: sm.bg, color: sm.color, padding: "1px 8px", boxShadow: sm.glow || "none" } }, h("span", { className: "rc-dot" + (sm.pulse ? " rc-dot-pulse" : ""), style: { background: sm.dot } }), sm.text),\r
                            t.can_delete && h("button", { type: "button", className: "rc-btn rc-btn-danger rc-btn-sm", style: { padding: "2px 5px", fontSize: 10.5 }, disabled: busyAction === "delete", title: tRc("删除此历史构建记录及其产物目录（不可恢复）"), "aria-label": tRc("删除历史构建 ") + t.task_id.slice(0, 8), onClick: async e => { e.stopPropagation(); await doDeleteTask(t); } }, h(Icon, { name: "trash", size: 11 }))\r
                          )\r
                        ),\r
                        h("div", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } },\r
                          [ps.backend ? tRc("后端(") + (ps.backend.modules || []).join(",") + ")" : null, ps.frontend ? tRc("前端") : null].filter(Boolean).join(" + ") || "-"),\r
                        h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", marginTop: 3 } }, String(t.started_at || t.created_at || "").replace("T", " ").slice(5, 19))\r
                      );\r
                    })\r
                  )\r
                ,\r
\r
              detail && detail.artifacts && detail.artifacts.length > 0 && h("div", { className: "rc-task-arts" },\r
                  h("div", { className: "rc-label" }, tRc("构建产物（") + detail.artifacts.length + "）"),\r
                  detail.artifacts.map((a, i) => h("div", { key: i, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "8px 10px", borderRadius: 9, background: "var(--dsw-alias-bg-layer-2)", marginBottom: 6 } },\r
                    h("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 } },\r
                      h("span", { className: "rc-icon-box", style: { width: 26, height: 26 } }, h(Icon, { name: "package", size: 14 })),\r
                      h("div", { style: { minWidth: 0 } },\r
                        h("div", { style: { fontSize: 12, fontWeight: 600 } }, a.name, h("span", { style: { fontWeight: 400, color: "var(--dsw-alias-label-secondary)", marginLeft: 8 } }, fmtSize(a.size))),\r
                        h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", wordBreak: "break-all" } }, a.path)\r
                      )\r
                    ),\r
                    h("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } },\r
                      a.id && backendBase && h("a", { className: "rc-btn rc-btn-sm", href: backendBase + "/api/artifacts/" + a.id + "/download", style: { textDecoration: "none" }, title: tRc("在浏览器中下载该物料") }, h(Icon, { name: "download", size: 11 }), tRc("下载")),\r
                      h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const ok = await copyText(a.path); setBanner(ok ? { type: "ok", text: tRc("已复制产物路径：") + a.path } : { type: "warn", text: tRc("复制失败，请手动选中路径复制") }); } }, h(Icon, { name: "copy", size: 11 }), tRc("复制"))\r
                    )\r
                  ))\r
                )\r
              ),\r
\r
              h("div", { className: "rc-card", style: { marginBottom: 0 } },\r
                h("div", { className: "rc-card-head" },\r
                  h("div", { className: "rc-card-title" },\r
                    h("span", { className: "rc-icon-box" }, h(Icon, { name: "terminal", size: 14 })),\r
                    tRc("构建详情与实时日志"),\r
                    detail && h("span", { className: "rc-pill", style: { background: statusMeta(detail.status).bg, color: statusMeta(detail.status).color, boxShadow: statusMeta(detail.status).glow || "none" } }, statusMeta(detail.status).text),\r
                    detail && detail.is_latest_success && h("span", { className: "rc-pill", title: detail.delete_block_reason || tRc("最近一次成功构建默认保留，不可删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 8px" } }, tRc("最近成功 · 默认保留")),\r
                    detail && !detail.is_latest_success && !detail.can_delete && isActiveDetail && h("span", { className: "rc-pill", title: detail.delete_block_reason || tRc("构建仍在进行中，必须保留，不能删除"), style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 8px" } }, tRc("进行中 · 保留"))\r
                  ),\r
                  selectedId && h("div", { style: { display: "flex", gap: 7, flexWrap: "wrap" } },\r
                    h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const lg = await runTool("rc_logs", { task_id: selectedId, tail_bytes: 65536 }); setLogText(lg.content || ""); logOffsetRef.current = lg.offset || 0; autoScrollRef.current = true; if (logBoxRef.current) logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight; } }, tRc("拉到底部")),\r
                    backendBase && h("a", { className: "rc-btn rc-btn-sm", href: backendBase + "/api/builds/" + encodeURIComponent(selectedId) + "/log/download", style: { textDecoration: "none" }, title: tRc("在浏览器中下载该任务的完整构建日志") }, h(Icon, { name: "download", size: 12 }), tRc("下载日志")),\r
                    h("button", { className: "rc-btn rc-btn-sm", disabled: busyAction === "open", onClick: () => doOpen("folder") }, h(Icon, { name: "folder", size: 12 }), tRc("产物目录")),\r
                    h("button", { className: "rc-btn rc-btn-sm", disabled: busyAction === "open", onClick: () => doOpen("bundle") }, h(Icon, { name: "package", size: 12 }), tRc("物料包")),\r
                    detail && detail.can_delete && h("button", { className: "rc-btn rc-btn-danger rc-btn-sm", disabled: busyAction === "delete", title: tRc("删除此历史构建记录及其产物目录（不可恢复）"), onClick: () => doDeleteTask(detail) }, h(Icon, { name: "trash", size: 11 }), busyAction === "delete" ? tRc("删除中…") : tRc("删除历史构建")),\r
                    isActiveDetail && h("button", { className: "rc-btn rc-btn-danger rc-btn-sm", onClick: doCancel }, h(Icon, { name: "stop", size: 11 }), tRc("取消构建"))\r
                  )\r
                ),\r
                isActiveDetail && h("div", { className: "rc-progress", style: { marginBottom: 12 } }, h("div", { className: "rc-progress-bar" })),\r
                detail && detail.error && h("div", { className: "rc-banner rc-banner-err" }, h("span", null, tRc("失败原因：") + detail.error)),\r
                logErr && h("div", { style: { fontSize: 11.5, color: T.warn, marginBottom: 6 } }, logErr),\r
                selectedId ? h("div", { className: "rc-term-body rc-scroll rc-task-log-term", ref: logBoxRef, onScroll: e => { const el = e.currentTarget; autoScrollRef.current = (el.scrollHeight - el.scrollTop - el.clientHeight) < 40; } }, logText || tRc("正在加载日志…")) : h("div", { style: { padding: 40, textAlign: "center", color: "var(--dsw-alias-label-tertiary)" } }, tRc("请选择左侧任务查看日志与产物"))\r
              ),\r
            ),\r
\r
            tab === "config" && h(ProjectReposPanel, { sessionCwd }),\r
            tab === "config" && h(PolicyPanel, {}),\r
            tab === "config" && h(ConfigPanel, {\r
              effective,\r
              onDirtyChange: (d) => { configDirtyRef.current = d; },\r
              onSaved: async () => { await refreshDashboard(wsDir); },\r
            })\r
          )\r
        )\r
      );\r
    }\r
\r
    return {\r
      inject: ["slots"],\r
      apply(ctx) {\r
        ctx.slots.inject("conversation.view", () => ctx.slots.register({\r
          name: "conversation.view",\r
          id: "release-center",\r
          order: 20,\r
          label: () => tRc("打包中心"),\r
        }, ReleaseCenterView));\r
      },\r
    };\r
  },\r
});\r
`;let Is=null;window.__ModuleLoader__={load(e){Is=e}};const Ua=document.getElementById("app");try{if(new Function(kp)(),!Is)throw new Error("打包面板脚本未注册");const e=Is.factory(n=>{if(n==="react")return Di;throw new Error("打包面板请求了未提供的模块: "+n)});let r=null;if(e.apply({slots:{inject(n,t){t()},register(n,t){r=t}}}),!r)throw new Error("打包面板未注册视图组件");Zc(Ua).render(Di.createElement(r))}catch(e){Ua.innerHTML="";const r=document.createElement("div");r.style.cssText="margin:48px auto;max-width:640px;padding:24px 28px;border:1px solid #f2c5c1;background:#fdf0ef;border-radius:12px;color:#7a1a12;font-family:sans-serif;line-height:1.7;",r.textContent="打包中心网页端加载失败："+(e&&e.message?e.message:String(e))+"。请刷新重试，或检查本地打包服务日志。",Ua.appendChild(r)}
