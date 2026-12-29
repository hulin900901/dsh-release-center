(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function nu(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ws={exports:{}},T={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gt=Symbol.for("react.element"),tu=Symbol.for("react.portal"),ru=Symbol.for("react.fragment"),au=Symbol.for("react.strict_mode"),lu=Symbol.for("react.profiler"),iu=Symbol.for("react.provider"),su=Symbol.for("react.context"),ou=Symbol.for("react.forward_ref"),cu=Symbol.for("react.suspense"),uu=Symbol.for("react.memo"),du=Symbol.for("react.lazy"),Ri=Symbol.iterator;function pu(e){return e===null||typeof e!="object"?null:(e=Ri&&e[Ri]||e["@@iterator"],typeof e=="function"?e:null)}var Us={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hs=Object.assign,Vs={};function rt(e,n,t){this.props=e,this.context=n,this.refs=Vs,this.updater=t||Us}rt.prototype.isReactComponent={};rt.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};rt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function $s(){}$s.prototype=rt.prototype;function Fl(e,n,t){this.props=e,this.context=n,this.refs=Vs,this.updater=t||Us}var Ll=Fl.prototype=new $s;Ll.constructor=Fl;Hs(Ll,rt.prototype);Ll.isPureReactComponent=!0;var Mi=Array.isArray,Gs=Object.prototype.hasOwnProperty,Al={current:null},Qs={key:!0,ref:!0,__self:!0,__source:!0};function Ks(e,n,t){var r,a={},l=null,i=null;if(n!=null)for(r in n.ref!==void 0&&(i=n.ref),n.key!==void 0&&(l=""+n.key),n)Gs.call(n,r)&&!Qs.hasOwnProperty(r)&&(a[r]=n[r]);var s=arguments.length-2;if(s===1)a.children=t;else if(1<s){for(var o=Array(s),u=0;u<s;u++)o[u]=arguments[u+2];a.children=o}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)a[r]===void 0&&(a[r]=s[r]);return{$$typeof:Gt,type:e,key:l,ref:i,props:a,_owner:Al.current}}function fu(e,n){return{$$typeof:Gt,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function Ol(e){return typeof e=="object"&&e!==null&&e.$$typeof===Gt}function hu(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Pi=/\/+/g;function ga(e,n){return typeof e=="object"&&e!==null&&e.key!=null?hu(""+e.key):n.toString(36)}function gr(e,n,t,r,a){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(l){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Gt:case tu:i=!0}}if(i)return i=e,a=a(i),e=r===""?"."+ga(i,0):r,Mi(a)?(t="",e!=null&&(t=e.replace(Pi,"$&/")+"/"),gr(a,n,t,"",function(u){return u})):a!=null&&(Ol(a)&&(a=fu(a,t+(!a.key||i&&i.key===a.key?"":(""+a.key).replace(Pi,"$&/")+"/")+e)),n.push(a)),1;if(i=0,r=r===""?".":r+":",Mi(e))for(var s=0;s<e.length;s++){l=e[s];var o=r+ga(l,s);i+=gr(l,n,t,o,a)}else if(o=pu(e),typeof o=="function")for(e=o.call(e),s=0;!(l=e.next()).done;)l=l.value,o=r+ga(l,s++),i+=gr(l,n,t,o,a);else if(l==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return i}function qt(e,n,t){if(e==null)return e;var r=[],a=0;return gr(e,r,"","",function(l){return n.call(t,l,a++)}),r}function mu(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var ie={current:null},vr={transition:null},gu={ReactCurrentDispatcher:ie,ReactCurrentBatchConfig:vr,ReactCurrentOwner:Al};function Ys(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:qt,forEach:function(e,n,t){qt(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return qt(e,function(){n++}),n},toArray:function(e){return qt(e,function(n){return n})||[]},only:function(e){if(!Ol(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=rt;T.Fragment=ru;T.Profiler=lu;T.PureComponent=Fl;T.StrictMode=au;T.Suspense=cu;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gu;T.act=Ys;T.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Hs({},e.props),a=e.key,l=e.ref,i=e._owner;if(n!=null){if(n.ref!==void 0&&(l=n.ref,i=Al.current),n.key!==void 0&&(a=""+n.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(o in n)Gs.call(n,o)&&!Qs.hasOwnProperty(o)&&(r[o]=n[o]===void 0&&s!==void 0?s[o]:n[o])}var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){s=Array(o);for(var u=0;u<o;u++)s[u]=arguments[u+2];r.children=s}return{$$typeof:Gt,type:e.type,key:a,ref:l,props:r,_owner:i}};T.createContext=function(e){return e={$$typeof:su,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:iu,_context:e},e.Consumer=e};T.createElement=Ks;T.createFactory=function(e){var n=Ks.bind(null,e);return n.type=e,n};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:ou,render:e}};T.isValidElement=Ol;T.lazy=function(e){return{$$typeof:du,_payload:{_status:-1,_result:e},_init:mu}};T.memo=function(e,n){return{$$typeof:uu,type:e,compare:n===void 0?null:n}};T.startTransition=function(e){var n=vr.transition;vr.transition={};try{e()}finally{vr.transition=n}};T.unstable_act=Ys;T.useCallback=function(e,n){return ie.current.useCallback(e,n)};T.useContext=function(e){return ie.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return ie.current.useDeferredValue(e)};T.useEffect=function(e,n){return ie.current.useEffect(e,n)};T.useId=function(){return ie.current.useId()};T.useImperativeHandle=function(e,n,t){return ie.current.useImperativeHandle(e,n,t)};T.useInsertionEffect=function(e,n){return ie.current.useInsertionEffect(e,n)};T.useLayoutEffect=function(e,n){return ie.current.useLayoutEffect(e,n)};T.useMemo=function(e,n){return ie.current.useMemo(e,n)};T.useReducer=function(e,n,t){return ie.current.useReducer(e,n,t)};T.useRef=function(e){return ie.current.useRef(e)};T.useState=function(e){return ie.current.useState(e)};T.useSyncExternalStore=function(e,n,t){return ie.current.useSyncExternalStore(e,n,t)};T.useTransition=function(){return ie.current.useTransition()};T.version="18.3.1";Ws.exports=T;var Xs=Ws.exports;const Ii=nu(Xs);var Js={exports:{}},ve={},Zs={exports:{}},qs={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(S,z){var B=S.length;S.push(z);e:for(;0<B;){var H=B-1>>>1,K=S[H];if(0<a(K,z))S[H]=z,S[B]=K,B=H;else break e}}function t(S){return S.length===0?null:S[0]}function r(S){if(S.length===0)return null;var z=S[0],B=S.pop();if(B!==z){S[0]=B;e:for(var H=0,K=S.length,Jt=K>>>1;H<Jt;){var mn=2*(H+1)-1,ma=S[mn],gn=mn+1,Zt=S[gn];if(0>a(ma,B))gn<K&&0>a(Zt,ma)?(S[H]=Zt,S[gn]=B,H=gn):(S[H]=ma,S[mn]=B,H=mn);else if(gn<K&&0>a(Zt,B))S[H]=Zt,S[gn]=B,H=gn;else break e}}return z}function a(S,z){var B=S.sortIndex-z.sortIndex;return B!==0?B:S.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var i=Date,s=i.now();e.unstable_now=function(){return i.now()-s}}var o=[],u=[],m=1,h=null,f=3,y=!1,b=!1,w=!1,F=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(S){for(var z=t(u);z!==null;){if(z.callback===null)r(u);else if(z.startTime<=S)r(u),z.sortIndex=z.expirationTime,n(o,z);else break;z=t(u)}}function g(S){if(w=!1,p(S),!b)if(t(o)!==null)b=!0,fa(k);else{var z=t(u);z!==null&&ha(g,z.startTime-S)}}function k(S,z){b=!1,w&&(w=!1,d(_),_=-1),y=!0;var B=f;try{for(p(z),h=t(o);h!==null&&(!(h.expirationTime>z)||S&&!Ne());){var H=h.callback;if(typeof H=="function"){h.callback=null,f=h.priorityLevel;var K=H(h.expirationTime<=z);z=e.unstable_now(),typeof K=="function"?h.callback=K:h===t(o)&&r(o),p(z)}else r(o);h=t(o)}if(h!==null)var Jt=!0;else{var mn=t(u);mn!==null&&ha(g,mn.startTime-z),Jt=!1}return Jt}finally{h=null,f=B,y=!1}}var C=!1,N=null,_=-1,U=5,E=-1;function Ne(){return!(e.unstable_now()-E<U)}function it(){if(N!==null){var S=e.unstable_now();E=S;var z=!0;try{z=N(!0,S)}finally{z?st():(C=!1,N=null)}}else C=!1}var st;if(typeof c=="function")st=function(){c(it)};else if(typeof MessageChannel<"u"){var Ei=new MessageChannel,eu=Ei.port2;Ei.port1.onmessage=it,st=function(){eu.postMessage(null)}}else st=function(){F(it,0)};function fa(S){N=S,C||(C=!0,st())}function ha(S,z){_=F(function(){S(e.unstable_now())},z)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(S){S.callback=null},e.unstable_continueExecution=function(){b||y||(b=!0,fa(k))},e.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<S?Math.floor(1e3/S):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return t(o)},e.unstable_next=function(S){switch(f){case 1:case 2:case 3:var z=3;break;default:z=f}var B=f;f=z;try{return S()}finally{f=B}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(S,z){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var B=f;f=S;try{return z()}finally{f=B}},e.unstable_scheduleCallback=function(S,z,B){var H=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?H+B:H):B=H,S){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=B+K,S={id:m++,callback:z,priorityLevel:S,startTime:B,expirationTime:K,sortIndex:-1},B>H?(S.sortIndex=B,n(u,S),t(o)===null&&S===t(u)&&(w?(d(_),_=-1):w=!0,ha(g,B-H))):(S.sortIndex=K,n(o,S),b||y||(b=!0,fa(k))),S},e.unstable_shouldYield=Ne,e.unstable_wrapCallback=function(S){var z=f;return function(){var B=f;f=z;try{return S.apply(this,arguments)}finally{f=B}}}})(qs);Zs.exports=qs;var vu=Zs.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yu=Xs,ge=vu;function v(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var eo=new Set,Tt={};function Tn(e,n){Xn(e,n),Xn(e+"Capture",n)}function Xn(e,n){for(Tt[e]=n,e=0;e<n.length;e++)eo.add(n[e])}var He=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ha=Object.prototype.hasOwnProperty,bu=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Di={},Fi={};function wu(e){return Ha.call(Fi,e)?!0:Ha.call(Di,e)?!1:bu.test(e)?Fi[e]=!0:(Di[e]=!0,!1)}function xu(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ku(e,n,t,r){if(n===null||typeof n>"u"||xu(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function se(e,n,t,r,a,l,i){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=l,this.removeEmptyString=i}var q={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){q[e]=new se(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];q[n]=new se(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){q[e]=new se(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){q[e]=new se(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){q[e]=new se(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){q[e]=new se(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){q[e]=new se(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){q[e]=new se(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){q[e]=new se(e,5,!1,e.toLowerCase(),null,!1,!1)});var jl=/[\-:]([a-z])/g;function Wl(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(jl,Wl);q[n]=new se(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(jl,Wl);q[n]=new se(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(jl,Wl);q[n]=new se(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){q[e]=new se(e,1,!1,e.toLowerCase(),null,!1,!1)});q.xlinkHref=new se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){q[e]=new se(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ul(e,n,t,r){var a=q.hasOwnProperty(n)?q[n]:null;(a!==null?a.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ku(n,t,a,r)&&(t=null),r||a===null?wu(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):a.mustUseProperty?e[a.propertyName]=t===null?a.type===3?!1:"":t:(n=a.attributeName,r=a.attributeNamespace,t===null?e.removeAttribute(n):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var Qe=yu.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,er=Symbol.for("react.element"),Mn=Symbol.for("react.portal"),Pn=Symbol.for("react.fragment"),Hl=Symbol.for("react.strict_mode"),Va=Symbol.for("react.profiler"),no=Symbol.for("react.provider"),to=Symbol.for("react.context"),Vl=Symbol.for("react.forward_ref"),$a=Symbol.for("react.suspense"),Ga=Symbol.for("react.suspense_list"),$l=Symbol.for("react.memo"),Ye=Symbol.for("react.lazy"),ro=Symbol.for("react.offscreen"),Li=Symbol.iterator;function ot(e){return e===null||typeof e!="object"?null:(e=Li&&e[Li]||e["@@iterator"],typeof e=="function"?e:null)}var j=Object.assign,va;function gt(e){if(va===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);va=n&&n[1]||""}return`
`+va+e}var ya=!1;function ba(e,n){if(!e||ya)return"";ya=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(u){var r=u}Reflect.construct(e,[],n)}else{try{n.call()}catch(u){r=u}e.call(n.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),l=r.stack.split(`
`),i=a.length-1,s=l.length-1;1<=i&&0<=s&&a[i]!==l[s];)s--;for(;1<=i&&0<=s;i--,s--)if(a[i]!==l[s]){if(i!==1||s!==1)do if(i--,s--,0>s||a[i]!==l[s]){var o=`
`+a[i].replace(" at new "," at ");return e.displayName&&o.includes("<anonymous>")&&(o=o.replace("<anonymous>",e.displayName)),o}while(1<=i&&0<=s);break}}}finally{ya=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?gt(e):""}function Su(e){switch(e.tag){case 5:return gt(e.type);case 16:return gt("Lazy");case 13:return gt("Suspense");case 19:return gt("SuspenseList");case 0:case 2:case 15:return e=ba(e.type,!1),e;case 11:return e=ba(e.type.render,!1),e;case 1:return e=ba(e.type,!0),e;default:return""}}function Qa(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Pn:return"Fragment";case Mn:return"Portal";case Va:return"Profiler";case Hl:return"StrictMode";case $a:return"Suspense";case Ga:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case to:return(e.displayName||"Context")+".Consumer";case no:return(e._context.displayName||"Context")+".Provider";case Vl:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $l:return n=e.displayName||null,n!==null?n:Qa(e.type)||"Memo";case Ye:n=e._payload,e=e._init;try{return Qa(e(n))}catch{}}return null}function Cu(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Qa(n);case 8:return n===Hl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function un(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ao(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Nu(e){var n=ao(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,l=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return a.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function nr(e){e._valueTracker||(e._valueTracker=Nu(e))}function lo(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=ao(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function Br(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ka(e,n){var t=n.checked;return j({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function Ai(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=un(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function io(e,n){n=n.checked,n!=null&&Ul(e,"checked",n,!1)}function Ya(e,n){io(e,n);var t=un(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Xa(e,n.type,t):n.hasOwnProperty("defaultValue")&&Xa(e,n.type,un(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function Oi(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Xa(e,n,t){(n!=="number"||Br(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var vt=Array.isArray;function Vn(e,n,t,r){if(e=e.options,n){n={};for(var a=0;a<t.length;a++)n["$"+t[a]]=!0;for(t=0;t<e.length;t++)a=n.hasOwnProperty("$"+e[t].value),e[t].selected!==a&&(e[t].selected=a),a&&r&&(e[t].defaultSelected=!0)}else{for(t=""+un(t),n=null,a=0;a<e.length;a++){if(e[a].value===t){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}n!==null||e[a].disabled||(n=e[a])}n!==null&&(n.selected=!0)}}function Ja(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(v(91));return j({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ji(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(v(92));if(vt(t)){if(1<t.length)throw Error(v(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:un(t)}}function so(e,n){var t=un(n.value),r=un(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Wi(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function oo(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Za(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?oo(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var tr,co=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,a){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,a)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for(tr=tr||document.createElement("div"),tr.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=tr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function Et(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var wt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},_u=["Webkit","ms","Moz","O"];Object.keys(wt).forEach(function(e){_u.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),wt[n]=wt[e]})});function uo(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||wt.hasOwnProperty(e)&&wt[e]?(""+n).trim():n+"px"}function po(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,a=uo(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,a):e[t]=a}}var zu=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qa(e,n){if(n){if(zu[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(v(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(v(61))}if(n.style!=null&&typeof n.style!="object")throw Error(v(62))}}function el(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nl=null;function Gl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var tl=null,$n=null,Gn=null;function Ui(e){if(e=Yt(e)){if(typeof tl!="function")throw Error(v(280));var n=e.stateNode;n&&(n=ta(n),tl(e.stateNode,e.type,n))}}function fo(e){$n?Gn?Gn.push(e):Gn=[e]:$n=e}function ho(){if($n){var e=$n,n=Gn;if(Gn=$n=null,Ui(e),n)for(e=0;e<n.length;e++)Ui(n[e])}}function mo(e,n){return e(n)}function go(){}var wa=!1;function vo(e,n,t){if(wa)return e(n,t);wa=!0;try{return mo(e,n,t)}finally{wa=!1,($n!==null||Gn!==null)&&(go(),ho())}}function Rt(e,n){var t=e.stateNode;if(t===null)return null;var r=ta(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(v(231,n,typeof t));return t}var rl=!1;if(He)try{var ct={};Object.defineProperty(ct,"passive",{get:function(){rl=!0}}),window.addEventListener("test",ct,ct),window.removeEventListener("test",ct,ct)}catch{rl=!1}function Bu(e,n,t,r,a,l,i,s,o){var u=Array.prototype.slice.call(arguments,3);try{n.apply(t,u)}catch(m){this.onError(m)}}var xt=!1,Tr=null,Er=!1,al=null,Tu={onError:function(e){xt=!0,Tr=e}};function Eu(e,n,t,r,a,l,i,s,o){xt=!1,Tr=null,Bu.apply(Tu,arguments)}function Ru(e,n,t,r,a,l,i,s,o){if(Eu.apply(this,arguments),xt){if(xt){var u=Tr;xt=!1,Tr=null}else throw Error(v(198));Er||(Er=!0,al=u)}}function En(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function yo(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Hi(e){if(En(e)!==e)throw Error(v(188))}function Mu(e){var n=e.alternate;if(!n){if(n=En(e),n===null)throw Error(v(188));return n!==e?null:e}for(var t=e,r=n;;){var a=t.return;if(a===null)break;var l=a.alternate;if(l===null){if(r=a.return,r!==null){t=r;continue}break}if(a.child===l.child){for(l=a.child;l;){if(l===t)return Hi(a),e;if(l===r)return Hi(a),n;l=l.sibling}throw Error(v(188))}if(t.return!==r.return)t=a,r=l;else{for(var i=!1,s=a.child;s;){if(s===t){i=!0,t=a,r=l;break}if(s===r){i=!0,r=a,t=l;break}s=s.sibling}if(!i){for(s=l.child;s;){if(s===t){i=!0,t=l,r=a;break}if(s===r){i=!0,r=l,t=a;break}s=s.sibling}if(!i)throw Error(v(189))}}if(t.alternate!==r)throw Error(v(190))}if(t.tag!==3)throw Error(v(188));return t.stateNode.current===t?e:n}function bo(e){return e=Mu(e),e!==null?wo(e):null}function wo(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=wo(e);if(n!==null)return n;e=e.sibling}return null}var xo=ge.unstable_scheduleCallback,Vi=ge.unstable_cancelCallback,Pu=ge.unstable_shouldYield,Iu=ge.unstable_requestPaint,V=ge.unstable_now,Du=ge.unstable_getCurrentPriorityLevel,Ql=ge.unstable_ImmediatePriority,ko=ge.unstable_UserBlockingPriority,Rr=ge.unstable_NormalPriority,Fu=ge.unstable_LowPriority,So=ge.unstable_IdlePriority,Zr=null,Fe=null;function Lu(e){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(Zr,e,void 0,(e.current.flags&128)===128)}catch{}}var Ee=Math.clz32?Math.clz32:ju,Au=Math.log,Ou=Math.LN2;function ju(e){return e>>>=0,e===0?32:31-(Au(e)/Ou|0)|0}var rr=64,ar=4194304;function yt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Mr(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,a=e.suspendedLanes,l=e.pingedLanes,i=t&268435455;if(i!==0){var s=i&~a;s!==0?r=yt(s):(l&=i,l!==0&&(r=yt(l)))}else i=t&~a,i!==0?r=yt(i):l!==0&&(r=yt(l));if(r===0)return 0;if(n!==0&&n!==r&&!(n&a)&&(a=r&-r,l=n&-n,a>=l||a===16&&(l&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-Ee(n),a=1<<t,r|=e[t],n&=~a;return r}function Wu(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Uu(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-Ee(l),s=1<<i,o=a[i];o===-1?(!(s&t)||s&r)&&(a[i]=Wu(s,n)):o<=n&&(e.expiredLanes|=s),l&=~s}}function ll(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Co(){var e=rr;return rr<<=1,!(rr&4194240)&&(rr=64),e}function xa(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Qt(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-Ee(n),e[n]=t}function Hu(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var a=31-Ee(t),l=1<<a;n[a]=0,r[a]=-1,e[a]=-1,t&=~l}}function Kl(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-Ee(t),a=1<<r;a&n|e[r]&n&&(e[r]|=n),t&=~a}}var M=0;function No(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var _o,Yl,zo,Bo,To,il=!1,lr=[],nn=null,tn=null,rn=null,Mt=new Map,Pt=new Map,Je=[],Vu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $i(e,n){switch(e){case"focusin":case"focusout":nn=null;break;case"dragenter":case"dragleave":tn=null;break;case"mouseover":case"mouseout":rn=null;break;case"pointerover":case"pointerout":Mt.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pt.delete(n.pointerId)}}function ut(e,n,t,r,a,l){return e===null||e.nativeEvent!==l?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:l,targetContainers:[a]},n!==null&&(n=Yt(n),n!==null&&Yl(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,a!==null&&n.indexOf(a)===-1&&n.push(a),e)}function $u(e,n,t,r,a){switch(n){case"focusin":return nn=ut(nn,e,n,t,r,a),!0;case"dragenter":return tn=ut(tn,e,n,t,r,a),!0;case"mouseover":return rn=ut(rn,e,n,t,r,a),!0;case"pointerover":var l=a.pointerId;return Mt.set(l,ut(Mt.get(l)||null,e,n,t,r,a)),!0;case"gotpointercapture":return l=a.pointerId,Pt.set(l,ut(Pt.get(l)||null,e,n,t,r,a)),!0}return!1}function Eo(e){var n=bn(e.target);if(n!==null){var t=En(n);if(t!==null){if(n=t.tag,n===13){if(n=yo(t),n!==null){e.blockedOn=n,To(e.priority,function(){zo(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function yr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=sl(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);nl=r,t.target.dispatchEvent(r),nl=null}else return n=Yt(t),n!==null&&Yl(n),e.blockedOn=t,!1;n.shift()}return!0}function Gi(e,n,t){yr(e)&&t.delete(n)}function Gu(){il=!1,nn!==null&&yr(nn)&&(nn=null),tn!==null&&yr(tn)&&(tn=null),rn!==null&&yr(rn)&&(rn=null),Mt.forEach(Gi),Pt.forEach(Gi)}function dt(e,n){e.blockedOn===n&&(e.blockedOn=null,il||(il=!0,ge.unstable_scheduleCallback(ge.unstable_NormalPriority,Gu)))}function It(e){function n(a){return dt(a,e)}if(0<lr.length){dt(lr[0],e);for(var t=1;t<lr.length;t++){var r=lr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(nn!==null&&dt(nn,e),tn!==null&&dt(tn,e),rn!==null&&dt(rn,e),Mt.forEach(n),Pt.forEach(n),t=0;t<Je.length;t++)r=Je[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<Je.length&&(t=Je[0],t.blockedOn===null);)Eo(t),t.blockedOn===null&&Je.shift()}var Qn=Qe.ReactCurrentBatchConfig,Pr=!0;function Qu(e,n,t,r){var a=M,l=Qn.transition;Qn.transition=null;try{M=1,Xl(e,n,t,r)}finally{M=a,Qn.transition=l}}function Ku(e,n,t,r){var a=M,l=Qn.transition;Qn.transition=null;try{M=4,Xl(e,n,t,r)}finally{M=a,Qn.transition=l}}function Xl(e,n,t,r){if(Pr){var a=sl(e,n,t,r);if(a===null)Ra(e,n,r,Ir,t),$i(e,r);else if($u(a,e,n,t,r))r.stopPropagation();else if($i(e,r),n&4&&-1<Vu.indexOf(e)){for(;a!==null;){var l=Yt(a);if(l!==null&&_o(l),l=sl(e,n,t,r),l===null&&Ra(e,n,r,Ir,t),l===a)break;a=l}a!==null&&r.stopPropagation()}else Ra(e,n,r,null,t)}}var Ir=null;function sl(e,n,t,r){if(Ir=null,e=Gl(r),e=bn(e),e!==null)if(n=En(e),n===null)e=null;else if(t=n.tag,t===13){if(e=yo(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return Ir=e,null}function Ro(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Du()){case Ql:return 1;case ko:return 4;case Rr:case Fu:return 16;case So:return 536870912;default:return 16}default:return 16}}var qe=null,Jl=null,br=null;function Mo(){if(br)return br;var e,n=Jl,t=n.length,r,a="value"in qe?qe.value:qe.textContent,l=a.length;for(e=0;e<t&&n[e]===a[e];e++);var i=t-e;for(r=1;r<=i&&n[t-r]===a[l-r];r++);return br=a.slice(e,1<r?1-r:void 0)}function wr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ir(){return!0}function Qi(){return!1}function ye(e){function n(t,r,a,l,i){this._reactName=t,this._targetInst=a,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(l):l[s]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?ir:Qi,this.isPropagationStopped=Qi,this}return j(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ir)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ir)},persist:function(){},isPersistent:ir}),n}var at={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zl=ye(at),Kt=j({},at,{view:0,detail:0}),Yu=ye(Kt),ka,Sa,pt,qr=j({},Kt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ql,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==pt&&(pt&&e.type==="mousemove"?(ka=e.screenX-pt.screenX,Sa=e.screenY-pt.screenY):Sa=ka=0,pt=e),ka)},movementY:function(e){return"movementY"in e?e.movementY:Sa}}),Ki=ye(qr),Xu=j({},qr,{dataTransfer:0}),Ju=ye(Xu),Zu=j({},Kt,{relatedTarget:0}),Ca=ye(Zu),qu=j({},at,{animationName:0,elapsedTime:0,pseudoElement:0}),ed=ye(qu),nd=j({},at,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),td=ye(nd),rd=j({},at,{data:0}),Yi=ye(rd),ad={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ld={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},id={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sd(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=id[e])?!!n[e]:!1}function ql(){return sd}var od=j({},Kt,{key:function(e){if(e.key){var n=ad[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=wr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ld[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ql,charCode:function(e){return e.type==="keypress"?wr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cd=ye(od),ud=j({},qr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xi=ye(ud),dd=j({},Kt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ql}),pd=ye(dd),fd=j({},at,{propertyName:0,elapsedTime:0,pseudoElement:0}),hd=ye(fd),md=j({},qr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gd=ye(md),vd=[9,13,27,32],ei=He&&"CompositionEvent"in window,kt=null;He&&"documentMode"in document&&(kt=document.documentMode);var yd=He&&"TextEvent"in window&&!kt,Po=He&&(!ei||kt&&8<kt&&11>=kt),Ji=" ",Zi=!1;function Io(e,n){switch(e){case"keyup":return vd.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Do(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var In=!1;function bd(e,n){switch(e){case"compositionend":return Do(n);case"keypress":return n.which!==32?null:(Zi=!0,Ji);case"textInput":return e=n.data,e===Ji&&Zi?null:e;default:return null}}function wd(e,n){if(In)return e==="compositionend"||!ei&&Io(e,n)?(e=Mo(),br=Jl=qe=null,In=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Po&&n.locale!=="ko"?null:n.data;default:return null}}var xd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qi(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!xd[e.type]:n==="textarea"}function Fo(e,n,t,r){fo(r),n=Dr(n,"onChange"),0<n.length&&(t=new Zl("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var St=null,Dt=null;function kd(e){Qo(e,0)}function ea(e){var n=Ln(e);if(lo(n))return e}function Sd(e,n){if(e==="change")return n}var Lo=!1;if(He){var Na;if(He){var _a="oninput"in document;if(!_a){var es=document.createElement("div");es.setAttribute("oninput","return;"),_a=typeof es.oninput=="function"}Na=_a}else Na=!1;Lo=Na&&(!document.documentMode||9<document.documentMode)}function ns(){St&&(St.detachEvent("onpropertychange",Ao),Dt=St=null)}function Ao(e){if(e.propertyName==="value"&&ea(Dt)){var n=[];Fo(n,Dt,e,Gl(e)),vo(kd,n)}}function Cd(e,n,t){e==="focusin"?(ns(),St=n,Dt=t,St.attachEvent("onpropertychange",Ao)):e==="focusout"&&ns()}function Nd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ea(Dt)}function _d(e,n){if(e==="click")return ea(n)}function zd(e,n){if(e==="input"||e==="change")return ea(n)}function Bd(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Me=typeof Object.is=="function"?Object.is:Bd;function Ft(e,n){if(Me(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var a=t[r];if(!Ha.call(n,a)||!Me(e[a],n[a]))return!1}return!0}function ts(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rs(e,n){var t=ts(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ts(t)}}function Oo(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Oo(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function jo(){for(var e=window,n=Br();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Br(e.document)}return n}function ni(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function Td(e){var n=jo(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Oo(t.ownerDocument.documentElement,t)){if(r!==null&&ni(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var a=t.textContent.length,l=Math.min(r.start,a);r=r.end===void 0?l:Math.min(r.end,a),!e.extend&&l>r&&(a=r,r=l,l=a),a=rs(t,l);var i=rs(t,r);a&&i&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(n=n.createRange(),n.setStart(a.node,a.offset),e.removeAllRanges(),l>r?(e.addRange(n),e.extend(i.node,i.offset)):(n.setEnd(i.node,i.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ed=He&&"documentMode"in document&&11>=document.documentMode,Dn=null,ol=null,Ct=null,cl=!1;function as(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;cl||Dn==null||Dn!==Br(r)||(r=Dn,"selectionStart"in r&&ni(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ct&&Ft(Ct,r)||(Ct=r,r=Dr(ol,"onSelect"),0<r.length&&(n=new Zl("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=Dn)))}function sr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Fn={animationend:sr("Animation","AnimationEnd"),animationiteration:sr("Animation","AnimationIteration"),animationstart:sr("Animation","AnimationStart"),transitionend:sr("Transition","TransitionEnd")},za={},Wo={};He&&(Wo=document.createElement("div").style,"AnimationEvent"in window||(delete Fn.animationend.animation,delete Fn.animationiteration.animation,delete Fn.animationstart.animation),"TransitionEvent"in window||delete Fn.transitionend.transition);function na(e){if(za[e])return za[e];if(!Fn[e])return e;var n=Fn[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Wo)return za[e]=n[t];return e}var Uo=na("animationend"),Ho=na("animationiteration"),Vo=na("animationstart"),$o=na("transitionend"),Go=new Map,ls="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pn(e,n){Go.set(e,n),Tn(n,[e])}for(var Ba=0;Ba<ls.length;Ba++){var Ta=ls[Ba],Rd=Ta.toLowerCase(),Md=Ta[0].toUpperCase()+Ta.slice(1);pn(Rd,"on"+Md)}pn(Uo,"onAnimationEnd");pn(Ho,"onAnimationIteration");pn(Vo,"onAnimationStart");pn("dblclick","onDoubleClick");pn("focusin","onFocus");pn("focusout","onBlur");pn($o,"onTransitionEnd");Xn("onMouseEnter",["mouseout","mouseover"]);Xn("onMouseLeave",["mouseout","mouseover"]);Xn("onPointerEnter",["pointerout","pointerover"]);Xn("onPointerLeave",["pointerout","pointerover"]);Tn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Tn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Tn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Tn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Tn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Tn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Pd=new Set("cancel close invalid load scroll toggle".split(" ").concat(bt));function is(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,Ru(r,n,void 0,e),e.currentTarget=null}function Qo(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],a=r.event;r=r.listeners;e:{var l=void 0;if(n)for(var i=r.length-1;0<=i;i--){var s=r[i],o=s.instance,u=s.currentTarget;if(s=s.listener,o!==l&&a.isPropagationStopped())break e;is(a,s,u),l=o}else for(i=0;i<r.length;i++){if(s=r[i],o=s.instance,u=s.currentTarget,s=s.listener,o!==l&&a.isPropagationStopped())break e;is(a,s,u),l=o}}}if(Er)throw e=al,Er=!1,al=null,e}function I(e,n){var t=n[hl];t===void 0&&(t=n[hl]=new Set);var r=e+"__bubble";t.has(r)||(Ko(n,e,2,!1),t.add(r))}function Ea(e,n,t){var r=0;n&&(r|=4),Ko(t,e,r,n)}var or="_reactListening"+Math.random().toString(36).slice(2);function Lt(e){if(!e[or]){e[or]=!0,eo.forEach(function(t){t!=="selectionchange"&&(Pd.has(t)||Ea(t,!1,e),Ea(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[or]||(n[or]=!0,Ea("selectionchange",!1,n))}}function Ko(e,n,t,r){switch(Ro(n)){case 1:var a=Qu;break;case 4:a=Ku;break;default:a=Xl}t=a.bind(null,n,t,e),a=void 0,!rl||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(n,t,{capture:!0,passive:a}):e.addEventListener(n,t,!0):a!==void 0?e.addEventListener(n,t,{passive:a}):e.addEventListener(n,t,!1)}function Ra(e,n,t,r,a){var l=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var s=r.stateNode.containerInfo;if(s===a||s.nodeType===8&&s.parentNode===a)break;if(i===4)for(i=r.return;i!==null;){var o=i.tag;if((o===3||o===4)&&(o=i.stateNode.containerInfo,o===a||o.nodeType===8&&o.parentNode===a))return;i=i.return}for(;s!==null;){if(i=bn(s),i===null)return;if(o=i.tag,o===5||o===6){r=l=i;continue e}s=s.parentNode}}r=r.return}vo(function(){var u=l,m=Gl(t),h=[];e:{var f=Go.get(e);if(f!==void 0){var y=Zl,b=e;switch(e){case"keypress":if(wr(t)===0)break e;case"keydown":case"keyup":y=cd;break;case"focusin":b="focus",y=Ca;break;case"focusout":b="blur",y=Ca;break;case"beforeblur":case"afterblur":y=Ca;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Ki;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Ju;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=pd;break;case Uo:case Ho:case Vo:y=ed;break;case $o:y=hd;break;case"scroll":y=Yu;break;case"wheel":y=gd;break;case"copy":case"cut":case"paste":y=td;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Xi}var w=(n&4)!==0,F=!w&&e==="scroll",d=w?f!==null?f+"Capture":null:f;w=[];for(var c=u,p;c!==null;){p=c;var g=p.stateNode;if(p.tag===5&&g!==null&&(p=g,d!==null&&(g=Rt(c,d),g!=null&&w.push(At(c,g,p)))),F)break;c=c.return}0<w.length&&(f=new y(f,b,null,t,m),h.push({event:f,listeners:w}))}}if(!(n&7)){e:{if(f=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",f&&t!==nl&&(b=t.relatedTarget||t.fromElement)&&(bn(b)||b[Ve]))break e;if((y||f)&&(f=m.window===m?m:(f=m.ownerDocument)?f.defaultView||f.parentWindow:window,y?(b=t.relatedTarget||t.toElement,y=u,b=b?bn(b):null,b!==null&&(F=En(b),b!==F||b.tag!==5&&b.tag!==6)&&(b=null)):(y=null,b=u),y!==b)){if(w=Ki,g="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=Xi,g="onPointerLeave",d="onPointerEnter",c="pointer"),F=y==null?f:Ln(y),p=b==null?f:Ln(b),f=new w(g,c+"leave",y,t,m),f.target=F,f.relatedTarget=p,g=null,bn(m)===u&&(w=new w(d,c+"enter",b,t,m),w.target=p,w.relatedTarget=F,g=w),F=g,y&&b)n:{for(w=y,d=b,c=0,p=w;p;p=Rn(p))c++;for(p=0,g=d;g;g=Rn(g))p++;for(;0<c-p;)w=Rn(w),c--;for(;0<p-c;)d=Rn(d),p--;for(;c--;){if(w===d||d!==null&&w===d.alternate)break n;w=Rn(w),d=Rn(d)}w=null}else w=null;y!==null&&ss(h,f,y,w,!1),b!==null&&F!==null&&ss(h,F,b,w,!0)}}e:{if(f=u?Ln(u):window,y=f.nodeName&&f.nodeName.toLowerCase(),y==="select"||y==="input"&&f.type==="file")var k=Sd;else if(qi(f))if(Lo)k=zd;else{k=Nd;var C=Cd}else(y=f.nodeName)&&y.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(k=_d);if(k&&(k=k(e,u))){Fo(h,k,t,m);break e}C&&C(e,f,u),e==="focusout"&&(C=f._wrapperState)&&C.controlled&&f.type==="number"&&Xa(f,"number",f.value)}switch(C=u?Ln(u):window,e){case"focusin":(qi(C)||C.contentEditable==="true")&&(Dn=C,ol=u,Ct=null);break;case"focusout":Ct=ol=Dn=null;break;case"mousedown":cl=!0;break;case"contextmenu":case"mouseup":case"dragend":cl=!1,as(h,t,m);break;case"selectionchange":if(Ed)break;case"keydown":case"keyup":as(h,t,m)}var N;if(ei)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else In?Io(e,t)&&(_="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(_="onCompositionStart");_&&(Po&&t.locale!=="ko"&&(In||_!=="onCompositionStart"?_==="onCompositionEnd"&&In&&(N=Mo()):(qe=m,Jl="value"in qe?qe.value:qe.textContent,In=!0)),C=Dr(u,_),0<C.length&&(_=new Yi(_,e,null,t,m),h.push({event:_,listeners:C}),N?_.data=N:(N=Do(t),N!==null&&(_.data=N)))),(N=yd?bd(e,t):wd(e,t))&&(u=Dr(u,"onBeforeInput"),0<u.length&&(m=new Yi("onBeforeInput","beforeinput",null,t,m),h.push({event:m,listeners:u}),m.data=N))}Qo(h,n)})}function At(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Dr(e,n){for(var t=n+"Capture",r=[];e!==null;){var a=e,l=a.stateNode;a.tag===5&&l!==null&&(a=l,l=Rt(e,t),l!=null&&r.unshift(At(e,l,a)),l=Rt(e,n),l!=null&&r.push(At(e,l,a))),e=e.return}return r}function Rn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ss(e,n,t,r,a){for(var l=n._reactName,i=[];t!==null&&t!==r;){var s=t,o=s.alternate,u=s.stateNode;if(o!==null&&o===r)break;s.tag===5&&u!==null&&(s=u,a?(o=Rt(t,l),o!=null&&i.unshift(At(t,o,s))):a||(o=Rt(t,l),o!=null&&i.push(At(t,o,s)))),t=t.return}i.length!==0&&e.push({event:n,listeners:i})}var Id=/\r\n?/g,Dd=/\u0000|\uFFFD/g;function os(e){return(typeof e=="string"?e:""+e).replace(Id,`
`).replace(Dd,"")}function cr(e,n,t){if(n=os(n),os(e)!==n&&t)throw Error(v(425))}function Fr(){}var ul=null,dl=null;function pl(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var fl=typeof setTimeout=="function"?setTimeout:void 0,Fd=typeof clearTimeout=="function"?clearTimeout:void 0,cs=typeof Promise=="function"?Promise:void 0,Ld=typeof queueMicrotask=="function"?queueMicrotask:typeof cs<"u"?function(e){return cs.resolve(null).then(e).catch(Ad)}:fl;function Ad(e){setTimeout(function(){throw e})}function Ma(e,n){var t=n,r=0;do{var a=t.nextSibling;if(e.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(r===0){e.removeChild(a),It(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=a}while(t);It(n)}function an(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function us(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var lt=Math.random().toString(36).slice(2),De="__reactFiber$"+lt,Ot="__reactProps$"+lt,Ve="__reactContainer$"+lt,hl="__reactEvents$"+lt,Od="__reactListeners$"+lt,jd="__reactHandles$"+lt;function bn(e){var n=e[De];if(n)return n;for(var t=e.parentNode;t;){if(n=t[Ve]||t[De]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=us(e);e!==null;){if(t=e[De])return t;e=us(e)}return n}e=t,t=e.parentNode}return null}function Yt(e){return e=e[De]||e[Ve],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ln(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function ta(e){return e[Ot]||null}var ml=[],An=-1;function fn(e){return{current:e}}function D(e){0>An||(e.current=ml[An],ml[An]=null,An--)}function P(e,n){An++,ml[An]=e.current,e.current=n}var dn={},re=fn(dn),ue=fn(!1),Cn=dn;function Jn(e,n){var t=e.type.contextTypes;if(!t)return dn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var a={},l;for(l in t)a[l]=n[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),a}function de(e){return e=e.childContextTypes,e!=null}function Lr(){D(ue),D(re)}function ds(e,n,t){if(re.current!==dn)throw Error(v(168));P(re,n),P(ue,t)}function Yo(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var a in r)if(!(a in n))throw Error(v(108,Cu(e)||"Unknown",a));return j({},t,r)}function Ar(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||dn,Cn=re.current,P(re,e),P(ue,ue.current),!0}function ps(e,n,t){var r=e.stateNode;if(!r)throw Error(v(169));t?(e=Yo(e,n,Cn),r.__reactInternalMemoizedMergedChildContext=e,D(ue),D(re),P(re,e)):D(ue),P(ue,t)}var Oe=null,ra=!1,Pa=!1;function Xo(e){Oe===null?Oe=[e]:Oe.push(e)}function Wd(e){ra=!0,Xo(e)}function hn(){if(!Pa&&Oe!==null){Pa=!0;var e=0,n=M;try{var t=Oe;for(M=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}Oe=null,ra=!1}catch(a){throw Oe!==null&&(Oe=Oe.slice(e+1)),xo(Ql,hn),a}finally{M=n,Pa=!1}}return null}var On=[],jn=0,Or=null,jr=0,be=[],we=0,Nn=null,je=1,We="";function vn(e,n){On[jn++]=jr,On[jn++]=Or,Or=e,jr=n}function Jo(e,n,t){be[we++]=je,be[we++]=We,be[we++]=Nn,Nn=e;var r=je;e=We;var a=32-Ee(r)-1;r&=~(1<<a),t+=1;var l=32-Ee(n)+a;if(30<l){var i=a-a%5;l=(r&(1<<i)-1).toString(32),r>>=i,a-=i,je=1<<32-Ee(n)+a|t<<a|r,We=l+e}else je=1<<l|t<<a|r,We=e}function ti(e){e.return!==null&&(vn(e,1),Jo(e,1,0))}function ri(e){for(;e===Or;)Or=On[--jn],On[jn]=null,jr=On[--jn],On[jn]=null;for(;e===Nn;)Nn=be[--we],be[we]=null,We=be[--we],be[we]=null,je=be[--we],be[we]=null}var me=null,he=null,L=!1,Te=null;function Zo(e,n){var t=xe(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function fs(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,me=e,he=an(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,me=e,he=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=Nn!==null?{id:je,overflow:We}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=xe(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,me=e,he=null,!0):!1;default:return!1}}function gl(e){return(e.mode&1)!==0&&(e.flags&128)===0}function vl(e){if(L){var n=he;if(n){var t=n;if(!fs(e,n)){if(gl(e))throw Error(v(418));n=an(t.nextSibling);var r=me;n&&fs(e,n)?Zo(r,t):(e.flags=e.flags&-4097|2,L=!1,me=e)}}else{if(gl(e))throw Error(v(418));e.flags=e.flags&-4097|2,L=!1,me=e}}}function hs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;me=e}function ur(e){if(e!==me)return!1;if(!L)return hs(e),L=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!pl(e.type,e.memoizedProps)),n&&(n=he)){if(gl(e))throw qo(),Error(v(418));for(;n;)Zo(e,n),n=an(n.nextSibling)}if(hs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){he=an(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}he=null}}else he=me?an(e.stateNode.nextSibling):null;return!0}function qo(){for(var e=he;e;)e=an(e.nextSibling)}function Zn(){he=me=null,L=!1}function ai(e){Te===null?Te=[e]:Te.push(e)}var Ud=Qe.ReactCurrentBatchConfig;function ft(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(v(309));var r=t.stateNode}if(!r)throw Error(v(147,e));var a=r,l=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===l?n.ref:(n=function(i){var s=a.refs;i===null?delete s[l]:s[l]=i},n._stringRef=l,n)}if(typeof e!="string")throw Error(v(284));if(!t._owner)throw Error(v(290,e))}return e}function dr(e,n){throw e=Object.prototype.toString.call(n),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function ms(e){var n=e._init;return n(e._payload)}function ec(e){function n(d,c){if(e){var p=d.deletions;p===null?(d.deletions=[c],d.flags|=16):p.push(c)}}function t(d,c){if(!e)return null;for(;c!==null;)n(d,c),c=c.sibling;return null}function r(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function a(d,c){return d=cn(d,c),d.index=0,d.sibling=null,d}function l(d,c,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<c?(d.flags|=2,c):p):(d.flags|=2,c)):(d.flags|=1048576,c)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function s(d,c,p,g){return c===null||c.tag!==6?(c=ja(p,d.mode,g),c.return=d,c):(c=a(c,p),c.return=d,c)}function o(d,c,p,g){var k=p.type;return k===Pn?m(d,c,p.props.children,g,p.key):c!==null&&(c.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ye&&ms(k)===c.type)?(g=a(c,p.props),g.ref=ft(d,c,p),g.return=d,g):(g=zr(p.type,p.key,p.props,null,d.mode,g),g.ref=ft(d,c,p),g.return=d,g)}function u(d,c,p,g){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=Wa(p,d.mode,g),c.return=d,c):(c=a(c,p.children||[]),c.return=d,c)}function m(d,c,p,g,k){return c===null||c.tag!==7?(c=Sn(p,d.mode,g,k),c.return=d,c):(c=a(c,p),c.return=d,c)}function h(d,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=ja(""+c,d.mode,p),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case er:return p=zr(c.type,c.key,c.props,null,d.mode,p),p.ref=ft(d,null,c),p.return=d,p;case Mn:return c=Wa(c,d.mode,p),c.return=d,c;case Ye:var g=c._init;return h(d,g(c._payload),p)}if(vt(c)||ot(c))return c=Sn(c,d.mode,p,null),c.return=d,c;dr(d,c)}return null}function f(d,c,p,g){var k=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return k!==null?null:s(d,c,""+p,g);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case er:return p.key===k?o(d,c,p,g):null;case Mn:return p.key===k?u(d,c,p,g):null;case Ye:return k=p._init,f(d,c,k(p._payload),g)}if(vt(p)||ot(p))return k!==null?null:m(d,c,p,g,null);dr(d,p)}return null}function y(d,c,p,g,k){if(typeof g=="string"&&g!==""||typeof g=="number")return d=d.get(p)||null,s(c,d,""+g,k);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case er:return d=d.get(g.key===null?p:g.key)||null,o(c,d,g,k);case Mn:return d=d.get(g.key===null?p:g.key)||null,u(c,d,g,k);case Ye:var C=g._init;return y(d,c,p,C(g._payload),k)}if(vt(g)||ot(g))return d=d.get(p)||null,m(c,d,g,k,null);dr(c,g)}return null}function b(d,c,p,g){for(var k=null,C=null,N=c,_=c=0,U=null;N!==null&&_<p.length;_++){N.index>_?(U=N,N=null):U=N.sibling;var E=f(d,N,p[_],g);if(E===null){N===null&&(N=U);break}e&&N&&E.alternate===null&&n(d,N),c=l(E,c,_),C===null?k=E:C.sibling=E,C=E,N=U}if(_===p.length)return t(d,N),L&&vn(d,_),k;if(N===null){for(;_<p.length;_++)N=h(d,p[_],g),N!==null&&(c=l(N,c,_),C===null?k=N:C.sibling=N,C=N);return L&&vn(d,_),k}for(N=r(d,N);_<p.length;_++)U=y(N,d,_,p[_],g),U!==null&&(e&&U.alternate!==null&&N.delete(U.key===null?_:U.key),c=l(U,c,_),C===null?k=U:C.sibling=U,C=U);return e&&N.forEach(function(Ne){return n(d,Ne)}),L&&vn(d,_),k}function w(d,c,p,g){var k=ot(p);if(typeof k!="function")throw Error(v(150));if(p=k.call(p),p==null)throw Error(v(151));for(var C=k=null,N=c,_=c=0,U=null,E=p.next();N!==null&&!E.done;_++,E=p.next()){N.index>_?(U=N,N=null):U=N.sibling;var Ne=f(d,N,E.value,g);if(Ne===null){N===null&&(N=U);break}e&&N&&Ne.alternate===null&&n(d,N),c=l(Ne,c,_),C===null?k=Ne:C.sibling=Ne,C=Ne,N=U}if(E.done)return t(d,N),L&&vn(d,_),k;if(N===null){for(;!E.done;_++,E=p.next())E=h(d,E.value,g),E!==null&&(c=l(E,c,_),C===null?k=E:C.sibling=E,C=E);return L&&vn(d,_),k}for(N=r(d,N);!E.done;_++,E=p.next())E=y(N,d,_,E.value,g),E!==null&&(e&&E.alternate!==null&&N.delete(E.key===null?_:E.key),c=l(E,c,_),C===null?k=E:C.sibling=E,C=E);return e&&N.forEach(function(it){return n(d,it)}),L&&vn(d,_),k}function F(d,c,p,g){if(typeof p=="object"&&p!==null&&p.type===Pn&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case er:e:{for(var k=p.key,C=c;C!==null;){if(C.key===k){if(k=p.type,k===Pn){if(C.tag===7){t(d,C.sibling),c=a(C,p.props.children),c.return=d,d=c;break e}}else if(C.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ye&&ms(k)===C.type){t(d,C.sibling),c=a(C,p.props),c.ref=ft(d,C,p),c.return=d,d=c;break e}t(d,C);break}else n(d,C);C=C.sibling}p.type===Pn?(c=Sn(p.props.children,d.mode,g,p.key),c.return=d,d=c):(g=zr(p.type,p.key,p.props,null,d.mode,g),g.ref=ft(d,c,p),g.return=d,d=g)}return i(d);case Mn:e:{for(C=p.key;c!==null;){if(c.key===C)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){t(d,c.sibling),c=a(c,p.children||[]),c.return=d,d=c;break e}else{t(d,c);break}else n(d,c);c=c.sibling}c=Wa(p,d.mode,g),c.return=d,d=c}return i(d);case Ye:return C=p._init,F(d,c,C(p._payload),g)}if(vt(p))return b(d,c,p,g);if(ot(p))return w(d,c,p,g);dr(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(t(d,c.sibling),c=a(c,p),c.return=d,d=c):(t(d,c),c=ja(p,d.mode,g),c.return=d,d=c),i(d)):t(d,c)}return F}var qn=ec(!0),nc=ec(!1),Wr=fn(null),Ur=null,Wn=null,li=null;function ii(){li=Wn=Ur=null}function si(e){var n=Wr.current;D(Wr),e._currentValue=n}function yl(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function Kn(e,n){Ur=e,li=Wn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(ce=!0),e.firstContext=null)}function Se(e){var n=e._currentValue;if(li!==e)if(e={context:e,memoizedValue:n,next:null},Wn===null){if(Ur===null)throw Error(v(308));Wn=e,Ur.dependencies={lanes:0,firstContext:e}}else Wn=Wn.next=e;return n}var wn=null;function oi(e){wn===null?wn=[e]:wn.push(e)}function tc(e,n,t,r){var a=n.interleaved;return a===null?(t.next=t,oi(n)):(t.next=a.next,a.next=t),n.interleaved=t,$e(e,r)}function $e(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Xe=!1;function ci(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function rc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ue(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function ln(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,R&2){var a=r.pending;return a===null?n.next=n:(n.next=a.next,a.next=n),r.pending=n,$e(e,t)}return a=r.interleaved,a===null?(n.next=n,oi(r)):(n.next=a.next,a.next=n),r.interleaved=n,$e(e,t)}function xr(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Kl(e,t)}}function gs(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var a=null,l=null;if(t=t.firstBaseUpdate,t!==null){do{var i={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};l===null?a=l=i:l=l.next=i,t=t.next}while(t!==null);l===null?a=l=n:l=l.next=n}else a=l=n;t={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function Hr(e,n,t,r){var a=e.updateQueue;Xe=!1;var l=a.firstBaseUpdate,i=a.lastBaseUpdate,s=a.shared.pending;if(s!==null){a.shared.pending=null;var o=s,u=o.next;o.next=null,i===null?l=u:i.next=u,i=o;var m=e.alternate;m!==null&&(m=m.updateQueue,s=m.lastBaseUpdate,s!==i&&(s===null?m.firstBaseUpdate=u:s.next=u,m.lastBaseUpdate=o))}if(l!==null){var h=a.baseState;i=0,m=u=o=null,s=l;do{var f=s.lane,y=s.eventTime;if((r&f)===f){m!==null&&(m=m.next={eventTime:y,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var b=e,w=s;switch(f=n,y=t,w.tag){case 1:if(b=w.payload,typeof b=="function"){h=b.call(y,h,f);break e}h=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=w.payload,f=typeof b=="function"?b.call(y,h,f):b,f==null)break e;h=j({},h,f);break e;case 2:Xe=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,f=a.effects,f===null?a.effects=[s]:f.push(s))}else y={eventTime:y,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},m===null?(u=m=y,o=h):m=m.next=y,i|=f;if(s=s.next,s===null){if(s=a.shared.pending,s===null)break;f=s,s=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);if(m===null&&(o=h),a.baseState=o,a.firstBaseUpdate=u,a.lastBaseUpdate=m,n=a.shared.interleaved,n!==null){a=n;do i|=a.lane,a=a.next;while(a!==n)}else l===null&&(a.shared.lanes=0);zn|=i,e.lanes=i,e.memoizedState=h}}function vs(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],a=r.callback;if(a!==null){if(r.callback=null,r=t,typeof a!="function")throw Error(v(191,a));a.call(r)}}}var Xt={},Le=fn(Xt),jt=fn(Xt),Wt=fn(Xt);function xn(e){if(e===Xt)throw Error(v(174));return e}function ui(e,n){switch(P(Wt,n),P(jt,e),P(Le,Xt),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:Za(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=Za(n,e)}D(Le),P(Le,n)}function et(){D(Le),D(jt),D(Wt)}function ac(e){xn(Wt.current);var n=xn(Le.current),t=Za(n,e.type);n!==t&&(P(jt,e),P(Le,t))}function di(e){jt.current===e&&(D(Le),D(jt))}var A=fn(0);function Vr(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ia=[];function pi(){for(var e=0;e<Ia.length;e++)Ia[e]._workInProgressVersionPrimary=null;Ia.length=0}var kr=Qe.ReactCurrentDispatcher,Da=Qe.ReactCurrentBatchConfig,_n=0,O=null,G=null,Y=null,$r=!1,Nt=!1,Ut=0,Hd=0;function ee(){throw Error(v(321))}function fi(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Me(e[t],n[t]))return!1;return!0}function hi(e,n,t,r,a,l){if(_n=l,O=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,kr.current=e===null||e.memoizedState===null?Qd:Kd,e=t(r,a),Nt){l=0;do{if(Nt=!1,Ut=0,25<=l)throw Error(v(301));l+=1,Y=G=null,n.updateQueue=null,kr.current=Yd,e=t(r,a)}while(Nt)}if(kr.current=Gr,n=G!==null&&G.next!==null,_n=0,Y=G=O=null,$r=!1,n)throw Error(v(300));return e}function mi(){var e=Ut!==0;return Ut=0,e}function Ie(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Y===null?O.memoizedState=Y=e:Y=Y.next=e,Y}function Ce(){if(G===null){var e=O.alternate;e=e!==null?e.memoizedState:null}else e=G.next;var n=Y===null?O.memoizedState:Y.next;if(n!==null)Y=n,G=e;else{if(e===null)throw Error(v(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},Y===null?O.memoizedState=Y=e:Y=Y.next=e}return Y}function Ht(e,n){return typeof n=="function"?n(e):n}function Fa(e){var n=Ce(),t=n.queue;if(t===null)throw Error(v(311));t.lastRenderedReducer=e;var r=G,a=r.baseQueue,l=t.pending;if(l!==null){if(a!==null){var i=a.next;a.next=l.next,l.next=i}r.baseQueue=a=l,t.pending=null}if(a!==null){l=a.next,r=r.baseState;var s=i=null,o=null,u=l;do{var m=u.lane;if((_n&m)===m)o!==null&&(o=o.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var h={lane:m,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};o===null?(s=o=h,i=r):o=o.next=h,O.lanes|=m,zn|=m}u=u.next}while(u!==null&&u!==l);o===null?i=r:o.next=s,Me(r,n.memoizedState)||(ce=!0),n.memoizedState=r,n.baseState=i,n.baseQueue=o,t.lastRenderedState=r}if(e=t.interleaved,e!==null){a=e;do l=a.lane,O.lanes|=l,zn|=l,a=a.next;while(a!==e)}else a===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function La(e){var n=Ce(),t=n.queue;if(t===null)throw Error(v(311));t.lastRenderedReducer=e;var r=t.dispatch,a=t.pending,l=n.memoizedState;if(a!==null){t.pending=null;var i=a=a.next;do l=e(l,i.action),i=i.next;while(i!==a);Me(l,n.memoizedState)||(ce=!0),n.memoizedState=l,n.baseQueue===null&&(n.baseState=l),t.lastRenderedState=l}return[l,r]}function lc(){}function ic(e,n){var t=O,r=Ce(),a=n(),l=!Me(r.memoizedState,a);if(l&&(r.memoizedState=a,ce=!0),r=r.queue,gi(cc.bind(null,t,r,e),[e]),r.getSnapshot!==n||l||Y!==null&&Y.memoizedState.tag&1){if(t.flags|=2048,Vt(9,oc.bind(null,t,r,a,n),void 0,null),X===null)throw Error(v(349));_n&30||sc(t,n,a)}return a}function sc(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=O.updateQueue,n===null?(n={lastEffect:null,stores:null},O.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function oc(e,n,t,r){n.value=t,n.getSnapshot=r,uc(n)&&dc(e)}function cc(e,n,t){return t(function(){uc(n)&&dc(e)})}function uc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Me(e,t)}catch{return!0}}function dc(e){var n=$e(e,1);n!==null&&Re(n,e,1,-1)}function ys(e){var n=Ie();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ht,lastRenderedState:e},n.queue=e,e=e.dispatch=Gd.bind(null,O,e),[n.memoizedState,e]}function Vt(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=O.updateQueue,n===null?(n={lastEffect:null,stores:null},O.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function pc(){return Ce().memoizedState}function Sr(e,n,t,r){var a=Ie();O.flags|=e,a.memoizedState=Vt(1|n,t,void 0,r===void 0?null:r)}function aa(e,n,t,r){var a=Ce();r=r===void 0?null:r;var l=void 0;if(G!==null){var i=G.memoizedState;if(l=i.destroy,r!==null&&fi(r,i.deps)){a.memoizedState=Vt(n,t,l,r);return}}O.flags|=e,a.memoizedState=Vt(1|n,t,l,r)}function bs(e,n){return Sr(8390656,8,e,n)}function gi(e,n){return aa(2048,8,e,n)}function fc(e,n){return aa(4,2,e,n)}function hc(e,n){return aa(4,4,e,n)}function mc(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function gc(e,n,t){return t=t!=null?t.concat([e]):null,aa(4,4,mc.bind(null,n,e),t)}function vi(){}function vc(e,n){var t=Ce();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&fi(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function yc(e,n){var t=Ce();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&fi(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function bc(e,n,t){return _n&21?(Me(t,n)||(t=Co(),O.lanes|=t,zn|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,ce=!0),e.memoizedState=t)}function Vd(e,n){var t=M;M=t!==0&&4>t?t:4,e(!0);var r=Da.transition;Da.transition={};try{e(!1),n()}finally{M=t,Da.transition=r}}function wc(){return Ce().memoizedState}function $d(e,n,t){var r=on(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},xc(e))kc(n,t);else if(t=tc(e,n,t,r),t!==null){var a=le();Re(t,e,r,a),Sc(t,n,r)}}function Gd(e,n,t){var r=on(e),a={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(xc(e))kc(n,a);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=n.lastRenderedReducer,l!==null))try{var i=n.lastRenderedState,s=l(i,t);if(a.hasEagerState=!0,a.eagerState=s,Me(s,i)){var o=n.interleaved;o===null?(a.next=a,oi(n)):(a.next=o.next,o.next=a),n.interleaved=a;return}}catch{}finally{}t=tc(e,n,a,r),t!==null&&(a=le(),Re(t,e,r,a),Sc(t,n,r))}}function xc(e){var n=e.alternate;return e===O||n!==null&&n===O}function kc(e,n){Nt=$r=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Sc(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Kl(e,t)}}var Gr={readContext:Se,useCallback:ee,useContext:ee,useEffect:ee,useImperativeHandle:ee,useInsertionEffect:ee,useLayoutEffect:ee,useMemo:ee,useReducer:ee,useRef:ee,useState:ee,useDebugValue:ee,useDeferredValue:ee,useTransition:ee,useMutableSource:ee,useSyncExternalStore:ee,useId:ee,unstable_isNewReconciler:!1},Qd={readContext:Se,useCallback:function(e,n){return Ie().memoizedState=[e,n===void 0?null:n],e},useContext:Se,useEffect:bs,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,Sr(4194308,4,mc.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Sr(4194308,4,e,n)},useInsertionEffect:function(e,n){return Sr(4,2,e,n)},useMemo:function(e,n){var t=Ie();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=Ie();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=$d.bind(null,O,e),[r.memoizedState,e]},useRef:function(e){var n=Ie();return e={current:e},n.memoizedState=e},useState:ys,useDebugValue:vi,useDeferredValue:function(e){return Ie().memoizedState=e},useTransition:function(){var e=ys(!1),n=e[0];return e=Vd.bind(null,e[1]),Ie().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=O,a=Ie();if(L){if(t===void 0)throw Error(v(407));t=t()}else{if(t=n(),X===null)throw Error(v(349));_n&30||sc(r,n,t)}a.memoizedState=t;var l={value:t,getSnapshot:n};return a.queue=l,bs(cc.bind(null,r,l,e),[e]),r.flags|=2048,Vt(9,oc.bind(null,r,l,t,n),void 0,null),t},useId:function(){var e=Ie(),n=X.identifierPrefix;if(L){var t=We,r=je;t=(r&~(1<<32-Ee(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=Ut++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Hd++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},Kd={readContext:Se,useCallback:vc,useContext:Se,useEffect:gi,useImperativeHandle:gc,useInsertionEffect:fc,useLayoutEffect:hc,useMemo:yc,useReducer:Fa,useRef:pc,useState:function(){return Fa(Ht)},useDebugValue:vi,useDeferredValue:function(e){var n=Ce();return bc(n,G.memoizedState,e)},useTransition:function(){var e=Fa(Ht)[0],n=Ce().memoizedState;return[e,n]},useMutableSource:lc,useSyncExternalStore:ic,useId:wc,unstable_isNewReconciler:!1},Yd={readContext:Se,useCallback:vc,useContext:Se,useEffect:gi,useImperativeHandle:gc,useInsertionEffect:fc,useLayoutEffect:hc,useMemo:yc,useReducer:La,useRef:pc,useState:function(){return La(Ht)},useDebugValue:vi,useDeferredValue:function(e){var n=Ce();return G===null?n.memoizedState=e:bc(n,G.memoizedState,e)},useTransition:function(){var e=La(Ht)[0],n=Ce().memoizedState;return[e,n]},useMutableSource:lc,useSyncExternalStore:ic,useId:wc,unstable_isNewReconciler:!1};function ze(e,n){if(e&&e.defaultProps){n=j({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function bl(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:j({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var la={isMounted:function(e){return(e=e._reactInternals)?En(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=le(),a=on(e),l=Ue(r,a);l.payload=n,t!=null&&(l.callback=t),n=ln(e,l,a),n!==null&&(Re(n,e,a,r),xr(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=le(),a=on(e),l=Ue(r,a);l.tag=1,l.payload=n,t!=null&&(l.callback=t),n=ln(e,l,a),n!==null&&(Re(n,e,a,r),xr(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=le(),r=on(e),a=Ue(t,r);a.tag=2,n!=null&&(a.callback=n),n=ln(e,a,r),n!==null&&(Re(n,e,r,t),xr(n,e,r))}};function ws(e,n,t,r,a,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):n.prototype&&n.prototype.isPureReactComponent?!Ft(t,r)||!Ft(a,l):!0}function Cc(e,n,t){var r=!1,a=dn,l=n.contextType;return typeof l=="object"&&l!==null?l=Se(l):(a=de(n)?Cn:re.current,r=n.contextTypes,l=(r=r!=null)?Jn(e,a):dn),n=new n(t,l),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=la,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=l),n}function xs(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&la.enqueueReplaceState(n,n.state,null)}function wl(e,n,t,r){var a=e.stateNode;a.props=t,a.state=e.memoizedState,a.refs={},ci(e);var l=n.contextType;typeof l=="object"&&l!==null?a.context=Se(l):(l=de(n)?Cn:re.current,a.context=Jn(e,l)),a.state=e.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(bl(e,n,l,t),a.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(n=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),n!==a.state&&la.enqueueReplaceState(a,a.state,null),Hr(e,t,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function nt(e,n){try{var t="",r=n;do t+=Su(r),r=r.return;while(r);var a=t}catch(l){a=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:n,stack:a,digest:null}}function Aa(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function xl(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Xd=typeof WeakMap=="function"?WeakMap:Map;function Nc(e,n,t){t=Ue(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Kr||(Kr=!0,Rl=r),xl(e,n)},t}function _c(e,n,t){t=Ue(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=n.value;t.payload=function(){return r(a)},t.callback=function(){xl(e,n)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(t.callback=function(){xl(e,n),typeof r!="function"&&(sn===null?sn=new Set([this]):sn.add(this));var i=n.stack;this.componentDidCatch(n.value,{componentStack:i!==null?i:""})}),t}function ks(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Xd;var a=new Set;r.set(n,a)}else a=r.get(n),a===void 0&&(a=new Set,r.set(n,a));a.has(t)||(a.add(t),e=up.bind(null,e,n,t),n.then(e,e))}function Ss(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function Cs(e,n,t,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=Ue(-1,1),n.tag=2,ln(t,n,1))),t.lanes|=1),e)}var Jd=Qe.ReactCurrentOwner,ce=!1;function ae(e,n,t,r){n.child=e===null?nc(n,null,t,r):qn(n,e.child,t,r)}function Ns(e,n,t,r,a){t=t.render;var l=n.ref;return Kn(n,a),r=hi(e,n,t,r,l,a),t=mi(),e!==null&&!ce?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,Ge(e,n,a)):(L&&t&&ti(n),n.flags|=1,ae(e,n,r,a),n.child)}function _s(e,n,t,r,a){if(e===null){var l=t.type;return typeof l=="function"&&!Ni(l)&&l.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=l,zc(e,n,l,r,a)):(e=zr(t.type,null,r,n,n.mode,a),e.ref=n.ref,e.return=n,n.child=e)}if(l=e.child,!(e.lanes&a)){var i=l.memoizedProps;if(t=t.compare,t=t!==null?t:Ft,t(i,r)&&e.ref===n.ref)return Ge(e,n,a)}return n.flags|=1,e=cn(l,r),e.ref=n.ref,e.return=n,n.child=e}function zc(e,n,t,r,a){if(e!==null){var l=e.memoizedProps;if(Ft(l,r)&&e.ref===n.ref)if(ce=!1,n.pendingProps=r=l,(e.lanes&a)!==0)e.flags&131072&&(ce=!0);else return n.lanes=e.lanes,Ge(e,n,a)}return kl(e,n,t,r,a)}function Bc(e,n,t){var r=n.pendingProps,a=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},P(Hn,fe),fe|=t;else{if(!(t&1073741824))return e=l!==null?l.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,P(Hn,fe),fe|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:t,P(Hn,fe),fe|=r}else l!==null?(r=l.baseLanes|t,n.memoizedState=null):r=t,P(Hn,fe),fe|=r;return ae(e,n,a,t),n.child}function Tc(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function kl(e,n,t,r,a){var l=de(t)?Cn:re.current;return l=Jn(n,l),Kn(n,a),t=hi(e,n,t,r,l,a),r=mi(),e!==null&&!ce?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a,Ge(e,n,a)):(L&&r&&ti(n),n.flags|=1,ae(e,n,t,a),n.child)}function zs(e,n,t,r,a){if(de(t)){var l=!0;Ar(n)}else l=!1;if(Kn(n,a),n.stateNode===null)Cr(e,n),Cc(n,t,r),wl(n,t,r,a),r=!0;else if(e===null){var i=n.stateNode,s=n.memoizedProps;i.props=s;var o=i.context,u=t.contextType;typeof u=="object"&&u!==null?u=Se(u):(u=de(t)?Cn:re.current,u=Jn(n,u));var m=t.getDerivedStateFromProps,h=typeof m=="function"||typeof i.getSnapshotBeforeUpdate=="function";h||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==r||o!==u)&&xs(n,i,r,u),Xe=!1;var f=n.memoizedState;i.state=f,Hr(n,r,i,a),o=n.memoizedState,s!==r||f!==o||ue.current||Xe?(typeof m=="function"&&(bl(n,t,m,r),o=n.memoizedState),(s=Xe||ws(n,t,s,r,f,o,u))?(h||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=o),i.props=r,i.state=o,i.context=u,r=s):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{i=n.stateNode,rc(e,n),s=n.memoizedProps,u=n.type===n.elementType?s:ze(n.type,s),i.props=u,h=n.pendingProps,f=i.context,o=t.contextType,typeof o=="object"&&o!==null?o=Se(o):(o=de(t)?Cn:re.current,o=Jn(n,o));var y=t.getDerivedStateFromProps;(m=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==h||f!==o)&&xs(n,i,r,o),Xe=!1,f=n.memoizedState,i.state=f,Hr(n,r,i,a);var b=n.memoizedState;s!==h||f!==b||ue.current||Xe?(typeof y=="function"&&(bl(n,t,y,r),b=n.memoizedState),(u=Xe||ws(n,t,u,r,f,b,o)||!1)?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,b,o),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,b,o)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=b),i.props=r,i.state=b,i.context=o,r=u):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(n.flags|=1024),r=!1)}return Sl(e,n,t,r,l,a)}function Sl(e,n,t,r,a,l){Tc(e,n);var i=(n.flags&128)!==0;if(!r&&!i)return a&&ps(n,t,!1),Ge(e,n,l);r=n.stateNode,Jd.current=n;var s=i&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&i?(n.child=qn(n,e.child,null,l),n.child=qn(n,null,s,l)):ae(e,n,s,l),n.memoizedState=r.state,a&&ps(n,t,!0),n.child}function Ec(e){var n=e.stateNode;n.pendingContext?ds(e,n.pendingContext,n.pendingContext!==n.context):n.context&&ds(e,n.context,!1),ui(e,n.containerInfo)}function Bs(e,n,t,r,a){return Zn(),ai(a),n.flags|=256,ae(e,n,t,r),n.child}var Cl={dehydrated:null,treeContext:null,retryLane:0};function Nl(e){return{baseLanes:e,cachePool:null,transitions:null}}function Rc(e,n,t){var r=n.pendingProps,a=A.current,l=!1,i=(n.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(a&2)!==0),s?(l=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),P(A,a&1),e===null)return vl(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(i=r.children,e=r.fallback,l?(r=n.mode,l=n.child,i={mode:"hidden",children:i},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=i):l=oa(i,r,0,null),e=Sn(e,r,t,null),l.return=n,e.return=n,l.sibling=e,n.child=l,n.child.memoizedState=Nl(t),n.memoizedState=Cl,e):yi(n,i));if(a=e.memoizedState,a!==null&&(s=a.dehydrated,s!==null))return Zd(e,n,i,r,s,a,t);if(l){l=r.fallback,i=n.mode,a=e.child,s=a.sibling;var o={mode:"hidden",children:r.children};return!(i&1)&&n.child!==a?(r=n.child,r.childLanes=0,r.pendingProps=o,n.deletions=null):(r=cn(a,o),r.subtreeFlags=a.subtreeFlags&14680064),s!==null?l=cn(s,l):(l=Sn(l,i,t,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,r=l,l=n.child,i=e.child.memoizedState,i=i===null?Nl(t):{baseLanes:i.baseLanes|t,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~t,n.memoizedState=Cl,r}return l=e.child,e=l.sibling,r=cn(l,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function yi(e,n){return n=oa({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function pr(e,n,t,r){return r!==null&&ai(r),qn(n,e.child,null,t),e=yi(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Zd(e,n,t,r,a,l,i){if(t)return n.flags&256?(n.flags&=-257,r=Aa(Error(v(422))),pr(e,n,i,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(l=r.fallback,a=n.mode,r=oa({mode:"visible",children:r.children},a,0,null),l=Sn(l,a,i,null),l.flags|=2,r.return=n,l.return=n,r.sibling=l,n.child=r,n.mode&1&&qn(n,e.child,null,i),n.child.memoizedState=Nl(i),n.memoizedState=Cl,l);if(!(n.mode&1))return pr(e,n,i,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var s=r.dgst;return r=s,l=Error(v(419)),r=Aa(l,r,void 0),pr(e,n,i,r)}if(s=(i&e.childLanes)!==0,ce||s){if(r=X,r!==null){switch(i&-i){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|i)?0:a,a!==0&&a!==l.retryLane&&(l.retryLane=a,$e(e,a),Re(r,e,a,-1))}return Ci(),r=Aa(Error(v(421))),pr(e,n,i,r)}return a.data==="$?"?(n.flags|=128,n.child=e.child,n=dp.bind(null,e),a._reactRetry=n,null):(e=l.treeContext,he=an(a.nextSibling),me=n,L=!0,Te=null,e!==null&&(be[we++]=je,be[we++]=We,be[we++]=Nn,je=e.id,We=e.overflow,Nn=n),n=yi(n,r.children),n.flags|=4096,n)}function Ts(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),yl(e.return,n,t)}function Oa(e,n,t,r,a){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:a}:(l.isBackwards=n,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=t,l.tailMode=a)}function Mc(e,n,t){var r=n.pendingProps,a=r.revealOrder,l=r.tail;if(ae(e,n,r.children,t),r=A.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ts(e,t,n);else if(e.tag===19)Ts(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(P(A,r),!(n.mode&1))n.memoizedState=null;else switch(a){case"forwards":for(t=n.child,a=null;t!==null;)e=t.alternate,e!==null&&Vr(e)===null&&(a=t),t=t.sibling;t=a,t===null?(a=n.child,n.child=null):(a=t.sibling,t.sibling=null),Oa(n,!1,a,t,l);break;case"backwards":for(t=null,a=n.child,n.child=null;a!==null;){if(e=a.alternate,e!==null&&Vr(e)===null){n.child=a;break}e=a.sibling,a.sibling=t,t=a,a=e}Oa(n,!0,t,null,l);break;case"together":Oa(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function Cr(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function Ge(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),zn|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(v(153));if(n.child!==null){for(e=n.child,t=cn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=cn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function qd(e,n,t){switch(n.tag){case 3:Ec(n),Zn();break;case 5:ac(n);break;case 1:de(n.type)&&Ar(n);break;case 4:ui(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,a=n.memoizedProps.value;P(Wr,r._currentValue),r._currentValue=a;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(P(A,A.current&1),n.flags|=128,null):t&n.child.childLanes?Rc(e,n,t):(P(A,A.current&1),e=Ge(e,n,t),e!==null?e.sibling:null);P(A,A.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Mc(e,n,t);n.flags|=128}if(a=n.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),P(A,A.current),r)break;return null;case 22:case 23:return n.lanes=0,Bc(e,n,t)}return Ge(e,n,t)}var Pc,_l,Ic,Dc;Pc=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};_l=function(){};Ic=function(e,n,t,r){var a=e.memoizedProps;if(a!==r){e=n.stateNode,xn(Le.current);var l=null;switch(t){case"input":a=Ka(e,a),r=Ka(e,r),l=[];break;case"select":a=j({},a,{value:void 0}),r=j({},r,{value:void 0}),l=[];break;case"textarea":a=Ja(e,a),r=Ja(e,r),l=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Fr)}qa(t,r);var i;t=null;for(u in a)if(!r.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var s=a[u];for(i in s)s.hasOwnProperty(i)&&(t||(t={}),t[i]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Tt.hasOwnProperty(u)?l||(l=[]):(l=l||[]).push(u,null));for(u in r){var o=r[u];if(s=a!=null?a[u]:void 0,r.hasOwnProperty(u)&&o!==s&&(o!=null||s!=null))if(u==="style")if(s){for(i in s)!s.hasOwnProperty(i)||o&&o.hasOwnProperty(i)||(t||(t={}),t[i]="");for(i in o)o.hasOwnProperty(i)&&s[i]!==o[i]&&(t||(t={}),t[i]=o[i])}else t||(l||(l=[]),l.push(u,t)),t=o;else u==="dangerouslySetInnerHTML"?(o=o?o.__html:void 0,s=s?s.__html:void 0,o!=null&&s!==o&&(l=l||[]).push(u,o)):u==="children"?typeof o!="string"&&typeof o!="number"||(l=l||[]).push(u,""+o):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Tt.hasOwnProperty(u)?(o!=null&&u==="onScroll"&&I("scroll",e),l||s===o||(l=[])):(l=l||[]).push(u,o))}t&&(l=l||[]).push("style",t);var u=l;(n.updateQueue=u)&&(n.flags|=4)}};Dc=function(e,n,t,r){t!==r&&(n.flags|=4)};function ht(e,n){if(!L)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ne(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)t|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function ep(e,n,t){var r=n.pendingProps;switch(ri(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ne(n),null;case 1:return de(n.type)&&Lr(),ne(n),null;case 3:return r=n.stateNode,et(),D(ue),D(re),pi(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ur(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Te!==null&&(Il(Te),Te=null))),_l(e,n),ne(n),null;case 5:di(n);var a=xn(Wt.current);if(t=n.type,e!==null&&n.stateNode!=null)Ic(e,n,t,r,a),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(v(166));return ne(n),null}if(e=xn(Le.current),ur(n)){r=n.stateNode,t=n.type;var l=n.memoizedProps;switch(r[De]=n,r[Ot]=l,e=(n.mode&1)!==0,t){case"dialog":I("cancel",r),I("close",r);break;case"iframe":case"object":case"embed":I("load",r);break;case"video":case"audio":for(a=0;a<bt.length;a++)I(bt[a],r);break;case"source":I("error",r);break;case"img":case"image":case"link":I("error",r),I("load",r);break;case"details":I("toggle",r);break;case"input":Ai(r,l),I("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},I("invalid",r);break;case"textarea":ji(r,l),I("invalid",r)}qa(t,l),a=null;for(var i in l)if(l.hasOwnProperty(i)){var s=l[i];i==="children"?typeof s=="string"?r.textContent!==s&&(l.suppressHydrationWarning!==!0&&cr(r.textContent,s,e),a=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(l.suppressHydrationWarning!==!0&&cr(r.textContent,s,e),a=["children",""+s]):Tt.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&I("scroll",r)}switch(t){case"input":nr(r),Oi(r,l,!0);break;case"textarea":nr(r),Wi(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Fr)}r=a,n.updateQueue=r,r!==null&&(n.flags|=4)}else{i=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=oo(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(t,{is:r.is}):(e=i.createElement(t),t==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,t),e[De]=n,e[Ot]=r,Pc(e,n,!1,!1),n.stateNode=e;e:{switch(i=el(t,r),t){case"dialog":I("cancel",e),I("close",e),a=r;break;case"iframe":case"object":case"embed":I("load",e),a=r;break;case"video":case"audio":for(a=0;a<bt.length;a++)I(bt[a],e);a=r;break;case"source":I("error",e),a=r;break;case"img":case"image":case"link":I("error",e),I("load",e),a=r;break;case"details":I("toggle",e),a=r;break;case"input":Ai(e,r),a=Ka(e,r),I("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=j({},r,{value:void 0}),I("invalid",e);break;case"textarea":ji(e,r),a=Ja(e,r),I("invalid",e);break;default:a=r}qa(t,a),s=a;for(l in s)if(s.hasOwnProperty(l)){var o=s[l];l==="style"?po(e,o):l==="dangerouslySetInnerHTML"?(o=o?o.__html:void 0,o!=null&&co(e,o)):l==="children"?typeof o=="string"?(t!=="textarea"||o!=="")&&Et(e,o):typeof o=="number"&&Et(e,""+o):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Tt.hasOwnProperty(l)?o!=null&&l==="onScroll"&&I("scroll",e):o!=null&&Ul(e,l,o,i))}switch(t){case"input":nr(e),Oi(e,r,!1);break;case"textarea":nr(e),Wi(e);break;case"option":r.value!=null&&e.setAttribute("value",""+un(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?Vn(e,!!r.multiple,l,!1):r.defaultValue!=null&&Vn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Fr)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return ne(n),null;case 6:if(e&&n.stateNode!=null)Dc(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(v(166));if(t=xn(Wt.current),xn(Le.current),ur(n)){if(r=n.stateNode,t=n.memoizedProps,r[De]=n,(l=r.nodeValue!==t)&&(e=me,e!==null))switch(e.tag){case 3:cr(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&cr(r.nodeValue,t,(e.mode&1)!==0)}l&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[De]=n,n.stateNode=r}return ne(n),null;case 13:if(D(A),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(L&&he!==null&&n.mode&1&&!(n.flags&128))qo(),Zn(),n.flags|=98560,l=!1;else if(l=ur(n),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(v(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(v(317));l[De]=n}else Zn(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;ne(n),l=!1}else Te!==null&&(Il(Te),Te=null),l=!0;if(!l)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||A.current&1?Q===0&&(Q=3):Ci())),n.updateQueue!==null&&(n.flags|=4),ne(n),null);case 4:return et(),_l(e,n),e===null&&Lt(n.stateNode.containerInfo),ne(n),null;case 10:return si(n.type._context),ne(n),null;case 17:return de(n.type)&&Lr(),ne(n),null;case 19:if(D(A),l=n.memoizedState,l===null)return ne(n),null;if(r=(n.flags&128)!==0,i=l.rendering,i===null)if(r)ht(l,!1);else{if(Q!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=Vr(e),i!==null){for(n.flags|=128,ht(l,!1),r=i.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)l=t,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return P(A,A.current&1|2),n.child}e=e.sibling}l.tail!==null&&V()>tt&&(n.flags|=128,r=!0,ht(l,!1),n.lanes=4194304)}else{if(!r)if(e=Vr(i),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),ht(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!L)return ne(n),null}else 2*V()-l.renderingStartTime>tt&&t!==1073741824&&(n.flags|=128,r=!0,ht(l,!1),n.lanes=4194304);l.isBackwards?(i.sibling=n.child,n.child=i):(t=l.last,t!==null?t.sibling=i:n.child=i,l.last=i)}return l.tail!==null?(n=l.tail,l.rendering=n,l.tail=n.sibling,l.renderingStartTime=V(),n.sibling=null,t=A.current,P(A,r?t&1|2:t&1),n):(ne(n),null);case 22:case 23:return Si(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?fe&1073741824&&(ne(n),n.subtreeFlags&6&&(n.flags|=8192)):ne(n),null;case 24:return null;case 25:return null}throw Error(v(156,n.tag))}function np(e,n){switch(ri(n),n.tag){case 1:return de(n.type)&&Lr(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return et(),D(ue),D(re),pi(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return di(n),null;case 13:if(D(A),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(v(340));Zn()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return D(A),null;case 4:return et(),null;case 10:return si(n.type._context),null;case 22:case 23:return Si(),null;case 24:return null;default:return null}}var fr=!1,te=!1,tp=typeof WeakSet=="function"?WeakSet:Set,x=null;function Un(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){W(e,n,r)}else t.current=null}function zl(e,n,t){try{t()}catch(r){W(e,n,r)}}var Es=!1;function rp(e,n){if(ul=Pr,e=jo(),ni(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var a=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{t.nodeType,l.nodeType}catch{t=null;break e}var i=0,s=-1,o=-1,u=0,m=0,h=e,f=null;n:for(;;){for(var y;h!==t||a!==0&&h.nodeType!==3||(s=i+a),h!==l||r!==0&&h.nodeType!==3||(o=i+r),h.nodeType===3&&(i+=h.nodeValue.length),(y=h.firstChild)!==null;)f=h,h=y;for(;;){if(h===e)break n;if(f===t&&++u===a&&(s=i),f===l&&++m===r&&(o=i),(y=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=y}t=s===-1||o===-1?null:{start:s,end:o}}else t=null}t=t||{start:0,end:0}}else t=null;for(dl={focusedElem:e,selectionRange:t},Pr=!1,x=n;x!==null;)if(n=x,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,x=e;else for(;x!==null;){n=x;try{var b=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var w=b.memoizedProps,F=b.memoizedState,d=n.stateNode,c=d.getSnapshotBeforeUpdate(n.elementType===n.type?w:ze(n.type,w),F);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=n.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(g){W(n,n.return,g)}if(e=n.sibling,e!==null){e.return=n.return,x=e;break}x=n.return}return b=Es,Es=!1,b}function _t(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var l=a.destroy;a.destroy=void 0,l!==void 0&&zl(n,t,l)}a=a.next}while(a!==r)}}function ia(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function Bl(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Fc(e){var n=e.alternate;n!==null&&(e.alternate=null,Fc(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[De],delete n[Ot],delete n[hl],delete n[Od],delete n[jd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Lc(e){return e.tag===5||e.tag===3||e.tag===4}function Rs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Lc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Tl(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Fr));else if(r!==4&&(e=e.child,e!==null))for(Tl(e,n,t),e=e.sibling;e!==null;)Tl(e,n,t),e=e.sibling}function El(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(El(e,n,t),e=e.sibling;e!==null;)El(e,n,t),e=e.sibling}var J=null,Be=!1;function Ke(e,n,t){for(t=t.child;t!==null;)Ac(e,n,t),t=t.sibling}function Ac(e,n,t){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(Zr,t)}catch{}switch(t.tag){case 5:te||Un(t,n);case 6:var r=J,a=Be;J=null,Ke(e,n,t),J=r,Be=a,J!==null&&(Be?(e=J,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):J.removeChild(t.stateNode));break;case 18:J!==null&&(Be?(e=J,t=t.stateNode,e.nodeType===8?Ma(e.parentNode,t):e.nodeType===1&&Ma(e,t),It(e)):Ma(J,t.stateNode));break;case 4:r=J,a=Be,J=t.stateNode.containerInfo,Be=!0,Ke(e,n,t),J=r,Be=a;break;case 0:case 11:case 14:case 15:if(!te&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var l=a,i=l.destroy;l=l.tag,i!==void 0&&(l&2||l&4)&&zl(t,n,i),a=a.next}while(a!==r)}Ke(e,n,t);break;case 1:if(!te&&(Un(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(s){W(t,n,s)}Ke(e,n,t);break;case 21:Ke(e,n,t);break;case 22:t.mode&1?(te=(r=te)||t.memoizedState!==null,Ke(e,n,t),te=r):Ke(e,n,t);break;default:Ke(e,n,t)}}function Ms(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new tp),n.forEach(function(r){var a=pp.bind(null,e,r);t.has(r)||(t.add(r),r.then(a,a))})}}function _e(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var a=t[r];try{var l=e,i=n,s=i;e:for(;s!==null;){switch(s.tag){case 5:J=s.stateNode,Be=!1;break e;case 3:J=s.stateNode.containerInfo,Be=!0;break e;case 4:J=s.stateNode.containerInfo,Be=!0;break e}s=s.return}if(J===null)throw Error(v(160));Ac(l,i,a),J=null,Be=!1;var o=a.alternate;o!==null&&(o.return=null),a.return=null}catch(u){W(a,n,u)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Oc(n,e),n=n.sibling}function Oc(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(_e(n,e),Pe(e),r&4){try{_t(3,e,e.return),ia(3,e)}catch(w){W(e,e.return,w)}try{_t(5,e,e.return)}catch(w){W(e,e.return,w)}}break;case 1:_e(n,e),Pe(e),r&512&&t!==null&&Un(t,t.return);break;case 5:if(_e(n,e),Pe(e),r&512&&t!==null&&Un(t,t.return),e.flags&32){var a=e.stateNode;try{Et(a,"")}catch(w){W(e,e.return,w)}}if(r&4&&(a=e.stateNode,a!=null)){var l=e.memoizedProps,i=t!==null?t.memoizedProps:l,s=e.type,o=e.updateQueue;if(e.updateQueue=null,o!==null)try{s==="input"&&l.type==="radio"&&l.name!=null&&io(a,l),el(s,i);var u=el(s,l);for(i=0;i<o.length;i+=2){var m=o[i],h=o[i+1];m==="style"?po(a,h):m==="dangerouslySetInnerHTML"?co(a,h):m==="children"?Et(a,h):Ul(a,m,h,u)}switch(s){case"input":Ya(a,l);break;case"textarea":so(a,l);break;case"select":var f=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!l.multiple;var y=l.value;y!=null?Vn(a,!!l.multiple,y,!1):f!==!!l.multiple&&(l.defaultValue!=null?Vn(a,!!l.multiple,l.defaultValue,!0):Vn(a,!!l.multiple,l.multiple?[]:"",!1))}a[Ot]=l}catch(w){W(e,e.return,w)}}break;case 6:if(_e(n,e),Pe(e),r&4){if(e.stateNode===null)throw Error(v(162));a=e.stateNode,l=e.memoizedProps;try{a.nodeValue=l}catch(w){W(e,e.return,w)}}break;case 3:if(_e(n,e),Pe(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{It(n.containerInfo)}catch(w){W(e,e.return,w)}break;case 4:_e(n,e),Pe(e);break;case 13:_e(n,e),Pe(e),a=e.child,a.flags&8192&&(l=a.memoizedState!==null,a.stateNode.isHidden=l,!l||a.alternate!==null&&a.alternate.memoizedState!==null||(xi=V())),r&4&&Ms(e);break;case 22:if(m=t!==null&&t.memoizedState!==null,e.mode&1?(te=(u=te)||m,_e(n,e),te=u):_e(n,e),Pe(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!m&&e.mode&1)for(x=e,m=e.child;m!==null;){for(h=x=m;x!==null;){switch(f=x,y=f.child,f.tag){case 0:case 11:case 14:case 15:_t(4,f,f.return);break;case 1:Un(f,f.return);var b=f.stateNode;if(typeof b.componentWillUnmount=="function"){r=f,t=f.return;try{n=r,b.props=n.memoizedProps,b.state=n.memoizedState,b.componentWillUnmount()}catch(w){W(r,t,w)}}break;case 5:Un(f,f.return);break;case 22:if(f.memoizedState!==null){Is(h);continue}}y!==null?(y.return=f,x=y):Is(h)}m=m.sibling}e:for(m=null,h=e;;){if(h.tag===5){if(m===null){m=h;try{a=h.stateNode,u?(l=a.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(s=h.stateNode,o=h.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null,s.style.display=uo("display",i))}catch(w){W(e,e.return,w)}}}else if(h.tag===6){if(m===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(w){W(e,e.return,w)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;m===h&&(m=null),h=h.return}m===h&&(m=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:_e(n,e),Pe(e),r&4&&Ms(e);break;case 21:break;default:_e(n,e),Pe(e)}}function Pe(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Lc(t)){var r=t;break e}t=t.return}throw Error(v(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Et(a,""),r.flags&=-33);var l=Rs(e);El(e,l,a);break;case 3:case 4:var i=r.stateNode.containerInfo,s=Rs(e);Tl(e,s,i);break;default:throw Error(v(161))}}catch(o){W(e,e.return,o)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function ap(e,n,t){x=e,jc(e)}function jc(e,n,t){for(var r=(e.mode&1)!==0;x!==null;){var a=x,l=a.child;if(a.tag===22&&r){var i=a.memoizedState!==null||fr;if(!i){var s=a.alternate,o=s!==null&&s.memoizedState!==null||te;s=fr;var u=te;if(fr=i,(te=o)&&!u)for(x=a;x!==null;)i=x,o=i.child,i.tag===22&&i.memoizedState!==null?Ds(a):o!==null?(o.return=i,x=o):Ds(a);for(;l!==null;)x=l,jc(l),l=l.sibling;x=a,fr=s,te=u}Ps(e)}else a.subtreeFlags&8772&&l!==null?(l.return=a,x=l):Ps(e)}}function Ps(e){for(;x!==null;){var n=x;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:te||ia(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!te)if(t===null)r.componentDidMount();else{var a=n.elementType===n.type?t.memoizedProps:ze(n.type,t.memoizedProps);r.componentDidUpdate(a,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=n.updateQueue;l!==null&&vs(n,l,r);break;case 3:var i=n.updateQueue;if(i!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}vs(n,i,t)}break;case 5:var s=n.stateNode;if(t===null&&n.flags&4){t=s;var o=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":o.autoFocus&&t.focus();break;case"img":o.src&&(t.src=o.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var u=n.alternate;if(u!==null){var m=u.memoizedState;if(m!==null){var h=m.dehydrated;h!==null&&It(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}te||n.flags&512&&Bl(n)}catch(f){W(n,n.return,f)}}if(n===e){x=null;break}if(t=n.sibling,t!==null){t.return=n.return,x=t;break}x=n.return}}function Is(e){for(;x!==null;){var n=x;if(n===e){x=null;break}var t=n.sibling;if(t!==null){t.return=n.return,x=t;break}x=n.return}}function Ds(e){for(;x!==null;){var n=x;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{ia(4,n)}catch(o){W(n,t,o)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var a=n.return;try{r.componentDidMount()}catch(o){W(n,a,o)}}var l=n.return;try{Bl(n)}catch(o){W(n,l,o)}break;case 5:var i=n.return;try{Bl(n)}catch(o){W(n,i,o)}}}catch(o){W(n,n.return,o)}if(n===e){x=null;break}var s=n.sibling;if(s!==null){s.return=n.return,x=s;break}x=n.return}}var lp=Math.ceil,Qr=Qe.ReactCurrentDispatcher,bi=Qe.ReactCurrentOwner,ke=Qe.ReactCurrentBatchConfig,R=0,X=null,$=null,Z=0,fe=0,Hn=fn(0),Q=0,$t=null,zn=0,sa=0,wi=0,zt=null,oe=null,xi=0,tt=1/0,Ae=null,Kr=!1,Rl=null,sn=null,hr=!1,en=null,Yr=0,Bt=0,Ml=null,Nr=-1,_r=0;function le(){return R&6?V():Nr!==-1?Nr:Nr=V()}function on(e){return e.mode&1?R&2&&Z!==0?Z&-Z:Ud.transition!==null?(_r===0&&(_r=Co()),_r):(e=M,e!==0||(e=window.event,e=e===void 0?16:Ro(e.type)),e):1}function Re(e,n,t,r){if(50<Bt)throw Bt=0,Ml=null,Error(v(185));Qt(e,t,r),(!(R&2)||e!==X)&&(e===X&&(!(R&2)&&(sa|=t),Q===4&&Ze(e,Z)),pe(e,r),t===1&&R===0&&!(n.mode&1)&&(tt=V()+500,ra&&hn()))}function pe(e,n){var t=e.callbackNode;Uu(e,n);var r=Mr(e,e===X?Z:0);if(r===0)t!==null&&Vi(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Vi(t),n===1)e.tag===0?Wd(Fs.bind(null,e)):Xo(Fs.bind(null,e)),Ld(function(){!(R&6)&&hn()}),t=null;else{switch(No(r)){case 1:t=Ql;break;case 4:t=ko;break;case 16:t=Rr;break;case 536870912:t=So;break;default:t=Rr}t=Kc(t,Wc.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Wc(e,n){if(Nr=-1,_r=0,R&6)throw Error(v(327));var t=e.callbackNode;if(Yn()&&e.callbackNode!==t)return null;var r=Mr(e,e===X?Z:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=Xr(e,r);else{n=r;var a=R;R|=2;var l=Hc();(X!==e||Z!==n)&&(Ae=null,tt=V()+500,kn(e,n));do try{op();break}catch(s){Uc(e,s)}while(!0);ii(),Qr.current=l,R=a,$!==null?n=0:(X=null,Z=0,n=Q)}if(n!==0){if(n===2&&(a=ll(e),a!==0&&(r=a,n=Pl(e,a))),n===1)throw t=$t,kn(e,0),Ze(e,r),pe(e,V()),t;if(n===6)Ze(e,r);else{if(a=e.current.alternate,!(r&30)&&!ip(a)&&(n=Xr(e,r),n===2&&(l=ll(e),l!==0&&(r=l,n=Pl(e,l))),n===1))throw t=$t,kn(e,0),Ze(e,r),pe(e,V()),t;switch(e.finishedWork=a,e.finishedLanes=r,n){case 0:case 1:throw Error(v(345));case 2:yn(e,oe,Ae);break;case 3:if(Ze(e,r),(r&130023424)===r&&(n=xi+500-V(),10<n)){if(Mr(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){le(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=fl(yn.bind(null,e,oe,Ae),n);break}yn(e,oe,Ae);break;case 4:if(Ze(e,r),(r&4194240)===r)break;for(n=e.eventTimes,a=-1;0<r;){var i=31-Ee(r);l=1<<i,i=n[i],i>a&&(a=i),r&=~l}if(r=a,r=V()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*lp(r/1960))-r,10<r){e.timeoutHandle=fl(yn.bind(null,e,oe,Ae),r);break}yn(e,oe,Ae);break;case 5:yn(e,oe,Ae);break;default:throw Error(v(329))}}}return pe(e,V()),e.callbackNode===t?Wc.bind(null,e):null}function Pl(e,n){var t=zt;return e.current.memoizedState.isDehydrated&&(kn(e,n).flags|=256),e=Xr(e,n),e!==2&&(n=oe,oe=t,n!==null&&Il(n)),e}function Il(e){oe===null?oe=e:oe.push.apply(oe,e)}function ip(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var a=t[r],l=a.getSnapshot;a=a.value;try{if(!Me(l(),a))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ze(e,n){for(n&=~wi,n&=~sa,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-Ee(n),r=1<<t;e[t]=-1,n&=~r}}function Fs(e){if(R&6)throw Error(v(327));Yn();var n=Mr(e,0);if(!(n&1))return pe(e,V()),null;var t=Xr(e,n);if(e.tag!==0&&t===2){var r=ll(e);r!==0&&(n=r,t=Pl(e,r))}if(t===1)throw t=$t,kn(e,0),Ze(e,n),pe(e,V()),t;if(t===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,yn(e,oe,Ae),pe(e,V()),null}function ki(e,n){var t=R;R|=1;try{return e(n)}finally{R=t,R===0&&(tt=V()+500,ra&&hn())}}function Bn(e){en!==null&&en.tag===0&&!(R&6)&&Yn();var n=R;R|=1;var t=ke.transition,r=M;try{if(ke.transition=null,M=1,e)return e()}finally{M=r,ke.transition=t,R=n,!(R&6)&&hn()}}function Si(){fe=Hn.current,D(Hn)}function kn(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,Fd(t)),$!==null)for(t=$.return;t!==null;){var r=t;switch(ri(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Lr();break;case 3:et(),D(ue),D(re),pi();break;case 5:di(r);break;case 4:et();break;case 13:D(A);break;case 19:D(A);break;case 10:si(r.type._context);break;case 22:case 23:Si()}t=t.return}if(X=e,$=e=cn(e.current,null),Z=fe=n,Q=0,$t=null,wi=sa=zn=0,oe=zt=null,wn!==null){for(n=0;n<wn.length;n++)if(t=wn[n],r=t.interleaved,r!==null){t.interleaved=null;var a=r.next,l=t.pending;if(l!==null){var i=l.next;l.next=a,r.next=i}t.pending=r}wn=null}return e}function Uc(e,n){do{var t=$;try{if(ii(),kr.current=Gr,$r){for(var r=O.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}$r=!1}if(_n=0,Y=G=O=null,Nt=!1,Ut=0,bi.current=null,t===null||t.return===null){Q=1,$t=n,$=null;break}e:{var l=e,i=t.return,s=t,o=n;if(n=Z,s.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){var u=o,m=s,h=m.tag;if(!(m.mode&1)&&(h===0||h===11||h===15)){var f=m.alternate;f?(m.updateQueue=f.updateQueue,m.memoizedState=f.memoizedState,m.lanes=f.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Ss(i);if(y!==null){y.flags&=-257,Cs(y,i,s,l,n),y.mode&1&&ks(l,u,n),n=y,o=u;var b=n.updateQueue;if(b===null){var w=new Set;w.add(o),n.updateQueue=w}else b.add(o);break e}else{if(!(n&1)){ks(l,u,n),Ci();break e}o=Error(v(426))}}else if(L&&s.mode&1){var F=Ss(i);if(F!==null){!(F.flags&65536)&&(F.flags|=256),Cs(F,i,s,l,n),ai(nt(o,s));break e}}l=o=nt(o,s),Q!==4&&(Q=2),zt===null?zt=[l]:zt.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,n&=-n,l.lanes|=n;var d=Nc(l,o,n);gs(l,d);break e;case 1:s=o;var c=l.type,p=l.stateNode;if(!(l.flags&128)&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(sn===null||!sn.has(p)))){l.flags|=65536,n&=-n,l.lanes|=n;var g=_c(l,s,n);gs(l,g);break e}}l=l.return}while(l!==null)}$c(t)}catch(k){n=k,$===t&&t!==null&&($=t=t.return);continue}break}while(!0)}function Hc(){var e=Qr.current;return Qr.current=Gr,e===null?Gr:e}function Ci(){(Q===0||Q===3||Q===2)&&(Q=4),X===null||!(zn&268435455)&&!(sa&268435455)||Ze(X,Z)}function Xr(e,n){var t=R;R|=2;var r=Hc();(X!==e||Z!==n)&&(Ae=null,kn(e,n));do try{sp();break}catch(a){Uc(e,a)}while(!0);if(ii(),R=t,Qr.current=r,$!==null)throw Error(v(261));return X=null,Z=0,Q}function sp(){for(;$!==null;)Vc($)}function op(){for(;$!==null&&!Pu();)Vc($)}function Vc(e){var n=Qc(e.alternate,e,fe);e.memoizedProps=e.pendingProps,n===null?$c(e):$=n,bi.current=null}function $c(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=np(t,n),t!==null){t.flags&=32767,$=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Q=6,$=null;return}}else if(t=ep(t,n,fe),t!==null){$=t;return}if(n=n.sibling,n!==null){$=n;return}$=n=e}while(n!==null);Q===0&&(Q=5)}function yn(e,n,t){var r=M,a=ke.transition;try{ke.transition=null,M=1,cp(e,n,t,r)}finally{ke.transition=a,M=r}return null}function cp(e,n,t,r){do Yn();while(en!==null);if(R&6)throw Error(v(327));t=e.finishedWork;var a=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var l=t.lanes|t.childLanes;if(Hu(e,l),e===X&&($=X=null,Z=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||hr||(hr=!0,Kc(Rr,function(){return Yn(),null})),l=(t.flags&15990)!==0,t.subtreeFlags&15990||l){l=ke.transition,ke.transition=null;var i=M;M=1;var s=R;R|=4,bi.current=null,rp(e,t),Oc(t,e),Td(dl),Pr=!!ul,dl=ul=null,e.current=t,ap(t),Iu(),R=s,M=i,ke.transition=l}else e.current=t;if(hr&&(hr=!1,en=e,Yr=a),l=e.pendingLanes,l===0&&(sn=null),Lu(t.stateNode),pe(e,V()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)a=n[t],r(a.value,{componentStack:a.stack,digest:a.digest});if(Kr)throw Kr=!1,e=Rl,Rl=null,e;return Yr&1&&e.tag!==0&&Yn(),l=e.pendingLanes,l&1?e===Ml?Bt++:(Bt=0,Ml=e):Bt=0,hn(),null}function Yn(){if(en!==null){var e=No(Yr),n=ke.transition,t=M;try{if(ke.transition=null,M=16>e?16:e,en===null)var r=!1;else{if(e=en,en=null,Yr=0,R&6)throw Error(v(331));var a=R;for(R|=4,x=e.current;x!==null;){var l=x,i=l.child;if(x.flags&16){var s=l.deletions;if(s!==null){for(var o=0;o<s.length;o++){var u=s[o];for(x=u;x!==null;){var m=x;switch(m.tag){case 0:case 11:case 15:_t(8,m,l)}var h=m.child;if(h!==null)h.return=m,x=h;else for(;x!==null;){m=x;var f=m.sibling,y=m.return;if(Fc(m),m===u){x=null;break}if(f!==null){f.return=y,x=f;break}x=y}}}var b=l.alternate;if(b!==null){var w=b.child;if(w!==null){b.child=null;do{var F=w.sibling;w.sibling=null,w=F}while(w!==null)}}x=l}}if(l.subtreeFlags&2064&&i!==null)i.return=l,x=i;else e:for(;x!==null;){if(l=x,l.flags&2048)switch(l.tag){case 0:case 11:case 15:_t(9,l,l.return)}var d=l.sibling;if(d!==null){d.return=l.return,x=d;break e}x=l.return}}var c=e.current;for(x=c;x!==null;){i=x;var p=i.child;if(i.subtreeFlags&2064&&p!==null)p.return=i,x=p;else e:for(i=c;x!==null;){if(s=x,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:ia(9,s)}}catch(k){W(s,s.return,k)}if(s===i){x=null;break e}var g=s.sibling;if(g!==null){g.return=s.return,x=g;break e}x=s.return}}if(R=a,hn(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(Zr,e)}catch{}r=!0}return r}finally{M=t,ke.transition=n}}return!1}function Ls(e,n,t){n=nt(t,n),n=Nc(e,n,1),e=ln(e,n,1),n=le(),e!==null&&(Qt(e,1,n),pe(e,n))}function W(e,n,t){if(e.tag===3)Ls(e,e,t);else for(;n!==null;){if(n.tag===3){Ls(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(sn===null||!sn.has(r))){e=nt(t,e),e=_c(n,e,1),n=ln(n,e,1),e=le(),n!==null&&(Qt(n,1,e),pe(n,e));break}}n=n.return}}function up(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=le(),e.pingedLanes|=e.suspendedLanes&t,X===e&&(Z&t)===t&&(Q===4||Q===3&&(Z&130023424)===Z&&500>V()-xi?kn(e,0):wi|=t),pe(e,n)}function Gc(e,n){n===0&&(e.mode&1?(n=ar,ar<<=1,!(ar&130023424)&&(ar=4194304)):n=1);var t=le();e=$e(e,n),e!==null&&(Qt(e,n,t),pe(e,t))}function dp(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Gc(e,t)}function pp(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(t=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(v(314))}r!==null&&r.delete(n),Gc(e,t)}var Qc;Qc=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||ue.current)ce=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return ce=!1,qd(e,n,t);ce=!!(e.flags&131072)}else ce=!1,L&&n.flags&1048576&&Jo(n,jr,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;Cr(e,n),e=n.pendingProps;var a=Jn(n,re.current);Kn(n,t),a=hi(null,n,r,e,a,t);var l=mi();return n.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,de(r)?(l=!0,Ar(n)):l=!1,n.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ci(n),a.updater=la,n.stateNode=a,a._reactInternals=n,wl(n,r,e,t),n=Sl(null,n,r,!0,l,t)):(n.tag=0,L&&l&&ti(n),ae(null,n,a,t),n=n.child),n;case 16:r=n.elementType;e:{switch(Cr(e,n),e=n.pendingProps,a=r._init,r=a(r._payload),n.type=r,a=n.tag=hp(r),e=ze(r,e),a){case 0:n=kl(null,n,r,e,t);break e;case 1:n=zs(null,n,r,e,t);break e;case 11:n=Ns(null,n,r,e,t);break e;case 14:n=_s(null,n,r,ze(r.type,e),t);break e}throw Error(v(306,r,""))}return n;case 0:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:ze(r,a),kl(e,n,r,a,t);case 1:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:ze(r,a),zs(e,n,r,a,t);case 3:e:{if(Ec(n),e===null)throw Error(v(387));r=n.pendingProps,l=n.memoizedState,a=l.element,rc(e,n),Hr(n,r,null,t);var i=n.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},n.updateQueue.baseState=l,n.memoizedState=l,n.flags&256){a=nt(Error(v(423)),n),n=Bs(e,n,r,t,a);break e}else if(r!==a){a=nt(Error(v(424)),n),n=Bs(e,n,r,t,a);break e}else for(he=an(n.stateNode.containerInfo.firstChild),me=n,L=!0,Te=null,t=nc(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Zn(),r===a){n=Ge(e,n,t);break e}ae(e,n,r,t)}n=n.child}return n;case 5:return ac(n),e===null&&vl(n),r=n.type,a=n.pendingProps,l=e!==null?e.memoizedProps:null,i=a.children,pl(r,a)?i=null:l!==null&&pl(r,l)&&(n.flags|=32),Tc(e,n),ae(e,n,i,t),n.child;case 6:return e===null&&vl(n),null;case 13:return Rc(e,n,t);case 4:return ui(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=qn(n,null,r,t):ae(e,n,r,t),n.child;case 11:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:ze(r,a),Ns(e,n,r,a,t);case 7:return ae(e,n,n.pendingProps,t),n.child;case 8:return ae(e,n,n.pendingProps.children,t),n.child;case 12:return ae(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,a=n.pendingProps,l=n.memoizedProps,i=a.value,P(Wr,r._currentValue),r._currentValue=i,l!==null)if(Me(l.value,i)){if(l.children===a.children&&!ue.current){n=Ge(e,n,t);break e}}else for(l=n.child,l!==null&&(l.return=n);l!==null;){var s=l.dependencies;if(s!==null){i=l.child;for(var o=s.firstContext;o!==null;){if(o.context===r){if(l.tag===1){o=Ue(-1,t&-t),o.tag=2;var u=l.updateQueue;if(u!==null){u=u.shared;var m=u.pending;m===null?o.next=o:(o.next=m.next,m.next=o),u.pending=o}}l.lanes|=t,o=l.alternate,o!==null&&(o.lanes|=t),yl(l.return,t,n),s.lanes|=t;break}o=o.next}}else if(l.tag===10)i=l.type===n.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(v(341));i.lanes|=t,s=i.alternate,s!==null&&(s.lanes|=t),yl(i,t,n),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===n){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}ae(e,n,a.children,t),n=n.child}return n;case 9:return a=n.type,r=n.pendingProps.children,Kn(n,t),a=Se(a),r=r(a),n.flags|=1,ae(e,n,r,t),n.child;case 14:return r=n.type,a=ze(r,n.pendingProps),a=ze(r.type,a),_s(e,n,r,a,t);case 15:return zc(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,a=n.pendingProps,a=n.elementType===r?a:ze(r,a),Cr(e,n),n.tag=1,de(r)?(e=!0,Ar(n)):e=!1,Kn(n,t),Cc(n,r,a),wl(n,r,a,t),Sl(null,n,r,!0,e,t);case 19:return Mc(e,n,t);case 22:return Bc(e,n,t)}throw Error(v(156,n.tag))};function Kc(e,n){return xo(e,n)}function fp(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xe(e,n,t,r){return new fp(e,n,t,r)}function Ni(e){return e=e.prototype,!(!e||!e.isReactComponent)}function hp(e){if(typeof e=="function")return Ni(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Vl)return 11;if(e===$l)return 14}return 2}function cn(e,n){var t=e.alternate;return t===null?(t=xe(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function zr(e,n,t,r,a,l){var i=2;if(r=e,typeof e=="function")Ni(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case Pn:return Sn(t.children,a,l,n);case Hl:i=8,a|=8;break;case Va:return e=xe(12,t,n,a|2),e.elementType=Va,e.lanes=l,e;case $a:return e=xe(13,t,n,a),e.elementType=$a,e.lanes=l,e;case Ga:return e=xe(19,t,n,a),e.elementType=Ga,e.lanes=l,e;case ro:return oa(t,a,l,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case no:i=10;break e;case to:i=9;break e;case Vl:i=11;break e;case $l:i=14;break e;case Ye:i=16,r=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return n=xe(i,t,n,a),n.elementType=e,n.type=r,n.lanes=l,n}function Sn(e,n,t,r){return e=xe(7,e,r,n),e.lanes=t,e}function oa(e,n,t,r){return e=xe(22,e,r,n),e.elementType=ro,e.lanes=t,e.stateNode={isHidden:!1},e}function ja(e,n,t){return e=xe(6,e,null,n),e.lanes=t,e}function Wa(e,n,t){return n=xe(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function mp(e,n,t,r,a){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xa(0),this.expirationTimes=xa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xa(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function _i(e,n,t,r,a,l,i,s,o){return e=new mp(e,n,t,s,o),n===1?(n=1,l===!0&&(n|=8)):n=0,l=xe(3,null,null,n),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},ci(l),e}function gp(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Mn,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Yc(e){if(!e)return dn;e=e._reactInternals;e:{if(En(e)!==e||e.tag!==1)throw Error(v(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(de(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(v(171))}if(e.tag===1){var t=e.type;if(de(t))return Yo(e,t,n)}return n}function Xc(e,n,t,r,a,l,i,s,o){return e=_i(t,r,!0,e,a,l,i,s,o),e.context=Yc(null),t=e.current,r=le(),a=on(t),l=Ue(r,a),l.callback=n??null,ln(t,l,a),e.current.lanes=a,Qt(e,a,r),pe(e,r),e}function ca(e,n,t,r){var a=n.current,l=le(),i=on(a);return t=Yc(t),n.context===null?n.context=t:n.pendingContext=t,n=Ue(l,i),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=ln(a,n,i),e!==null&&(Re(e,a,i,l),xr(e,a,i)),i}function Jr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function As(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function zi(e,n){As(e,n),(e=e.alternate)&&As(e,n)}function vp(){return null}var Jc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Bi(e){this._internalRoot=e}ua.prototype.render=Bi.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(v(409));ca(e,n,null,null)};ua.prototype.unmount=Bi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Bn(function(){ca(null,e,null,null)}),n[Ve]=null}};function ua(e){this._internalRoot=e}ua.prototype.unstable_scheduleHydration=function(e){if(e){var n=Bo();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Je.length&&n!==0&&n<Je[t].priority;t++);Je.splice(t,0,e),t===0&&Eo(e)}};function Ti(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function da(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Os(){}function yp(e,n,t,r,a){if(a){if(typeof r=="function"){var l=r;r=function(){var u=Jr(i);l.call(u)}}var i=Xc(n,r,e,0,null,!1,!1,"",Os);return e._reactRootContainer=i,e[Ve]=i.current,Lt(e.nodeType===8?e.parentNode:e),Bn(),i}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var s=r;r=function(){var u=Jr(o);s.call(u)}}var o=_i(e,0,!1,null,null,!1,!1,"",Os);return e._reactRootContainer=o,e[Ve]=o.current,Lt(e.nodeType===8?e.parentNode:e),Bn(function(){ca(n,o,t,r)}),o}function pa(e,n,t,r,a){var l=t._reactRootContainer;if(l){var i=l;if(typeof a=="function"){var s=a;a=function(){var o=Jr(i);s.call(o)}}ca(n,i,e,a)}else i=yp(t,n,e,a,r);return Jr(i)}_o=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=yt(n.pendingLanes);t!==0&&(Kl(n,t|1),pe(n,V()),!(R&6)&&(tt=V()+500,hn()))}break;case 13:Bn(function(){var r=$e(e,1);if(r!==null){var a=le();Re(r,e,1,a)}}),zi(e,1)}};Yl=function(e){if(e.tag===13){var n=$e(e,134217728);if(n!==null){var t=le();Re(n,e,134217728,t)}zi(e,134217728)}};zo=function(e){if(e.tag===13){var n=on(e),t=$e(e,n);if(t!==null){var r=le();Re(t,e,n,r)}zi(e,n)}};Bo=function(){return M};To=function(e,n){var t=M;try{return M=e,n()}finally{M=t}};tl=function(e,n,t){switch(n){case"input":if(Ya(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var a=ta(r);if(!a)throw Error(v(90));lo(r),Ya(r,a)}}}break;case"textarea":so(e,t);break;case"select":n=t.value,n!=null&&Vn(e,!!t.multiple,n,!1)}};mo=ki;go=Bn;var bp={usingClientEntryPoint:!1,Events:[Yt,Ln,ta,fo,ho,ki]},mt={findFiberByHostInstance:bn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wp={bundleType:mt.bundleType,version:mt.version,rendererPackageName:mt.rendererPackageName,rendererConfig:mt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=bo(e),e===null?null:e.stateNode},findFiberByHostInstance:mt.findFiberByHostInstance||vp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var mr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!mr.isDisabled&&mr.supportsFiber)try{Zr=mr.inject(wp),Fe=mr}catch{}}ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bp;ve.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ti(n))throw Error(v(200));return gp(e,n,null,t)};ve.createRoot=function(e,n){if(!Ti(e))throw Error(v(299));var t=!1,r="",a=Jc;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),n=_i(e,1,!1,null,null,t,!1,r,a),e[Ve]=n.current,Lt(e.nodeType===8?e.parentNode:e),new Bi(n)};ve.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=bo(n),e=e===null?null:e.stateNode,e};ve.flushSync=function(e){return Bn(e)};ve.hydrate=function(e,n,t){if(!da(n))throw Error(v(200));return pa(null,e,n,!0,t)};ve.hydrateRoot=function(e,n,t){if(!Ti(e))throw Error(v(405));var r=t!=null&&t.hydratedSources||null,a=!1,l="",i=Jc;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),n=Xc(n,null,e,1,t??null,a,!1,l,i),e[Ve]=n.current,Lt(e),r)for(e=0;e<r.length;e++)t=r[e],a=t._getVersion,a=a(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,a]:n.mutableSourceEagerHydrationData.push(t,a);return new ua(n)};ve.render=function(e,n,t){if(!da(n))throw Error(v(200));return pa(null,e,n,!1,t)};ve.unmountComponentAtNode=function(e){if(!da(e))throw Error(v(40));return e._reactRootContainer?(Bn(function(){pa(null,null,e,!1,function(){e._reactRootContainer=null,e[Ve]=null})}),!0):!1};ve.unstable_batchedUpdates=ki;ve.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!da(t))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return pa(e,n,t,!1,r)};ve.version="18.3.1-next-f1338f8080-20240426";function Zc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zc)}catch(e){console.error(e)}}Zc(),Js.exports=ve;var xp=Js.exports,qc,js=xp;qc=js.createRoot,js.hydrateRoot;const kp=`/* Release Center native DSH Client UI (v3: rich styling + branch pickers).
 * Mounts as "打包中心" in conversation.view next to Chat / Trajectory.
 * Pure React via module loader; all colors come from --dsw-alias-* theme tokens (+ color-mix).
 * Communicates only with the Host route /dsh-release-center/api/* (no external webpage). */
window.__ModuleLoader__.load({
  id: "dsh-release-center",
  factory(require) {
    const React = require("react");
    const h = React.createElement;
    const { useState, useEffect, useRef, useCallback, useMemo } = React;

    const API_BASE = (typeof document !== "undefined" && document.baseURI ? new URL("dsh-release-center/api", document.baseURI).href : "/dsh-release-center/api").replace(/\\/+$/, "");
    const CSS = [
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
      "      .rc-git-diffbox { flex:1; overflow:auto; font-family:ui-monospace, SFMono-Regular, Consolas, monospace; font-size:11.5px; line-height:1.5; background:var(--dsw-alias-bg-base); }",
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
      ".rc-task-history-scroll { max-height:clamp(320px, 58vh, 760px); overflow-y:auto; padding-right:2px; }",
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
      if (s.includes("生产")) return { background: T.brandBg, color: T.brand };
      if (s.includes("归档")) return { background: T.mutedBg, color: T.dim };
      if (s.includes("独立")) return { background: T.warnBg, color: T.warn };
      return { background: T.okBg, color: T.ok };
    }
    function statusMeta(st) {
      if (st === "success") return { text: "成功", bg: T.okBg, color: T.ok, dot: T.ok, pulse: false, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-success-primary) 55%, transparent)" };
      if (st === "failed") return { text: "失败", bg: T.errBg, color: T.err, dot: T.err, pulse: false, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-error-primary) 55%, transparent)" };
      if (st === "cancelled") return { text: "已取消", bg: "linear-gradient(135deg, color-mix(in srgb, var(--dsw-alias-label-tertiary) 18%, transparent), color-mix(in srgb, var(--dsw-alias-label-tertiary) 6%, var(--dsw-alias-bg-base)))", color: T.sub, dot: T.dim, pulse: false };
      if (st === "cancel_requested") return { text: "取消中", bg: T.warnBg, color: T.warn, dot: T.warn, pulse: true, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-state-warn-primary, var(--dsw-alias-brand-primary)) 50%, transparent)" };
      return { text: st === "queued" ? "排队中" : "构建中", bg: T.brandBg, color: T.brand, dot: T.brand, pulse: true, glow: "0 4px 12px -6px color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent)" };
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
        const data = await res.json().catch(() => ({ ok: false, error: "响应解析失败 HTTP " + res.status }));
        if (!res.ok || data.ok === false) {
          const err = new Error(typeof data.error === "string" ? data.error : JSON.stringify(data.error || ("HTTP " + res.status)));
          err.status = res.status;
          throw err;
        }
        return data.data;
      } catch (e) {
        if (e && e.name === "AbortError") throw new Error("请求超时（超过 " + Math.round(timeoutMs / 1000) + " 秒），请稍后重试或检查服务状态");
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
              h("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontWeight: value ? 600 : 400, color: value ? "var(--dsw-alias-label-primary)" : "var(--dsw-alias-label-tertiary)" } }, value || placeholder || "选择分支")
            ),
            h("span", { style: { color: "var(--dsw-alias-label-secondary)" } }, h(Icon, { name: "chevron", size: 14 }))
          ),
          onRefresh && h("button", { type: "button", className: "rc-btn", title: "重新拉取远程分支列表", onClick: onRefresh, disabled: loading, style: { padding: "0 10px" } },
            h("span", { className: loading ? "rc-spin" : "", style: { display: "inline-flex" } }, h(Icon, { name: "refresh", size: 14 })))
        ),
        open && h("div", { className: "rc-branch-pop" },
          h("div", { className: "rc-branch-head" },
            h("div", { style: { position: "relative" } },
              h("input", { autoFocus: true, className: "rc-input", style: { paddingLeft: 32, paddingTop: 7, paddingBottom: 7 }, placeholder: "搜索分支名称（或输入新分支名回车）", value: q, onChange: e => setQ(e.target.value), onKeyDown: e => {
                if (e.key === "Enter" && q.trim()) { onChange(q.trim()); setOpen(false); }
                if (e.key === "Escape") setOpen(false);
              } }),
              h("span", { style: { position: "absolute", left: 10, top: 10, color: "var(--dsw-alias-label-tertiary)" } }, h(Icon, { name: "search", size: 14 }))
            )
          ),
          h("div", { className: "rc-scroll rc-branch-list" },
            filtered.length === 0 && h("div", { style: { padding: "12px 10px", fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, list.length ? "无匹配分支（可回车使用输入的分支名）" : "正在加载分支列表…（也可直接输入分支名后按 Enter）"),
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
                h("span", { className: "rc-pill", style: { ...policyStyle(b.policy_label), fontSize: 10.5, padding: "1px 8px" } }, b.policy_label || "分支")
              );
            }),
            q.trim() && !exactMatch && h("div", { className: "rc-branch-item", onClick: () => { onChange(q.trim()); setOpen(false); }, style: { borderTop: "1px solid var(--dsw-alias-border-l2)", marginTop: 4 } },
              h("span", { style: { fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, color: T.brand } }, h(Icon, { name: "branch", size: 13 }), "使用分支名：" + q.trim())
            )
          )
        )
      );
    }

    const CONFIG_GROUPS = [
      { title: "路径与目录", icon: "folder", fields: [
        { key: "workspace_dir", label: "默认工作区目录", placeholder: "如 D:/workspace/demo（留空走干净 worktree 打包）" },
        { key: "data_dir", label: "数据与产物存放根目录", placeholder: "默认 ~/.release-center-plugin/data" },
        { key: "default_branch", label: "默认打包分支（可在工作台一键选择）", placeholder: "如 feat-integration-test" },
        { key: "port", label: "内部服务端口（默认 18765）", placeholder: "18765", type: "number" },
        { key: "backend_dir_name", label: "后端子目录名", placeholder: "data-platform-server" },
        { key: "frontend_dir_name", label: "前端子目录名", placeholder: "data-platform-ui-admin" },
      ]},
      { title: "Maven / JDK 工具链", icon: "server", fields: [
        { key: "maven_repo", label: "Maven 本地仓库路径", placeholder: "如 D:/Users/hulin/.m2/repository" },
        { key: "maven_extra_args", label: "Maven 额外参数", placeholder: "-o -llr -T 4" },
        { key: "java_home", label: "JDK 路径（JAVA_HOME）", placeholder: "如 D:/Users/hulin/.jdks/corretto-1.8.0_512" },
        { key: "maven_jvm_opts", label: "Maven JVM 参数（MAVEN_OPTS）", placeholder: "如 -Xmx1536m" },
        { key: "maven_bin", label: "Maven 命令或路径", placeholder: "mvn（Windows 自动用 mvn.cmd）" },
        { key: "use_maven_settings", type: "switch", label: "使用内置 maven-settings.xml（私服镜像）" },
        { key: "maven_test_skip", type: "switch", label: "打包时跳过测试编译与执行（-Dmaven.test.skip=true，避免残留测试文件导致打包失败）" },
      ]},
      { title: "前端脚本与运行环境", icon: "layers", fields: [
        { key: "frontend_pm", label: "前端包管理器", type: "select", options: ["auto", "pnpm", "npm"] },
        { key: "frontend_build_script", label: "前端测试脚本名（留空按系统选）", placeholder: "Windows: build:win / 其他: build" },
        { key: "frontend_prod_script", label: "前端生产脚本名（留空按系统选）", placeholder: "Windows: prod:win / 其他: prod" },
        { key: "pnpm_bin", label: "pnpm 命令或路径", placeholder: "pnpm" },
        { key: "npm_bin", label: "npm 命令或路径", placeholder: "npm" },
        { key: "python_bin", label: "Python 解释器路径（留空自动检测）", placeholder: "python 或 python3 绝对路径" },
      ]},
      { title: "网页端", icon: "terminal", fields: [
        { key: "web_enabled", type: "switch", label: "启用浏览器网页端（默认开启；关闭后仍可在 DSH 面板与对话工具中使用，浏览器打开内部端口将显示禁用提示）" },
      ]},
    ];

    function ConfigPanel({ effective, onSaved, onDirtyChange }) {
      const initialRef = useRef(null);
      const [form, setForm] = useState({});
      const [dirtyKeys, setDirtyKeys] = useState(new Set());
      const [saving, setSaving] = useState(false);
      const [msg, setMsg] = useState("");
      const [msgType, setMsgType] = useState("ok");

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
          if (!Number.isInteger(p) || p < 1024 || p > 65535) { setMsg("端口必须是 1024–65535 之间的整数（建议保留默认 18765）"); setMsgType("err"); return; }
        }
        setSaving(true); setMsg("");
        try {
          const values = {};
          for (const k of dirtyKeys) {
            let v = form[k];
            if (k === "port") v = Number(v);
            values[k] = v;
          }
          if (Object.keys(values).length === 0) { setMsg("没有需要保存的修改"); setMsgType("ok"); setSaving(false); return; }
          const res = await runTool("rc_config_set", { values });
          setMsg("✓ " + (res.note || "配置已保存并生效"));
          setMsgType("ok");
          initialRef.current = { ...form };
          setDirtyKeys(new Set());
          if (onDirtyChange) onDirtyChange(false);
          if (res && res.restart_scheduled) {
            setTimeout(() => { window.location.href = res.restart_url || "/"; }, Math.max(1200, Number(res.restart_delay_ms) || 2200));
            return;
          }
          if (onSaved) await onSaved();
        } catch (e) {
          setMsg("保存失败：" + e.message); setMsgType("err");
        } finally { setSaving(false); }
      }

      async function reload() {
        if (dirtyKeys.size > 0 && !(await uiConfirm({ title: "放弃未保存修改", message: "有未保存的配置修改，确定放弃并重新读取吗？", okText: "放弃修改" }))) return;
        const nf = buildFormFrom(effective);
        initialRef.current = nf; setForm(nf); setDirtyKeys(new Set());
        if (onDirtyChange) onDirtyChange(false);
        setMsg("已重新读取当前生效配置"); setMsgType("ok");
      }

      return h("div", null,
        h("div", { className: "rc-banner rc-banner-warn" },
          h("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" } },
            h(Icon, { name: "shield", size: 17 }),
            h("div", { className: "rc-banner-warn-inner" }, "所有参数保存在用户插件配置（~/.release-center-plugin/config.json），保存后 Agent 工具与本面板同时生效。工作区、Maven、前端脚本与网页端开关立即生效；端口、数据目录、仓库目录等启动参数保存后请重启本地打包服务（如正在构建，会在任务结束后由插件自动重启）。")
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
                h("label", { className: "rc-label" }, f.label, dirtyKeys.has(f.key) ? h("span", { style: { color: "var(--dsw-alias-brand-primary)", marginLeft: 6 } }, "● 已修改") : null),
                f.type === "select"
                  ? h("select", { className: "rc-select", value: form[f.key] || "auto", onChange: e => updateField(f.key, e.target.value) }, f.options.map(o => h("option", { key: o, value: o }, o)))
                  : h("input", { className: "rc-input", type: f.type || "text", value: form[f.key] !== undefined ? form[f.key] : "", placeholder: f.placeholder || "", onChange: e => updateField(f.key, e.target.value) })
              );
            })
          )
        )),
        h("div", { className: "rc-card", style: { position: "sticky", bottom: 0, boxShadow: "0 -6px 20px color-mix(in srgb, var(--dsw-alias-bg-base) 85%, transparent)" } },
          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } },
            h("div", { style: { fontSize: 12.5, color: msg ? (msgType === "ok" ? T.ok : T.err) : "var(--dsw-alias-label-secondary)" } }, msg || (dirtyKeys.size ? "有 " + dirtyKeys.size + " 项参数已修改待保存" : "所有配置项与已生效参数一致")),
            h("div", { style: { display: "flex", gap: 10 } },
              h("button", { className: "rc-btn", onClick: reload }, "重新读取"),
              h("button", { className: "rc-btn-primary", disabled: saving || dirtyKeys.size === 0, onClick: save }, h(Icon, { name: "check", size: 15 }), saving ? "保存中…" : "保存配置")
            )
          )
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
          title: (opts && opts.title) || "请确认操作",
          message: (opts && opts.message) || "",
          okText: (opts && opts.okText) || "确认",
          altText: (opts && opts.altText) || "",
          cancelText: (opts && opts.cancelText) || "取消",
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
      items.push({ label: (kind === "local" ? "本地分支：" : kind === "remote" ? "远程分支：" : "标签：") + name, icon: kind === "local" ? "branch" : "star", disabled: true, run: () => {} });

      if (kind === "tag") {
        items.push({ label: "查看此标签提交", icon: "git", run: () => { setSelBranch(name); setScopeMode("branch"); } });
        items.push({ label: "基于此标签新建分支…", icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: name, checkoutNow: true, track: false }) });
        items.push({ sep: true });
        items.push({ label: "删除本地标签 " + name, icon: "x", danger: true, run: async () => { if (await uiConfirm({ title: "删除本地标签", message: "确认删除本地标签 " + name + "？（不影响远程标签）", danger: true, okText: "删除" })) doAction("tagDelete", { name, confirm: true }, "删除标签"); } });
        return items;
      }

      if (kind === "local") {
        const cmpRef = b.compareRef || b.upstream || ("origin/" + name);
        items.push({ label: "更新合并此分支与同名远程 " + cmpRef + (isCur ? "（当前分支更新工作区）" : "（不切换当前分支）"), icon: "refresh", badge: b.behind ? ("↓" + b.behind) : "已最新", run: () => doSyncBranch(name) });
        items.push({ label: "推送此分支到远程 " + cmpRef, icon: "rocket", badge: b.ahead ? ("↑" + b.ahead) : "", run: async () => {
          if (await uiConfirm({ title: "推送分支到远程", message: "将本地分支 " + name + " 推送到 " + cmpRef + "？" + (b.ahead ? "\\n将推送 " + b.ahead + " 个未推送提交。" : ""), okText: "确认推送" })) doAction("push", { remote: cmpRef.split("/")[0], branch: name, setUpstream: true, confirm: true }, "推送分支");
        } });
        items.push({ label: "自定义推送选项…（改目标分支名 / 安全强推）", icon: "rocket", run: () => openModal("push", { remote: "origin", branch: name, dstBranch: name, setUpstream: true, force: false }) });
        items.push({ sep: true });
        if (!isCur) {
          items.push({ label: "检出此分支（切换当前分支到 " + name + "）", icon: "check", run: async () => {
            if (await uiConfirm({ title: "检出分支", message: "切换到分支 " + name + "？\\n（当前工作区若有未提交改动冲突，git 会保护现场拒绝切换）", okText: "检出" })) doAction("checkout", { branch: name }, "检出分支");
          } });
        } else {
          items.push({ label: "当前已检出的分支", icon: "check", disabled: true, run: () => {} });
        }
        items.push({ label: "查看此分支相对 " + cmpRef + " 多出的未推送提交", icon: "git", run: () => showBranchCommits(name, cmpRef) });
        items.push({ sep: true });
        items.push({ header: "合并与变基（作用于当前分支 " + (curBranch || "") + "，与「更新此分支」不同）" });
        if (!isCur) {
          items.push({ label: "直接合并本地 " + name + " 到当前分支（Merge）", icon: "merge", run: () => openModal("merge", { branch: name, ffOnly: false, noFf: false, allowDir: false }) });
          items.push({ label: "当前分支变基到此分支（Rebase onto " + name + "）", icon: "branch", run: () => openModal("rebase", { onto: name }) });
        }
        items.push({ label: "基于此分支新建分支…", icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: name, checkoutNow: true, track: false }) });
        items.push({ label: "重命名此分支…", icon: "edit", disabled: isCur, run: () => openModal("renameBranch", { oldName: name, name: name }) });
        if (!isCur) {
          items.push({ sep: true });
          items.push({ label: "删除本地分支（安全 -d）…", icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: "删除本地分支", message: "确认删除本地分支 " + name + "（未合并的分支 git 会拒绝）？", danger: true, okText: "删除分支" })) doAction("branchDelete", { name, force: false, confirm: true }, "删除分支");
          } });
          items.push({ label: "强制删除本地分支（-D）…", icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: "强制删除分支", message: "强制删除分支 " + name + " 可能会丢失未合并的提交！确认？", danger: true, okText: "强制删除" })) doAction("branchDelete", { name, force: true, confirm: true }, "强制删除分支");
          } });
        }
      } else {
        const localExists = brLocalNames.includes(localName);
        items.push({ label: "抓取此远程分支最新提交（git fetch " + name + "）", icon: "refresh", run: () => doPullBranch(name) });
        if (localExists) {
          items.push({ label: "更新合并本地同名分支 " + localName + " 与 " + name + "（不切换分支）", icon: "refresh", run: () => doSyncBranch(localName) });
        }
        items.push({ label: "推送当前分支到此远程分支 " + name + "…", icon: "rocket", run: () => openModal("push", { remote: remotePrefix, branch: curBranch || "main-dev", dstBranch: remoteShort, setUpstream: false, force: false }) });
        items.push({ sep: true });
        items.push({ label: "检出为本地分支并跟踪（会切换分支）…", icon: "check", run: () => openModal("newBranch", { name: localName, startPoint: name, checkoutNow: true, track: true }) });
        items.push({ sep: true });
        items.push({ header: "合并与变基到当前分支 " + (curBranch || "") });
        items.push({ label: "合并到当前分支（Merge " + name + "）", icon: "merge", run: () => openModal("merge", { branch: name, ffOnly: false, noFf: false, allowDir: false }) });
        items.push({ label: "当前分支变基到此分支（Rebase onto " + name + "）", icon: "branch", run: () => openModal("rebase", { onto: name }) });
        if (remoteShort !== "main-dev" && remoteShort !== "master") {
          items.push({ sep: true });
          items.push({ label: "删除远程分支 " + name + "…", icon: "x", danger: true, run: async () => {
            if (await uiConfirm({ title: "删除远程分支", message: "确认从远程删除分支 " + name + "？\\n会执行 git push " + remotePrefix + " --delete " + remoteShort + "，协作者也会受影响！", danger: true, okText: "删除远程分支" })) doAction("deleteRemoteBranch", { remote: remotePrefix, branch: remoteShort, confirm: true }, "删除远程分支");
          } });
        } else {
          items.push({ label: "删除远程分支（基线分支受保护）", icon: "shield", disabled: true, run: () => {} });
        }
      }
      return items;
    }
    function buildCommitMenuItems(c, env) {
      const { curBranch, openModal, doAction, setScopeMode, setSelBranch } = env;
      return [
        { label: c.shortHash + " · " + String(c.subject || "").slice(0, 36) },
        { label: "优选到当前分支（Cherry-pick）", icon: "git", run: () => openModal("cherryPick", { hash: c.hash, hashes: [c.hash], fromTest: curBranch === "feat-integration-test" }) },
        { label: "回退此提交（Revert，生成反向提交）", icon: "refresh", run: () => openModal("revert", { hash: c.hash }) },
        { sep: true },
        { label: "重置当前分支到此提交…", icon: "branch", run: () => openModal("reset", { hash: c.hash, mode: "mixed" }) },
        { label: "基于此提交新建分支…", icon: "branch", run: () => openModal("newBranch", { name: "", startPoint: c.hash, checkoutNow: true, track: false }) },
        { label: "在此提交上创建标签…", icon: "star", run: () => openModal("tag", { name: "", message: "", hash: c.hash }) },
        { sep: true },
        { label: "复制提交哈希 " + c.shortHash, icon: "edit", run: () => { try { if (navigator.clipboard) navigator.clipboard.writeText(c.hash); } catch (_) {} } },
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
          setBusy("抓取远程分支 " + remoteName + "/" + remoteShort);
          try {
            await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort });
            setBanner({ type: "ok", text: "已抓取远程分支 " + remoteName + "/" + remoteShort + " 最新提交（本地没有同名分支，未切换分支）。如需修改可右键「检出为本地分支并跟踪」。" });
            await refreshAll();
          } catch (e) {
            setBanner({ type: "err", text: "抓取远程分支失败：" + e.message });
          } finally { setBusy(""); }
          return;
        }

        const remoteRef = remoteName + "/" + remoteShort;
        const isCurrent = localName === curBr;
        setBusy("更新分支 " + localName + " 到 " + remoteRef);
        try {
          await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + remoteName + "/" + remoteShort });
          const { ahead, behind } = await computeBranchVsRemote(localName, remoteRef);

          if (behind === 0) {
            setBanner({ type: "ok", text: "分支 " + localName + " 已是其远程对应分支 " + remoteRef + " 的最新状态（无需更新）。" + (ahead > 0 ? ("\\n提示：该分支本地还有 " + ahead + " 个提交未推送到远程（可右键「推送此分支到远程」）。") : "") + "\\n当前检出分支保持为 " + curBr });
            await refreshAll();
            return;
          }

          if (!isCurrent) {
            if (ahead === 0) {
              await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/heads/" + localName });
              setBanner({ type: "ok", text: "已将分支「" + localName + "」更新到远程对应分支 " + remoteRef + " 最新（拉入 " + behind + " 个提交）✓\\n未切换分支：当前仍在 " + curBr + "，工作区文件未改动。" });
              await refreshAll();
            } else {
              const choice = await uiConfirm({
                title: "分支「" + localName + "」与其远程已分叉",
                message: "对比对象是该分支自身的远程对应分支（不是当前分支）：\\n• 本地分支 " + localName + " 有 " + ahead + " 个未推送提交\\n• 远程 " + remoteRef + " 有 " + behind + " 个新提交\\n\\n选择「以远程为准更新」会把本地分支 " + localName + " 重置指向远程最新（覆盖本地未推送提交）；选择「取消」则不改动任何分支。当前分支 " + curBr + " 始终保持不变。",
                okText: "以远程为准更新此分支",
                cancelText: "取消更新",
                danger: true,
              });
              if (choice === true) {
                const confirm2 = await uiConfirm({
                  title: "确认覆盖本地分支 " + localName,
                  message: "再次确认：本地分支 " + localName + " 上未推送的 " + ahead + " 个提交将不在该分支上保留（git reflog 仍可找回），覆盖为 " + remoteRef + " 最新。确认执行？",
                  okText: "确认覆盖", danger: true,
                });
                if (!confirm2) { setBanner({ type: "warn", text: "已取消更新，分支 " + localName + " 保持原样。" }); return; }
                await callGit("fetch", { branch: "+refs/heads/" + remoteShort + ":refs/heads/" + localName });
                setBanner({ type: "ok", text: "已将本地分支 " + localName + " 更新对齐到 " + remoteRef + "（当前分支仍为 " + curBr + "）" });
                await refreshAll();
              } else {
                setBanner({ type: "warn", text: "已取消更新：分支 " + localName + " 与当前分支 " + curBr + " 均未改动。" });
              }
            }
          } else {
            if (ahead === 0) {
              await callGit("pull", { remote: remoteName, branch: remoteShort, mode: "ff-only" });
              setBanner({ type: "ok", text: "当前分支 " + localName + " 已快进到其远程对应分支 " + remoteRef + " 最新（更新 " + behind + " 个提交）✓" });
            } else {
              const choice = await uiConfirm({
                title: "当前分支 " + localName + " 与 " + remoteRef + " 分叉",
                message: "本地有 " + ahead + " 个未推送提交，远程对应分支 " + remoteRef + " 有 " + behind + " 个新提交，无法直接快进。\\n请选择合并方式（只涉及当前分支与 " + remoteRef + "）：",
                okText: "Merge 合并远程更新", altText: "Rebase 变基到远程", cancelText: "取消",
              });
              if (!choice) { setBanner({ type: "warn", text: "已取消更新，仓库保持原样。" }); return; }
              const mode = choice === "alt" ? "rebase" : "merge";
              await callGit("pull", { remote: remoteName, branch: remoteShort, mode });
              setBanner({ type: "ok", text: "当前分支 " + localName + " 已通过 " + (mode === "merge" ? "Merge" : "Rebase") + " 更新到远程最新 ✓" });
            }
            await refreshAll();
          }
        } catch (err) {
          setBanner({ type: "err", text: "更新分支「" + localName + "」失败：" + String(err && err.message || err) + "\\n（若提示本地改动会被覆盖，请先提交或贮藏未提交改动）" });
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
            setBusy("抓取远程分支 " + target);
            try {
              await callGit("fetch", { branch: "refs/heads/" + remoteShort + ":refs/remotes/" + target });
              setBanner({ type: "ok", text: "已抓取远程分支 " + target + " 最新提交（本地无同名分支，未切换分支）。" });
              await refreshAll();
            } catch (e) { setBanner({ type: "err", text: "抓取远程分支失败：" + e.message }); }
            finally { setBusy(""); }
            return;
          }
        }
        if (!localNames.includes(target) && target !== curBr) {
          return doPullBranch(target);
        }
        setBusy("更新合并分支 " + target + "（不切换当前分支）");
        try {
          const r = await callGit("syncBranch", { branch: target, mode: "merge" });
          if (r && r.conflicted) setBanner({ type: "warn", text: "分支 " + target + " 与它的远程对应分支 " + (r.remoteRef || "") + " 合并时发生冲突，已自动中止该分支合并并保持原样；当前分支 " + curBr + " 未切换。" });
          else if (r && r.upToDate) setBanner({ type: "ok", text: "分支 " + target + " 已是最新（与 " + (r.remoteRef || "") + " 一致）" + (r.inCurrent ? "，当前分支工作区无需更新。" : "；当前分支仍为 " + curBr + "。") });
          else setBanner({ type: "ok", text: "分支 " + target + " 已与同名远程分支 " + (r.remoteRef || "") + " 更新合并成功 ✓" + (r.inCurrent ? "（当前分支工作区已更新）" : "（未切换当前分支 " + curBr + "，工作区未受影响）") });
          await refreshAll();
        } catch (err) {
          const msg = String(err && err.message || err);
          const needRestart = /unknown git action|未知 git/.test(msg) ? "（提示：该操作需要重启一次 DSH 让最新后端动作生效）" : "";
          setBanner({ type: "err", text: "更新合并分支 " + target + " 失败：" + msg + needRestart });
        } finally { setBusy(""); }
      }

      async function doSyncAllBranches() {
        const ok = await uiConfirm({
          title: "更新合并所有本地分支（各自同名远程分支）",
          message: "将对仓库中每个本地分支分别执行：抓取它的同名远程分支（origin/<分支名>）最新代码，并合并到该本地分支自己。\\n\\n• 各分支独立处理，不会互相合并\\n• 不切换你当前所在分支，当前工作区未提交改动不受影响（当前分支有未提交改动时会跳过它保护现场）\\n• 有冲突的分支会自动中止并跳过，其它分支继续\\n\\n确认开始批量更新合并？",
          okText: "开始更新合并",
          cancelText: "取消",
        });
        if (!ok) return;
        setBusy("更新合并全部本地分支");
        try {
          const r = await callGit("syncAllBranches", { confirm: true });
          const lines = (r.results || []).map(x => "• " + x.branch + " [" + (x.status === "merged" ? "已合并" : x.status === "up-to-date" ? "已最新" : x.status === "conflicted" ? "合并冲突已跳过" : x.status === "dirty-skipped" ? "有未提交改动已跳过" : x.status === "no-remote" ? "无远程分支" : "失败") + "] " + (x.detail || ""));
          setBanner({ type: (r.failed || r.conflicted || r.skipped) ? "warn" : "ok", text: "全部同名分支更新合并完成：共 " + r.total + " 个，已合并 " + r.merged + "，已最新 " + r.upToDate + "，冲突跳过 " + r.conflicted + "，其它跳过 " + r.skipped + "，失败 " + r.failed + "\\n" + lines.join("\\n") });
          await refreshAll();
        } catch (err) {
          const msg = String(err && err.message || err);
          const needRestart = /unknown git action|未知 git/.test(msg) ? "（提示：该操作需要重启一次 DSH 让最新后端动作生效）" : "";
          setBanner({ type: "err", text: "更新合并全部本地分支失败：" + msg + needRestart });
        } finally { setBusy(""); }
      }

      async function showBranchCommits(bName, baseRef) {
        try {
          const r = await callGit("branchIncoming", { branch: bName, base: baseRef || "HEAD" });
          setIncomingInfo(r);
        } catch (e) { setBanner({ type: "err", text: "读取领先提交失败：" + e.message }); }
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
          setBanner({ type: "err", text: "Git 读取失败：" + e.message });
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
            setBanner({ type: "warn", text: (label || "Git 操作") + " 产生了合并冲突，请在「本地变更」中解决冲突后提交，或点击工具栏中止本次操作。" });
          } else if (!opts.silent) {
            setBanner({ type: "ok", text: (label || "Git 操作完成") + " 成功 ✓" + (r && r.output ? "\\n" + String(r.output).slice(0, 800) : "") });
          }
          await refreshAll();
          return r;
        } catch (e) {
          const msg = String(e.message || e);
          const needRestart = /unknown git action|未知 git/.test(msg) ? "（提示：新操作需要重启一次 DSH 使最新后端动作生效）" : "";
          setBanner({ type: "err", text: (label || "Git 操作失败") + "：" + msg + needRestart });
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
          if (!f.name || !f.name.trim()) return setBanner({ type: "warn", text: "请填写分支名" });
          if (f.checkoutNow !== false) r = await doAction("checkout", { branch: f.name.trim(), create: true, startPoint: f.startPoint || "", track: !!f.track }, "创建并切换分支");
          else r = await doAction("branchCreate", { name: f.name.trim(), startPoint: f.startPoint || "" }, "创建分支");
        } else if (k === "tag") {
          if (!f.name) return setBanner({ type: "warn", text: "请填写标签名" });
          r = await doAction("tagCreate", { name: f.name.trim(), message: f.message || "", hash: f.hash || "" }, "创建标签");
        } else if (k === "merge") {
          if (!f.branch) return setBanner({ type: "warn", text: "请选择要合入的来源分支" });
          r = await doAction("merge", { branch: f.branch, ffOnly: !!f.ffOnly, noFf: !!f.noFf, allow_direction_override: !!f.allowDir }, "合并分支");
        } else if (k === "rebase") {
          if (!f.onto) return setBanner({ type: "warn", text: "请填写变基目标分支/基点" });
          r = await doAction("rebase", { onto: f.onto.trim() }, "变基 Rebase");
        } else if (k === "renameBranch") {
          if (!f.name || !f.name.trim()) return setBanner({ type: "warn", text: "请填写新的分支名称" });
          if (f.newName === f.oldName) { setModal(null); return; }
          r = await doAction("branchRename", { oldName: f.oldName || "", name: f.name.trim() }, "重命名分支");
        } else if (k === "pullBranch") {
          await doPullBranch(f.branch);
          r = true;
        } else if (k === "push") {
          if (await uiConfirm({ title: "推送到远程", message: "确认推送以下分支到远程？\\n远程仓库：" + (f.remote || "origin") + "\\n本地分支：" + (f.branch || (sum && sum.branch) || "当前分支") + "\\n目标远程分支：" + (f.dstBranch || f.branch || (sum && sum.branch) || ""), okText: "确认推送" })) {
            const spec = (f.dstBranch && f.dstBranch !== f.branch) ? ((f.branch || "") + ":" + f.dstBranch) : (f.branch || "");
            r = await doAction("push", { remote: f.remote || "origin", branch: spec, setUpstream: !!f.setUpstream, force: !!f.force, confirm: true }, "推送 Push");
          }
        } else if (k === "pull") {
          r = await doAction("pull", { mode: f.mode || "ff-only" }, "拉取 Pull");
        } else if (k === "reset") {
          if (!f.hash) return;
          if (f.mode === "hard" && !(await uiConfirm({ title: "硬重置确认", message: "硬重置 --hard 会丢弃当前未提交的工作区改动！确认继续？", danger: true, okText: "继续硬重置" }))) return;
          r = await doAction("reset", { hash: f.hash, mode: f.mode || "mixed", confirm: true }, "重置 Reset");
        } else if (k === "cherryPick") {
          const hashes = f.hashes || [f.hash];
          if (!(await uiConfirm({ title: "Cherry-pick 确认", message: "确认将 " + hashes.length + " 个提交优选到当前分支（" + (sum && sum.branch || "") + "）？\\n注意：请遵守团队分支合并规范。", okText: "确认优选" }))) return;
          r = await doAction("cherryPick", { hashes, confirm: true, allow_branch_rule: !!f.allowRule, from_test_branch: !!f.fromTest }, "优选 Cherry-pick");
        } else if (k === "revert") {
          if (!(await uiConfirm({ title: "Revert 回退确认", message: "确认生成反向提交以回退 " + String(f.hash).slice(0, 8) + "？", okText: "确认回退" }))) return;
          r = await doAction("revert", { hash: f.hash }, "回退 Revert");
        }
        if (r || (["push", "reset", "cherryPick", "revert", "renameBranch"].includes(k) && !r)) {
          if (r || (k !== "push" && k !== "pullBranch")) setModal(null);
        }
      }

      async function doCommit() {
        const paths = Object.keys(selPaths).filter(p => selPaths[p]);
        if (!msg.trim()) { setBanner({ type: "warn", text: "请填写提交说明" }); return; }
        const curBr = sum ? sum.branch : "";
        let allowRule = false;
        if (curBr === "feat-integration-test") {
          allowRule = await uiConfirm({ title: "测试集成分支提交确认", message: "当前在测试集成分支 feat-integration-test（按团队分支规范禁止直接提交）。确认这是你明确要求的临时提交吗？", danger: true, okText: "确认临时提交" });
          if (!allowRule) return;
        }
        const payload = { message: msg, paths, amend, push: commitPush, allow_branch_rule: allowRule };
        if (commitPush) {
          if (!(await uiConfirm({ title: "提交并推送确认", message: "确认提交后立即推送分支 " + curBr + " 到远程？", okText: "提交并推送" }))) return;
          payload.confirm = true;
        }
        const r = await doAction("commit", payload, commitPush ? "提交并推送" : "提交");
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
          const prefix = parts.length > 1 ? parts[0] : (kind === "remote" ? "origin" : "(顶层)");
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
              title: b.name + (b.shortHash ? " · " + b.shortHash : "") + (b.subject ? "\\n" + b.subject : "") + "\\n单击：更新合并该分支（对应同名远程分支，不切换当前分支）；右键：完整操作菜单",
              onClick: () => { setSelBranch(b.name); setScopeMode("branch"); setBranchActionRef({ ...b, kind }); if (kind !== "tag") doSyncBranch(b.name); },
              onContextMenu: e => openBranchMenu(e, kind, b),
            },
              h("div", { className: "rc-git-row-label" },
                h(Icon, { name: kind === "tag" ? "star" : "branch", size: 12 }),
                h("span", { className: "rc-git-row-name" }, b.name),
                isCur ? h("span", { className: "rc-git-cur-dot", title: "当前检出分支" }, "●") : null
              ),
              h("div", { className: "rc-git-row-right" },
                (b.ahead || b.behind) && kind !== "tag" ? h("div", { className: "rc-git-ab rc-git-ab-inline" },
                  b.ahead ? h("span", { style: { color: "var(--dsw-alias-state-success-primary)", fontSize: 11 }, title: "该分支领先远程对应分支 " + (b.compareRef || "") + " " + b.ahead + " 个提交（未推送）" }, "↑" + b.ahead) : null,
                  b.behind ? h("button", { onClick: e => { e.stopPropagation(); doSyncBranch(b.name); }, style: { background: "none", border: "none", padding: 0, cursor: "pointer", fontSize: 11, fontWeight: 650, color: "var(--dsw-alias-state-warn-label, #d67d00)" }, title: "该分支落后远程对应分支 " + (b.compareRef || "") + " " + b.behind + " 个提交，点击直接更新此分支（不切换分支）" }, "↓" + b.behind) : null
                ) : null,
                h("div", { className: "rc-git-row-quick", onClick: e => e.stopPropagation() },
                  kind === "tag" ? null : h("button", { className: "rc-git-quick-btn", title: "更新合并此分支与同名远程分支（不切换当前分支）", onClick: () => doSyncBranch(b.name) }, h(Icon, { name: "refresh", size: 12 })),
                  kind === "local" && !isCur ? h("button", { className: "rc-git-quick-btn", title: "推送此分支到远程 origin", onClick: () => openModal("push", { remote: "origin", branch: b.name, dstBranch: b.name, setUpstream: true, force: false }) }, h(Icon, { name: "rocket", size: 12 })) : null,
                  kind === "local" && isCur ? h("button", { className: "rc-git-quick-btn", title: "推送当前分支到远程", onClick: () => openModal("push", { remote: "origin", branch: b.name, dstBranch: b.name, setUpstream: false, force: false }) }, h(Icon, { name: "rocket", size: 12 })) : null,
                  h("button", { className: "rc-git-quick-btn", title: "更多操作（同右键菜单）", onClick: e => openBranchMenu({ ...e, preventDefault: () => {}, stopPropagation: () => {} }, kind, b) }, h("span", { style: { fontSize: 13, lineHeight: 1, fontWeight: 700 } }, "⋯"))
                )
              )
            ));
          }
        }
        if (!rows.length) out.push(h("div", { key: kind + "empty", style: { padding: "6px 12px", fontSize: 11.5, color: "var(--dsw-alias-label-tertiary)" } }, "无匹配分支"));
        return out;
      }

      async function openBranchCheckout(b) {
        if (await uiConfirm({ title: "切换分支", message: "确认切换到分支 " + b.name + "？", okText: "切换" })) doAction("checkout", { branch: b.name }, "切换分支");
      }
      return h("div", { className: "rc-git-shell" },
        h("div", { className: "rc-git-toolbar" },
          h("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" } },
            h("div", { className: "rc-git-repos" },
              [["backend", "后端仓库"], ["frontend", "前端仓库"], ["custom", "指定目录"]].map(([k, label]) =>
                h("button", { key: k, className: "rc-git-repo-btn" + (repoMode === k ? " rc-git-repo-btn-on" : ""), onClick: () => setRepoMode(k) }, h(Icon, { name: k === "backend" ? "server" : (k === "frontend" ? "layers" : "folder"), size: 13 }), label)
              )
            ),
            repoMode === "custom" && h("div", { style: { display: "flex", gap: 6 } },
              h("input", { className: "rc-git-input", style: { width: 260 }, value: customDraft, placeholder: "输入本地 Git 仓库绝对路径", onChange: e => setCustomDraft(e.target.value) }),
              h("button", { className: "rc-git-op-btn", onClick: () => customDraft.trim() && setCustomRepo(customDraft.trim()) }, "打开")
            ),
            sum && h("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "4px 10px", borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", fontSize: 12, flexWrap: "wrap" } },
              h(Icon, { name: "branch", size: 14 }),
              h("span", { style: { fontWeight: 650, color: "var(--dsw-alias-brand-primary)" } }, sum.branch),
              sum.upstream && h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-secondary)" } }, "跟踪 " + sum.upstream),
              h("div", { className: "rc-git-ab" },
                h("span", { title: "本地领先远程" }, "↑" + (sum.ahead || 0)),
                h("span", { title: "本地落后远程" }, "↓" + (sum.behind || 0))
              ),
              sum.operation && h("span", { className: "rc-git-tagpill", style: { background: "color-mix(in srgb, var(--dsw-alias-state-error-primary) 18%, transparent)", color: "var(--dsw-alias-state-error-primary)" } }, "进行中: " + sum.operation)
            )
          ),
          h("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" } },
            sum && sum.operation === "merge" && h("button", { className: "rc-git-op-btn rc-git-op-danger", onClick: async () => { if (await uiConfirm({ title: "中止合并", message: "确认中止当前正在进行的 Merge？", danger: true, okText: "中止合并" })) doAction("mergeAbort", {}, "中止合并"); } }, "中止合并"),
            sum && sum.operation === "rebase" && h("button", { className: "rc-git-op-btn rc-git-op-danger", onClick: async () => { if (await uiConfirm({ title: "中止变基", message: "确认中止当前正在进行的 Rebase？", danger: true, okText: "中止变基" })) doAction("rebaseAbort", {}, "中止变基"); } }, "中止变基"),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => doAction("fetch", {}, "抓取 Fetch") }, h(Icon, { name: "refresh", size: 13 }), "抓取"),
            h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", title: "把仓库所有本地分支分别与它同名的远程分支(origin/分支名)更新并合并（各自独立，不切换当前分支）", onClick: doSyncAllBranches }, h(Icon, { name: "refresh", size: 13 }), "更新合并"),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => openModal("pull", { mode: "ff-only" }) }, "拉取"),
            h("button", { className: "rc-git-op-btn", disabled: busy !== "", onClick: () => openModal("push", { remote: "origin", branch: sum && sum.branch || "" }) }, h(Icon, { name: "rocket", size: 13 }), "推送"),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("newBranch", { name: "", startPoint: sum && sum.branch || "HEAD", checkoutNow: true, track: false }) }, h(Icon, { name: "branch", size: 13 }), "新分支"),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("merge", { branch: "", ffOnly: false, noFf: false, allowDir: false }) }, "合并"),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("rebase", { onto: "origin/main-dev" }) }, "变基"),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("tag", { name: "", message: "", hash: selHash || "" }) }, h(Icon, { name: "star", size: 12 }), "标签"),
            h("button", { className: "rc-git-op-btn", onClick: () => openModal("stash", { message: "", includeUntracked: true }) }, "贮藏" + (sum && sum.stashCount ? "(" + sum.stashCount + ")" : "")),
            h("button", { className: "rc-git-op-btn", style: allChangeCount ? { borderColor: "var(--dsw-alias-brand-primary)", color: "var(--dsw-alias-brand-primary)", fontWeight: 650 } : null, onClick: openChanges },
              h(Icon, { name: "package", size: 13 }), "本地变更" + (allChangeCount ? " (" + allChangeCount + ")" : "")),
            h("button", { className: "rc-git-op-btn", onClick: refreshAll, disabled: loading, title: "刷新" }, h("span", { className: loading ? "rc-spin" : "" }, h(Icon, { name: "refresh", size: 13 })))
          )
        ),

        sum && sum.policyNote && h("div", { style: { padding: "7px 12px", borderRadius: 8, background: T.warnBg, color: "var(--dsw-alias-label-primary)", fontSize: 11.5, display: "flex", gap: 8, alignItems: "center", flexShrink: 0 } },
          h(Icon, { name: "shield", size: 14 }), h("span", null, "仓库规范提示：" + sum.policyNote)
        ),

        busy && h("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", borderRadius: 8, background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, var(--dsw-alias-bg-base))", color: "var(--dsw-alias-label-primary)", fontSize: 12, fontWeight: 600 } }, h("span", { className: "rc-spin" }, "⟳"), "正在执行：" + busy + "（如远程推送/拉取涉及网络传输，请稍候…）"),
        h("div", { className: "rc-git-main" },
          h("div", { className: "rc-git-col" },
            h("div", { className: "rc-git-col-head" }, h("span", null, "分支与标签"), h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", fontWeight: 400 } }, (br.local || []).length + " 本地")),
            h("div", { style: { padding: "7px 9px 3px" } }, h("input", { className: "rc-git-input", placeholder: "搜索分支/标签…", value: treeFilter, onChange: e => setTreeFilter(e.target.value) })),
            h("div", { className: "rc-git-scroll", style: { flex: 1 } },
              [["local", "本地分支 " + (br.local || []).length], ["remote", "远程分支 " + (br.remote || []).length], ["tags", "标签 " + (br.tags || []).length]].map(([k, label]) =>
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
                (branchActionRef.kind === "local" ? "本地分支" : branchActionRef.kind === "remote" ? "远程分支" : "标签") + (branchActionRef.shortHash ? " · " + branchActionRef.shortHash : ""),
                (branchActionRef.ahead || branchActionRef.behind) ? " · ↑" + (branchActionRef.ahead || 0) + " ↓" + (branchActionRef.behind || 0) : ""
              ),
              h("div", { className: "rc-git-detail-actions" },
                branchActionRef.kind === "local" && !(branchActionRef.head || branchActionRef.name === (sum && sum.branch)) && h("button", { className: "rc-git-op-btn", onClick: () => openBranchCheckout(branchActionRef) }, "检出"),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: "更新合并此分支与同名远程分支（不切换当前分支）", onClick: () => doSyncBranch(branchActionRef.name) }, "拉取更新"),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: "推送此分支到远程", onClick: () => openModal("push", { remote: "origin", branch: branchActionRef.kind === "local" ? branchActionRef.name : (sum && sum.branch || branchActionRef.name.replace(/^[^/]+\\//, "")), dstBranch: branchActionRef.name.replace(/^[^/]+\\//, ""), setUpstream: true, force: false }) }, "推送"),
                branchActionRef.kind !== "tag" && h("button", { className: "rc-git-op-btn", title: "合并此分支到当前分支", onClick: () => openModal("merge", { branch: branchActionRef.name, ffOnly: false, noFf: false, allowDir: false }) }, "合并"),
                h("button", { className: "rc-git-op-btn rc-git-more-menu-btn", title: "更多分支操作（重命名、变基、删除、删除远程分支等）", onClick: e => {
                  const r = e.currentTarget.getBoundingClientRect();
                  openBranchMenu({ clientX: r.right - 250, clientY: r.bottom + 4, preventDefault: () => {}, stopPropagation: () => {} }, branchActionRef.kind, branchActionRef);
                } }, "更多操作 ⋯")
              )
            )
          ),

          h("div", { className: "rc-git-col rc-git-col-log" },
            h("div", { className: "rc-git-filter" },
              h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 6 } },
                h("div", { style: { display: "flex", alignItems: "center", gap: 6 } },
                  h("span", { style: { fontSize: 12, fontWeight: 650 } }, "提交历史"),
                  h("select", { className: "rc-git-input", style: { width: "auto", maxWidth: 210, padding: "4px 8px" }, value: scopeMode, onChange: e => setScopeMode(e.target.value) },
                    h("option", { value: "current" }, "当前 HEAD"),
                    h("option", { value: "branch" }, "选中分支：" + (selBranch || "未选")),
                    h("option", { value: "all" }, "全部本地与远程分支")
                  )
                ),
                (fText || fAuthor || fSince || fUntil || fPath) && h("button", { className: "rc-git-op-btn", style: { padding: "3px 8px", fontSize: 11 }, onClick: () => { setFText(""); setFAuthor(""); setFSince(""); setFUntil(""); setFPath(""); } }, "清除筛选")
              ),
              h("div", { className: "rc-git-frow" },
                h("input", { className: "rc-git-input", placeholder: "文本 / 提交号 / 分支标签筛选…", value: fText, onChange: e => setFText(e.target.value) }),
                h("select", { className: "rc-git-input", value: fAuthor, onChange: e => setFAuthor(e.target.value) }, h("option", { value: "" }, "全部作者"), authors.map(a => h("option", { key: a, value: a }, a)))
              ),
              h("div", { className: "rc-git-frow" },
                h("select", { className: "rc-git-input", value: fSince.indexOf("ago") !== -1 || fSince === "" ? fSince : "custom", onChange: e => { const v = e.target.value; if (v === "custom") return; setFSince(v === "all" ? "" : v); } },
                  h("option", { value: "all" }, "日期：不限"),
                  h("option", { value: "1.week.ago" }, "近 1 周"),
                  h("option", { value: "1.month.ago" }, "近 1 个月"),
                  h("option", { value: "3.months.ago" }, "近 3 个月"),
                  h("option", { value: "custom" }, "自定义起始日 →")
                ),
                h("input", { className: "rc-git-input", type: "date", value: /^\\d{4}-\\d{2}-\\d{2}/.test(fSince) ? fSince.slice(0, 10) : "", onChange: e => setFSince(e.target.value ? e.target.value + " 00:00:00" : "") })
              ),
              h("input", { className: "rc-git-input", placeholder: "按文件路径筛选（仓库内相对路径）", value: fPath, onChange: e => setFPath(e.target.value) })
            ),
            h("div", { className: "rc-git-scroll", style: { flex: 1 } },
              commits.length === 0 && h("div", { style: { padding: 22, textAlign: "center", color: "var(--dsw-alias-label-tertiary)", fontSize: 12 } }, loading ? "正在读取提交历史…" : "没有符合筛选条件的提交"),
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
              hasMore && h("div", { style: { padding: 10, textAlign: "center" } }, h("button", { className: "rc-git-op-btn", disabled: loading, onClick: () => loadGraph(true) }, "加载更早提交…"))
            )
          ),

          h("div", { className: "rc-git-col rc-git-col-diff" },
            h("div", { className: "rc-git-col-head" },
              h("span", null, detail ? "提交详情与逐文件 Diff" : (activeFile ? "文件 Diff" : "提交详情与逐文件 Diff")),
              selHash && h("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" } },
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("cherryPick", { hashes: [selHash] }) }, "优选"),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("revert", { hash: selHash }) }, "回退"),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("reset", { hash: selHash, mode: "mixed" }) }, "重置"),
                h("button", { className: "rc-git-op-btn", style: { padding: "3px 7px", fontSize: 11 }, onClick: () => openModal("tag", { name: "", message: "", hash: selHash }) }, "打标签")
              )
            ),
            detail && h("div", { className: "rc-git-meta rc-git-scroll" },
              h("div", { style: { fontWeight: 650, fontSize: 12.5, color: "var(--dsw-alias-label-primary)", marginBottom: 4 } }, detail.subject),
              h("div", { style: { color: "var(--dsw-alias-label-secondary)", fontSize: 11.5 } }, detail.author + " <" + detail.email + "> · " + fmtDateShort(detail.date)),
              h("div", { style: { display: "flex", gap: 5, flexWrap: "wrap", marginTop: 4, alignItems: "center" } },
                h("span", { className: "rc-git-tagpill", style: { background: "var(--dsw-alias-bg-layer-2)", fontFamily: "monospace" } }, detail.shortHash),
                (detail.refs || []).map(r => h("span", { key: r, className: "rc-git-tagpill", style: refBadgeStyle(r) }, r)),
                (detail.parents || []).length > 0 && h("span", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-tertiary)" } }, "父 " + (detail.parents || []).map(p => p.slice(0, 8)).join(", "))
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
            ) : (!detail && activeFile ? h("div", { style: { padding: "8px 10px", borderBottom: "1px solid var(--dsw-alias-border-l2)", fontSize: 11.5, display: "flex", justifyContent: "space-between", alignItems: "center" } }, h("span", { style: { fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, activeFile), h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => { setActiveFile(""); setPatch(""); } }, "关闭")) : h("div", { style: { padding: "12px 12px", fontSize: 12, color: "var(--dsw-alias-label-tertiary)", borderBottom: "1px solid var(--dsw-alias-border-l2)" } }, "点击左侧任意提交查看逐文件行级 Diff；或点击顶部「本地变更」查看未提交修改。")),
            h("div", { className: "rc-git-diffbox rc-git-scroll" },
              diffErr ? h("div", { style: { padding: 12, color: "var(--dsw-alias-state-error-primary)", fontFamily: "inherit" } }, diffErr) :
              diffLines.length === 0 ? h("div", { style: { padding: 14, color: "var(--dsw-alias-label-tertiary)", fontFamily: "inherit", fontSize: 12 } }, activeFile ? "该文件无文本补丁内容（可能是二进制或无变更）。" : "") :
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
              h("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, h("span", { style: { fontWeight: 700, fontSize: 14 } }, "本地变更与提交"), sum && h("span", { className: "rc-git-tagpill", style: { background: "var(--dsw-alias-bg-layer-2)" } }, sum.branch)),
              h("div", { style: { display: "flex", gap: 6 } },
                h("button", { className: "rc-git-op-btn", onClick: async () => { const s = await callGit("summary"); setSum(s); } }, "刷新"),
                h("button", { className: "rc-git-op-btn", onClick: () => setDrawerOpen(false) }, h(Icon, { name: "x", size: 14 }))
              )
            ),
            h("div", { style: { flex: 1, overflow: "hidden", display: "grid", gridTemplateColumns: "1.05fr 1fr", minHeight: 0 } },
              h("div", { className: "rc-git-scroll", style: { padding: 12, borderRight: "1px solid var(--dsw-alias-border-l2)", overflowY: "auto" } },
                allChangeCount === 0 && h("div", { style: { padding: 20, fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, "工作区很干净，没有未提交的文件改动。"),
                [["conflicted", "冲突文件（需先解决）"], ["staged", "已暂存更改 (Staged)"], ["unstaged", "未暂存更改 (Unstaged)"], ["untracked", "未跟踪文件 (Untracked)"]].map(([gk, title]) => {
                  const list = (sum && sum.changes && sum.changes[gk]) || [];
                  if (!list.length) return null;
                  return h("div", { key: gk, style: { marginBottom: 14 } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 4 } },
                      h("span", { style: { fontSize: 12, fontWeight: 650 } }, title + " (" + list.length + ")"),
                      h("div", { style: { display: "flex", gap: 4 } },
                        gk !== "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => doAction("stage", { paths: list.map(f => f.path) }, "暂存文件") }, "暂存全部"),
                        gk === "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "2px 6px" }, onClick: () => doAction("unstage", { paths: list.map(f => f.path) }, "取消暂存") }, "全部取消暂存"),
                        (gk === "unstaged" || gk === "untracked") && h("button", { className: "rc-git-op-btn rc-git-op-danger", style: { fontSize: 11, padding: "2px 6px" }, onClick: async () => { if (await uiConfirm({ title: "丢弃本地改动", message: "确认丢弃所选分组的文件改动？此操作不可恢复！", danger: true, okText: "丢弃改动" })) doAction("discard", { paths: list.map(f => f.path), untracked: gk === "untracked", confirm: true }, "丢弃改动"); } }, "丢弃")
                      )
                    ),
                    list.map(f => h("div", { key: gk + f.path, style: { display: "flex", alignItems: "center", gap: 6, padding: "5px 6px", borderRadius: 6, background: "transparent" } },
                      h("input", { type: "checkbox", checked: !!selPaths[f.path], onChange: e => setSelPaths(s => ({ ...s, [f.path]: e.target.checked })) }),
                      h("span", { className: "rc-git-tagpill", style: { minWidth: 22, justifyContent: "center", background: "var(--dsw-alias-bg-layer-2)", fontFamily: "monospace" } }, (f.index || " ").trim() || (f.worktree || " ").trim()),
                      h("span", { style: { flex: 1, fontSize: 11.5, fontFamily: "monospace", cursor: "pointer", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, onClick: () => openChangeFile(f, gk), title: f.path + "（点击查看行级 diff）" }, f.path),
                      h("span", { style: { fontSize: 10.5, fontFamily: "monospace", flexShrink: 0 } }, h("span", { style: { color: "var(--dsw-alias-state-success-primary)" } }, "+" + (f.additions || 0)), " ", h("span", { style: { color: "var(--dsw-alias-state-error-primary)" } }, "-" + (f.deletions || 0))),
                      gk !== "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 10, padding: "1px 5px" }, onClick: () => doAction("stage", { paths: [f.path] }, "暂存") }, "暂存"),
                      gk === "staged" && h("button", { className: "rc-git-op-btn", style: { fontSize: 10, padding: "1px 5px" }, onClick: () => doAction("unstage", { paths: [f.path] }, "取消暂存") }, "取消")
                    ))
                  );
                })
              ),
              h("div", { style: { display: "flex", flexDirection: "column", minHeight: 0 } },
                h("div", { className: "rc-git-diffbox rc-git-scroll" },
                  diffLines.length === 0 ? h("div", { style: { padding: 14, fontFamily: "inherit", fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, "点击左侧文件名预览行级 Diff；勾选文件后可只提交勾选部分（留空则提交已暂存文件）。") :
                  diffLines.map((ln, idx) => {
                    if (ln.type === "meta") return null;
                    const cls = ln.type === "hunk" ? "rc-git-hunk" : ln.type === "add" ? "rc-git-add" : ln.type === "del" ? "rc-git-del" : "";
                    const sign = ln.type === "add" ? "+" : ln.type === "del" ? "-" : " ";
                    return h("div", { key: idx, className: ("rc-git-diffline " + cls).trim() }, h("span", { className: "rc-git-ln" }, ln.o), h("span", { className: "rc-git-ln" }, ln.n), h("span", { className: "rc-git-dtext" }, ln.type === "hunk" ? ln.text : sign + " " + ln.text));
                  })
                ),
                h("div", { style: { borderTop: "1px solid var(--dsw-alias-border-l2)", padding: 12, background: "var(--dsw-alias-card-fill, var(--dsw-alias-bg-base))" } },
                  h("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 } }, "提交说明（Git Hooks 正常执行，不会绕过 check-merge-loss）"),
                  h("textarea", { className: "rc-git-input", rows: 3, placeholder: "例如：fix(app-module): 修复某业务逻辑", value: msg, onChange: e => setMsg(e.target.value), style: { resize: "vertical" } }),
                  h("div", { style: { display: "flex", gap: 12, marginTop: 8, fontSize: 11.5, flexWrap: "wrap" } },
                    h("label", { style: { display: "flex", gap: 5, alignItems: "center", cursor: "pointer" } }, h("input", { type: "checkbox", checked: amend, onChange: e => setAmend(e.target.checked) }), "--amend 修订上次提交"),
                    h("label", { style: { display: "flex", gap: 5, alignItems: "center", cursor: "pointer" } }, h("input", { type: "checkbox", checked: commitPush, onChange: e => setCommitPush(e.target.checked) }), "提交后推送到远程")
                  ),
                  h("div", { style: { display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" } },
                    h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", onClick: doCommit }, h(Icon, { name: "check", size: 13 }), "提交"),
                    h("button", { className: "rc-git-op-btn", onClick: () => { const paths = Object.keys(selPaths).filter(p => selPaths[p]); if (!paths.length) return setBanner({ type: "warn", text: "请先勾选文件" }); doAction("stage", { paths }, "暂存勾选"); } }, "暂存勾选"),
                    h("button", { className: "rc-git-op-btn", onClick: () => { const paths = Object.keys(selPaths).filter(p => selPaths[p]); if (!paths.length) return setBanner({ type: "warn", text: "请先勾选文件" }); doAction("unstage", { paths }, "取消暂存"); } }, "取消暂存")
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
                ({ newBranch: "新建 / 检出分支", tag: "创建 Git 标签", merge: "合并分支 (Merge)", rebase: "变基 (Rebase)", push: "推送到远程 (Push)", pull: "拉取更新 (Pull)", reset: "重置分支 (Reset)", cherryPick: "优选提交 (Cherry-pick)", revert: "反向回退 (Revert)", stash: "贮藏管理 (Stash)", renameBranch: "重命名分支 (Rename)" })[modal.kind] || modal.kind
              ),
              h("button", { className: "rc-git-op-btn", onClick: () => setModal(null) }, h(Icon, { name: "x", size: 13 }))
            ),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 11 } },
              modal.kind === "newBranch" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "新分支名称"), h("input", { className: "rc-git-input", placeholder: "如 feat/xxx-document", value: mForm.name || "", onChange: e => setMForm({ ...mForm, name: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "起点分支 / 提交（Start point）"), h("input", { className: "rc-git-input", value: mForm.startPoint || "", onChange: e => setMForm({ ...mForm, startPoint: e.target.value }) })),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: mForm.checkoutNow !== false, onChange: e => setMForm({ ...mForm, checkoutNow: e.target.checked }) }), "创建后立即切换"),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.track, onChange: e => setMForm({ ...mForm, track: e.target.checked }) }), "跟踪远程上游 (--track)")
              ),
              modal.kind === "renameBranch" && h("div", null,
                h("div", { style: { fontSize: 12, marginBottom: 4 } }, "原分支名"), h("input", { className: "rc-git-input", value: mForm.oldName || "", readOnly: true }),
                h("div", { style: { fontSize: 12, margin: "10px 0 4px" } }, "新分支名称"), h("input", { className: "rc-git-input", value: mForm.name || "", autoFocus: true, placeholder: "输入新分支名", onChange: e => setMForm({ ...mForm, name: e.target.value }) })
              ),
              modal.kind === "tag" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "标签名称"), h("input", { className: "rc-git-input", placeholder: "如 v1.0.0", value: mForm.name || "", onChange: e => setMForm({ ...mForm, name: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "目标提交（留空为 HEAD）"), h("input", { className: "rc-git-input", value: mForm.hash || "", onChange: e => setMForm({ ...mForm, hash: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "附注信息（填写则创建带注释标签 -a）"), h("input", { className: "rc-git-input", value: mForm.message || "", onChange: e => setMForm({ ...mForm, message: e.target.value }) }))
              ),
              modal.kind === "merge" && h(React.Fragment, null,
                h("div", { style: { padding: 9, borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", fontSize: 12 } }, "将来源分支合入当前分支：", h("b", null, sum && sum.branch)),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "来源分支（本地或远程，如 main-dev）"),
                  h("input", { className: "rc-git-input", list: "rc-git-merge-refs", value: mForm.branch || "", onChange: e => setMForm({ ...mForm, branch: e.target.value }), placeholder: "输入或选择来源分支" }),
                  h("datalist", { id: "rc-git-merge-refs" }, [...(br.local || []), ...(br.remote || [])].map(b => h("option", { key: b.name, value: b.name })))
                ),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.ffOnly, onChange: e => setMForm({ ...mForm, ffOnly: e.target.checked, noFf: false }) }), "仅快进 (--ff-only)"),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.noFf, onChange: e => setMForm({ ...mForm, noFf: e.target.checked, ffOnly: false }) }), "强制生成合并提交 (--no-ff)"),
                h("label", { style: { display: "flex", gap: 6, fontSize: 11.5 } }, h("input", { type: "checkbox", checked: !!mForm.allowDir, onChange: e => setMForm({ ...mForm, allowDir: e.target.checked }) }), "我已确认合并方向（覆盖分支方向保护提示）")
              ),
              modal.kind === "rebase" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "变基到目标分支 / 提交（onto）"), h("input", { className: "rc-git-input", value: mForm.onto || "", onChange: e => setMForm({ ...mForm, onto: e.target.value }) })),
              modal.kind === "pull" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "拉取模式"),
                h("select", { className: "rc-git-input", value: mForm.mode || "ff-only", onChange: e => setMForm({ ...mForm, mode: e.target.value }) },
                  h("option", { value: "ff-only" }, "仅快进 (--ff-only，最安全)"), h("option", { value: "merge" }, "合并拉取 (--no-rebase)"), h("option", { value: "rebase" }, "变基拉取 (--rebase)"))
              ),
              modal.kind === "push" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "远程名称"), h("input", { className: "rc-git-input", value: mForm.remote || "origin", onChange: e => setMForm({ ...mForm, remote: e.target.value }) })),
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "要推送的本地分支"), h("input", { className: "rc-git-input", value: mForm.branch || "", onChange: e => setMForm({ ...mForm, branch: e.target.value, dstBranch: e.target.value }) })), h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "目标远程分支名（默认同本地分支名）"), h("input", { className: "rc-git-input", value: mForm.dstBranch || mForm.branch || "", onChange: e => setMForm({ ...mForm, dstBranch: e.target.value }) })),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.setUpstream, onChange: e => setMForm({ ...mForm, setUpstream: e.target.checked }) }), "设置上游 (--set-upstream)"),
                (mForm.branch || (sum && sum.branch)) !== "main-dev" && h("label", { style: { display: "flex", gap: 6, fontSize: 12, color: "var(--dsw-alias-state-error-primary)" } }, h("input", { type: "checkbox", checked: !!mForm.force, onChange: e => setMForm({ ...mForm, force: e.target.checked }) }), "安全强推 (--force-with-lease，main-dev 禁用)")
              ),
              modal.kind === "reset" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 6 } }, "重置模式（目标 " + String(mForm.hash || "").slice(0, 10) + "）"),
                h("select", { className: "rc-git-input", value: mForm.mode || "mixed", onChange: e => setMForm({ ...mForm, mode: e.target.value }) }, h("option", { value: "soft" }, "--soft 保留工作区与暂存区"), h("option", { value: "mixed" }, "--mixed 保留工作区（默认）"), h("option", { value: "hard" }, "--hard 丢弃工作区改动"))
              ),
              modal.kind === "cherryPick" && h("div", null, h("div", { style: { fontSize: 12, marginBottom: 8 } }, "将优选提交 " + ((mForm.hashes || []).join(", ")) + " 到当前分支（" + (sum && sum.branch) + "）"),
                h("label", { style: { display: "flex", gap: 6, fontSize: 12 } }, h("input", { type: "checkbox", checked: !!mForm.fromTest, onChange: e => setMForm({ ...mForm, fromTest: e.target.checked, allowRule: true }) }), "提交来源于测试集成分支")
              ),
              modal.kind === "revert" && h("div", { style: { fontSize: 12.5 } }, "将对提交 " + String(mForm.hash || "").slice(0, 10) + " 生成一个反向提交来撤销其改动，不改写历史。"),
              modal.kind === "stash" && h(React.Fragment, null,
                h("div", null, h("div", { style: { fontSize: 12, marginBottom: 4 } }, "保存当前工作区改动为新贮藏"),
                  h("input", { className: "rc-git-input", placeholder: "贮藏备注（可选）", value: mForm.message || "", onChange: e => setMForm({ ...mForm, message: e.target.value }) }),
                  h("div", { style: { display: "flex", gap: 8, marginTop: 8, alignItems: "center" } },
                    h("button", { className: "rc-git-op-btn rc-git-op-primary", onClick: async () => { await doAction("stashPush", { message: mForm.message, includeUntracked: mForm.includeUntracked !== false }, "保存贮藏"); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, "保存贮藏"),
                    h("label", { style: { display: "flex", gap: 4, fontSize: 11.5 } }, h("input", { type: "checkbox", checked: mForm.includeUntracked !== false, onChange: e => setMForm({ ...mForm, includeUntracked: e.target.checked }) }), "包含未跟踪文件")
                  )
                ),
                h("div", { style: { marginTop: 8 } }, h("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 } }, "贮藏列表 (" + stashList.length + ")"),
                  stashList.length === 0 ? h("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)" } }, "暂无贮藏") :
                  stashList.map(s => h("div", { key: s.ref, style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, padding: "7px 8px", borderRadius: 8, background: "var(--dsw-alias-bg-layer-2)", marginBottom: 6 } },
                    h("div", { style: { minWidth: 0, flex: 1 } }, h("div", { style: { fontSize: 12, fontWeight: 600 } }, s.ref + " " + s.subject), h("div", { style: { fontSize: 10.5, color: "var(--dsw-alias-label-tertiary)" } }, fmtDateShort(s.date))),
                    h("div", { style: { display: "flex", gap: 4 } },
                      h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { await doAction("stashApply", { ref: s.ref, pop: false }, "应用贮藏"); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, "应用"),
                      h("button", { className: "rc-git-op-btn", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { await doAction("stashApply", { ref: s.ref, pop: true }, "弹出贮藏"); const r = await callGit("stashList"); setStashList(r.stashes || []); } }, "弹出"),
                      h("button", { className: "rc-git-op-btn rc-git-op-danger", style: { fontSize: 11, padding: "3px 6px" }, onClick: async () => { if (await uiConfirm({ title: "删除贮藏", message: "确认删除贮藏记录 " + s.ref + "？", danger: true, okText: "删除" })) { await doAction("stashDrop", { ref: s.ref, confirm: true }, "删除贮藏"); const r = await callGit("stashList"); setStashList(r.stashes || []); } } }, "删除")
                    )
                  ))
                )
              )
            ),
            modal.kind !== "stash" && h("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 18 } },
              h("button", { className: "rc-git-op-btn", onClick: () => setModal(null) }, "取消"),
              h("button", { className: "rc-git-op-btn rc-git-op-primary", disabled: busy !== "", onClick: submitModal }, busy ? "执行中…" : "确认执行")
            )
          )
        ),
        h(GitContextMenu, { menu: ctxMenu, onClose: () => setCtxMenu(null), actions: {} }),
        incomingInfo && h("div", { className: "rc-git-mask", onClick: e => { if (e.target === e.currentTarget) setIncomingInfo(null); } },
          h("div", { className: "rc-git-modal", style: { width: "min(640px, 92vw)" } },
            h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 } },
              h("div", { style: { fontWeight: 650, fontSize: 13, color: "var(--dsw-alias-label-primary)" } }, "「" + incomingInfo.branch + "」相对当前分支领先的提交（共 " + incomingInfo.count + " 个）"),
              h("button", { className: "rc-git-op-btn", onClick: () => setIncomingInfo(null) }, "关闭")
            ),
            incomingInfo.commits.length === 0
              ? h("div", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)", padding: "18px 0" } }, "当前分支已包含该分支的全部提交（或两者一致）。")
              : h("div", { style: { maxHeight: "52vh", overflowY: "auto", border: "1px solid var(--dsw-alias-border-l2)", borderRadius: 8 } },
                  incomingInfo.commits.map((c, i) => h("div", { key: c.hash, style: { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderTop: i ? "1px solid var(--dsw-alias-border-l1)" : "none", fontSize: 12, color: "var(--dsw-alias-label-primary)" } },
                    h("span", { style: { fontFamily: "monospace", color: "var(--dsw-alias-brand-primary)", flexShrink: 0 } }, c.shortHash),
                    h("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, c.subject),
                    h("span", { style: { color: "var(--dsw-alias-label-tertiary)", fontSize: 11, flexShrink: 0 } }, c.author),
                    h("button", { className: "rc-git-op-btn", onClick: () => { openModal("cherryPick", { hash: c.hash, hashes: [c.hash] }); setIncomingInfo(null); } }, "优选")
                  ))
                )
          )
        )
      );
    }


    function ReleaseCenterView() {
      const [tab, setTab] = useState("build");
      const [dash, setDash] = useState(null);
      const [loading, setLoading] = useState(true);
      const [banner, setBanner] = useState(null);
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
          setBanner({ type: "err", text: "加载打包中心状态失败：" + e.message });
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
            if (!stopped) setLogErr("日志连接暂时中断：" + e.message + "（自动重试中）");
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
        } catch (e) { setBanner({ type: "err", text: "工作区检查失败：" + e.message }); }
        finally { setBusyAction(""); }
      }

      async function saveDefaultBranch(branchToSave) {
        const val = (branchToSave !== undefined ? branchToSave : defaultBranch) || bBranch || fBranch;
        if (!val) { setBanner({ type: "err", text: "请先选择一个默认分支" }); return; }
        setBusyAction("saveDefault");
        try {
          const r = await runTool("rc_config_set", { values: { default_branch: val } });
          const prevDefault = (effective && effective.defaultBranch) || defaultBranch;
          setDefaultBranch(val);
          if (!bBranch || bBranch === prevDefault) setBBranch(val);
          if (!fBranch || fBranch === prevDefault) setFBranch(val);
          setBanner({ type: "ok", text: "默认打包分支已设为「" + val + "」。" + (r.note || "") });
          await refreshDashboard(wsDir);
        } catch (e) { setBanner({ type: "err", text: "保存默认分支失败：" + e.message }); }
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
        if (!bEnabled && !fEnabled) { setBanner({ type: "err", text: "请至少开启后端或前端一项构建" }); return; }
        setBusyAction("preview"); setBanner(null);
        try {
          const sig = formSig();
          const p = await runTool("rc_preview", buildArgs(false), 120000);
          p._sig = sig; setPreview(p);
        } catch (e) { setPreview(null); setBanner({ type: "err", text: "预演未通过：" + e.message, is409: /409|未提交|切换/.test(e.message) }); }
        finally { setBusyAction(""); }
      }

      async function doStartBuild(opts = {}) {
        if (!bEnabled && !fEnabled) { setBanner({ type: "err", text: "请至少开启后端或前端一项构建" }); return; }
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
          setBanner({ type: "ok", text: "构建已开始（任务 " + b.task_id.slice(0, 8) + "），下方实时跟踪日志与产物。" });
        } catch (e) {
          const is409 = /409|未提交|切换/.test(e.message);
          setBanner({ type: "err", text: "创建构建任务失败：" + e.message, is409 });
        } finally { setBusyAction(""); }
      }

      async function doCancel() {
        if (!selectedId) return;
        try { await runTool("rc_cancel", { task_id: selectedId }); await refreshTasks(); }
        catch (e) { setBanner({ type: "err", text: "取消失败：" + e.message }); }
      }

      async function doDeleteTask(task) {
        if (!task || !task.task_id || busyAction === "delete") return;
        if (!task.can_delete) {
          setBanner({ type: "warn", text: task.delete_block_reason || "该构建任务受保留规则保护，不能删除" });
          return;
        }
        const short = "#" + String(task.task_id).slice(0, 8);
        const ok = await uiConfirm({
          title: "删除历史构建",
          message: "确认删除历史构建 " + short + " 及其产物吗？\\n将永久删除该任务记录与整个产物目录（含日志、JAR、完整物料包等），不可恢复。\\n保留规则：最近一次成功构建与进行中的任务会保留；失败/已取消的已结束任务可删除。",
          danger: true,
          okText: "删除构建与产物",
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
          setBanner({ type: "ok", text: "已删除历史构建 " + short + " 及其产物。" });
        } catch (e) {
          setBanner({ type: "err", text: "删除历史构建失败：" + e.message });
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
          if (r && r.opened === false) setBanner({ type: "err", text: r.detail || "当前环境无法唤起文件管理器，请复制路径手动打开" });
          else if (target === "bundle") setBanner({ type: "ok", text: "已定位物料压缩包：" + (r.path || "") });
        } catch (e) { setBanner({ type: "err", text: "打开产物失败：" + e.message }); }
        finally { setBusyAction(""); }
      }

      function toggleMod(id) { setMods(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]); }

      async function switchTab(id) {
        if (id === tab) return;
        if (tab === "config" && configDirtyRef.current && !(await uiConfirm({ title: "离开配置页签", message: "「路径与参数配置」有未保存的修改，确定要离开吗？", okText: "离开" }))) return;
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
          const name = key === "backend" ? "后端" : "前端";
          if (info.dirty && info.branch === tb) warnings.push(name + " 当前就在目标分支 " + tb + " 且存在未提交改动——本地模式下这些未提交改动也会被打进包里！");
          else if (info.dirty && info.branch !== tb) warnings.push(name + " 当前在 " + info.branch + " 且有未提交改动，切换到 " + tb + " 会被后端拒绝（409）以保护现场。建议先提交/stash，或点击「干净模式打包」。");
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
        : "完成一次成功构建后会在这里显示";

      return h("div", { className: "rc-root" },
        h("style", null, CSS),

        h("div", { className: "rc-header" },
          h("div", { className: "rc-hero" },
            h("div", { style: { display: "flex", alignItems: "center", gap: 14 } },
              h("div", { className: "rc-logo" }, h(Icon, { name: "rocket", size: 23, strokeWidth: 2 })),
              h("div", null,
                h("h2", { className: "rc-title" }, "打包中心"),
                h("div", { className: "rc-subtitle" },
                  h("span", { className: "rc-pill", style: serviceOk ? { background: T.okBg, color: T.ok } : { background: T.mutedBg, color: T.sub } },
                    h("span", { className: "rc-dot" + (serviceOk ? " rc-dot-pulse" : ""), style: { background: serviceOk ? T.ok : T.dim } }),
                    serviceOk ? "本地打包引擎运行中" : "正在连接打包引擎…"),
                  h("span", null, "内部端口 " + ((effective && effective.port) || 18765)),
                  defaultBranch && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, h(Icon, { name: "branch", size: 11 }), "默认 " + defaultBranch)
                )
              )
            ),
            h("button", { className: "rc-btn", onClick: () => { refreshDashboard(wsDir); refreshTasks(); loadBranches(wsDir); }, disabled: loading },
              h("span", { className: loading ? "rc-spin" : "", style: { display: "inline-flex" } }, h(Icon, { name: "refresh", size: 14 })), loading ? "刷新中…" : "刷新状态")
          ),
          h("div", { className: "rc-tabs" },
            [["build", "打包工作台", "rocket"], ["git", "Git 提交历史", "branch"], ["tasks", "任务与日志" + (activeCount ? " (" + activeCount + ")" : ""), "terminal"], ["config", "路径与参数配置", "settings"]].map(([id, label, icon]) =>
              h("button", { key: id, className: "rc-tab" + (tab === id ? " rc-tab-active" : ""), onClick: () => switchTab(id) }, h(Icon, { name: icon, size: 15 }), label)
            )
          )
        ),

        banner && h("div", { className: "rc-banner " + (banner.type === "ok" ? "rc-banner-ok" : banner.type === "warn" ? "rc-banner-warn" : "rc-banner-err"), style: { margin: "8px 16px 0" } },
          h("div", { style: { flex: 1, whiteSpace: "pre-wrap", wordBreak: "break-word" } },
            h("div", null, banner.text),
            tab !== "git" && banner.is409 && h("div", { style: { marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" } },
              h("button", { className: "rc-btn rc-btn-sm", onClick: () => { setWsDir(""); setWsInspect(null); setInspectedDir(""); doStartBuild({ cleanMode: true }); } }, h(Icon, { name: "shield", size: 12 }), "改用干净 worktree 模式打包远程代码"),
              h("button", { className: "rc-btn rc-btn-sm", onClick: doInspect }, "重新检查工作区")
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
                  { icon: "server", tone: "ok", label: "本地打包引擎", value: serviceOk ? "运行中" : "连接中…", hint: "内部端口 " + uiPort + " · 本机服务" },
                  { icon: "branch", tone: "brand", label: "默认打包分支", value: defaultBranch || "-", hint: effective && effective.defaultBranch ? "当前生效：" + effective.defaultBranch : "可在下方切换并保存" },
                  { icon: "folder", tone: wsDirtyCount ? "warn" : "brand", label: "当前工作区", value: !wsDir.trim() ? "干净 worktree 模式" : (wsFresh ? (wsDirtyCount ? wsDirtyCount + " 个项目有未提交改动" : "工作区干净") : "待检查"), hint: wsDir.trim() || "留空时使用远端干净隔离 worktree 打包" },
                  { icon: "clock", tone: latestSuccessTask ? "ok" : "brand", label: "最近成功构建", value: latestSuccessTask ? "#" + latestSuccessTask.task_id.slice(0, 8) : "暂无成功记录", hint: latestSuccessHint, onClick: latestSuccessTask ? () => { logOffsetRef.current = 0; setSelectedId(latestSuccessTask.task_id); switchTab("tasks"); } : null },
                ].map((s, i) => h("div", { key: "stat-" + i, className: "rc-stat" + (s.onClick ? " rc-stat-click" : ""), onClick: s.onClick || undefined, title: s.onClick ? "打开该构建的任务详情与日志" : s.hint },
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
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-step" }, "1"), "工作区与默认打包分支"),
                  h("span", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)" } }, "分支列表实时来自远程仓库，可直接下拉选择或搜索")
                ),
                h("div", { className: "rc-grid2" },
                  h("div", { style: { background: "color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-layer-2))", borderRadius: 11, padding: "12px 14px", border: "1px solid var(--dsw-alias-border-l2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 } },
                      h("label", { className: "rc-label", style: { marginBottom: 0, display: "flex", alignItems: "center", gap: 6 } }, h(Icon, { name: "star", size: 13 }), "默认打包分支（保存后全局生效）"),
                      h("span", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)" } }, "生效：" + ((effective && effective.defaultBranch) || defaultBranch || "-"))
                    ),
                    h("div", { style: { display: "flex", gap: 8 } },
                      h("div", { style: { flex: 1, minWidth: 0 } },
                        h(BranchPicker, { value: defaultBranch, onChange: v => setDefaultBranch(v), branches: branches.backend || [], placeholder: "选择或输入默认分支", onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                      ),
                      h("button", { className: "rc-btn-primary", style: { padding: "8px 14px" }, disabled: busyAction !== "" || !defaultBranch, onClick: () => saveDefaultBranch() }, busyAction === "saveDefault" ? "保存中…" : "设为默认分支")
                    ),
                    h("div", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)", marginTop: 8 } }, "保存后立即写入用户配置，作为对话工具与面板默认分支。")
                  ),
                  h("div", { style: { background: "var(--dsw-alias-bg-layer-2)", borderRadius: 11, padding: "12px 14px", border: "1px solid var(--dsw-alias-border-l2)" } },
                    h("label", { className: "rc-label", style: { display: "flex", alignItems: "center", gap: 6 } }, h(Icon, { name: "folder", size: 13 }), "工作区目录（可选）"),
                    h("div", { style: { display: "flex", gap: 8 } },
                      h("input", { className: "rc-input", style: { flex: 1 }, value: wsDir, placeholder: "留空 = 干净隔离 worktree 打包远端代码", onChange: e => { setWsDir(e.target.value); setWsInspect(null); } }),
                      h("button", { className: "rc-btn", disabled: busyAction === "inspect", onClick: doInspect }, busyAction === "inspect" ? "…" : "检查"),
                      wsDir && h("button", { className: "rc-btn", title: "清空路径，使用干净 worktree 打包远端已提交代码", onClick: () => { setWsDir(""); setWsInspect(null); setInspectedDir(""); } }, "干净模式")
                    )
                  )
                ),

                wsDir.trim() && wsInspect && wsInspect.error && h("div", { className: "rc-banner rc-banner-err", style: { marginTop: 12, marginBottom: 0 } },
                  h("span", null, "工作区检查报错：" + wsInspect.error)
                ),
                wsDir.trim() && wsInspect && !wsInspect.error && !wsFresh && h("div", { className: "rc-banner rc-banner-warn", style: { marginTop: 12, marginBottom: 0 } },
                  h("span", { className: "rc-banner-warn-inner" }, "工作区路径已修改，点击右侧「检查」查看最新分支与未提交改动状态。")
                ),
                wsFresh && wsInspect && h("div", { style: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 } },
                  [["backend", "后端"], ["frontend", "前端"]].map(([k, label]) => {
                    const info = wsInspect[k];
                    if (!info || !info.exists) return h("span", { key: k, className: "rc-pill", style: { background: T.mutedBg, color: T.dim } }, label + "目录未找到");
                    return h("div", { key: k, style: { display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-layer-2)", border: "1px solid var(--dsw-alias-border-l2)", fontSize: 12, flexWrap: "wrap" } },
                      h(Icon, { name: "branch", size: 13 }),
                      h("span", { style: { fontWeight: 600, color: "var(--dsw-alias-label-primary)" } }, label + "：" + info.branch),
                      h("span", { style: { fontFamily: "monospace", color: "var(--dsw-alias-label-tertiary)", fontSize: 11 } }, String(info.head || "").slice(0, 7)),
                      h("span", { className: "rc-pill", style: info.dirty ? { background: T.warnBg, color: T.warn } : { background: T.okBg, color: T.ok }, padding: "1px 8px" }, info.dirty ? "有未提交改动" : "工作区干净"),
                      k === "frontend" && h("span", { style: { fontSize: 11, color: info.has_node_modules ? T.ok : T.warn } }, info.has_node_modules ? "依赖已装" : "需装依赖")
                    );
                  })
                ),
                warnings.map((w, i) => h("div", { key: i, className: "rc-banner rc-banner-warn", style: { marginTop: 10, marginBottom: 0 } },
                  h("div", { style: { display: "flex", gap: 8, alignItems: "flex-start" } }, h(Icon, { name: "alert", size: 15 }), h("span", { className: "rc-banner-warn-inner" }, w))
                ))
              ),

              h("div", { className: "rc-card" },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-step" }, "2"), "选择打包环境与构建内容"),
                  h("div", { className: "rc-seg" },
                    [["test", "test · 测试打包"], ["prod", "prod · 生产打包"]].map(([v, label]) =>
                      h("button", { key: v, className: "rc-seg-btn" + (env === v ? " rc-seg-active" : ""), onClick: () => setEnv(v) }, h(Icon, { name: "shield", size: 13 }), label)
                    )
                  )
                ),
                env === "prod" && h("div", { className: "rc-banner rc-banner-warn", style: { marginBottom: 14 } }, h(Icon, { name: "alert", size: 15 }), h("span", { className: "rc-banner-warn-inner" }, "生产打包仅允许生产分支（" + (policy.productionBranch || "main-dev") + "），归档与独立分支会被策略拒绝。")),

                h("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: 14 } },

                  // Backend card: branch picker ALWAYS visible & editable
                  h("div", { style: { border: "1px solid " + (bEnabled ? "color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, var(--dsw-alias-border-l2))" : "var(--dsw-alias-border-l2)"), borderRadius: 12, padding: 14, background: bEnabled ? "transparent" : "var(--dsw-alias-bg-layer-2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12, flexWrap: "wrap" } },
                      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 13.5 } },
                        h("span", { className: "rc-icon-box" }, h(Icon, { name: "server", size: 15 })),
                        "后端打包",
                      ),
                      h("button", {
                        type: "button",
                        className: "rc-btn rc-btn-sm",
                        style: bEnabled
                          ? { background: T.brandBg, color: T.brand, borderColor: "color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)", fontWeight: 650 }
                          : { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", borderColor: "var(--dsw-alias-border-l2)" },
                        onClick: () => setBEnabled(!bEnabled),
                      },
                        h(Icon, { name: bEnabled ? "check" : "x", size: 13 }), bEnabled ? "打包后端" : "不打包后端"
                      )
                    ),
                    h("div", { style: { marginBottom: 12 } },
                      h("label", { className: "rc-label" }, "后端打包分支（直接选择或搜索）"),
                      h(BranchPicker, { value: bBranch, onChange: v => { setBBranch(v); setBEnabled(true); }, branches: branches.backend || [], placeholder: defaultBranch || "选择后端分支", onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                    ),
                    bEnabled
                      ? h("div", null,
                          h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 6 } },
                            h("span", { className: "rc-label", style: { marginBottom: 0 } }, mods.length ? "已选 " + mods.length + " 个模块" : "不勾 = 全部模块"),
                            h("div", { style: { display: "flex", gap: 6 } },
                              h("button", { className: "rc-btn rc-btn-sm", onClick: () => setMods([]) }, "全部模块"),
                              h("button", { className: "rc-btn rc-btn-sm", onClick: () => setMods(modulesMeta.map(m => m.id)) }, "全选")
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
                      : h("div", { style: { padding: "10px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-base)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", border: "1px dashed var(--dsw-alias-border-l2)" } }, "本次跳过后端打包。选好分支或点击右上角「打包后端」即可加入。")
                  ),

                  // Frontend card: branch picker ALWAYS visible & editable (same as backend)
                  h("div", { style: { border: "1px solid " + (fEnabled ? "color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, var(--dsw-alias-border-l2))" : "var(--dsw-alias-border-l2)"), borderRadius: 12, padding: 14, background: fEnabled ? "transparent" : "var(--dsw-alias-bg-layer-2)" } },
                    h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 12, flexWrap: "wrap" } },
                      h("div", { style: { display: "flex", alignItems: "center", gap: 8, fontWeight: 650, fontSize: 13.5 } },
                        h("span", { className: "rc-icon-box" }, h(Icon, { name: "layers", size: 15 })),
                        "前端打包",
                      ),
                      h("button", {
                        type: "button",
                        className: "rc-btn rc-btn-sm",
                        style: fEnabled
                          ? { background: T.brandBg, color: T.brand, borderColor: "color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, transparent)", fontWeight: 650 }
                          : { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", borderColor: "var(--dsw-alias-border-l2)" },
                        onClick: () => setFEnabled(!fEnabled),
                      },
                        h(Icon, { name: fEnabled ? "check" : "x", size: 13 }), fEnabled ? "打包前端" : "启用前端打包"
                      )
                    ),
                    h("div", { style: { marginBottom: 12 } },
                      h("label", { className: "rc-label" }, "前端打包分支（选择分支会自动启用前端打包）"),
                      h(BranchPicker, { value: fBranch, onChange: v => { setFBranch(v); setFEnabled(true); }, branches: branches.frontend || [], placeholder: defaultBranch || "选择前端分支", onRefresh: () => loadBranches(wsDir), loading: branchesLoading })
                    ),
                    fEnabled
                      ? h("div", { style: { padding: "9px 12px", borderRadius: 9, background: T.brandBg, color: T.brand, fontSize: 12, lineHeight: 1.5 } }, "✓ 已加入本次构建 · Windows 自动用 build:win，macOS/Linux 自动用 build（按 OS 自动匹配脚本）")
                      : h("div", { style: { padding: "10px 12px", borderRadius: 9, background: "var(--dsw-alias-bg-base)", fontSize: 12, color: "var(--dsw-alias-label-secondary)", border: "1px dashed var(--dsw-alias-border-l2)" } }, "本次暂不打包前端（前端代码未改动时可跳过）。选上面分支或点「启用前端打包」即加入。")
                  )
                )
              ),

              h("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" } },
                h("button", { className: "rc-btn-primary", disabled: busyAction !== "", onClick: () => doStartBuild() }, h(Icon, { name: "rocket", size: 16 }), busyAction === "build" ? "启动中… (" + elapsedSec + "s)" : "开始打包"),
                h("button", { className: "rc-btn", style: { padding: "10px 16px" }, disabled: busyAction !== "", onClick: doPreview }, h(Icon, { name: "terminal", size: 15 }), busyAction === "preview" ? "预演中… (" + elapsedSec + "s)" : "预览打包命令"),
                h("span", { style: { fontSize: 12, color: "var(--dsw-alias-label-secondary)" } }, wsDir.trim() ? "当前模式：本地工作区打包（请留意未提交改动提示）" : "当前模式：干净 worktree 打包远程已提交代码")
              ),

              preview && h("div", { className: "rc-card" },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: "terminal", size: 14 })), "打包命令预演（不执行构建）"),
                  h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const ok = await copyText(preview.command_text || ""); setBanner(ok ? { type: "ok", text: "已复制预演命令" } : { type: "warn", text: "复制失败，请手动选中复制" }); } }, h(Icon, { name: "copy", size: 12 }), "复制命令")
                ),
                h("div", { className: "rc-term-body rc-scroll", style: { height: "auto", maxHeight: 240 } }, preview.command_text || JSON.stringify(preview, null, 2)),
                preview.plan && h("div", { style: { marginTop: 10, fontSize: 12, color: "var(--dsw-alias-label-secondary)", display: "flex", gap: 12, flexWrap: "wrap" } },
                  preview.plan.backend && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, "后端 " + preview.plan.backend.branch + " @ " + preview.plan.backend.short_sha),
                  preview.plan.frontend && h("span", { className: "rc-pill", style: { background: T.brandBg, color: T.brand } }, "前端 " + preview.plan.frontend.branch + " @ " + preview.plan.frontend.short_sha)
                )
              )
            ),

            tab === "tasks" && h("div", { className: "rc-tasks-grid" },
              h("div", { className: "rc-card", style: { marginBottom: 0 } },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" }, h("span", { className: "rc-icon-box" }, h(Icon, { name: "clock", size: 14 })), "构建历史"),
                  h("button", { className: "rc-btn rc-btn-sm", onClick: refreshTasks }, "刷新")
                ),
                tasks.length === 0 ? h("div", { style: { padding: "24px 6px", textAlign: "center", color: "var(--dsw-alias-label-tertiary)", fontSize: 12 } }, "暂无构建记录，去「打包工作台」发起一次吧") :
                  h("div", { className: "rc-scroll rc-task-history-scroll" },
                    tasks.map(t => {
                      const sm = statusMeta(t.status);
                      const ps = t.plan_summary || {};
                      return h("div", { key: t.task_id, className: "rc-task-item" + (t.task_id === selectedId ? " rc-task-on" : ""), onClick: () => { logOffsetRef.current = 0; setSelectedId(t.task_id); } },
                        h("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 5, marginBottom: 5 } },
                          h("div", { style: { display: "flex", alignItems: "center", gap: 5, minWidth: 0 } },
                            h("span", { style: { fontWeight: 600, fontSize: 12.5 } }, (ps.environment || "test").toUpperCase() + " · " + t.task_id.slice(0, 8)),
                            t.is_latest_success && h("span", { className: "rc-pill", title: t.delete_block_reason || "最近一次成功构建默认保留，不可删除", style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 7px", fontSize: 10.5 } }, "最近成功 · 保留"),
                            !t.is_latest_success && !t.can_delete && ["queued", "running", "cancel_requested"].includes(t.status) && h("span", { className: "rc-pill", title: t.delete_block_reason || "构建仍在进行中，必须保留，不能删除", style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 7px", fontSize: 10.5 } }, "进行中 · 保留")
                          ),
                          h("div", { style: { display: "flex", alignItems: "center", gap: 5, flexShrink: 0 } },
                            h("span", { className: "rc-pill", style: { background: sm.bg, color: sm.color, padding: "1px 8px", boxShadow: sm.glow || "none" } }, h("span", { className: "rc-dot" + (sm.pulse ? " rc-dot-pulse" : ""), style: { background: sm.dot } }), sm.text),
                            t.can_delete && h("button", { type: "button", className: "rc-btn rc-btn-danger rc-btn-sm", style: { padding: "2px 5px", fontSize: 10.5 }, disabled: busyAction === "delete", title: "删除此历史构建记录及其产物目录（不可恢复）", "aria-label": "删除历史构建 " + t.task_id.slice(0, 8), onClick: async e => { e.stopPropagation(); await doDeleteTask(t); } }, h(Icon, { name: "trash", size: 11 }))
                          )
                        ),
                        h("div", { style: { fontSize: 11.5, color: "var(--dsw-alias-label-secondary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } },
                          [ps.backend ? "后端(" + (ps.backend.modules || []).join(",") + ")" : null, ps.frontend ? "前端" : null].filter(Boolean).join(" + ") || "-"),
                        h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", marginTop: 3 } }, String(t.started_at || t.created_at || "").replace("T", " ").slice(5, 19))
                      );
                    })
                  )
              ),

              h("div", { className: "rc-card", style: { marginBottom: 0 } },
                h("div", { className: "rc-card-head" },
                  h("div", { className: "rc-card-title" },
                    h("span", { className: "rc-icon-box" }, h(Icon, { name: "terminal", size: 14 })),
                    "构建详情与实时日志",
                    detail && h("span", { className: "rc-pill", style: { background: statusMeta(detail.status).bg, color: statusMeta(detail.status).color, boxShadow: statusMeta(detail.status).glow || "none" } }, statusMeta(detail.status).text),
                    detail && detail.is_latest_success && h("span", { className: "rc-pill", title: detail.delete_block_reason || "最近一次成功构建默认保留，不可删除", style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 8px" } }, "最近成功 · 默认保留"),
                    detail && !detail.is_latest_success && !detail.can_delete && isActiveDetail && h("span", { className: "rc-pill", title: detail.delete_block_reason || "构建仍在进行中，必须保留，不能删除", style: { background: "var(--dsw-alias-bg-base)", color: "var(--dsw-alias-label-secondary)", border: "1px solid var(--dsw-alias-border-l2)", padding: "1px 8px" } }, "进行中 · 保留")
                  ),
                  selectedId && h("div", { style: { display: "flex", gap: 7, flexWrap: "wrap" } },
                    h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const lg = await runTool("rc_logs", { task_id: selectedId, tail_bytes: 65536 }); setLogText(lg.content || ""); logOffsetRef.current = lg.offset || 0; autoScrollRef.current = true; if (logBoxRef.current) logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight; } }, "拉到底部"),
                    backendBase && h("a", { className: "rc-btn rc-btn-sm", href: backendBase + "/api/builds/" + encodeURIComponent(selectedId) + "/log/download", style: { textDecoration: "none" }, title: "在浏览器中下载该任务的完整构建日志" }, h(Icon, { name: "download", size: 12 }), "下载日志"),
                    h("button", { className: "rc-btn rc-btn-sm", disabled: busyAction === "open", onClick: () => doOpen("folder") }, h(Icon, { name: "folder", size: 12 }), "产物目录"),
                    h("button", { className: "rc-btn rc-btn-sm", disabled: busyAction === "open", onClick: () => doOpen("bundle") }, h(Icon, { name: "package", size: 12 }), "物料包"),
                    detail && detail.can_delete && h("button", { className: "rc-btn rc-btn-danger rc-btn-sm", disabled: busyAction === "delete", title: "删除此历史构建记录及其产物目录（不可恢复）", onClick: () => doDeleteTask(detail) }, h(Icon, { name: "trash", size: 11 }), busyAction === "delete" ? "删除中…" : "删除历史构建"),
                    isActiveDetail && h("button", { className: "rc-btn rc-btn-danger rc-btn-sm", onClick: doCancel }, h(Icon, { name: "stop", size: 11 }), "取消构建")
                  )
                ),
                isActiveDetail && h("div", { className: "rc-progress", style: { marginBottom: 12 } }, h("div", { className: "rc-progress-bar" })),
                detail && detail.error && h("div", { className: "rc-banner rc-banner-err" }, h("span", null, "失败原因：" + detail.error)),
                logErr && h("div", { style: { fontSize: 11.5, color: T.warn, marginBottom: 6 } }, logErr),
                selectedId ? h("div", { className: "rc-term-body rc-scroll", ref: logBoxRef, onScroll: e => { const el = e.currentTarget; autoScrollRef.current = (el.scrollHeight - el.scrollTop - el.clientHeight) < 40; } }, logText || "正在加载日志…") : h("div", { style: { padding: 40, textAlign: "center", color: "var(--dsw-alias-label-tertiary)" } }, "请选择左侧任务查看日志与产物"),
                detail && detail.artifacts && detail.artifacts.length > 0 && h("div", { style: { marginTop: 14 } },
                  h("div", { className: "rc-label" }, "构建产物（" + detail.artifacts.length + "）"),
                  detail.artifacts.map((a, i) => h("div", { key: i, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "8px 10px", borderRadius: 9, background: "var(--dsw-alias-bg-layer-2)", marginBottom: 6 } },
                    h("div", { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 } },
                      h("span", { className: "rc-icon-box", style: { width: 26, height: 26 } }, h(Icon, { name: "package", size: 14 })),
                      h("div", { style: { minWidth: 0 } },
                        h("div", { style: { fontSize: 12, fontWeight: 600 } }, a.name, h("span", { style: { fontWeight: 400, color: "var(--dsw-alias-label-secondary)", marginLeft: 8 } }, fmtSize(a.size))),
                        h("div", { style: { fontSize: 11, color: "var(--dsw-alias-label-tertiary)", wordBreak: "break-all" } }, a.path)
                      )
                    ),
                    h("div", { style: { display: "flex", alignItems: "center", gap: 6, flexShrink: 0 } },
                      a.id && backendBase && h("a", { className: "rc-btn rc-btn-sm", href: backendBase + "/api/artifacts/" + a.id + "/download", style: { textDecoration: "none" }, title: "在浏览器中下载该物料" }, h(Icon, { name: "download", size: 11 }), "下载"),
                      h("button", { className: "rc-btn rc-btn-sm", onClick: async () => { const ok = await copyText(a.path); setBanner(ok ? { type: "ok", text: "已复制产物路径：" + a.path } : { type: "warn", text: "复制失败，请手动选中路径复制" }); } }, h(Icon, { name: "copy", size: 11 }), "复制")
                    )
                  ))
                )
              )
            ),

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
          label: () => "打包中心",
        }, ReleaseCenterView));
      },
    };
  },
});
`;let Dl=null;window.__ModuleLoader__={load(e){Dl=e}};const Ua=document.getElementById("app");try{if(new Function(kp)(),!Dl)throw new Error("打包面板脚本未注册");const e=Dl.factory(t=>{if(t==="react")return Ii;throw new Error("打包面板请求了未提供的模块: "+t)});let n=null;if(e.apply({slots:{inject(t,r){r()},register(t,r){n=r}}}),!n)throw new Error("打包面板未注册视图组件");qc(Ua).render(Ii.createElement(n))}catch(e){Ua.innerHTML="";const n=document.createElement("div");n.style.cssText="margin:48px auto;max-width:640px;padding:24px 28px;border:1px solid #f2c5c1;background:#fdf0ef;border-radius:12px;color:#7a1a12;font-family:sans-serif;line-height:1.7;",n.textContent="打包中心网页端加载失败："+(e&&e.message?e.message:String(e))+"。请刷新重试，或检查本地打包服务日志。",Ua.appendChild(n)}
