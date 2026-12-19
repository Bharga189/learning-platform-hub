(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();function Cu(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var ll={exports:{}},ko={},cl={exports:{}},L={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sr=Symbol.for("react.element"),Au=Symbol.for("react.portal"),Tu=Symbol.for("react.fragment"),Eu=Symbol.for("react.strict_mode"),Nu=Symbol.for("react.profiler"),Ru=Symbol.for("react.provider"),Iu=Symbol.for("react.context"),ju=Symbol.for("react.forward_ref"),Du=Symbol.for("react.suspense"),Lu=Symbol.for("react.memo"),Ou=Symbol.for("react.lazy"),Qs=Symbol.iterator;function Mu(e){return e===null||typeof e!="object"?null:(e=Qs&&e[Qs]||e["@@iterator"],typeof e=="function"?e:null)}var ul={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dl=Object.assign,pl={};function gn(e,t,n){this.props=e,this.context=t,this.refs=pl,this.updater=n||ul}gn.prototype.isReactComponent={};gn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};gn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function hl(){}hl.prototype=gn.prototype;function ns(e,t,n){this.props=e,this.context=t,this.refs=pl,this.updater=n||ul}var rs=ns.prototype=new hl;rs.constructor=ns;dl(rs,gn.prototype);rs.isPureReactComponent=!0;var Js=Array.isArray,ml=Object.prototype.hasOwnProperty,os={current:null},fl={key:!0,ref:!0,__self:!0,__source:!0};function gl(e,t,n){var r,o={},a=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)ml.call(t,r)&&!fl.hasOwnProperty(r)&&(o[r]=t[r]);var c=arguments.length-2;if(c===1)o.children=n;else if(1<c){for(var l=Array(c),d=0;d<c;d++)l[d]=arguments[d+2];o.children=l}if(e&&e.defaultProps)for(r in c=e.defaultProps,c)o[r]===void 0&&(o[r]=c[r]);return{$$typeof:sr,type:e,key:a,ref:s,props:o,_owner:os.current}}function _u(e,t){return{$$typeof:sr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function as(e){return typeof e=="object"&&e!==null&&e.$$typeof===sr}function zu(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Zs=/\/+/g;function _o(e,t){return typeof e=="object"&&e!==null&&e.key!=null?zu(""+e.key):t.toString(36)}function Lr(e,t,n,r,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case sr:case Au:s=!0}}if(s)return s=e,o=o(s),e=r===""?"."+_o(s,0):r,Js(o)?(n="",e!=null&&(n=e.replace(Zs,"$&/")+"/"),Lr(o,t,n,"",function(d){return d})):o!=null&&(as(o)&&(o=_u(o,n+(!o.key||s&&s.key===o.key?"":(""+o.key).replace(Zs,"$&/")+"/")+e)),t.push(o)),1;if(s=0,r=r===""?".":r+":",Js(e))for(var c=0;c<e.length;c++){a=e[c];var l=r+_o(a,c);s+=Lr(a,t,n,l,o)}else if(l=Mu(e),typeof l=="function")for(e=l.call(e),c=0;!(a=e.next()).done;)a=a.value,l=r+_o(a,c++),s+=Lr(a,t,n,l,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function hr(e,t,n){if(e==null)return e;var r=[],o=0;return Lr(e,r,"","",function(a){return t.call(n,a,o++)}),r}function Uu(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe={current:null},Or={transition:null},Fu={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:Or,ReactCurrentOwner:os};function yl(){throw Error("act(...) is not supported in production builds of React.")}L.Children={map:hr,forEach:function(e,t,n){hr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return hr(e,function(){t++}),t},toArray:function(e){return hr(e,function(t){return t})||[]},only:function(e){if(!as(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};L.Component=gn;L.Fragment=Tu;L.Profiler=Nu;L.PureComponent=ns;L.StrictMode=Eu;L.Suspense=Du;L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fu;L.act=yl;L.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=dl({},e.props),o=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=os.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var c=e.type.defaultProps;for(l in t)ml.call(t,l)&&!fl.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&c!==void 0?c[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){c=Array(l);for(var d=0;d<l;d++)c[d]=arguments[d+2];r.children=c}return{$$typeof:sr,type:e.type,key:o,ref:a,props:r,_owner:s}};L.createContext=function(e){return e={$$typeof:Iu,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ru,_context:e},e.Consumer=e};L.createElement=gl;L.createFactory=function(e){var t=gl.bind(null,e);return t.type=e,t};L.createRef=function(){return{current:null}};L.forwardRef=function(e){return{$$typeof:ju,render:e}};L.isValidElement=as;L.lazy=function(e){return{$$typeof:Ou,_payload:{_status:-1,_result:e},_init:Uu}};L.memo=function(e,t){return{$$typeof:Lu,type:e,compare:t===void 0?null:t}};L.startTransition=function(e){var t=Or.transition;Or.transition={};try{e()}finally{Or.transition=t}};L.unstable_act=yl;L.useCallback=function(e,t){return fe.current.useCallback(e,t)};L.useContext=function(e){return fe.current.useContext(e)};L.useDebugValue=function(){};L.useDeferredValue=function(e){return fe.current.useDeferredValue(e)};L.useEffect=function(e,t){return fe.current.useEffect(e,t)};L.useId=function(){return fe.current.useId()};L.useImperativeHandle=function(e,t,n){return fe.current.useImperativeHandle(e,t,n)};L.useInsertionEffect=function(e,t){return fe.current.useInsertionEffect(e,t)};L.useLayoutEffect=function(e,t){return fe.current.useLayoutEffect(e,t)};L.useMemo=function(e,t){return fe.current.useMemo(e,t)};L.useReducer=function(e,t,n){return fe.current.useReducer(e,t,n)};L.useRef=function(e){return fe.current.useRef(e)};L.useState=function(e){return fe.current.useState(e)};L.useSyncExternalStore=function(e,t,n){return fe.current.useSyncExternalStore(e,t,n)};L.useTransition=function(){return fe.current.useTransition()};L.version="18.3.1";cl.exports=L;var E=cl.exports;const Bu=Cu(E);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qu=E,Vu=Symbol.for("react.element"),Gu=Symbol.for("react.fragment"),Hu=Object.prototype.hasOwnProperty,Wu=qu.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ku={key:!0,ref:!0,__self:!0,__source:!0};function kl(e,t,n){var r,o={},a=null,s=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(r in t)Hu.call(t,r)&&!Ku.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:Vu,type:e,key:a,ref:s,props:o,_owner:Wu.current}}ko.Fragment=Gu;ko.jsx=kl;ko.jsxs=kl;ll.exports=ko;var i=ll.exports,bl={exports:{}},Ae={},wl={exports:{}},vl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(R,I){var D=R.length;R.push(I);e:for(;0<D;){var K=D-1>>>1,Z=R[K];if(0<o(Z,I))R[K]=I,R[D]=Z,D=K;else break e}}function n(R){return R.length===0?null:R[0]}function r(R){if(R.length===0)return null;var I=R[0],D=R.pop();if(D!==I){R[0]=D;e:for(var K=0,Z=R.length,dr=Z>>>1;K<dr;){var St=2*(K+1)-1,Mo=R[St],Pt=St+1,pr=R[Pt];if(0>o(Mo,D))Pt<Z&&0>o(pr,Mo)?(R[K]=pr,R[Pt]=D,K=Pt):(R[K]=Mo,R[St]=D,K=St);else if(Pt<Z&&0>o(pr,D))R[K]=pr,R[Pt]=D,K=Pt;else break e}}return I}function o(R,I){var D=R.sortIndex-I.sortIndex;return D!==0?D:R.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,c=s.now();e.unstable_now=function(){return s.now()-c}}var l=[],d=[],m=1,g=null,f=3,k=!1,y=!1,b=!1,P=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(R){for(var I=n(d);I!==null;){if(I.callback===null)r(d);else if(I.startTime<=R)r(d),I.sortIndex=I.expirationTime,t(l,I);else break;I=n(d)}}function w(R){if(b=!1,h(R),!y)if(n(l)!==null)y=!0,Lo(x);else{var I=n(d);I!==null&&Oo(w,I.startTime-R)}}function x(R,I){y=!1,b&&(b=!1,p(T),T=-1),k=!0;var D=f;try{for(h(I),g=n(l);g!==null&&(!(g.expirationTime>I)||R&&!j());){var K=g.callback;if(typeof K=="function"){g.callback=null,f=g.priorityLevel;var Z=K(g.expirationTime<=I);I=e.unstable_now(),typeof Z=="function"?g.callback=Z:g===n(l)&&r(l),h(I)}else r(l);g=n(l)}if(g!==null)var dr=!0;else{var St=n(d);St!==null&&Oo(w,St.startTime-I),dr=!1}return dr}finally{g=null,f=D,k=!1}}var C=!1,A=null,T=-1,M=5,S=-1;function j(){return!(e.unstable_now()-S<M)}function ae(){if(A!==null){var R=e.unstable_now();S=R;var I=!0;try{I=A(!0,R)}finally{I?se():(C=!1,A=null)}}else C=!1}var se;if(typeof u=="function")se=function(){u(ae)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,Ee=ie.port2;ie.port1.onmessage=ae,se=function(){Ee.postMessage(null)}}else se=function(){P(ae,0)};function Lo(R){A=R,C||(C=!0,se())}function Oo(R,I){T=P(function(){R(e.unstable_now())},I)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(R){R.callback=null},e.unstable_continueExecution=function(){y||k||(y=!0,Lo(x))},e.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<R?Math.floor(1e3/R):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(R){switch(f){case 1:case 2:case 3:var I=3;break;default:I=f}var D=f;f=I;try{return R()}finally{f=D}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(R,I){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var D=f;f=R;try{return I()}finally{f=D}},e.unstable_scheduleCallback=function(R,I,D){var K=e.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?K+D:K):D=K,R){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=D+Z,R={id:m++,callback:I,priorityLevel:R,startTime:D,expirationTime:Z,sortIndex:-1},D>K?(R.sortIndex=D,t(d,R),n(l)===null&&R===n(d)&&(b?(p(T),T=-1):b=!0,Oo(w,D-K))):(R.sortIndex=Z,t(l,R),y||k||(y=!0,Lo(x))),R},e.unstable_shouldYield=j,e.unstable_wrapCallback=function(R){var I=f;return function(){var D=f;f=I;try{return R.apply(this,arguments)}finally{f=D}}}})(vl);wl.exports=vl;var $u=wl.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yu=E,Ce=$u;function v(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xl=new Set,Fn={};function _t(e,t){ln(e,t),ln(e+"Capture",t)}function ln(e,t){for(Fn[e]=t,e=0;e<t.length;e++)xl.add(t[e])}var Ze=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ua=Object.prototype.hasOwnProperty,Qu=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Xs={},ei={};function Ju(e){return ua.call(ei,e)?!0:ua.call(Xs,e)?!1:Qu.test(e)?ei[e]=!0:(Xs[e]=!0,!1)}function Zu(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Xu(e,t,n,r){if(t===null||typeof t>"u"||Zu(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ge(e,t,n,r,o,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){oe[e]=new ge(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];oe[t]=new ge(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){oe[e]=new ge(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){oe[e]=new ge(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){oe[e]=new ge(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){oe[e]=new ge(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){oe[e]=new ge(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){oe[e]=new ge(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){oe[e]=new ge(e,5,!1,e.toLowerCase(),null,!1,!1)});var ss=/[\-:]([a-z])/g;function is(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ss,is);oe[t]=new ge(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ss,is);oe[t]=new ge(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ss,is);oe[t]=new ge(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){oe[e]=new ge(e,1,!1,e.toLowerCase(),null,!1,!1)});oe.xlinkHref=new ge("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){oe[e]=new ge(e,1,!1,e.toLowerCase(),null,!0,!0)});function ls(e,t,n,r){var o=oe.hasOwnProperty(t)?oe[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Xu(t,n,o,r)&&(n=null),r||o===null?Ju(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var nt=Yu.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,mr=Symbol.for("react.element"),Vt=Symbol.for("react.portal"),Gt=Symbol.for("react.fragment"),cs=Symbol.for("react.strict_mode"),da=Symbol.for("react.profiler"),Sl=Symbol.for("react.provider"),Pl=Symbol.for("react.context"),us=Symbol.for("react.forward_ref"),pa=Symbol.for("react.suspense"),ha=Symbol.for("react.suspense_list"),ds=Symbol.for("react.memo"),ot=Symbol.for("react.lazy"),Cl=Symbol.for("react.offscreen"),ti=Symbol.iterator;function bn(e){return e===null||typeof e!="object"?null:(e=ti&&e[ti]||e["@@iterator"],typeof e=="function"?e:null)}var G=Object.assign,zo;function Tn(e){if(zo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);zo=t&&t[1]||""}return`
`+zo+e}var Uo=!1;function Fo(e,t){if(!e||Uo)return"";Uo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var r=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){r=d}e.call(t.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var o=d.stack.split(`
`),a=r.stack.split(`
`),s=o.length-1,c=a.length-1;1<=s&&0<=c&&o[s]!==a[c];)c--;for(;1<=s&&0<=c;s--,c--)if(o[s]!==a[c]){if(s!==1||c!==1)do if(s--,c--,0>c||o[s]!==a[c]){var l=`
`+o[s].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=s&&0<=c);break}}}finally{Uo=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Tn(e):""}function ed(e){switch(e.tag){case 5:return Tn(e.type);case 16:return Tn("Lazy");case 13:return Tn("Suspense");case 19:return Tn("SuspenseList");case 0:case 2:case 15:return e=Fo(e.type,!1),e;case 11:return e=Fo(e.type.render,!1),e;case 1:return e=Fo(e.type,!0),e;default:return""}}function ma(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Gt:return"Fragment";case Vt:return"Portal";case da:return"Profiler";case cs:return"StrictMode";case pa:return"Suspense";case ha:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Pl:return(e.displayName||"Context")+".Consumer";case Sl:return(e._context.displayName||"Context")+".Provider";case us:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ds:return t=e.displayName||null,t!==null?t:ma(e.type)||"Memo";case ot:t=e._payload,e=e._init;try{return ma(e(t))}catch{}}return null}function td(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ma(t);case 8:return t===cs?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function kt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Al(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function nd(e){var t=Al(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(s){r=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fr(e){e._valueTracker||(e._valueTracker=nd(e))}function Tl(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Al(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Kr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function fa(e,t){var n=t.checked;return G({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function ni(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=kt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function El(e,t){t=t.checked,t!=null&&ls(e,"checked",t,!1)}function ga(e,t){El(e,t);var n=kt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ya(e,t.type,n):t.hasOwnProperty("defaultValue")&&ya(e,t.type,kt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ri(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ya(e,t,n){(t!=="number"||Kr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var En=Array.isArray;function tn(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+kt(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function ka(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(v(91));return G({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function oi(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(v(92));if(En(n)){if(1<n.length)throw Error(v(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:kt(n)}}function Nl(e,t){var n=kt(t.value),r=kt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ai(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Rl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ba(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Rl(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var gr,Il=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(gr=gr||document.createElement("div"),gr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=gr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Bn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var In={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},rd=["Webkit","ms","Moz","O"];Object.keys(In).forEach(function(e){rd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),In[t]=In[e]})});function jl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||In.hasOwnProperty(e)&&In[e]?(""+t).trim():t+"px"}function Dl(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=jl(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var od=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wa(e,t){if(t){if(od[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(v(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(v(61))}if(t.style!=null&&typeof t.style!="object")throw Error(v(62))}}function va(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xa=null;function ps(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Sa=null,nn=null,rn=null;function si(e){if(e=cr(e)){if(typeof Sa!="function")throw Error(v(280));var t=e.stateNode;t&&(t=So(t),Sa(e.stateNode,e.type,t))}}function Ll(e){nn?rn?rn.push(e):rn=[e]:nn=e}function Ol(){if(nn){var e=nn,t=rn;if(rn=nn=null,si(e),t)for(e=0;e<t.length;e++)si(t[e])}}function Ml(e,t){return e(t)}function _l(){}var Bo=!1;function zl(e,t,n){if(Bo)return e(t,n);Bo=!0;try{return Ml(e,t,n)}finally{Bo=!1,(nn!==null||rn!==null)&&(_l(),Ol())}}function qn(e,t){var n=e.stateNode;if(n===null)return null;var r=So(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(v(231,t,typeof n));return n}var Pa=!1;if(Ze)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){Pa=!0}}),window.addEventListener("test",wn,wn),window.removeEventListener("test",wn,wn)}catch{Pa=!1}function ad(e,t,n,r,o,a,s,c,l){var d=Array.prototype.slice.call(arguments,3);try{t.apply(n,d)}catch(m){this.onError(m)}}var jn=!1,$r=null,Yr=!1,Ca=null,sd={onError:function(e){jn=!0,$r=e}};function id(e,t,n,r,o,a,s,c,l){jn=!1,$r=null,ad.apply(sd,arguments)}function ld(e,t,n,r,o,a,s,c,l){if(id.apply(this,arguments),jn){if(jn){var d=$r;jn=!1,$r=null}else throw Error(v(198));Yr||(Yr=!0,Ca=d)}}function zt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ul(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ii(e){if(zt(e)!==e)throw Error(v(188))}function cd(e){var t=e.alternate;if(!t){if(t=zt(e),t===null)throw Error(v(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var a=o.alternate;if(a===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===n)return ii(o),e;if(a===r)return ii(o),t;a=a.sibling}throw Error(v(188))}if(n.return!==r.return)n=o,r=a;else{for(var s=!1,c=o.child;c;){if(c===n){s=!0,n=o,r=a;break}if(c===r){s=!0,r=o,n=a;break}c=c.sibling}if(!s){for(c=a.child;c;){if(c===n){s=!0,n=a,r=o;break}if(c===r){s=!0,r=a,n=o;break}c=c.sibling}if(!s)throw Error(v(189))}}if(n.alternate!==r)throw Error(v(190))}if(n.tag!==3)throw Error(v(188));return n.stateNode.current===n?e:t}function Fl(e){return e=cd(e),e!==null?Bl(e):null}function Bl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Bl(e);if(t!==null)return t;e=e.sibling}return null}var ql=Ce.unstable_scheduleCallback,li=Ce.unstable_cancelCallback,ud=Ce.unstable_shouldYield,dd=Ce.unstable_requestPaint,$=Ce.unstable_now,pd=Ce.unstable_getCurrentPriorityLevel,hs=Ce.unstable_ImmediatePriority,Vl=Ce.unstable_UserBlockingPriority,Qr=Ce.unstable_NormalPriority,hd=Ce.unstable_LowPriority,Gl=Ce.unstable_IdlePriority,bo=null,He=null;function md(e){if(He&&typeof He.onCommitFiberRoot=="function")try{He.onCommitFiberRoot(bo,e,void 0,(e.current.flags&128)===128)}catch{}}var Ue=Math.clz32?Math.clz32:yd,fd=Math.log,gd=Math.LN2;function yd(e){return e>>>=0,e===0?32:31-(fd(e)/gd|0)|0}var yr=64,kr=4194304;function Nn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Jr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,a=e.pingedLanes,s=n&268435455;if(s!==0){var c=s&~o;c!==0?r=Nn(c):(a&=s,a!==0&&(r=Nn(a)))}else s=n&~o,s!==0?r=Nn(s):a!==0&&(r=Nn(a));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ue(t),o=1<<n,r|=e[n],t&=~o;return r}function kd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-Ue(a),c=1<<s,l=o[s];l===-1?(!(c&n)||c&r)&&(o[s]=kd(c,t)):l<=t&&(e.expiredLanes|=c),a&=~c}}function Aa(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Hl(){var e=yr;return yr<<=1,!(yr&4194240)&&(yr=64),e}function qo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ir(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ue(t),e[t]=n}function wd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ue(n),a=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~a}}function ms(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ue(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var _=0;function Wl(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Kl,fs,$l,Yl,Ql,Ta=!1,br=[],ut=null,dt=null,pt=null,Vn=new Map,Gn=new Map,st=[],vd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ci(e,t){switch(e){case"focusin":case"focusout":ut=null;break;case"dragenter":case"dragleave":dt=null;break;case"mouseover":case"mouseout":pt=null;break;case"pointerover":case"pointerout":Vn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Gn.delete(t.pointerId)}}function vn(e,t,n,r,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[o]},t!==null&&(t=cr(t),t!==null&&fs(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function xd(e,t,n,r,o){switch(t){case"focusin":return ut=vn(ut,e,t,n,r,o),!0;case"dragenter":return dt=vn(dt,e,t,n,r,o),!0;case"mouseover":return pt=vn(pt,e,t,n,r,o),!0;case"pointerover":var a=o.pointerId;return Vn.set(a,vn(Vn.get(a)||null,e,t,n,r,o)),!0;case"gotpointercapture":return a=o.pointerId,Gn.set(a,vn(Gn.get(a)||null,e,t,n,r,o)),!0}return!1}function Jl(e){var t=Tt(e.target);if(t!==null){var n=zt(t);if(n!==null){if(t=n.tag,t===13){if(t=Ul(n),t!==null){e.blockedOn=t,Ql(e.priority,function(){$l(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Mr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ea(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);xa=r,n.target.dispatchEvent(r),xa=null}else return t=cr(n),t!==null&&fs(t),e.blockedOn=n,!1;t.shift()}return!0}function ui(e,t,n){Mr(e)&&n.delete(t)}function Sd(){Ta=!1,ut!==null&&Mr(ut)&&(ut=null),dt!==null&&Mr(dt)&&(dt=null),pt!==null&&Mr(pt)&&(pt=null),Vn.forEach(ui),Gn.forEach(ui)}function xn(e,t){e.blockedOn===t&&(e.blockedOn=null,Ta||(Ta=!0,Ce.unstable_scheduleCallback(Ce.unstable_NormalPriority,Sd)))}function Hn(e){function t(o){return xn(o,e)}if(0<br.length){xn(br[0],e);for(var n=1;n<br.length;n++){var r=br[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ut!==null&&xn(ut,e),dt!==null&&xn(dt,e),pt!==null&&xn(pt,e),Vn.forEach(t),Gn.forEach(t),n=0;n<st.length;n++)r=st[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<st.length&&(n=st[0],n.blockedOn===null);)Jl(n),n.blockedOn===null&&st.shift()}var on=nt.ReactCurrentBatchConfig,Zr=!0;function Pd(e,t,n,r){var o=_,a=on.transition;on.transition=null;try{_=1,gs(e,t,n,r)}finally{_=o,on.transition=a}}function Cd(e,t,n,r){var o=_,a=on.transition;on.transition=null;try{_=4,gs(e,t,n,r)}finally{_=o,on.transition=a}}function gs(e,t,n,r){if(Zr){var o=Ea(e,t,n,r);if(o===null)Zo(e,t,r,Xr,n),ci(e,r);else if(xd(o,e,t,n,r))r.stopPropagation();else if(ci(e,r),t&4&&-1<vd.indexOf(e)){for(;o!==null;){var a=cr(o);if(a!==null&&Kl(a),a=Ea(e,t,n,r),a===null&&Zo(e,t,r,Xr,n),a===o)break;o=a}o!==null&&r.stopPropagation()}else Zo(e,t,r,null,n)}}var Xr=null;function Ea(e,t,n,r){if(Xr=null,e=ps(r),e=Tt(e),e!==null)if(t=zt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ul(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Xr=e,null}function Zl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(pd()){case hs:return 1;case Vl:return 4;case Qr:case hd:return 16;case Gl:return 536870912;default:return 16}default:return 16}}var lt=null,ys=null,_r=null;function Xl(){if(_r)return _r;var e,t=ys,n=t.length,r,o="value"in lt?lt.value:lt.textContent,a=o.length;for(e=0;e<n&&t[e]===o[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===o[a-r];r++);return _r=o.slice(e,1<r?1-r:void 0)}function zr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function wr(){return!0}function di(){return!1}function Te(e){function t(n,r,o,a,s){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(a):a[c]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?wr:di,this.isPropagationStopped=di,this}return G(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=wr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=wr)},persist:function(){},isPersistent:wr}),t}var yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ks=Te(yn),lr=G({},yn,{view:0,detail:0}),Ad=Te(lr),Vo,Go,Sn,wo=G({},lr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sn&&(Sn&&e.type==="mousemove"?(Vo=e.screenX-Sn.screenX,Go=e.screenY-Sn.screenY):Go=Vo=0,Sn=e),Vo)},movementY:function(e){return"movementY"in e?e.movementY:Go}}),pi=Te(wo),Td=G({},wo,{dataTransfer:0}),Ed=Te(Td),Nd=G({},lr,{relatedTarget:0}),Ho=Te(Nd),Rd=G({},yn,{animationName:0,elapsedTime:0,pseudoElement:0}),Id=Te(Rd),jd=G({},yn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Dd=Te(jd),Ld=G({},yn,{data:0}),hi=Te(Ld),Od={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Md={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_d={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=_d[e])?!!t[e]:!1}function bs(){return zd}var Ud=G({},lr,{key:function(e){if(e.key){var t=Od[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=zr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Md[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bs,charCode:function(e){return e.type==="keypress"?zr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?zr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Fd=Te(Ud),Bd=G({},wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),mi=Te(Bd),qd=G({},lr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bs}),Vd=Te(qd),Gd=G({},yn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hd=Te(Gd),Wd=G({},wo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Kd=Te(Wd),$d=[9,13,27,32],ws=Ze&&"CompositionEvent"in window,Dn=null;Ze&&"documentMode"in document&&(Dn=document.documentMode);var Yd=Ze&&"TextEvent"in window&&!Dn,ec=Ze&&(!ws||Dn&&8<Dn&&11>=Dn),fi=" ",gi=!1;function tc(e,t){switch(e){case"keyup":return $d.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ht=!1;function Qd(e,t){switch(e){case"compositionend":return nc(t);case"keypress":return t.which!==32?null:(gi=!0,fi);case"textInput":return e=t.data,e===fi&&gi?null:e;default:return null}}function Jd(e,t){if(Ht)return e==="compositionend"||!ws&&tc(e,t)?(e=Xl(),_r=ys=lt=null,Ht=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ec&&t.locale!=="ko"?null:t.data;default:return null}}var Zd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Zd[e.type]:t==="textarea"}function rc(e,t,n,r){Ll(r),t=eo(t,"onChange"),0<t.length&&(n=new ks("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Ln=null,Wn=null;function Xd(e){mc(e,0)}function vo(e){var t=$t(e);if(Tl(t))return e}function ep(e,t){if(e==="change")return t}var oc=!1;if(Ze){var Wo;if(Ze){var Ko="oninput"in document;if(!Ko){var ki=document.createElement("div");ki.setAttribute("oninput","return;"),Ko=typeof ki.oninput=="function"}Wo=Ko}else Wo=!1;oc=Wo&&(!document.documentMode||9<document.documentMode)}function bi(){Ln&&(Ln.detachEvent("onpropertychange",ac),Wn=Ln=null)}function ac(e){if(e.propertyName==="value"&&vo(Wn)){var t=[];rc(t,Wn,e,ps(e)),zl(Xd,t)}}function tp(e,t,n){e==="focusin"?(bi(),Ln=t,Wn=n,Ln.attachEvent("onpropertychange",ac)):e==="focusout"&&bi()}function np(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vo(Wn)}function rp(e,t){if(e==="click")return vo(t)}function op(e,t){if(e==="input"||e==="change")return vo(t)}function ap(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Be=typeof Object.is=="function"?Object.is:ap;function Kn(e,t){if(Be(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!ua.call(t,o)||!Be(e[o],t[o]))return!1}return!0}function wi(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vi(e,t){var n=wi(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=wi(n)}}function sc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?sc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ic(){for(var e=window,t=Kr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Kr(e.document)}return t}function vs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function sp(e){var t=ic(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&sc(n.ownerDocument.documentElement,n)){if(r!==null&&vs(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,a=Math.min(r.start,o);r=r.end===void 0?a:Math.min(r.end,o),!e.extend&&a>r&&(o=r,r=a,a=o),o=vi(n,a);var s=vi(n,r);o&&s&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ip=Ze&&"documentMode"in document&&11>=document.documentMode,Wt=null,Na=null,On=null,Ra=!1;function xi(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ra||Wt==null||Wt!==Kr(r)||(r=Wt,"selectionStart"in r&&vs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),On&&Kn(On,r)||(On=r,r=eo(Na,"onSelect"),0<r.length&&(t=new ks("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Wt)))}function vr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Kt={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionend:vr("Transition","TransitionEnd")},$o={},lc={};Ze&&(lc=document.createElement("div").style,"AnimationEvent"in window||(delete Kt.animationend.animation,delete Kt.animationiteration.animation,delete Kt.animationstart.animation),"TransitionEvent"in window||delete Kt.transitionend.transition);function xo(e){if($o[e])return $o[e];if(!Kt[e])return e;var t=Kt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in lc)return $o[e]=t[n];return e}var cc=xo("animationend"),uc=xo("animationiteration"),dc=xo("animationstart"),pc=xo("transitionend"),hc=new Map,Si="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wt(e,t){hc.set(e,t),_t(t,[e])}for(var Yo=0;Yo<Si.length;Yo++){var Qo=Si[Yo],lp=Qo.toLowerCase(),cp=Qo[0].toUpperCase()+Qo.slice(1);wt(lp,"on"+cp)}wt(cc,"onAnimationEnd");wt(uc,"onAnimationIteration");wt(dc,"onAnimationStart");wt("dblclick","onDoubleClick");wt("focusin","onFocus");wt("focusout","onBlur");wt(pc,"onTransitionEnd");ln("onMouseEnter",["mouseout","mouseover"]);ln("onMouseLeave",["mouseout","mouseover"]);ln("onPointerEnter",["pointerout","pointerover"]);ln("onPointerLeave",["pointerout","pointerover"]);_t("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_t("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_t("onBeforeInput",["compositionend","keypress","textInput","paste"]);_t("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_t("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_t("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),up=new Set("cancel close invalid load scroll toggle".split(" ").concat(Rn));function Pi(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,ld(r,t,void 0,e),e.currentTarget=null}function mc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var s=r.length-1;0<=s;s--){var c=r[s],l=c.instance,d=c.currentTarget;if(c=c.listener,l!==a&&o.isPropagationStopped())break e;Pi(o,c,d),a=l}else for(s=0;s<r.length;s++){if(c=r[s],l=c.instance,d=c.currentTarget,c=c.listener,l!==a&&o.isPropagationStopped())break e;Pi(o,c,d),a=l}}}if(Yr)throw e=Ca,Yr=!1,Ca=null,e}function U(e,t){var n=t[Oa];n===void 0&&(n=t[Oa]=new Set);var r=e+"__bubble";n.has(r)||(fc(t,e,2,!1),n.add(r))}function Jo(e,t,n){var r=0;t&&(r|=4),fc(n,e,r,t)}var xr="_reactListening"+Math.random().toString(36).slice(2);function $n(e){if(!e[xr]){e[xr]=!0,xl.forEach(function(n){n!=="selectionchange"&&(up.has(n)||Jo(n,!1,e),Jo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xr]||(t[xr]=!0,Jo("selectionchange",!1,t))}}function fc(e,t,n,r){switch(Zl(t)){case 1:var o=Pd;break;case 4:o=Cd;break;default:o=gs}n=o.bind(null,t,n,e),o=void 0,!Pa||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Zo(e,t,n,r,o){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===o||c.nodeType===8&&c.parentNode===o)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===o||l.nodeType===8&&l.parentNode===o))return;s=s.return}for(;c!==null;){if(s=Tt(c),s===null)return;if(l=s.tag,l===5||l===6){r=a=s;continue e}c=c.parentNode}}r=r.return}zl(function(){var d=a,m=ps(n),g=[];e:{var f=hc.get(e);if(f!==void 0){var k=ks,y=e;switch(e){case"keypress":if(zr(n)===0)break e;case"keydown":case"keyup":k=Fd;break;case"focusin":y="focus",k=Ho;break;case"focusout":y="blur",k=Ho;break;case"beforeblur":case"afterblur":k=Ho;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=pi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=Ed;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Vd;break;case cc:case uc:case dc:k=Id;break;case pc:k=Hd;break;case"scroll":k=Ad;break;case"wheel":k=Kd;break;case"copy":case"cut":case"paste":k=Dd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=mi}var b=(t&4)!==0,P=!b&&e==="scroll",p=b?f!==null?f+"Capture":null:f;b=[];for(var u=d,h;u!==null;){h=u;var w=h.stateNode;if(h.tag===5&&w!==null&&(h=w,p!==null&&(w=qn(u,p),w!=null&&b.push(Yn(u,w,h)))),P)break;u=u.return}0<b.length&&(f=new k(f,y,null,n,m),g.push({event:f,listeners:b}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",f&&n!==xa&&(y=n.relatedTarget||n.fromElement)&&(Tt(y)||y[Xe]))break e;if((k||f)&&(f=m.window===m?m:(f=m.ownerDocument)?f.defaultView||f.parentWindow:window,k?(y=n.relatedTarget||n.toElement,k=d,y=y?Tt(y):null,y!==null&&(P=zt(y),y!==P||y.tag!==5&&y.tag!==6)&&(y=null)):(k=null,y=d),k!==y)){if(b=pi,w="onMouseLeave",p="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(b=mi,w="onPointerLeave",p="onPointerEnter",u="pointer"),P=k==null?f:$t(k),h=y==null?f:$t(y),f=new b(w,u+"leave",k,n,m),f.target=P,f.relatedTarget=h,w=null,Tt(m)===d&&(b=new b(p,u+"enter",y,n,m),b.target=h,b.relatedTarget=P,w=b),P=w,k&&y)t:{for(b=k,p=y,u=0,h=b;h;h=Ut(h))u++;for(h=0,w=p;w;w=Ut(w))h++;for(;0<u-h;)b=Ut(b),u--;for(;0<h-u;)p=Ut(p),h--;for(;u--;){if(b===p||p!==null&&b===p.alternate)break t;b=Ut(b),p=Ut(p)}b=null}else b=null;k!==null&&Ci(g,f,k,b,!1),y!==null&&P!==null&&Ci(g,P,y,b,!0)}}e:{if(f=d?$t(d):window,k=f.nodeName&&f.nodeName.toLowerCase(),k==="select"||k==="input"&&f.type==="file")var x=ep;else if(yi(f))if(oc)x=op;else{x=np;var C=tp}else(k=f.nodeName)&&k.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(x=rp);if(x&&(x=x(e,d))){rc(g,x,n,m);break e}C&&C(e,f,d),e==="focusout"&&(C=f._wrapperState)&&C.controlled&&f.type==="number"&&ya(f,"number",f.value)}switch(C=d?$t(d):window,e){case"focusin":(yi(C)||C.contentEditable==="true")&&(Wt=C,Na=d,On=null);break;case"focusout":On=Na=Wt=null;break;case"mousedown":Ra=!0;break;case"contextmenu":case"mouseup":case"dragend":Ra=!1,xi(g,n,m);break;case"selectionchange":if(ip)break;case"keydown":case"keyup":xi(g,n,m)}var A;if(ws)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Ht?tc(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(ec&&n.locale!=="ko"&&(Ht||T!=="onCompositionStart"?T==="onCompositionEnd"&&Ht&&(A=Xl()):(lt=m,ys="value"in lt?lt.value:lt.textContent,Ht=!0)),C=eo(d,T),0<C.length&&(T=new hi(T,e,null,n,m),g.push({event:T,listeners:C}),A?T.data=A:(A=nc(n),A!==null&&(T.data=A)))),(A=Yd?Qd(e,n):Jd(e,n))&&(d=eo(d,"onBeforeInput"),0<d.length&&(m=new hi("onBeforeInput","beforeinput",null,n,m),g.push({event:m,listeners:d}),m.data=A))}mc(g,t)})}function Yn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function eo(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=qn(e,n),a!=null&&r.unshift(Yn(e,a,o)),a=qn(e,t),a!=null&&r.push(Yn(e,a,o))),e=e.return}return r}function Ut(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Ci(e,t,n,r,o){for(var a=t._reactName,s=[];n!==null&&n!==r;){var c=n,l=c.alternate,d=c.stateNode;if(l!==null&&l===r)break;c.tag===5&&d!==null&&(c=d,o?(l=qn(n,a),l!=null&&s.unshift(Yn(n,l,c))):o||(l=qn(n,a),l!=null&&s.push(Yn(n,l,c)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var dp=/\r\n?/g,pp=/\u0000|\uFFFD/g;function Ai(e){return(typeof e=="string"?e:""+e).replace(dp,`
`).replace(pp,"")}function Sr(e,t,n){if(t=Ai(t),Ai(e)!==t&&n)throw Error(v(425))}function to(){}var Ia=null,ja=null;function Da(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var La=typeof setTimeout=="function"?setTimeout:void 0,hp=typeof clearTimeout=="function"?clearTimeout:void 0,Ti=typeof Promise=="function"?Promise:void 0,mp=typeof queueMicrotask=="function"?queueMicrotask:typeof Ti<"u"?function(e){return Ti.resolve(null).then(e).catch(fp)}:La;function fp(e){setTimeout(function(){throw e})}function Xo(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Hn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Hn(t)}function ht(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ei(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var kn=Math.random().toString(36).slice(2),Ge="__reactFiber$"+kn,Qn="__reactProps$"+kn,Xe="__reactContainer$"+kn,Oa="__reactEvents$"+kn,gp="__reactListeners$"+kn,yp="__reactHandles$"+kn;function Tt(e){var t=e[Ge];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Xe]||n[Ge]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ei(e);e!==null;){if(n=e[Ge])return n;e=Ei(e)}return t}e=n,n=e.parentNode}return null}function cr(e){return e=e[Ge]||e[Xe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $t(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function So(e){return e[Qn]||null}var Ma=[],Yt=-1;function vt(e){return{current:e}}function F(e){0>Yt||(e.current=Ma[Yt],Ma[Yt]=null,Yt--)}function z(e,t){Yt++,Ma[Yt]=e.current,e.current=t}var bt={},pe=vt(bt),be=vt(!1),jt=bt;function cn(e,t){var n=e.type.contextTypes;if(!n)return bt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in n)o[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function we(e){return e=e.childContextTypes,e!=null}function no(){F(be),F(pe)}function Ni(e,t,n){if(pe.current!==bt)throw Error(v(168));z(pe,t),z(be,n)}function gc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(v(108,td(e)||"Unknown",o));return G({},n,r)}function ro(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||bt,jt=pe.current,z(pe,e),z(be,be.current),!0}function Ri(e,t,n){var r=e.stateNode;if(!r)throw Error(v(169));n?(e=gc(e,t,jt),r.__reactInternalMemoizedMergedChildContext=e,F(be),F(pe),z(pe,e)):F(be),z(be,n)}var $e=null,Po=!1,ea=!1;function yc(e){$e===null?$e=[e]:$e.push(e)}function kp(e){Po=!0,yc(e)}function xt(){if(!ea&&$e!==null){ea=!0;var e=0,t=_;try{var n=$e;for(_=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}$e=null,Po=!1}catch(o){throw $e!==null&&($e=$e.slice(e+1)),ql(hs,xt),o}finally{_=t,ea=!1}}return null}var Qt=[],Jt=0,oo=null,ao=0,Ne=[],Re=0,Dt=null,Ye=1,Qe="";function Ct(e,t){Qt[Jt++]=ao,Qt[Jt++]=oo,oo=e,ao=t}function kc(e,t,n){Ne[Re++]=Ye,Ne[Re++]=Qe,Ne[Re++]=Dt,Dt=e;var r=Ye;e=Qe;var o=32-Ue(r)-1;r&=~(1<<o),n+=1;var a=32-Ue(t)+o;if(30<a){var s=o-o%5;a=(r&(1<<s)-1).toString(32),r>>=s,o-=s,Ye=1<<32-Ue(t)+o|n<<o|r,Qe=a+e}else Ye=1<<a|n<<o|r,Qe=e}function xs(e){e.return!==null&&(Ct(e,1),kc(e,1,0))}function Ss(e){for(;e===oo;)oo=Qt[--Jt],Qt[Jt]=null,ao=Qt[--Jt],Qt[Jt]=null;for(;e===Dt;)Dt=Ne[--Re],Ne[Re]=null,Qe=Ne[--Re],Ne[Re]=null,Ye=Ne[--Re],Ne[Re]=null}var Pe=null,Se=null,B=!1,ze=null;function bc(e,t){var n=Ie(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ii(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Pe=e,Se=ht(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Pe=e,Se=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Dt!==null?{id:Ye,overflow:Qe}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ie(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Pe=e,Se=null,!0):!1;default:return!1}}function _a(e){return(e.mode&1)!==0&&(e.flags&128)===0}function za(e){if(B){var t=Se;if(t){var n=t;if(!Ii(e,t)){if(_a(e))throw Error(v(418));t=ht(n.nextSibling);var r=Pe;t&&Ii(e,t)?bc(r,n):(e.flags=e.flags&-4097|2,B=!1,Pe=e)}}else{if(_a(e))throw Error(v(418));e.flags=e.flags&-4097|2,B=!1,Pe=e}}}function ji(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Pe=e}function Pr(e){if(e!==Pe)return!1;if(!B)return ji(e),B=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Da(e.type,e.memoizedProps)),t&&(t=Se)){if(_a(e))throw wc(),Error(v(418));for(;t;)bc(e,t),t=ht(t.nextSibling)}if(ji(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Se=ht(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Se=null}}else Se=Pe?ht(e.stateNode.nextSibling):null;return!0}function wc(){for(var e=Se;e;)e=ht(e.nextSibling)}function un(){Se=Pe=null,B=!1}function Ps(e){ze===null?ze=[e]:ze.push(e)}var bp=nt.ReactCurrentBatchConfig;function Pn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(v(309));var r=n.stateNode}if(!r)throw Error(v(147,e));var o=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var c=o.refs;s===null?delete c[a]:c[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(v(284));if(!n._owner)throw Error(v(290,e))}return e}function Cr(e,t){throw e=Object.prototype.toString.call(t),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Di(e){var t=e._init;return t(e._payload)}function vc(e){function t(p,u){if(e){var h=p.deletions;h===null?(p.deletions=[u],p.flags|=16):h.push(u)}}function n(p,u){if(!e)return null;for(;u!==null;)t(p,u),u=u.sibling;return null}function r(p,u){for(p=new Map;u!==null;)u.key!==null?p.set(u.key,u):p.set(u.index,u),u=u.sibling;return p}function o(p,u){return p=yt(p,u),p.index=0,p.sibling=null,p}function a(p,u,h){return p.index=h,e?(h=p.alternate,h!==null?(h=h.index,h<u?(p.flags|=2,u):h):(p.flags|=2,u)):(p.flags|=1048576,u)}function s(p){return e&&p.alternate===null&&(p.flags|=2),p}function c(p,u,h,w){return u===null||u.tag!==6?(u=ia(h,p.mode,w),u.return=p,u):(u=o(u,h),u.return=p,u)}function l(p,u,h,w){var x=h.type;return x===Gt?m(p,u,h.props.children,w,h.key):u!==null&&(u.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===ot&&Di(x)===u.type)?(w=o(u,h.props),w.ref=Pn(p,u,h),w.return=p,w):(w=Hr(h.type,h.key,h.props,null,p.mode,w),w.ref=Pn(p,u,h),w.return=p,w)}function d(p,u,h,w){return u===null||u.tag!==4||u.stateNode.containerInfo!==h.containerInfo||u.stateNode.implementation!==h.implementation?(u=la(h,p.mode,w),u.return=p,u):(u=o(u,h.children||[]),u.return=p,u)}function m(p,u,h,w,x){return u===null||u.tag!==7?(u=It(h,p.mode,w,x),u.return=p,u):(u=o(u,h),u.return=p,u)}function g(p,u,h){if(typeof u=="string"&&u!==""||typeof u=="number")return u=ia(""+u,p.mode,h),u.return=p,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case mr:return h=Hr(u.type,u.key,u.props,null,p.mode,h),h.ref=Pn(p,null,u),h.return=p,h;case Vt:return u=la(u,p.mode,h),u.return=p,u;case ot:var w=u._init;return g(p,w(u._payload),h)}if(En(u)||bn(u))return u=It(u,p.mode,h,null),u.return=p,u;Cr(p,u)}return null}function f(p,u,h,w){var x=u!==null?u.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return x!==null?null:c(p,u,""+h,w);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case mr:return h.key===x?l(p,u,h,w):null;case Vt:return h.key===x?d(p,u,h,w):null;case ot:return x=h._init,f(p,u,x(h._payload),w)}if(En(h)||bn(h))return x!==null?null:m(p,u,h,w,null);Cr(p,h)}return null}function k(p,u,h,w,x){if(typeof w=="string"&&w!==""||typeof w=="number")return p=p.get(h)||null,c(u,p,""+w,x);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case mr:return p=p.get(w.key===null?h:w.key)||null,l(u,p,w,x);case Vt:return p=p.get(w.key===null?h:w.key)||null,d(u,p,w,x);case ot:var C=w._init;return k(p,u,h,C(w._payload),x)}if(En(w)||bn(w))return p=p.get(h)||null,m(u,p,w,x,null);Cr(u,w)}return null}function y(p,u,h,w){for(var x=null,C=null,A=u,T=u=0,M=null;A!==null&&T<h.length;T++){A.index>T?(M=A,A=null):M=A.sibling;var S=f(p,A,h[T],w);if(S===null){A===null&&(A=M);break}e&&A&&S.alternate===null&&t(p,A),u=a(S,u,T),C===null?x=S:C.sibling=S,C=S,A=M}if(T===h.length)return n(p,A),B&&Ct(p,T),x;if(A===null){for(;T<h.length;T++)A=g(p,h[T],w),A!==null&&(u=a(A,u,T),C===null?x=A:C.sibling=A,C=A);return B&&Ct(p,T),x}for(A=r(p,A);T<h.length;T++)M=k(A,p,T,h[T],w),M!==null&&(e&&M.alternate!==null&&A.delete(M.key===null?T:M.key),u=a(M,u,T),C===null?x=M:C.sibling=M,C=M);return e&&A.forEach(function(j){return t(p,j)}),B&&Ct(p,T),x}function b(p,u,h,w){var x=bn(h);if(typeof x!="function")throw Error(v(150));if(h=x.call(h),h==null)throw Error(v(151));for(var C=x=null,A=u,T=u=0,M=null,S=h.next();A!==null&&!S.done;T++,S=h.next()){A.index>T?(M=A,A=null):M=A.sibling;var j=f(p,A,S.value,w);if(j===null){A===null&&(A=M);break}e&&A&&j.alternate===null&&t(p,A),u=a(j,u,T),C===null?x=j:C.sibling=j,C=j,A=M}if(S.done)return n(p,A),B&&Ct(p,T),x;if(A===null){for(;!S.done;T++,S=h.next())S=g(p,S.value,w),S!==null&&(u=a(S,u,T),C===null?x=S:C.sibling=S,C=S);return B&&Ct(p,T),x}for(A=r(p,A);!S.done;T++,S=h.next())S=k(A,p,T,S.value,w),S!==null&&(e&&S.alternate!==null&&A.delete(S.key===null?T:S.key),u=a(S,u,T),C===null?x=S:C.sibling=S,C=S);return e&&A.forEach(function(ae){return t(p,ae)}),B&&Ct(p,T),x}function P(p,u,h,w){if(typeof h=="object"&&h!==null&&h.type===Gt&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case mr:e:{for(var x=h.key,C=u;C!==null;){if(C.key===x){if(x=h.type,x===Gt){if(C.tag===7){n(p,C.sibling),u=o(C,h.props.children),u.return=p,p=u;break e}}else if(C.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===ot&&Di(x)===C.type){n(p,C.sibling),u=o(C,h.props),u.ref=Pn(p,C,h),u.return=p,p=u;break e}n(p,C);break}else t(p,C);C=C.sibling}h.type===Gt?(u=It(h.props.children,p.mode,w,h.key),u.return=p,p=u):(w=Hr(h.type,h.key,h.props,null,p.mode,w),w.ref=Pn(p,u,h),w.return=p,p=w)}return s(p);case Vt:e:{for(C=h.key;u!==null;){if(u.key===C)if(u.tag===4&&u.stateNode.containerInfo===h.containerInfo&&u.stateNode.implementation===h.implementation){n(p,u.sibling),u=o(u,h.children||[]),u.return=p,p=u;break e}else{n(p,u);break}else t(p,u);u=u.sibling}u=la(h,p.mode,w),u.return=p,p=u}return s(p);case ot:return C=h._init,P(p,u,C(h._payload),w)}if(En(h))return y(p,u,h,w);if(bn(h))return b(p,u,h,w);Cr(p,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,u!==null&&u.tag===6?(n(p,u.sibling),u=o(u,h),u.return=p,p=u):(n(p,u),u=ia(h,p.mode,w),u.return=p,p=u),s(p)):n(p,u)}return P}var dn=vc(!0),xc=vc(!1),so=vt(null),io=null,Zt=null,Cs=null;function As(){Cs=Zt=io=null}function Ts(e){var t=so.current;F(so),e._currentValue=t}function Ua(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function an(e,t){io=e,Cs=Zt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ke=!0),e.firstContext=null)}function De(e){var t=e._currentValue;if(Cs!==e)if(e={context:e,memoizedValue:t,next:null},Zt===null){if(io===null)throw Error(v(308));Zt=e,io.dependencies={lanes:0,firstContext:e}}else Zt=Zt.next=e;return t}var Et=null;function Es(e){Et===null?Et=[e]:Et.push(e)}function Sc(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Es(t)):(n.next=o.next,o.next=n),t.interleaved=n,et(e,r)}function et(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var at=!1;function Ns(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Pc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Je(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function mt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,O&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,et(e,n)}return o=r.interleaved,o===null?(t.next=t,Es(r)):(t.next=o.next,o.next=t),r.interleaved=t,et(e,n)}function Ur(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ms(e,n)}}function Li(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?o=a=s:a=a.next=s,n=n.next}while(n!==null);a===null?o=a=t:a=a.next=t}else o=a=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function lo(e,t,n,r){var o=e.updateQueue;at=!1;var a=o.firstBaseUpdate,s=o.lastBaseUpdate,c=o.shared.pending;if(c!==null){o.shared.pending=null;var l=c,d=l.next;l.next=null,s===null?a=d:s.next=d,s=l;var m=e.alternate;m!==null&&(m=m.updateQueue,c=m.lastBaseUpdate,c!==s&&(c===null?m.firstBaseUpdate=d:c.next=d,m.lastBaseUpdate=l))}if(a!==null){var g=o.baseState;s=0,m=d=l=null,c=a;do{var f=c.lane,k=c.eventTime;if((r&f)===f){m!==null&&(m=m.next={eventTime:k,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});e:{var y=e,b=c;switch(f=t,k=n,b.tag){case 1:if(y=b.payload,typeof y=="function"){g=y.call(k,g,f);break e}g=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=b.payload,f=typeof y=="function"?y.call(k,g,f):y,f==null)break e;g=G({},g,f);break e;case 2:at=!0}}c.callback!==null&&c.lane!==0&&(e.flags|=64,f=o.effects,f===null?o.effects=[c]:f.push(c))}else k={eventTime:k,lane:f,tag:c.tag,payload:c.payload,callback:c.callback,next:null},m===null?(d=m=k,l=g):m=m.next=k,s|=f;if(c=c.next,c===null){if(c=o.shared.pending,c===null)break;f=c,c=f.next,f.next=null,o.lastBaseUpdate=f,o.shared.pending=null}}while(!0);if(m===null&&(l=g),o.baseState=l,o.firstBaseUpdate=d,o.lastBaseUpdate=m,t=o.shared.interleaved,t!==null){o=t;do s|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Ot|=s,e.lanes=s,e.memoizedState=g}}function Oi(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(v(191,o));o.call(r)}}}var ur={},We=vt(ur),Jn=vt(ur),Zn=vt(ur);function Nt(e){if(e===ur)throw Error(v(174));return e}function Rs(e,t){switch(z(Zn,t),z(Jn,e),z(We,ur),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ba(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ba(t,e)}F(We),z(We,t)}function pn(){F(We),F(Jn),F(Zn)}function Cc(e){Nt(Zn.current);var t=Nt(We.current),n=ba(t,e.type);t!==n&&(z(Jn,e),z(We,n))}function Is(e){Jn.current===e&&(F(We),F(Jn))}var q=vt(0);function co(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ta=[];function js(){for(var e=0;e<ta.length;e++)ta[e]._workInProgressVersionPrimary=null;ta.length=0}var Fr=nt.ReactCurrentDispatcher,na=nt.ReactCurrentBatchConfig,Lt=0,V=null,Q=null,X=null,uo=!1,Mn=!1,Xn=0,wp=0;function le(){throw Error(v(321))}function Ds(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Be(e[n],t[n]))return!1;return!0}function Ls(e,t,n,r,o,a){if(Lt=a,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Fr.current=e===null||e.memoizedState===null?Pp:Cp,e=n(r,o),Mn){a=0;do{if(Mn=!1,Xn=0,25<=a)throw Error(v(301));a+=1,X=Q=null,t.updateQueue=null,Fr.current=Ap,e=n(r,o)}while(Mn)}if(Fr.current=po,t=Q!==null&&Q.next!==null,Lt=0,X=Q=V=null,uo=!1,t)throw Error(v(300));return e}function Os(){var e=Xn!==0;return Xn=0,e}function Ve(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return X===null?V.memoizedState=X=e:X=X.next=e,X}function Le(){if(Q===null){var e=V.alternate;e=e!==null?e.memoizedState:null}else e=Q.next;var t=X===null?V.memoizedState:X.next;if(t!==null)X=t,Q=e;else{if(e===null)throw Error(v(310));Q=e,e={memoizedState:Q.memoizedState,baseState:Q.baseState,baseQueue:Q.baseQueue,queue:Q.queue,next:null},X===null?V.memoizedState=X=e:X=X.next=e}return X}function er(e,t){return typeof t=="function"?t(e):t}function ra(e){var t=Le(),n=t.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=e;var r=Q,o=r.baseQueue,a=n.pending;if(a!==null){if(o!==null){var s=o.next;o.next=a.next,a.next=s}r.baseQueue=o=a,n.pending=null}if(o!==null){a=o.next,r=r.baseState;var c=s=null,l=null,d=a;do{var m=d.lane;if((Lt&m)===m)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var g={lane:m,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(c=l=g,s=r):l=l.next=g,V.lanes|=m,Ot|=m}d=d.next}while(d!==null&&d!==a);l===null?s=r:l.next=c,Be(r,t.memoizedState)||(ke=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=l,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do a=o.lane,V.lanes|=a,Ot|=a,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function oa(e){var t=Le(),n=t.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,a=t.memoizedState;if(o!==null){n.pending=null;var s=o=o.next;do a=e(a,s.action),s=s.next;while(s!==o);Be(a,t.memoizedState)||(ke=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function Ac(){}function Tc(e,t){var n=V,r=Le(),o=t(),a=!Be(r.memoizedState,o);if(a&&(r.memoizedState=o,ke=!0),r=r.queue,Ms(Rc.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||X!==null&&X.memoizedState.tag&1){if(n.flags|=2048,tr(9,Nc.bind(null,n,r,o,t),void 0,null),ee===null)throw Error(v(349));Lt&30||Ec(n,t,o)}return o}function Ec(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Nc(e,t,n,r){t.value=n,t.getSnapshot=r,Ic(t)&&jc(e)}function Rc(e,t,n){return n(function(){Ic(t)&&jc(e)})}function Ic(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Be(e,n)}catch{return!0}}function jc(e){var t=et(e,1);t!==null&&Fe(t,e,1,-1)}function Mi(e){var t=Ve();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:er,lastRenderedState:e},t.queue=e,e=e.dispatch=Sp.bind(null,V,e),[t.memoizedState,e]}function tr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=V.updateQueue,t===null?(t={lastEffect:null,stores:null},V.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Dc(){return Le().memoizedState}function Br(e,t,n,r){var o=Ve();V.flags|=e,o.memoizedState=tr(1|t,n,void 0,r===void 0?null:r)}function Co(e,t,n,r){var o=Le();r=r===void 0?null:r;var a=void 0;if(Q!==null){var s=Q.memoizedState;if(a=s.destroy,r!==null&&Ds(r,s.deps)){o.memoizedState=tr(t,n,a,r);return}}V.flags|=e,o.memoizedState=tr(1|t,n,a,r)}function _i(e,t){return Br(8390656,8,e,t)}function Ms(e,t){return Co(2048,8,e,t)}function Lc(e,t){return Co(4,2,e,t)}function Oc(e,t){return Co(4,4,e,t)}function Mc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _c(e,t,n){return n=n!=null?n.concat([e]):null,Co(4,4,Mc.bind(null,t,e),n)}function _s(){}function zc(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ds(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Uc(e,t){var n=Le();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ds(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Fc(e,t,n){return Lt&21?(Be(n,t)||(n=Hl(),V.lanes|=n,Ot|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ke=!0),e.memoizedState=n)}function vp(e,t){var n=_;_=n!==0&&4>n?n:4,e(!0);var r=na.transition;na.transition={};try{e(!1),t()}finally{_=n,na.transition=r}}function Bc(){return Le().memoizedState}function xp(e,t,n){var r=gt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},qc(e))Vc(t,n);else if(n=Sc(e,t,n,r),n!==null){var o=me();Fe(n,e,r,o),Gc(n,t,r)}}function Sp(e,t,n){var r=gt(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(qc(e))Vc(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,c=a(s,n);if(o.hasEagerState=!0,o.eagerState=c,Be(c,s)){var l=t.interleaved;l===null?(o.next=o,Es(t)):(o.next=l.next,l.next=o),t.interleaved=o;return}}catch{}finally{}n=Sc(e,t,o,r),n!==null&&(o=me(),Fe(n,e,r,o),Gc(n,t,r))}}function qc(e){var t=e.alternate;return e===V||t!==null&&t===V}function Vc(e,t){Mn=uo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Gc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ms(e,n)}}var po={readContext:De,useCallback:le,useContext:le,useEffect:le,useImperativeHandle:le,useInsertionEffect:le,useLayoutEffect:le,useMemo:le,useReducer:le,useRef:le,useState:le,useDebugValue:le,useDeferredValue:le,useTransition:le,useMutableSource:le,useSyncExternalStore:le,useId:le,unstable_isNewReconciler:!1},Pp={readContext:De,useCallback:function(e,t){return Ve().memoizedState=[e,t===void 0?null:t],e},useContext:De,useEffect:_i,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Br(4194308,4,Mc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Br(4194308,4,e,t)},useInsertionEffect:function(e,t){return Br(4,2,e,t)},useMemo:function(e,t){var n=Ve();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ve();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=xp.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=Ve();return e={current:e},t.memoizedState=e},useState:Mi,useDebugValue:_s,useDeferredValue:function(e){return Ve().memoizedState=e},useTransition:function(){var e=Mi(!1),t=e[0];return e=vp.bind(null,e[1]),Ve().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=V,o=Ve();if(B){if(n===void 0)throw Error(v(407));n=n()}else{if(n=t(),ee===null)throw Error(v(349));Lt&30||Ec(r,t,n)}o.memoizedState=n;var a={value:n,getSnapshot:t};return o.queue=a,_i(Rc.bind(null,r,a,e),[e]),r.flags|=2048,tr(9,Nc.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Ve(),t=ee.identifierPrefix;if(B){var n=Qe,r=Ye;n=(r&~(1<<32-Ue(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Xn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=wp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Cp={readContext:De,useCallback:zc,useContext:De,useEffect:Ms,useImperativeHandle:_c,useInsertionEffect:Lc,useLayoutEffect:Oc,useMemo:Uc,useReducer:ra,useRef:Dc,useState:function(){return ra(er)},useDebugValue:_s,useDeferredValue:function(e){var t=Le();return Fc(t,Q.memoizedState,e)},useTransition:function(){var e=ra(er)[0],t=Le().memoizedState;return[e,t]},useMutableSource:Ac,useSyncExternalStore:Tc,useId:Bc,unstable_isNewReconciler:!1},Ap={readContext:De,useCallback:zc,useContext:De,useEffect:Ms,useImperativeHandle:_c,useInsertionEffect:Lc,useLayoutEffect:Oc,useMemo:Uc,useReducer:oa,useRef:Dc,useState:function(){return oa(er)},useDebugValue:_s,useDeferredValue:function(e){var t=Le();return Q===null?t.memoizedState=e:Fc(t,Q.memoizedState,e)},useTransition:function(){var e=oa(er)[0],t=Le().memoizedState;return[e,t]},useMutableSource:Ac,useSyncExternalStore:Tc,useId:Bc,unstable_isNewReconciler:!1};function Me(e,t){if(e&&e.defaultProps){t=G({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Fa(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:G({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ao={isMounted:function(e){return(e=e._reactInternals)?zt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=me(),o=gt(e),a=Je(r,o);a.payload=t,n!=null&&(a.callback=n),t=mt(e,a,o),t!==null&&(Fe(t,e,o,r),Ur(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=me(),o=gt(e),a=Je(r,o);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=mt(e,a,o),t!==null&&(Fe(t,e,o,r),Ur(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=me(),r=gt(e),o=Je(n,r);o.tag=2,t!=null&&(o.callback=t),t=mt(e,o,r),t!==null&&(Fe(t,e,r,n),Ur(t,e,r))}};function zi(e,t,n,r,o,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,s):t.prototype&&t.prototype.isPureReactComponent?!Kn(n,r)||!Kn(o,a):!0}function Hc(e,t,n){var r=!1,o=bt,a=t.contextType;return typeof a=="object"&&a!==null?a=De(a):(o=we(t)?jt:pe.current,r=t.contextTypes,a=(r=r!=null)?cn(e,o):bt),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ao,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function Ui(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ao.enqueueReplaceState(t,t.state,null)}function Ba(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Ns(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=De(a):(a=we(t)?jt:pe.current,o.context=cn(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Fa(e,t,a,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Ao.enqueueReplaceState(o,o.state,null),lo(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function hn(e,t){try{var n="",r=t;do n+=ed(r),r=r.return;while(r);var o=n}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function aa(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function qa(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Tp=typeof WeakMap=="function"?WeakMap:Map;function Wc(e,t,n){n=Je(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){mo||(mo=!0,Za=r),qa(e,t)},n}function Kc(e,t,n){n=Je(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){qa(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){qa(e,t),typeof r!="function"&&(ft===null?ft=new Set([this]):ft.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Fi(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Tp;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Bp.bind(null,e,t,n),t.then(e,e))}function Bi(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function qi(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Je(-1,1),t.tag=2,mt(n,t,1))),n.lanes|=1),e)}var Ep=nt.ReactCurrentOwner,ke=!1;function he(e,t,n,r){t.child=e===null?xc(t,null,n,r):dn(t,e.child,n,r)}function Vi(e,t,n,r,o){n=n.render;var a=t.ref;return an(t,o),r=Ls(e,t,n,r,a,o),n=Os(),e!==null&&!ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,tt(e,t,o)):(B&&n&&xs(t),t.flags|=1,he(e,t,r,o),t.child)}function Gi(e,t,n,r,o){if(e===null){var a=n.type;return typeof a=="function"&&!Hs(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,$c(e,t,a,r,o)):(e=Hr(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&o)){var s=a.memoizedProps;if(n=n.compare,n=n!==null?n:Kn,n(s,r)&&e.ref===t.ref)return tt(e,t,o)}return t.flags|=1,e=yt(a,r),e.ref=t.ref,e.return=t,t.child=e}function $c(e,t,n,r,o){if(e!==null){var a=e.memoizedProps;if(Kn(a,r)&&e.ref===t.ref)if(ke=!1,t.pendingProps=r=a,(e.lanes&o)!==0)e.flags&131072&&(ke=!0);else return t.lanes=e.lanes,tt(e,t,o)}return Va(e,t,n,r,o)}function Yc(e,t,n){var r=t.pendingProps,o=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},z(en,xe),xe|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,z(en,xe),xe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,z(en,xe),xe|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,z(en,xe),xe|=r;return he(e,t,o,n),t.child}function Qc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Va(e,t,n,r,o){var a=we(n)?jt:pe.current;return a=cn(t,a),an(t,o),n=Ls(e,t,n,r,a,o),r=Os(),e!==null&&!ke?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,tt(e,t,o)):(B&&r&&xs(t),t.flags|=1,he(e,t,n,o),t.child)}function Hi(e,t,n,r,o){if(we(n)){var a=!0;ro(t)}else a=!1;if(an(t,o),t.stateNode===null)qr(e,t),Hc(t,n,r),Ba(t,n,r,o),r=!0;else if(e===null){var s=t.stateNode,c=t.memoizedProps;s.props=c;var l=s.context,d=n.contextType;typeof d=="object"&&d!==null?d=De(d):(d=we(n)?jt:pe.current,d=cn(t,d));var m=n.getDerivedStateFromProps,g=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function";g||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==r||l!==d)&&Ui(t,s,r,d),at=!1;var f=t.memoizedState;s.state=f,lo(t,r,s,o),l=t.memoizedState,c!==r||f!==l||be.current||at?(typeof m=="function"&&(Fa(t,n,m,r),l=t.memoizedState),(c=at||zi(t,n,c,r,f,l,d))?(g||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),s.props=r,s.state=l,s.context=d,r=c):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,Pc(e,t),c=t.memoizedProps,d=t.type===t.elementType?c:Me(t.type,c),s.props=d,g=t.pendingProps,f=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=De(l):(l=we(n)?jt:pe.current,l=cn(t,l));var k=n.getDerivedStateFromProps;(m=typeof k=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==g||f!==l)&&Ui(t,s,r,l),at=!1,f=t.memoizedState,s.state=f,lo(t,r,s,o);var y=t.memoizedState;c!==g||f!==y||be.current||at?(typeof k=="function"&&(Fa(t,n,k,r),y=t.memoizedState),(d=at||zi(t,n,d,r,f,y,l)||!1)?(m||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,y,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,y,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=y),s.props=r,s.state=y,s.context=l,r=d):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return Ga(e,t,n,r,a,o)}function Ga(e,t,n,r,o,a){Qc(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return o&&Ri(t,n,!1),tt(e,t,a);r=t.stateNode,Ep.current=t;var c=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=dn(t,e.child,null,a),t.child=dn(t,null,c,a)):he(e,t,c,a),t.memoizedState=r.state,o&&Ri(t,n,!0),t.child}function Jc(e){var t=e.stateNode;t.pendingContext?Ni(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ni(e,t.context,!1),Rs(e,t.containerInfo)}function Wi(e,t,n,r,o){return un(),Ps(o),t.flags|=256,he(e,t,n,r),t.child}var Ha={dehydrated:null,treeContext:null,retryLane:0};function Wa(e){return{baseLanes:e,cachePool:null,transitions:null}}function Zc(e,t,n){var r=t.pendingProps,o=q.current,a=!1,s=(t.flags&128)!==0,c;if((c=s)||(c=e!==null&&e.memoizedState===null?!1:(o&2)!==0),c?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),z(q,o&1),e===null)return za(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=r.children,e=r.fallback,a?(r=t.mode,a=t.child,s={mode:"hidden",children:s},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=No(s,r,0,null),e=It(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Wa(n),t.memoizedState=Ha,e):zs(t,s));if(o=e.memoizedState,o!==null&&(c=o.dehydrated,c!==null))return Np(e,t,s,r,c,o,n);if(a){a=r.fallback,s=t.mode,o=e.child,c=o.sibling;var l={mode:"hidden",children:r.children};return!(s&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=yt(o,l),r.subtreeFlags=o.subtreeFlags&14680064),c!==null?a=yt(c,a):(a=It(a,s,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,s=e.child.memoizedState,s=s===null?Wa(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~n,t.memoizedState=Ha,r}return a=e.child,e=a.sibling,r=yt(a,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function zs(e,t){return t=No({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ar(e,t,n,r){return r!==null&&Ps(r),dn(t,e.child,null,n),e=zs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Np(e,t,n,r,o,a,s){if(n)return t.flags&256?(t.flags&=-257,r=aa(Error(v(422))),Ar(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,o=t.mode,r=No({mode:"visible",children:r.children},o,0,null),a=It(a,o,s,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,t.mode&1&&dn(t,e.child,null,s),t.child.memoizedState=Wa(s),t.memoizedState=Ha,a);if(!(t.mode&1))return Ar(e,t,s,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;return r=c,a=Error(v(419)),r=aa(a,r,void 0),Ar(e,t,s,r)}if(c=(s&e.childLanes)!==0,ke||c){if(r=ee,r!==null){switch(s&-s){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|s)?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,et(e,o),Fe(r,e,o,-1))}return Gs(),r=aa(Error(v(421))),Ar(e,t,s,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=qp.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,Se=ht(o.nextSibling),Pe=t,B=!0,ze=null,e!==null&&(Ne[Re++]=Ye,Ne[Re++]=Qe,Ne[Re++]=Dt,Ye=e.id,Qe=e.overflow,Dt=t),t=zs(t,r.children),t.flags|=4096,t)}function Ki(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ua(e.return,t,n)}function sa(e,t,n,r,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=o)}function Xc(e,t,n){var r=t.pendingProps,o=r.revealOrder,a=r.tail;if(he(e,t,r.children,n),r=q.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ki(e,n,t);else if(e.tag===19)Ki(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(z(q,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&co(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),sa(t,!1,o,n,a);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&co(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}sa(t,!0,n,null,a);break;case"together":sa(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function qr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function tt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ot|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(v(153));if(t.child!==null){for(e=t.child,n=yt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=yt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Rp(e,t,n){switch(t.tag){case 3:Jc(t),un();break;case 5:Cc(t);break;case 1:we(t.type)&&ro(t);break;case 4:Rs(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;z(so,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(z(q,q.current&1),t.flags|=128,null):n&t.child.childLanes?Zc(e,t,n):(z(q,q.current&1),e=tt(e,t,n),e!==null?e.sibling:null);z(q,q.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Xc(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),z(q,q.current),r)break;return null;case 22:case 23:return t.lanes=0,Yc(e,t,n)}return tt(e,t,n)}var eu,Ka,tu,nu;eu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ka=function(){};tu=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Nt(We.current);var a=null;switch(n){case"input":o=fa(e,o),r=fa(e,r),a=[];break;case"select":o=G({},o,{value:void 0}),r=G({},r,{value:void 0}),a=[];break;case"textarea":o=ka(e,o),r=ka(e,r),a=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=to)}wa(n,r);var s;n=null;for(d in o)if(!r.hasOwnProperty(d)&&o.hasOwnProperty(d)&&o[d]!=null)if(d==="style"){var c=o[d];for(s in c)c.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Fn.hasOwnProperty(d)?a||(a=[]):(a=a||[]).push(d,null));for(d in r){var l=r[d];if(c=o!=null?o[d]:void 0,r.hasOwnProperty(d)&&l!==c&&(l!=null||c!=null))if(d==="style")if(c){for(s in c)!c.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&c[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(a||(a=[]),a.push(d,n)),n=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,c=c?c.__html:void 0,l!=null&&c!==l&&(a=a||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(a=a||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Fn.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&U("scroll",e),a||c===l||(a=[])):(a=a||[]).push(d,l))}n&&(a=a||[]).push("style",n);var d=a;(t.updateQueue=d)&&(t.flags|=4)}};nu=function(e,t,n,r){n!==r&&(t.flags|=4)};function Cn(e,t){if(!B)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ce(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Ip(e,t,n){var r=t.pendingProps;switch(Ss(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ce(t),null;case 1:return we(t.type)&&no(),ce(t),null;case 3:return r=t.stateNode,pn(),F(be),F(pe),js(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Pr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ze!==null&&(ts(ze),ze=null))),Ka(e,t),ce(t),null;case 5:Is(t);var o=Nt(Zn.current);if(n=t.type,e!==null&&t.stateNode!=null)tu(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(v(166));return ce(t),null}if(e=Nt(We.current),Pr(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Ge]=t,r[Qn]=a,e=(t.mode&1)!==0,n){case"dialog":U("cancel",r),U("close",r);break;case"iframe":case"object":case"embed":U("load",r);break;case"video":case"audio":for(o=0;o<Rn.length;o++)U(Rn[o],r);break;case"source":U("error",r);break;case"img":case"image":case"link":U("error",r),U("load",r);break;case"details":U("toggle",r);break;case"input":ni(r,a),U("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},U("invalid",r);break;case"textarea":oi(r,a),U("invalid",r)}wa(n,a),o=null;for(var s in a)if(a.hasOwnProperty(s)){var c=a[s];s==="children"?typeof c=="string"?r.textContent!==c&&(a.suppressHydrationWarning!==!0&&Sr(r.textContent,c,e),o=["children",c]):typeof c=="number"&&r.textContent!==""+c&&(a.suppressHydrationWarning!==!0&&Sr(r.textContent,c,e),o=["children",""+c]):Fn.hasOwnProperty(s)&&c!=null&&s==="onScroll"&&U("scroll",r)}switch(n){case"input":fr(r),ri(r,a,!0);break;case"textarea":fr(r),ai(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=to)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Rl(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[Ge]=t,e[Qn]=r,eu(e,t,!1,!1),t.stateNode=e;e:{switch(s=va(n,r),n){case"dialog":U("cancel",e),U("close",e),o=r;break;case"iframe":case"object":case"embed":U("load",e),o=r;break;case"video":case"audio":for(o=0;o<Rn.length;o++)U(Rn[o],e);o=r;break;case"source":U("error",e),o=r;break;case"img":case"image":case"link":U("error",e),U("load",e),o=r;break;case"details":U("toggle",e),o=r;break;case"input":ni(e,r),o=fa(e,r),U("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=G({},r,{value:void 0}),U("invalid",e);break;case"textarea":oi(e,r),o=ka(e,r),U("invalid",e);break;default:o=r}wa(n,o),c=o;for(a in c)if(c.hasOwnProperty(a)){var l=c[a];a==="style"?Dl(e,l):a==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Il(e,l)):a==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Bn(e,l):typeof l=="number"&&Bn(e,""+l):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Fn.hasOwnProperty(a)?l!=null&&a==="onScroll"&&U("scroll",e):l!=null&&ls(e,a,l,s))}switch(n){case"input":fr(e),ri(e,r,!1);break;case"textarea":fr(e),ai(e);break;case"option":r.value!=null&&e.setAttribute("value",""+kt(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?tn(e,!!r.multiple,a,!1):r.defaultValue!=null&&tn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=to)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ce(t),null;case 6:if(e&&t.stateNode!=null)nu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(v(166));if(n=Nt(Zn.current),Nt(We.current),Pr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ge]=t,(a=r.nodeValue!==n)&&(e=Pe,e!==null))switch(e.tag){case 3:Sr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Sr(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ge]=t,t.stateNode=r}return ce(t),null;case 13:if(F(q),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(B&&Se!==null&&t.mode&1&&!(t.flags&128))wc(),un(),t.flags|=98560,a=!1;else if(a=Pr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(v(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(v(317));a[Ge]=t}else un(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ce(t),a=!1}else ze!==null&&(ts(ze),ze=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||q.current&1?J===0&&(J=3):Gs())),t.updateQueue!==null&&(t.flags|=4),ce(t),null);case 4:return pn(),Ka(e,t),e===null&&$n(t.stateNode.containerInfo),ce(t),null;case 10:return Ts(t.type._context),ce(t),null;case 17:return we(t.type)&&no(),ce(t),null;case 19:if(F(q),a=t.memoizedState,a===null)return ce(t),null;if(r=(t.flags&128)!==0,s=a.rendering,s===null)if(r)Cn(a,!1);else{if(J!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=co(e),s!==null){for(t.flags|=128,Cn(a,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return z(q,q.current&1|2),t.child}e=e.sibling}a.tail!==null&&$()>mn&&(t.flags|=128,r=!0,Cn(a,!1),t.lanes=4194304)}else{if(!r)if(e=co(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Cn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!B)return ce(t),null}else 2*$()-a.renderingStartTime>mn&&n!==1073741824&&(t.flags|=128,r=!0,Cn(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(n=a.last,n!==null?n.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=$(),t.sibling=null,n=q.current,z(q,r?n&1|2:n&1),t):(ce(t),null);case 22:case 23:return Vs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?xe&1073741824&&(ce(t),t.subtreeFlags&6&&(t.flags|=8192)):ce(t),null;case 24:return null;case 25:return null}throw Error(v(156,t.tag))}function jp(e,t){switch(Ss(t),t.tag){case 1:return we(t.type)&&no(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return pn(),F(be),F(pe),js(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Is(t),null;case 13:if(F(q),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(v(340));un()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return F(q),null;case 4:return pn(),null;case 10:return Ts(t.type._context),null;case 22:case 23:return Vs(),null;case 24:return null;default:return null}}var Tr=!1,de=!1,Dp=typeof WeakSet=="function"?WeakSet:Set,N=null;function Xt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){W(e,t,r)}else n.current=null}function $a(e,t,n){try{n()}catch(r){W(e,t,r)}}var $i=!1;function Lp(e,t){if(Ia=Zr,e=ic(),vs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var s=0,c=-1,l=-1,d=0,m=0,g=e,f=null;t:for(;;){for(var k;g!==n||o!==0&&g.nodeType!==3||(c=s+o),g!==a||r!==0&&g.nodeType!==3||(l=s+r),g.nodeType===3&&(s+=g.nodeValue.length),(k=g.firstChild)!==null;)f=g,g=k;for(;;){if(g===e)break t;if(f===n&&++d===o&&(c=s),f===a&&++m===r&&(l=s),(k=g.nextSibling)!==null)break;g=f,f=g.parentNode}g=k}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(ja={focusedElem:e,selectionRange:n},Zr=!1,N=t;N!==null;)if(t=N,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,N=e;else for(;N!==null;){t=N;try{var y=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var b=y.memoizedProps,P=y.memoizedState,p=t.stateNode,u=p.getSnapshotBeforeUpdate(t.elementType===t.type?b:Me(t.type,b),P);p.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(w){W(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,N=e;break}N=t.return}return y=$i,$i=!1,y}function _n(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&$a(t,n,a)}o=o.next}while(o!==r)}}function To(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ya(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function ru(e){var t=e.alternate;t!==null&&(e.alternate=null,ru(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ge],delete t[Qn],delete t[Oa],delete t[gp],delete t[yp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ou(e){return e.tag===5||e.tag===3||e.tag===4}function Yi(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ou(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qa(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=to));else if(r!==4&&(e=e.child,e!==null))for(Qa(e,t,n),e=e.sibling;e!==null;)Qa(e,t,n),e=e.sibling}function Ja(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ja(e,t,n),e=e.sibling;e!==null;)Ja(e,t,n),e=e.sibling}var te=null,_e=!1;function rt(e,t,n){for(n=n.child;n!==null;)au(e,t,n),n=n.sibling}function au(e,t,n){if(He&&typeof He.onCommitFiberUnmount=="function")try{He.onCommitFiberUnmount(bo,n)}catch{}switch(n.tag){case 5:de||Xt(n,t);case 6:var r=te,o=_e;te=null,rt(e,t,n),te=r,_e=o,te!==null&&(_e?(e=te,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):te.removeChild(n.stateNode));break;case 18:te!==null&&(_e?(e=te,n=n.stateNode,e.nodeType===8?Xo(e.parentNode,n):e.nodeType===1&&Xo(e,n),Hn(e)):Xo(te,n.stateNode));break;case 4:r=te,o=_e,te=n.stateNode.containerInfo,_e=!0,rt(e,t,n),te=r,_e=o;break;case 0:case 11:case 14:case 15:if(!de&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var a=o,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&$a(n,t,s),o=o.next}while(o!==r)}rt(e,t,n);break;case 1:if(!de&&(Xt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(c){W(n,t,c)}rt(e,t,n);break;case 21:rt(e,t,n);break;case 22:n.mode&1?(de=(r=de)||n.memoizedState!==null,rt(e,t,n),de=r):rt(e,t,n);break;default:rt(e,t,n)}}function Qi(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Dp),t.forEach(function(r){var o=Vp.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Oe(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var a=e,s=t,c=s;e:for(;c!==null;){switch(c.tag){case 5:te=c.stateNode,_e=!1;break e;case 3:te=c.stateNode.containerInfo,_e=!0;break e;case 4:te=c.stateNode.containerInfo,_e=!0;break e}c=c.return}if(te===null)throw Error(v(160));au(a,s,o),te=null,_e=!1;var l=o.alternate;l!==null&&(l.return=null),o.return=null}catch(d){W(o,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)su(t,e),t=t.sibling}function su(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Oe(t,e),qe(e),r&4){try{_n(3,e,e.return),To(3,e)}catch(b){W(e,e.return,b)}try{_n(5,e,e.return)}catch(b){W(e,e.return,b)}}break;case 1:Oe(t,e),qe(e),r&512&&n!==null&&Xt(n,n.return);break;case 5:if(Oe(t,e),qe(e),r&512&&n!==null&&Xt(n,n.return),e.flags&32){var o=e.stateNode;try{Bn(o,"")}catch(b){W(e,e.return,b)}}if(r&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,s=n!==null?n.memoizedProps:a,c=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{c==="input"&&a.type==="radio"&&a.name!=null&&El(o,a),va(c,s);var d=va(c,a);for(s=0;s<l.length;s+=2){var m=l[s],g=l[s+1];m==="style"?Dl(o,g):m==="dangerouslySetInnerHTML"?Il(o,g):m==="children"?Bn(o,g):ls(o,m,g,d)}switch(c){case"input":ga(o,a);break;case"textarea":Nl(o,a);break;case"select":var f=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var k=a.value;k!=null?tn(o,!!a.multiple,k,!1):f!==!!a.multiple&&(a.defaultValue!=null?tn(o,!!a.multiple,a.defaultValue,!0):tn(o,!!a.multiple,a.multiple?[]:"",!1))}o[Qn]=a}catch(b){W(e,e.return,b)}}break;case 6:if(Oe(t,e),qe(e),r&4){if(e.stateNode===null)throw Error(v(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(b){W(e,e.return,b)}}break;case 3:if(Oe(t,e),qe(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Hn(t.containerInfo)}catch(b){W(e,e.return,b)}break;case 4:Oe(t,e),qe(e);break;case 13:Oe(t,e),qe(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Bs=$())),r&4&&Qi(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(de=(d=de)||m,Oe(t,e),de=d):Oe(t,e),qe(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!m&&e.mode&1)for(N=e,m=e.child;m!==null;){for(g=N=m;N!==null;){switch(f=N,k=f.child,f.tag){case 0:case 11:case 14:case 15:_n(4,f,f.return);break;case 1:Xt(f,f.return);var y=f.stateNode;if(typeof y.componentWillUnmount=="function"){r=f,n=f.return;try{t=r,y.props=t.memoizedProps,y.state=t.memoizedState,y.componentWillUnmount()}catch(b){W(r,n,b)}}break;case 5:Xt(f,f.return);break;case 22:if(f.memoizedState!==null){Zi(g);continue}}k!==null?(k.return=f,N=k):Zi(g)}m=m.sibling}e:for(m=null,g=e;;){if(g.tag===5){if(m===null){m=g;try{o=g.stateNode,d?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(c=g.stateNode,l=g.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,c.style.display=jl("display",s))}catch(b){W(e,e.return,b)}}}else if(g.tag===6){if(m===null)try{g.stateNode.nodeValue=d?"":g.memoizedProps}catch(b){W(e,e.return,b)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;m===g&&(m=null),g=g.return}m===g&&(m=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:Oe(t,e),qe(e),r&4&&Qi(e);break;case 21:break;default:Oe(t,e),qe(e)}}function qe(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ou(n)){var r=n;break e}n=n.return}throw Error(v(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Bn(o,""),r.flags&=-33);var a=Yi(e);Ja(e,a,o);break;case 3:case 4:var s=r.stateNode.containerInfo,c=Yi(e);Qa(e,c,s);break;default:throw Error(v(161))}}catch(l){W(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Op(e,t,n){N=e,iu(e)}function iu(e,t,n){for(var r=(e.mode&1)!==0;N!==null;){var o=N,a=o.child;if(o.tag===22&&r){var s=o.memoizedState!==null||Tr;if(!s){var c=o.alternate,l=c!==null&&c.memoizedState!==null||de;c=Tr;var d=de;if(Tr=s,(de=l)&&!d)for(N=o;N!==null;)s=N,l=s.child,s.tag===22&&s.memoizedState!==null?Xi(o):l!==null?(l.return=s,N=l):Xi(o);for(;a!==null;)N=a,iu(a),a=a.sibling;N=o,Tr=c,de=d}Ji(e)}else o.subtreeFlags&8772&&a!==null?(a.return=o,N=a):Ji(e)}}function Ji(e){for(;N!==null;){var t=N;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:de||To(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!de)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Me(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Oi(t,a,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Oi(t,s,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var m=d.memoizedState;if(m!==null){var g=m.dehydrated;g!==null&&Hn(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}de||t.flags&512&&Ya(t)}catch(f){W(t,t.return,f)}}if(t===e){N=null;break}if(n=t.sibling,n!==null){n.return=t.return,N=n;break}N=t.return}}function Zi(e){for(;N!==null;){var t=N;if(t===e){N=null;break}var n=t.sibling;if(n!==null){n.return=t.return,N=n;break}N=t.return}}function Xi(e){for(;N!==null;){var t=N;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{To(4,t)}catch(l){W(t,n,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(l){W(t,o,l)}}var a=t.return;try{Ya(t)}catch(l){W(t,a,l)}break;case 5:var s=t.return;try{Ya(t)}catch(l){W(t,s,l)}}}catch(l){W(t,t.return,l)}if(t===e){N=null;break}var c=t.sibling;if(c!==null){c.return=t.return,N=c;break}N=t.return}}var Mp=Math.ceil,ho=nt.ReactCurrentDispatcher,Us=nt.ReactCurrentOwner,je=nt.ReactCurrentBatchConfig,O=0,ee=null,Y=null,re=0,xe=0,en=vt(0),J=0,nr=null,Ot=0,Eo=0,Fs=0,zn=null,ye=null,Bs=0,mn=1/0,Ke=null,mo=!1,Za=null,ft=null,Er=!1,ct=null,fo=0,Un=0,Xa=null,Vr=-1,Gr=0;function me(){return O&6?$():Vr!==-1?Vr:Vr=$()}function gt(e){return e.mode&1?O&2&&re!==0?re&-re:bp.transition!==null?(Gr===0&&(Gr=Hl()),Gr):(e=_,e!==0||(e=window.event,e=e===void 0?16:Zl(e.type)),e):1}function Fe(e,t,n,r){if(50<Un)throw Un=0,Xa=null,Error(v(185));ir(e,n,r),(!(O&2)||e!==ee)&&(e===ee&&(!(O&2)&&(Eo|=n),J===4&&it(e,re)),ve(e,r),n===1&&O===0&&!(t.mode&1)&&(mn=$()+500,Po&&xt()))}function ve(e,t){var n=e.callbackNode;bd(e,t);var r=Jr(e,e===ee?re:0);if(r===0)n!==null&&li(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&li(n),t===1)e.tag===0?kp(el.bind(null,e)):yc(el.bind(null,e)),mp(function(){!(O&6)&&xt()}),n=null;else{switch(Wl(r)){case 1:n=hs;break;case 4:n=Vl;break;case 16:n=Qr;break;case 536870912:n=Gl;break;default:n=Qr}n=fu(n,lu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function lu(e,t){if(Vr=-1,Gr=0,O&6)throw Error(v(327));var n=e.callbackNode;if(sn()&&e.callbackNode!==n)return null;var r=Jr(e,e===ee?re:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=go(e,r);else{t=r;var o=O;O|=2;var a=uu();(ee!==e||re!==t)&&(Ke=null,mn=$()+500,Rt(e,t));do try{Up();break}catch(c){cu(e,c)}while(!0);As(),ho.current=a,O=o,Y!==null?t=0:(ee=null,re=0,t=J)}if(t!==0){if(t===2&&(o=Aa(e),o!==0&&(r=o,t=es(e,o))),t===1)throw n=nr,Rt(e,0),it(e,r),ve(e,$()),n;if(t===6)it(e,r);else{if(o=e.current.alternate,!(r&30)&&!_p(o)&&(t=go(e,r),t===2&&(a=Aa(e),a!==0&&(r=a,t=es(e,a))),t===1))throw n=nr,Rt(e,0),it(e,r),ve(e,$()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(v(345));case 2:At(e,ye,Ke);break;case 3:if(it(e,r),(r&130023424)===r&&(t=Bs+500-$(),10<t)){if(Jr(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){me(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=La(At.bind(null,e,ye,Ke),t);break}At(e,ye,Ke);break;case 4:if(it(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var s=31-Ue(r);a=1<<s,s=t[s],s>o&&(o=s),r&=~a}if(r=o,r=$()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Mp(r/1960))-r,10<r){e.timeoutHandle=La(At.bind(null,e,ye,Ke),r);break}At(e,ye,Ke);break;case 5:At(e,ye,Ke);break;default:throw Error(v(329))}}}return ve(e,$()),e.callbackNode===n?lu.bind(null,e):null}function es(e,t){var n=zn;return e.current.memoizedState.isDehydrated&&(Rt(e,t).flags|=256),e=go(e,t),e!==2&&(t=ye,ye=n,t!==null&&ts(t)),e}function ts(e){ye===null?ye=e:ye.push.apply(ye,e)}function _p(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],a=o.getSnapshot;o=o.value;try{if(!Be(a(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function it(e,t){for(t&=~Fs,t&=~Eo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ue(t),r=1<<n;e[n]=-1,t&=~r}}function el(e){if(O&6)throw Error(v(327));sn();var t=Jr(e,0);if(!(t&1))return ve(e,$()),null;var n=go(e,t);if(e.tag!==0&&n===2){var r=Aa(e);r!==0&&(t=r,n=es(e,r))}if(n===1)throw n=nr,Rt(e,0),it(e,t),ve(e,$()),n;if(n===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,At(e,ye,Ke),ve(e,$()),null}function qs(e,t){var n=O;O|=1;try{return e(t)}finally{O=n,O===0&&(mn=$()+500,Po&&xt())}}function Mt(e){ct!==null&&ct.tag===0&&!(O&6)&&sn();var t=O;O|=1;var n=je.transition,r=_;try{if(je.transition=null,_=1,e)return e()}finally{_=r,je.transition=n,O=t,!(O&6)&&xt()}}function Vs(){xe=en.current,F(en)}function Rt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,hp(n)),Y!==null)for(n=Y.return;n!==null;){var r=n;switch(Ss(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&no();break;case 3:pn(),F(be),F(pe),js();break;case 5:Is(r);break;case 4:pn();break;case 13:F(q);break;case 19:F(q);break;case 10:Ts(r.type._context);break;case 22:case 23:Vs()}n=n.return}if(ee=e,Y=e=yt(e.current,null),re=xe=t,J=0,nr=null,Fs=Eo=Ot=0,ye=zn=null,Et!==null){for(t=0;t<Et.length;t++)if(n=Et[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,a=n.pending;if(a!==null){var s=a.next;a.next=o,r.next=s}n.pending=r}Et=null}return e}function cu(e,t){do{var n=Y;try{if(As(),Fr.current=po,uo){for(var r=V.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}uo=!1}if(Lt=0,X=Q=V=null,Mn=!1,Xn=0,Us.current=null,n===null||n.return===null){J=1,nr=t,Y=null;break}e:{var a=e,s=n.return,c=n,l=t;if(t=re,c.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,m=c,g=m.tag;if(!(m.mode&1)&&(g===0||g===11||g===15)){var f=m.alternate;f?(m.updateQueue=f.updateQueue,m.memoizedState=f.memoizedState,m.lanes=f.lanes):(m.updateQueue=null,m.memoizedState=null)}var k=Bi(s);if(k!==null){k.flags&=-257,qi(k,s,c,a,t),k.mode&1&&Fi(a,d,t),t=k,l=d;var y=t.updateQueue;if(y===null){var b=new Set;b.add(l),t.updateQueue=b}else y.add(l);break e}else{if(!(t&1)){Fi(a,d,t),Gs();break e}l=Error(v(426))}}else if(B&&c.mode&1){var P=Bi(s);if(P!==null){!(P.flags&65536)&&(P.flags|=256),qi(P,s,c,a,t),Ps(hn(l,c));break e}}a=l=hn(l,c),J!==4&&(J=2),zn===null?zn=[a]:zn.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var p=Wc(a,l,t);Li(a,p);break e;case 1:c=l;var u=a.type,h=a.stateNode;if(!(a.flags&128)&&(typeof u.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(ft===null||!ft.has(h)))){a.flags|=65536,t&=-t,a.lanes|=t;var w=Kc(a,c,t);Li(a,w);break e}}a=a.return}while(a!==null)}pu(n)}catch(x){t=x,Y===n&&n!==null&&(Y=n=n.return);continue}break}while(!0)}function uu(){var e=ho.current;return ho.current=po,e===null?po:e}function Gs(){(J===0||J===3||J===2)&&(J=4),ee===null||!(Ot&268435455)&&!(Eo&268435455)||it(ee,re)}function go(e,t){var n=O;O|=2;var r=uu();(ee!==e||re!==t)&&(Ke=null,Rt(e,t));do try{zp();break}catch(o){cu(e,o)}while(!0);if(As(),O=n,ho.current=r,Y!==null)throw Error(v(261));return ee=null,re=0,J}function zp(){for(;Y!==null;)du(Y)}function Up(){for(;Y!==null&&!ud();)du(Y)}function du(e){var t=mu(e.alternate,e,xe);e.memoizedProps=e.pendingProps,t===null?pu(e):Y=t,Us.current=null}function pu(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=jp(n,t),n!==null){n.flags&=32767,Y=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{J=6,Y=null;return}}else if(n=Ip(n,t,xe),n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);J===0&&(J=5)}function At(e,t,n){var r=_,o=je.transition;try{je.transition=null,_=1,Fp(e,t,n,r)}finally{je.transition=o,_=r}return null}function Fp(e,t,n,r){do sn();while(ct!==null);if(O&6)throw Error(v(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(wd(e,a),e===ee&&(Y=ee=null,re=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Er||(Er=!0,fu(Qr,function(){return sn(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=je.transition,je.transition=null;var s=_;_=1;var c=O;O|=4,Us.current=null,Lp(e,n),su(n,e),sp(ja),Zr=!!Ia,ja=Ia=null,e.current=n,Op(n),dd(),O=c,_=s,je.transition=a}else e.current=n;if(Er&&(Er=!1,ct=e,fo=o),a=e.pendingLanes,a===0&&(ft=null),md(n.stateNode),ve(e,$()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(mo)throw mo=!1,e=Za,Za=null,e;return fo&1&&e.tag!==0&&sn(),a=e.pendingLanes,a&1?e===Xa?Un++:(Un=0,Xa=e):Un=0,xt(),null}function sn(){if(ct!==null){var e=Wl(fo),t=je.transition,n=_;try{if(je.transition=null,_=16>e?16:e,ct===null)var r=!1;else{if(e=ct,ct=null,fo=0,O&6)throw Error(v(331));var o=O;for(O|=4,N=e.current;N!==null;){var a=N,s=a.child;if(N.flags&16){var c=a.deletions;if(c!==null){for(var l=0;l<c.length;l++){var d=c[l];for(N=d;N!==null;){var m=N;switch(m.tag){case 0:case 11:case 15:_n(8,m,a)}var g=m.child;if(g!==null)g.return=m,N=g;else for(;N!==null;){m=N;var f=m.sibling,k=m.return;if(ru(m),m===d){N=null;break}if(f!==null){f.return=k,N=f;break}N=k}}}var y=a.alternate;if(y!==null){var b=y.child;if(b!==null){y.child=null;do{var P=b.sibling;b.sibling=null,b=P}while(b!==null)}}N=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,N=s;else e:for(;N!==null;){if(a=N,a.flags&2048)switch(a.tag){case 0:case 11:case 15:_n(9,a,a.return)}var p=a.sibling;if(p!==null){p.return=a.return,N=p;break e}N=a.return}}var u=e.current;for(N=u;N!==null;){s=N;var h=s.child;if(s.subtreeFlags&2064&&h!==null)h.return=s,N=h;else e:for(s=u;N!==null;){if(c=N,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:To(9,c)}}catch(x){W(c,c.return,x)}if(c===s){N=null;break e}var w=c.sibling;if(w!==null){w.return=c.return,N=w;break e}N=c.return}}if(O=o,xt(),He&&typeof He.onPostCommitFiberRoot=="function")try{He.onPostCommitFiberRoot(bo,e)}catch{}r=!0}return r}finally{_=n,je.transition=t}}return!1}function tl(e,t,n){t=hn(n,t),t=Wc(e,t,1),e=mt(e,t,1),t=me(),e!==null&&(ir(e,1,t),ve(e,t))}function W(e,t,n){if(e.tag===3)tl(e,e,n);else for(;t!==null;){if(t.tag===3){tl(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ft===null||!ft.has(r))){e=hn(n,e),e=Kc(t,e,1),t=mt(t,e,1),e=me(),t!==null&&(ir(t,1,e),ve(t,e));break}}t=t.return}}function Bp(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=me(),e.pingedLanes|=e.suspendedLanes&n,ee===e&&(re&n)===n&&(J===4||J===3&&(re&130023424)===re&&500>$()-Bs?Rt(e,0):Fs|=n),ve(e,t)}function hu(e,t){t===0&&(e.mode&1?(t=kr,kr<<=1,!(kr&130023424)&&(kr=4194304)):t=1);var n=me();e=et(e,t),e!==null&&(ir(e,t,n),ve(e,n))}function qp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hu(e,n)}function Vp(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(v(314))}r!==null&&r.delete(t),hu(e,n)}var mu;mu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||be.current)ke=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ke=!1,Rp(e,t,n);ke=!!(e.flags&131072)}else ke=!1,B&&t.flags&1048576&&kc(t,ao,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;qr(e,t),e=t.pendingProps;var o=cn(t,pe.current);an(t,n),o=Ls(null,t,r,e,o,n);var a=Os();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,we(r)?(a=!0,ro(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ns(t),o.updater=Ao,t.stateNode=o,o._reactInternals=t,Ba(t,r,e,n),t=Ga(null,t,r,!0,a,n)):(t.tag=0,B&&a&&xs(t),he(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(qr(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Hp(r),e=Me(r,e),o){case 0:t=Va(null,t,r,e,n);break e;case 1:t=Hi(null,t,r,e,n);break e;case 11:t=Vi(null,t,r,e,n);break e;case 14:t=Gi(null,t,r,Me(r.type,e),n);break e}throw Error(v(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Me(r,o),Va(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Me(r,o),Hi(e,t,r,o,n);case 3:e:{if(Jc(t),e===null)throw Error(v(387));r=t.pendingProps,a=t.memoizedState,o=a.element,Pc(e,t),lo(t,r,null,n);var s=t.memoizedState;if(r=s.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=hn(Error(v(423)),t),t=Wi(e,t,r,n,o);break e}else if(r!==o){o=hn(Error(v(424)),t),t=Wi(e,t,r,n,o);break e}else for(Se=ht(t.stateNode.containerInfo.firstChild),Pe=t,B=!0,ze=null,n=xc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(un(),r===o){t=tt(e,t,n);break e}he(e,t,r,n)}t=t.child}return t;case 5:return Cc(t),e===null&&za(t),r=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,s=o.children,Da(r,o)?s=null:a!==null&&Da(r,a)&&(t.flags|=32),Qc(e,t),he(e,t,s,n),t.child;case 6:return e===null&&za(t),null;case 13:return Zc(e,t,n);case 4:return Rs(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=dn(t,null,r,n):he(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Me(r,o),Vi(e,t,r,o,n);case 7:return he(e,t,t.pendingProps,n),t.child;case 8:return he(e,t,t.pendingProps.children,n),t.child;case 12:return he(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,a=t.memoizedProps,s=o.value,z(so,r._currentValue),r._currentValue=s,a!==null)if(Be(a.value,s)){if(a.children===o.children&&!be.current){t=tt(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var c=a.dependencies;if(c!==null){s=a.child;for(var l=c.firstContext;l!==null;){if(l.context===r){if(a.tag===1){l=Je(-1,n&-n),l.tag=2;var d=a.updateQueue;if(d!==null){d=d.shared;var m=d.pending;m===null?l.next=l:(l.next=m.next,m.next=l),d.pending=l}}a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),Ua(a.return,n,t),c.lanes|=n;break}l=l.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(v(341));s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Ua(s,n,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}he(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,an(t,n),o=De(o),r=r(o),t.flags|=1,he(e,t,r,n),t.child;case 14:return r=t.type,o=Me(r,t.pendingProps),o=Me(r.type,o),Gi(e,t,r,o,n);case 15:return $c(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Me(r,o),qr(e,t),t.tag=1,we(r)?(e=!0,ro(t)):e=!1,an(t,n),Hc(t,r,o),Ba(t,r,o,n),Ga(null,t,r,!0,e,n);case 19:return Xc(e,t,n);case 22:return Yc(e,t,n)}throw Error(v(156,t.tag))};function fu(e,t){return ql(e,t)}function Gp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ie(e,t,n,r){return new Gp(e,t,n,r)}function Hs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hp(e){if(typeof e=="function")return Hs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===us)return 11;if(e===ds)return 14}return 2}function yt(e,t){var n=e.alternate;return n===null?(n=Ie(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Hr(e,t,n,r,o,a){var s=2;if(r=e,typeof e=="function")Hs(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Gt:return It(n.children,o,a,t);case cs:s=8,o|=8;break;case da:return e=Ie(12,n,t,o|2),e.elementType=da,e.lanes=a,e;case pa:return e=Ie(13,n,t,o),e.elementType=pa,e.lanes=a,e;case ha:return e=Ie(19,n,t,o),e.elementType=ha,e.lanes=a,e;case Cl:return No(n,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Sl:s=10;break e;case Pl:s=9;break e;case us:s=11;break e;case ds:s=14;break e;case ot:s=16,r=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return t=Ie(s,n,t,o),t.elementType=e,t.type=r,t.lanes=a,t}function It(e,t,n,r){return e=Ie(7,e,r,t),e.lanes=n,e}function No(e,t,n,r){return e=Ie(22,e,r,t),e.elementType=Cl,e.lanes=n,e.stateNode={isHidden:!1},e}function ia(e,t,n){return e=Ie(6,e,null,t),e.lanes=n,e}function la(e,t,n){return t=Ie(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Wp(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qo(0),this.expirationTimes=qo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qo(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Ws(e,t,n,r,o,a,s,c,l){return e=new Wp(e,t,n,c,l),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Ie(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ns(a),e}function Kp(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Vt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function gu(e){if(!e)return bt;e=e._reactInternals;e:{if(zt(e)!==e||e.tag!==1)throw Error(v(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(we(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(v(171))}if(e.tag===1){var n=e.type;if(we(n))return gc(e,n,t)}return t}function yu(e,t,n,r,o,a,s,c,l){return e=Ws(n,r,!0,e,o,a,s,c,l),e.context=gu(null),n=e.current,r=me(),o=gt(n),a=Je(r,o),a.callback=t??null,mt(n,a,o),e.current.lanes=o,ir(e,o,r),ve(e,r),e}function Ro(e,t,n,r){var o=t.current,a=me(),s=gt(o);return n=gu(n),t.context===null?t.context=n:t.pendingContext=n,t=Je(a,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=mt(o,t,s),e!==null&&(Fe(e,o,s,a),Ur(e,o,s)),s}function yo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function nl(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ks(e,t){nl(e,t),(e=e.alternate)&&nl(e,t)}function $p(){return null}var ku=typeof reportError=="function"?reportError:function(e){console.error(e)};function $s(e){this._internalRoot=e}Io.prototype.render=$s.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(v(409));Ro(e,t,null,null)};Io.prototype.unmount=$s.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Mt(function(){Ro(null,e,null,null)}),t[Xe]=null}};function Io(e){this._internalRoot=e}Io.prototype.unstable_scheduleHydration=function(e){if(e){var t=Yl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<st.length&&t!==0&&t<st[n].priority;n++);st.splice(n,0,e),n===0&&Jl(e)}};function Ys(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function jo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function rl(){}function Yp(e,t,n,r,o){if(o){if(typeof r=="function"){var a=r;r=function(){var d=yo(s);a.call(d)}}var s=yu(t,r,e,0,null,!1,!1,"",rl);return e._reactRootContainer=s,e[Xe]=s.current,$n(e.nodeType===8?e.parentNode:e),Mt(),s}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var c=r;r=function(){var d=yo(l);c.call(d)}}var l=Ws(e,0,!1,null,null,!1,!1,"",rl);return e._reactRootContainer=l,e[Xe]=l.current,$n(e.nodeType===8?e.parentNode:e),Mt(function(){Ro(t,l,n,r)}),l}function Do(e,t,n,r,o){var a=n._reactRootContainer;if(a){var s=a;if(typeof o=="function"){var c=o;o=function(){var l=yo(s);c.call(l)}}Ro(t,s,e,o)}else s=Yp(n,t,e,o,r);return yo(s)}Kl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Nn(t.pendingLanes);n!==0&&(ms(t,n|1),ve(t,$()),!(O&6)&&(mn=$()+500,xt()))}break;case 13:Mt(function(){var r=et(e,1);if(r!==null){var o=me();Fe(r,e,1,o)}}),Ks(e,1)}};fs=function(e){if(e.tag===13){var t=et(e,134217728);if(t!==null){var n=me();Fe(t,e,134217728,n)}Ks(e,134217728)}};$l=function(e){if(e.tag===13){var t=gt(e),n=et(e,t);if(n!==null){var r=me();Fe(n,e,t,r)}Ks(e,t)}};Yl=function(){return _};Ql=function(e,t){var n=_;try{return _=e,t()}finally{_=n}};Sa=function(e,t,n){switch(t){case"input":if(ga(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=So(r);if(!o)throw Error(v(90));Tl(r),ga(r,o)}}}break;case"textarea":Nl(e,n);break;case"select":t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}};Ml=qs;_l=Mt;var Qp={usingClientEntryPoint:!1,Events:[cr,$t,So,Ll,Ol,qs]},An={findFiberByHostInstance:Tt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Jp={bundleType:An.bundleType,version:An.version,rendererPackageName:An.rendererPackageName,rendererConfig:An.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:nt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Fl(e),e===null?null:e.stateNode},findFiberByHostInstance:An.findFiberByHostInstance||$p,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nr.isDisabled&&Nr.supportsFiber)try{bo=Nr.inject(Jp),He=Nr}catch{}}Ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Qp;Ae.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ys(t))throw Error(v(200));return Kp(e,t,null,n)};Ae.createRoot=function(e,t){if(!Ys(e))throw Error(v(299));var n=!1,r="",o=ku;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Ws(e,1,!1,null,null,n,!1,r,o),e[Xe]=t.current,$n(e.nodeType===8?e.parentNode:e),new $s(t)};Ae.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=Fl(t),e=e===null?null:e.stateNode,e};Ae.flushSync=function(e){return Mt(e)};Ae.hydrate=function(e,t,n){if(!jo(t))throw Error(v(200));return Do(null,e,t,!0,n)};Ae.hydrateRoot=function(e,t,n){if(!Ys(e))throw Error(v(405));var r=n!=null&&n.hydratedSources||null,o=!1,a="",s=ku;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=yu(t,null,e,1,n??null,o,!1,a,s),e[Xe]=t.current,$n(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Io(t)};Ae.render=function(e,t,n){if(!jo(t))throw Error(v(200));return Do(null,e,t,!1,n)};Ae.unmountComponentAtNode=function(e){if(!jo(e))throw Error(v(40));return e._reactRootContainer?(Mt(function(){Do(null,null,e,!1,function(){e._reactRootContainer=null,e[Xe]=null})}),!0):!1};Ae.unstable_batchedUpdates=qs;Ae.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!jo(n))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return Do(e,t,n,!1,r)};Ae.version="18.3.1-next-f1338f8080-20240426";function bu(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bu)}catch(e){console.error(e)}}bu(),bl.exports=Ae;var Zp=bl.exports,wu,ol=Zp;wu=ol.createRoot,ol.hydrateRoot;const Xp={topic:"Kubernetes",slug:"kubernetes",documentedVersion:"Kubernetes 1.34 baseline, with version-skew examples from the 1.37 policy (December 2026 snapshot); Gateway API v1, autoscaling/v2, and CEL ValidatingAdmissionPolicy",generatedAt:"2026-12-19",authorNote:"Covers Kubernetes from a first local kind cluster to control-plane, networking, and node internals. Examples use kubectl, kind, Helm, Kustomize, the Gateway API, and standard YAML manifests. Managed cloud offerings and vendor consoles are named where they matter but not taught click by click."},eh=[{id:"basic",title:"Basic — Foundations",level:1,summary:"After this tier you can create a local cluster, deploy a workload, expose it with a Service, and pass it settings and storage.",assumes:"Comfort with a terminal and basic text editing. No prior container orchestration experience.",modules:[{id:"b1-what-is-kubernetes",title:"What Kubernetes Is and How It Fits Together",plainSummary:"Kubernetes runs your apps on many machines, keeps them alive, and moves them when a machine fails.",analogy:"Think of a hotel manager. Guests ask for a room, and the manager assigns rooms and fixes problems. The analogy stops at the request: in Kubernetes you write the desired state in a file, and controllers keep the cluster matching it.",estimatedMinutes:14,tags:["core","concepts","architecture"],explanation:[{type:"p",text:"Kubernetes is an open-source system for running containers on a cluster (a group of machines that act as one pool). A container is a sealed process with its own files and network. You tell Kubernetes what you want. It works out where and how to run it."},{type:"analogy",text:"A hotel manager assigns rooms and fixes problems without being told each step. The comparison stops at the request: here you write the goal in a file, and software loops keep reality aligned with it."},{type:"h",text:"The control loop"},{type:"p",text:"You describe the goal in a YAML file (plain text that names each field). You apply that file to the API server, which is the front door of the cluster. Controllers are small loops that compare the goal with reality. They create or delete objects until the two match."},{type:"p",text:"This is called declarative management. You do not script each step. You state the end result. If a Pod (the smallest unit Kubernetes runs, usually one container) dies, a controller starts a new one."},{type:"list",ordered:!1,items:["Control plane: runs the API server, the scheduler, the controllers, and etcd.","Worker nodes: run your Pods through the kubelet agent and a container runtime.","kubectl: the command-line tool that sends requests to the API server."]},{type:"h",text:"Your first cluster"},{type:"p",text:"A local cluster gives you a safe place to learn. kind runs a cluster inside Docker containers. minikube runs a single-node cluster with a virtual machine or a container driver. Both need Docker installed."},{type:"code",lang:"bash",caption:"Install kubectl and kind",linux:'curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl" && curl -LO https://kind.sigs.k8s.io/dl/latest/kind-linux-amd64 && sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl && sudo install -o root -g root -m 0755 kind-linux-amd64 /usr/local/bin/kind',windows:`winget install -e --id Docker.DockerDesktop
winget install -e --id Kubernetes.kubectl
winget install -e --id Kubernetes.kind`},{type:"code",lang:"bash",caption:"Create a local cluster and list its nodes",linux:`kind create cluster --name k8s-lab
kubectl get nodes`,windows:`kind create cluster --name k8s-lab
kubectl get nodes`},{type:"callout",variant:"warning",text:"A local kind cluster loses its state when you delete it. Treat it as a lab, not as storage."},{type:"h",text:"The five objects you meet first"},{type:"table",head:["Object","What it means"],rows:[["Pod","One or more containers that share a network address and storage."],["Deployment","A goal for stateless Pods: how many to run and how to update them."],["Service","A stable network name and virtual IP for a group of Pods."],["ConfigMap","Settings and files you pass to Pods, kept apart from the image."],["Namespace","A named folder that groups objects and scopes permissions."]]},{type:"p",text:"Each object has an API version. For example, `apps/v1` holds Deployments, and `v1` holds Pods and Services. Run `kubectl api-resources` to list every kind your cluster supports."}],diagram:{engine:"animated-svg",title:"From kubectl apply to a running Pod",caption:"The API server stores the goal in etcd. The scheduler and the kubelet then make it true.",steps:[{label:"kubectl apply",detail:"kubectl sends the Deployment YAML to the API server over HTTPS on port 6443."},{label:"Saved in etcd",detail:"The API server checks who you are, checks what you may do, validates the object, and stores it in etcd (the cluster key-value database)."},{label:"Deployment controller",detail:"The Deployment controller sees a new Deployment and creates a ReplicaSet that owns the requested number of Pods."},{label:"Scheduler binds",detail:"The scheduler picks a node that fits the Pod requests and records that choice in the Pod spec."},{label:"kubelet starts it",detail:"The kubelet on the chosen node asks the container runtime to start the container. It reports the status back to the API server."}],staticFrame:"Five labeled stages in a row: kubectl, API server and etcd, Deployment controller, scheduler, kubelet and container runtime."},examples:[{title:"A Deployment in 20 lines",lang:"yaml",code:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 2          # run two copies
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: nginx
          image: nginx:1.27
          ports:
            - containerPort: 80`,explain:"`spec.template` is the Pod blueprint. The label `app: web` links the Deployment to the Pods it owns.",output:"deployment.apps/web created"},{title:"Apply it and watch the Pods",lang:"bash",linux:`kubectl apply -f web.yaml
kubectl get pods -l app=web`,windows:`kubectl apply -f web.yaml
kubectl get pods -l app=web`,explain:"`kubectl apply` sends the file to the API server. The second command filters Pods by the label selector.",output:`deployment.apps/web created
NAME                   READY   STATUS    RESTARTS   AGE
web-6c9f7b8d5d-2xk4p   1/1     Running   0          18s
web-6c9f7b8d5d-9wq7m   1/1     Running   0          18s`}],terminal:{welcome:"This is a safe simulator of kubectl and kind. Try `kubectl version --client` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl version --client",description:"Print the kubectl client version without contacting a cluster.",linux:"kubectl version --client",windows:"kubectl version --client",output:`Client Version: v1.34.1
Kustomize Version: v5.7.1`},{name:"kind create cluster",description:"Create a local two-node cluster named k8s-lab.",linux:"kind create cluster --name k8s-lab",windows:"kind create cluster --name k8s-lab",output:`Creating cluster "k8s-lab" ...
 ✓ Ensuring node image (kindest/node) 🖼
 ✓ Preparing nodes 📦 📦
 ✓ Writing configuration 📜
Set kubectl context to "kind-k8s-lab"
Have a Kubernetes cluster running!`},{name:"kubectl get nodes",description:"List the machines in the cluster and their status.",linux:"kubectl get nodes",windows:"kubectl get nodes",output:`NAME                    STATUS   ROLES           AGE   VERSION
k8s-lab-control-plane   Ready    control-plane   61s   v1.34.1
k8s-lab-worker          Ready    <none>          45s   v1.34.1`},{name:"kubectl cluster-info",description:"Show the address of the API server and the DNS add-on.",linux:"kubectl cluster-info",windows:"kubectl cluster-info",output:`Kubernetes control plane is running at https://127.0.0.1:41234
CoreDNS is running at https://127.0.0.1:41234/api/v1/namespaces/kube-system/services/kube-dns:dns/proxy`},{name:"kubectl get pods -A",description:"List Pods in every namespace.",linux:"kubectl get pods -A",windows:"kubectl get pods -A",output:`NAMESPACE            NAME                                         READY   STATUS    RESTARTS   AGE
kube-system          coredns-7db6d8ff4d-4nq2l                     1/1     Running   0          58s
kube-system          coredns-7db6d8ff4d-t9x7w                     1/1     Running   0          58s
kube-system          etcd-k8s-lab-control-plane                   1/1     Running   0          66s
kube-system          kube-apiserver-k8s-lab-control-plane         1/1     Running   0          66s
kube-system          kube-scheduler-k8s-lab-control-plane         1/1     Running   0          64s
local-path-provisioner-7dc846544d-b2m9h          1/1     Running   0          57s`},{name:"kind delete cluster",description:"Delete the lab cluster and all objects in it.",linux:"kind delete cluster --name k8s-lab",windows:"kind delete cluster --name k8s-lab",output:`Deleting cluster "k8s-lab" ...
Deleted nodes: ["k8s-lab-control-plane" "k8s-lab-worker"]`,note:"This removes the lab cluster and everything inside it."}]},useCases:{good:["Web services that must restart on failure and move off a broken node","Scaling stateless APIs up and down with traffic","Shipping many services with one deploy process","Running batch jobs and scheduled tasks on the same machines"],avoid:[{when:"One small app on one server that changes once a month",instead:"Docker Compose on that server",why:"A cluster adds control-plane machines, upgrades, and learning cost that one server does not need."},{when:"A ten-minute local analysis script",instead:"a local script or a managed notebook service",why:"Packaging, scheduling, and starting a Pod costs more than the work itself."}]},alternatives:{baseline:"Kubernetes",rows:[{approach:"Docker Compose",pros:["Very small setup","One YAML file per host"],cons:["No self-healing or rescheduling","Manual scaling"],performance:"Near-native on a single host",ecosystem:"Huge image ecosystem, no cluster orchestration",bestFor:"Single-host development and small deployments"},{approach:"HashiCorp Nomad",pros:["Single binary control plane","Runs services and batch jobs"],cons:["Smaller ecosystem","Fewer managed offerings"],performance:"Light control-plane overhead",ecosystem:"Mature but niche",bestFor:"Mixed workloads with simple operations"},{approach:"Amazon ECS",pros:["Deep AWS integration","No control plane to operate"],cons:["AWS lock-in","Less portable mental model"],performance:"Fast task start on Fargate",ecosystem:"AWS native tools",bestFor:"Teams already committed to AWS"}]},references:[{title:"Kubernetes documentation: Overview",url:"https://kubernetes.io/docs/concepts/overview/",kind:"official"},{title:"Kubernetes documentation: Cluster components",url:"https://kubernetes.io/docs/concepts/overview/components/",kind:"official"},{title:"Kubernetes tutorials: Basics",url:"https://kubernetes.io/docs/tutorials/kubernetes-basics/",kind:"official"},{title:"kubernetes/kubernetes source repository",url:"https://github.com/kubernetes/kubernetes",kind:"source"}]},{id:"b2-pods-deployments-and-replicasets",title:"Pods, Deployments, and ReplicaSets",plainSummary:"A Pod is one running copy of your app, and a Deployment keeps the right number of copies alive and replaces them during updates.",analogy:"A Deployment is a shift manager who keeps the right number of workers on the floor and swaps in trained replacements one by one. The analogy stops at the label rules: Kubernetes does not track individual workers by name, only by labels.",estimatedMinutes:16,tags:["workloads","deployment","pods"],explanation:[{type:"p",text:"A Pod wraps one or more containers that run on the same node and share a network address. Containers in a Pod talk over `localhost`. Pods are the unit Kubernetes schedules and replaces, not single containers."},{type:"p",text:"Pods are disposable. Their names are random, and their IP addresses change when they restart. You almost never create a Pod by hand in production. You create a workload controller that creates Pods for you."},{type:"h",text:"The three-layer chain"},{type:"p",text:"A Deployment declares the desired state. It creates a ReplicaSet (a controller that keeps a fixed number of identical Pods). The ReplicaSet creates the Pods. You own Deployments, and the lower layers manage themselves."},{type:"list",ordered:!0,items:["You apply a Deployment with `replicas: 3` and a Pod template.","The Deployment controller creates a ReplicaSet named after a hash of the template.","The ReplicaSet adds Pods until three exist with its labels.","When you change the image, a new ReplicaSet starts while the old one scales down."]},{type:"h",text:"Labels link the layers"},{type:"p",text:"Selectors use labels (key-value tags on objects). The Deployment selector must match `template.metadata.labels`. A mismatch is rejected at apply time. ReplicaSets adopt any orphan Pod that matches their selector in the same namespace."},{type:"code",lang:"yaml",caption:"A Deployment with three replicas",code:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  labels:
    app: api
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1         # allow one extra Pod during a rollout
      maxUnavailable: 0   # never drop below the desired count
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/example/api:1.4.2
          ports:
            - containerPort: 8080
          env:
            - name: APP_ENV
              value: production`},{type:"h",text:"Other controllers you will meet"},{type:"table",head:["Controller","Use it for"],rows:[["Deployment","Stateless services with interchangeable Pod replicas"],["StatefulSet","Apps that need stable names and their own disk, such as databases"],["DaemonSet","One Pod on every node, such as a log agent"],["Job","Work that runs once until it completes"],["CronJob","A Job on a schedule, in cron syntax"]]},{type:"callout",variant:"info",text:"Two containers in one Pod share an IP and can share volumes. Use this for a helper, such as a proxy, not for two separate apps."}],diagram:{engine:"animated-svg",title:"A rolling update from v1 to v2",caption:"The Deployment keeps its old ReplicaSet at zero Pods after the new one is ready.",steps:[{label:"v1 ReplicaSet",detail:"Three v1 Pods are running and ready. The Deployment points at revision 1."},{label:"New template",detail:"You change the image to v2. The Deployment creates a new ReplicaSet with hash for v2 and keeps the old one."},{label:"Surge",detail:"Because maxSurge is 1, the v2 ReplicaSet starts one Pod while the three v1 Pods stay up."},{label:"Readiness gate",detail:"The new v2 Pod becomes Ready, so the old ReplicaSet scales down from three to two."},{label:"Cut over",detail:"The cycle repeats until three v2 Pods are Ready and the v1 ReplicaSet has zero Pods."}],staticFrame:"Deployment splitting into an old ReplicaSet with zero Pods and a new ReplicaSet with three ready Pods."},examples:[{title:"Scale and inspect a Deployment",lang:"bash",linux:`kubectl scale deployment/api --replicas=5
kubectl get deployment api -o wide
kubectl get replicasets -l app=api`,windows:`kubectl scale deployment/api --replicas=5
kubectl get deployment api -o wide
kubectl get replicasets -l app=api`,explain:"Scaling changes the Deployment spec. The ReplicaSet adds or removes Pods to match.",output:`deployment.apps/api scaled
NAME   READY   UP-TO-DATE   AVAILABLE   AGE
api    5/5     5            5           12m
NAME              DESIRED   CURRENT   READY   AGE
api-6b7c9d8f5     5         5         5       12m`},{title:"Change the image and watch the rollout",lang:"bash",linux:`kubectl set image deployment/api api=ghcr.io/example/api:1.5.0
kubectl rollout status deployment/api`,windows:`kubectl set image deployment/api api=ghcr.io/example/api:1.5.0
kubectl rollout status deployment/api`,explain:"`set image` edits the Pod template, which creates a new ReplicaSet. `rollout status` blocks until the update finishes or stalls.",output:`deployment.apps/api image updated to ghcr.io/example/api:1.5.0
Waiting for deployment "api" rollout to finish: 2 out of 5 new replicas have been updated...
Waiting for deployment "api" rollout to finish: 4 of 5 updated replicas are available...
deployment "api" successfully rolled out`}],terminal:{welcome:"A safe simulator of kubectl workload commands. Try `kubectl get deployments` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl apply -f",description:"Create or update the objects in a YAML file.",linux:"kubectl apply -f web.yaml",windows:"kubectl apply -f web.yaml",output:"deployment.apps/web created"},{name:"kubectl get deployments",description:"Show each Deployment, its ready count, and its revision age.",linux:"kubectl get deployments",windows:"kubectl get deployments",output:`NAME   READY   UP-TO-DATE   AVAILABLE   AGE
web    2/2     2            2           3m10s`},{name:"kubectl get replicasets",description:"Show the ReplicaSets created by Deployments.",linux:"kubectl get replicasets",windows:"kubectl get replicasets",output:`NAME              DESIRED   CURRENT   READY   AGE
web-6c9f7b8d5d    2         2         2       3m10s`},{name:"kubectl set image",description:"Update the image of one container in a Deployment.",linux:"kubectl set image deployment/web nginx=nginx:1.28",windows:"kubectl set image deployment/web nginx=nginx:1.28",output:"deployment.apps/web image updated"},{name:"kubectl rollout status",description:"Wait for a rollout to finish and report its progress.",linux:"kubectl rollout status deployment/web",windows:"kubectl rollout status deployment/web",output:`Waiting for deployment "web" rollout to finish: 1 out of 2 new replicas have been updated...
deployment "web" successfully rolled out`},{name:"kubectl rollout undo",description:"Roll back to the previous Deployment revision.",linux:"kubectl rollout undo deployment/web",windows:"kubectl rollout undo deployment/web",output:"deployment.apps/web rolled back"},{name:"kubectl describe deployment",description:"Show conditions, events, and rollout details in readable text.",linux:"kubectl describe deployment web",windows:"kubectl describe deployment web",output:`Name:                   web
Namespace:              default
Replicas:               2 desired | 2 updated | 2 total | 2 available | 0 unavailable
StrategyType:           RollingUpdate
MinReadySeconds:        0
RollingUpdateStrategy:  25% max unavailable, 25% max surge
Pod Template:
  Containers:
   nginx:
    Image:        nginx:1.28
Conditions:
  Type           Status  Reason
  Available      True    MinimumReplicasAvailable
  Progressing    True    NewReplicaSetAvailable
Events:
  Type    Reason              Age   From                   Message
  Normal  ScalingReplicaSet   45s   deployment-controller  Scaled up replica set web-7f5c8b9d6 to 1`},{name:"kubectl run",description:"Start a throwaway Pod for a quick test.",linux:"kubectl run curl-test --image=busybox:1.36 --rm -it --restart=Never -- wget -qO- http://web:80",windows:"kubectl run curl-test --image=busybox:1.36 --rm -it --restart=Never -- wget -qO- http://web:80",output:`<!DOCTYPE html>
<html>
<head>
<title>Welcome to nginx!</title>
</head>
...
pod "curl-test" deleted`,note:"PowerShell needs no change here: the arguments pass through as written."}]},useCases:{good:["Stateless APIs and web front ends that can be replaced at any time","Running several replicas behind one Service for availability","Rolling out a new image with no planned downtime","Running a log or metrics agent on every node with a DaemonSet"],avoid:[{when:"A database that stores its data in a local container folder",instead:"a StatefulSet with PersistentVolumeClaims, or a managed database",why:"Deployments treat Pods as interchangeable, so local data is lost when a Pod moves or restarts."},{when:"A one-time database migration",instead:"a Job or a normal release step",why:"A Deployment would restart the migration forever after it exits."}]},alternatives:{baseline:"Deployment + Service",rows:[{approach:"Bare Pods",pros:["Fewest objects"],cons:["No restart on failure","No scaling or rollout"],performance:"Same runtime cost",ecosystem:"Everything in Kubernetes",bestFor:"Quick one-off debugging only"},{approach:"StatefulSet",pros:["Stable Pod names and per-Pod disks","Ordered rollout and scaling"],cons:["Slower rollout","More moving parts"],performance:"Similar, slower start order",ecosystem:"Used by many database operators",bestFor:"Databases and queues that own state"},{approach:"DaemonSet",pros:["Exactly one Pod per node","Follows nodes automatically"],cons:["No replica count to tune","One copy per node only"],performance:"Light per-node footprint",ecosystem:"Standard for CNI and agents",bestFor:"Node agents and node-level networking"}]},references:[{title:"Kubernetes documentation: Deployments",url:"https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",kind:"official"},{title:"Kubernetes documentation: Pods",url:"https://kubernetes.io/docs/concepts/workloads/pods/",kind:"official"},{title:"Kubernetes documentation: ReplicaSets",url:"https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/",kind:"official"},{title:"Kubernetes documentation: StatefulSets",url:"https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/",kind:"official"},{title:"Kubernetes documentation: DaemonSets",url:"https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/",kind:"official"}]},{id:"b3-services-dns-and-exposing-apps",title:"Services, DNS, and Exposing Apps",plainSummary:"A Service gives a group of Pods one stable address, even when Pods restart and get new addresses.",analogy:"A Service is like a company phone number that rings the front desk, not one employee's desk. The analogy stops at health: the phone list only includes Pods that pass their readiness check.",estimatedMinutes:15,tags:["networking","services","dns"],explanation:[{type:"p",text:"Every Pod gets its own IP address. That address changes when the Pod is replaced. Other apps cannot depend on it. A Service fixes this. It is a stable name and virtual IP (an address that no single machine owns) in front of a set of Pods."},{type:"p",text:"A Service finds its Pods with a label selector. It does not list Pods by name. The control plane writes the matching Pod addresses into an EndpointSlice object. Only Pods that pass their readiness probe appear there."},{type:"h",text:"Four Service types"},{type:"table",head:["Type","Reachable from","Typical use"],rows:[["ClusterIP","Inside the cluster only","Default; calls between your own services"],["NodePort","Any node's IP on a port in 30000-32767","Local labs and simple external tests"],["LoadBalancer","Outside, through a cloud load balancer","Public services in a cloud cluster"],["ExternalName","A DNS alias only","Pointing a cluster name at an outside hostname"]]},{type:"code",lang:"yaml",caption:"A ClusterIP Service for the web Pods",code:`apiVersion: v1
kind: Service
metadata:
  name: web
  namespace: default
spec:
  type: ClusterIP
  selector:
    app: web          # matches Pod labels, not names
  ports:
    - name: http
      port: 80        # the port clients call
      targetPort: 80  # the container port`},{type:"h",text:"Service DNS"},{type:"p",text:"CoreDNS gives every Service a name. Inside the same namespace, call `http://web`. From another namespace, call `http://web.default` or the full form `http://web.default.svc.cluster.local`."},{type:"p",text:"A headless Service sets `clusterIP: None`. DNS then returns the Pod addresses directly. StatefulSets use this so each Pod can be reached as `db-0.db.default.svc.cluster.local`."},{type:"h",text:"Reaching a Service from your laptop"},{type:"p",text:"`kubectl port-forward service/web 8080:80` opens a tunnel through the API server. It is a debugging tool. It is not how real users reach an app in production."},{type:"code",lang:"bash",caption:"Create the Service and test it from a Pod",linux:`kubectl apply -f service.yaml
kubectl get endpointslices -l kubernetes.io/service-name=web
kubectl run curl-test --image=curlimages/curl:8.11.0 --rm -it --restart=Never -- curl -s http://web`,windows:`kubectl apply -f service.yaml
kubectl get endpointslices -l kubernetes.io/service-name=web
kubectl run curl-test --image=curlimages/curl:8.11.0 --rm -it --restart=Never -- curl -s http://web`},{type:"callout",variant:"warning",text:"If the selector matches no Pod labels, the Service exists but has no endpoints. Requests then fail or time out. Check `kubectl get endpointslices` first."},{type:"p",text:"`kubectl expose deployment web --port=80 --target-port=80` creates a Service from a Deployment without a YAML file. It is handy for practice. In real projects, keep the Service in version control."}],diagram:{engine:"animated-svg",title:"How a Service routes to a Pod",caption:"The Service has a virtual IP. kube-proxy or an eBPF agent programs the node so packets reach a ready Pod.",steps:[{label:"Labels match",detail:"The Service selector app: web matches three Pods. Their IP addresses are listed in an EndpointSlice."},{label:"DNS lookup",detail:"A client Pod asks CoreDNS for web.default.svc.cluster.local and gets the Service virtual IP, for example 10.96.0.15."},{label:"Packet to the virtual IP",detail:"The packet leaves the client Pod and reaches its node's network rules."},{label:"Rule translation",detail:"The node rewrites the destination to one ready Pod address in the EndpointSlice. This is called DNAT."},{label:"Pod answers",detail:"The chosen Pod replies. The reply is translated back so the client sees the Service IP as the source."}],staticFrame:"Client Pod to Service IP to EndpointSlice with three Pod addresses, ending at one ready Pod."},examples:[{title:"Expose a Deployment quickly",lang:"bash",linux:`kubectl expose deployment web --name=web --port=80 --target-port=80 --type=ClusterIP
kubectl get service web`,windows:`kubectl expose deployment web --name=web --port=80 --target-port=80 --type=ClusterIP
kubectl get service web`,explain:"The Service takes its selector from the Deployment Pod labels. You can edit the result later.",output:`service/web exposed
NAME   TYPE        CLUSTER-IP     EXTERNAL-IP   PORT(S)   AGE
web    ClusterIP   10.96.120.44   <none>        80/TCP    4s`},{title:"Call a Service from another namespace",lang:"bash",linux:"kubectl run busy --image=busybox:1.36 --rm -it --restart=Never -- wget -qO- http://web.default.svc.cluster.local",windows:"kubectl run busy --image=busybox:1.36 --rm -it --restart=Never -- wget -qO- http://web.default.svc.cluster.local",explain:"Always use the full `service.namespace.svc.cluster.local` name across namespaces. The short name only works inside the same namespace.",output:`<!DOCTYPE html>
<html>
<head>
<title>Welcome to nginx!</title>
</head>
...
pod "busy" deleted`}],terminal:{welcome:"A safe simulator for Service and DNS commands. Try `kubectl get services` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl get services",description:"List Services with their type, cluster IP, and ports.",linux:"kubectl get services",windows:"kubectl get services",output:`NAME         TYPE        CLUSTER-IP      EXTERNAL-IP   PORT(S)   AGE
kubernetes   ClusterIP   10.96.0.1       <none>        443/TCP   8m
web          ClusterIP   10.96.120.44    <none>        80/TCP    2m`},{name:"kubectl get endpointslices",description:"Show which Pod IP addresses sit behind a Service.",linux:"kubectl get endpointslices -l kubernetes.io/service-name=web",windows:"kubectl get endpointslices -l kubernetes.io/service-name=web",output:`NAME             ADDRESSTYPE   PORTS   ENDPOINTS                     AGE
web-2k9x7         IPv4          80      10.244.1.5,10.244.1.6,10.244.0.9   2m`},{name:"kubectl port-forward",description:"Forward a local port to a Service through the API server.",linux:"kubectl port-forward service/web 8080:80",windows:"kubectl port-forward service/web 8080:80",output:`Forwarding from 127.0.0.1:8080 -> 80
Forwarding from [::1]:8080 -> 80`,note:"Open http://localhost:8080 while this command runs. Press Ctrl+C to stop it."},{name:"kubectl describe service",description:"Show the selector, virtual IP, and endpoints of one Service.",linux:"kubectl describe service web",windows:"kubectl describe service web",output:`Name:              web
Namespace:         default
Selector:          app=web
Type:              ClusterIP
IP:                10.96.120.44
Port:              http  80/TCP
TargetPort:        80/TCP
Endpoints:         10.244.1.5:80,10.244.1.6:80,10.244.0.9:80`},{name:"kubectl get pods --show-labels",description:"Show Pod labels so you can compare them with a selector.",linux:"kubectl get pods --show-labels",windows:"kubectl get pods --show-labels",output:`NAME                   READY   STATUS    RESTARTS   AGE   LABELS
web-6c9f7b8d5d-2xk4p   1/1     Running   0          9m    app=web,pod-template-hash=6c9f7b8d5d
web-6c9f7b8d5d-9wq7m   1/1     Running   0          9m    app=web,pod-template-hash=6c9f7b8d5d`},{name:"kubectl delete service",description:"Delete a Service by name.",linux:"kubectl delete service web",windows:"kubectl delete service web",output:'service "web" deleted'}]},useCases:{good:["Stable internal addresses for APIs that many Pods call","Blue-green cutover by editing the Service selector","Load balancing traffic across replicas on many nodes","Headless Services for databases and StatefulSets"],avoid:[{when:"You need HTTP path routing, host names, or one shared TLS certificate",instead:"an Ingress or a Gateway API Gateway",why:"A Service hands off all ports on one address. It has no concept of URL paths or host rules."},{when:"A single Pod on your laptop that nothing else calls",instead:"kubectl port-forward straight to the Pod",why:"A Service adds an object you must maintain when no other app needs a stable name."}]},alternatives:{baseline:"ClusterIP Service",rows:[{approach:"NodePort",pros:["Works with no cloud integration","Simple to test"],cons:["Ports are random and in a high range","Exposes every node"],performance:"One extra hop on the node",ecosystem:"Every Kubernetes install",bestFor:"Labs and on-premise tests"},{approach:"LoadBalancer",pros:["Cloud load balancer managed for you","External IP with health checks"],cons:["One load balancer per Service costs money","Often needs a controller on local clusters"],performance:"Cloud balancer latency plus cluster routing",ecosystem:"Built in on most clouds",bestFor:"Public services in cloud clusters"},{approach:"Ingress or Gateway API",pros:["Host and path routing","TLS in one place"],cons:["Needs a controller","Extra objects to learn"],performance:"One proxy hop",ecosystem:"Wide controller choice",bestFor:"HTTP apps shared behind one entry point"}]},references:[{title:"Kubernetes documentation: Service",url:"https://kubernetes.io/docs/concepts/services-networking/service/",kind:"official"},{title:"Kubernetes documentation: DNS for Services and Pods",url:"https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/",kind:"official"},{title:"Kubernetes documentation: EndpointSlices",url:"https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/",kind:"official"},{title:"Kubernetes documentation: Connecting applications with Services",url:"https://kubernetes.io/docs/tasks/access-application-cluster/connecting-frontend-backend/",kind:"official"}]},{id:"b4-configmaps-secrets-and-kubectl",title:"ConfigMaps, Secrets, Volumes, and the kubectl Toolchain",plainSummary:"ConfigMaps hold settings, Secrets hold private values, and volumes give Pods storage that lasts longer than one container.",analogy:"A ConfigMap is a labelled folder of settings you hand to a worker at the door. A Secret is a locked folder. The lock on a Kubernetes Secret is weak: the data is only encoded, not encrypted, until you protect etcd.",estimatedMinutes:16,tags:["configuration","storage","kubectl"],explanation:[{type:"p",text:"Hard-coded settings make an image specific to one environment. Kubernetes keeps settings outside the image. A ConfigMap stores non-private key-value pairs and files. A Secret stores private values such as passwords and API keys."},{type:"h",text:"ConfigMaps"},{type:"p",text:"You can read a ConfigMap as environment variables or mount it as files. Environment variables are fixed when the container starts. Mounted files update in the running Pod after a short delay. Your app still has to reload them."},{type:"code",lang:"yaml",caption:"A ConfigMap mounted as a file",code:`apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
data:
  LOG_LEVEL: info
  app.properties: |
    feature.checkout=true
    timeout.seconds=5
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: ghcr.io/example/api:1.5.0
          envFrom:
            - configMapRef:
                name: api-config        # LOG_LEVEL becomes an env var
          volumeMounts:
            - name: config
              mountPath: /etc/api
              readOnly: true
      volumes:
        - name: config
          configMap:
            name: api-config
            items:
              - key: app.properties
                path: app.properties`},{type:"h",text:"Secrets"},{type:"p",text:"A Secret stores base64-encoded bytes. Base64 is an encoding, not encryption. Anyone with read access to the Secret object, or to etcd, can recover the value. Use `stringData` for plain text input. Kubernetes encodes it for you."},{type:"code",lang:"bash",caption:"Create a Secret without writing it in a file",linux:`kubectl create secret generic db-creds --from-literal=username=app --from-literal=password="$(openssl rand -base64 18)"
kubectl get secret db-creds -o jsonpath='{.type}'`,windows:`$pw = -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 24 | ForEach-Object { [char]$_ })
kubectl create secret generic db-creds --from-literal=username=app --from-literal=password=$pw
kubectl get secret db-creds -o jsonpath='{.type}'`,note:"On Windows, Get-Random builds a 24-character value. Never commit a real password to Git."},{type:"h",text:"Volumes that outlive a container"},{type:"table",head:["Volume","Lifetime","Typical use"],rows:[["emptyDir","As long as the Pod","Scratch space shared by containers in a Pod"],["configMap / secret","As long as the Pod","Mount settings and certificates as files"],["PersistentVolumeClaim","Until the claim is deleted, depending on policy","Data that must survive Pod restarts"],["hostPath","The node's disk","Node agents only; avoid for apps"]]},{type:"p",text:"A PersistentVolumeClaim (PVC) is a request for storage, such as `5Gi` with read-write access by one node. The cluster matches it to a volume from a StorageClass. The PVC is a separate object. The Pod only references it."},{type:"h",text:"The kubectl toolkit"},{type:"list",ordered:!1,items:["`kubectl get` and `-o wide`, `-o yaml`, or `-o jsonpath` list objects.","`kubectl describe` shows events for one object. Events explain most scheduling and pull failures.","`kubectl logs` and `kubectl logs -f` read container output. Add `--previous` after a restart.","`kubectl exec -it pod -- sh` opens a shell in a running container.","`kubectl apply -f` is preferred over `create`. It records the last applied configuration for later diffs.","`kubectl get events --sort-by=.lastTimestamp` shows recent cluster events."]},{type:"callout",variant:"warning",text:"A liveness probe that reads the ConfigMap file and fails on reload can crash your Pod mid-update. Mount changes are eventually consistent."}],diagram:{engine:"animated-svg",title:"Settings, secrets, and storage reach a Pod",caption:"ConfigMap and Secret values become env vars at start. Mounted files and PVC data appear as files in the container.",steps:[{label:"Objects exist",detail:"A ConfigMap, a Secret, and a PersistentVolumeClaim exist in the same namespace as the Deployment."},{label:"Pod scheduled",detail:"The scheduler picks a node. A volume that is not yet attached is attached to that node."},{label:"Volumes prepared",detail:"The kubelet mounts the ConfigMap and Secret files read-only and mounts the PVC disk into the Pod."},{label:"Container starts",detail:"The container runtime injects env vars from envFrom, then starts the process with files under /etc/api and /data."},{label:"Update arrives",detail:"You edit the ConfigMap. The kubelet refreshes the mounted file after a delay. Env vars stay at their old value until the Pod restarts."}],staticFrame:"ConfigMap, Secret, and PVC feeding a single Pod through env vars and file mounts."},examples:[{title:"Create objects from the command line",lang:"bash",linux:`kubectl create configmap api-config --from-literal=LOG_LEVEL=info --dry-run=client -o yaml > configmap.yaml
kubectl apply -f configmap.yaml`,windows:`kubectl create configmap api-config --from-literal=LOG_LEVEL=info --dry-run=client -o yaml > configmap.yaml
kubectl apply -f configmap.yaml`,explain:"`--dry-run=client -o yaml` generates the file without sending it to the cluster. You can review and commit it.",output:"configmap/api-config created"},{title:"Read a value back from a Secret",lang:"bash",linux:"kubectl get secret db-creds -o jsonpath='{.data.username}' | base64 -d",windows:"kubectl get secret db-creds -o jsonpath='{.data.username}' | ForEach-Object { [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($_)) }",explain:"The stored value is base64, so you decode it to read the text. On Windows, PowerShell decodes the string in the pipeline.",output:"app"}],terminal:{welcome:"A safe simulator of config, storage, and troubleshooting commands. Try `kubectl get configmaps` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl get configmaps",description:"List ConfigMaps in the current namespace.",linux:"kubectl get configmaps",windows:"kubectl get configmaps",output:`NAME               DATA   AGE
api-config         2      4m
kube-root-ca.crt   1      12m`},{name:"kubectl logs",description:"Print logs from a Pod, or from the previous crashed instance.",linux:"kubectl logs deployment/api --tail=20",windows:"kubectl logs deployment/api --tail=20",output:`2026-12-19T09:01:02Z INFO  server starting on :8080
2026-12-19T09:01:02Z INFO  loaded /etc/api/app.properties
2026-12-19T09:01:03Z INFO  connected to postgres.default.svc.cluster.local:5432
2026-12-19T09:01:03Z INFO  readiness endpoint /healthz is ready`},{name:"kubectl logs --previous",description:"Read the logs of the container instance that crashed before the restart.",linux:"kubectl logs deployment/api --previous",windows:"kubectl logs deployment/api --previous",output:"2026-12-19T08:58:44Z FATAL could not connect to database: dial tcp 10.96.51.7:5432: connect: connection refused"},{name:"kubectl exec",description:"Run a command inside a running Pod container.",linux:"kubectl exec -it deployment/api -- sh -c 'env | grep LOG_LEVEL'",windows:"kubectl exec -it deployment/api -- sh -c 'env | grep LOG_LEVEL'",output:"LOG_LEVEL=info"},{name:"kubectl get pvc",description:"Show PersistentVolumeClaims and whether they are Bound.",linux:"kubectl get pvc",windows:"kubectl get pvc",output:`NAME        STATUS   VOLUME                                     CAPACITY   ACCESS MODES   STORAGECLASS   AGE
api-data    Bound    pvc-3f0d2e7c-9d1a-4c62-9a11-7e0f5a3d2b10   5Gi        RWO            standard       6m`},{name:"kubectl get events",description:"List recent events, oldest first.",linux:"kubectl get events --sort-by=.lastTimestamp",windows:"kubectl get events --sort-by=.lastTimestamp",output:`LAST SEEN   TYPE      REASON        OBJECT              MESSAGE
2m          Normal    Scheduled     pod/api-7c9d8f5b-4x2lm   Successfully assigned default/api-7c9d8f5b-4x2lm to k8s-lab-worker
2m          Normal    Pulled        pod/api-7c9d8f5b-4x2lm   Container image "ghcr.io/example/api:1.5.0" already present on machine
2m          Normal    Started       pod/api-7c9d8f5b-4x2lm   Started container api
45s         Warning   BackOff       pod/api-7c9d8f5b-4x2lm   Back-off restarting failed container api`},{name:"kubectl get configmap -o yaml",description:"Print one ConfigMap as YAML, including its values.",linux:"kubectl get configmap api-config -o yaml",windows:"kubectl get configmap api-config -o yaml",output:`apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
  namespace: default
data:
  LOG_LEVEL: info
  app.properties: |
    feature.checkout=true
    timeout.seconds=5`}]},useCases:{good:["One image deployed with different settings per environment","Mounting TLS certificates, nginx config, or feature flags as files","Giving a database Pod a disk that survives restarts","Quick inspection with describe, logs, and events when a Pod misbehaves"],avoid:[{when:"A production password that must be audited or rotated centrally",instead:"an external secret manager synced by External Secrets Operator or the Secrets Store CSI driver",why:"Base64 Secrets are readable by anyone with namespace read access, and rotating them by hand is error-prone."},{when:"Large config or binary files over 1 MiB",instead:"a dedicated volume or object storage",why:"etcd keeps objects in memory, and the API server rejects very large objects by default."}]},alternatives:{baseline:"ConfigMap + Secret + PVC",rows:[{approach:"Bake settings into the image",pros:["One artifact to copy"],cons:["One image per environment","Secrets end up in registries"],performance:"No runtime mount cost",ecosystem:"Any container runtime",bestFor:"Immutable defaults that never change per environment"},{approach:"External secret manager with a sync operator",pros:["Central rotation and audit","No secrets in etcd"],cons:["Extra controller and failure point","Cloud or vault dependency"],performance:"Sync delay of seconds or minutes",ecosystem:"Vault, AWS Secrets Manager, and cloud KMS integrations",bestFor:"Regulated production environments"},{approach:"Host path or node-local storage",pros:["Fast and simple on one node"],cons:["Broken when Pod moves","Ties the app to a node"],performance:"Local disk speed",ecosystem:"Mostly for system agents",bestFor:"Node agents only"}]},references:[{title:"Kubernetes documentation: ConfigMaps",url:"https://kubernetes.io/docs/concepts/configuration/configmap/",kind:"official"},{title:"Kubernetes documentation: Secrets",url:"https://kubernetes.io/docs/concepts/configuration/secret/",kind:"official"},{title:"Kubernetes documentation: Volumes",url:"https://kubernetes.io/docs/concepts/storage/volumes/",kind:"official"},{title:"Kubernetes documentation: kubectl reference",url:"https://kubernetes.io/docs/reference/kubectl/",kind:"official"},{title:"Kubernetes documentation: Configure a Pod to use a ConfigMap",url:"https://kubernetes.io/docs/tasks/configure-pod-container/configure-pod-configmap/",kind:"official"}]}]},{id:"advanced",title:"Advanced — Production and Architecture",level:2,summary:"After this tier you can schedule, secure, expose, roll out, and monitor workloads in a real cluster.",assumes:"You can read YAML, use kubectl, and explain Pods, Deployments, Services, ConfigMaps, and Secrets.",modules:[{id:"a1-scheduling-probes-and-resources",title:"Scheduling, Probes, and Resource Requests",plainSummary:"Kubernetes puts each Pod on a machine with enough free room, and it checks the Pod's health so users only reach working copies.",analogy:"Resource requests are a restaurant reservation: the table must be free before you sit down. Limits are the largest bill you may run up. The comparison stops at memory: a container that passes its memory limit is killed, while a container that passes its CPU limit is only slowed down.",estimatedMinutes:18,tags:["scheduling","probes","resources"],explanation:[{type:"p",text:"The scheduler places Pods on nodes. It does not guess how much room a Pod needs. It reads the Pod's resource requests. A request is the amount of CPU or memory the Pod is promised. A limit is the most it may use."},{type:"p",text:"CPU is measured in cores, or in millicores (`100m` is one tenth of a core). Memory is measured in bytes with suffixes such as `Mi` and `Gi`. The scheduler adds up requests on each node. A Pod that fits nowhere stays `Pending`."},{type:"code",lang:"yaml",caption:"Requests, limits, and three probes",code:`containers:
  - name: api
    image: ghcr.io/example/api:1.5.0
    ports:
      - containerPort: 8080
    resources:
      requests:
        cpu: 100m       # scheduler reserves a tenth of a core
        memory: 128Mi
      limits:
        cpu: 500m       # throttled above half a core
        memory: 256Mi   # killed with OOMKilled above this
    startupProbe:       # gives slow starts up to 30 x 2s = 60s
      httpGet:
        path: /healthz
        port: 8080
      periodSeconds: 2
      failureThreshold: 30
    readinessProbe:     # controls Service endpoints
      httpGet:
        path: /readyz
        port: 8080
      periodSeconds: 5
    livenessProbe:      # restarts a stuck process
      httpGet:
        path: /healthz
        port: 8080
      periodSeconds: 10
      failureThreshold: 3`},{type:"h",text:"Each probe has one job"},{type:"list",ordered:!1,items:["Startup probe: runs first. If it fails, the container restarts. Other probes wait until it passes.","Readiness probe: decides whether the Pod receives traffic. A failing Pod stays running but leaves the EndpointSlice.","Liveness probe: decides whether to restart the container. Never make it depend on slow external systems."]},{type:"p",text:"Quality of Service (QoS) follows from your numbers. No requests and no limits gives `BestEffort`. Requests equal to limits on every container gives `Guaranteed`. Anything else gives `Burstable`. The kubelet evicts BestEffort Pods first under memory pressure."},{type:"h",text:"Choosing a node"},{type:"p",text:"The scheduler runs two phases. Filters remove nodes that cannot work, such as nodes without enough free CPU or without a matching label. Scores rank the rest, for example by spreading load. You steer it with these tools:"},{type:"table",head:["Tool","What it does"],rows:[["nodeSelector","Run only on nodes with a given label"],["nodeAffinity / podAffinity","Required or preferred placement rules based on labels"],["podAntiAffinity","Keep replicas of the same app off one node"],["taints and tolerations","Nodes repel Pods unless the Pod tolerates the taint"],["topologySpreadConstraints","Balance Pods across zones or nodes"],["PodDisruptionBudget","Limit how many Pods a voluntary drain may remove at once"]]},{type:"code",lang:"bash",caption:"Taint a node and allow one Pod to tolerate it",linux:`kubectl taint nodes k8s-lab-worker dedicated=ml:NoSchedule
kubectl label nodes k8s-lab-worker disktype=ssd`,windows:`kubectl taint nodes k8s-lab-worker dedicated=ml:NoSchedule
kubectl label nodes k8s-lab-worker disktype=ssd`},{type:"p",text:"A `NoSchedule` taint keeps new Pods off the node. `NoExecute` also evicts running Pods that do not tolerate it. `PreferNoSchedule` is a soft hint."},{type:"callout",variant:"warning",text:"No requests means the scheduler cannot see your Pod. The node can be overcommitted and the Pod is evicted first when memory runs out. Always set requests."}],diagram:{engine:"animated-svg",title:"How a Pod gets scheduled and kept healthy",caption:"Filters remove nodes that do not fit. Scores pick one. Probes then decide traffic and restarts.",steps:[{label:"Pending",detail:"The Pod exists with requests of 100m CPU and 128Mi memory. No node is chosen yet."},{label:"Filter",detail:"The scheduler removes nodes with too little free capacity, wrong taints, or failed affinity rules."},{label:"Score and bind",detail:"Remaining nodes are scored. The winner gets the binding, and its kubelet starts the containers."},{label:"Startup probe",detail:"The startup probe runs first. Until it passes, readiness and liveness probes do not run."},{label:"Ready for traffic",detail:"The readiness probe passes, so the Pod IP is added to the Service EndpointSlice."},{label:"Failure response",detail:"If readiness fails, the Pod leaves the endpoints. If liveness fails three times, the kubelet restarts the container."}],staticFrame:"Pod moves from Pending through Filter, Bind, Startup, Ready, and then either stays Ready or is restarted or removed from endpoints."},examples:[{title:"Why is my Pod Pending?",lang:"bash",linux:"kubectl describe pod api-7c9d8f5b-4x2lm | tail -n 12",windows:"kubectl describe pod api-7c9d8f5b-4x2lm | Select-Object -Last 12",explain:"The Events section states the scheduler's reason. `Insufficient cpu` means no node has that much unreserved CPU.",output:`Events:
  Type     Reason            Age   From               Message
  ----     ------            ----  ----               -------
  Warning  FailedScheduling  21s   default-scheduler  0/2 nodes are available: 1 node(s) had untolerated taint {dedicated: ml}, 1 Insufficient cpu. preemption: 0/2 nodes are available.`},{title:"Run only on SSD-labelled nodes",lang:"yaml",code:`spec:
  template:
    spec:
      nodeSelector:
        disktype: ssd
      tolerations:
        - key: dedicated
          operator: Equal
          value: ml
          effect: NoSchedule
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: kubernetes.io/hostname
          whenUnsatisfiable: DoNotSchedule
          labelSelector:
            matchLabels:
              app: api`,explain:"The selector limits placement. The toleration allows the tainted node. The spread rule keeps replicas on different nodes.",output:"Every api Pod runs only on nodes labelled disktype=ssd and tolerating dedicated=ml."}],terminal:{welcome:"A safe simulator for scheduling and health commands. Try `kubectl get pods -o wide` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl get pods -o wide",description:"Show each Pod's node and Pod IP.",linux:"kubectl get pods -o wide",windows:"kubectl get pods -o wide",output:`NAME                   READY   STATUS    RESTARTS   AGE   IP           NODE
api-7c9d8f5b-4x2lm     0/1     Pending   0          21s   <none>       <none>
api-7c9d8f5b-9k4pz     1/1     Running   0          6m    10.244.1.7   k8s-lab-worker`},{name:"kubectl describe pod",description:"Show the scheduling events for one Pod.",linux:"kubectl describe pod api-7c9d8f5b-4x2lm",windows:"kubectl describe pod api-7c9d8f5b-4x2lm",output:`Name:           api-7c9d8f5b-4x2lm
Namespace:      default
Node:           <none>
Status:         Pending
Requests:
  cpu:     100m
  memory:  128Mi
Events:
  Type     Reason            Age   From               Message
  Warning  FailedScheduling  21s   default-scheduler  0/2 nodes are available: 1 node(s) had untolerated taint {dedicated: ml}, 1 Insufficient cpu.`},{name:"kubectl top pods",description:"Show current CPU and memory use; needs metrics-server.",linux:"kubectl top pods",windows:"kubectl top pods",output:`NAME                   CPU(cores)   MEMORY(bytes)
api-7c9d8f5b-9k4pz     14m          96Mi`,note:"On kind, install metrics-server from its release YAML before this works."},{name:"kubectl taint nodes",description:"Add a taint so new Pods avoid a node.",linux:"kubectl taint nodes k8s-lab-worker dedicated=ml:NoSchedule",windows:"kubectl taint nodes k8s-lab-worker dedicated=ml:NoSchedule",output:"node/k8s-lab-worker tainted"},{name:"kubectl label nodes",description:"Add a label used by nodeSelector or nodeAffinity.",linux:"kubectl label nodes k8s-lab-worker disktype=ssd",windows:"kubectl label nodes k8s-lab-worker disktype=ssd",output:"node/k8s-lab-worker labeled"},{name:"kubectl explain",description:"Read the built-in field documentation for a Kubernetes resource.",linux:"kubectl explain deployment.spec.template.spec.priorityClassName",windows:"kubectl explain deployment.spec.template.spec.priorityClassName",output:`GROUP:      apps
KIND:       Deployment
VERSION:    v1

FIELD: priorityClassName <string>

DESCRIPTION:
     If specified, the pod's priority. Priority indicates the importance of a
     Pod relative to other pods. If the Pod cannot be scheduled, the scheduler
     tries to preempt lower priority Pods.`},{name:"kubectl drain",description:"Safely evict Pods from a node before maintenance.",linux:"kubectl drain k8s-lab-worker --ignore-daemonsets --delete-emptydir-data",windows:"kubectl drain k8s-lab-worker --ignore-daemonsets --delete-emptydir-data",output:`node/k8s-lab-worker cordoned
evicting pod default/api-7c9d8f5b-9k4pz
pod/api-7c9d8f5b-9k4pz evicted
node/k8s-lab-worker drained`,note:"Draining removes Pods. Check that a PodDisruptionBudget or replica count covers the loss first."}]},useCases:{good:["Reserving capacity so a node is never overcommitted","Serving traffic only to Pods that are truly ready","Keeping replicas on separate nodes or zones","Draining a node for patching without downtime"],avoid:[{when:"A liveness probe that checks a database connection",instead:"a readiness probe or no probe on that dependency",why:"A database outage would make every Pod fail liveness and restart at once, which makes recovery worse."},{when:"Setting memory limits far below real peak use on a JVM",instead:"measure heap plus overhead first and tune",why:"The kernel kills the container with exit code 137 each time it crosses the limit."}]},alternatives:{baseline:"Requests + limits + probes",rows:[{approach:"Best-effort Pods with no numbers",pros:["Easy to write"],cons:["No scheduling guarantee","First to be evicted"],performance:"Can burst on idle nodes",ecosystem:"Any cluster",bestFor:"Lab experiments only"},{approach:"Guaranteed QoS with requests equal to limits",pros:["Predictable capacity","Last to be evicted"],cons:["Wastes idle headroom","Needs accurate sizing"],performance:"Stable and predictable",ecosystem:"Common for critical services",bestFor:"Latency-sensitive production services"},{approach:"Vertical scaling by hand",pros:["No extra object"],cons:["Slow to react to load","Needs a redeploy"],performance:"One size fits all",ecosystem:"Any cluster",bestFor:"Steady workloads with known peaks"}]},references:[{title:"Kubernetes documentation: Assigning Pods to Nodes",url:"https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/",kind:"official"},{title:"Kubernetes documentation: Liveness, Readiness, and Startup Probes",url:"https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/",kind:"official"},{title:"Kubernetes documentation: Resource Management for Pods and Containers",url:"https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/",kind:"official"},{title:"Kubernetes documentation: Taints and Tolerations",url:"https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/",kind:"official"},{title:"Kubernetes documentation: Pod Quality of Service Classes",url:"https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/",kind:"official"}]},{id:"a2-ingress-gateway-and-tls",title:"Ingress, Gateway API, and TLS Termination",plainSummary:"An Ingress or a Gateway lets many web apps share one public entry point, with routing by host name and path and HTTPS in one place.",analogy:"A Gateway is a building reception desk. It sends each visitor to the right office based on the name on the door and the room number. The comparison stops at the delivery of traffic: the desk also holds the certificate and decrypts each visitor's request before passing it on.",estimatedMinutes:18,tags:["networking","ingress","gateway-api","tls"],explanation:[{type:"p",text:"A Service exposes one app. Real systems run many apps that must share port 443 on one public address. Ingress and the Gateway API solve this. They define rules that map host names and URL paths to Services. A controller Pod does the actual proxying."},{type:"p",text:"TLS (the encryption behind HTTPS) ends at the proxy. The proxy presents a certificate for your host name, decrypts the request, and forwards plain HTTP inside the cluster. You can also re-encrypt to the backend with an annotation or policy."},{type:"h",text:"Ingress"},{type:"p",text:"An Ingress object is a set of HTTP rules plus a reference to an IngressClass. The class names the controller, such as `nginx`, `traefik`, or a cloud load balancer controller. Without a controller, an Ingress does nothing."},{type:"code",lang:"yaml",caption:"An Ingress with a host and two paths",code:`apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shop
  annotations:
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  ingressClassName: nginx
  tls:
    - hosts:
        - shop.example.org
      secretName: shop-tls
  rules:
    - host: shop.example.org
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: api
                port:
                  number: 80
          - path: /
            pathType: Prefix
            backend:
              service:
                name: web
                port:
                  number: 80`},{type:"callout",variant:"warning",text:"The ingress-nginx project announced in November 2025 that it will be retired. Maintenance releases end in March 2026. New platforms should use the Gateway API or another maintained controller."},{type:"h",text:"Gateway API"},{type:"p",text:"The Gateway API is the successor design from the Kubernetes SIG Network community. It splits the classic Ingress into three portable objects. A platform team owns the gateway. An app team owns its routes."},{type:"table",head:["Object","Who owns it","What it defines"],rows:[["GatewayClass","Platform or vendor","The controller that implements this class of gateway"],["Gateway","Platform team","One listener: address, port, protocol, TLS certificate"],["HTTPRoute (GRPCRoute, TCPRoute)","App team","Host and path matches that point at backend Services"]]},{type:"code",lang:"yaml",caption:"A Gateway and an HTTPRoute",code:`apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: public
spec:
  gatewayClassName: envoy    # provided by the installed controller
  listeners:
    - name: https
      protocol: HTTPS
      port: 443
      tls:
        mode: Terminate
        certificateRefs:
          - name: shop-tls
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: shop
spec:
  parentRefs:
    - name: public
  hostnames:
    - shop.example.org
  rules:
    - matches:
        - path:
            type: PathPrefix
            value: /api
      backendRefs:
        - name: api
          port: 80
    - backendRefs:
        - name: web
          port: 80`},{type:"h",text:"Certificates with cert-manager"},{type:"p",text:"cert-manager is a controller that issues and renews certificates. You create an Issuer (namespace-scoped) or ClusterIssuer (cluster-wide). You create a Certificate that names the host and the Secret to fill. For public hosts, an ACME issuer such as Let's Encrypt verifies domain control through an HTTP-01 or DNS-01 challenge."},{type:"code",lang:"yaml",caption:"A Let's Encrypt Certificate",code:`apiVersion: cert-manager.io/v1
kind: Certificate
metadata:
  name: shop-tls
  namespace: default
spec:
  secretName: shop-tls
  dnsNames:
    - shop.example.org
  issuerRef:
    name: letsencrypt
    kind: ClusterIssuer`}],diagram:{engine:"animated-svg",title:"A request through the Gateway API",caption:"The client talks TLS to the Gateway. The controller looks up the matching HTTPRoute and forwards to the Service.",steps:[{label:"TLS handshake",detail:"The client connects to the Gateway on port 443. The proxy presents the certificate from the shop-tls Secret."},{label:"Route match",detail:"The proxy reads the host shop.example.org and the path /api. It finds the HTTPRoute attached to this Gateway."},{label:"Backend lookup",detail:"The route points at the api Service on port 80. The proxy resolves the Service to ready Pod addresses."},{label:"Forward",detail:"The proxy sends the request to one ready api Pod and waits for the response."},{label:"Response and renew",detail:"The response returns to the client. Separately, cert-manager renews the certificate before it expires."}],staticFrame:"Client through a TLS Gateway to an HTTPRoute, then to the api Service and a Pod; cert-manager feeds the certificate Secret."},examples:[{title:"Check the Ingress and the controller",lang:"bash",linux:`kubectl get ingressclass
kubectl get ingress shop
kubectl describe ingress shop | tail -n 8`,windows:`kubectl get ingressclass
kubectl get ingress shop
kubectl describe ingress shop | Select-Object -Last 8`,explain:"The address column stays empty until the controller reports an address. If no class lists a controller, nothing will serve the rules.",output:`NAME    CONTROLLER             PARAMETERS   AGE
nginx   k8s.io/ingress-nginx   <none>       6m
NAME   CLASS   HOSTS              ADDRESS        PORTS     AGE
shop   nginx   shop.example.org   192.168.49.2   80, 443   5m
Events:
  Normal  Sync  12s  nginx-ingress-controller  Scheduled for sync`},{title:"Test the route from outside",lang:"bash",linux:`curl -s -o /dev/null -w "%{http_code}\\n" https://shop.example.org/api/health
kubectl get httproute shop`,windows:'curl.exe -s -o NUL -w "%{http_code}`n" https://shop.example.org/api/health\nkubectl get httproute shop',explain:"With DNS pointed at the gateway address, the public name returns the API status code. On Windows, curl.exe writes the body to NUL.",output:`200
NAME   HOSTNAMES             AGE
shop   ["shop.example.org"]   7m`}],terminal:{welcome:"A safe simulator for Ingress, Gateway, and certificate commands. Try `kubectl get ingress` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl get ingress",description:"List Ingress objects with their class, hosts, and address.",linux:"kubectl get ingress",windows:"kubectl get ingress",output:`NAME   CLASS   HOSTS              ADDRESS        PORTS     AGE
shop   nginx   shop.example.org   192.168.49.2   80, 443   5m`},{name:"kubectl get ingressclass",description:"List the Ingress controllers available in the cluster.",linux:"kubectl get ingressclass",windows:"kubectl get ingressclass",output:`NAME    CONTROLLER             PARAMETERS   AGE
nginx   k8s.io/ingress-nginx   <none>       18m`},{name:"kubectl get gateway",description:"List Gateway API gateways and their listener status.",linux:"kubectl get gateway",windows:"kubectl get gateway",output:`NAME     CLASS   ADDRESS      PROGRAMMED   AGE
public   envoy   10.96.14.20  True         4m`},{name:"kubectl get httproute",description:"List Gateway API routes with their host names.",linux:"kubectl get httproute",windows:"kubectl get httproute",output:`NAME   HOSTNAMES              AGE
shop   ["shop.example.org"]   4m`},{name:"kubectl get certificate",description:"Show TLS certificates managed by cert-manager and their readiness.",linux:"kubectl get certificate",windows:"kubectl get certificate",output:`NAME          READY   SECRET     AGE
shop-tls      True    shop-tls   6m`},{name:"kubectl describe certificate",description:"Explain how cert-manager issued or renewed a certificate.",linux:"kubectl describe certificate shop-tls",windows:"kubectl describe certificate shop-tls",output:`Name:         shop-tls
Namespace:    default
Status:
  Conditions:
    Type:    Ready
    Status:  True
    Reason:  Ready
    Message: Certificate is up to date and has not expired
  Not After:  2026-03-19T09:02:11Z
  Not Before: 2026-12-19T09:02:12Z
  Renewal Time: 2026-02-17T09:02:11Z
Events:
  Normal  Issuing  6m  cert-manager-certificates-issuing  The certificate has been successfully issued`},{name:"curl httproute check",description:"Send a test request to the routed host through the gateway.",linux:'curl -s -o /dev/null -w "%{http_code}\\n" https://shop.example.org/api/health',windows:'curl.exe -s -o NUL -w "%{http_code}`n" https://shop.example.org/api/health',output:"200",note:"The simulated gateway answers for shop.example.org. A real cluster needs DNS or a host header pointed at the gateway."}]},useCases:{good:["Many HTTP services behind one public address","Path-based routing such as /api and /admin to different Services","One place to terminate TLS and redirect HTTP to HTTPS","Canary routing with weighted backends through HTTPRoute","Platform teams giving app teams self-service routing through Gateway API"],avoid:[{when:"A single TCP service or raw gRPC without HTTP routing rules",instead:"a LoadBalancer Service or a Gateway TCPRoute",why:"HTTP rules only match URLs and host names. They do not understand arbitrary TCP protocols."},{when:"A quick test on a laptop with no controller installed",instead:"kubectl port-forward",why:"Ingress and Gateway objects do nothing without a controller, and local clusters often do not install one by default."}]},alternatives:{baseline:"Gateway API",rows:[{approach:"Ingress with ingress-nginx",pros:["Wide examples and annotations","Simple one-object config"],cons:["Vendor annotations are not portable","Project in retirement after 2025"],performance:"L7 proxy latency, fast enough for most sites",ecosystem:"Huge, but shrinking after retirement",bestFor:"Existing setups that already run it"},{approach:"Cloud load balancer controller",pros:["Native cloud certificate and WAF integration","Managed data plane"],cons:["Vendor-specific resources","Cost per balancer"],performance:"Cloud L7 latency",ecosystem:"AWS, GCP, Azure controllers",bestFor:"Clusters already tied to one cloud"},{approach:"Direct Service type LoadBalancer",pros:["Fewest objects","No HTTP parsing"],cons:["One external address per service","TLS handled per app"],performance:"L4 only, fast",ecosystem:"Built in on cloud clusters",bestFor:"Non-HTTP protocols and internal services"}]},references:[{title:"Kubernetes documentation: Ingress",url:"https://kubernetes.io/docs/concepts/services-networking/ingress/",kind:"official"},{title:"Kubernetes documentation: Gateway API",url:"https://kubernetes.io/docs/concepts/services-networking/gateway/",kind:"official"},{title:"Gateway API project documentation",url:"https://gateway-api.sigs.k8s.io/",kind:"spec"},{title:"Kubernetes documentation: Ingress Controllers",url:"https://kubernetes.io/docs/concepts/services-networking/ingress-controllers/",kind:"official"},{title:"cert-manager documentation",url:"https://cert-manager.io/docs/",kind:"official"}]},{id:"a3-rbac-serviceaccounts-and-network-policies",title:"RBAC, ServiceAccounts, and Network Policies",plainSummary:"Kubernetes security decides who may change each object, what each Pod may touch, and which Pods may talk to each other.",analogy:"RBAC is a badge system. Each badge lists the doors it opens, and every door reads the badge. The comparison stops at identity: a Pod carries its own badge, and a stolen badge works from anywhere until it expires.",estimatedMinutes:19,tags:["security","rbac","network-policy"],explanation:[{type:"p",text:"Every request to the API server passes three checks. Authentication asks who you are. Authorization asks what you may do. Admission (built-in checks and webhooks) can change or reject the object before it is saved. RBAC is the standard authorization mode."},{type:"h",text:"RBAC objects"},{type:"p",text:"A Role lists allowed verbs on resources inside one namespace. A ClusterRole does the same for cluster-scoped resources, or for every namespace. A RoleBinding grants a Role to a subject in one namespace. A ClusterRoleBinding grants it across the whole cluster."},{type:"p",text:"The verbs are `get`, `list`, `watch`, `create`, `update`, `patch`, `delete`, and `deletecollection`. Watch permissions matter: controllers need them, and ordinary apps rarely do. `kubectl auth can-i --list` shows what your current identity may do."},{type:"code",lang:"yaml",caption:"A Role that only reads Pods and logs, bound to one ServiceAccount",code:`apiVersion: v1
kind: ServiceAccount
metadata:
  name: log-reader
  namespace: ops
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: pod-log-reader
  namespace: ops
rules:
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get", "list"]
  - apiGroups: [""]
    resources: ["pods/log"]
    verbs: ["get", "list"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: log-reader-binding
  namespace: ops
subjects:
  - kind: ServiceAccount
    name: log-reader
    namespace: ops
roleRef:
  kind: Role
  name: pod-log-reader
  apiGroup: rbac.authorization.k8s.io`},{type:"h",text:"ServiceAccounts"},{type:"p",text:"A ServiceAccount is an identity for Pods. When a Pod uses one, the kubelet mounts a short-lived projected token at `/var/run/secrets/kubernetes.io/serviceaccount/token`. The token is tied to the Pod and renewed by the kubelet. Set `automountServiceAccountToken: false` when your app never calls the API."},{type:"p",text:"Create tokens for tests with `kubectl create token`. The command needs a ServiceAccount name and optional `--duration`. By default the token expires after one hour."},{type:"h",text:"Pod Security Admission"},{type:"p",text:"Pod Security Admission enforces one of three Pod Security Standards on a namespace, chosen by a label. `privileged` allows everything. `baseline` blocks known dangerous settings. `restricted` also requires non-root users and drops all Linux capabilities."},{type:"code",lang:"bash",caption:"Enforce the restricted profile on one namespace",linux:`kubectl label namespace payments pod-security.kubernetes.io/enforce=restricted --overwrite
kubectl label namespace payments pod-security.kubernetes.io/enforce-version=latest --overwrite`,windows:`kubectl label namespace payments pod-security.kubernetes.io/enforce=restricted --overwrite
kubectl label namespace payments pod-security.kubernetes.io/enforce-version=latest --overwrite`},{type:"code",lang:"yaml",caption:"A securityContext that passes the restricted profile",code:`spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: api
      image: ghcr.io/example/api:1.5.0
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
      volumeMounts:
        - name: tmp
          mountPath: /tmp
  volumes:
    - name: tmp
      emptyDir: {}`},{type:"h",text:"Network policies"},{type:"p",text:"A NetworkPolicy selects Pods and allows traffic to or from them. Once any policy selects a Pod for a direction, that direction is deny-by-default. Traffic that no policy allows is dropped. The policy needs a CNI plugin that enforces it. Calico and Cilium do. Flannel does not."},{type:"code",lang:"yaml",caption:"Deny all ingress, then allow only the web Pods to reach the API",code:`apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-ingress
  namespace: shop
spec:
  podSelector: {}
  policyTypes: ["Ingress"]
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-from-web
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: web
      ports:
        - protocol: TCP
          port: 8080`},{type:"callout",variant:"danger",text:"RBAC and NetworkPolicy do not protect Secret values from someone who can read Secrets in the namespace. Encrypt etcd at rest and limit `get` and `list` on Secrets to the few identities that need it."}],diagram:{engine:"animated-svg",title:"How the API server decides on a Pod request",caption:"Identity comes first, then permissions, then admission checks. Network policies act later, at the network layer.",steps:[{label:"Who are you",detail:"The request carries a ServiceAccount token. Authentication verifies the signature and returns the user name system:serviceaccount:shop:api."},{label:"RBAC check",detail:"Authorization looks up bindings for that user and asks: may it create pods/deployments in namespace shop? Yes, through the deployer Role."},{label:"Pod Security",detail:"Admission checks the namespace label. The Pod runs as non-root with dropped capabilities, so the restricted profile accepts it."},{label:"Saved",detail:"Mutating webhooks may add defaults first. Validating webhooks and validation run next, then the object is written to etcd."},{label:"Network policy",detail:"When the Pod starts, the CNI programs rules. Other Pods can reach it only if a NetworkPolicy allows the traffic."}],staticFrame:"Pipeline of five checks: authenticate, authorize with RBAC, Pod Security admission, store in etcd, then enforce NetworkPolicy in the CNI."},examples:[{title:"Test permissions without changing anything",lang:"bash",linux:`kubectl auth can-i delete secrets --namespace shop --as=system:serviceaccount:shop:api
kubectl auth can-i list pods --namespace shop --as=system:serviceaccount:shop:deployer`,windows:`kubectl auth can-i delete secrets --namespace shop --as=system:serviceaccount:shop:api
kubectl auth can-i list pods --namespace shop --as=system:serviceaccount:shop:deployer`,explain:"`--as` impersonates another identity when your own user is allowed to impersonate. The answer is a plain yes or no.",output:`no
yes`},{title:"Create a short-lived token for a ServiceAccount",lang:"bash",linux:"kubectl create token deployer --namespace shop --duration=30m",windows:"kubectl create token deployer --namespace shop --duration=30m",explain:"The token is printed once to the terminal. Treat it like a password and never write it to a file in Git.",output:"eyJhbGciOiJSUzI1NiIsImtpZCI6ImNuLXh6In0.eyJpc3MiOiJrdWJlcm5ldGVzL3NlcnZpY2VhY2NvdW50Iiwic3ViIjoic3lzdGVtOnNlcnZpY2VhY2NvdW50OnNob3A6ZGVwbG95ZXIifQ.signature-removed-in-this-example",note:"The real output is a full signed JWT. This sample is shortened."}],terminal:{welcome:"A safe simulator for security commands. Try `kubectl auth can-i --list` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl auth can-i --list",description:"Show every action the current user may perform in this namespace.",linux:"kubectl auth can-i --list",windows:"kubectl auth can-i --list",output:`Resources                                       Non-Resource URLs   Resource Names   Verbs
selfsubjectaccessreviews.authorization.k8s.io   []                  []               [create]
selfsubjectrulesreviews.authorization.k8s.io    []                  []               [create]
pods                                            []                  []               [get list watch]
pods/log                                        []                  []               [get]
deployments.apps                                []                  []               [get list watch create update patch]`},{name:"kubectl auth can-i delete",description:"Ask whether the current identity may delete a resource.",linux:"kubectl auth can-i delete secrets --namespace shop",windows:"kubectl auth can-i delete secrets --namespace shop",output:"no"},{name:"kubectl create token",description:"Issue a time-limited token for a ServiceAccount.",linux:"kubectl create token deployer --namespace shop --duration=30m",windows:"kubectl create token deployer --namespace shop --duration=30m",output:"eyJhbGciOiJSUzI1NiIsImtpZCI6ImNuLXh6In0.eyJzdWIiOiJzeXN0ZW06c2VydmljZWFjY291bnQ6c2hvcDpkZXBsb3llciJ9.signature",note:"This token grants whatever the deployer ServiceAccount may do. Do not paste it into chat or commits."},{name:"kubectl get networkpolicies",description:"List NetworkPolicy objects in the current namespace.",linux:"kubectl get networkpolicies",windows:"kubectl get networkpolicies",output:`NAME                  POD-SELECTOR   AGE
default-deny-ingress  <none>         8m
api-from-web          app=api        8m`},{name:"kubectl label namespace",description:"Apply the restricted Pod Security profile to a namespace.",linux:"kubectl label namespace shop pod-security.kubernetes.io/enforce=restricted --overwrite",windows:"kubectl label namespace shop pod-security.kubernetes.io/enforce=restricted --overwrite",output:"namespace/shop labeled"},{name:"kubectl get serviceaccounts",description:"List the ServiceAccounts in a namespace.",linux:"kubectl get serviceaccounts --namespace shop",windows:"kubectl get serviceaccounts --namespace shop",output:`NAME       SECRETS   AGE
default    0         14m
deployer   0         8m
api        0         8m`,note:"Newer Kubernetes versions create no long-lived token Secret. Tokens are projected into Pods or issued with kubectl create token."},{name:"kubectl describe rolebinding",description:"Show who a RoleBinding grants permissions to.",linux:"kubectl describe rolebinding log-reader-binding --namespace ops",windows:"kubectl describe rolebinding log-reader-binding --namespace ops",output:`Name:         log-reader-binding
Namespace:    ops
Role:
  Kind:  Role
  Name:  pod-log-reader
Subjects:
  Kind            Name         Namespace
  ServiceAccount  log-reader   ops`}]},useCases:{good:["Giving each app a minimal ServiceAccount instead of cluster-wide admin","Letting CI deploy into one namespace and nothing else","Blocking Pods from reaching the database except one backend tier","Enforcing non-root Pods across a whole namespace","Auditing who may read Secrets"],avoid:[{when:"A small lab cluster where you are the only user",instead:"your kubeconfig admin identity, with a plan to add RBAC before sharing",why:"Hand-writing bindings slows learning and adds no safety for a single local user."},{when:"You rely on NetworkPolicy with Flannel as the CNI",instead:"Calico, Cilium, or another CNI that enforces policy",why:"Flannel accepts the objects but does not enforce them, so the Pods stay open."}]},alternatives:{baseline:"RBAC + Pod Security + NetworkPolicy",rows:[{approach:"ABAC or Node authorization only",pros:["Simple for one operator"],cons:["No per-namespace roles","Hard to audit"],performance:"No meaningful difference",ecosystem:"Legacy setups",bestFor:"Not recommended for shared clusters"},{approach:"Service mesh authorization",pros:["mTLS identity between services","Fine-grained L7 policies"],cons:["Sidecars or eBPF agents to run","Steeper learning curve"],performance:"Extra proxy hop or eBPF overhead",ecosystem:"Istio, Linkerd, Cilium mesh",bestFor:"Zero-trust traffic between many services"},{approach:"Policy engines such as Kyverno or OPA Gatekeeper",pros:["Custom rules beyond the three profiles","Audit mode before enforce"],cons:["Extra controllers to manage","Rules need testing"],performance:"Admission latency on create and update",ecosystem:"Large policy libraries",bestFor:"Organization-wide compliance rules"}]},references:[{title:"Kubernetes documentation: RBAC Authorization",url:"https://kubernetes.io/docs/reference/access-authn-authz/rbac/",kind:"official"},{title:"Kubernetes documentation: Pod Security Standards",url:"https://kubernetes.io/docs/concepts/security/pod-security-standards/",kind:"official"},{title:"Kubernetes documentation: Network Policies",url:"https://kubernetes.io/docs/concepts/services-networking/network-policies/",kind:"official"},{title:"Kubernetes documentation: Service Accounts",url:"https://kubernetes.io/docs/concepts/security/service-accounts/",kind:"official"},{title:"Kubernetes documentation: Encrypting Data at Rest",url:"https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/",kind:"official"}]},{id:"a4-delivery-gitops-and-observability",title:"Delivery, GitOps, and Observability",plainSummary:"Delivery tools move changes into the cluster safely, and monitoring shows what the running system is doing before users complain.",analogy:"A release is a restaurant menu change: the old dish stays available until the new one is ready to serve. The comparison stops at rollback: Kubernetes stops a stuck rollout, but it does not undo it unless you run the undo command or your GitOps tool reverts Git.",estimatedMinutes:18,tags:["delivery","helm","kustomize","observability"],explanation:[{type:"p",text:"A Deployment update is a controlled replacement of Pods. The `strategy` field sets the pace. `maxSurge` allows extra Pods during the change. `maxUnavailable` allows missing Pods. A Pod counts as ready only after its readiness probe passes and `minReadySeconds` has elapsed."},{type:"code",lang:"yaml",caption:"A cautious rollout with a deadline",code:`spec:
  minReadySeconds: 5
  progressDeadlineSeconds: 120   # mark Progressing=False if stuck
  revisionHistoryLimit: 5        # old ReplicaSets kept for rollback
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0`},{type:"p",text:"When a rollout stalls, the Deployment reports `Progressing=False` with reason `ProgressDeadlineExceeded`. The old Pods keep serving. Run `kubectl rollout undo deployment/api` to return to the previous ReplicaSet, or `kubectl rollout history` to pick a revision."},{type:"h",text:"Helm and Kustomize"},{type:"p",text:"Helm packages Kubernetes files as a chart with templates and a `values.yaml` file. Each install is a release, stored as a Secret in the namespace. `helm upgrade --install` is idempotent. `helm rollback` returns to a previous release revision. Helm renders templates with the Go template language, so charts can be flexible but harder to read."},{type:"p",text:"Kustomize edits plain YAML without templates. You keep a `base/` folder and `overlays/` for each environment. A `kustomization.yaml` holds the resources and patches. It is built into kubectl, so `kubectl apply -k overlays/prod` works with no extra tool."},{type:"code",lang:"yaml",caption:"A Kustomize base and a prod overlay",code:`# base/kustomization.yaml
resources:
  - deployment.yaml
  - service.yaml
---
# overlays/prod/kustomization.yaml
resources:
  - ../../base
namespace: shop-prod
images:
  - name: ghcr.io/example/api
    newTag: 1.5.0
replicas:
  - name: api
    count: 4
patches:
  - path: resources-patch.yaml`},{type:"h",text:"GitOps"},{type:"p",text:"In GitOps, a Git repository is the source of truth for cluster state. A controller such as Argo CD or Flux watches the repository and applies differences to the cluster. Drift is corrected automatically. Rollback becomes a revert commit. Protect the repository branch and require review on changes."},{type:"h",text:"What to monitor"},{type:"table",head:["Signal","Source","What it tells you"],rows:[["CPU and memory by Pod","metrics-server, cAdvisor, Prometheus","Whether requests and limits match real use"],["Object state and restarts","kube-state-metrics","CrashLoopBackOff, Pending Pods, failed Jobs"],["Container logs","kubectl logs, Loki, or a log store","Why the app exited or refused a request"],["Traces","OpenTelemetry SDK and collector","Which service in a chain is slow"],["Alerts","Prometheus rules and Alertmanager","User-visible symptoms such as error rate and latency"]]},{type:"p",text:"Alert on symptoms that users feel, such as high error rate or slow checkout. Use restarts and Pending Pods as warnings. A restarted Pod that still serves traffic is noise. `kubectl top pods` needs metrics-server. Full history and alerting need Prometheus or a managed service."}],diagram:{engine:"animated-svg",title:"From a Git commit to a verified rollout",caption:"CI builds and scans the image. GitOps applies the change. Kubernetes rolls Pods and reports health back to monitoring.",steps:[{label:"Commit and CI",detail:"A pull request changes the image tag in the overlay. CI builds, scans, and pushes ghcr.io/example/api:1.5.0."},{label:"GitOps sync",detail:"Argo CD or Flux detects the new commit, renders Kustomize or Helm, and applies the difference to the cluster."},{label:"Rolling update",detail:"The Deployment starts one new Pod. Because maxUnavailable is 0, old Pods stay until the new one is Ready."},{label:"Verify",detail:"Readiness passes and the rollout completes. If readiness fails, progressDeadlineSeconds expires and the old ReplicaSet keeps serving."},{label:"Observe",detail:"Prometheus scrapes metrics. Error rate and latency alerts stay quiet. The new revision shows in dashboards and rollout history."}],staticFrame:"A pipeline from Git commit through CI, GitOps sync, rolling update, verification, and monitoring dashboards."},examples:[{title:"Inspect and undo a rollout",lang:"bash",linux:`kubectl rollout history deployment/api
kubectl rollout undo deployment/api --to-revision=3
kubectl rollout status deployment/api`,windows:`kubectl rollout history deployment/api
kubectl rollout undo deployment/api --to-revision=3
kubectl rollout status deployment/api`,explain:"History lists revisions stored as old ReplicaSets. Undo creates a new revision from the chosen one.",output:`deployment.apps/api
REVISION  CHANGE-CAUSE
3         <none>
4         <none>
deployment.apps/api rolled back
deployment "api" successfully rolled out`},{title:"Install and upgrade a chart",lang:"bash",linux:`helm repo add podinfo https://stefanprodan.github.io/podinfo
helm upgrade --install podinfo podinfo/podinfo --namespace demo --create-namespace --set replicaCount=2 --wait`,windows:`helm repo add podinfo https://stefanprodan.github.io/podinfo
helm upgrade --install podinfo podinfo/podinfo --namespace demo --create-namespace --set replicaCount=2 --wait`,explain:"`--install` creates the release if it is missing. `--wait` blocks until Pods, Services, and other resources are ready.",output:`"podinfo" has been added to your repositories
Release "podinfo" does not exist. Installing it now.
NAME: podinfo
NAMESPACE: demo
STATUS: deployed
REVISION: 1`}],terminal:{welcome:"A safe simulator for rollout, Helm, and metrics commands. Try `kubectl rollout history` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl rollout history",description:"List the revisions of a Deployment.",linux:"kubectl rollout history deployment/api",windows:"kubectl rollout history deployment/api",output:`deployment.apps/api
REVISION  CHANGE-CAUSE
2         <none>
3         <none>
4         <none>`},{name:"kubectl rollout restart",description:"Restart every Pod in a Deployment one by one without changing the image.",linux:"kubectl rollout restart deployment/api",windows:"kubectl rollout restart deployment/api",output:"deployment.apps/api restarted",note:"This is the right action after you change a ConfigMap or Secret that feeds env vars."},{name:"kubectl top nodes",description:"Show current CPU and memory use for each node; needs metrics-server.",linux:"kubectl top nodes",windows:"kubectl top nodes",output:`NAME                    CPU(cores)   CPU%   MEMORY(bytes)   MEMORY%
k8s-lab-control-plane   68m          3%     812Mi           21%
k8s-lab-worker          141m         7%     1024Mi          26%`},{name:"helm status",description:"Show the state and notes of a Helm release.",linux:"helm status podinfo --namespace demo",windows:"helm status podinfo --namespace demo",output:`NAME: podinfo
LAST DEPLOYED: Sat Dec 19 09:14:02 2026
NAMESPACE: demo
STATUS: deployed
REVISION: 1
DESCRIPTION: Upgrade complete
RESOURCES:
  ==> v1/Deployment
  NAME: podinfo
  ==> v1/Service
  NAME: podinfo`},{name:"helm rollback",description:"Return a release to a previous revision.",linux:"helm rollback podinfo 1 --namespace demo",windows:"helm rollback podinfo 1 --namespace demo",output:"Rollback was a success! Happy Helming!"},{name:"kubectl apply -k",description:"Apply a Kustomize overlay folder to the cluster.",linux:"kubectl apply -k overlays/prod",windows:"kubectl apply -k overlays/prod",output:`namespace/shop-prod configured
deployment.apps/api configured
service/api unchanged
httproute.gateway.networking.k8s.io/shop configured`,note:"kubectl apply -k uses the Kustomize version built into kubectl."},{name:"kubectl get events --field-selector",description:"Show only warning events across the namespace.",linux:"kubectl get events --field-selector type=Warning",windows:"kubectl get events --field-selector type=Warning",output:`LAST SEEN   TYPE      REASON    OBJECT                   MESSAGE
3m          Warning   Unhealthy pod/api-6d8f5c7b9-x2lqp  Readiness probe failed: HTTP probe failed with statuscode: 503
2m          Normal    Pulling   pod/api-6d8f5c7b9-x2lqp  Pulling image "ghcr.io/example/api:1.5.0"`}]},useCases:{good:["Zero-downtime releases with readiness gates and surge capacity","One chart or overlay reused across dev, staging, and production","Audited, revertible deployments through GitOps","Alerting on user-facing error rate and latency"],avoid:[{when:"A tiny static site with one container and no team",instead:"a single Deployment applied by kubectl or CI",why:"Helm templates and a GitOps controller add learning and maintenance cost without a second environment to manage."},{when:"Argo CD and a Helm chart for the same app with no clear owner",instead:"pick one source of truth",why:"Two tools managing the same fields fight each other and cause flapping updates."}]},alternatives:{baseline:"Kustomize + GitOps",rows:[{approach:"Helm charts",pros:["Reusable parameterized packages","Release versioning and rollback"],cons:["Template errors appear at render time","Values sprawl across environments"],performance:"Render time is negligible",ecosystem:"Large chart catalog",bestFor:"Distributing software to many users"},{approach:"Plain kubectl apply per folder",pros:["Easiest to read","No extra tooling"],cons:["No drift detection","Manual per-environment edits"],performance:"Immediate",ecosystem:"Any cluster",bestFor:"Labs and very small deployments"},{approach:"CI push pipeline without GitOps",pros:["Familiar to most teams","Works with any CI"],cons:["Drift is invisible","Credentials live in CI"],performance:"Immediate after pipeline run",ecosystem:"Every CI system",bestFor:"Teams that cannot run an in-cluster controller"}]},references:[{title:"Kubernetes documentation: Deployments (rolling updates)",url:"https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",kind:"official"},{title:"Helm documentation",url:"https://helm.sh/docs/",kind:"official"},{title:"Kustomize documentation",url:"https://kubectl.docs.kubernetes.io/guides/introduction/kustomize/",kind:"official"},{title:"Kubernetes documentation: Resource metrics pipeline",url:"https://kubernetes.io/docs/tasks/debug/debug-cluster/resource-metrics-pipeline/",kind:"official"},{title:"Kubernetes documentation: System metrics",url:"https://kubernetes.io/docs/concepts/cluster-administration/system-metrics/",kind:"official"}]}]},{id:"deep",title:"Deep — Internals and Mastery",level:3,summary:"After this tier you can explain and debug how the control plane, networking, kubelet, storage, extension APIs, and upgrades work under the hood.",assumes:"You have operated clusters and used probes, RBAC, NetworkPolicy, Ingress or Gateway API, and rollouts in practice.",modules:[{id:"d1-control-plane-etcd-and-controller-internals",title:"Control Plane Internals: etcd, Events, and Controllers",plainSummary:"The control plane keeps the cluster's goal in one database, and small loops keep checking that the real cluster matches it.",analogy:"The API server is a clerk at a single ledger. Nobody changes the cluster except through the clerk, and the clerk also announces each change to everyone watching. The comparison stops at the ledger: etcd is copied across several machines, and most copies must agree before a write succeeds.",estimatedMinutes:22,tags:["internals","etcd","controllers"],explanation:[{type:"p",text:"Every object you create ends up as a key in etcd (a distributed key-value store). The API server is the only component that talks to etcd. Everything else, including the scheduler, controllers, and kubelets, uses the API server over HTTPS."},{type:"h",text:"How etcd stores objects"},{type:"p",text:"Keys look like `/registry/pods/default/web-6c9f7b8d5d-2xk4p`. Each write creates a new revision (a global version counter), so old versions stay readable until a compaction removes them. That is how a client can resume a watch from a known `resourceVersion`."},{type:"p",text:"etcd uses the Raft protocol. A write needs a majority of members, called a quorum. A three-member cluster survives one member failure, and a five-member cluster survives two. Adding a fourth member does not raise fault tolerance. Each node runs etcd as a static Pod on kubeadm clusters, with its data under `/var/lib/etcd`."},{type:"p",text:"Snapshots are your backup. `etcdctl snapshot save` copies the state and the revision history. Test the restore path before you need it. etcd also has a default storage quota and refuses writes when the database grows too large without compaction."},{type:"code",lang:"bash",caption:"Check etcd health and take a snapshot",linux:`sudo etcdctl --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key endpoint status --write-out=table
sudo etcdctl --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key snapshot save /var/backups/etcd-2026-12-19.db`,windows:`docker exec k8s-lab-control-plane etcdctl --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key endpoint status --write-out=table
docker exec k8s-lab-control-plane etcdctl --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key snapshot save /var/lib/etcd/etcd-2026-12-19.db`,note:"On a kind node, etcd runs inside the control-plane container. Use docker exec instead of sudo. Real clusters use kubeadm's certificates."},{type:"h",text:"The API request pipeline"},{type:"list",ordered:!0,items:["Authentication turns the credential or certificate into a user name and groups.","Authorization runs RBAC, Node, or webhook authorizers in order and stops at the first allow.","Mutating admission runs built-in defaults and webhooks, then the object is validated.","Validating admission runs schemas, ValidatingAdmissionPolicy rules, and webhooks.","The object is encoded and written to etcd, then the change is broadcast through the watch cache."]},{type:"p",text:"The watch cache keeps a rolling window of recent changes per resource. A LIST reads from it cheaply, and a WATCH streams changes after a `resourceVersion`. That is why a controller never polls etcd directly."},{type:"h",text:"Controllers and the reconcile loop"},{type:"p",text:"A controller is a loop with three parts: an informer (a local cache kept fresh by LIST and WATCH), a work queue, and a reconcile function. The function receives a key such as `default/web` and reads the current objects. It then computes the smallest change that moves reality toward the desired state. Level-triggered design means a missed event is harmless: the next resync catches up."},{type:"code",lang:"go",caption:"The shape of a reconcile function in controller-runtime",code:`func (r *ShopReconciler) Reconcile(ctx context.Context, req ctrl.Request) (ctrl.Result, error) {
    var shop shopv1.Shop
    if err := r.Get(ctx, req.NamespacedName, &shop); err != nil {
        if apierrors.IsNotFound(err) {
            return ctrl.Result{}, nil // deleted: nothing left to do
        }
        return ctrl.Result{}, err
    }

    // Compare the desired Deployment with the live one.
    var deploy appsv1.Deployment
    err := r.Get(ctx, types.NamespacedName{Name: shop.Name + "-web", Namespace: shop.Namespace}, &deploy)
    if apierrors.IsNotFound(err) {
        if err := r.Create(ctx, buildDeployment(&shop)); err != nil {
            return ctrl.Result{}, err // the queue retries with backoff
        }
        return ctrl.Result{}, nil
    }
    if err != nil {
        return ctrl.Result{}, err
    }
    if !metav1.IsControlledBy(&deploy, &shop) {
        // Own it so Kubernetes garbage-collects it when the Shop is deleted.
        if err := controllerutil.SetControllerReference(&shop, &deploy, r.Scheme); err != nil {
            return ctrl.Result{}, err
        }
        return ctrl.Result{}, r.Update(ctx, &deploy)
    }
    return ctrl.Result{}, nil
}`},{type:"p",text:"Every write on an object carries its `resourceVersion`. If two writers change the same object, the second gets HTTP 409 Conflict. Retry by reading again. This optimistic concurrency check is what keeps controllers from overwriting each other."},{type:"p",text:"The kube-controller-manager runs many controllers in one binary: Deployment, ReplicaSet, StatefulSet, Job, CronJob, Node, EndpointSlice, and the garbage collector. High availability comes from leader election: one replica holds a Lease object and renews it, and the others wait on standby."},{type:"code",lang:"bash",caption:"See leader leases and control-plane pods",linux:`kubectl get leases -n kube-system
kubectl get pods -n kube-system -l tier=control-plane -o wide`,windows:`kubectl get leases -n kube-system
kubectl get pods -n kube-system -l tier=control-plane -o wide`,explain:"Leases show which kube-controller-manager or kube-scheduler replica is active. Control-plane pods on kubeadm clusters are static Pods started by the kubelet from /etc/kubernetes/manifests.",output:`NAME                      HOLDER                     AGE
kube-controller-manager   k8s-lab-control-plane_2f1a   42m
kube-scheduler            k8s-lab-control-plane_9c4e   42m
NAME                                      READY   STATUS    RESTARTS   AGE
etcd-k8s-lab-control-plane                1/1     Running   0          43m
kube-apiserver-k8s-lab-control-plane      1/1     Running   0          43m
kube-controller-manager-k8s-lab-control-plane  1/1  Running  0  43m
kube-scheduler-k8s-lab-control-plane      1/1     Running   0          43m`},{type:"callout",variant:"warning",text:"Never edit objects in etcd by hand. The API server caches validated state, and direct writes skip admission and can corrupt invariants."}],diagram:{engine:"animated-svg",title:"A write travels to etcd and back out as a watch event",caption:"The API server is the only writer to etcd. Controllers keep a local cache in sync through LIST and WATCH.",steps:[{label:"Request arrives",detail:"kubectl sends a PATCH for the Deployment. The API server authenticates the user and checks RBAC."},{label:"Admission and validation",detail:"Defaults are applied, schema validation passes, and the new object is compared with the stored object."},{label:"Raft commit",detail:"The API server sends the write to etcd. The etcd leader copies it to a majority and returns a new revision."},{label:"Watch cache update",detail:"The API server updates its watch cache and sends a watch event to every client watching Deployments."},{label:"Controller enqueue",detail:"The Deployment controller's informer updates its cache and adds default/web to the work queue."},{label:"Reconcile and status",detail:"The controller creates a ReplicaSet. The API server assigns it a resourceVersion, and the Deployment status is patched through the /status subresource."}],staticFrame:"kubectl to API server to etcd commit, then watch events out to a controller informer, work queue, and reconcile loop."},examples:[{title:"Inspect a resourceVersion and a conflict",lang:"bash",linux:`kubectl get deployment web -o jsonpath='{.metadata.resourceVersion}'
kubectl patch deployment web -p '{"metadata":{"labels":{"team":"shop"}}}'
kubectl get deployment web -o jsonpath='{.metadata.resourceVersion}'`,windows:`kubectl get deployment web -o jsonpath='{.metadata.resourceVersion}'
kubectl patch deployment web -p '{"metadata":{"labels":{"team":"shop"}}}'
kubectl get deployment web -o jsonpath='{.metadata.resourceVersion}'`,explain:"Each successful write bumps the resourceVersion. A conditional update sends the old value and gets 409 Conflict if someone else wrote first.",output:`48120
deployment.apps/web patched
48151`},{title:"Check the ready state of the control plane",lang:"bash",linux:"kubectl get --raw='/readyz?verbose'",windows:"kubectl get --raw='/readyz?verbose'",explain:"`readyz` runs each API server health check. A failing check names the component, such as etcd or the ping check.",output:`[+]ping ok
[+]log ok
[+]etcd ok
[+]poststarthook/start-kube-apiserver-admission-initializer ok
readyz check passed`}],terminal:{welcome:"A safe simulator for control-plane inspection. Try `kubectl get pods -n kube-system` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl get pods -n kube-system",description:"List the control-plane and add-on Pods.",linux:"kubectl get pods -n kube-system",windows:"kubectl get pods -n kube-system",output:`NAME                                       READY   STATUS    RESTARTS   AGE
coredns-7db6d8ff4d-4nq2l                   1/1     Running   0          43m
etcd-k8s-lab-control-plane                 1/1     Running   0          44m
kube-apiserver-k8s-lab-control-plane       1/1     Running   0          44m
kube-controller-manager-k8s-lab-control-plane  1/1 Running 0          44m
kube-proxy-8x2ld                            1/1     Running   0          44m
kube-scheduler-k8s-lab-control-plane       1/1     Running   0          44m`},{name:"kubectl get leases",description:"Show which control-plane replica holds each leader lease.",linux:"kubectl get leases -n kube-system",windows:"kubectl get leases -n kube-system",output:`NAME                      HOLDER                         AGE
kube-controller-manager   k8s-lab-control-plane_2f1a     44m
kube-scheduler            k8s-lab-control-plane_9c4e     44m
apiserver-7f9b8c6d5-abcde  k8s-lab-control-plane_71d0     44m`},{name:"kubectl get --raw readyz",description:"Run every API server readiness check.",linux:"kubectl get --raw='/readyz?verbose'",windows:"kubectl get --raw='/readyz?verbose'",output:`[+]ping ok
[+]log ok
[+]etcd ok
[+]poststarthook/start-kube-apiserver-admission-initializer ok
readyz check passed`},{name:"etcdctl endpoint status",description:"Show the etcd member, its leader, and the database size.",linux:"docker exec k8s-lab-control-plane etcdctl --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key endpoint status --write-out=table",windows:"docker exec k8s-lab-control-plane etcdctl --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key endpoint status --write-out=table",output:`+---------------------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
|         ENDPOINT          |        ID        | VERSION | DB SIZE | IS LEADER | IS LEARNER | RAFT TERM | RAFT INDEX | RAFT APPLIED INDEX | ERRORS |
+---------------------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+
| https://127.0.0.1:2379    | 6c9d8e7a5f4b3c21 | 3.5.21  |  2.4 MB |      true |      false |         2 |      14210 |              14210 |        |
+---------------------------+------------------+---------+---------+-----------+------------+-----------+------------+--------------------+--------+`},{name:"etcdctl snapshot save",description:"Write an etcd snapshot file inside the control-plane container.",linux:"docker exec k8s-lab-control-plane etcdctl --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key snapshot save /var/lib/etcd/snap-2026-12-19.db",windows:"docker exec k8s-lab-control-plane etcdctl --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key snapshot save /var/lib/etcd/snap-2026-12-19.db",output:"Snapshot saved at /var/lib/etcd/snap-2026-12-19.db",note:"A snapshot on the same machine is not a backup. Copy it to storage outside the cluster."},{name:"kubectl get componentstatuses",description:"Ask for the legacy component status report.",linux:"kubectl get componentstatuses",windows:"kubectl get componentstatuses",output:`Warning: v1 ComponentStatus is deprecated in v1.19+
NAME                 STATUS    MESSAGE   ERROR
scheduler            Healthy   ok
controller-manager   Healthy   ok
etcd-0               Healthy   ok`,note:"Use /readyz and /livez instead in new scripts."}]},useCases:{good:["Debugging why a control-plane replica is not the leader","Sizing and backing up etcd before a cluster upgrade","Writing a controller that treats events as hints and always reconciles from state","Understanding 409 Conflict errors in automation"],avoid:[{when:"A managed cluster such as EKS, GKE, or AKS where you have no etcd access",instead:"the cloud provider's control-plane metrics and audit logs",why:"The provider owns etcd, so snapshot and lease inspection are not available to you."},{when:"A two-node control plane with no quorum plan",instead:"one or three members, and keep etcd on separate fast disks",why:"Two members tolerate zero failures: losing one leaves no majority and the cluster goes read-only."}]},alternatives:{baseline:"API server + etcd + controllers",rows:[{approach:"Direct etcd reads for automation",pros:["Lowest latency for raw state"],cons:["Skips admission and RBAC","Format is not an API contract"],performance:"Fastest read",ecosystem:"Nearly no tooling supports it safely",bestFor:"Emergency inspection only"},{approach:"Aggregated API servers",pros:["Custom endpoints inside the main API","Reuse kubectl and RBAC"],cons:["A service to run and scale","Extra failure mode"],performance:"One more network hop",ecosystem:"Metrics Server and KubeVirt use it",bestFor:"Large extension APIs with many kinds"},{approach:"Kine or other etcd shims for small clusters",pros:["Runs on SQLite or MySQL","Fits k3s single-node setups"],cons:["Less proven at scale","Different performance profile"],performance:"Fine for small clusters",ecosystem:"k3s and lightweight distributions",bestFor:"Edge and development clusters"}]},references:[{title:"Kubernetes documentation: Kubernetes API concepts",url:"https://kubernetes.io/docs/reference/using-api/api-concepts/",kind:"official"},{title:"Kubernetes documentation: Controllers",url:"https://kubernetes.io/docs/concepts/architecture/controller/",kind:"official"},{title:"etcd documentation: API and watch",url:"https://etcd.io/docs/v3.5/learning/api/",kind:"official"},{title:"etcd documentation: Disaster recovery",url:"https://etcd.io/docs/v3.5/op-guide/recovery/",kind:"official"},{title:"kubernetes/kubernetes: kube-apiserver reference",url:"https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/",kind:"official"},{title:"client-go shared informers (source)",url:"https://github.com/kubernetes/kubernetes/tree/master/staging/src/k8s.io/client-go/tools/cache",kind:"source"}]},{id:"d2-pod-networking-cni-and-service-routing",title:"Networking Internals: CNI, kube-proxy, and eBPF",plainSummary:"Every Pod gets its own address, and each machine runs network rules that send traffic for a Service to a working Pod.",analogy:"A Service is a phone number that a switchboard rewrites to a real extension for each call. The comparison stops at the switchboard's location: the rules live on every machine in the cluster, not in one central place.",estimatedMinutes:22,tags:["internals","networking","cni","ebpf"],explanation:[{type:"p",text:"The Kubernetes network model has three rules. Every Pod gets its own IP. Any Pod can reach any other Pod without network address translation (NAT, rewriting addresses at a gateway). Nodes can reach Pods. A CNI plugin (Container Network Interface, the plugin that wires Pods into the network) makes these rules true."},{type:"h",text:"The packet path between Pods"},{type:"p",text:"Each container has `eth0` inside its own network namespace. A veth pair (a virtual cable with two ends) links that `eth0` to a bridge or routing table on the host. On the same node, the packet crosses the bridge. On another node, the CNI sends it across a tunnel or through an IP route."},{type:"table",head:["CNI design","How packets cross nodes","Examples"],rows:[["Overlay tunnel","Encapsulated in VXLAN or IPIP on a UDP port","Flannel VXLAN, Calico IPIP"],["Native routing","Routed by the underlay network with BGP","Calico BGP, Cilium native routing"],["eBPF data plane","Programs run inside the kernel and replace kube-proxy","Cilium"],["Cloud VPC plugin","Pods get addresses from the cloud network","AWS VPC CNI, Azure CNI"]]},{type:"p",text:"The node controller gives each node a Pod CIDR block from the cluster range, such as `10.244.0.0/24` from `10.244.0.0/16`. Service addresses come from a separate range, usually `10.96.0.0/12`, set when the cluster is created. No Pod ever has a Service IP."},{type:"h",text:"The CNI contract"},{type:"p",text:"The kubelet calls a CNI binary with `ADD`, `CHECK`, or `DEL` and a JSON config. The plugin configures the container namespace and returns the IP address. The CNI needs pod name, namespace, and sandbox ID in its arguments. Read `/etc/cni/net.d` on a node to see the active config and `/opt/cni/bin` for installed plugins."},{type:"h",text:"How a Service IP reaches a Pod"},{type:"p",text:"kube-proxy watches Services and EndpointSlices. In iptables mode it writes chains named `KUBE-SERVICES`, `KUBE-SVC-*`, and `KUBE-SEP-*`. A packet to a Service IP hits `KUBE-SVC-*`, which jumps to one endpoint chain with random probability weights, then DNAT rewrites the destination to a Pod IP. conntrack remembers the choice and reverses it on the reply."},{type:"p",text:"IPVS mode uses in-kernel load balancing tables with round-robin or least-connections scheduling. When a Service has thousands of endpoints, iptables rules grow linearly and updates get slow. IPVS and eBPF scale better in that case."},{type:"code",lang:"bash",caption:"See kube-proxy rules and endpoints",linux:`kubectl get configmap kube-proxy -n kube-system -o yaml | grep -E 'mode:|clusterCIDR|proxy-mode'
sudo iptables -t nat -L KUBE-SERVICES -n | head -n 12`,windows:"docker exec k8s-lab-control-plane iptables -t nat -L KUBE-SERVICES -n | Select-Object -First 12",note:"The container has no sudo, so Windows uses docker exec into the kind node."},{type:"h",text:"eBPF and kube-proxy replacement"},{type:"p",text:"Cilium compiles eBPF programs (small programs that run inside the Linux kernel) attached to network interfaces and sockets. With socket-level load balancing, a Pod can connect to a Service IP and get the chosen Pod address before any packet leaves. That removes one NAT step and most iptables chains. Cilium can also enforce NetworkPolicy at the identity level and export flow logs through Hubble."},{type:"callout",variant:"warning",text:"iptables NAT relies on conntrack entries. On busy nodes with many short flows, a full conntrack table drops new connections. Watch `nf_conntrack_count` and raise `nf_conntrack_max` when needed."},{type:"h",text:"DNS inside the cluster"},{type:"p",text:"CoreDNS runs as a Deployment behind a Service named `kube-dns` in `kube-system`. The kubelet writes a `resolv.conf` into each Pod with the cluster DNS server and search domains such as `default.svc.cluster.local`, `svc.cluster.local`, and `cluster.local`. The default `ndots:5` setting means a short name like `web` is tried against each search domain before being sent as an absolute name."},{type:"p",text:"Debug DNS from inside a Pod with `nslookup web` or by reading `/etc/resolv.conf`. If DNS fails for every Pod, check the CoreDNS Pods, the `kube-dns` EndpointSlice, and NetworkPolicy egress rules."}],diagram:{engine:"animated-svg",title:"A Pod connects to a Service IP",caption:"Client Pod, node rules, and a ready backend Pod. eBPF mode makes the choice earlier, at connect time.",steps:[{label:"Client resolves name",detail:"The client Pod sends a DNS query for web to the CoreDNS Service address from /etc/resolv.conf and gets 10.96.120.44."},{label:"Packet to Service IP",detail:"The client sends a packet to 10.96.120.44:80. Its veth pair carries it to the node's network stack."},{label:"Rule lookup",detail:"KUBE-SERVICES matches the Service IP and jumps to KUBE-SVC-xxxx, which picks one endpoint, for example 10.244.1.6."},{label:"DNAT",detail:"The destination is rewritten to 10.244.1.6:80. conntrack stores the mapping for the reply."},{label:"Cross-node delivery",detail:"The CNI routes or tunnels the packet to the node that owns 10.244.1.6. The reply flows back through the same conntrack entry."}],staticFrame:"Client Pod, CoreDNS, node iptables chains KUBE-SERVICES, KUBE-SVC, KUBE-SEP, and backend Pod with a conntrack entry linking the pair."},examples:[{title:"Inspect a Pod's network inside the cluster",lang:"bash",linux:`kubectl exec -it web-6c9f7b8d5d-2xk4p -- ip addr show eth0
kubectl exec -it web-6c9f7b8d5d-2xk4p -- cat /etc/resolv.conf`,windows:`kubectl exec -it web-6c9f7b8d5d-2xk4p -- ip addr show eth0
kubectl exec -it web-6c9f7b8d5d-2xk4p -- cat /etc/resolv.conf`,explain:"The Pod has its own address, and its resolver points at the CoreDNS Service IP with search domains for the namespace.",output:`2: eth0@if14: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    link/ether 4a:2b:9c:1d:7e:33 brd ff:ff:ff:ff:ff:ff
    inet 10.244.1.5/24 brd 10.244.1.255 scope global eth0
nameserver 10.96.0.10
search default.svc.cluster.local svc.cluster.local cluster.local
options ndots:5`},{title:"Run a DNS and connectivity check from a temporary Pod",lang:"bash",linux:"kubectl run nettest --image=busybox:1.36 --rm -it --restart=Never -- sh -c 'nslookup web && wget -qO- http://web:80 | head -n 2'",windows:"kubectl run nettest --image=busybox:1.36 --rm -it --restart=Never -- sh -c 'nslookup web && wget -qO- http://web:80 | head -n 2'",explain:"These two checks separate DNS problems from routing problems. If the name resolves and the HTTP call fails, inspect the Service selector and endpoints.",output:`Server:    10.96.0.10
Address 1: 10.96.0.10 kube-dns.kube-system.svc.cluster.local

Name:      web
Address 1: 10.96.120.44 web.default.svc.cluster.local
<!DOCTYPE html>
<html>`,note:"PowerShell users: the single quotes are passed to the container shell, so the command works unchanged."}],terminal:{welcome:"A safe simulator for networking inspection. Try `kubectl get pods -n kube-system -l k8s-app=kube-dns` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl get pods -n kube-system -l k8s-app=kube-dns",description:"Check that the CoreDNS Pods are running.",linux:"kubectl get pods -n kube-system -l k8s-app=kube-dns",windows:"kubectl get pods -n kube-system -l k8s-app=kube-dns",output:`NAME                       READY   STATUS    RESTARTS   AGE
coredns-7db6d8ff4d-4nq2l   1/1     Running   0          46m
coredns-7db6d8ff4d-t9x7w   1/1     Running   0          46m`},{name:"kubectl exec -- ip addr",description:"Show a Pod's network interface and address.",linux:"kubectl exec -it web-6c9f7b8d5d-2xk4p -- ip addr show eth0",windows:"kubectl exec -it web-6c9f7b8d5d-2xk4p -- ip addr show eth0",output:`2: eth0@if14: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500
    link/ether 4a:2b:9c:1d:7e:33 brd ff:ff:ff:ff:ff:ff
    inet 10.244.1.5/24 brd 10.244.1.255 scope global eth0`},{name:"kubectl exec -- cat /etc/resolv.conf",description:"Show the DNS settings inside a Pod.",linux:"kubectl exec -it web-6c9f7b8d5d-2xk4p -- cat /etc/resolv.conf",windows:"kubectl exec -it web-6c9f7b8d5d-2xk4p -- cat /etc/resolv.conf",output:`nameserver 10.96.0.10
search default.svc.cluster.local svc.cluster.local cluster.local
options ndots:5`},{name:"kubectl get endpointslices kubernetes",description:"Show the endpoints of the built-in kubernetes Service.",linux:"kubectl get endpointslices kubernetes",windows:"kubectl get endpointslices kubernetes",output:`NAME              ADDRESSTYPE   PORTS   ENDPOINTS                                               AGE
kubernetes        IPv4          6443    172.18.0.3                                              48m`},{name:"docker exec -- ls /etc/cni/net.d",description:"List the CNI config files on a kind node.",linux:"docker exec k8s-lab-worker ls /etc/cni/net.d",windows:"docker exec k8s-lab-worker ls /etc/cni/net.d",output:"10-kindnet.conflist",note:"kind uses kindnet, a simple CNI that does not enforce NetworkPolicy. Install Calico or Cilium to test policies locally."},{name:"kubectl get configmap kube-proxy",description:"Read the kube-proxy mode from its ConfigMap.",linux:"kubectl get configmap kube-proxy -n kube-system -o jsonpath='{.data.config\\.conf}'",windows:"kubectl get configmap kube-proxy -n kube-system -o jsonpath='{.data.config\\.conf}'",output:`apiVersion: kubeproxy.config.k8s.io/v1alpha1
kind: KubeProxyConfiguration
mode: iptables
clusterCIDR: 10.244.0.0/16
clientConnection:
  kubeconfig: /var/lib/kube-proxy/kubeconfig.conf`},{name:"nslookup inside a Pod",description:"Resolve a Service name from inside a Pod.",linux:"kubectl exec -it web-6c9f7b8d5d-2xk4p -- nslookup web",windows:"kubectl exec -it web-6c9f7b8d5d-2xk4p -- nslookup web",output:`Server:    10.96.0.10
Address:   10.96.0.10:53

Name:      web
Address:   10.96.120.44`,note:"The nginx image includes nslookup. Some minimal images do not, so use a busybox or netshoot Pod instead."}]},useCases:{good:["Choosing a CNI that fits scale and policy needs","Debugging a Service that has endpoints but does not answer","Planning Pod and Service CIDR ranges so they do not overlap the office or VPC network","Replacing kube-proxy with eBPF in large clusters for latency and scale"],avoid:[{when:"Changing the Service CIDR on a running cluster",instead:"plan it at cluster creation",why:"Every Pod's DNS config and the API server flags embed the range. Changing it later needs a full rebuild."},{when:"Running two CNI plugins at once by editing /etc/cni/net.d",instead:"one CNI plugin per cluster, plus chained plugins in one config file",why:"Two independent plugins fight over addresses and routes."}]},alternatives:{baseline:"iptables kube-proxy + Calico",rows:[{approach:"IPVS kube-proxy",pros:["Fast updates with many endpoints","Multiple load-balancing algorithms"],cons:["Kernel module dependency","Not the default on most installs"],performance:"Better at thousands of Services",ecosystem:"Common on older large clusters",bestFor:"Clusters with very many Services"},{approach:"nftables kube-proxy mode",pros:["Replaces the iptables stack","Cleaner rule sets"],cons:["Newer, so fewer field reports"],performance:"Comparable to iptables for small sets",ecosystem:"Graduated from beta during 2025",bestFor:"New clusters on modern kernels"},{approach:"Cilium eBPF kube-proxy replacement",pros:["No iptables chains","Rich L7 policy and flow visibility"],cons:["Needs a modern kernel","More concepts to learn"],performance:"Lower latency and higher connection rate",ecosystem:"Large, backed by the CNCF",bestFor:"Large clusters and zero-trust networking"}]},references:[{title:"Kubernetes documentation: Cluster Networking",url:"https://kubernetes.io/docs/concepts/cluster-administration/networking/",kind:"official"},{title:"CNI specification",url:"https://github.com/containernetworking/cni/blob/main/SPEC.md",kind:"spec"},{title:"Kubernetes documentation: Virtual IPs and Service Proxies",url:"https://kubernetes.io/docs/reference/networking/virtual-ips/",kind:"official"},{title:"Kubernetes documentation: DNS for Services and Pods",url:"https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/",kind:"official"},{title:"Cilium documentation: eBPF datapath",url:"https://docs.cilium.io/en/stable/network/ebpf/",kind:"official"}]},{id:"d3-kubelet-cri-cgroups-and-storage-internals",title:"Node Internals: kubelet, CRI, cgroups, and CSI",plainSummary:"On every machine, a small agent asks the container runtime to start Pods, applies their resource limits, and attaches their disks.",analogy:"The kubelet is a foreman who never lays bricks. It reads the work order, hires the runtime to build, and checks the result. The comparison stops at ownership: the foreman does not design the building, because the scheduler and controllers already chose what runs there.",estimatedMinutes:23,tags:["internals","kubelet","containerd","csi"],explanation:[{type:"p",text:"The kubelet is the node agent. It watches the API server for Pods where `spec.nodeName` equals its own node. For each Pod, it runs a sync loop. The loop compares the Pod spec with what the runtime reports and makes changes until they match. It never talks to etcd directly."},{type:"h",text:"From Pod spec to container"},{type:"list",ordered:!0,items:["The kubelet creates a Pod sandbox through the Container Runtime Interface (CRI). The sandbox is a `pause` container that holds the network namespace.","The CNI plugin configures networking inside that namespace and gives the Pod its IP address.","For each container in the Pod, the kubelet asks the CRI to pull the image if needed and start the container with mounts, env vars, and limits.","A Pod Lifecycle Event Generator (PLEG) reports container and sandbox changes so the sync loop reacts quickly."]},{type:"p",text:"CRI is a gRPC API with two services: RuntimeService for pods and containers, and ImageService for images. containerd and CRI-O implement it. The Docker shim was removed in Kubernetes 1.24, so Docker Engine is no longer a supported runtime directly. containerd pulls an OCI image, runs `runc` (or `crun`) to create the container, and applies the OCI runtime spec."},{type:"code",lang:"bash",caption:"Inspect Pods and containers from the node side",linux:`sudo crictl pods
sudo crictl ps
sudo crictl logs <container-id>`,windows:`docker exec k8s-lab-worker crictl pods
docker exec k8s-lab-worker crictl ps`,note:"crictl talks to the CRI socket on a real node and needs root. On kind, use docker exec into the node container. The logs command needs a real container ID."},{type:"h",text:"cgroups v2 and limits"},{type:"p",text:"The kubelet creates a cgroup (a kernel grouping that limits and accounts for resources) under `/sys/fs/cgroup/kubepods.slice`. Pods get slices by QoS class: `kubepods-burstable.slice`, `kubepods-besteffort.slice`, and `kubepods-guaranteed.slice`. Inside, each container has `memory.max`, `memory.high`, `cpu.max`, and `cpu.weight`."},{type:"p",text:"Memory is strict. Crossing `memory.max` triggers the kernel OOM killer, and the container exits with code 137. CPU is a rate. The `cpu.max` quota throttles the process within each 100ms period. A CPU-throttled container is slow, not dead. Watch metrics such as `container_cpu_cfs_throttled_seconds_total`."},{type:"p",text:"The kubelet also protects the node. The eviction manager watches signals such as `memory.available` and `nodefs.available`. Under pressure it first evicts BestEffort Pods, then Burstable Pods that exceed their requests, and it refuses new BestEffort Pods. The image garbage collector removes unused images when disk use passes a high threshold, such as 85%."},{type:"h",text:"Restarts, backoff, and Pod status"},{type:"p",text:"A Pod moves from `Pending` to `Running` once its sandbox and containers start. If a container exits and `restartPolicy` is `Always`, the kubelet restarts it with exponential backoff starting at 10 seconds and capped at 5 minutes. The Pod shows `CrashLoopBackOff` while waiting. A Job Pod with `restartPolicy: Never` ends as `Failed` or `Succeeded`."},{type:"h",text:"Storage: the CSI flow"},{type:"p",text:"The Container Storage Interface (CSI) lets storage vendors plug in drivers without editing Kubernetes. The kubelet's volume manager does the node side. A CSI driver has an external-provisioner and an attach/detach controller for the cluster side, and a node plugin that the kubelet calls over a Unix socket."},{type:"table",head:["Stage","Who calls it","What happens"],rows:[["Provision","External provisioner","Creates a cloud disk when a PVC bound to the StorageClass is made"],["Attach","Attach/detach controller","Attaches the disk to the node; writes a VolumeAttachment object"],["NodeStageVolume","kubelet","Formats the disk and mounts it at a global path on the node"],["NodePublishVolume","kubelet","Bind-mounts the volume into the Pod's container path"]]},{type:"p",text:"A StorageClass with `volumeBindingMode: WaitForFirstConsumer` delays provisioning until a Pod uses the PVC. That lets the scheduler place the Pod near the storage zone. For StatefulSets, `volumeClaimTemplates` gives each Pod its own PVC, which is why the names stay stable."},{type:"p",text:"A volume can be resized in place when the StorageClass has `allowVolumeExpansion: true` and the driver supports it. Shrinking is not supported. The filesystem type matters: `ext4` and `xfs` both support online growth in current drivers."},{type:"callout",variant:"warning",text:"`hostPath` volumes point at the node's filesystem and survive Pod deletion. An attacker in a Pod with a mounted host path can often reach the node. Use it only for node agents, and prefer `restricted` Pod Security everywhere else."}],diagram:{engine:"animated-svg",title:"How the kubelet starts a Pod with a disk",caption:"The kubelet drives CRI for containers and CSI for storage. The network is wired between sandbox creation and container start.",steps:[{label:"Pod bound",detail:"The scheduler binds the Pod to the node. The kubelet's watcher sees spec.nodeName match and adds the Pod to its sync loop."},{label:"Ensure sandbox",detail:"The kubelet calls the CRI to create the Pod sandbox. containerd starts a pause container with a new network namespace."},{label:"Wire network",detail:"The kubelet calls the CNI plugin with ADD. The Pod gets an IP and routes inside the sandbox namespace."},{label:"Attach volume",detail:"The attach controller has attached the cloud disk. The CSI node plugin formats and mounts it for the Pod."},{label:"Create container",detail:"The CRI starts the app container in the sandbox cgroup with memory.max and cpu.max set from limits."},{label:"Report status",detail:"PLEG reports the running container. The kubelet patches the Pod status to Running, and the readiness probe starts."}],staticFrame:"Sequence from Pod bind to sandbox, CNI ADD, CSI mount, container start, and Pod status Running."},examples:[{title:"Read the cgroup limits of a running container",lang:"bash",linux:`docker exec k8s-lab-worker sh -c 'cat /sys/fs/cgroup/kubepods.slice/kubepods-burstable.slice/*/memory.max'
docker exec k8s-lab-worker systemctl status containerd --no-pager | head -n 5`,windows:`docker exec k8s-lab-worker sh -c 'cat /sys/fs/cgroup/kubepods.slice/kubepods-burstable.slice/*/memory.max'
docker exec k8s-lab-worker systemctl status containerd --no-pager | Select-Object -First 5`,explain:"On a cgroups v2 node the limit appears as a plain number such as 268435456, which is 256Mi in bytes.",output:`268435456
max
● containerd.service - containerd container runtime
     Loaded: loaded (/usr/lib/systemd/system/containerd.service; enabled)
     Active: active (running)`},{title:"Why was my container killed?",lang:"bash",linux:`kubectl describe pod api-7c9d8f5b-4x2lm | grep -A3 'Last State'
kubectl logs api-7c9d8f5b-4x2lm --previous --tail=5`,windows:`kubectl describe pod api-7c9d8f5b-4x2lm | Select-String -Pattern 'Last State' -Context 0,3
kubectl logs api-7c9d8f5b-4x2lm --previous --tail=5`,explain:"Exit code 137 with reason OOMKilled points to the memory limit. Raise the limit only after checking the app heap and cache sizes.",output:`    Last State:     Terminated
      Reason:       OOMKilled
      Exit Code:    137
      Started:      Sat, 19 Dec 2026 09:02:14 +0000
2026-12-19T09:06:40Z INFO processed batch of 5000 rows
2026-12-19T09:06:41Z INFO cache size 190MB
2026-12-19T09:06:42Z WARN memory pressure, allocating 80MB buffer`}],terminal:{welcome:"A safe simulator for node and runtime inspection. Try `kubectl describe node k8s-lab-worker` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl describe node",description:"Show a node's capacity, allocatable resources, and conditions.",linux:"kubectl describe node k8s-lab-worker",windows:"kubectl describe node k8s-lab-worker",output:`Name:               k8s-lab-worker
Capacity:
  cpu:                4
  memory:             4046860Ki
  pods:               110
Allocatable:
  cpu:                4
  memory:             3944460Ki
  pods:               110
Conditions:
  Type                 Status  LastHeartbeatTime
  MemoryPressure       False   Sat, 19 Dec 2026 09:20:11 +0000
  DiskPressure         False   Sat, 19 Dec 2026 09:20:11 +0000
  Ready                True    Sat, 19 Dec 2026 09:20:11 +0000
Non-terminated Pods:  (5 in total)
  Namespace   Name    CPU Requests  CPU Limits  Memory Requests  Memory Limits
  default     web-0   100m (2%)     500m (12%)  128Mi (3%)       256Mi (6%)`},{name:"crictl pods",description:"List Pod sandboxes from the node's container runtime.",linux:"docker exec k8s-lab-worker crictl pods",windows:"docker exec k8s-lab-worker crictl pods",output:`POD ID              CREATED              STATE     NAME                     NAMESPACE     ATTEMPT   RUNTIME
9f3e2a1b7c8d4       About a minute ago   Ready     web-6c9f7b8d5d-2xk4p     default       0         (default)`},{name:"crictl ps",description:"List running containers with their image and state.",linux:"docker exec k8s-lab-worker crictl ps",windows:"docker exec k8s-lab-worker crictl ps",output:`CONTAINER           IMAGE               CREATED             STATE      NAME    ATTEMPT   POD ID       POD
c1a2b3d4e5f6a       4f0ee9d6c3f2d       About a minute ago  Running    nginx   0         9f3e2a1b7c8d4  web-6c9f7b8d5d-2xk4p`},{name:"kubectl get volumeattachments",description:"List volume attachments created by the CSI attach controller.",linux:"kubectl get volumeattachments",windows:"kubectl get volumeattachments",output:`NAME                                                                   ATTACHER                PV                                         NODE             ATTACHED   AGE
csi-3f9a2e1b7c5d4e6f8a90                                               pd.csi.storage.gke.io   pvc-3f0d2e7c-9d1a-4c62-9a11-7e0f5a3d2b10   k8s-lab-worker   true       6m`},{name:"docker exec systemctl kubelet",description:"Check the kubelet service state on a kind node.",linux:"docker exec k8s-lab-worker systemctl is-active kubelet",windows:"docker exec k8s-lab-worker systemctl is-active kubelet",output:"active",note:"On kind nodes, kubelet runs under systemd inside the node container. On a kubeadm node, run systemctl is-active kubelet directly."},{name:"kubectl get pv",description:"Show PersistentVolumes, their capacity, and reclaim policy.",linux:"kubectl get pv",windows:"kubectl get pv",output:`NAME                                       CAPACITY   ACCESS MODES   RECLAIM POLICY   STATUS   CLAIM            STORAGECLASS   AGE
pvc-3f0d2e7c-9d1a-4c62-9a11-7e0f5a3d2b10   5Gi        RWO            Delete           Bound    default/api-data standard       6m`,note:"kind's local-path provisioner creates hostPath-backed volumes. They live on one node and are deleted with the cluster."}]},useCases:{good:["Diagnosing OOMKilled and CPU throttling from cgroup data","Choosing WaitForFirstConsumer storage classes for zonal disks","Running node-level agents with a narrow securityContext","Understanding why a Pod is stuck in ContainerCreating on one node"],avoid:[{when:"Using Docker Engine as the runtime for new clusters",instead:"containerd or CRI-O through CRI",why:"The Docker shim is gone since Kubernetes 1.24, and dockershim-based guides are out of date."},{when:"Backing a database with a hostPath or local-path volume that only exists on one node",instead:"a replicated storage driver or a managed database",why:"The data disappears when the Pod lands on another node or the node fails."}]},alternatives:{baseline:"kubelet + containerd + CSI",rows:[{approach:"CRI-O runtime",pros:["Small footprint","Tightly aligned with Kubernetes"],cons:["Smaller community than containerd","Fewer debugging guides"],performance:"Similar to containerd",ecosystem:"Default on OpenShift and many distros",bestFor:"OpenShift and lean node images"},{approach:"In-tree storage plugins (legacy)",pros:["No driver Pod to install"],cons:["Removed from Kubernetes core","Tied to each cloud"],performance:"Same as CSI",ecosystem:"Historical only",bestFor:"Nothing new; migrate to CSI drivers"},{approach:"Local static volumes for caches",pros:["Fast local disk","No provisioning delay"],cons:["Data is tied to a node","No replication"],performance:"Best for scratch and caches",ecosystem:"Local path provisioner, OpenEBS LocalPV",bestFor:"Rebuildable caches and scratch data"}]},references:[{title:"Kubernetes documentation: Persistent Volumes",url:"https://kubernetes.io/docs/concepts/storage/persistent-volumes/",kind:"official"},{title:"Kubernetes documentation: Nodes",url:"https://kubernetes.io/docs/concepts/architecture/nodes/",kind:"official"},{title:"Kubernetes documentation: kubelet reference",url:"https://kubernetes.io/docs/reference/command-line-tools-reference/kubelet/",kind:"official"},{title:"CSI specification",url:"https://github.com/container-storage-interface/spec/blob/master/spec.md",kind:"spec"},{title:"Linux kernel documentation: Control Group v2",url:"https://docs.kernel.org/admin-guide/cgroup-v2.html",kind:"official"},{title:"containerd documentation",url:"https://containerd.io/docs/",kind:"official"}]},{id:"d4-crds-controllers-and-admission-extensions",title:"Extending Kubernetes: CRDs, Controllers, and Admission",plainSummary:"You can teach Kubernetes new object types and new behavior by adding a definition and a small program that acts on it.",analogy:"A custom resource is a new form at the front desk, and an operator is the clerk hired to process that form. The comparison stops at storage: the form is saved by the same API server and etcd, so kubectl, RBAC, and watches work on it without changes.",estimatedMinutes:22,tags:["internals","crds","operators","admission"],explanation:[{type:"p",text:"Kubernetes has several extension points. You can add new API objects, new API endpoints, new admission checks, or new node-level features. Choose the smallest one that does the job."},{type:"table",head:["Extension point","What it adds","When to use it"],rows:[["CustomResourceDefinition (CRD)","A new object type stored in etcd","Your platform needs a new kind such as Shop or BackupSchedule"],["Admission webhook or ValidatingAdmissionPolicy","Checks or defaults on objects at create and update","Policy rules that No built-in schema can express"],["Aggregated API server","A separate server behind the main API path","Large APIs that cannot fit a CRD schema"],["Scheduler plugin or extender","A new placement rule","Custom placement logic for specialized workloads"],["CNI, CSI, CRI, device plugins","Node-level networking, storage, runtime, hardware","Infrastructure features on each node"]]},{type:"h",text:"CRDs"},{type:"p",text:"A CRD registers a new kind with the API server. After you apply it, the API server accepts the new objects and stores them in etcd. A CRD alone does nothing with the data. Something must watch those objects and act. That program is called a controller or an operator."},{type:"code",lang:"yaml",caption:"A CRD with a schema, status, and a printer column",code:`apiVersion: apiextensions.k8s.io/v1
kind: CustomResourceDefinition
metadata:
  name: shops.shop.example.org
spec:
  group: shop.example.org
  scope: Namespaced
  names:
    kind: Shop
    plural: shops
    singular: shop
    shortNames: [sh]
  versions:
    - name: v1
      served: true
      storage: true
      subresources:
        status: {}
      additionalPrinterColumns:
        - name: Replicas
          type: integer
          jsonPath: .spec.replicas
        - name: Ready
          type: boolean
          jsonPath: .status.ready
      schema:
        openAPIV3Schema:
          type: object
          properties:
            spec:
              type: object
              required: [image, replicas]
              properties:
                image:
                  type: string
                replicas:
                  type: integer
                  minimum: 1
                  maximum: 10
            status:
              type: object
              properties:
                ready:
                  type: boolean
                observedGeneration:
                  type: integer`},{type:"code",lang:"yaml",caption:"An instance of the new kind",code:`apiVersion: shop.example.org/v1
kind: Shop
metadata:
  name: corner
  namespace: default
spec:
  image: ghcr.io/example/shop:1.5.0
  replicas: 2`},{type:"h",text:"Controller rules that make operators reliable"},{type:"list",ordered:!1,items:["Reconcile from current state, not from the event. The event is only a wake-up call.","Make the reconcile function idempotent. Running it twice must produce the same result.","Set ownerReferences so children such as Deployments are deleted with the parent. Use `controllerutil.SetControllerReference` in controller-runtime.","Use finalizers for external cleanup. Add the finalizer before creating outside resources, and remove it only after cleanup succeeds.","Write status through the /status subresource. Copy `metadata.generation` into `status.observedGeneration` so users can see when the controller caught up.","Elect one leader when running several replicas. controller-runtime and client-go both provide lease-based leader election."]},{type:"p",text:"Two CRD versions need a conversion webhook. The API server calls the webhook when a client reads a stored version that differs from the requested one. Keep the storage version simple, and write conversion tests before adding a second version."},{type:"h",text:"Admission: webhooks and CEL"},{type:"p",text:"A mutating webhook may change an object. A validating webhook may only accept or reject it. Both are described by an AdmissionReview request and a response with `allowed` and optional warnings. A webhook with `failurePolicy: Fail` blocks writes when the webhook is down. That is safer for policy, but it can lock you out of the cluster if the webhook's own Pods cannot start. Exclude `kube-system` and set `namespaceSelector` carefully."},{type:"p",text:"ValidatingAdmissionPolicy is the in-process alternative. It expresses rules in CEL (Common Expression Language) and needs no webhook server. It became generally available in Kubernetes 1.30. Use it for rules about fields, such as requiring a `podSecurityContext` or limiting image registries. Use a webhook only when the rule needs external data or needs to change the object."},{type:"code",lang:"yaml",caption:"A ValidatingAdmissionPolicy that requires an owner label",code:`apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingAdmissionPolicy
metadata:
  name: require-owner-label
spec:
  failurePolicy: Fail
  matchConstraints:
    resourceRules:
      - apiGroups: ["apps"]
        apiVersions: ["v1"]
        operations: ["CREATE", "UPDATE"]
        resources: ["deployments"]
  validations:
    - expression: "has(object.metadata.labels) && 'owner' in object.metadata.labels"
      message: "Every Deployment needs an owner label."
---
apiVersion: admissionregistration.k8s.io/v1
kind: ValidatingAdmissionPolicyBinding
metadata:
  name: require-owner-label-binding
spec:
  policyName: require-owner-label
  validationActions: ["Deny"]`},{type:"code",lang:"bash",caption:"Try the policy and list your new resources",linux:`kubectl apply -f policy.yaml
kubectl create deployment noowner --image=nginx:1.28
kubectl get shops
kubectl api-resources --api-group=shop.example.org`,windows:`kubectl apply -f policy.yaml
kubectl create deployment noowner --image=nginx:1.28
kubectl get shops
kubectl api-resources --api-group=shop.example.org`,explain:"The create call is rejected with the policy message. The last command shows the new CRD kinds that the API server now serves.",output:`validatingadmissionpolicy.admissionregistration.k8s.io/require-owner-label created
validatingadmissionpolicybinding.admissionregistration.k8s.io/require-owner-label-binding created
Error from server (Forbidden): deployments.apps "noowner" is forbidden: [Every Deployment needs an owner label.]
No resources found in default namespace.
NAME    SHORTNAMES   APIVERSION               NAMESPACED   KIND
shops   [sh]         shop.example.org/v1      true         Shop`,note:"Simulated result. Real error text includes the validating admission policy name."}],diagram:{engine:"animated-svg",title:"A custom resource triggers an operator reconcile",caption:"The API server stores the custom object. The operator turns it into ordinary Kubernetes objects that other controllers then act on.",steps:[{label:"CRD registered",detail:"The CRD makes the API server serve shop.example.org/v1 Shop objects. kubectl explain now describes the schema."},{label:"Shop created",detail:"A user applies a Shop object. The API server validates it against the OpenAPI schema and stores it in etcd."},{label:"Operator notified",detail:"The operator's informer receives a watch event and adds default/corner to its work queue."},{label:"Reconcile",detail:"The operator reads the Shop, checks for a child Deployment named corner-web, and creates it with an ownerReference to the Shop."},{label:"Status patch",detail:"The Deployment controller starts Pods. The operator watches the Deployment, then patches Shop status.ready=true through /status."},{label:"Garbage collection",detail:"When the Shop is deleted, the garbage collector removes the Deployment and its Pods because they are owned by the Shop."}],staticFrame:"Shop custom resource saved by the API server, an operator creating a Deployment with an owner reference, and the garbage collector cleaning up on delete."},examples:[{title:"Inspect a CRD and explain its fields",lang:"bash",linux:`kubectl get crd shops.shop.example.org
kubectl explain shop.spec --api-version=shop.example.org/v1`,windows:`kubectl get crd shops.shop.example.org
kubectl explain shop.spec --api-version=shop.example.org/v1`,explain:"`kubectl explain` reads the CRD's OpenAPI schema. Good schemas make new kinds as usable as built-in ones.",output:`NAME                        CREATED AT
shops.shop.example.org      2026-12-19T09:26:04Z
KIND:     Shop
VERSION:  shop.example.org/v1

RESOURCE: spec <Object>

DESCRIPTION:
     <empty>
FIELDS:
   image    <string>
   replicas <integer>`},{title:"Check a custom object's status",lang:"bash",linux:`kubectl get shops
kubectl get shop corner -o jsonpath='{.status.ready}'
kubectl get deploy corner-web -o jsonpath='{.metadata.ownerReferences[0].kind}'`,windows:`kubectl get shops
kubectl get shop corner -o jsonpath='{.status.ready}'
kubectl get deploy corner-web -o jsonpath='{.metadata.ownerReferences[0].kind}'`,explain:"The printer columns come from the CRD. The owner reference ties the Deployment's lifetime to the Shop.",output:`NAME     REPLICAS   READY   AGE
corner   2          true    3m
true
Shop`}],terminal:{welcome:"A safe simulator for extension resources. Try `kubectl get crds` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl get crds",description:"List every CustomResourceDefinition installed in the cluster.",linux:"kubectl get crds",windows:"kubectl get crds",output:`NAME                        CREATED AT
certificates.cert-manager.io  2026-12-19T08:42:11Z
issuers.cert-manager.io       2026-12-19T08:42:11Z
shops.shop.example.org        2026-12-19T09:26:04Z`},{name:"kubectl apply -f crd.yaml",description:"Register the Shop kind with the API server.",linux:"kubectl apply -f crd.yaml",windows:"kubectl apply -f crd.yaml",output:"customresourcedefinition.apiextensions.k8s.io/shops.shop.example.org created"},{name:"kubectl get shops",description:"List Shop objects using the defined printer columns.",linux:"kubectl get shops",windows:"kubectl get shops",output:`NAME     REPLICAS   READY   AGE
corner   2          true    3m`},{name:"kubectl api-resources --api-group",description:"Show the kinds served by one API group.",linux:"kubectl api-resources --api-group=shop.example.org",windows:"kubectl api-resources --api-group=shop.example.org",output:`NAME    SHORTNAMES   APIVERSION               NAMESPACED   KIND
shops   [sh]         shop.example.org/v1      true         Shop`},{name:"kubectl describe crd",description:"Show the CRD's group, scope, and stored version.",linux:"kubectl describe crd shops.shop.example.org",windows:"kubectl describe crd shops.shop.example.org",output:`Name:         shops.shop.example.org
Group:        shop.example.org
Kind:         Shop
Version:      v1
Scope:        Namespaced
Subresources: status
Printer Columns:
  Replicas  .spec.replicas  integer
  Ready     .status.ready   boolean`},{name:"kubectl get validatingadmissionpolicies",description:"List in-process CEL admission policies.",linux:"kubectl get validatingadmissionpolicies",windows:"kubectl get validatingadmissionpolicies",output:`NAME                 VALIDATIONS   PARAMETERSKIND   PARAMETERSNAMESPACE   AGE
require-owner-label  1             <unset>        <unset>               9m`},{name:"kubectl explain shop.spec",description:"Read field docs generated from the CRD schema.",linux:"kubectl explain shop.spec --api-version=shop.example.org/v1",windows:"kubectl explain shop.spec --api-version=shop.example.org/v1",output:`KIND:     Shop
VERSION:  shop.example.org/v1

RESOURCE: spec <Object>

FIELDS:
   image    <string>
   replicas <integer>`}]},useCases:{good:["Packaging an app with its database and backup as one managed kind","Enforcing a naming or label policy with a CEL policy","Adding a default sidecar or annotation with a mutating webhook","Adding a custom scheduler rule for GPU or licensed software"],avoid:[{when:"A one-off batch script expressed as a CRD",instead:"a Job or a CronJob",why:"A custom kind needs a controller, schema, RBAC, and tests. Built-in workloads already cover run-once and scheduled work."},{when:"A validating webhook with failurePolicy Fail that also matches its own namespace",instead:"CEL policies, or exclude kube-system and the controller namespace",why:"If the webhook Pods cannot start, no request can pass, and the cluster cannot recover without manual steps."}]},alternatives:{baseline:"CRD + controller-runtime operator",rows:[{approach:"Helm chart only",pros:["No custom code","Fast to build"],cons:["No ongoing reconciliation","No custom status"],performance:"No controller overhead",ecosystem:"Simple packaging",bestFor:"Static apps with no runtime management"},{approach:"Aggregated API server",pros:["Full control of storage and endpoints","Supports non-etcd backends"],cons:["Much more code and infrastructure","Needs its own availability plan"],performance:"An extra service in every call path",ecosystem:"Metrics Server, KubeVirt",bestFor:"Large APIs with custom storage or protocols"},{approach:"External automation outside the cluster",pros:["Uses existing scripts and CI","No in-cluster privileges"],cons:["Misses live events","Drift is not corrected"],performance:"Runs on a schedule",ecosystem:"Any scripting tool",bestFor:"Simple periodic tasks with no state in Kubernetes"}]},references:[{title:"Kubernetes documentation: Operator pattern",url:"https://kubernetes.io/docs/concepts/extend-kubernetes/operator/",kind:"official"},{title:"Kubernetes documentation: Custom Resources",url:"https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/",kind:"official"},{title:"Kubernetes documentation: Validating Admission Policy",url:"https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/",kind:"official"},{title:"Kubernetes documentation: Extensible Admission Controllers",url:"https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/",kind:"official"},{title:"Kubebuilder book",url:"https://book.kubebuilder.io/",kind:"official"}]},{id:"d5-cluster-upgrades-and-version-skew",title:"Cluster Upgrades and Version Skew",plainSummary:"A cluster upgrade replaces the software on each part in a safe order, and rules limit how far apart the parts' versions may be.",analogy:"Think of a relay race: the baton cannot move ahead of the runner who will receive it. Upgrades move from the API server outward, so no component runs newer than the part it talks to. The comparison stops at rollback: going back is not a clean reverse, because etcd and API storage may already be in the new format.",estimatedMinutes:22,tags:["internals","upgrades","reliability"],explanation:[{type:"p",text:"Kubernetes ships a new minor release about every four months. Patch releases (the third number, as in `1.36.4`) carry bug and security fixes. Minor releases (the second number, as in `1.37`) add features and can remove APIs deprecated in earlier releases. The project keeps patch support for the three most recent minor releases."},{type:"analogy",text:"The baton cannot move ahead of the runner who will receive it. Upgrades move from the API server outward, so no component runs newer than the part it talks to. The image stops at rollback: going back is not a clean reverse, because etcd and API storage may already hold data in the new format."},{type:"h",text:"The skew rules"},{type:"p",text:"Version skew is the gap between the versions of two components that talk to each other. The Kubernetes project publishes the largest gap it supports. Your cluster tools, such as kubeadm or a managed service, may allow less."},{type:"table",head:["Component","Allowed versions when kube-apiserver is 1.37"],rows:[["kubelet","1.37, 1.36, 1.35, or 1.34. It must never be newer than kube-apiserver."],["kube-proxy","1.37, 1.36, 1.35, or 1.34. It must never be newer than kube-apiserver."],["kube-controller-manager, kube-scheduler, cloud-controller-manager","1.37 or 1.36. They must never be newer than the kube-apiserver they talk to."],["kubectl","1.36, 1.37, or 1.38. One minor version older or newer."],["kube-apiserver in an HA cluster","The newest and oldest instances are within one minor version, for example 1.37 and 1.36."]]},{type:"p",text:"Two consequences follow. First, kubelets may lag up to three minor versions behind the API server, and they may never go ahead. Second, HA API servers narrow the range for everything else. With API servers at 1.37 and 1.36, the supported kubelet versions are 1.36, 1.35, and 1.34. Version 1.37 would be newer than the 1.36 server."},{type:"callout",variant:"warning",text:"A fleet of kubelets that sits three minor versions behind blocks the next control-plane upgrade. Upgrade those kubelets first, or the API server would be four minor versions ahead."},{type:"h",text:"The upgrade order"},{type:"p",text:"The skew rules set the order. The API server moves first, and the parts it talks to follow. A new API server must not skip a minor version, even on a single-node cluster."},{type:"list",ordered:!0,items:["Take an etcd snapshot and copy it off the cluster. Check the restore path first.","Upgrade the API servers one node at a time.","Upgrade kube-controller-manager, kube-scheduler, and cloud-controller-manager. They may be one minor older during the change, never newer.","Drain each node, upgrade its kubelet, restart the kubelet, and uncordon the node.","Upgrade kube-proxy if your cluster runs it as a DaemonSet or its own add-on.","Check that every node reports the target kubelet version. Then watch errors and latency."]},{type:"p",text:"On a kubeadm cluster with stacked etcd, `kubeadm upgrade apply` also upgrades the local etcd member. With external etcd, upgrade etcd separately, one member at a time, and only one minor version at a time. Read the release notes for etcd before you start."},{type:"code",lang:"bash",caption:"Plan and upgrade the first control-plane node with kubeadm",linux:`sudo kubeadm upgrade plan
sudo kubeadm upgrade apply v1.37.2`,windows:`ssh learner@k8s-lab-control-plane "sudo kubeadm upgrade plan"
ssh learner@k8s-lab-control-plane "sudo kubeadm upgrade apply v1.37.2"`,note:"kubeadm and etcd run on the Linux control-plane nodes, so from Windows PowerShell you reach them over SSH."},{type:"h",text:"Draining a node"},{type:"p",text:"A minor kubelet upgrade needs a drain first. `kubectl drain` cordons the node (it stops new Pods from landing there) and evicts the running Pods. Eviction respects PodDisruptionBudgets, so a budget that is too tight can stall the drain. DaemonSet Pods stay unless you pass `--ignore-daemonsets`. Pods that use `emptyDir` need `--delete-emptydir-data`."},{type:"code",lang:"bash",caption:"Drain a worker, upgrade kubelet, then bring it back",linux:`kubectl drain k8s-lab-worker --ignore-daemonsets --delete-emptydir-data
sudo apt-get update && sudo apt-get install -y kubelet=1.37.2-1.1 kubeadm=1.37.2-1.1 kubectl=1.37.2-1.1
sudo systemctl daemon-reload && sudo systemctl restart kubelet
kubectl uncordon k8s-lab-worker`,windows:`kubectl drain k8s-lab-worker --ignore-daemonsets --delete-emptydir-data
ssh learner@k8s-lab-worker "sudo apt-get update && sudo apt-get install -y kubelet=1.37.2-1.1 kubeadm=1.37.2-1.1 kubectl=1.37.2-1.1 && sudo systemctl daemon-reload && sudo systemctl restart kubelet"
kubectl uncordon k8s-lab-worker`,note:"The package version string depends on your package repository. Check it with `apt-cache madison kubelet`."},{type:"p",text:"On worker nodes, the kubelet version changes when you upgrade the kubelet package. The kubeadm documentation also runs `kubeadm upgrade node` there to refresh the kubeadm-managed configuration. On Windows machines, upgrade kubectl with `winget upgrade Kubernetes.kubectl`. The kubeadm and kubelet commands run on the Linux nodes."},{type:"h",text:"API removals and webhooks"},{type:"p",text:"A minor upgrade can remove an API that was deprecated in an earlier release. Removed APIs make old manifests fail. Before the upgrade, check each release's Deprecated API Migration Guide and find live callers. The API server exposes a metric named `apiserver_requested_deprecated_apis`. A nonzero value names the group, version, resource, and the release that will remove it."},{type:"p",text:"Admission webhooks need attention too. A new API server may send a newer version of a resource to a webhook. Update the webhook rules, or set `matchPolicy: Equivalent` so requests are converted to a version the webhook handles."},{type:"h",text:"Rollback is a restore, not a downgrade"},{type:"p",text:"There is no supported downgrade. kubeadm cannot downgrade a cluster, kubelet minor downgrades are not supported, and etcd or API storage may already hold data in the new format. Recovery means restoring the etcd snapshot taken before the upgrade and putting the old binaries back on the control-plane nodes. Data written after the snapshot is lost. On managed clusters the provider usually does not roll the control plane back either. Plan a blue-green replacement when the risk is high."},{type:"h",text:"Local kind and managed clusters"},{type:"p",text:"kind has no in-place upgrade. Delete the cluster and create it again with a new node image, for example `kind create cluster --name k8s-lab --image kindest/node:v1.37.2`, then apply your manifests. A managed service upgrades the control plane for you and lets you upgrade node pools. The skew rules are the same: do the control plane first, and keep kubelets within three minor versions of it."}],diagram:{engine:"animated-svg",title:"Upgrading a cluster from 1.36 to 1.37 in skew-safe order",caption:"The API server moves first. Kubelets follow one node at a time and never run ahead of the API server.",steps:[{label:"Backup and check",detail:"Take an etcd snapshot and copy it off the cluster. Record the control-plane and kubelet versions from kubectl get nodes."},{label:"API servers",detail:"kubeadm upgrade apply moves the first API server from 1.36 to 1.37, and stacked etcd moves with it. Other control-plane nodes follow with kubeadm upgrade node, one at a time."},{label:"Controllers and scheduler",detail:"These may lag the API server by one minor version during the change. They upgrade to 1.37 and must never run ahead of it."},{label:"Drain a node",detail:"kubectl drain cordons the node and evicts its Pods. PodDisruptionBudgets limit how many Pods leave at once."},{label:"Kubelet and kube-proxy",detail:"The node installs the 1.37 packages, reloads systemd, and restarts the kubelet. Then kubectl uncordon brings the node back."},{label:"Verify",detail:"kubectl get nodes shows every kubelet at 1.37. The deprecated API metric stays at zero and webhooks still accept requests."}],staticFrame:"Six stages in a row: backup, API servers, controllers, drain, kubelet and kube-proxy, verify. Versions climb from 1.36 to 1.37 while kubelets stay within three minor versions of the API server."},examples:[{title:"Check versions and plan the upgrade",lang:"bash",linux:`kubectl get nodes -o wide
sudo kubeadm upgrade plan`,windows:`kubectl get nodes -o wide
ssh learner@k8s-lab-control-plane "sudo kubeadm upgrade plan"`,explain:"The VERSION column is the kubelet version on each node. kubeadm upgrade plan compares the control plane and lists the kubelets you must upgrade by hand.",output:`NAME                    STATUS   ROLES           AGE   VERSION
k8s-lab-control-plane   Ready    control-plane   92d   v1.36.4
k8s-lab-worker          Ready    <none>          92d   v1.35.6

Components that must be upgraded manually after you have upgraded the control plane:
COMPONENT   CURRENT       TARGET
kubelet     2 x v1.35.6   v1.37.2

Upgrade to the latest stable version:
COMPONENT                 CURRENT   TARGET
kube-apiserver            v1.36.4   v1.37.2
kube-controller-manager   v1.36.4   v1.37.2
kube-scheduler            v1.36.4   v1.37.2
kube-proxy                v1.36.4   v1.37.2

You can now apply the upgrade by executing the following command:
    kubeadm upgrade apply v1.37.2`},{title:"Find deprecated API calls before upgrading",lang:"bash",linux:"kubectl get --raw /metrics | grep apiserver_requested_deprecated_apis",windows:"kubectl get --raw /metrics | Select-String 'apiserver_requested_deprecated_apis'",explain:"Each series carries the group, version, resource, and removed_release labels. Fix the clients that call it before the upgrade removes the API.",output:"(no lines: every deprecated API counter is zero)"},{title:"Upgrade kubectl on Windows",lang:"bash",linux:"sudo apt-get install -y kubectl=1.37.2-1.1",windows:"winget upgrade Kubernetes.kubectl",explain:"kubectl may be one minor version older or newer than the API server. On a Windows workstation, winget updates the client binary.",output:`Found Kubernetes.kubectl [v1.36.4]
Successfully installed`}],terminal:{welcome:"This is a safe simulator for upgrade commands. Try `kubectl get nodes -o wide` first.",cwd:{linux:"~/k8s-lab",windows:"C:\\Users\\learner\\k8s-lab"},commands:[{name:"kubectl get nodes -o wide",description:"Show each node and its kubelet version.",linux:"kubectl get nodes -o wide",windows:"kubectl get nodes -o wide",output:`NAME                    STATUS   ROLES           AGE   VERSION   INTERNAL-IP   OS-IMAGE             KERNEL-VERSION      CONTAINER-RUNTIME
k8s-lab-control-plane   Ready    control-plane   92d   v1.36.4   172.18.0.2    Ubuntu 24.04.1 LTS   6.8.0-45-generic    containerd://1.7.24
k8s-lab-worker          Ready    <none>          92d   v1.35.6   172.18.0.3    Ubuntu 24.04.1 LTS   6.8.0-45-generic    containerd://1.7.24`},{name:"kubeadm upgrade plan",description:"Compare the control plane with the target release and list manual steps.",linux:"sudo kubeadm upgrade plan",windows:'ssh learner@k8s-lab-control-plane "sudo kubeadm upgrade plan"',output:`Components that must be upgraded manually after you have upgraded the control plane:
COMPONENT   CURRENT       TARGET
kubelet     2 x v1.35.6   v1.37.2

Upgrade to the latest stable version:
COMPONENT                 CURRENT   TARGET
kube-apiserver            v1.36.4   v1.37.2
kube-controller-manager   v1.36.4   v1.37.2
kube-scheduler            v1.36.4   v1.37.2
kube-proxy                v1.36.4   v1.37.2

You can now apply the upgrade by executing the following command:
    kubeadm upgrade apply v1.37.2`},{name:"kubeadm upgrade apply",description:"Upgrade the first control-plane node and its stacked etcd member.",linux:"sudo kubeadm upgrade apply v1.37.2",windows:'ssh learner@k8s-lab-control-plane "sudo kubeadm upgrade apply v1.37.2"',output:`[upgrade/apply] verifying health of cluster
[upgrade/apply] upgrading control plane
[upgrade/successful] SUCCESS! Your cluster was upgraded to "v1.37.2". Enjoy!
[upgrade/kubelet] Now you should upgrade the kubelets on each node.`,note:"This also upgrades stacked etcd. With external etcd, upgrade etcd separately and back up first."},{name:"kubectl drain",description:"Cordon a node and evict its Pods before the kubelet upgrade.",linux:"kubectl drain k8s-lab-worker --ignore-daemonsets --delete-emptydir-data",windows:"kubectl drain k8s-lab-worker --ignore-daemonsets --delete-emptydir-data",output:`node/k8s-lab-worker cordoned
Warning: ignoring DaemonSet-managed Pods: kube-system/kube-proxy-8x2ld, kube-system/kindnet-x7k2p
evicting pod default/web-6c9f7b8d5d-2xk4p
evicting pod default/api-6b7c9d8f5-4x2lm
pod/web-6c9f7b8d5d-2xk4p evicted
pod/api-6b7c9d8f5-4x2lm evicted
node/k8s-lab-worker drained`,note:"Eviction respects PodDisruptionBudgets. A budget with minAvailable equal to replicas blocks the drain."},{name:"kubectl uncordon",description:"Let the node schedule Pods again after the upgrade.",linux:"kubectl uncordon k8s-lab-worker",windows:"kubectl uncordon k8s-lab-worker",output:"node/k8s-lab-worker uncordoned"},{name:"kubectl version",description:"Compare the kubectl client version with the API server version.",linux:"kubectl version",windows:"kubectl version",output:`Client Version: v1.37.2
Kustomize Version: v5.7.1
Server Version: v1.37.2`,note:"kubectl may be one minor older or newer than the API server."},{name:"kubectl get --raw /metrics (deprecated APIs)",description:"Check whether anything still calls a deprecated API.",linux:"kubectl get --raw /metrics | grep apiserver_requested_deprecated_apis",windows:"kubectl get --raw /metrics | Select-String 'apiserver_requested_deprecated_apis'",output:"(no lines: every deprecated API counter is zero)"}]},useCases:{good:["Moving a self-managed kubeadm cluster forward one minor version","Planning node pool upgrades in a managed cluster","Checking whether old kubelets block the next control-plane upgrade","Clearing deprecated API use before a minor upgrade removes it"],avoid:[{when:"Jumping from 1.35 straight to 1.37 on a self-managed cluster",instead:"two upgrades: 1.35 to 1.36, then 1.36 to 1.37",why:"The API server must not skip a minor version. kubeadm refuses the jump, and API conversions can fail."},{when:"A kind or Docker Desktop lab cluster that holds only test data",instead:"delete the cluster and create it again with the new node image",why:"kind has no in-place upgrade path. Recreating is faster and matches how the lab is meant to be used."}]},alternatives:{baseline:"kubeadm in-place upgrade",rows:[{approach:"Managed control plane upgrade (EKS, GKE, AKS)",pros:["Provider upgrades the API server and etcd","No etcd snapshot work for you"],cons:["The provider sets the timing and pace","Node pools are still your job"],performance:"The control plane stays available through rolling replacement",ecosystem:"Cloud console, CLI, and infrastructure as code",bestFor:"Teams that do not want to run control planes"},{approach:"Blue-green cluster replacement",pros:["The old cluster stays as the rollback","No etcd format risk on the old side"],cons:["Pays for two clusters during the cutover","Data and DNS cutover take work"],performance:"No in-place risk; DNS time-to-live adds a short cutover delay",ecosystem:"GitOps and infrastructure as code make it repeatable",bestFor:"Clusters with stateless workloads and a short cutover window"},{approach:"Node rotation with new machine images",pros:["No drain of the whole cluster at once","Old nodes terminate after replacement"],cons:["Needs spare capacity","Needs automation to cordon and replace nodes"],performance:"Pays for surge capacity during the rotation",ecosystem:"Cluster API and managed node pools",bestFor:"Large worker fleets"}]},references:[{title:"Kubernetes documentation: Version Skew Policy",url:"https://kubernetes.io/releases/version-skew-policy/",kind:"official"},{title:"Kubernetes documentation: Upgrading kubeadm clusters",url:"https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-upgrade/",kind:"official"},{title:"Kubernetes documentation: Releases and patch cadence",url:"https://kubernetes.io/releases/",kind:"official"},{title:"Kubernetes documentation: Deprecation Policy",url:"https://kubernetes.io/docs/reference/using-api/deprecation-policy/",kind:"official"},{title:"Kubernetes documentation: Deprecated API Migration Guide",url:"https://kubernetes.io/docs/reference/using-api/deprecation-guide/",kind:"official"},{title:"Kubernetes documentation: Safely Drain a Node",url:"https://kubernetes.io/docs/tasks/administer-cluster/safely-drain-node/",kind:"official"}]}]}],Ft={meta:Xp,tiers:eh},th={topic:"Kubernetes",slug:"kubernetes"},nh=[{id:"q-basic",tier:"basic",title:"Basic Tier Check",moduleIds:["b1-what-is-kubernetes","b2-pods-deployments-and-replicasets","b3-services-dns-and-exposing-apps","b4-configmaps-secrets-and-kubectl"],questions:[{id:"q-basic-1",type:"mcq",prompt:"What does `kubectl apply -f web.yaml` do?",options:["It starts the containers directly on your laptop","It sends the desired objects in the file to the API server","It reads the live cluster and writes the result back to the file","It only validates the YAML and prints errors"],answerIndex:1,explanation:"`apply` sends the objects to the API server, which authenticates the request, validates the objects, and saves them in etcd. Controllers then act on the stored goal.",difficulty:"easy",tags:["kubectl","apply"]},{id:"q-basic-2",type:"mcq",prompt:"Which controller keeps a fixed number of identical Pods running?",options:["Service","ReplicaSet","ConfigMap","PodDisruptionBudget"],answerIndex:1,explanation:"A ReplicaSet adds or removes Pods to match its desired replica count. A Deployment creates ReplicaSets to manage rollouts on top of that.",difficulty:"easy",tags:["workloads","replicaset"]},{id:"q-basic-3",type:"code-output",prompt:"A Deployment has `replicas: 3`, `maxSurge: 1`, and `maxUnavailable: 0`. You change the image to a new version. What is the largest number of Pods that can exist at the same time during the rollout?",options:["3","4","5","6"],answerIndex:1,explanation:"`maxSurge: 1` allows one extra Pod above the desired three. `maxUnavailable: 0` keeps the Pod count from going below three. So three old or ready Pods plus one new Pod gives a peak of four.",difficulty:"medium",tags:["deployment","rollout"]},{id:"q-basic-4",type:"scenario",prompt:"You create a Service with selector `app: web`. Requests to the Service time out. `kubectl get endpointslices` shows no addresses. What should you check first?",options:["Restart CoreDNS and wait five minutes","Compare the Service selector with the Pod labels using `kubectl get pods --show-labels`","Change the Service type to LoadBalancer","Delete and recreate the Deployment with more replicas"],answerIndex:1,explanation:"A Service with no matching Pod labels has no endpoints, so there is nowhere to send traffic. Compare the selector with the Pod labels first. Only after the labels match should you look at networking.",difficulty:"medium",tags:["services","troubleshooting"]},{id:"q-basic-5",type:"mcq",prompt:"Which statement about a Kubernetes Secret is true?",options:["The API server encrypts its values automatically, so anyone who can read Secrets sees only ciphertext","Its values are base64-encoded and are readable by anyone allowed to read the Secret object","It can only be used as an environment variable, not as a mounted file","It is stored only in the kubelet memory and never in etcd"],answerIndex:1,explanation:"Base64 is an encoding, not encryption. Anyone with read access to the Secret object can decode the value. Encrypt etcd at rest and limit who can read Secrets.",difficulty:"medium",tags:["secrets","security"]},{id:"q-basic-6",type:"mcq",prompt:"A Pod in namespace `shop` must call the Service `api` in namespace `billing`. Which URL name works from any namespace?",options:["http://api","http://api.shop","http://api.billing.svc.cluster.local","http://billing.api"],answerIndex:2,explanation:"Short names resolve inside the same namespace. Across namespaces, use `service.namespace.svc.cluster.local`. The namespace `billing` comes before the service name in the pattern `<service>.<namespace>`.",difficulty:"easy",tags:["dns","services"]}]},{id:"q-advanced",tier:"advanced",title:"Advanced Tier Check",moduleIds:["a1-scheduling-probes-and-resources","a2-ingress-gateway-and-tls","a3-rbac-serviceaccounts-and-network-policies","a4-delivery-gitops-and-observability"],questions:[{id:"q-advanced-1",type:"code-output",prompt:"A Pod stays `Pending`. Its event says: `0/3 nodes are available: 3 Insufficient cpu`. What does this mean?",options:["The image cannot be pulled because the registry is down","No node has enough unreserved CPU to satisfy the Pod's request","The Pod's liveness probe failed on every node","A NetworkPolicy is blocking the kubelet from starting the Pod"],answerIndex:1,explanation:"The scheduler adds up the CPU requests of Pods on each node. `Insufficient cpu` means no node has that much unreserved CPU left. Reduce the request or add capacity.",difficulty:"medium",tags:["scheduling","resources"]},{id:"q-advanced-2",type:"scenario",prompt:"During a database outage, every API Pod enters CrashLoopBackOff at once. Each Pod has a liveness probe that pings the database. What is the best fix?",options:["Increase the liveness probe failure threshold to 30","Raise the CPU limit on the API Pods","Keep liveness for the process itself and move the database check to a readiness probe","Remove the Deployment and run one Pod by hand"],answerIndex:2,explanation:"A failing liveness probe restarts the container, which fixes nothing when a dependency is down and makes recovery slower. A readiness probe removes the Pod from service endpoints while it stays running and reconnects when the database returns.",difficulty:"medium",tags:["probes","reliability"]},{id:"q-advanced-3",type:"code-output",prompt:"A container has `requests: cpu 100m, memory 128Mi` and `limits: cpu 500m, memory 512Mi`. Which QoS class does the Pod get?",options:["Guaranteed","Burstable","BestEffort","SystemNode"],answerIndex:1,explanation:"Requests are set but do not equal limits, so the class is Burstable. BestEffort has neither. Guaranteed requires requests equal to limits on every container.",difficulty:"medium",tags:["resources","qos"]},{id:"q-advanced-4",type:"mcq",prompt:"In the Gateway API, which object does an application team usually own to route its host and paths to Services?",options:["GatewayClass","Gateway","HTTPRoute","IngressClass"],answerIndex:2,explanation:"The platform team owns the GatewayClass and the Gateway. The application team attaches an HTTPRoute to the Gateway to define its own host, paths, and backend Services.",difficulty:"medium",tags:["gateway-api","ingress"]},{id:"q-advanced-5",type:"scenario",prompt:"A Pod in namespace `shop` needs to list Pods only in `shop`. An engineer creates a RoleBinding that grants the built-in `cluster-admin` ClusterRole to the Pod's ServiceAccount. What is the main problem?",options:["RoleBinding cannot reference ClusterRole, so the command fails","The ServiceAccount can now do anything in the whole cluster, far beyond listing Pods in one namespace","ServiceAccounts cannot be subjects of RoleBindings","Nothing is wrong; this is the least-privilege design"],answerIndex:1,explanation:"A RoleBinding can reference a ClusterRole, which makes this worse: the binding grants cluster-admin permissions only in the shop namespace, but those permissions include full control of every resource there. Grant a Role with only `get` and `list` on `pods` instead.",difficulty:"hard",tags:["rbac","least-privilege"]},{id:"q-advanced-6",type:"code-output",prompt:"A Deployment has `replicas: 4`, `maxSurge: 1`, `maxUnavailable: 0`, and a new image whose Pods never pass their readiness probe. After `progressDeadlineSeconds`, what do you see?",options:["Zero Pods running, because Kubernetes deletes the old ReplicaSet at once","Four old Pods still ready, plus one or more not-ready new Pods, and Progressing=False","The Deployment is deleted automatically","Eight Pods running, because both ReplicaSets keep scaling"],answerIndex:1,explanation:"The rollout pauses because the new Pod never becomes ready. maxUnavailable 0 keeps the old Pods serving. The Deployment reports Progressing=False with reason ProgressDeadlineExceeded until you fix the image or run `kubectl rollout undo`.",difficulty:"medium",tags:["rollout","delivery"]}]},{id:"q-deep",tier:"deep",title:"Deep Tier Check",moduleIds:["d1-control-plane-etcd-and-controller-internals","d2-pod-networking-cni-and-service-routing","d3-kubelet-cri-cgroups-and-storage-internals","d4-crds-controllers-and-admission-extensions","d5-cluster-upgrades-and-version-skew"],questions:[{id:"q-deep-1",type:"mcq",prompt:"A control plane runs three etcd members. How many members can fail while the cluster still accepts writes?",options:["Zero","One","Two","All three, because etcd is read-only on failure"],answerIndex:1,explanation:"Raft needs a majority to commit a write. Three members have a quorum of two, so one can fail. Two members have a quorum of two, so they tolerate zero failures.",difficulty:"medium",tags:["etcd","quorum"]},{id:"q-deep-2",type:"code-output",prompt:"Two controllers read the same Deployment at `resourceVersion: 48120`. Controller A patches it and succeeds. Then controller B sends a patch that also says `resourceVersion: 48120`. What does the API server return?",options:["200 OK, and B's patch silently overwrites A's change","409 Conflict, because the object changed since B read it","404 Not Found, because the Deployment no longer exists","500 Internal Server Error, because etcd is unavailable"],answerIndex:1,explanation:"The API server compares the resourceVersion in the write with the stored one. If they differ, it returns 409 Conflict. The controller must read the object again and retry. This optimistic concurrency check prevents lost updates.",difficulty:"hard",tags:["apiserver","concurrency"]},{id:"q-deep-3",type:"scenario",prompt:"A custom controller reconciles by reading fields from the watch event and does nothing on resync. A watch connection drops for two minutes during a network fault. What is the likely result?",options:["No problem, because watches never miss events after reconnect","Some changes made during the gap are never reconciled, so the cluster drifts from the desired state","etcd rolls back the changes automatically","The Deployment controller re-creates the custom resources for the operator"],answerIndex:1,explanation:"Level-triggered controllers should reconcile from the current state of the object, not from the event payload. When events are missed, a periodic resync or relist that calls reconcile fixes drift. Reading only the event payload makes the controller edge-triggered and fragile.",difficulty:"hard",tags:["controllers","reliability"]},{id:"q-deep-4",type:"code-output",prompt:"A container has a memory limit of 256Mi. Its log shows steady growth, then the Pod restarts with `Reason: OOMKilled` and exit code 137. What happened?",options:["The CPU quota throttled the container until it timed out","The container crossed `memory.max` and the kernel OOM killer stopped it","The readiness probe failed three times and restarted the container","The node ran out of disk space and the image was garbage-collected"],answerIndex:1,explanation:"cgroups v2 enforces memory limits strictly. Crossing `memory.max` triggers the kernel OOM killer, which kills the process with signal 9, reported as exit code 137. CPU limits only throttle; they do not kill the container.",difficulty:"medium",tags:["cgroups","oomkilled"]},{id:"q-deep-5",type:"scenario",prompt:"You apply a new CustomResourceDefinition for `Shop`, then apply a `Shop` object. `kubectl get shops` shows the object, but no Pods or Deployments appear. What is missing?",options:["A conversion webhook for version v1","A controller or operator that watches Shop objects and creates the child resources","A NetworkPolicy that allows the API server to reach the operator","The object must be cluster-scoped before anything can act on it"],answerIndex:1,explanation:"A CRD only registers a type and stores objects. It adds no behavior. A controller must watch Shop objects and reconcile them into Deployments, Services, and status fields. That controller is the operator.",difficulty:"medium",tags:["crds","operators"]},{id:"q-deep-6",type:"mcq",prompt:"In the common iptables kube-proxy mode, which chain selects one backend Pod for a packet sent to a Service IP?",options:["KUBE-SERVICES only","KUBE-SVC-* after KUBE-SERVICES matches the Service IP","KUBE-POSTROUTING","The CNI plugin bridge directly"],answerIndex:1,explanation:"KUBE-SERVICES matches the destination Service IP and jumps to the KUBE-SVC chain for that Service. KUBE-SVC picks one KUBE-SEP endpoint chain with probability weights. KUBE-SEP then applies DNAT to rewrite the destination to the Pod IP.",difficulty:"hard",tags:["networking","kube-proxy"]},{id:"q-deep-7",type:"mcq",prompt:"The kube-apiserver runs at 1.37. Which kubelet versions does the version skew policy support?",options:["1.37 only","1.37 and 1.36","1.37, 1.36, 1.35, and 1.34","1.38, 1.37, and 1.36"],answerIndex:2,explanation:"A kubelet must not be newer than kube-apiserver, and it may be up to three minor versions older. With kube-apiserver at 1.37, the supported kubelets are 1.37, 1.36, 1.35, and 1.34.",difficulty:"medium",tags:["upgrades","version-skew"]},{id:"q-deep-8",type:"scenario",prompt:"A cluster runs kube-apiserver at 1.36 and two worker kubelets at 1.33. The team wants to upgrade the control plane to 1.37. What must they do first?",options:["Nothing; kubelets may be any number of minor versions behind the API server","Upgrade the workers' kubelets to at least 1.34, then upgrade the control plane","Upgrade kubectl to 1.38 so it can reach the new API server","Delete the workers and join them again after the control plane reaches 1.37"],answerIndex:1,explanation:"At 1.36, kubelets at 1.33 are exactly three minor versions behind, which is allowed. Once kube-apiserver moves to 1.37, kubelets may be at most three minor versions older, so the minimum is 1.34. Upgrade the kubelets before the control plane, or the cluster breaks the skew policy.",difficulty:"hard",tags:["upgrades","version-skew"]}]}],Rr={meta:th,quizzes:nh},rh={topic:"Kubernetes",slug:"kubernetes"},oh=[{id:"junior",title:"Junior",summary:"What a 0-2 year candidate is expected to know cold: objects, kubectl, and the basic deploy loop.",qa:[{q:"What is a Pod?",a:"A Pod is the smallest unit Kubernetes runs. It holds one or more containers that share one IP address and can share volumes. Pods are disposable and are replaced under a random name, so you rarely create them directly.",tags:["pods"]},{q:"What is the difference between a Deployment and a ReplicaSet?",a:"A ReplicaSet keeps a fixed number of identical Pods running. A Deployment manages ReplicaSets and adds rolling updates and rollback. You declare a Deployment; it creates the ReplicaSet for the current template.",tags:["workloads"]},{q:"Why does a Service exist?",a:"Pod IP addresses change when Pods restart. A Service gives a stable virtual IP and DNS name in front of a group of Pods selected by labels, and it only sends traffic to Pods that are ready.",tags:["services"]},{q:"Compare ClusterIP, NodePort, and LoadBalancer Services.",a:"ClusterIP is reachable only inside the cluster and is the default. NodePort opens the same high port (30000-32767) on every node. LoadBalancer asks the cloud for an external load balancer that forwards to the Service.",tags:["services"]},{q:"What is the difference between a ConfigMap and a Secret?",a:"A ConfigMap holds non-private settings as key-value pairs or files. A Secret holds private values and stores them base64-encoded. Base64 is not encryption, so protect Secrets with RBAC and etcd encryption.",tags:["config"]},{q:"Readiness probe versus liveness probe?",a:"Readiness decides whether the Pod receives traffic. A failing Pod stays running but leaves the Service endpoints. Liveness restarts a stuck container. A liveness probe should check the process itself, not slow external dependencies.",tags:["probes"]},{q:"How do you read the logs of a container that just crashed and restarted?",a:"Run `kubectl logs <pod> --previous`, or `kubectl logs deployment/<name> --previous`. Plain `kubectl logs` shows only the current container instance.",tags:["kubectl"]},{q:"You delete a Pod that belongs to a Deployment. What happens?",a:"The Deployment's ReplicaSet sees that fewer than the desired number of Pods exist and creates a new one with a new name and IP. The count returns to the replica value.",tags:["workloads"]},{q:"What is a Namespace for?",a:"A Namespace groups objects and scopes names, RBAC, and resource quotas. Names must be unique inside a namespace, not across the cluster. Short DNS names only resolve inside the same namespace.",tags:["namespaces"]},{q:"What is the difference between a patch upgrade and a minor upgrade?",a:"A patch upgrade changes the third number, as in 1.36.4 to 1.36.9, and carries bug and security fixes. A minor upgrade changes the second number, as in 1.36 to 1.37, adds features, and can remove deprecated APIs. Kubernetes keeps patch support for the three most recent minor releases.",tags:["upgrades"]}],challenges:[{title:"Write a Deployment and Service for nginx",statement:"Write a Deployment named `web` with 3 replicas of `nginx:1.28`, a readiness probe on `/` port 80, and requests of 50m CPU and 64Mi memory. Add a ClusterIP Service named `web` on port 80. State how you verify it works.",hints:["Use `apps/v1` and `v1`.","The Service selector must match the Pod template labels.","Verify with `kubectl get endpointslices` and `kubectl port-forward`."],solution:`apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: nginx
          image: nginx:1.28
          ports:
            - containerPort: 80
          resources:
            requests:
              cpu: 50m
              memory: 64Mi
          readinessProbe:
            httpGet:
              path: /
              port: 80
            periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 80
# Verify:
# kubectl apply -f web.yaml
# kubectl get pods -l app=web
# kubectl get endpointslices -l kubernetes.io/service-name=web`,lang:"yaml",complexity:"Time O(1) to apply; space O(1) in object count: one Deployment, one Service, and three Pods."},{title:"Find why a Service returns connection refused",statement:"`kubectl get pods -l app=api` shows two Running Pods with labels `app=api,tier=backend`. The Service has selector `app: api` and `targetPort: 8080`. `curl http://api` from a test Pod gets connection refused. `kubectl get endpointslices -l kubernetes.io/service-name=api` lists both Pod IPs on port 8080. List the next three checks in order.",hints:["Endpoints exist, so the selector is fine.","The container port may differ from targetPort.","Check the process listening inside the container."],solution:"1. Confirm the application listens on 8080 in the container: `kubectl exec -it <pod> -- ss -tulpn` or read its startup log. A container listening on 80 causes connection refused on 8080.\n2. Check the containerPort and the Service targetPort. If the app listens on 3000, set `targetPort: 3000`.\n3. Check that the test Pod and the endpoints are in the same namespace and that no NetworkPolicy denies traffic. A NetworkPolicy drop looks like a timeout, not a refused connection, so it is lower on the list here.",lang:"text",complexity:"Time O(1) checks for one Service; space O(1). Each check reads a fixed number of objects."}],systemDesign:[{prompt:"Design the Kubernetes layout for a small shop with a web front end, an API, and a database on one cluster.",talkingPoints:["Separate namespaces for dev and prod, or one namespace per app with quotas.","Deployments plus Services for web and API; a StatefulSet with a PVC or a managed database outside the cluster.","ConfigMaps for settings and a Secret for credentials; one ServiceAccount per app.","Ingress or Gateway for one public entry with TLS; probes and requests on every workload."]},{prompt:"A teammate wants to run a one-off CSV import as a Deployment. How do you design it instead?",talkingPoints:["Use a Job with `restartPolicy: OnFailure` and `backoffLimit`, not a Deployment.","Mount the CSV from a ConfigMap or a volume; set a memory request that fits the file.","If it must run on a schedule, wrap the Job in a CronJob.","Check completion with `kubectl wait --for=condition=complete job/import`."]}],redFlags:["Says a Pod is the same as a container, then cannot explain shared network or restarts","Cannot say what happens to endpoints when a readiness probe fails","Creates Secrets with plain passwords in a committed YAML file and thinks base64 protects them"],proTips:["Interviewers listen for the label-to-selector link. Say it out loud when you draw a Service and a Deployment.","Learn five diagnostic commands cold: get, describe, logs --previous, get events, and exec. Many junior interviews are a debugging story."]},{id:"mid",title:"Mid",summary:"What a 2-5 year candidate is expected to run in production: scheduling, security, rollouts, and troubleshooting.",qa:[{q:"Explain resource requests, limits, and QoS classes.",a:"Requests reserve capacity for the scheduler and set the guarantee. Limits cap use at runtime. CPU over the limit is throttled; memory over the limit is killed with OOMKilled. BestEffort has neither, Burstable has requests not equal to limits, and Guaranteed has requests equal to limits on every container.",tags:["resources"]},{q:"How does the scheduler pick a node?",a:"It runs filter plugins to remove nodes that do not fit, for example insufficient CPU, taints without toleration, or failed affinity. Then score plugins rank the rest, for example by spreading load. The highest score wins, and binding writes `spec.nodeName`.",tags:["scheduling"]},{q:"What is a PodDisruptionBudget and when do you need one?",a:"A PDB limits how many Pods of a selector may be unavailable during a voluntary disruption such as `kubectl drain` or a node upgrade. Set `minAvailable` or `maxUnavailable`. It does not protect against node crashes or bad rollouts.",tags:["availability"]},{q:"Ingress versus Gateway API?",a:"Ingress is one object with controller-specific annotations and is tied to a single controller. Gateway API splits GatewayClass, Gateway, and HTTPRoute, so platform and app teams own different objects and routes are portable across controllers. ingress-nginx was announced for retirement, which pushes new work to Gateway API.",tags:["networking"]},{q:"How does a Pod get permission to call the API server?",a:"Through a ServiceAccount. The kubelet projects a short-lived, audience-bound token into the Pod, and RBAC bindings grant verbs on resources. Set `automountServiceAccountToken: false` when the app does not call the API, and grant the smallest Role in the Pod's own namespace.",tags:["rbac"]},{q:"How does a NetworkPolicy work, and when does it not work?",a:"A policy selects Pods and allows traffic by direction, source or destination selectors, and ports. Once a Pod is selected for a direction, traffic in that direction is denied unless allowed. The CNI must enforce policy; Calico and Cilium do, Flannel does not.",tags:["network-policy"]},{q:"What do maxSurge and maxUnavailable control, and how do you roll back?",a:"They set how many extra or missing Pods a rolling update may have. `kubectl rollout status` follows progress and `kubectl rollout undo` returns to the previous ReplicaSet, or `--to-revision` picks one. Undo does not fix a bad ConfigMap or database migration.",tags:["delivery"]},{q:"When would you use Helm, and when Kustomize?",a:"Use Helm when you distribute a reusable package with many parameters and want release revisions. Use Kustomize for plain YAML with small per-environment patches, because it is built into kubectl and renders no template logic. Many teams use Kustomize to patch a Helm-rendered base, or pick one and standardize.",tags:["delivery"]},{q:"Walk through diagnosing CrashLoopBackOff.",a:"Run `kubectl describe pod` and read Last State and Events, then `kubectl logs <pod> --previous` for the app error. Common causes are a wrong command, a failing config or Secret mount, a missing dependency at startup, or OOMKilled from a low memory limit (exit 137). Fix the cause; deleting the Pod only repeats it.",tags:["troubleshooting"]},{q:"Which component is upgraded first in a Kubernetes cluster, and why?",a:"kube-apiserver goes first. Other components must never be newer than the API server they talk to. kube-controller-manager and kube-scheduler follow and may lag by one minor version. Kubelets follow node by node after a drain. They may lag by up to three minor versions but must never lead.",tags:["upgrades"]},{q:"How do you prepare for a minor cluster upgrade?",a:"Read the release notes and the Deprecated API Migration Guide for the target version. Check the apiserver_requested_deprecated_apis metric for live callers. Run kubeadm upgrade plan, take an etcd snapshot and copy it off the cluster, and confirm replica counts and PodDisruptionBudgets allow drains. Upgrade one minor version at a time, and test the same steps in staging first.",tags:["upgrades"]}],challenges:[{title:"Write default-deny NetworkPolicies for a three-tier app",statement:"Namespace `shop` runs `web`, `api`, and `db` (port 5432). Only `web` should accept traffic from the Gateway namespace's Pods labelled `app: gateway`. `web` may call `api` on 8080. `api` may call `db` on 5432. `api` also needs DNS to `kube-system`. Write the policies that enforce this.",hints:["Start with default-deny for both Ingress and Egress in the namespace.","DNS egress needs UDP and TCP on port 53 to kube-system Pods.","A podSelector with a namespaceSelector in the same `from` item means AND; separate items mean OR."],solution:`apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny
  namespace: shop
spec:
  podSelector: {}
  policyTypes: ["Ingress", "Egress"]
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-dns
  namespace: shop
spec:
  podSelector: {}
  policyTypes: ["Egress"]
  egress:
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: kube-system
      ports:
        - protocol: UDP
          port: 53
        - protocol: TCP
          port: 53
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: web
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: web
  policyTypes: ["Ingress", "Egress"]
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: gateway
          podSelector:
            matchLabels:
              app: gateway
      ports:
        - protocol: TCP
          port: 8080
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: api
      ports:
        - protocol: TCP
          port: 8080
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes: ["Ingress", "Egress"]
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: web
      ports:
        - protocol: TCP
          port: 8080
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: db
      ports:
        - protocol: TCP
          port: 5432
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: db
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: db
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: api
      ports:
        - protocol: TCP
          port: 5432`,lang:"yaml",complexity:"Time O(1) to apply and O(P) rule evaluations per packet where P is the number of policies selecting a Pod; space O(1) objects, five policies for three tiers."},{title:"Add an autoscaling/v2 HPA with safe scale-down",statement:"Write an HPA for Deployment `api` that keeps CPU at 60% of requests, runs between 2 and 10 replicas, scales up quickly, and waits 300 seconds before scaling down.",hints:["Use `autoscaling/v2`.","Set `scaleUp` and `scaleDown` under `behavior`.","The Deployment needs CPU requests for CPU utilization to work."],solution:`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
  namespace: shop
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60
  behavior:
    scaleUp:
      stabilizationWindowSeconds: 0
      policies:
        - type: Percent
          value: 100
          periodSeconds: 30
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
        - type: Percent
          value: 50
          periodSeconds: 60
# The HPA controller needs metrics-server or a custom metrics adapter.
# CPU utilization is a percentage of the sum of container CPU requests.`,lang:"yaml",complexity:"Time O(1) per reconcile (the controller polls every 15 seconds by default); space O(1) extra objects. Scale-up capacity depends on scheduler headroom."}],systemDesign:[{prompt:"Design a shared cluster for six product teams.",talkingPoints:["One namespace per team, plus a platform namespace; RBAC RoleBindings scoped to each namespace.","ResourceQuota and LimitRange per namespace to stop one team from starving others.","Default-deny NetworkPolicy and restricted Pod Security in every team namespace.","Gateway API with a platform-owned Gateway and team-owned HTTPRoutes; admission policies for required labels and registries.","Cost and usage visibility per namespace with labels and Prometheus queries."]},{prompt:"Design a zero-downtime release pipeline for a stateless API.",talkingPoints:["Build, scan, and tag an immutable image; update the tag in a Git overlay or chart values.","GitOps controller applies the change; RollingUpdate with maxUnavailable 0 and readiness probes plus minReadySeconds.","PodDisruptionBudget and multiple replicas spread across nodes or zones.","Database changes stay backward compatible across one release so old and new Pods can run at once.","Automatic rollback on failed analysis or on a failed rollout deadline; alerts on error rate and latency."]}],redFlags:["Sets memory limits without ever looking at real usage, then blames Kubernetes for OOMKilled","Grants cluster-admin to every ServiceAccount because RBAC is annoying","Writes NetworkPolicies on a Flannel cluster and claims the app is isolated"],proTips:["Bring one debugging story with numbers: what you saw in events, what you checked, what the cause was. Interviewers trust specifics more than definitions.","Know the difference between a rollout that stalls and a rollback. Saying that undo does not revert a database migration shows production judgment."]},{id:"senior",title:"Senior",summary:"What a 5+ year candidate is expected to explain: control-plane internals, failure modes at scale, and platform design.",qa:[{q:"How would you design etcd for high availability, and how do you recover it?",a:"Use three or five members on separate fast disks in separate failure zones. A three-member cluster needs two for quorum, so one may fail. Take scheduled snapshots with `etcdctl snapshot save`, copy them off the machine, and test restore on a spare node. Monitor leader changes, database size, and fsync latency; slow disks cause lost quorum.",tags:["etcd"]},{q:"Walk through an API server write from authentication to etcd.",a:"Authentication maps the credential to a user and groups. Authorization runs authorizers such as RBAC and Node. Mutating admission applies defaults and webhook changes, then the object is validated. Validating admission runs schemas, CEL ValidatingAdmissionPolicy rules, and webhooks. The object is written to etcd, a new resourceVersion is assigned, and watch events fan out through the watch cache.",tags:["apiserver"]},{q:"Why do controllers use informers, and why does reconcile get called again without a new event?",a:"An informer keeps a local cache in sync with LIST and WATCH, so the controller avoids repeated API calls. A work queue deduplicates keys and retries with backoff. Resyncs and retries re-enqueue the same key. Controllers are level-triggered: they compare desired and actual state, so a missed event is repaired by the next reconcile.",tags:["controllers"]},{q:"Explain how a packet reaches a Pod through a Service, and when kube-proxy stops scaling.",a:"The client resolves the Service name to the virtual IP. On the node, kube-proxy iptables rules in KUBE-SERVICES jump to KUBE-SVC-* and then KUBE-SEP-*, which DNATs to a ready Pod IP, while conntrack holds the mapping for the reply. iptables rule count grows with Services and endpoints, so updates get slow in large clusters. IPVS or eBPF kube-proxy replacement (for example Cilium) scales better.",tags:["networking"]},{q:"What does the kubelet ask the runtime to do, and how are memory and CPU limits enforced?",a:"The kubelet creates a Pod sandbox (pause container) through CRI, asks the CNI to wire its network, then starts app containers through CRI with mounts and env vars. cgroups v2 under kubepods.slice enforces limits using memory.max and cpu.max. Crossing memory.max triggers the OOM killer (exit 137); crossing cpu.max only throttles the process.",tags:["kubelet"]},{q:"What are the risks of admission webhooks, and what do CEL admission policies replace?",a:"A webhook is an extra service in the write path. With `failurePolicy: Fail`, its outage blocks matching writes, and a webhook that matches its own namespace can deadlock recovery. Keep timeouts short, scope with namespaceSelector, and avoid matching kube-system. ValidatingAdmissionPolicy uses CEL inside the API server, has no network hop, and replaces many simple validating webhooks.",tags:["admission"]},{q:"Describe a safe Kubernetes version upgrade.",a:"Check the skew policy: kubelet may not be newer than the API server, and the API server may be at most one minor version ahead of kubelets. Upgrade the control plane one minor at a time, then kubelets node by node after draining with PodDisruptionBudgets respected, then switch deprecated APIs before removal. Keep etcd backups and verify workloads with deprecated API usage first.",tags:["upgrades"]},{q:"Every Pod in the cluster suddenly fails DNS lookups. How do you debug it?",a:"Check CoreDNS Pods and their logs, then the kube-dns Service and EndpointSlice. Confirm NetworkPolicy egress to kube-system port 53 and that the Pod resolv.conf points at the DNS Service IP. For intermittent failures, suspect conntrack races with UDP DNS, high ndots:5 amplification, or CoreDNS CPU limits. NodeLocal DNSCache and TCP fallback reduce the problem.",tags:["dns"]},{q:"How do HA API servers narrow the allowed versions of the other components?",a:"In an HA cluster the newest and oldest kube-apiserver instances may be at most one minor version apart. No component may be newer than any API server it can reach. With API servers at 1.37 and 1.36, kube-controller-manager and kube-scheduler are supported at 1.36 only if they reach both, and kubelets are supported at 1.36, 1.35, and 1.34. Finish upgrading all API servers before moving the other control-plane components up.",tags:["upgrades","high-availability"]},{q:"Can you roll back a Kubernetes upgrade? What does recovery really look like?",a:"There is no supported downgrade. kubeadm cannot downgrade, kubelet minor downgrades are not supported, and etcd or API storage may already be in the new format. Recovery means restoring the pre-upgrade etcd snapshot and reinstalling the old control-plane binaries, which loses changes made after the snapshot. Managed providers usually do not roll the control plane back either, so high-risk upgrades should use a blue-green cluster or a canary node pool.",tags:["upgrades","recovery"]}],challenges:[{title:"Design the reconcile loop for a BackupSchedule operator",statement:"You are writing a CRD `BackupSchedule` with fields `schedule` (cron) and `targetNamespace`. Describe the objects you create, how you make reconcile idempotent, how you clean up on delete, and what status you report. You may use pseudo-code or Go.",hints:["Create one CronJob owned by the BackupSchedule.","Use a finalizer if you need to delete external snapshots.","Report conditions and observedGeneration."],solution:`Objects: one \`batch/v1\` CronJob named \`<name>-backup\` in the operator's namespace, owned through \`SetControllerReference\`, so deleting the BackupSchedule garbage-collects the CronJob.

Reconcile steps:
1. Get the BackupSchedule. If NotFound, return; children are already gone.
2. If \`DeletionTimestamp\` is set and the finalizer \`shop.example.org/backup-cleanup\` is present, delete any external snapshot records, then remove the finalizer and update. Requeue on error.
3. If no finalizer and the object is live, add it and update.
4. Build the desired CronJob from spec. Get the existing one.
   - NotFound: create it, then patch status.
   - Found and spec differs (compare the rendered job template, not the whole object, because the controller sets some defaults): update the fields you own.
   - Found and equal: no write. This keeps reconcile idempotent and avoids hot loops.
5. Read the CronJob's status (lastScheduleTime, lastSuccessfulTime). Patch the BackupSchedule /status with conditions and set \`observedGeneration\` to \`metadata.generation\`.

Pseudo-code:
\`\`\`go
func (r *BackupReconciler) Reconcile(ctx context.Context, req ctrl.Request) (ctrl.Result, error) {
    var bs shopv1.BackupSchedule
    if err := r.Get(ctx, req.NamespacedName, &bs); err != nil {
        return ctrl.Result{}, client.IgnoreNotFound(err)
    }
    if !bs.DeletionTimestamp.IsZero() {
        if controllerutil.ContainsFinalizer(&bs, finalizer) {
            if err := r.cleanupExternal(ctx, &bs); err != nil {
                return ctrl.Result{}, err
            }
            controllerutil.RemoveFinalizer(&bs, finalizer)
            return ctrl.Result{}, r.Update(ctx, &bs)
        }
        return ctrl.Result{}, nil
    }
    if !controllerutil.ContainsFinalizer(&bs, finalizer) {
        controllerutil.AddFinalizer(&bs, finalizer)
        return ctrl.Result{}, r.Update(ctx, &bs)
    }
    desired := buildCronJob(&bs)
    var live batchv1.CronJob
    err := r.Get(ctx, types.NamespacedName{Name: desired.Name, Namespace: desired.Namespace}, &live)
    switch {
    case apierrors.IsNotFound(err):
        if err := controllerutil.SetControllerReference(&bs, desired, r.Scheme); err != nil {
            return ctrl.Result{}, err
        }
        if err := r.Create(ctx, desired); err != nil {
            return ctrl.Result{}, err
        }
    case err != nil:
        return ctrl.Result{}, err
    default:
        if !metav1.IsControlledBy(&live, &bs) {
            return ctrl.Result{}, fmt.Errorf("cronjob %s is not owned by this BackupSchedule", live.Name)
        }
        if !cronJobMatches(&live, desired) {
            desired.ResourceVersion = live.ResourceVersion // optimistic concurrency
            if err := r.Update(ctx, desired); err != nil {
                return ctrl.Result{}, err // conflict retries via queue
            }
        }
    }
    return ctrl.Result{}, r.patchStatus(ctx, &bs, &live)
}
\`\`\`

Watch CronJobs with \`Owns(&batchv1.CronJob{})\` so status updates trigger reconcile. Requeue with a short delay after a schedule time passes if the CronJob has not reported yet. Keep reconcile idempotent: rerunning it with no change writes nothing except an unchanged status patch.`,lang:"go",complexity:"Time O(1) API calls per reconcile for one CronJob (one GET plus at most one write); space O(1) objects per BackupSchedule. Under many objects, API server and work queue throughput are the limit."},{title:"Diagnose intermittent 5-second API timeouts at scale",statement:"An app calls `http://orders.shop` from Pods. Under load, about 1% of requests fail after 5 seconds, mostly at startup. CoreDNS shows normal CPU. Describe the likely cause and the fix.",hints:["Look at the Pod's resolv.conf and ndots setting.","A short name like `orders` triggers several search-domain queries.","Maybe some responses came from the 5-second UDP DNS timeout and then retried on TCP."],solution:"Likely cause: the default `ndots:5` in the Pod's resolv.conf. A name like `orders` has fewer than five dots, so glibc tries it with each search domain before the bare name. Under load, UDP DNS conntrack races can drop a response, and the resolver waits 5 seconds before retrying over TCP. The same applies to in-cluster names written as short names.\n\nFixes, in order of impact:\n1. Use fully qualified names with a trailing dot, or at least `orders.shop.svc.cluster.local`, so no search domains are needed.\n2. Set `dnsConfig.options` with `ndots:2` for apps that mostly use cluster names, or use `dnsPolicy: None` with explicit nameservers.\n3. Install NodeLocal DNSCache on each node so Pods cache DNS locally.\n4. Check `nf_conntrack_udp_timeout` and conntrack table pressure; keep CoreDNS on dedicated nodes with enough CPU and no low CPU limit.\n5. Verify NetworkPolicy allows UDP 53 and CoreDNS logs have no SERVFAIL bursts.",lang:"text",complexity:"Time: removes one 5-second timeout per affected lookup; space O(1) extra config per Pod, plus about 100Mi memory per node for NodeLocal DNSCache."}],systemDesign:[{prompt:"Design a highly available control plane for a production cluster.",talkingPoints:["Three control-plane nodes, each with etcd, API server, scheduler, and controller-manager (stacked etcd), or three dedicated etcd members with five control-plane nodes.","A load balancer in front of the API server with a stable VIP and health checks on port 6443.","Leader election through Lease objects; kubelets and controllers point at the VIP.","Automated etcd snapshots copied off-cluster, with a tested restore runbook.","Certificate rotation, audit log collection, and alerts on etcd fsync latency and quorum loss."]},{prompt:"Design cluster networking for 200 nodes and 30,000 Pods.",talkingPoints:["Pick a CNI with scale data: Calico with BGP or Cilium with eBPF; decide overlay versus native routing based on the underlay network.","Size Pod and Service CIDRs without overlap with the corporate or VPC network; plan IPAM blocks per node.","Replace iptables kube-proxy at this scale with IPVS or eBPF; watch conntrack and NAT table growth.","Run NodeLocal DNSCache plus a highly available CoreDNS deployment, and monitor DNS latency.","Enforce NetworkPolicy by default and plan egress control for internet access through a proxy or NAT gateway."]}],redFlags:["Treats etcd like a normal backup target and has never restored a snapshot","Says iptables mode is fine at any scale without mentioning update cost or conntrack","Writes a webhook with failurePolicy Fail and a namespaceSelector that matches everything"],proTips:["Senior interviews reward failure stories with a timeline and a root cause. Name the metric or event that told you the answer.","Know the two or three places where Kubernetes is not self-healing: a stalled rollout does not undo itself, a PDB does not stop crashes, and a CRD does not add any behavior."]}],Ir={meta:rh,levels:oh},ah={topic:"Kubernetes",slug:"kubernetes",title:"Capstone: KubeShop, a full shop stack on a local kind cluster"},sh="KubeShop runs on a local kind cluster and covers all three tiers. You create a three-node kind cluster with fixed ports, install metrics-server, cert-manager, and the Gateway API with NGINX Gateway Fabric, then deploy PostgreSQL (StatefulSet with a PVC), a Go API built and loaded into kind, and an nginx web front end. The Gateway routes / to the web Pods and /api to the API, with a self-signed TLS certificate. HPA, a PodDisruptionBudget, default-deny NetworkPolicies, RBAC, and a pg_dump CronJob make it production-shaped. Kustomize overlays and a GitHub Actions workflow close the loop. Everything runs on one laptop with Docker.",ih={engine:"animated-svg",title:"KubeShop on kind",caption:"Traffic enters through kind port 8080 to the NGINX Gateway, which routes to the web and api Services. The api Pod talks to PostgreSQL over a headless Service.",steps:[{label:"Browser on host",detail:"The browser calls http://shop.local:8080 with a --resolve record pointing at 127.0.0.1, or 127.0.0.1:8080 with a Host header."},{label:"kind port map",detail:"Docker maps host port 8080 to container port 31437 on the control-plane node. That NodePort belongs to the gateway-nginx Service."},{label:"NGINX Gateway",detail:"The Gateway in namespace nginx-gateway has listeners on 80 and 8443. It terminates TLS with the shop-tls Secret and reads the shop HTTPRoute."},{label:"HTTPRoute split",detail:"PathPrefix /api goes to Service api:8080. Everything else goes to Service web:8080."},{label:"Pods",detail:"api Pods (Go, read-only root, non-root) connect to Service postgres:5432, a headless Service for StatefulSet shop-db-0. web Pods serve index.html from a mounted ConfigMap."},{label:"Storage and jobs",detail:"Each API Pod has a tmp emptyDir. PostgreSQL writes to a PVC from kind's local-path StorageClass. A nightly CronJob runs pg_dump to a backup PVC."}],staticFrame:"Host browser to kind NodePort to Gateway to HTTPRoute to web and api Services; api Service to PostgreSQL StatefulSet with PVC; backup CronJob writing to backup PVC."},lh=["Docker Desktop running with at least 6 GB of memory free","kubectl, kind, Helm 3, and Go-docker build access (only Docker is used to build the API image)","curl for the test requests (curl.exe on Windows)","The open policy on port 8080 and 8443 is free on the host"],ch=[{n:1,title:"Create the project folders and the kind cluster with add-ons",explain:"The cluster definition maps host ports 8080 and 8443 to NodePorts 31437 and 30478 on the control-plane node. Those NodePorts are later bound to the Gateway Service. The add-ons are metrics-server (for HPA and kubectl top), the Gateway API CRDs, NGINX Gateway Fabric, and cert-manager. The NodePort values in the Helm flags must match containerPort in cluster-config.yaml and listenerPort in the Gateway listeners.",commands:[{label:"Create the project folders on Linux",linux:"mkdir -p ~/k8s-lab/kubeshop/{api,web,base,overlays/dev,overlays/prod,.github/workflows} && cd ~/k8s-lab/kubeshop",windows:"@('api','web','base','overlays\\dev','overlays\\prod','.github\\workflows') | ForEach-Object { New-Item -ItemType Directory -Force (Join-Path 'kubeshop' $_) | Out-Null }; Set-Location ~\\k8s-lab\\kubeshop",output:"Folder tree created: api, web, base, overlays/dev, overlays/prod, .github/workflows."},{label:"Create the cluster",linux:"kind create cluster --name k8s-shop --config cluster-config.yaml",windows:"kind create cluster --name k8s-shop --config cluster-config.yaml",output:`Creating cluster "k8s-shop" ...
 ✓ Ensuring node image (kindest/node) 🖼
 ✓ Preparing nodes 📦
 ✓ Writing configuration 📜
 ✓ Starting control-plane 🕹
 ✓ Installing CNI 🔌
 ✓ Installing StorageClass 💾
Set kubectl context to "kind-k8s-shop"
Have a Kubernetes cluster running!`},{label:"Install metrics-server",linux:`kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
kubectl patch deployment metrics-server -n kube-system --type=json -p='[{"op":"add","path":"/spec/template/spec/containers/0/args/-","value":"--kubelet-insecure-tls"}]'`,windows:`kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
kubectl patch deployment metrics-server -n kube-system --type=json -p='[{"op":"add","path":"/spec/template/spec/containers/0/args/-","value":"--kubelet-insecure-tls"}]'`,output:`serviceaccount/metrics-server created
deployment.apps/metrics-server created
deployment.apps/metrics-server patched`,note:"kind kubelets use self-signed certificates, so metrics-server needs --kubelet-insecure-tls."},{label:"Install the Gateway API CRDs and NGINX Gateway Fabric",linux:`kubectl kustomize "https://github.com/nginx/nginx-gateway-fabric/config/crd/gateway-api/standard" | kubectl apply -f -
helm install ngf oci://ghcr.io/nginx/charts/nginx-gateway-fabric --create-namespace -n nginx-gateway --set nginx.service.type=NodePort --set-json 'nginx.service.nodePorts=[{"port":31437,"listenerPort":80},{"port":30478,"listenerPort":8443}]'`,windows:`kubectl kustomize "https://github.com/nginx/nginx-gateway-fabric/config/crd/gateway-api/standard" | kubectl apply -f -
helm install ngf oci://ghcr.io/nginx/charts/nginx-gateway-fabric --create-namespace -n nginx-gateway --set nginx.service.type=NodePort --set-json 'nginx.service.nodePorts=[{"port":31437,"listenerPort":80},{"port":30478,"listenerPort":8443}]'`,output:`customresourcedefinition.apiextensions.k8s.io/gatewayclasses.gateway.networking.k8s.io created
customresourcedefinition.apiextensions.k8s.io/gateways.gateway.networking.k8s.io created
customresourcedefinition.apiextensions.k8s.io/httproutes.gateway.networking.k8s.io created
NAME: ngf
NAMESPACE: nginx-gateway
STATUS: deployed
REVISION: 1`},{label:"Install cert-manager and wait for it",linux:`kubectl apply -f https://github.com/cert-manager/cert-manager/releases/latest/download/cert-manager.yaml
kubectl wait --for=condition=Available deployment --all -n cert-manager --timeout=180s`,windows:`kubectl apply -f https://github.com/cert-manager/cert-manager/releases/latest/download/cert-manager.yaml
kubectl wait --for=condition=Available deployment --all -n cert-manager --timeout=180s`,output:`namespace/cert-manager created
deployment.apps/cert-manager started
deployment.apps/cert-manager-cainjector condition met
deployment.apps/cert-manager-webhook condition met`}],files:[{path:"cluster-config.yaml",lang:"yaml",code:`apiVersion: kind.x-k8s.io/v1alpha4
kind: Cluster
name: k8s-shop
nodes:
  - role: control-plane
    extraPortMappings:
      - containerPort: 31437   # NodePort bound to Gateway listener 80
        hostPort: 8080
        protocol: TCP
      - containerPort: 30478   # NodePort bound to Gateway listener 8443
        hostPort: 8443
        protocol: TCP
`},{path:".gitignore",lang:"text",code:`# Never commit credentials or local dumps
*.env
*.key
*.pem
backup/
`}],terminal:{welcome:"Step 1: these commands are simulated. The cluster commands are the real ones from the step text.",cwd:{linux:"~/k8s-lab/kubeshop",windows:"C:\\Users\\learner\\k8s-lab\\kubeshop"},commands:[{name:"kind create cluster",description:"Create the k8s-shop cluster from cluster-config.yaml.",linux:"kind create cluster --name k8s-shop --config cluster-config.yaml",windows:"kind create cluster --name k8s-shop --config cluster-config.yaml",output:`Creating cluster "k8s-shop" ...
 ✓ Ensuring node image (kindest/node) 🖼
 ✓ Preparing nodes 📦
Set kubectl context to "kind-k8s-shop"
Have a Kubernetes cluster running!`},{name:"kubectl get nodes",description:"Confirm the node is Ready.",linux:"kubectl get nodes",windows:"kubectl get nodes",output:`NAME                    STATUS   ROLES           AGE   VERSION
k8s-shop-control-plane  Ready    control-plane   38s   v1.34.1`},{name:"helm list",description:"Confirm the NGINX Gateway Fabric release is deployed.",linux:"helm list -n nginx-gateway",windows:"helm list -n nginx-gateway",output:`NAME   NAMESPACE        REVISION   UPDATED                                 STATUS     CHART                             APP VERSION
ngf    nginx-gateway    1          Sat Dec 19 09:40:12 2026                deployed   nginx-gateway-fabric-2.9.2       2.9.2`},{name:"kubectl get crds",description:"Check that the Gateway API and cert-manager CRDs exist.",linux:"kubectl get crds",windows:"kubectl get crds",output:`NAME                                  CREATED AT
gatewayclasses.gateway.networking.k8s.io   2026-12-19T09:38:50Z
gateways.gateway.networking.k8s.io         2026-12-19T09:38:50Z
httproutes.gateway.networking.k8s.io       2026-12-19T09:38:50Z
certificates.cert-manager.io               2026-12-19T09:40:31Z
issuers.cert-manager.io                    2026-12-19T09:40:31Z`},{name:"kubectl get pods -n nginx-gateway",description:"Check the Gateway controller is running.",linux:"kubectl get pods -n nginx-gateway",windows:"kubectl get pods -n nginx-gateway",output:`NAME                                     READY   STATUS    RESTARTS   AGE
ngf-nginx-gateway-fabric-5c8d7b9f4-x2lqp 1/1     Running   0          74s`}]}},{n:2,title:"Create the namespace, settings, and PostgreSQL",explain:"The shop namespace holds a ResourceQuota and a LimitRange so the whole project fits a laptop. The ConfigMap app-config carries non-private settings, and the Secret db-creds carries the database user and password. PostgreSQL runs as a one-replica StatefulSet with a 1Gi PersistentVolumeClaim created from volumeClaimTemplates. Its init script runs once on first start from /docker-entrypoint-initdb.d. The headless Service gives the database the stable name postgres.",commands:[{label:"Apply the namespace, quota, and settings",linux:"kubectl apply -f base/00-namespace.yaml -f base/10-config.yaml",windows:"kubectl apply -f base/00-namespace.yaml -f base/10-config.yaml",output:`namespace/shop created
resourcequota/shop-quota created
limitrange/shop-limits created
configmap/app-config created
secret/db-creds created`},{label:"Apply PostgreSQL and wait",linux:`kubectl apply -f base/20-postgres.yaml
kubectl rollout status statefulset/shop-db -n shop --timeout=180s`,windows:`kubectl apply -f base/20-postgres.yaml
kubectl rollout status statefulset/shop-db -n shop --timeout=180s`,output:`service/postgres created
statefulset.apps/shop-db created
Waiting for 1 pods to be ready...
partitioned roll out complete: 1 new pods have been updated...`},{label:"Check the Pod and the volume",linux:"kubectl get pods,pvc -n shop -l app=postgres",windows:"kubectl get pods,pvc -n shop -l app=postgres",output:`NAME            READY   STATUS    RESTARTS   AGE
pod/shop-db-0   1/1     Running   0          52s
NAME                                  STATUS   VOLUME                                     CAPACITY   ACCESS MODES   STORAGECLASS   AGE
persistentvolumeclaim/data-shop-db-0  Bound    pvc-5d8a2e7c-0b1a-4c62-9a11-0d1f5a3d2b10   1Gi        RWO            standard       52s`}],files:[{path:"base/00-namespace.yaml",lang:"yaml",code:`apiVersion: v1
kind: Namespace
metadata:
  name: shop
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/enforce-version: latest
---
apiVersion: v1
kind: ResourceQuota
metadata:
  name: shop-quota
  namespace: shop
spec:
  hard:
    requests.cpu: "1"
    requests.memory: 1Gi
    limits.cpu: "2"
    limits.memory: 2Gi
    pods: "12"
---
apiVersion: v1
kind: LimitRange
metadata:
  name: shop-limits
  namespace: shop
spec:
  limits:
    - type: Container
      defaultRequest:
        cpu: 50m
        memory: 64Mi
      default:
        memory: 256Mi
`},{path:"base/10-config.yaml",lang:"yaml",code:`apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
  namespace: shop
data:
  APP_ENV: development
  LOG_LEVEL: info
  DB_HOST: postgres
  DB_PORT: "5432"
  DB_NAME: shop
---
apiVersion: v1
kind: Secret
metadata:
  name: db-creds
  namespace: shop
type: Opaque
stringData:
  # Lab value only. In production, sync this from an external secret store.
  POSTGRES_USER: app
  POSTGRES_PASSWORD: lab-only-change-me
  DB_USER: app
  DB_PASSWORD: lab-only-change-me
---
apiVersion: v1
kind: ConfigMap
metadata:
  name: db-init
  namespace: shop
data:
  init.sql: |
    CREATE TABLE IF NOT EXISTS items (
      id serial PRIMARY KEY,
      name text NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
      created_at timestamptz NOT NULL DEFAULT now()
    );
    INSERT INTO items (name) VALUES ('First item'), ('Second item');
`},{path:"base/20-postgres.yaml",lang:"yaml",code:`apiVersion: v1
kind: Service
metadata:
  name: postgres
  namespace: shop
spec:
  clusterIP: None          # headless: DNS returns the StatefulSet Pod name
  selector:
    app: postgres
  ports:
    - name: pg
      port: 5432
      targetPort: 5432
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: shop-db
  namespace: shop
spec:
  serviceName: postgres
  replicas: 1
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      automountServiceAccountToken: false
      securityContext:
        runAsNonRoot: true
        runAsUser: 999
        runAsGroup: 999
        fsGroup: 999
        seccompProfile:
          type: RuntimeDefault
      containers:
        - name: postgres
          image: postgres:17-alpine
          ports:
            - containerPort: 5432
              name: pg
          envFrom:
            - secretRef:
                name: db-creds       # supplies POSTGRES_USER and POSTGRES_PASSWORD
          env:
            - name: POSTGRES_DB
              value: shop
            - name: PGDATA
              value: /var/lib/postgresql/data/pgdata
          resources:
            requests:
              cpu: 100m
              memory: 256Mi
            limits:
              cpu: 500m
              memory: 512Mi
          startupProbe:
            exec:
              command: ["pg_isready", "-U", "app", "-d", "shop"]
            periodSeconds: 3
            failureThreshold: 30
          readinessProbe:
            exec:
              command: ["pg_isready", "-U", "app", "-d", "shop"]
            periodSeconds: 5
          livenessProbe:
            exec:
              command: ["pg_isready", "-U", "app", "-d", "shop"]
            periodSeconds: 15
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: false   # the entrypoint writes config in /var/run/postgresql
            capabilities:
              drop: ["ALL"]
          volumeMounts:
            - name: data
              mountPath: /var/lib/postgresql/data
            - name: init
              mountPath: /docker-entrypoint-initdb.d
              readOnly: true
      volumes:
        - name: init
          configMap:
            name: db-init
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 1Gi`}],terminal:{welcome:"Step 2: simulated apply and checks for the namespace and database.",cwd:{linux:"~/k8s-lab/kubeshop",windows:"C:\\Users\\learner\\k8s-lab\\kubeshop"},commands:[{name:"kubectl apply namespace",description:"Create the shop namespace with quota, limits, ConfigMap, and Secret.",linux:"kubectl apply -f base/00-namespace.yaml -f base/10-config.yaml",windows:"kubectl apply -f base/00-namespace.yaml -f base/10-config.yaml",output:`namespace/shop created
resourcequota/shop-quota created
limitrange/shop-limits created
configmap/app-config created
secret/db-creds created`},{name:"kubectl apply postgres",description:"Create the headless Service and the PostgreSQL StatefulSet.",linux:"kubectl apply -f base/20-postgres.yaml",windows:"kubectl apply -f base/20-postgres.yaml",output:`service/postgres created
statefulset.apps/shop-db created`},{name:"kubectl rollout status statefulset",description:"Wait for PostgreSQL to become ready.",linux:"kubectl rollout status statefulset/shop-db -n shop --timeout=180s",windows:"kubectl rollout status statefulset/shop-db -n shop --timeout=180s",output:`Waiting for 1 pods to be ready...
partitioned roll out complete: 1 new pods have been updated...`},{name:"kubectl get pods -n shop",description:"List Pods in the shop namespace.",linux:"kubectl get pods -n shop",windows:"kubectl get pods -n shop",output:`NAME            READY   STATUS    RESTARTS   AGE
shop-db-0       1/1     Running   0          55s`},{name:"kubectl describe quota",description:"Show how much of the namespace quota is used.",linux:"kubectl describe quota shop-quota -n shop",windows:"kubectl describe quota shop-quota -n shop",output:`Name:            shop-quota
Namespace:       shop
Resource         Used   Hard
--------         ----   ----
limits.cpu       500m   2
limits.memory    512Mi  2Gi
pods             1      12
requests.cpu     100m   1
requests.memory  256Mi  1Gi`}]}},{n:3,title:"Build the API image and deploy the API",explain:"The API is a small Go service that stores items in PostgreSQL. It reads settings from environment variables filled by the ConfigMap and Secret. The container runs as a non-root user on a distroless image with a read-only root filesystem; only /tmp is writable. The readiness probe checks the database, so a Pod leaves Service endpoints while the database is down, and the liveness probe checks only the process. kind load docker-image copies the image into the cluster without a registry.",commands:[{label:"Build and load the image",linux:`docker build -t shop-api:1.0.0 ./api
kind load docker-image shop-api:1.0.0 --name k8s-shop`,windows:`docker build -t shop-api:1.0.0 ./api
kind load docker-image shop-api:1.0.0 --name k8s-shop`,output:`[+] Building 18.4s (14/14) FINISHED
 => [build 1/5] FROM docker.io/library/golang:1.24-alpine
 => [build 5/5] RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/shop-api .
 => exporting to image
Image loaded to kind cluster "k8s-shop".`},{label:"Deploy the API and wait",linux:`kubectl apply -f base/30-api.yaml
kubectl rollout status deployment/api -n shop --timeout=180s`,windows:`kubectl apply -f base/30-api.yaml
kubectl rollout status deployment/api -n shop --timeout=180s`,output:`serviceaccount/api created
service/api created
deployment.apps/api created
deployment "api" successfully rolled out`},{label:"Check readiness and logs",linux:`kubectl get pods -n shop -l app=api
kubectl logs deployment/api -n shop --tail=5`,windows:`kubectl get pods -n shop -l app=api
kubectl logs deployment/api -n shop --tail=5`,output:`NAME                   READY   STATUS    RESTARTS   AGE
api-6b7c9d8f5-4x2lm    1/1     Running   0          46s
api-6b7c9d8f5-9k4pz    1/1     Running   0          46s
2026-12-19T09:52:01Z GET /healthz 200 0.2ms
2026-12-19T09:52:06Z GET /readyz 200 1.1ms
2026-12-19T09:52:11Z GET /readyz 200 0.9ms`}],files:[{path:"api/go.mod",lang:"text",code:`module example.org/shop/api

go 1.24

require github.com/jackc/pgx/v5 v5.7.2
`},{path:"api/main.go",lang:"go",code:`package main

import (
	"context"
	"database/sql"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"net/http"
	"net/url"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"

	_ "github.com/jackc/pgx/v5/stdlib"
)

type item struct {
	ID        int       \`json:"id"\`
	Name      string    \`json:"name"\`
	CreatedAt time.Time \`json:"createdAt"\`
}

func main() {
	port := getenv("PORT", "8080")

	// Build the connection string from separate env vars so the password comes from a Secret only.
	dsn := fmt.Sprintf("postgres://%s:%s@%s:%s/%s?sslmode=disable",
		url.QueryEscape(getenv("DB_USER", "app")),
		url.QueryEscape(os.Getenv("DB_PASSWORD")),
		getenv("DB_HOST", "postgres"),
		getenv("DB_PORT", "5432"),
		getenv("DB_NAME", "shop"),
	)

	db, err := sql.Open("pgx", dsn)
	if err != nil {
		log.Fatalf("open database: %v", err)
	}
	defer db.Close()
	db.SetMaxOpenConns(10)
	db.SetConnMaxLifetime(5 * time.Minute)

	// The API may start before PostgreSQL is ready, so retry for up to 60 seconds.
	deadline := time.Now().Add(60 * time.Second)
	for {
		ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
		err = db.PingContext(ctx)
		cancel()
		if err == nil {
			break
		}
		if time.Now().After(deadline) {
			log.Fatalf("database not reachable: %v", err)
		}
		log.Printf("waiting for database: %v", err)
		time.Sleep(2 * time.Second)
	}

	if err := migrate(db); err != nil {
		log.Fatalf("migrate: %v", err)
	}

	mux := http.NewServeMux()

	// Liveness: the process is alive. Never depends on the database.
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("ok\\n"))
	})

	// Readiness: the Pod can serve queries only when the database answers.
	mux.HandleFunc("GET /readyz", func(w http.ResponseWriter, r *http.Request) {
		ctx, cancel := context.WithTimeout(r.Context(), 2*time.Second)
		defer cancel()
		if err := db.PingContext(ctx); err != nil {
			http.Error(w, "database not ready", http.StatusServiceUnavailable)
			return
		}
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("ready\\n"))
	})

	mux.HandleFunc("GET /api/items", func(w http.ResponseWriter, r *http.Request) {
		rows, err := db.QueryContext(r.Context(), "SELECT id, name, created_at FROM items ORDER BY id DESC LIMIT 50")
		if err != nil {
			http.Error(w, "query failed", http.StatusInternalServerError)
			log.Printf("query items: %v", err)
			return
		}
		defer rows.Close()

		items := make([]item, 0, 16)
		for rows.Next() {
			var it item
			if err := rows.Scan(&it.ID, &it.Name, &it.CreatedAt); err != nil {
				http.Error(w, "scan failed", http.StatusInternalServerError)
				return
			}
			items = append(items, it)
		}
		writeJSON(w, http.StatusOK, items)
	})

	mux.HandleFunc("POST /api/items", func(w http.ResponseWriter, r *http.Request) {
		var in struct {
			Name string \`json:"name"\`
		}
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 4096)).Decode(&in); err != nil {
			http.Error(w, "invalid JSON body", http.StatusBadRequest)
			return
		}
		name := strings.TrimSpace(in.Name)
		if name == "" || len(name) > 80 {
			http.Error(w, "name must be 1 to 80 characters", http.StatusBadRequest)
			return
		}

		var it item
		err := db.QueryRowContext(r.Context(),
			"INSERT INTO items (name) VALUES ($1) RETURNING id, name, created_at", name,
		).Scan(&it.ID, &it.Name, &it.CreatedAt)
		if err != nil {
			http.Error(w, "insert failed", http.StatusInternalServerError)
			log.Printf("insert item: %v", err)
			return
		}
		writeJSON(w, http.StatusCreated, it)
	})

	srv := &http.Server{
		Addr:              ":" + port,
		Handler:           logRequests(mux),
		ReadHeaderTimeout: 5 * time.Second,
	}

	go func() {
		log.Printf("shop-api listening on :%s (env=%s)", port, getenv("APP_ENV", "unknown"))
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Fatalf("server error: %v", err)
		}
	}()

	// The kubelet sends SIGTERM on Pod delete and waits for graceful shutdown.
	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGTERM, os.Interrupt)
	<-stop
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	_ = srv.Shutdown(ctx)
}

func migrate(db *sql.DB) error {
	_, err := db.Exec("CREATE TABLE IF NOT EXISTS items (id serial PRIMARY KEY, name text NOT NULL, created_at timestamptz NOT NULL DEFAULT now())")
	return err
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func logRequests(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		next.ServeHTTP(w, r)
		log.Printf("%s %s %s", r.Method, r.URL.Path, time.Since(start).Round(time.Millisecond))
	})
}

func getenv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
`},{path:"api/Dockerfile",lang:"dockerfile",code:`# Build stage: compile a static binary.
FROM golang:1.24-alpine AS build
WORKDIR /src
COPY go.mod ./
# go mod tidy writes go.sum inside the build, so the repo needs no vendored checksums.
RUN go mod tidy
COPY main.go ./
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/shop-api .

# Runtime stage: distroless static, non-root, no shell.
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/shop-api /shop-api
USER 65532:65532
EXPOSE 8080
ENTRYPOINT ["/shop-api"]
`},{path:"base/30-api.yaml",lang:"yaml",code:`apiVersion: v1
kind: ServiceAccount
metadata:
  name: api
  namespace: shop
  labels:
    app: api
---
apiVersion: v1
kind: Service
metadata:
  name: api
  namespace: shop
  labels:
    app: api
spec:
  selector:
    app: api
  ports:
    - name: http
      port: 8080
      targetPort: 8080
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
  namespace: shop
  labels:
    app: api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      serviceAccountName: api
      automountServiceAccountToken: false   # the app never calls the API server
      securityContext:
        runAsNonRoot: true
        runAsUser: 65532
        seccompProfile:
          type: RuntimeDefault
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: kubernetes.io/hostname
          whenUnsatisfiable: ScheduleAnyway
          labelSelector:
            matchLabels:
              app: api
      containers:
        - name: api
          image: shop-api:1.0.0   # loaded into kind; no registry needed
          imagePullPolicy: IfNotPresent
          ports:
            - containerPort: 8080
              name: http
          envFrom:
            - configMapRef:
                name: app-config   # APP_ENV, LOG_LEVEL, DB_HOST, DB_PORT, DB_NAME
            - secretRef:
                name: db-creds     # adds DB_USER and DB_PASSWORD
          resources:
            requests:
              cpu: 50m
              memory: 64Mi
            limits:
              cpu: 300m
              memory: 128Mi
          startupProbe:
            httpGet:
              path: /healthz
              port: http
            periodSeconds: 2
            failureThreshold: 30
          readinessProbe:
            httpGet:
              path: /readyz
              port: http
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /healthz
              port: http
            periodSeconds: 10
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop: ["ALL"]
          volumeMounts:
            - name: tmp
              mountPath: /tmp
      volumes:
        - name: tmp
          emptyDir: {}`}],terminal:{welcome:"Step 3: simulated build, load, and rollout for the API.",cwd:{linux:"~/k8s-lab/kubeshop",windows:"C:\\Users\\learner\\k8s-lab\\kubeshop"},commands:[{name:"docker build",description:"Build the API image from the api folder.",linux:"docker build -t shop-api:1.0.0 ./api",windows:"docker build -t shop-api:1.0.0 ./api",output:`[+] Building 18.4s (14/14) FINISHED
 => [build 1/5] FROM docker.io/library/golang:1.24-alpine
 => [build 5/5] RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/shop-api .
 => => naming to docker.io/library/shop-api:1.0.0`},{name:"kind load docker-image",description:"Copy the image into the kind cluster nodes.",linux:"kind load docker-image shop-api:1.0.0 --name k8s-shop",windows:"kind load docker-image shop-api:1.0.0 --name k8s-shop",output:`Image: "shop-api:1.0.0" with ID "sha256:9b1c7d2e4f5a" not yet present on node "k8s-shop-control-plane", loading...
Image loaded to kind cluster "k8s-shop".`},{name:"kubectl apply api",description:"Create the API ServiceAccount, Service, and Deployment.",linux:"kubectl apply -f base/30-api.yaml",windows:"kubectl apply -f base/30-api.yaml",output:`serviceaccount/api created
service/api created
deployment.apps/api created`},{name:"kubectl rollout status",description:"Wait for both API Pods to be ready.",linux:"kubectl rollout status deployment/api -n shop --timeout=180s",windows:"kubectl rollout status deployment/api -n shop --timeout=180s",output:`Waiting for deployment "api" rollout to finish: 1 of 2 updated replicas are available...
deployment "api" successfully rolled out`},{name:"kubectl logs deployment",description:"Read the latest API logs.",linux:"kubectl logs deployment/api -n shop --tail=5",windows:"kubectl logs deployment/api -n shop --tail=5",output:`2026-12-19T09:52:01Z GET /healthz 200 0.2ms
2026-12-19T09:52:06Z GET /readyz 200 1.1ms
2026-12-19T09:52:11Z GET /readyz 200 0.9ms`},{name:"kubectl get endpointslices",description:"Check that both API Pods are in the Service endpoints.",linux:"kubectl get endpointslices -n shop -l kubernetes.io/service-name=api",windows:"kubectl get endpointslices -n shop -l kubernetes.io/service-name=api",output:`NAME          ADDRESSTYPE   PORTS   ENDPOINTS                  AGE
api-7d4b2     IPv4          8080    10.244.0.21,10.244.0.22   48s`}]}},{n:4,title:"Deploy the web front end, TLS, and the Gateway routes",explain:"The web Pods run nginx-unprivileged as a non-root user and serve index.html from a ConfigMap created from the web/index.html file. The Gateway lives in the nginx-gateway namespace because the platform team owns it. Its allowedRoutes setting lets HTTPRoutes from the shop namespace attach. The Certificate in nginx-gateway is issued by a self-signed ClusterIssuer and named shop-tls, and the HTTPS listener references that Secret. The HTTPRoute routes /api to the api Service and / to the web Service.",commands:[{label:"Create the web ConfigMap and apply the web Deployment",linux:`kubectl create configmap web-content --from-file=index.html=web/index.html --dry-run=client -o yaml > base/40-web-configmap.yaml
kubectl apply -f base/40-web-configmap.yaml -f base/41-web.yaml
kubectl rollout status deployment/web -n shop --timeout=180s`,windows:`kubectl create configmap web-content --from-file=index.html=web/index.html --dry-run=client -o yaml > base/40-web-configmap.yaml
kubectl apply -f base/40-web-configmap.yaml -f base/41-web.yaml
kubectl rollout status deployment/web -n shop --timeout=180s`,output:`configmap/web-content created
serviceaccount/web created
service/web created
deployment.apps/web created
deployment "web" successfully rolled out`},{label:"Apply the issuer, certificate, gateway, and route",linux:`kubectl apply -f base/50-gateway.yaml
kubectl wait --for=condition=Ready certificate/shop-tls -n nginx-gateway --timeout=120s`,windows:`kubectl apply -f base/50-gateway.yaml
kubectl wait --for=condition=Ready certificate/shop-tls -n nginx-gateway --timeout=120s`,output:`clusterissuer.cert-manager.io/selfsigned created
certificate.cert-manager.io/shop-tls created
gateway.gateway.networking.k8s.io/shop-gateway created
httproute.gateway.networking.k8s.io/shop created
certificate.cert-manager.io/shop-tls condition met`},{label:"Test HTTP and HTTPS through the Gateway",linux:`curl -s --resolve shop.local:8080:127.0.0.1 http://shop.local:8080/api/items
curl -sk --resolve shop.local:8443:127.0.0.1 https://shop.local:8443/api/items`,windows:`curl.exe -s --resolve shop.local:8080:127.0.0.1 http://shop.local:8080/api/items
curl.exe -sk --resolve shop.local:8443:127.0.0.1 https://shop.local:8443/api/items`,output:`[{"id":2,"name":"Second item","createdAt":"2026-12-19T09:44:10Z"},{"id":1,"name":"First item","createdAt":"2026-12-19T09:44:10Z"}]
[{"id":2,"name":"Second item","createdAt":"2026-12-19T09:44:10Z"},{"id":1,"name":"First item","createdAt":"2026-12-19T09:44:10Z"}]`,note:"-k accepts the self-signed certificate. In production, use a real issuer such as Let's Encrypt."},{label:"Add an item and open the site",linux:`curl -s --resolve shop.local:8080:127.0.0.1 -H 'Content-Type: application/json' -d '{"name":"Third item"}' http://shop.local:8080/api/items`,windows:`curl.exe -s --resolve shop.local:8080:127.0.0.1 -H 'Content-Type: application/json' -d '{"name":"Third item"}' http://shop.local:8080/api/items
start http://localhost:8080/`,output:'{"id":3,"name":"Third item","createdAt":"2026-12-19T10:02:44Z"}',note:"The page loads at http://localhost:8080/ when you send Host: shop.local, or use a hosts entry. See the note below."}],files:[{path:"web/index.html",lang:"html",code:`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>KubeShop</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 2rem; max-width: 40rem; }
    li { margin: 0.25rem 0; }
    .error { color: #b91c1c; }
  </style>
</head>
<body>
  <h1>KubeShop</h1>
  <form id="add">
    <input id="name" aria-label="New item" maxlength="80" required>
    <button type="submit">Add</button>
  </form>
  <p id="status">Loading...</p>
  <ul id="items"></ul>
  <script>
    const list = document.getElementById('items');
    const status = document.getElementById('status');

    async function load() {
      try {
        const res = await fetch('/api/items');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const items = await res.json();
        list.innerHTML = '';
        for (const it of items) {
          const li = document.createElement('li');
          // textContent, not innerHTML: item names are user input.
          li.textContent = '#' + it.id + ' ' + it.name;
          list.appendChild(li);
        }
        status.textContent = items.length + ' items';
      } catch (err) {
        status.textContent = 'Could not load items: ' + err.message;
        status.className = 'error';
      }
    }

    document.getElementById('add').addEventListener('submit', async (event) => {
      event.preventDefault();
      const input = document.getElementById('name');
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: input.value }),
      });
      if (res.ok) input.value = '';
      await load();
    });

    load();
  <\/script>
</body>
</html>
`},{path:"base/41-web.yaml",lang:"yaml",code:`apiVersion: v1
kind: ServiceAccount
metadata:
  name: web
  namespace: shop
  labels:
    app: web
---
apiVersion: v1
kind: Service
metadata:
  name: web
  namespace: shop
  labels:
    app: web
spec:
  selector:
    app: web
  ports:
    - name: http
      port: 8080
      targetPort: 8080
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  namespace: shop
  labels:
    app: web
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      serviceAccountName: web
      automountServiceAccountToken: false
      securityContext:
        runAsNonRoot: true
        seccompProfile:
          type: RuntimeDefault
      containers:
        - name: web
          image: nginxinc/nginx-unprivileged:1.28
          ports:
            - containerPort: 8080
              name: http
          resources:
            requests:
              cpu: 25m
              memory: 32Mi
            limits:
              cpu: 100m
              memory: 64Mi
          readinessProbe:
            httpGet:
              path: /index.html
              port: http
            periodSeconds: 5
          livenessProbe:
            httpGet:
              path: /index.html
              port: http
            periodSeconds: 15
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop: ["ALL"]
          volumeMounts:
            - name: content
              mountPath: /usr/share/nginx/html
              readOnly: true
            - name: tmp
              mountPath: /tmp
      volumes:
        - name: content
          configMap:
            name: web-content
        - name: tmp
          emptyDir: {}`},{path:"base/50-gateway.yaml",lang:"yaml",code:`apiVersion: cert-manager.io/v1
kind: ClusterIssuer
metadata:
  name: selfsigned
spec:
  selfSigned: {}
---
apiVersion: cert-manager.io/v1
kind: Certificate
metadata:
  name: shop-tls
  namespace: nginx-gateway      # must sit next to the Gateway that references it
spec:
  secretName: shop-tls
  dnsNames:
    - shop.local
  issuerRef:
    name: selfsigned
    kind: ClusterIssuer
---
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: shop-gateway
  namespace: nginx-gateway
spec:
  gatewayClassName: nginx
  listeners:
    - name: http
      protocol: HTTP
      port: 80
      hostname: shop.local
      allowedRoutes:
        namespaces:
          from: All                      # app teams attach their own HTTPRoutes
    - name: https
      protocol: HTTPS
      port: 8443
      hostname: shop.local
      tls:
        mode: Terminate
        certificateRefs:
          - name: shop-tls
      allowedRoutes:
        namespaces:
          from: All
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: shop
  namespace: shop
spec:
  parentRefs:
    - name: shop-gateway
      namespace: nginx-gateway
      sectionName: http
    - name: shop-gateway
      namespace: nginx-gateway
      sectionName: https
  hostnames:
    - shop.local
  rules:
    - matches:
        - path:
            type: PathPrefix
            value: /api
      backendRefs:
        - name: api
          port: 8080
    - matches:
        - path:
            type: PathPrefix
            value: /
      backendRefs:
        - name: web
          port: 8080`}],terminal:{welcome:"Step 4: simulated web, certificate, and Gateway checks.",cwd:{linux:"~/k8s-lab/kubeshop",windows:"C:\\Users\\learner\\k8s-lab\\kubeshop"},commands:[{name:"kubectl create configmap web-content",description:"Generate a ConfigMap manifest from web/index.html.",linux:"kubectl create configmap web-content --from-file=index.html=web/index.html --dry-run=client -o yaml > base/40-web-configmap.yaml",windows:"kubectl create configmap web-content --from-file=index.html=web/index.html --dry-run=client -o yaml > base/40-web-configmap.yaml",output:"Wrote base/40-web-configmap.yaml",note:"This writes a file in base/. Re-run it whenever the HTML changes."},{name:"kubectl apply web",description:"Apply the web ConfigMap and Deployment.",linux:"kubectl apply -f base/40-web-configmap.yaml -f base/41-web.yaml",windows:"kubectl apply -f base/40-web-configmap.yaml -f base/41-web.yaml",output:`configmap/web-content created
serviceaccount/web created
service/web created
deployment.apps/web created`},{name:"kubectl apply gateway",description:"Apply the issuer, certificate, Gateway, and HTTPRoute.",linux:"kubectl apply -f base/50-gateway.yaml",windows:"kubectl apply -f base/50-gateway.yaml",output:`clusterissuer.cert-manager.io/selfsigned created
certificate.cert-manager.io/shop-tls created
gateway.gateway.networking.k8s.io/shop-gateway created
httproute.gateway.networking.k8s.io/shop created`},{name:"kubectl get gateway",description:"Confirm the Gateway is accepted and programmed.",linux:"kubectl get gateway -n nginx-gateway",windows:"kubectl get gateway -n nginx-gateway",output:`NAME           CLASS   ADDRESS      PROGRAMMED   AGE
shop-gateway   nginx   10.96.14.20  True         42s`},{name:"kubectl get httproute",description:"Confirm the route is attached to the Gateway.",linux:"kubectl get httproute -n shop",windows:"kubectl get httproute -n shop",output:`NAME   HOSTNAMES         AGE
shop   ["shop.local"]    40s`},{name:"curl through the Gateway",description:"Request the API items through the Gateway HTTP listener.",linux:"curl -s --resolve shop.local:8080:127.0.0.1 http://shop.local:8080/api/items",windows:"curl.exe -s --resolve shop.local:8080:127.0.0.1 http://shop.local:8080/api/items",output:'[{"id":2,"name":"Second item","createdAt":"2026-12-19T09:44:10Z"},{"id":1,"name":"First item","createdAt":"2026-12-19T09:44:10Z"}]'}]}},{n:5,title:"Add autoscaling, a disruption budget, network policies, and RBAC",explain:"The HPA scales the API between 2 and 6 Pods when average CPU passes 60% of requests. The PodDisruptionBudget keeps at least one API Pod available during a drain. The NetworkPolicies start with default-deny for ingress and egress in the shop namespace, then allow only the paths the app needs: DNS to kube-system, the Gateway namespace to web and api, api to postgres, and postgres from api. The deployer ServiceAccount gets a Role that can manage only the objects in shop, not cluster-wide access.",commands:[{label:"Apply HPA, PDB, policies, and RBAC",linux:"kubectl apply -f base/60-hpa.yaml -f base/61-pdb.yaml -f base/62-networkpolicy.yaml -f base/63-rbac.yaml",windows:"kubectl apply -f base/60-hpa.yaml -f base/61-pdb.yaml -f base/62-networkpolicy.yaml -f base/63-rbac.yaml",output:`horizontalpodautoscaler.autoscaling/api created
poddisruptionbudget.policy/api created
networkpolicy.networking.k8s.io/default-deny created
networkpolicy.networking.k8s.io/allow-dns created
networkpolicy.networking.k8s.io/web created
networkpolicy.networking.k8s.io/api created
networkpolicy.networking.k8s.io/postgres created
serviceaccount/deployer created
role.rbac.authorization.k8s.io/deployer created
rolebinding.rbac.authorization.k8s.io/deployer created`},{label:"Check the autoscaler",linux:`kubectl get hpa -n shop
kubectl top pods -n shop`,windows:`kubectl get hpa -n shop
kubectl top pods -n shop`,output:`NAME   REFERENCE         TARGETS   MINPODS   MAXPODS   REPLICAS   AGE
api    Deployment/api    3%/60%    2         6         2          35s
NAME                   CPU(cores)   MEMORY(bytes)
api-6b7c9d8f5-4x2lm    3m           18Mi
api-6b7c9d8f5-9k4pz    4m           19Mi
shop-db-0              6m           34Mi
web-5c8f7d9b6-2jq7x    1m           9Mi
web-5c8f7d9b6-8pzl4    1m           9Mi`,note:"CPU shows as a percentage of requests. Low traffic gives a low number."},{label:"Test least-privilege RBAC",linux:`kubectl auth can-i list pods --namespace shop --as=system:serviceaccount:shop:deployer
kubectl auth can-i delete secrets --namespace shop --as=system:serviceaccount:shop:deployer`,windows:`kubectl auth can-i list pods --namespace shop --as=system:serviceaccount:shop:deployer
kubectl auth can-i delete secrets --namespace shop --as=system:serviceaccount:shop:deployer`,output:`yes
no`},{label:"Test default-deny with a temporary Pod",linux:"kubectl run curl-test --namespace shop --image=curlimages/curl:8.11.0 --rm -it --restart=Never -- curl -s --max-time 3 http://api:8080/healthz",windows:"kubectl run curl-test --namespace shop --image=curlimages/curl:8.11.0 --rm -it --restart=Never -- curl -s --max-time 3 http://api:8080/healthz",output:`curl: (28) Resumption timed out after 3 seconds
pod "curl-test" deleted`,note:"The test Pod has no allowed egress, so the call times out. Traffic from a Pod labelled app=web would be allowed to reach api."}],files:[{path:"base/60-hpa.yaml",lang:"yaml",code:`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
  namespace: shop
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 2
  maxReplicas: 6
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
`},{path:"base/61-pdb.yaml",lang:"yaml",code:`apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api
  namespace: shop
spec:
  minAvailable: 1
  selector:
    matchLabels:
      app: api
`},{path:"base/62-networkpolicy.yaml",lang:"yaml",code:`apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny
  namespace: shop
spec:
  podSelector: {}
  policyTypes: ["Ingress", "Egress"]
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-dns
  namespace: shop
spec:
  podSelector: {}
  policyTypes: ["Egress"]
  egress:
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: kube-system
      ports:
        - protocol: UDP
          port: 53
        - protocol: TCP
          port: 53
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: web
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: web
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: nginx-gateway
          podSelector:
            matchLabels:
              app.kubernetes.io/name: nginx-gateway-fabric   # the data plane Pods
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes: ["Ingress", "Egress"]
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: nginx-gateway
      ports:
        - protocol: TCP
          port: 8080
  egress:
    - to:
        - podSelector:
            matchLabels:
              app: postgres
      ports:
        - protocol: TCP
          port: 5432
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: postgres
  namespace: shop
spec:
  podSelector:
    matchLabels:
      app: postgres
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: api
      ports:
        - protocol: TCP
          port: 5432
`},{path:"base/63-rbac.yaml",lang:"yaml",code:`apiVersion: v1
kind: ServiceAccount
metadata:
  name: deployer
  namespace: shop
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: deployer
  namespace: shop
rules:
  - apiGroups: ["apps"]
    resources: ["deployments", "replicasets"]
    verbs: ["get", "list", "watch", "create", "update", "patch"]
  - apiGroups: [""]
    resources: ["pods", "services", "configmaps"]
    verbs: ["get", "list", "watch"]
  - apiGroups: [""]
    resources: ["pods/log"]
    verbs: ["get"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: deployer
  namespace: shop
subjects:
  - kind: ServiceAccount
    name: deployer
    namespace: shop
roleRef:
  kind: Role
  name: deployer
  apiGroup: rbac.authorization.k8s.io
`}],terminal:{welcome:"Step 5: simulated autoscaling, policy, and RBAC checks.",cwd:{linux:"~/k8s-lab/kubeshop",windows:"C:\\Users\\learner\\k8s-lab\\kubeshop"},commands:[{name:"kubectl apply policies",description:"Apply HPA, PDB, NetworkPolicies, and RBAC.",linux:"kubectl apply -f base/60-hpa.yaml -f base/61-pdb.yaml -f base/62-networkpolicy.yaml -f base/63-rbac.yaml",windows:"kubectl apply -f base/60-hpa.yaml -f base/61-pdb.yaml -f base/62-networkpolicy.yaml -f base/63-rbac.yaml",output:`horizontalpodautoscaler.autoscaling/api created
poddisruptionbudget.policy/api created
networkpolicy.networking.k8s.io/default-deny created
networkpolicy.networking.k8s.io/allow-dns created
networkpolicy.networking.k8s.io/web created
networkpolicy.networking.k8s.io/api created
networkpolicy.networking.k8s.io/postgres created
serviceaccount/deployer created
role.rbac.authorization.k8s.io/deployer created
rolebinding.rbac.authorization.k8s.io/deployer created`},{name:"kubectl get hpa",description:"Check the autoscaler target and current replicas.",linux:"kubectl get hpa -n shop",windows:"kubectl get hpa -n shop",output:`NAME   REFERENCE         TARGETS   MINPODS   MAXPODS   REPLICAS   AGE
api    Deployment/api    3%/60%    2         6         2          35s`},{name:"kubectl top pods",description:"Show CPU and memory use; needs metrics-server.",linux:"kubectl top pods -n shop",windows:"kubectl top pods -n shop",output:`NAME                   CPU(cores)   MEMORY(bytes)
api-6b7c9d8f5-4x2lm    3m           18Mi
api-6b7c9d8f5-9k4pz    4m           19Mi
shop-db-0              6m           34Mi
web-5c8f7d9b6-2jq7x    1m           9Mi
web-5c8f7d9b6-8pzl4    1m           9Mi`},{name:"kubectl auth can-i",description:"Check what the deployer ServiceAccount may do.",linux:"kubectl auth can-i delete secrets --namespace shop --as=system:serviceaccount:shop:deployer",windows:"kubectl auth can-i delete secrets --namespace shop --as=system:serviceaccount:shop:deployer",output:"no"},{name:"kubectl get networkpolicies",description:"List the NetworkPolicies in shop.",linux:"kubectl get networkpolicies -n shop",windows:"kubectl get networkpolicies -n shop",output:`NAME           POD-SELECTOR   AGE
default-deny   <none>         38s
allow-dns      <none>         38s
web            app=web        38s
api            app=api        38s
postgres       app=postgres   38s`},{name:"kubectl run curl-test",description:"Confirm default-deny blocks a new Pod from calling the API.",linux:"kubectl run curl-test --namespace shop --image=curlimages/curl:8.11.0 --rm -it --restart=Never -- curl -s --max-time 3 http://api:8080/healthz",windows:"kubectl run curl-test --namespace shop --image=curlimages/curl:8.11.0 --rm -it --restart=Never -- curl -s --max-time 3 http://api:8080/healthz",output:`curl: (28) Resumption timed out after 3 seconds
pod "curl-test" deleted`}]}},{n:6,title:"Add a backup CronJob and run failure drills",explain:"The backup CronJob runs pg_dump once per night into a PersistentVolumeClaim that is separate from the database volume. To test a rollout and a rollback, you will push a bad image tag and watch the rollout stall while the old Pods keep serving. The Deployment reports Progressing=False, and `kubectl rollout undo` returns to the healthy revision. Read the events with `kubectl get events` whenever a Pod does not start.",commands:[{label:"Apply the backup job and run it once by hand",linux:`kubectl apply -f base/70-backup.yaml
kubectl create job --from=cronjob/shop-backup -n shop manual-backup-1
kubectl logs job/manual-backup-1 -n shop`,windows:`kubectl apply -f base/70-backup.yaml
kubectl create job --from=cronjob/shop-backup -n shop manual-backup-1
kubectl logs job/manual-backup-1 -n shop`,output:`persistentvolumeclaim/backup-data created
cronjob.batch/shop-backup created
job.batch/manual-backup-1 created
pg_dump: dumping contents of database "shop"
pg_dump: finished, wrote /backup/shop-2026-12-19.sql`},{label:"Push a bad image and watch the rollout stall",linux:`kubectl set image deployment/api api=shop-api:9.9.9 -n shop
kubectl rollout status deployment/api -n shop --timeout=30s`,windows:`kubectl set image deployment/api api=shop-api:9.9.9 -n shop
kubectl rollout status deployment/api -n shop --timeout=30s`,output:`deployment.apps/api image updated
Waiting for deployment "api" rollout to finish: 0 out of 2 new replicas have been updated...
error: timed out waiting for the condition`,note:"The command exits non-zero and the old Pods keep serving. Check `kubectl get events -n shop` or `kubectl describe deploy api -n shop` for ImagePullBackOff."},{label:"Roll back",linux:`kubectl rollout undo deployment/api -n shop
kubectl rollout status deployment/api -n shop --timeout=120s`,windows:`kubectl rollout undo deployment/api -n shop
kubectl rollout status deployment/api -n shop --timeout=120s`,output:`deployment.apps/api rolled back
deployment "api" successfully rolled out`},{label:"Drain the node to see the PDB protect the API",linux:"kubectl drain k8s-shop-control-plane --ignore-daemonsets --delete-emptydir-data",windows:"kubectl drain k8s-shop-control-plane --ignore-daemonsets --delete-emptydir-data",output:`node/k8s-shop-control-plane cordoned
evicting pod shop/shop-db-0
cannot evict pod as it would violate the pod's disruption budget (for api-6b7c9d8f5-4x2lm)
evicting pod shop/api-6b7c9d8f5-9k4pz
pod/api-6b7c9d8f5-9k4pz evicted
node/k8s-shop-control-plane drained`,note:"The StatefulSet Pod has no PDB, so it is evicted and rescheduled. In a one-node kind cluster the database has nowhere to move; run `kubectl uncordon k8s-shop-control-plane` right after."}],files:[{path:"base/70-backup.yaml",lang:"yaml",code:`apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: backup-data
  namespace: shop
spec:
  accessModes: ["ReadWriteOnce"]
  resources:
    requests:
      storage: 1Gi
---
apiVersion: batch/v1
kind: CronJob
metadata:
  name: shop-backup
  namespace: shop
spec:
  schedule: "0 2 * * *"            # 02:00 every day, cluster local time
  concurrencyPolicy: Forbid
  successfulJobsHistoryLimit: 2
  failedJobsHistoryLimit: 2
  jobTemplate:
    spec:
      backoffLimit: 2
      template:
        metadata:
          labels:
            app: shop-backup
        spec:
          restartPolicy: Never
          serviceAccountName: backup
          automountServiceAccountToken: false
          securityContext:
            runAsNonRoot: true
            runAsUser: 70             # postgres user in the alpine image
            fsGroup: 70
            seccompProfile:
              type: RuntimeDefault
          containers:
            - name: pg-dump
              image: postgres:17-alpine
              envFrom:
                - secretRef:
                    name: db-creds
              env:
                - name: PGHOST
                  value: postgres
                - name: PGDATABASE
                  value: shop
              command: ["sh", "-c"]
              args:
                - |
                  set -eu
                  out=/backup/shop-$(date +%Y-%m-%d).sql
                  pg_dump --no-owner --file "$out"
                  echo "pg_dump: finished, wrote $out"
                  # Keep the newest 7 files and delete older dumps.
                  ls -1t /backup/shop-*.sql | tail -n +8 | xargs -r rm --
              resources:
                requests:
                  cpu: 50m
                  memory: 64Mi
                limits:
                  cpu: 250m
                  memory: 128Mi
              securityContext:
                allowPrivilegeEscalation: false
                capabilities:
                  drop: ["ALL"]
              volumeMounts:
                - name: backup
                  mountPath: /backup
          volumes:
            - name: backup
              persistentVolumeClaim:
                claimName: backup-data
---
apiVersion: v1
kind: ServiceAccount
metadata:
  name: backup
  namespace: shop
`}],terminal:{welcome:"Step 6: simulated backup and rollout drill commands.",cwd:{linux:"~/k8s-lab/kubeshop",windows:"C:\\Users\\learner\\k8s-lab\\kubeshop"},commands:[{name:"kubectl apply backup",description:"Create the backup PVC and CronJob.",linux:"kubectl apply -f base/70-backup.yaml",windows:"kubectl apply -f base/70-backup.yaml",output:`persistentvolumeclaim/backup-data created
cronjob.batch/shop-backup created
serviceaccount/backup created`},{name:"kubectl create job --from=cronjob",description:"Run the backup job once now.",linux:"kubectl create job --from=cronjob/shop-backup -n shop manual-backup-1",windows:"kubectl create job --from=cronjob/shop-backup -n shop manual-backup-1",output:"job.batch/manual-backup-1 created"},{name:"kubectl logs job",description:"Read the backup job output.",linux:"kubectl logs job/manual-backup-1 -n shop",windows:"kubectl logs job/manual-backup-1 -n shop",output:`pg_dump: dumping contents of database "shop"
pg_dump: finished, wrote /backup/shop-2026-12-19.sql`},{name:"kubectl set image",description:"Push a bad image tag to test the rollout guard.",linux:"kubectl set image deployment/api api=shop-api:9.9.9 -n shop",windows:"kubectl set image deployment/api api=shop-api:9.9.9 -n shop",output:"deployment.apps/api image updated",note:"This starts a rollout with an image that does not exist. The old Pods stay ready because maxUnavailable is 0."},{name:"kubectl rollout undo",description:"Roll back to the previous healthy revision.",linux:"kubectl rollout undo deployment/api -n shop",windows:"kubectl rollout undo deployment/api -n shop",output:"deployment.apps/api rolled back"},{name:"kubectl get events",description:"Show warning events to find why a Pod does not start.",linux:"kubectl get events -n shop --field-selector type=Warning",windows:"kubectl get events -n shop --field-selector type=Warning",output:`LAST SEEN   TYPE      REASON      OBJECT              MESSAGE
2m          Warning   Failed      pod/api-6b7c9d8f5-x9k2p   Failed to pull image "shop-api:9.9.9": not found
2m          Warning   BackOff     pod/api-6b7c9d8f5-x9k2p   Back-off pulling image "shop-api:9.9.9"`}]}},{n:7,title:"Add Kustomize overlays and a GitHub Actions workflow",explain:"The base kustomization lists every manifest, so `kubectl apply -k overlays/dev` applies the whole stack in one command. The dev overlay runs one replica and uses the dev tag. The prod overlay runs three API and web replicas and raises the HPA maximum. The workflow builds the API image, renders both overlays with kustomize to catch YAML errors, and runs a smoke test in a kind cluster on every push. Kustomize's `images` transformer changes tags in base manifests without editing them.",commands:[{label:"Render overlays locally before applying",linux:`kubectl kustomize overlays/dev > /dev/null && kubectl kustomize overlays/prod > /dev/null && echo "overlays render"
kubectl apply -k overlays/dev`,windows:`kubectl kustomize overlays/dev > $null; kubectl kustomize overlays/prod > $null; Write-Output "overlays render"
kubectl apply -k overlays/dev`,output:`overlays render
namespace/shop unchanged
resourcequota/shop-quota unchanged
deployment.apps/api configured
deployment.apps/web configured
service/api unchanged
httproute.gateway.networking.k8s.io/shop unchanged`},{label:"Confirm the prod overlay settings",linux:"kubectl kustomize overlays/prod | grep -E 'replicas:|newTag|maxReplicas|value: shop-api'",windows:"kubectl kustomize overlays/prod | Select-String -Pattern 'replicas:|newTag|maxReplicas|value: shop-api'",output:`  replicas: 3
  replicas: 3
  maxReplicas: 10
  image: shop-api:1.5.0
  image: nginxinc/nginx-unprivileged:1.28`,note:"Rendering does not touch the cluster. Review the output before applying prod."},{label:"Check the finished tree",linux:"find . -maxdepth 3 -not -path './.git*' -not -path './node_modules*' | sort",windows:"Get-ChildItem -Recurse -Depth 3 -Name | Where-Object { $_ -notlike '.git*' } | Sort-Object",output:`.
.github
.github\\workflows
.github\\workflows\\ci.yml
api
api\\Dockerfile
api\\go.mod
api\\main.go
base
base\\00-namespace.yaml
base\\10-config.yaml
base\\20-postgres.yaml
base\\30-api.yaml
base\\40-web-configmap.yaml
base\\41-web.yaml
base\\50-gateway.yaml
base\\60-hpa.yaml
base\\61-pdb.yaml
base\\62-networkpolicy.yaml
base\\63-rbac.yaml
base\\70-backup.yaml
base\\kustomization.yaml
cluster-config.yaml
overlays
overlays\\dev\\kustomization.yaml
overlays\\prod\\kustomization.yaml
web\\index.html`}],files:[{path:"base/kustomization.yaml",lang:"yaml",code:`apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
  - 00-namespace.yaml
  - 10-config.yaml
  - 20-postgres.yaml
  - 30-api.yaml
  - 40-web-configmap.yaml
  - 41-web.yaml
  - 50-gateway.yaml
  - 60-hpa.yaml
  - 61-pdb.yaml
  - 62-networkpolicy.yaml
  - 63-rbac.yaml
  - 70-backup.yaml
`},{path:"overlays/dev/kustomization.yaml",lang:"yaml",code:`apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
  - ../../base
patches:
  - target:
      kind: Deployment
      name: api
    patch: |
      - op: replace
        path: /spec/replicas
        value: 1
  - target:
      kind: Deployment
      name: web
    patch: |
      - op: replace
        path: /spec/replicas
        value: 1
images:
  - name: shop-api
    newTag: dev
`},{path:"overlays/prod/kustomization.yaml",lang:"yaml",code:`apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
  - ../../base
patches:
  - target:
      kind: Deployment
      name: api
    patch: |
      - op: replace
        path: /spec/replicas
        value: 3
  - target:
      kind: Deployment
      name: web
    patch: |
      - op: replace
        path: /spec/replicas
        value: 3
  - target:
      kind: HorizontalPodAutoscaler
      name: api
    patch: |
      - op: replace
        path: /spec/maxReplicas
        value: 10
images:
  - name: shop-api
    newTag: 1.5.0
`},{path:".github/workflows/ci.yml",lang:"yaml",code:`name: Build and smoke test KubeShop

on:
  push:
    branches: [main]
  pull_request:

jobs:
  smoke:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Render both overlays
        run: |
          kubectl kustomize overlays/dev > /dev/null
          kubectl kustomize overlays/prod > /dev/null

      - name: Build the API image
        run: docker build -t shop-api:dev ./api

      - name: Create kind cluster
        uses: helm/kind-action@v1
        with:
          cluster_name: k8s-shop

      - name: Load image and install add-ons
        run: |
          kind load docker-image shop-api:dev --name k8s-shop
          kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
          kubectl kustomize "https://github.com/nginx/nginx-gateway-fabric/config/crd/gateway-api/standard" | kubectl apply -f -
          helm install ngf oci://ghcr.io/nginx/charts/nginx-gateway-fabric --create-namespace -n nginx-gateway --set nginx.service.type=NodePort

      - name: Deploy dev overlay and wait
        run: |
          kubectl apply -k overlays/dev
          kubectl rollout status deployment/api -n shop --timeout=180s
          kubectl rollout status deployment/web -n shop --timeout=180s
          kubectl wait --for=condition=Ready certificate/shop-tls -n nginx-gateway --timeout=120s

      - name: Smoke test through the API port-forward
        run: |
          kubectl port-forward -n shop service/api 8080:8080 &
          sleep 3
          curl -fsS http://127.0.0.1:8080/healthz
          curl -fsS http://127.0.0.1:8080/api/items | grep -q "First item"
`}],terminal:{welcome:"Step 7: simulated kustomize rendering and overlay checks.",cwd:{linux:"~/k8s-lab/kubeshop",windows:"C:\\Users\\learner\\k8s-lab\\kubeshop"},commands:[{name:"kubectl kustomize",description:"Render an overlay to check it before applying.",linux:'kubectl kustomize overlays/dev > /dev/null && echo "overlays render"',windows:'kubectl kustomize overlays/dev > $null; Write-Output "overlays render"',output:"overlays render"},{name:"kubectl apply -k",description:"Apply the dev overlay to the cluster.",linux:"kubectl apply -k overlays/dev",windows:"kubectl apply -k overlays/dev",output:`namespace/shop unchanged
resourcequota/shop-quota unchanged
deployment.apps/api configured
deployment.apps/web configured
service/api unchanged
httproute.gateway.networking.k8s.io/shop unchanged`},{name:"kubectl get all -n shop",description:"Overview of what runs in the shop namespace.",linux:"kubectl get all -n shop",windows:"kubectl get all -n shop",output:`NAME                        READY   STATUS    RESTARTS   AGE
pod/api-6b7c9d8f5-4x2lm     1/1     Running   0          18m
pod/shop-db-0               1/1     Running   0          26m
pod/web-5c8f7d9b6-2jq7x     1/1     Running   0          21m

NAME              TYPE        CLUSTER-IP      PORT(S)    AGE
service/api       ClusterIP   10.96.201.14    8080/TCP   18m
service/postgres  ClusterIP   None            5432/TCP   26m
service/web       ClusterIP   10.96.233.71    8080/TCP   21m

NAME                   READY   UP-TO-DATE   AVAILABLE   AGE
deployment.apps/api    2/2     2            2           18m
deployment.apps/web    2/2     2            2           21m

NAME                       READY   AGE
statefulset.apps/shop-db   1/1     26m`,note:"Output edited: the AGE and Pod suffix values depend on your run."}]}}],uh=`kubeshop/
├── .github/workflows/ci.yml        # render overlays, build image, kind smoke test
├── cluster-config.yaml             # kind cluster with host ports 8080 and 8443
├── api/
│   ├── Dockerfile                  # multi-stage build, distroless non-root runtime
│   ├── go.mod                      # module and pgx driver
│   └── main.go                     # HTTP API with /healthz, /readyz, /api/items
├── web/
│   └── index.html                  # static page that calls /api/items
├── base/
│   ├── kustomization.yaml          # lists every base manifest
│   ├── 00-namespace.yaml           # Namespace, ResourceQuota, LimitRange
│   ├── 10-config.yaml              # ConfigMaps app-config and db-init, Secret db-creds
│   ├── 20-postgres.yaml            # headless Service and StatefulSet with PVC template
│   ├── 30-api.yaml                 # ServiceAccount, Service, Deployment with probes
│   ├── 40-web-configmap.yaml       # generated from web/index.html
│   ├── 41-web.yaml                 # ServiceAccount, Service, nginx Deployment
│   ├── 50-gateway.yaml             # ClusterIssuer, Certificate, Gateway, HTTPRoute
│   ├── 60-hpa.yaml                 # autoscaling/v2 HPA for api
│   ├── 61-pdb.yaml                 # PodDisruptionBudget for api
│   ├── 62-networkpolicy.yaml       # default-deny plus allowed paths
│   ├── 63-rbac.yaml                # deployer ServiceAccount, Role, RoleBinding
│   └── 70-backup.yaml              # backup PVC and pg_dump CronJob
└── overlays/
    ├── dev/kustomization.yaml      # 1 replica, image tag dev
    └── prod/kustomization.yaml     # 3 replicas, tag 1.5.0, maxReplicas 10
`,dh=[{path:"base/10-config.yaml (Secret excerpt)",lang:"yaml",code:`apiVersion: v1
kind: Secret
metadata:
  name: db-creds
  namespace: shop
stringData:
  POSTGRES_USER: app
  POSTGRES_PASSWORD: lab-only-change-me
  DB_USER: app
  DB_PASSWORD: lab-only-change-me
# Lab only: the password is readable by anyone who can read this file or the Secret.
# For real clusters use External Secrets Operator or the Secrets Store CSI driver.
`},{path:".env.example",lang:"bash",code:`# Values you might export for local scripts. Never commit a real secret.
KUBECONFIG=~/.kube/config
SHOP_HOST=shop.local
SHOP_HTTP_PORT=8080
SHOP_HTTPS_PORT=8443
`}],ph=["The kind cluster was created from cluster-config.yaml, so host ports 8080 and 8443 map to NodePorts 31437 and 30478","The Helm NodePort values and the Gateway listener ports match the cluster-config containerPorts","The API image is loaded into kind with kind load docker-image after every rebuild; imagePullPolicy is IfNotPresent","The shop namespace enforces the restricted Pod Security profile, and all Pods run as non-root with dropped capabilities","Each Deployment has requests, limits, startup, readiness, and liveness probes","The Service selector labels match the Deployment template labels exactly","The Gateway is in nginx-gateway, its Certificate Secret is in the same namespace, and allowedRoutes lets routes from shop attach","Default-deny NetworkPolicy is present, and you know that kind's default CNI (kindnet) does not enforce it; install Calico or Cilium to test policy locally","The deployer Role grants only the verbs CI needs; it cannot read or delete Secrets","Secrets in Git hold lab values only; use External Secrets Operator or the Secrets Store CSI driver for real clusters","Run kubectl get events -n shop --field-selector type=Warning and kubectl rollout status after each change","Backups run with pg_dump into a separate PVC; test a restore into a scratch namespace before you trust them"],hh=[{symptom:"api Pods stay Pending with 0/1 nodes are available: Insufficient cpu",cause:"The namespace ResourceQuota or the node capacity is already fully requested by web, api, and postgres",fix:"Check `kubectl describe quota -n shop` and `kubectl describe node`. Raise the quota limits or lower requests; on a laptop, scale web and api down with the dev overlay."},{symptom:"api Pods show ImagePullBackOff or ErrImagePull for shop-api:1.0.0",cause:"The image was never loaded into the kind nodes, or the tag in the manifest differs from the loaded tag",fix:"Run `docker build -t shop-api:1.0.0 ./api` then `kind load docker-image shop-api:1.0.0 --name k8s-shop`. Confirm with `kubectl describe pod` that the image name and tag match."},{symptom:"curl http://shop.local:8080/api/items returns 502 Bad Gateway or 404 from the Gateway",cause:"The HTTPRoute is not accepted, the backend Service name or port is wrong, or the Gateway listener port does not match the NodePort mapping",fix:"Run `kubectl describe httproute shop -n shop` and `kubectl describe gateway shop-gateway -n nginx-gateway`. Check the ResolvedRefs and Accepted conditions, then confirm web and api Service ports and EndpointSlices are filled."},{symptom:"API Pod is Ready but every query returns database not ready, or the Pod never becomes Ready",cause:"The NetworkPolicy blocks api to postgres, or the Kind cluster's default CNI ignores policies so the failure is actually wrong DB_USER/DB_PASSWORD values",fix:"Test with `kubectl exec -n shop deploy/api -- wget` is not available on distroless, so check `kubectl logs` for database errors and confirm Secret keys match. If you installed Calico or Cilium, verify the policy allows TCP 5432 from app=api to app=postgres."}],mh=["Install Calico or Cilium in kind and prove the NetworkPolicy tests from step 5 actually block traffic","Add a worker Deployment that consumes a Redis queue and scale it with a KEDA ScaledObject on queue length","Write a Shop CRD and a small operator that creates this whole stack from one object","Move TLS to Let's Encrypt with a DNS-01 ClusterIssuer and a real domain","Add Prometheus and Grafana with ServiceMonitor objects, and alert on api 5xx rate and Pending Pods","Replace kind with a three-node kubeadm cluster and test draining a node while HPA and PDB keep the API available"],fh={meta:ah,overview:sh,architecture:ih,prerequisites:lh,steps:ch,tree:uh,config:dh,deploymentChecklist:ph,failures:hh,extensions:mh};function al(e){const n=String(e||"").replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent),[r,o,a]=n,s=n.join("/");switch(r){case"tier":return{name:"module",tierId:o,moduleId:a,key:s};case"capstone":return{name:"capstone",key:s};case"quiz":return{name:"quiz",quizId:o,key:s};case"interview":return{name:"interview",levelId:o,key:s};case"search":return{name:"search",q:o||"",key:s};default:return{name:"dashboard",key:s||"dashboard"}}}function gh(){const[e,t]=E.useState(()=>al(window.location.hash));return E.useEffect(()=>{const n=()=>t(al(window.location.hash));return window.addEventListener("hashchange",n),()=>window.removeEventListener("hashchange",n)},[]),e}function ne(e){return`#/${String(e).replace(/^#?\/?/,"")}`}function fn(e){return[...e.tiers,...e.tracks??[]]}function yh(e){return fn(e).flatMap(t=>t.modules.map(n=>({tier:t,module:n})))}const sl="lp:sidebar:v1";function kh({curriculum:e,quizzes:t,interviewPrep:n,store:r,route:o,open:a,onClose:s}){const[c,l]=E.useState(()=>{try{return JSON.parse(localStorage.getItem(sl)||"{}")}catch{return{}}});E.useEffect(()=>{try{localStorage.setItem(sl,JSON.stringify(c))}catch{}},[c]);const d=m=>l(g=>({...g,[m]:!g[m]}));return i.jsxs("nav",{id:"sidebar",className:`sidebar${a?" is-open":""}`,"aria-label":"Curriculum",children:[i.jsx("a",{className:"sidebar__home",href:ne(""),children:"Dashboard"}),fn(e).map(m=>{const g=m.modules.map(y=>y.id),f=r.tierProgress(g),k=!!c[m.id];return i.jsxs("section",{className:"tier",children:[i.jsxs("button",{type:"button",className:"tier__header",onClick:()=>d(m.id),"aria-expanded":!k,children:[i.jsx("span",{className:`tier__badge tier__badge--${m.isTrack?"track":m.id}`,title:m.isTrack?"Specialisation track":`Tier ${m.level}`,children:m.isTrack?"★":m.level}),i.jsx("span",{className:"tier__title",children:m.title}),i.jsx("span",{className:"tier__chevron","aria-hidden":"true",children:k?"▸":"▾"})]}),i.jsx("div",{className:"tier__progress",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":f.percent,"aria-label":`${m.title} progress`,children:i.jsx("span",{style:{width:`${f.percent}%`}})}),k?null:i.jsx("ul",{className:"tier__modules",children:m.modules.map(y=>{const b=r.statusOf(y.id),P=o.name==="module"&&o.moduleId===y.id&&o.tierId===m.id;return i.jsx("li",{children:i.jsxs("a",{href:ne(`tier/${m.id}/${y.id}`),className:`mod-link${P?" is-active":""}`,onClick:s,"aria-current":P?"page":void 0,children:[i.jsx("span",{className:`dot dot--${b}`,"aria-hidden":"true"}),i.jsx("span",{className:"mod-link__title",children:y.title}),i.jsxs("span",{className:"mod-link__time",children:[y.estimatedMinutes,"m"]})]})},y.id)})})]},m.id)}),i.jsxs("section",{className:"tier",children:[i.jsx("p",{className:"sidebar__label",children:"Practice"}),i.jsxs("ul",{className:"tier__modules",children:[t.quizzes.map(m=>{var f;const g=(f=r.quiz[m.id])==null?void 0:f.best;return i.jsx("li",{children:i.jsxs("a",{href:ne(`quiz/${m.id}`),className:`mod-link${o.name==="quiz"&&o.quizId===m.id?" is-active":""}`,onClick:s,children:[i.jsx("span",{className:"dot","aria-hidden":"true"}),i.jsx("span",{className:"mod-link__title",children:m.title}),typeof g=="number"?i.jsxs("span",{className:"mod-link__time",children:[g,"%"]}):null]})},m.id)}),i.jsx("li",{children:i.jsxs("a",{href:ne("capstone"),className:`mod-link${o.name==="capstone"?" is-active":""}`,onClick:s,children:[i.jsx("span",{className:"dot","aria-hidden":"true"}),i.jsx("span",{className:"mod-link__title",children:"Capstone Project"})]})}),n.levels.map(m=>i.jsx("li",{children:i.jsxs("a",{href:ne(`interview/${m.id}`),className:`mod-link${o.name==="interview"&&o.levelId===m.id?" is-active":""}`,onClick:s,children:[i.jsx("span",{className:"dot","aria-hidden":"true"}),i.jsxs("span",{className:"mod-link__title",children:["Interview — ",m.title]})]})},m.id))]})]})]})}function vu({diagram:e,intervalMs:t=2200}){const[n,r]=E.useState(0),[o,a]=E.useState(!1),[s,c]=E.useState(!1),l=E.useRef(null),m=!bh()||s,g=(e==null?void 0:e.steps)??[],f=g.length,k=n>=f-1,y=E.useCallback(h=>{a(!1),r(w=>Math.min(f-1,Math.max(0,w+h)))},[f]),b=E.useCallback(()=>{a(!1),r(0)},[]),P=E.useCallback(()=>{!m||f<2||a(h=>(!h&&k&&r(0),!h))},[m,f,k]);E.useEffect(()=>{if(!(!o||!m))return l.current=window.setInterval(()=>{r(h=>h>=f-1?(a(!1),h):h+1)},t),()=>window.clearInterval(l.current)},[o,m,f,t]),E.useEffect(()=>()=>window.clearInterval(l.current),[]);const p=h=>{h.key===" "?(h.preventDefault(),P()):h.key==="ArrowRight"?(h.preventDefault(),y(1)):h.key==="ArrowLeft"&&(h.preventDefault(),y(-1))};if(!f)return null;const u=g[Math.min(n,f-1)];return m?i.jsxs("figure",{className:"diagram",tabIndex:0,onKeyDown:p,"aria-label":`${e.title}. Use space to play or pause, arrow keys to step.`,children:[i.jsx("figcaption",{children:e.title}),i.jsxs("div",{className:"diagram__stage",children:[g.map((h,w)=>i.jsxs("div",{className:`diagram__node${w===n?" is-current":""}${w<n?" is-past":""}`,"aria-hidden":w!==n,children:[i.jsx("span",{className:"diagram__node-index",children:w+1}),i.jsx("span",{className:"diagram__node-label",children:h.label})]},h.label)),i.jsx("span",{className:"diagram__cursor",style:{left:`${f>1?n/(f-1)*100:0}%`},"aria-hidden":"true"})]}),i.jsxs("div",{className:"diagram__detail","aria-live":"polite",children:[i.jsx("strong",{children:u.label}),i.jsx("p",{children:u.detail})]}),i.jsxs("div",{className:"diagram__controls",children:[i.jsx("button",{type:"button",className:"btn",onClick:P,"aria-pressed":o,children:o?"Pause":"Play"}),i.jsx("button",{type:"button",className:"btn btn--ghost",onClick:()=>y(-1),disabled:n===0,children:"Step back"}),i.jsx("button",{type:"button",className:"btn btn--ghost",onClick:()=>y(1),disabled:k,children:"Step"}),i.jsx("button",{type:"button",className:"btn btn--ghost",onClick:b,disabled:n===0&&!o,children:"Reset"}),i.jsxs("span",{className:"diagram__count",children:[n+1," / ",f]})]}),i.jsx("p",{className:"diagram__caption",children:e.caption})]}):i.jsxs("figure",{className:"diagram",children:[i.jsx("figcaption",{children:e.title}),i.jsx("ol",{className:"diagram__static",children:g.map(h=>i.jsxs("li",{children:[i.jsx("strong",{children:h.label}),i.jsx("span",{children:h.detail})]},h.label))}),i.jsx("p",{className:"diagram__caption",children:e.caption}),i.jsx("button",{type:"button",className:"btn btn--ghost",onClick:()=>c(!0),children:"Play the animation instead"})]})}function bh(){const e="(prefers-reduced-motion: reduce)",[t,n]=E.useState(()=>typeof window<"u"&&window.matchMedia?window.matchMedia(e).matches:!1);return E.useEffect(()=>{if(!window.matchMedia)return;const r=window.matchMedia(e),o=a=>n(a.matches);return r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),t}const jr={linux:"Linux",windows:"Windows"},H={panel:"var(--panel, #0f172a)",border:"var(--panel-border, #334155)",text:"var(--text, #e2e8f0)",muted:"var(--text-muted, #94a3b8)",accent:"var(--accent, #38bdf8)"};function Dr(e,t){return(t==="windows"?e.windows:e.linux)??""}function wh(e,t){const n=e==null?void 0:e.cwd;return n&&typeof n=="object"?n[t]||n.linux||"":t==="windows"?"C:\\Users\\learner":"~"}function vh(e){return e==="input"?{color:H.text}:e==="note"?{color:H.accent}:e==="system"?{color:H.muted,fontStyle:"italic"}:{color:H.text}}function xu({spec:e,os:t="linux",onOsChange:n,initialCommand:r="",runToken:o,topic:a="learner"}){const s=E.useMemo(()=>Array.isArray(e==null?void 0:e.commands)?e.commands.filter(S=>S&&S.name):[],[e]),c=wh(e,t),l=t==="windows"?`${c}> `:`${c} $ `,[d,m]=E.useState([]),[g,f]=E.useState(""),[k,y]=E.useState([]),[b,P]=E.useState(-1),p=E.useRef(null),u=E.useRef(null),h=E.useRef(Symbol("initial")),w=E.useCallback((S,j)=>{m(ae=>[...ae,{kind:S,text:j}])},[]),x=E.useCallback(S=>{const j=String(S??"").trim();if(!j)return;m(ie=>[...ie,{kind:"input",text:`${l}${j}`}]),y(ie=>[...ie,j]),P(-1);const ae=j.toLowerCase();if(ae==="clear"){m([]);return}if(ae==="help"){const ie=s.length?["Commands in this lesson:",...s.map(Ee=>`  ${Dr(Ee,t)||Ee.name}  —  ${Ee.description}`),"  help  —  list commands","  clear  —  clear the screen"].join(`
`):"No commands are authored for this module yet.";m(Ee=>[...Ee,{kind:"output",text:ie}]);return}const se=s.find(ie=>Dr(ie,t).trim()===j||ie.name.trim().toLowerCase()===ae);if(!se){const ie=s[0];m(Ee=>[...Ee,{kind:"system",text:ie?`"${j}" is not part of this lesson. Try \`help\` or \`${Dr(ie,t)}\`.`:`"${j}" is not part of this lesson. Try \`help\`.`}]);return}m(ie=>{const Ee=[...ie,{kind:"output",text:se.output??"(no output authored)"}];return se.note&&Ee.push({kind:"note",text:`Note: ${se.note}`}),Ee})},[s,t,l]);E.useEffect(()=>{m([]),f(""),y([]),P(-1),e!=null&&e.welcome&&m([{kind:"system",text:e.welcome}])},[e]),E.useEffect(()=>{if(r){if(o!==void 0){if(o===h.current)return;h.current=o}x(r)}},[r,o]),E.useEffect(()=>{const S=p.current;S&&(S.scrollTop=S.scrollHeight)},[d]);function C(){const S=g.trim();if(!S)return;const ae=s.map(se=>Dr(se,t)).filter(Boolean).filter(se=>se.startsWith(S));ae.length===1?f(`${ae[0]} `):ae.length>1&&m(se=>[...se,{kind:"output",text:ae.join("    ")}])}function A(S){if(S.key==="Enter"){S.preventDefault(),x(g),f("");return}if(S.key==="Tab"){S.preventDefault(),C();return}if(S.key==="ArrowUp"){if(S.preventDefault(),!k.length)return;const j=b<0?k.length-1:Math.max(0,b-1);P(j),f(k[j]);return}if(S.key==="ArrowDown"){if(S.preventDefault(),b<0)return;const j=b+1;j>=k.length?(P(-1),f("")):(P(j),f(k[j]))}}async function T(){const S=d.map(j=>j.text).join(`
`);try{await navigator.clipboard.writeText(S)}catch{}}function M(S){S!==t&&(n&&n(S),f(""),w("system",`Switched to ${jr[S]}. Prompts and commands now use ${jr[S]} form.`))}return i.jsxs("section",{"aria-label":`${a} command console`,style:{border:`1px solid ${H.border}`,borderRadius:12,background:H.panel,color:H.text,overflow:"hidden"},children:[i.jsxs("header",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,padding:"10px 12px",borderBottom:`1px solid ${H.border}`},children:[i.jsx("strong",{style:{fontSize:14,marginRight:"auto"},children:"Try it in your browser"}),i.jsx("div",{role:"group","aria-label":"Command shell",style:{display:"flex",gap:4},children:["linux","windows"].map(S=>{const j=S===t;return i.jsx("button",{type:"button","aria-pressed":j,onClick:()=>M(S),style:{fontSize:12,padding:"4px 10px",borderRadius:999,cursor:"pointer",border:`1px solid ${j?H.accent:H.border}`,background:j?H.accent:"transparent",color:j?H.panel:H.text},children:jr[S]},S)})}),i.jsx("button",{type:"button",onClick:T,style:{fontSize:12,padding:"4px 10px",borderRadius:6,cursor:"pointer",border:`1px solid ${H.border}`,background:"transparent",color:H.text},children:"Copy transcript"})]}),i.jsx("div",{ref:p,role:"log","aria-live":"polite","aria-label":"Console output",style:{minHeight:180,maxHeight:340,overflowY:"auto",padding:12,fontFamily:'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',fontSize:13,lineHeight:1.55},children:d.map((S,j)=>i.jsx("pre",{style:{margin:0,whiteSpace:"pre-wrap",wordBreak:"break-word",...vh(S.kind)},children:S.text},j))}),i.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,borderTop:`1px solid ${H.border}`,padding:"10px 12px"},children:[i.jsx("span",{"aria-hidden":"true",style:{fontFamily:'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',fontSize:13,color:H.accent,whiteSpace:"nowrap"},children:l}),i.jsx("input",{ref:u,value:g,onChange:S=>f(S.target.value),onKeyDown:A,"aria-label":`Command (${jr[t]} shell)`,placeholder:"Type a command, or `help`",autoComplete:"off",autoCapitalize:"off",spellCheck:!1,style:{flex:1,minWidth:0,background:"transparent",border:"none",outline:"none",color:H.text,fontFamily:'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',fontSize:13}}),i.jsx("button",{type:"button",onClick:()=>{var S;x(g),f(""),(S=u.current)==null||S.focus()},style:{fontSize:12,padding:"4px 12px",borderRadius:6,cursor:"pointer",border:`1px solid ${H.accent}`,background:H.accent,color:H.panel},children:"Run"})]}),i.jsx("p",{style:{margin:0,padding:"0 12px 10px",fontSize:11,color:H.muted},children:"Simulated output. Nothing runs on your machine and nothing is downloaded."})]})}const Su="lp:os:v1";function xh(){try{return window.localStorage.getItem(Su)==="windows"?"windows":"linux"}catch{return"linux"}}function Sh(e){try{window.localStorage.setItem(Su,e)}catch{}}function Pu(){const[e,t]=E.useState(xh),n=E.useCallback(r=>{r!=="linux"&&r!=="windows"||(t(r),Sh(r))},[]);return[e,n]}function Ph({tier:e,module:t,store:n,prev:r,next:o}){const a=n.statusOf(t.id),[s,c]=Pu(),[l,d]=E.useState(""),[m,g]=E.useState(0),f=k=>{var y;d(k),g(b=>b+1),(y=document.getElementById("module-terminal"))==null||y.scrollIntoView({behavior:"smooth",block:"start"})};return i.jsxs("article",{className:"module",children:[i.jsxs("header",{className:"module__header",children:[i.jsxs("p",{className:"eyebrow",children:[e.title," · Module ",t.id]}),i.jsx("h1",{children:t.title}),i.jsxs("div",{className:"module__meta",children:[i.jsxs("span",{children:[t.estimatedMinutes," min read"]}),t.tags.map(k=>i.jsx("span",{className:"tag",children:k},k))]}),i.jsx("div",{className:"module__status",children:[["todo","Not started"],["in-progress","In progress"],["done","Completed"]].map(([k,y])=>i.jsx("button",{type:"button",className:`chip${a===k?" is-active":""}`,onClick:()=>n.setStatus(t.id,k),"aria-pressed":a===k,children:y},k))})]}),t.plainSummary?i.jsx("p",{className:"lead",children:t.plainSummary}):null,t.analogy?i.jsxs("div",{className:"callout callout--info",children:[i.jsx("strong",{children:"In plain terms."})," ",i.jsx(Wr,{text:t.analogy})]}):null,i.jsxs("section",{children:[i.jsx("h2",{children:"Detailed explanation"}),t.explanation.map((k,y)=>i.jsx(Ch,{block:k,os:s,onOsChange:c,onRun:f},y))]}),i.jsxs("section",{children:[i.jsx("h2",{children:"How it works"}),i.jsx(vu,{diagram:t.diagram})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Real-time examples"}),t.examples.map(k=>i.jsx(Ah,{example:k,os:s,onOsChange:c,onRun:f},k.title))]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Use cases"}),i.jsxs("div",{className:"grid grid--2",children:[i.jsxs("div",{className:"card card--good",children:[i.jsx("h3",{children:"Where it earns its keep"}),i.jsx("ul",{children:t.useCases.good.map(k=>i.jsx("li",{children:k},k))})]}),i.jsxs("div",{className:"card card--bad",children:[i.jsx("h3",{children:"When not to use it"}),i.jsx("ul",{children:t.useCases.avoid.map(k=>i.jsxs("li",{children:[i.jsx("strong",{children:k.when})," — use ",k.instead,". ",k.why]},k.when))})]})]})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Alternatives and trade-offs"}),i.jsxs("p",{className:"muted",children:["Compared against ",t.alternatives.baseline,"’s nearest neighbours."]}),i.jsx("div",{className:"table-wrap",children:i.jsxs("table",{children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{scope:"col",children:"Approach"}),i.jsx("th",{scope:"col",children:"Pros"}),i.jsx("th",{scope:"col",children:"Cons"}),i.jsx("th",{scope:"col",children:"Performance"}),i.jsx("th",{scope:"col",children:"Ecosystem"}),i.jsx("th",{scope:"col",children:"Best for"})]})}),i.jsx("tbody",{children:t.alternatives.rows.map(k=>i.jsxs("tr",{children:[i.jsx("th",{scope:"row",children:k.approach}),i.jsx("td",{children:k.pros.join("; ")}),i.jsx("td",{children:k.cons.join("; ")}),i.jsx("td",{children:k.performance}),i.jsx("td",{children:k.ecosystem}),i.jsx("td",{children:k.bestFor})]},k.approach))})]})})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"References"}),i.jsx("ul",{className:"refs",children:t.references.map(k=>i.jsxs("li",{children:[i.jsx("a",{href:k.url,target:"_blank",rel:"noreferrer noopener",children:k.title}),i.jsx("span",{className:"tag tag--muted",children:k.kind})]},k.url))})]}),t.terminal?i.jsxs("section",{id:"module-terminal",children:[i.jsx("h2",{children:"Try it in the browser"}),i.jsx("p",{className:"muted",children:"This console is a simulator. It matches the commands from this lesson and shows the output the authors wrote. Nothing runs on your machine."}),i.jsx(xu,{spec:t.terminal,os:s,onOsChange:c,initialCommand:l,runToken:m,topic:t.title})]}):null,i.jsxs("nav",{className:"pager","aria-label":"Module navigation",children:[r?i.jsxs("a",{className:"btn btn--ghost",href:ne(`tier/${r.tier.id}/${r.module.id}`),children:["← ",r.module.title]}):i.jsx("span",{}),o?i.jsxs("a",{className:"btn",href:ne(`tier/${o.tier.id}/${o.module.id}`),children:[o.module.title," →"]}):i.jsx("span",{})]})]})}function Ch({block:e,os:t,onOsChange:n,onRun:r}){switch(e.type){case"h":return i.jsx("h3",{children:e.text});case"code":return i.jsx(rr,{lang:e.lang,code:e.code,linux:e.linux,windows:e.windows,caption:e.caption,os:t,onOsChange:n,onRun:r});case"callout":return i.jsx("div",{className:`callout callout--${e.variant??"info"}`,children:i.jsx(Wr,{text:e.text})});case"list":return i.jsx("ul",{children:e.items.map(o=>i.jsx("li",{children:i.jsx(Wr,{text:o})},o))});default:return i.jsx("p",{children:i.jsx(Wr,{text:e.text})})}}function Wr({text:e}){const t=String(e??"").split(/(`[^`]+`)/g);return i.jsx(i.Fragment,{children:t.map((n,r)=>n.startsWith("`")&&n.endsWith("`")&&n.length>2?i.jsx("code",{children:n.slice(1,-1)},r):i.jsx("span",{children:n},r))})}function rr({code:e,lang:t="text",caption:n,linux:r,windows:o,os:a,onOsChange:s,onRun:c}){const[l,d]=E.useState(!1),m=typeof r=="string"||typeof o=="string",g=a==="windows"?"windows":"linux",f=m?(g==="windows"?o:r)??"":e,k=async()=>{try{await navigator.clipboard.writeText(f),d(!0),window.setTimeout(()=>d(!1),1500)}catch{d(!1)}};return i.jsxs("div",{className:"code",children:[i.jsxs("div",{className:"code__bar",children:[i.jsx("span",{className:"code__lang",children:t}),n?i.jsx("span",{className:"code__caption",children:n}):null,m&&s?i.jsx("span",{className:"os-toggle",role:"group","aria-label":"Command operating system",children:[["linux","Linux"],["windows","Windows"]].map(([y,b])=>i.jsx("button",{type:"button",className:`btn btn--tiny${g===y?" is-active":""}`,"aria-pressed":g===y,onClick:()=>s(y),children:b},y))}):null,m&&c?i.jsx("button",{type:"button",className:"btn btn--tiny",onClick:()=>c(f),children:"Run in browser"}):null,i.jsx("button",{type:"button",className:"btn btn--tiny",onClick:k,children:l?"Copied":"Copy"})]}),i.jsx("pre",{children:i.jsx("code",{children:f})}),i.jsx("span",{className:"sr-only",role:"status",children:l?"Code copied to clipboard":""})]})}function Ah({example:e,os:t,onOsChange:n,onRun:r}){return i.jsxs("div",{className:"example",children:[i.jsx("h3",{children:e.title}),i.jsx("p",{className:"muted",children:e.explain}),i.jsx(rr,{code:e.code,lang:e.lang,linux:e.linux,windows:e.windows,os:t,onOsChange:n,onRun:r}),e.output?i.jsxs("p",{className:"output",children:[i.jsx("span",{children:"Output"})," ",e.output]}):null]})}function Th(e){const t=Array.from({length:e},(n,r)=>r);for(let n=t.length-1;n>0;n-=1){const r=Math.floor(Math.random()*(n+1));[t[n],t[r]]=[t[r],t[n]]}return t}function Eh({quiz:e,store:t,curriculum:n}){var w;const[r]=E.useState(()=>e.questions.map(x=>Th(x.options.length))),[o,a]=E.useState(0),[s,c]=E.useState(null),[l,d]=E.useState(!1),[m,g]=E.useState([]),[f,k]=E.useState(!1),y=e.questions[o],b=E.useMemo(()=>r[o].indexOf(y.answerIndex),[r,o,y]),P=m.filter(x=>x.correct).length,p=(w=t.quiz[e.id])==null?void 0:w.best,u=()=>{s!==null&&(d(!0),g(x=>{var C;return[...x,{id:y.id,correct:s===b,tag:((C=y.tags)==null?void 0:C[0])??"general"}]}))},h=()=>{if(o===e.questions.length-1){const x=m,C=x.filter(A=>A.correct).length;t.recordQuiz(e.id,{score:Math.round(C/e.questions.length*100),total:e.questions.length,missed:x.filter(A=>!A.correct).map(A=>A.tag)}),k(!0);return}a(x=>x+1),c(null),d(!1)};if(f){const x=m.filter(T=>!T.correct),C=e.moduleIds,A=fn(n).find(T=>T.id===e.tier);return i.jsxs("section",{className:"panel",children:[i.jsx("p",{className:"eyebrow",children:e.title}),i.jsxs("h1",{children:[P," / ",e.questions.length," correct"]}),i.jsx("p",{className:"muted",children:P===e.questions.length?"Clean sweep. Move to the next tier.":`Review ${x.length} concept${x.length===1?"":"s"} before moving on.`}),x.length?i.jsxs("div",{className:"card card--bad",children:[i.jsx("h3",{children:"Concepts to revisit"}),i.jsx("ul",{children:[...new Set(x.map(T=>T.tag))].map(T=>i.jsx("li",{children:T},T))}),i.jsx("p",{children:C.map(T=>{const M=A==null?void 0:A.modules.find(S=>S.id===T);return M?i.jsxs("a",{className:"btn btn--ghost",href:ne(`tier/${A.id}/${T}`),children:["Open ",M.title]},T):null})})]}):null,i.jsxs("div",{className:"row",children:[i.jsx("a",{className:"btn",href:ne(""),children:"Back to dashboard"}),i.jsx("button",{type:"button",className:"btn btn--ghost",onClick:()=>{g([]),a(0),c(null),d(!1),k(!1)},children:"Retry"})]})]})}return i.jsxs("section",{className:"panel",children:[i.jsxs("p",{className:"eyebrow",children:[e.title," · Question ",o+1," of ",e.questions.length,typeof p=="number"?` · best ${p}%`:""]}),i.jsx("h1",{className:"quiz__prompt",children:y.prompt}),i.jsx("ul",{className:"quiz__options",children:r[o].map((x,C)=>{const A=s===C,T=C===b;let M="";return l&&T?M=" is-correct":l&&A&&!T?M=" is-wrong":A&&(M=" is-chosen"),i.jsx("li",{children:i.jsxs("button",{type:"button",className:`quiz__option${M}`,onClick:()=>!l&&c(C),disabled:l,"aria-pressed":A,children:[i.jsx("span",{className:"quiz__letter",children:"ABCD"[C]}),i.jsx("span",{children:y.options[x]})]})},x)})}),l?i.jsxs("div",{className:`callout callout--${s===b?"info":"warning"}`,children:[i.jsx("strong",{children:s===b?"Correct. ":"Not quite. "}),y.explanation]}):null,i.jsx("div",{className:"row",children:l?i.jsx("button",{type:"button",className:"btn",onClick:h,children:o===e.questions.length-1?"See results":"Next question"}):i.jsx("button",{type:"button",className:"btn",onClick:u,disabled:s===null,children:"Submit answer"})})]})}function Nh({data:e,levelId:t}){const n=e.levels.find(l=>l.id===t)??e.levels[0],[r,o]=E.useState({}),[a,s]=E.useState(!1),c=l=>o(d=>({...d,[l]:!d[l]}));return i.jsxs("article",{className:"interview",children:[i.jsxs("header",{className:"module__header",children:[i.jsx("p",{className:"eyebrow",children:"Interview preparation"}),i.jsxs("h1",{children:[e.meta.topic," interviews — ",n.title]}),i.jsx("p",{className:"muted",children:n.summary}),i.jsx("div",{className:"tabs",role:"tablist","aria-label":"Experience level",children:e.levels.map(l=>i.jsx("a",{role:"tab","aria-selected":l.id===n.id,className:`tab${l.id===n.id?" is-active":""}`,href:ne(`interview/${l.id}`),children:l.title},l.id))})]}),i.jsxs("section",{children:[i.jsxs("div",{className:"section-head",children:[i.jsx("h2",{children:"Question bank"}),i.jsx("button",{type:"button",className:"btn btn--ghost",onClick:()=>s(l=>!l),children:a?"Show all answers":"Hide all answers"})]}),i.jsx("ul",{className:"qa",children:n.qa.map((l,d)=>{const m=!a&&r[`qa-${d}`];return i.jsxs("li",{children:[i.jsxs("button",{type:"button",className:"qa__q",onClick:()=>c(`qa-${d}`),"aria-expanded":m,children:[i.jsx("span",{children:l.q}),i.jsx("span",{"aria-hidden":"true",children:m?"−":"+"})]}),m?i.jsx("p",{className:"qa__a",children:l.a}):null]},l.q)})})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Live coding challenges"}),n.challenges.map(l=>i.jsxs("div",{className:"card",children:[i.jsx("h3",{children:l.title}),i.jsx("p",{children:l.statement}),i.jsxs("details",{children:[i.jsx("summary",{children:"Hints"}),i.jsx("ul",{children:l.hints.map(d=>i.jsx("li",{children:d},d))})]}),i.jsxs("details",{children:[i.jsx("summary",{children:"Optimal solution"}),i.jsx("pre",{className:"inline-code",children:i.jsx("code",{children:l.solution})}),i.jsx("p",{className:"muted",children:l.complexity})]})]},l.title))]}),i.jsxs("section",{children:[i.jsx("h2",{children:"System design prompts"}),n.systemDesign.map(l=>i.jsxs("div",{className:"card",children:[i.jsx("h3",{children:l.prompt}),i.jsx("ul",{children:l.talkingPoints.map(d=>i.jsx("li",{children:d},d))})]},l.prompt))]}),i.jsxs("section",{className:"grid grid--2",children:[i.jsxs("div",{className:"card card--bad",children:[i.jsx("h3",{children:"Red flags"}),i.jsx("ul",{children:n.redFlags.map(l=>i.jsx("li",{children:l},l))})]}),i.jsxs("div",{className:"card card--good",children:[i.jsx("h3",{children:"Pro tips"}),i.jsx("ul",{children:n.proTips.map(l=>i.jsx("li",{children:l},l))})]})]})]})}function Rh({curriculum:e,quizzes:t,store:n,mastery:r,doneCount:o,total:a}){const s=E.useRef(null),[c,l]=E.useState(""),d=Object.values(n.quiz).flatMap(y=>y.attempts??[]).flatMap(y=>y.missed??[]).reduce((y,b)=>(y[b]=(y[b]??0)+1,y),{}),m=Object.entries(d).sort((y,b)=>b[1]-y[1]).slice(0,6),g=fn(e).flatMap(y=>y.modules.map(b=>({tier:y,mod:b}))).find(y=>n.statusOf(y.mod.id)!=="done"),f=()=>{const y=JSON.stringify(n.exportState(),null,2),b=new Blob([y],{type:"application/json"}),P=URL.createObjectURL(b),p=document.createElement("a");p.href=P,p.download=`kubernetes-learning-progress-${new Date().toISOString().slice(0,10)}.json`,p.click(),URL.revokeObjectURL(P),l("Progress exported.")},k=async y=>{var P;const b=(P=y.target.files)==null?void 0:P[0];if(b)try{const p=await b.text();n.importState(JSON.parse(p)),l("Progress imported and merged.")}catch(p){l(`Import failed: ${p.message}`)}finally{y.target.value=""}};return i.jsxs("div",{className:"dashboard",children:[i.jsxs("section",{className:"hero",children:[i.jsx("p",{className:"eyebrow",children:"Three-tier curriculum"}),i.jsx("h1",{children:"Kubernetes, from first Pod to production mastery"}),i.jsxs("p",{className:"muted",children:[a," modules across foundations, production pipelines, and internals — plus a capstone, three tier quizzes, and a three-level interview bank."]}),i.jsxs("div",{className:"hero__stats",children:[i.jsxs("div",{children:[i.jsxs("strong",{children:[r,"%"]}),i.jsx("span",{children:"Mastery"})]}),i.jsxs("div",{children:[i.jsxs("strong",{children:[o,"/",a]}),i.jsx("span",{children:"Modules done"})]}),i.jsxs("div",{children:[i.jsx("strong",{children:Object.keys(n.quiz).length}),i.jsx("span",{children:"Quizzes attempted"})]})]}),g?i.jsxs("a",{className:"btn",href:ne(`tier/${g.tier.id}/${g.mod.id}`),children:[o===0?"Start with":"Resume",": ",g.mod.title]}):i.jsx("p",{className:"card card--good",children:"Every module is complete. Take the capstone to consolidate."})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Progress by tier and track"}),i.jsx("div",{className:"grid grid--3",children:fn(e).map(y=>{const b=n.tierProgress(y.modules.map(P=>P.id));return i.jsxs("div",{className:"card",children:[i.jsxs("p",{className:"eyebrow",children:[y.isTrack?"Track · ":"",y.title]}),i.jsxs("h3",{children:[b.done,"/",b.total," modules"]}),i.jsx("div",{className:"bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":b.percent,"aria-label":`${y.title} progress`,children:i.jsx("span",{style:{width:`${b.percent}%`}})}),i.jsx("p",{className:"muted",children:y.summary})]},y.id)})})]}),i.jsxs("section",{className:"grid grid--2",children:[i.jsxs("div",{className:"card",children:[i.jsx("h2",{children:"Quiz scores"}),i.jsx("ul",{className:"plain",children:t.quizzes.map(y=>{const b=n.quiz[y.id];return i.jsxs("li",{children:[i.jsx("a",{href:ne(`quiz/${y.id}`),children:y.title}),i.jsx("span",{children:b?`best ${b.best}%`:"not attempted"})]},y.id)})})]}),i.jsxs("div",{className:"card",children:[i.jsx("h2",{children:"Weak areas"}),m.length?i.jsx("ul",{className:"plain",children:m.map(([y,b])=>i.jsxs("li",{children:[i.jsx("span",{children:y}),i.jsxs("span",{children:[b," miss",b===1?"":"es"]})]},y))}):i.jsx("p",{className:"muted",children:"No quiz data yet — take a tier quiz to surface weak areas."})]})]}),i.jsxs("section",{className:"card",children:[i.jsx("h2",{children:"Your data"}),i.jsx("p",{className:"muted",children:"Everything is stored in this browser only. Export to move between machines."}),i.jsxs("div",{className:"row",children:[i.jsx("button",{type:"button",className:"btn",onClick:f,children:"Export progress"}),i.jsx("button",{type:"button",className:"btn btn--ghost",onClick:()=>{var y;return(y=s.current)==null?void 0:y.click()},children:"Import progress"}),i.jsx("input",{ref:s,type:"file",accept:"application/json,.json",onChange:k,className:"sr-only","aria-label":"Import progress file"}),i.jsx("button",{type:"button",className:"btn btn--danger",onClick:()=>{window.confirm("Reset all progress, quiz scores, and preferences?")&&(n.resetAll(),l("Progress reset."))},children:"Reset"})]}),c?i.jsx("p",{className:"notice",role:"status",children:c}):null]}),i.jsxs("section",{className:"grid grid--3",children:[i.jsxs("a",{className:"card card--link",href:ne("capstone"),children:[i.jsx("h3",{children:"Capstone"}),i.jsx("p",{className:"muted",children:"Build the KubeShop capstone: a full shop stack on a local kind cluster with Gateway API, TLS, HPA, and NetworkPolicies."})]}),i.jsxs("a",{className:"card card--link",href:ne("interview/senior"),children:[i.jsx("h3",{children:"Interview prep"}),i.jsx("p",{className:"muted",children:"Junior, mid, and senior question banks with challenges."})]}),i.jsxs("a",{className:"card card--link",href:ne("quiz/q-basic"),children:[i.jsx("h3",{children:"Tier quizzes"}),i.jsx("p",{className:"muted",children:"18 questions with explanations for every answer."})]})]})]})}function Ih({project:e}){var r;const[t,n]=Pu();return i.jsxs("article",{className:"module",children:[i.jsxs("header",{className:"module__header",children:[i.jsx("p",{className:"eyebrow",children:"End-to-end capstone"}),i.jsx("h1",{children:e.meta.title}),i.jsx("p",{className:"muted",children:e.overview})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Architecture"}),i.jsx(vu,{diagram:e.architecture})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Prerequisites"}),i.jsx("ul",{children:e.prerequisites.map(o=>i.jsx("li",{children:o},o))})]}),e.steps.map(o=>{var a;return i.jsxs("section",{className:"step",children:[i.jsxs("h2",{children:[o.n,". ",o.title]}),i.jsx("p",{className:"muted",children:o.explain}),(a=o.commands)!=null&&a.length?i.jsx(jh,{step:o,os:t,onOsChange:n}):null,(o.files??[]).map(s=>i.jsxs("div",{className:"file",children:[i.jsx("p",{className:"file__path",children:s.path}),i.jsx(rr,{code:s.code,lang:s.lang})]},s.path))]},o.n)}),i.jsxs("section",{children:[i.jsx("h2",{children:"Final tree"}),i.jsx("pre",{className:"tree",children:i.jsx("code",{children:e.tree})})]}),(r=e.config)!=null&&r.length?i.jsxs("section",{children:[i.jsx("h2",{children:"Configuration"}),e.config.map(o=>i.jsxs("div",{className:"file",children:[i.jsx("p",{className:"file__path",children:o.path}),i.jsx(rr,{code:o.code,lang:o.lang})]},o.path))]}):null,i.jsxs("section",{className:"grid grid--2",children:[i.jsxs("div",{className:"card",children:[i.jsx("h2",{children:"Deployment checklist"}),i.jsx("ol",{children:e.deploymentChecklist.map(o=>i.jsx("li",{children:o},o))})]}),i.jsxs("div",{className:"card",children:[i.jsx("h2",{children:"When it breaks"}),i.jsx("ul",{children:e.failures.map(o=>i.jsxs("li",{children:[i.jsx("strong",{children:o.symptom})," — ",o.cause,". ",o.fix]},o.symptom))})]})]}),i.jsxs("section",{children:[i.jsx("h2",{children:"Where to take it next"}),i.jsx("ul",{children:e.extensions.map(o=>i.jsx("li",{children:o},o))})]})]})}function jh({step:e,os:t,onOsChange:n}){const[r,o]=E.useState(""),[a,s]=E.useState(0),c=m=>(t==="windows"?m.windows:m.linux)??"",l=m=>{o(c(m)),s(g=>g+1)},d=e.commands.map(c).join(`
`);return i.jsxs(i.Fragment,{children:[i.jsx(rr,{lang:"bash",linux:d,windows:d,caption:"Commands for this step",os:t,onOsChange:n}),i.jsx("div",{className:"row",children:e.commands.map(m=>i.jsxs("button",{type:"button",className:"btn btn--tiny",onClick:()=>l(m),children:["Run: ",m.label]},m.label))}),e.terminal?i.jsx(xu,{spec:e.terminal,os:t,onOsChange:n,initialCommand:r,runToken:a,topic:e.title}):null]})}function Dh(e){return Array.isArray(e)?e.map(t=>{if(!t)return"";switch(t.type){case"code":return`${t.caption??""} ${t.code??t.linux??""} ${t.windows??""}`;case"list":return(t.items??[]).join(" ");case"table":return(t.rows??[]).flat().join(" ");default:return t.text??""}}).join(" "):""}function Lh({curriculum:e,quizzes:t,interviewPrep:n}){const r=[];for(const o of fn(e))for(const a of o.modules)r.push({type:"module",label:o.title,title:a.title,href:`#/tier/${o.id}/${a.id}`,text:[a.title,a.plainSummary??"",a.analogy??"",Dh(a.explanation),(a.tags??[]).join(" ")].join(" ")});for(const o of t.quizzes)r.push({type:"quiz",label:"Quiz",title:o.title,href:`#/quiz/${o.id}`,text:[o.title,...(o.questions??[]).map(a=>`${a.prompt} ${a.explanation}`)].join(" ")});for(const o of n.levels){for(const a of o.qa??[])r.push({type:"interview",label:`${o.title} interview`,title:a.q,href:`#/interview/${o.id}`,text:`${a.q} ${a.a}`});for(const a of o.challenges??[])r.push({type:"challenge",label:`${o.title} challenge`,title:a.title,href:`#/interview/${o.id}`,text:`${a.title} ${a.statement}`})}return r}function Oh(e,t){const n=String(t??"").trim().toLowerCase();if(n.length<2)return[];const r=n.split(/\s+/).filter(Boolean);return e.map(o=>{const a=o.text.toLowerCase(),s=o.title.toLowerCase();let c=0;for(const l of r)s.includes(l)&&(c+=6),a.includes(l)&&(c+=2);return{item:o,score:c}}).filter(o=>o.score>0).sort((o,a)=>a.score-o.score).slice(0,30).map(o=>o.item)}function Mh({index:e,query:t}){const n=Oh(e,t);return i.jsxs("section",{className:"panel",children:[i.jsx("p",{className:"eyebrow",children:"Search"}),i.jsx("h1",{children:t?`Results for “${t}”`:"Search"}),t?n.length===0?i.jsx("p",{className:"muted",children:"Nothing matched. Try a shorter term, or browse a tier in the sidebar."}):i.jsx("ul",{className:"results",children:n.map(r=>i.jsxs("li",{children:[i.jsx("a",{href:r.href,children:r.title}),i.jsxs("div",{className:"results__meta",children:[i.jsx("span",{className:"tag",children:r.type}),i.jsx("span",{className:"muted",children:r.label})]})]},`${r.type}-${r.href}-${r.title}`))}):i.jsx("p",{className:"muted",children:"Type at least two characters in the search box above."})]})}const ue={progress:"lp:progress:v1",quiz:"lp:quiz:v1",prefs:"lp:prefs:v1"},or=new Map,ar=(()=>{try{const e="__lp_probe__";return window.localStorage.setItem(e,"1"),window.localStorage.removeItem(e),!0}catch{return!1}})();function Bt(e,t){try{const n=ar?window.localStorage.getItem(e):or.get(e);return n?JSON.parse(n):t}catch{return t}}function qt(e,t){const n=JSON.stringify(t);try{ar?window.localStorage.setItem(e,n):or.set(e,n)}catch{or.set(e,n)}}const ca={theme:"dark",reducedMotion:!1};function _h(){const[e,t]=E.useState(()=>Bt(ue.progress,{})),[n,r]=E.useState(()=>Bt(ue.quiz,{})),[o,a]=E.useState(()=>Bt(ue.prefs,ca)),s=E.useRef({progress:e,quiz:n,prefs:o});s.current={progress:e,quiz:n,prefs:o},E.useEffect(()=>{const b=P=>{(!P.key||P.key===ue.progress)&&t(Bt(ue.progress,{})),(!P.key||P.key===ue.quiz)&&r(Bt(ue.quiz,{})),(!P.key||P.key===ue.prefs)&&a(Bt(ue.prefs,ca))};return window.addEventListener("storage",b),()=>window.removeEventListener("storage",b)},[]);const c=E.useCallback((b,P)=>{t(p=>{const u={...p,[b]:{status:P,updatedAt:new Date().toISOString()}};return qt(ue.progress,u),u})},[]),l=E.useCallback(b=>{a(P=>{const p={...P,...b};return qt(ue.prefs,p),p})},[]),d=E.useCallback((b,{score:P,total:p,missed:u=[]})=>{r(h=>{const w=h[b]??{best:0,attempts:[]},x={at:new Date().toISOString(),score:P,total:p,missed:u},C={...h,[b]:{best:Math.max(w.best,P),attempts:[...w.attempts,x].slice(-25)}};return qt(ue.quiz,C),C})},[]),m=E.useCallback(()=>{const{progress:b,quiz:P,prefs:p}=s.current;return{version:1,exportedAt:new Date().toISOString(),progress:b,quiz:P,prefs:p}},[]),g=E.useCallback(b=>{if(!b||b.version!==1)throw new Error("Unsupported progress file (expected version 1).");b.progress&&t(P=>{const p=zh(P,b.progress);return qt(ue.progress,p),p}),b.quiz&&r(P=>{const p={...P,...b.quiz};return qt(ue.quiz,p),p}),b.prefs&&a(P=>{const p={...P,...b.prefs};return qt(ue.prefs,p),p})},[]),f=E.useCallback(()=>{for(const b of Object.values(ue))try{ar?window.localStorage.removeItem(b):or.delete(b)}catch{or.delete(b)}t({}),r({}),a(ca)},[]),k=E.useCallback(b=>{var P;return((P=e[b])==null?void 0:P.status)??"todo"},[e]),y=E.useCallback(b=>{const P=b.length||1,p=b.filter(u=>{var h;return((h=e[u])==null?void 0:h.status)==="done"}).length;return{done:p,total:P,percent:Math.round(p/P*100)}},[e]);return{progress:e,quiz:n,prefs:o,statusOf:k,setStatus:c,setPref:l,recordQuiz:d,tierProgress:y,exportState:m,importState:g,resetAll:f,storageAvailable:ar}}function zh(e,t){const n={...e};for(const[r,o]of Object.entries(t)){const a=n[r],s=Date.parse((o==null?void 0:o.updatedAt)??0)||0,c=Date.parse((a==null?void 0:a.updatedAt)??0)||0;(!a||s>=c)&&(n[r]=o)}return n}function Uh(){const e=gh(),t=_h(),[n,r]=E.useState(!1),o=E.useMemo(()=>Lh({curriculum:Ft,quizzes:Rr,interviewPrep:Ir}),[]),a=E.useMemo(()=>yh(Ft),[]),s=E.useMemo(()=>{const f=new Map;for(const k of a)f.set(`${k.tier.id}/${k.module.id}`,k);return f},[a]);E.useEffect(()=>{document.documentElement.dataset.theme=t.prefs.theme},[t.prefs.theme]),E.useEffect(()=>{r(!1),window.scrollTo({top:0,behavior:"auto"})},[e.key]);const c=a.filter(f=>t.statusOf(f.module.id)==="done").length,l=Math.round(c/a.length*100),d=e.name==="module"?s.get(`${e.tierId}/${e.moduleId}`):null,m=d?a.indexOf(d):-1;let g;if(e.name==="module")g=d?i.jsx(Ph,{tier:d.tier,module:d.module,store:t,prev:m>0?a[m-1]:null,next:m>=0&&m<a.length-1?a[m+1]:null}):i.jsx(il,{message:"That module does not exist."});else if(e.name==="quiz"){const f=Rr.quizzes.find(k=>k.id===e.quizId);g=f?i.jsx(Eh,{quiz:f,store:t,curriculum:Ft}):i.jsx(il,{message:"That quiz does not exist."})}else e.name==="interview"?g=i.jsx(Nh,{data:Ir,levelId:e.levelId??Ir.levels[0].id}):e.name==="capstone"?g=i.jsx(Ih,{project:fh}):e.name==="search"?g=i.jsx(Mh,{index:o,query:e.q}):g=i.jsx(Rh,{curriculum:Ft,quizzes:Rr,store:t,mastery:l,doneCount:c,total:a.length});return i.jsxs("div",{className:"app",children:[i.jsx("a",{className:"skip-link",href:"#main",children:"Skip to content"}),i.jsxs("header",{className:"topbar",children:[i.jsxs("button",{type:"button",className:"icon-btn menu-btn",onClick:()=>r(f=>!f),"aria-expanded":n,"aria-controls":"sidebar",children:[i.jsx("span",{"aria-hidden":"true",children:"☰"}),i.jsx("span",{className:"sr-only",children:"Toggle navigation"})]}),i.jsxs("a",{className:"brand",href:ne(""),children:[i.jsx("span",{className:"brand__mark","aria-hidden":"true",children:"{}"}),i.jsxs("span",{children:[i.jsx("strong",{children:Ft.meta.topic}),i.jsx("small",{children:"Three-Tier Learning Platform"})]})]}),i.jsxs("form",{className:"topbar__search",onSubmit:f=>{f.preventDefault();const k=new FormData(f.currentTarget).get("q");window.location.hash=`#/search/${encodeURIComponent(String(k||"").trim())}`},role:"search",children:[i.jsx("label",{className:"sr-only",htmlFor:"global-search",children:"Search modules, quizzes, and interview questions"}),i.jsx("input",{id:"global-search",name:"q",type:"search",placeholder:"Search modules, quizzes, questions…",autoComplete:"off"})]}),i.jsxs("div",{className:"topbar__actions",children:[i.jsxs("span",{className:"mastery-chip",title:"Overall mastery",children:[l,"% mastery"]}),i.jsx("button",{type:"button",className:"icon-btn",onClick:()=>t.setPref({theme:t.prefs.theme==="dark"?"light":"dark"}),"aria-label":`Switch to ${t.prefs.theme==="dark"?"light":"dark"} theme`,children:t.prefs.theme==="dark"?"☀":"☾"})]})]}),ar?null:i.jsx("p",{className:"banner",role:"status",children:"Browser storage is blocked, so progress will not survive a reload."}),i.jsxs("div",{className:"shell",children:[i.jsx(kh,{curriculum:Ft,quizzes:Rr,interviewPrep:Ir,store:t,route:e,open:n,onClose:()=>r(!1)}),n?i.jsx("button",{type:"button",className:"backdrop",onClick:()=>r(!1),"aria-label":"Close navigation"}):null,i.jsx("main",{id:"main",className:"content",children:g})]})]})}function il({message:e}){return i.jsxs("section",{className:"panel",children:[i.jsx("h1",{children:"Not found"}),i.jsx("p",{children:e}),i.jsx("p",{children:i.jsx("a",{href:ne(""),children:"Back to the dashboard"})})]})}wu(document.getElementById("root")).render(i.jsx(Bu.StrictMode,{children:i.jsx(Uh,{})}));
