const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/about-CTUgtDel.js","assets/about-B08TmYq_.css","assets/resume-CxteCjHV.js","assets/resume-BGxqqL6x.css","assets/portfolio-Dbb9W1vg.js","assets/ProjectCard-BrmUmJyy.js","assets/ProjectCard-Cjt18UqH.css","assets/portfolio-BZCIaVGV.css","assets/pythonCode-D6Q4UAo4.js","assets/ProjectShell-BdUgv56J.js","assets/ProjectShell-DUzVJuM7.css","assets/pythonCode-9YwteA3t.css","assets/dataAnalysis-BoPnENs0.js","assets/dataAnalysis-YnigVBSH.css","assets/contact-BdKJ_etY.js","assets/contact-BSm8tW92.css","assets/notFound-BJ6TC-MT.js","assets/notFound-DUhJcPpK.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,ee=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),te=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},ne=/-\w/g,T=te(e=>e.replace(ne,e=>e.slice(1).toUpperCase())),re=/\B([A-Z])/g,E=te(e=>e.replace(re,`-$1`).toLowerCase()),ie=te(e=>e.charAt(0).toUpperCase()+e.slice(1)),ae=te(e=>e?`on${ie(e)}`:``),D=(e,t)=>!Object.is(e,t),oe=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},O=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},se=e=>{let t=parseFloat(e);return isNaN(t)?e:t},ce=e=>{let t=g(e)?Number(e):NaN;return isNaN(t)?e:t},le,ue=()=>le||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function de(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?he(r):de(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var fe=/;(?![^(]*\))/g,pe=/:([^]+)/,me=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function he(e){let t={};return e.replace(me,e=>e.startsWith(`/*`)?``:e).split(fe).forEach(e=>{if(e){let n=e.split(pe);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function ge(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=ge(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var _e=`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`,ve=e(_e);_e+``;function ye(e){return!!e||e===``}function be(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=we(e[i],t[i],n);return r}function xe(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&we(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function Se(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?xe(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=e.hasOwnProperty(r),a=t.hasOwnProperty(r);if(i&&!a||!i&&a||!we(e[r],t[r],n))return!1}return String(e)===String(t)}function Ce(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function we(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?Ce(e,t,n,be):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:Ce(e,t,n,Se):String(e)===String(t))))}var Te=e=>!!(e&&e.__v_isRef===!0),Ee=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?Te(e)?Ee(e.value):JSON.stringify(e,De,2):String(e),De=(e,t)=>Te(t)?De(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[Oe(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Oe(e))}:_(t)?Oe(t):v(t)&&!d(t)&&!C(t)?String(t):t,Oe=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,k,ke=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&k&&(k.active?(this.parent=k,this.index=(k.scopes||(k.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=k;try{return k=this,e()}finally{k=t}}}on(){++this._on===1&&(this.prevScope=k,k=this)}off(){if(this._on>0&&--this._on===0){if(k===this)k=this.prevScope;else{let e=k;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Ae(){return k}var A,je=new WeakSet,Me=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,k&&(k.active?k.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,je.has(this)&&(je.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ie(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ye(this),ze(this);let e=A,t=Ge;A=this,Ge=!0;try{return this.fn()}finally{Be(this),A=e,Ge=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ue(e);this.deps=this.depsTail=void 0,Ye(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?je.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ve(this)&&this.run()}get dirty(){return Ve(this)}},Ne=0,Pe,Fe;function Ie(e,t=!1){if(e.flags|=8,t){e.next=Fe,Fe=e;return}e.next=Pe,Pe=e}function Le(){Ne++}function Re(){if(--Ne>0)return;if(Fe){let e=Fe;for(Fe=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Pe;){let t=Pe;for(Pe=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function ze(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Be(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ue(r),We(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Ve(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(He(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function He(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Xe)||(e.globalVersion=Xe,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ve(e))))return;e.flags|=2;let t=e.dep,n=A,r=Ge;A=e,Ge=!0;try{ze(e);let n=e.fn(e._value);(t.version===0||D(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{A=n,Ge=r,Be(e),e.flags&=-3}}function Ue(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ue(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function We(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Ge=!0,Ke=[];function qe(){Ke.push(Ge),Ge=!1}function Je(){let e=Ke.pop();Ge=e===void 0||e}function Ye(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=A;A=void 0;try{t()}finally{A=e}}}var Xe=0,Ze=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Qe=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!A||!Ge||A===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==A)t=this.activeLink=new Ze(A,this),A.deps?(t.prevDep=A.depsTail,A.depsTail.nextDep=t,A.depsTail=t):A.deps=A.depsTail=t,$e(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=A.depsTail,t.nextDep=void 0,A.depsTail.nextDep=t,A.depsTail=t,A.deps===t&&(A.deps=e)}return t}trigger(e){this.version++,Xe++,this.notify(e)}notify(e){Le();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Re()}}};function $e(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)$e(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var et=new WeakMap,tt=Symbol(``),nt=Symbol(``),rt=Symbol(``);function j(e,t,n){if(Ge&&A){let t=et.get(e);t||et.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Qe),r.map=t,r.key=n),r.track()}}function it(e,t,n,r,i,a){let o=et.get(e);if(!o){Xe++;return}let s=e=>{e&&e.trigger()};if(Le(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===rt||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(rt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(tt)),f(e)&&s(o.get(nt)));break;case`delete`:i||(s(o.get(tt)),f(e)&&s(o.get(nt)));break;case`set`:f(e)&&s(o.get(tt))}}Re()}function at(e){let t=M(e);return t===e||(j(t,`iterate`,rt),Wt(e))?t:Ut(e)?Ht(e)?t.map(e=>Jt(qt(e))):t.map(Jt):t.map(qt)}function ot(e){return j(e=M(e),`iterate`,rt),e}function st(e,t){return Ut(e)?Jt(Ht(e)?qt(t):t):qt(t)}var ct={__proto__:null,[Symbol.iterator](){return lt(this,Symbol.iterator,e=>st(this,e))},concat(...e){return at(this).concat(...e.map(e=>d(e)?at(e):e))},entries(){return lt(this,`entries`,e=>(e[1]=st(this,e[1]),e))},every(e,t){return dt(this,`every`,e,t,void 0,arguments)},filter(e,t){return dt(this,`filter`,e,t,e=>e.map(e=>st(this,e)),arguments)},find(e,t){return dt(this,`find`,e,t,e=>st(this,e),arguments)},findIndex(e,t){return dt(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return dt(this,`findLast`,e,t,e=>st(this,e),arguments)},findLastIndex(e,t){return dt(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return dt(this,`forEach`,e,t,void 0,arguments)},includes(...e){return pt(this,`includes`,e)},indexOf(...e){return pt(this,`indexOf`,e)},join(e){return at(this).join(e)},lastIndexOf(...e){return pt(this,`lastIndexOf`,e)},map(e,t){return dt(this,`map`,e,t,void 0,arguments)},pop(){return mt(this,`pop`)},push(...e){return mt(this,`push`,e)},reduce(e,...t){return ft(this,`reduce`,e,t)},reduceRight(e,...t){return ft(this,`reduceRight`,e,t)},shift(){return mt(this,`shift`)},some(e,t){return dt(this,`some`,e,t,void 0,arguments)},splice(...e){return mt(this,`splice`,e)},toReversed(){return at(this).toReversed()},toSorted(e){return at(this).toSorted(e)},toSpliced(...e){return at(this).toSpliced(...e)},unshift(...e){return mt(this,`unshift`,e)},values(){return lt(this,`values`,e=>st(this,e))}};function lt(e,t,n){let r=ot(e),i=r[t]();return r!==e&&!Wt(e)&&(i._next=i.next,i.next=()=>{let e=i._next();return e.done||(e.value=n(e.value)),e}),i}var ut=Array.prototype;function dt(e,t,n,r,i,a){let o=ot(e),s=o!==e&&!Wt(e),c=o[t];if(c!==ut[t]){let t=c.apply(e,a);return s?qt(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,st(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function ft(e,t,n,r){let i=ot(e),a=i!==e&&!Wt(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=st(e,t)),n.call(this,t,st(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?st(e,c):c}function pt(e,t,n){let r=M(e);j(r,`iterate`,rt);let i=r[t](...n);return(i===-1||i===!1)&&Gt(n[0])?(n[0]=M(n[0]),r[t](...n)):i}function mt(e,t,n=[]){qe(),Le();let r=M(e)[t].apply(e,n);return Re(),Je(),r}var ht=e(`__proto__,__v_isRef,__isVue`),gt=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function _t(e){_(e)||(e=String(e));let t=M(this);return j(t,`has`,e),t.hasOwnProperty(e)}var vt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?It:Ft:i?Pt:Nt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=ct[t]))return e;if(t===`hasOwnProperty`)return _t}let o=Reflect.get(e,t,N(e)?e:n);if((_(t)?gt.has(t):ht(t))||(r||j(e,`get`,t),i))return o;if(N(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?Bt(e):e}return v(o)?r?Bt(o):Rt(o):o}},yt=class extends vt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=Ut(i);if(!Wt(n)&&!Ut(n)&&(i=M(i),n=M(n)),!a&&N(i)&&!N(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,N(e)?e:r);return e===M(r)&&s&&(o?D(n,i)&&it(e,`set`,t,n,i):it(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&it(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return(!_(t)||!gt.has(t))&&j(e,`has`,t),n}ownKeys(e){return j(e,`iterate`,d(e)?`length`:tt),Reflect.ownKeys(e)}},bt=class extends vt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},xt=new yt,St=new bt,Ct=new yt(!0),wt=e=>e,Tt=e=>Reflect.getPrototypeOf(e);function Et(e,t,n){return function(...r){let i=this.__v_raw,a=M(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?wt:t?Jt:qt;return!t&&j(a,`iterate`,l?nt:tt),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function Dt(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Ot(e,t){let n={get(n){let r=this.__v_raw,i=M(r),a=M(n);e||(D(n,a)&&j(i,`get`,n),j(i,`get`,a));let{has:o}=Tt(i),s=t?wt:e?Jt:qt;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&j(M(t),`iterate`,tt),t.size},has(t){let n=this.__v_raw,r=M(n),i=M(t);return e||(D(t,i)&&j(r,`has`,t),j(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=M(a),s=t?wt:e?Jt:qt;return!e&&j(o,`iterate`,tt),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:Dt(`add`),set:Dt(`set`),delete:Dt(`delete`),clear:Dt(`clear`)}:{add(e){let n=M(this),r=Tt(n),i=M(e),a=!t&&!Wt(e)&&!Ut(e)?i:e;return r.has.call(n,a)||D(e,a)&&r.has.call(n,e)||D(i,a)&&r.has.call(n,i)||(n.add(a),it(n,`add`,a,a)),this},set(e,n){!t&&!Wt(n)&&!Ut(n)&&(n=M(n));let r=M(this),{has:i,get:a}=Tt(r),o=i.call(r,e);o||=(e=M(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?D(n,s)&&it(r,`set`,e,n,s):it(r,`add`,e,n),this},delete(e){let t=M(this),{has:n,get:r}=Tt(t),i=n.call(t,e);i||=(e=M(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&it(t,`delete`,e,void 0,a),o},clear(){let e=M(this),t=e.size!==0,n=e.clear();return t&&it(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Et(r,e,t)}),n}function kt(e,t){let n=Ot(e,t);return(t,r,i)=>r===`__v_isReactive`?!e:r===`__v_isReadonly`?e:r===`__v_raw`?t:Reflect.get(u(n,r)&&r in t?n:t,r,i)}var At={get:kt(!1,!1)},jt={get:kt(!1,!0)},Mt={get:kt(!0,!1)},Nt=new WeakMap,Pt=new WeakMap,Ft=new WeakMap,It=new WeakMap;function Lt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Rt(e){return Ut(e)?e:Vt(e,!1,xt,At,Nt)}function zt(e){return Vt(e,!1,Ct,jt,Pt)}function Bt(e){return Vt(e,!0,St,Mt,Ft)}function Vt(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Lt(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function Ht(e){return Ut(e)?Ht(e.__v_raw):!!(e&&e.__v_isReactive)}function Ut(e){return!!(e&&e.__v_isReadonly)}function Wt(e){return!!(e&&e.__v_isShallow)}function Gt(e){return e?!!e.__v_raw:!1}function M(e){let t=e&&e.__v_raw;return t?M(t):e}function Kt(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&O(e,`__v_skip`,!0),e}var qt=e=>v(e)?Rt(e):e,Jt=e=>v(e)?Bt(e):e;function N(e){return e?e.__v_isRef===!0:!1}function Yt(e){return Zt(e,!1)}function Xt(e){return Zt(e,!0)}function Zt(e,t){return N(e)?e:new Qt(e,t)}var Qt=class{constructor(e,t){this.dep=new Qe,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:M(e),this._value=t?e:qt(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||Wt(e)||Ut(e);e=n?e:M(e),D(e,t)&&(this._rawValue=e,this._value=n?e:qt(e),this.dep.trigger())}};function $t(e){return N(e)?e.value:e}var en={get:(e,t,n)=>t===`__v_raw`?e:$t(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return N(i)&&!N(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function tn(e){return Ht(e)?e:new Proxy(e,en)}var nn=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Qe(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Xe-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&A!==this)return Ie(this,!0),!0}get value(){let e=this.dep.track();return He(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function rn(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new nn(r,i,n)}var an={},on=new WeakMap,sn=void 0;function cn(e,t=!1,n=sn){if(n){let t=on.get(n);t||on.set(n,t=[]),t.push(e)}}function ln(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f}=i,p=e=>o?e:Wt(e)||o===!1||o===0?un(e,1):un(e),m,g,_,v,y=!1,b=!1;if(N(e)?(g=()=>e.value,y=Wt(e)):Ht(e)?(g=()=>p(e),y=!0):d(e)?(b=!0,y=e.some(e=>Ht(e)||Wt(e)),g=()=>e.map(e=>{if(N(e))return e.value;if(Ht(e))return p(e);if(h(e))return f?f(e,2):e()})):g=h(e)?n?f?()=>f(e,2):e:()=>{if(_){qe();try{_()}finally{Je()}}let t=sn;sn=m;try{return f?f(e,3,[v]):e(v)}finally{sn=t}}:r,n&&o){let e=g,t=o===!0?1/0:o;g=()=>un(e(),t)}let x=Ae(),S=()=>{m.stop(),x&&x.active&&c(x.effects,m)};if(s&&n){let e=n;n=(...t)=>{let n=e(...t);return S(),n}}let C=b?Array(e.length).fill(an):an,w=e=>{if(m.flags&1&&(m.dirty||e)){if(n){let t=m.run();if(e||o||y||(b?t.some((e,t)=>D(e,C[t])):D(t,C))){_&&_();let e=sn;sn=m;try{let e=[t,C===an?void 0:b&&C[0]===an?[]:C,v];C=t,f?f(n,3,e):n(...e)}finally{sn=e}}}else m.run()}};return u&&u(w),m=new Me(g),m.scheduler=l?()=>l(w,!1):w,v=e=>cn(e,!1,m),_=m.onStop=()=>{let e=on.get(m);if(e){if(f)f(e,4);else for(let t of e)t();on.delete(m)}},n?a?w(!0):C=m.run():l?l(w.bind(null,!0),!0):m.run(),S.pause=m.pause.bind(m),S.resume=m.resume.bind(m),S.stop=S,S}function un(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,N(e))un(e.value,t,n);else if(d(e))for(let r=0;r<e.length;r++)un(e[r],t,n);else if(p(e)||f(e))e.forEach(e=>{un(e,t,n)});else if(C(e)){for(let r in e)un(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&un(e[r],t,n)}return e}function dn(e,t,n,r){try{return r?e(...r):e()}catch(e){pn(e,t,n)}}function fn(e,t,n,r){if(h(e)){let i=dn(e,t,n,r);return i&&y(i)&&i.catch(e=>{pn(e,t,n)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(fn(e[a],t,n,r));return i}}function pn(e,n,r,i=!0){let a=n?n.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,a=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n){for(let t=0;t<n.length;t++)if(n[t](e,i,a)===!1)return}t=t.parent}if(o){qe(),dn(o,null,10,[e,i,a]),Je();return}}mn(e,r,a,i,s)}function mn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var P=[],hn=-1,gn=[],_n=null,vn=0,yn=Promise.resolve(),bn=null;function xn(e){let t=bn||yn;return e?t.then(this?e.bind(this):e):t}function Sn(e){let t=hn+1,n=P.length;for(;t<n;){let r=t+n>>>1,i=P[r],a=On(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function Cn(e){if(!(e.flags&1)){let t=On(e),n=P[P.length-1];!n||!(e.flags&2)&&t>=On(n)?P.push(e):P.splice(Sn(t),0,e),e.flags|=1,wn()}}function wn(){bn||=yn.then(kn)}function Tn(e){if(!d(e))_n&&e.id===-1?_n.splice(vn+1,0,e):e.flags&1||(gn.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)gn.push(e[t]);wn()}function En(e,t,n=hn+1){for(;n<P.length;n++){let t=P[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;P.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function Dn(e){if(gn.length){let e=[...new Set(gn)].sort((e,t)=>On(e)-On(t));if(gn.length=0,_n){for(let t=0;t<e.length;t++)_n.push(e[t]);return}for(_n=e,vn=0;vn<_n.length;vn++){let e=_n[vn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}_n=null,vn=0}}var On=e=>e.id==null?e.flags&2?-1:1/0:e.id;function kn(e){try{for(hn=0;hn<P.length;hn++){let e=P[hn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),dn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;hn<P.length;hn++){let e=P[hn];e&&(e.flags&=-2)}hn=-1,P.length=0,Dn(e),bn=null,(P.length||gn.length)&&kn(e)}}var F=null,An=null;function jn(e){let t=F;return F=e,An=e&&e.type.__scopeId||null,t}function Mn(e,t=F,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&ma(-1);let i=jn(t),a=ua.length,o;try{o=e(...n)}finally{for(let e=ua.length;e>a;e--)fa();jn(i),r._d&&ma(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Nn(e,n){if(F===null)return e;let r=Ya(F),i=e.dirs||=[];for(let e=0;e<n.length;e++){let[a,o,s,c=t]=n[e];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&un(o),i.push({dir:a,instance:r,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function Pn(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(qe(),fn(c,n,8,[e.el,s,e,t]),Je())}}function Fn(e,t){if(U){let n=U.provides,r=U.parent&&U.parent.provides;r===n&&(n=U.provides=Object.create(r)),n[e]=t}}function In(e,t,n=!1){let r=Ia();if(r||si){let i=si?si._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var Ln=Symbol.for(`v-scx`),Rn=()=>In(Ln);function zn(e,t,n){return Bn(e,t,n)}function Bn(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(Ha){if(c===`sync`){let e=Rn();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=U;u.call=(e,t,n)=>fn(e,p,t,n);let m=!1;c===`post`?u.scheduler=e=>{L(e,p&&p.suspense)}:c!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():Cn(e)}),u.augmentJob=e=>{n&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=ln(e,n,u);return Ha&&(f?f.push(h):d&&h()),h}function Vn(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?Hn(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=za(this),s=Bn(i,a.bind(r),n);return o(),s}function Hn(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Un=Symbol(`_vte`),Wn=e=>e.__isTeleport,Gn=Symbol(`_leaveCb`),Kn=Symbol(`_enterCb`);function qn(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return xr(()=>{e.isMounted=!0}),wr(()=>{e.isUnmounting=!0}),e}var Jn=[Function,Array],Yn={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Jn,onEnter:Jn,onAfterEnter:Jn,onEnterCancelled:Jn,onBeforeLeave:Jn,onLeave:Jn,onAfterLeave:Jn,onLeaveCancelled:Jn,onBeforeAppear:Jn,onAppear:Jn,onAfterAppear:Jn,onAppearCancelled:Jn},Xn=e=>{let t=e.subTree;return t.component?Xn(t.component):t},Zn={name:`BaseTransition`,props:Yn,setup(e,{slots:t}){let n=Ia(),r=qn();return()=>{let i=t.default&&ar(t.default(),!0),a=i&&i.length?Qn(i):n.subTree?Da():void 0;if(!a)return;let o=M(e),{mode:s}=o;if(r.isLeaving)return nr(a);let c=rr(a);if(!c)return nr(a);let l=tr(c,o,r,n,e=>l=e);c.type!==z&&ir(c,l);let u=n.subTree&&rr(n.subTree);if(u&&u.type!==z&&!ya(u,c)&&Xn(n).type!==z){let e=tr(u,o,r,n);if(ir(u,e),s===`out-in`&&c.type!==z)return r.isLeaving=!0,e.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete e.afterLeave,u=void 0},nr(a);s===`in-out`&&c.type!==z?e.delayLeave=(e,t,n)=>{let i=er(r,u);i[String(u.key)]=u,e[Gn]=()=>{t(),e[Gn]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}};function Qn(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==z){t=n;break}}return t}var $n=Zn;function er(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function tr(e,t,n,r,i){let{appear:a,mode:o,persisted:s=!1,onBeforeEnter:c,onEnter:l,onAfterEnter:u,onEnterCancelled:f,onBeforeLeave:p,onLeave:m,onAfterLeave:h,onLeaveCancelled:g,onBeforeAppear:_,onAppear:v,onAfterAppear:y,onAppearCancelled:b}=t,x=String(e.key),S=er(n,e),C=(e,t)=>{e&&fn(e,r,9,t)},w=(e,t)=>{let n=t[1];C(e,t),d(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},ee={mode:o,persisted:s,beforeEnter(t){let r=c;if(!n.isMounted){if(a)r=_||c;else return}t[Gn]&&t[Gn](!0);let i=S[x];i&&ya(e,i)&&i.el[Gn]&&i.el[Gn](),C(r,[t])},enter(t){if(S[x]===e)return;let r=l,i=u,o=f;if(!n.isMounted){if(a)r=v||l,i=y||u,o=b||f;else return}let s=!1;t[Kn]=e=>{s||(s=!0,C(e?o:i,[t]),ee.delayedLeave&&ee.delayedLeave(),t[Kn]=void 0)};let c=t[Kn].bind(null,!1);r?w(r,[t,c]):c()},leave(t,r){let i=String(e.key);if(t[Kn]&&t[Kn](!0),n.isUnmounting)return r();C(p,[t]);let a=!1;t[Gn]=n=>{a||(a=!0,r(),C(n?g:h,[t]),t[Gn]=void 0,S[i]===e&&delete S[i])};let o=t[Gn].bind(null,!1);S[i]=e,m?w(m,[t,o]):o()},clone(e){let a=tr(e,t,n,r,i);return i&&i(a),a}};return ee}function nr(e){if(pr(e))return e=wa(e),e.children=null,e}function rr(e){if(!pr(e))return Wn(e.type)&&e.children?Qn(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function ir(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;ir(Wn(n.type)&&rr(n)||n,t)}else e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function ar(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===R?(o.patchFlag&128&&i++,r=r.concat(ar(o.children,t,s))):(t||o.type!==z)&&r.push(s==null?o:wa(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function or(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function sr(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function cr(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var lr=new WeakMap;function ur(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>ur(e,n&&(d(n)?n[t]:n),r,a,o));return}if(fr(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&ur(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?Ya(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=M(v),b=v===t?i:e=>!cr(_,e)&&u(y,e),x=(e,t)=>!(t&&cr(_,t));if(m!=null&&m!==p){if(dr(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(N(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))dn(p,f,12,[l,_]);else{let t=g(p),n=N(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),lr.delete(e)};t.id=-1,lr.set(e,t),L(t,r)}else dr(e),i()}}}function dr(e){let t=lr.get(e);t&&(t.flags|=8,lr.delete(e))}ue().requestIdleCallback,ue().cancelIdleCallback;var fr=e=>!!e.type.__asyncLoader,pr=e=>e.type.__isKeepAlive;function mr(e,t){gr(e,`a`,t)}function hr(e,t){gr(e,`da`,t)}function gr(e,t,n=U){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(vr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)pr(e.parent.vnode)&&_r(r,t,n,e),e=e.parent}}function _r(e,t,n,r){let i=vr(t,e,r,!0);Tr(()=>{c(r[t],i)},n)}function vr(e,t,n=U,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{qe();let i=za(n),a=fn(t,n,e,r);return i(),Je(),a};return r?i.unshift(a):i.push(a),a}}var yr=e=>(t,n=U)=>{(!Ha||e===`sp`)&&vr(e,(...e)=>t(...e),n)},br=yr(`bm`),xr=yr(`m`),Sr=yr(`bu`),Cr=yr(`u`),wr=yr(`bum`),Tr=yr(`um`),Er=yr(`sp`),Dr=yr(`rtg`),Or=yr(`rtc`);function kr(e,t=U){vr(`ec`,e,t)}var Ar=`components`;function jr(e,t){return Pr(Ar,e,!0,t)||e}var Mr=Symbol.for(`v-ndc`);function Nr(e){return g(e)?Pr(Ar,e,!1)||e:e||Mr}function Pr(e,t,n=!0,r=!1){let i=F||U;if(i){let n=i.type;if(e===Ar){let e=Xa(n,!1);if(e&&(e===t||e===T(t)||e===ie(T(t))))return n}let a=Fr(i[e]||n[e],t)||Fr(i.appContext[e],t);return!a&&r?n:a}}function Fr(e,t){return e&&(e[t]||e[T(t)]||e[ie(T(t))])}function Ir(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&Ht(e),r=!1,s=!1;n&&(r=!Wt(e),s=Ut(e),e=ot(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Jt(qt(e[n])):qt(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}function Lr(e,t,n,r,i,a){if(n??={},F.ce||F.parent&&fr(F.parent)&&F.parent.ce){let e=a!=null&&n.key==null?s({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),B(),_a(R,null,[H(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let c=ua.length;B();let l;try{let i=o&&Rr(o(n)),s=n.key||a||i&&i.key;l=_a(R,{key:(s&&!_(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=ua.length;e>c;e--)fa();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&l.scopeId&&(l.slotScopeIds=[l.scopeId+`-s`]),l}function Rr(e){return e.some(e=>!va(e)||!(e.type===z||e.type===R&&!Rr(e.children)))?e:null}var zr=e=>e?Va(e)?Ya(e):zr(e.parent):null,Br=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>zr(e.parent),$root:e=>zr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Yr(e),$forceUpdate:e=>e.f||=()=>{Cn(e.update)},$nextTick:e=>e.n||=xn.bind(e.proxy),$watch:e=>Vn.bind(e)}),Vr=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),Hr={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(Vr(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else Wr&&(s[n]=0)}let d=Br[n],f,p;if(d)return n===`$attrs`&&j(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return Vr(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||Vr(n,c)||u(o,c)||u(i,c)||u(Br,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Ur(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var Wr=!0;function Gr(e){let t=Yr(e),n=e.proxy,i=e.ctx;Wr=!1,t.beforeCreate&&qr(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:w,render:ee,renderTracked:te,renderTriggered:ne,errorCaptured:T,serverPrefetch:re,expose:E,inheritAttrs:ie,components:ae,directives:D,filters:oe}=t;if(u&&Kr(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=Rt(t))}if(Wr=!0,o)for(let e in o){let t=o[e],a=Qa({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)Jr(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{Fn(t,e[t])})}f&&qr(f,e,`c`);function O(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(O(br,p),O(xr,m),O(Sr,g),O(Cr,_),O(mr,y),O(hr,b),O(kr,T),O(Or,te),O(Dr,ne),O(wr,S),O(Tr,w),O(Er,re),d(E)){if(E.length){let t=e.exposed||={};E.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}ee&&e.render===r&&(e.render=ee),ie!=null&&(e.inheritAttrs=ie),ae&&(e.components=ae),D&&(e.directives=D),re&&sr(e)}function Kr(e,t,n=r){d(e)&&(e=ei(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?In(r.from||n,r.default,!0):In(r.from||n):In(r),N(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function qr(e,t,n){fn(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function Jr(e,t,n,r){let i=r.includes(`.`)?Hn(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&zn(i,n)}else if(h(e))zn(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>Jr(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&zn(i,r,e)}}}function Yr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Xr(c,e,o,!0)),Xr(c,t,o)),v(t)&&a.set(t,c),c}function Xr(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Xr(e,a,n,!0),i&&i.forEach(t=>Xr(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Zr[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var Zr={data:Qr,props:ni,emits:ni,methods:ti,computed:ti,beforeCreate:I,created:I,beforeMount:I,mounted:I,beforeUpdate:I,updated:I,beforeDestroy:I,beforeUnmount:I,destroyed:I,unmounted:I,activated:I,deactivated:I,errorCaptured:I,serverPrefetch:I,components:ti,directives:ti,watch:ri,provide:Qr,inject:$r};function Qr(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function $r(e,t){return ti(ei(e),ei(t))}function ei(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function I(e,t){return e?[...new Set([].concat(e,t))]:t}function ti(e,t){return e?s(Object.create(null),e,t):t}function ni(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),Ur(e),Ur(t??{})):t}function ri(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=I(e[r],t[r]);return n}function ii(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var ai=0;function oi(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=ii(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:ai++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:eo,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||H(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,Ya(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(fn(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=si;si=l;try{return e()}finally{si=t}}};return l}}var si=null,ci=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${T(t)}Modifiers`]||e[`${E(t)}Modifiers`];function li(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&ci(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=a.map(se)));let c,l=i[c=ae(n)]||i[c=ae(T(n))];!l&&o&&(l=i[c=ae(E(n))]),l&&fn(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,fn(u,e,6,a)}}var ui=new WeakMap;function di(e,t,n=!1){let r=n?ui:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=di(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function fi(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,E(t))||u(e,t))}function pi(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=jn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=Oa(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=Oa(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:hi(c)}}catch(t){ua.length=0,pn(t,e,1),v=H(z)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=gi(y,a)),b=wa(b,y,!1,!0))}return n.dirs&&(b=wa(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&ir(Wn(b.type)&&rr(b)||b,n.transition),v=b,jn(_),v}function mi(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(va(r)){if(r.type!==z||r.children===`v-if`){if(n)return;n=r}}else return}return n}var hi=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},gi=(e,t)=>{let n={};for(let r in e)(!o(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function _i(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?vi(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(yi(o,r,n)&&!fi(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||vi(r,o,l):!!o;return!1}function vi(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(yi(t,e,a)&&!fi(n,a))return!0}return!1}function yi(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!we(r,i):r!==i}function bi({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var xi={},Si=()=>Object.create(xi),Ci=e=>Object.getPrototypeOf(e)===xi;function wi(e,t,n,r=!1){let i={},a=Si();e.propsDefaults=Object.create(null),Ei(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:zt(i):e.type.props?i:a,e.attrs=a}function Ti(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=M(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(fi(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=T(o);i[t]=Di(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{Ei(e,t,i,a)&&(l=!0);let r;for(let a in s)(!t||!u(t,a)&&((r=E(a))===a||!u(t,r)))&&(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=Di(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)(!t||!u(t,e))&&(delete a[e],l=!0)}l&&it(e.attrs,`set`,``)}function Ei(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(ee(t))continue;let l=n[t],d;a&&u(a,d=T(t))?!o||!o.includes(d)?r[d]=l:(c||={})[d]=l:fi(e.emitsOptions,t)||(!(t in i)||l!==i[t])&&(i[t]=l,s=!0)}if(o){let n=M(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=Di(a,n,s,i[s],e,!u(i,s))}}return s}function Di(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=za(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===E(n))&&(r=!0))}return r}var Oi=new WeakMap;function ki(e,r,i=!1){let a=i?Oi:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=ki(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=T(c[e]);Ai(n)&&(l[n]=t)}else if(c)for(let e in c){let t=T(e);if(Ai(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function Ai(e){return e[0]!==`$`&&!ee(e)}var ji=e=>e===`_`||e===`_ctx`||e===`$stable`,Mi=e=>d(e)?e.map(Oa):[Oa(e)],Ni=(e,t,n)=>{if(t._n)return t;let r=Mn((...e)=>Mi(t(...e)),n);return r._c=!1,r},Pi=(e,t,n)=>{let r=e._ctx;for(let n in e){if(ji(n))continue;let i=e[n];if(h(i))t[n]=Ni(n,i,r);else if(i!=null){let e=Mi(i);t[n]=()=>e}}},Fi=(e,t)=>{let n=Mi(t);e.slots.default=()=>n},Ii=(e,t,n)=>{for(let r in t)(n||!ji(r))&&(e[r]=t[r])},Li=(e,t,n)=>{let r=e.slots=Si();if(e.vnode.shapeFlag&32){let e=t._;e?(Ii(r,t,n),n&&O(r,`_`,e,!0)):Pi(t,r)}else t&&Fi(e,t)},Ri=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:Ii(a,n,r):(o=!n.$stable,Pi(n,a)),s=n}else n&&(Fi(e,n),s={default:1});if(o)for(let e in a)!ji(e)&&s[e]==null&&delete a[e]},L=aa;function zi(e){return Bi(e)}function Bi(e,i){let a=ue();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,r,i=null,a=null,o=null,s=void 0,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!ya(e,t)&&(i=be(e),he(e,a,o,!0),e=null),t.patchFlag===-2&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===n&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:u,ref:d,shapeFlag:f}=t;switch(u){case ca:y(e,t,r,i);break;case z:b(e,t,r,i);break;case la:e??x(t,r,i,s);break;case R:ae(e,t,r,i,a,o,s,c,l);break;default:f&1?w(e,t,r,i,a,o,s,c,l):f&6?D(e,t,r,i,a,o,s,c,l):(f&64||f&128)&&u.process(e,t,r,i,a,o,s,c,l,Ce)}d!=null&&a?ur(d,e&&e.ref,o,t||e,!t):d==null&&e&&e.ref!=null&&ur(e.ref,null,o,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)te(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),re(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},te=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&T(e.children,d,null,r,i,Vi(e,a),s,u),_&&Pn(e,null,r,`created`),ne(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!ee(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&Ma(f,r,e)}_&&Pn(e,null,r,`beforeMount`);let v=Ui(i,g);v&&g.beforeEnter(d),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&L(()=>{try{f&&Ma(f,r,e),v&&g.enter(d),_&&Pn(e,null,r,`mounted`)}finally{}},i)},ne=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Yi(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;ne(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},T=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?ka(e[l]):Oa(e[l]);v(null,c,t,n,r,i,a,o,s)}},re=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&Hi(r,!1),(g=h.onVnodeBeforeUpdate)&&Ma(g,r,n,e),f&&Pn(n,e,r,`beforeUpdate`),r&&Hi(r,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?E(e.dynamicChildren,d,l,r,i,Vi(n,a),o):s||de(e,n,l,null,r,i,Vi(n,a),o,!1),u>0){if(u&16)ie(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else!s&&d==null&&ie(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&L(()=>{g&&Ma(g,r,n,e),f&&Pn(n,e,r,`updated`)},i)},E=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el&&(c.type===R||!ya(c,l)||c.shapeFlag&198)?m(c.el):n;v(c,l,u,null,r,i,a,o,!0)}},ie=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!ee(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(ee(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},ae=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),T(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(E(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&Wi(e,t,!0)):de(e,t,n,f,i,a,s,c,l)},D=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):O(t,n,r,i,a,o,c):se(e,t,c)},O=(e,t,n,r,i,a,o)=>{let s=e.component=Fa(e,r,i);if(pr(e)&&(s.ctx.renderer=Ce),Ua(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,ce,o),!e.el){let r=s.subTree=H(z);b(null,r,t,n),e.placeholder=r.el}}else ce(s,e,t,n,i,a,o)},se=(e,t,n)=>{let r=t.component=e.component;if(_i(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,le(r,t,n);return}r.next=t,r.update()}else t.el=e.el,r.vnode=t},ce=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=Ki(e);if(n){t&&(t.el=c.el,le(e,t,o)),n.asyncDep.then(()=>{L(()=>{e.isUnmounted||l()},i)});return}}let u=t,d;Hi(e,!1),t?(t.el=c.el,le(e,t,o)):t=c,n&&oe(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&Ma(d,s,t,c),Hi(e,!0);let f=pi(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el),be(p),e,i,a),t.el=f.el,u===null&&bi(e,f.el),r&&L(r,i),(d=t.props&&t.props.onVnodeUpdated)&&L(()=>Ma(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=fr(t);if(Hi(e,!1),l&&oe(l),!m&&(o=c&&c.onVnodeBeforeMount)&&Ma(o,d,t),Hi(e,!0),s&&Te){let t=()=>{e.subTree=pi(e),Te(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=pi(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&L(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;L(()=>Ma(o,d,e),i)}(t.shapeFlag&256||d&&fr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&L(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Me(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>Cn(u),Hi(e,!0),l()},le=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,Ti(e,t.props,r,n),Ri(e,t.children,n),qe(),En(e),Je()},de=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){pe(l,d,n,r,i,a,o,s,c);return}if(f&256){fe(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&ye(l,i,a),d!==l&&p(n,d)):u&16?m&16?pe(l,d,n,r,i,a,o,s,c):ye(l,i,a,!0):(u&8&&p(n,``),m&16&&T(d,n,r,i,a,o,s,c))},fe=(e,t,r,i,a,o,s,c,l)=>{e||=n,t||=n;let u=e.length,d=t.length,f=Math.min(u,d),p=0;for(;p<f;p++){let n=t[p]=l?ka(t[p]):Oa(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?ye(e,a,o,!0,!1,f):T(t,r,i,a,o,s,c,l,f)},pe=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?ka(t[u]):Oa(t[u]);if(ya(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?ka(t[p]):Oa(t[p]);if(ya(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?ka(t[u]):Oa(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)he(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?ka(t[u]):Oa(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let n=e[u];if(y>=b){he(n,a,o,!0);continue}let i;if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&ya(n,t[_])){i=_;break}i===void 0?he(n,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}let w=x?Gi(C):n;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||Ji(f):i;C[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==w[_]?me(n,r,p,2):_--)}}},me=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6){me(e.component.subTree,t,n,r);return}if(d&128){e.suspense.move(t,n,r);return}if(d&64){c.move(e,t,n,Ce);return}if(c===R){o(a,t,n);for(let e=0;e<u.length;e++)me(u[e],t,n,r);o(e.anchor,t,n);return}if(c===la){S(e,t,n);return}if(r!==2&&d&1&&l){if(r===0)l.persisted&&!a[Gn]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),L(()=>l.enter(a),i));else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{let e=a._isLeaving||!!a[Gn];a._isLeaving&&a[Gn](!0),l.persisted&&!e?u():r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}}else o(a,t,n)},he=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(qe(),ur(s,null,n,e,!0),Je()),p!=null&&(!e.ctx||e.ctx===t)&&(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let h=u&1&&f,g=!fr(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&Ma(_,t,e),u&6)ve(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Pn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,Ce,r):l&&!l.hasOnce&&(a!==R||d>0&&d&64)?ye(l,t,n,!1,!0):(a===R&&d&384||!i&&u&16)&&ye(c,t,n),r&&ge(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&L(()=>{_&&Ma(_,t,e),h&&Pn(e,null,t,`unmounted`),v&&(e.el=null)},n)},ge=e=>{let{type:t,el:n,anchor:r,transition:i}=e;if(t===R){_e(n,r);return}if(t===la){C(e),i&&!i.persisted&&i.afterLeave&&i.afterLeave();return}let a=()=>{s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(e.shapeFlag&1&&i&&!i.persisted){let{leave:t,delayLeave:r}=i,o=()=>t(n,a);r?r(e.el,a,o):o()}else a()},_e=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},ve=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;qi(c),qi(l),r&&oe(r),i.stop(),a?(a.flags|=8,he(o,e,t,n)):e.vnode.el&&o&&(o.transition=e.vnode.transition,he(o,e,t,n)),s&&L(s,t),L(()=>{e.isUnmounted=!0},t)},ye=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)he(e[o],t,n,r,i)},be=e=>{if(e.shapeFlag&6)return be(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[Un];return n?h(n):t},xe=!1,Se=(e,t,n)=>{let r;e==null?t._vnode&&(he(t._vnode,null,null,!0),r=t._vnode.component):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e,xe||=(xe=!0,En(r),Dn(),!1)},Ce={p:v,um:he,m:me,r:ge,mt:O,mc:T,pc:de,pbc:E,n:be,o:e},we,Te;return i&&([we,Te]=i(Ce)),{render:Se,hydrate:we,createApp:oi(Se,we)}}function Vi({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Hi({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Ui(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Wi(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=ka(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Wi(t,a)),a.type===ca&&(a.patchFlag===-1&&(a=i[e]=ka(a)),a.el=t.el),a.type===z&&!a.el&&(a.el=t.el)}}function Gi(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function Ki(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Ki(t)}function qi(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Ji(e){if(e.placeholder)return e.placeholder;let t=e.component;return t?Ji(t.subTree):null}var Yi=e=>e.__isSuspense,Xi=0,Zi={name:`Suspense`,__isSuspense:!0,process(e,t,n,r,i,a,o,s,c,l){if(e==null)$i(t,n,r,i,a,o,s,c,l);else{if(a&&a.deps>0&&!e.suspense.isInFallback&&!a.isHydrating){t.suspense=e.suspense,t.suspense.vnode=t,t.el=e.el;return}ea(e,t,n,r,i,o,s,c,l)}},hydrate:na,normalize:ra};function Qi(e,t){let n=e.props&&e.props[t];h(n)&&n()}function $i(e,t,n,r,i,a,o,s,c){let{p:l,o:{createElement:u}}=c,d=u(`div`),f=e.suspense=ta(e,i,r,t,d,n,a,o,s,c);l(null,f.pendingBranch=e.ssContent,d,null,r,f,a,o),f.deps>0?(Qi(e,`onPending`),Qi(e,`onFallback`),l(null,e.ssFallback,t,n,r,null,a,o),oa(f,e.ssFallback)):f.resolve(!1,!0)}function ea(e,t,n,r,i,a,o,s,{p:c,um:l,o:{createElement:u}}){let d=t.suspense=e.suspense;d.vnode=t,t.el=e.el;let f=t.ssContent,p=t.ssFallback,{activeBranch:m,pendingBranch:h,isInFallback:g,isHydrating:_}=d;if(h)d.pendingBranch=f,ya(h,f)?(d.deps++,c(h,f,_?n:d.hiddenContainer,null,i,d,a,o,s),d.deps--,d.deps<=0?d.resolve():g&&!_&&!d.isFallbackMountPending&&(c(m,p,n,r,i,null,a,o,s),oa(d,p))):(d.pendingId=Xi++,_?(d.isHydrating=!1,d.activeBranch=h):l(h,i,d),d.deps=0,d.effects.length=0,d.hiddenContainer=u(`div`),g?(c(null,f,d.hiddenContainer,null,i,d,a,o,s),d.deps<=0?d.resolve():d.isFallbackMountPending||(c(m,p,n,r,i,null,a,o,s),oa(d,p))):m&&ya(m,f)?(c(m,f,n,r,i,d,a,o,s),d.resolve(!0)):(c(null,f,d.hiddenContainer,null,i,d,a,o,s),d.deps<=0&&d.resolve()));else if(m&&ya(m,f))c(m,f,n,r,i,d,a,o,s),oa(d,f);else if(Qi(t,`onPending`),d.pendingBranch=f,d.pendingId=f.shapeFlag&512?f.component.suspenseId:Xi++,c(null,f,d.hiddenContainer,null,i,d,a,o,s),d.deps<=0)d.resolve();else{let{timeout:e,pendingId:t}=d;e>0?setTimeout(()=>{d.pendingId===t&&d.fallback(p)},e):e===0&&d.fallback(p)}}function ta(e,t,n,r,i,a,o,s,c,l,u=!1){let{p:d,m:f,um:p,n:m,o:{parentNode:h,remove:g}}=l,_,v=sa(e);v&&t&&t.pendingBranch&&(_=t.pendingId,t.deps++);let y=e.props?ce(e.props.timeout):void 0,b=a,x={vnode:e,parent:t,parentComponent:n,namespace:o,container:r,hiddenContainer:i,deps:0,pendingId:Xi++,timeout:typeof y==`number`?y:-1,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!u,isHydrating:u,isUnmounted:!1,effects:[],resolve(e=!1,n=!1){let{vnode:r,activeBranch:i,pendingBranch:o,pendingId:s,effects:c,parentComponent:l,container:u,isInFallback:d}=x,g=!1;if(x.isHydrating)x.isHydrating=!1;else if(!e){g=i&&o.transition&&o.transition.mode===`out-in`;let e=!1;g&&(i.transition.afterLeave=()=>{s===x.pendingId&&(f(o,u,a===b&&!e?m(i):a,0),Tn(c),d&&r.ssFallback&&(r.ssFallback.el=null))}),i&&!x.isFallbackMountPending&&(h(i.el)===u&&(a=m(i),e=!0),p(i,l,x,!0),!g&&d&&r.ssFallback&&L(()=>r.ssFallback.el=null,x)),g||f(o,u,a,0)}x.isFallbackMountPending=!1,oa(x,o),x.pendingBranch=null,x.isInFallback=!1;let y=x.parent,S=!1;for(;y;){if(y.pendingBranch){for(let e=0;e<c.length;e++)y.effects.push(c[e]);S=!0;break}y=y.parent}!S&&!g&&Tn(c),x.effects=[],v&&t&&t.pendingBranch&&_===t.pendingId&&(_=void 0,t.deps--,t.deps===0&&!n&&t.resolve()),Qi(r,`onResolve`)},fallback(e){if(!x.pendingBranch)return;let{vnode:t,activeBranch:n,parentComponent:r,container:i,namespace:a}=x;Qi(t,`onFallback`);let o=m(n),l=()=>{if(x.isFallbackMountPending=!1,!x.isInFallback)return;let e=x.vnode.ssFallback;d(null,e,i,o,r,null,a,s,c),oa(x,e)},u=e.transition&&e.transition.mode===`out-in`;u&&(x.isFallbackMountPending=!0,n.transition.afterLeave=l),x.isInFallback=!0,p(n,r,null,!0),u||l()},move(e,t,n){x.activeBranch&&f(x.activeBranch,e,t,n),x.container=e},next(){return x.activeBranch&&m(x.activeBranch)},registerDep(e,t,n){let r=!!x.pendingBranch;r&&x.deps++;let i=e.vnode.el;e.asyncDep.catch(t=>{pn(t,e,0)}).then(a=>{if(e.isUnmounted||x.isUnmounted||x.pendingId!==e.suspenseId)return;if(Ba(),i&&!e.scope.active){r&&--x.deps===0&&x.resolve();return}e.asyncResolved=!0;let{vnode:s}=e;Ga(e,a,!1),i&&(s.el=i);let c=!i&&e.subTree.el;t(e,s,h(i||e.subTree.el),i?null:m(e.subTree),x,o,n),c&&(s.placeholder=null,g(c)),bi(e,s.el),r&&--x.deps===0&&x.resolve()})},unmount(e,t){x.isUnmounted=!0,x.activeBranch&&p(x.activeBranch,n,e,t),x.pendingBranch&&p(x.pendingBranch,n,e,t)}};return x}function na(e,t,n,r,i,a,o,s,c){let l=t.suspense=ta(t,r,n,e.parentNode,document.createElement(`div`),null,i,a,o,s,!0),u=c(e,l.pendingBranch=t.ssContent,n,l,a,o);return l.deps===0&&l.resolve(!1,!0),u}function ra(e){let{shapeFlag:t,children:n}=e,r=t&32;e.ssContent=ia(r?n.default:n),e.ssFallback=r?ia(n.fallback):H(z)}function ia(e){let t;if(h(e)){let n=pa&&e._c;n&&(e._d=!1,B()),e=e(),n&&(e._d=!0,t=da,fa())}return d(e)&&(e=mi(e)),e=Oa(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(t=>t!==e)),e}function aa(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):Tn(e)}function oa(e,t){e.activeBranch=t;let{vnode:n,parentComponent:r}=e,i=t.el;for(;!i&&t.component;)t=t.component.subTree,i=t.el;n.el=i,r&&r.subTree===n&&(r.vnode.el=i,bi(r,i))}function sa(e){let t=e.props&&e.props.suspensible;return t!=null&&t!==!1}var R=Symbol.for(`v-fgt`),ca=Symbol.for(`v-txt`),z=Symbol.for(`v-cmt`),la=Symbol.for(`v-stc`),ua=[],da=null;function B(e=!1){ua.push(da=e?null:[])}function fa(){ua.pop(),da=ua[ua.length-1]||null}var pa=1;function ma(e,t=!1){pa+=e,e<0&&da&&t&&(da.hasOnce=!0)}function ha(e){return e.dynamicChildren=pa>0?da||n:null,fa(),pa>0&&da&&da.push(e),e}function ga(e,t,n,r,i,a){return ha(V(e,t,n,r,i,a,!0))}function _a(e,t,n,r,i){return ha(H(e,t,n,r,i,!0))}function va(e){return e?e.__v_isVNode===!0:!1}function ya(e,t){return e.type===t.type&&e.key===t.key}var ba=({key:e})=>e??null,xa=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||N(e)||h(e)?{i:F,r:e,k:t,f:!!n}:e);function V(e,t=null,n=null,r=0,i=null,a=e===R?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&ba(t),ref:t&&xa(t),scopeId:An,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:F};return s?(Aa(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),pa>0&&!o&&da&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&da.push(c),c}var H=Sa;function Sa(e,t=null,n=null,r=0,i=null,a=!1){if((!e||e===Mr)&&(e=z),va(e)){let r=wa(e,t,!0);return n&&Aa(r,n),pa>0&&!a&&da&&(r.shapeFlag&6?da[da.indexOf(e)]=r:da.push(r)),r.patchFlag=-2,r}if(Za(e)&&(e=e.__vccOpts),t){t=Ca(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=ge(e)),v(n)&&(Gt(n)&&!d(n)&&(n=s({},n)),t.style=de(n))}let o=g(e)?1:Yi(e)?128:Wn(e)?64:v(e)?4:h(e)?2:0;return V(e,t,n,r,i,o,a,!0)}function Ca(e){return e?Gt(e)||Ci(e)?s({},e):e:null}function wa(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?ja(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&ba(l),ref:t&&t.ref?n&&a?d(a)?a.concat(xa(t)):[a,xa(t)]:xa(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==R?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&wa(e.ssContent),ssFallback:e.ssFallback&&wa(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&ir(u,c.clone(u)),u}function Ta(e=` `,t=0){return H(ca,null,e,t)}function Ea(e,t){let n=H(la,null,e);return n.staticCount=t,n}function Da(e=``,t=!1){return t?(B(),_a(z,null,e)):H(z,null,e)}function Oa(e){return e==null||typeof e==`boolean`?H(z):d(e)?H(R,null,e.slice()):va(e)?ka(e):H(ca,null,String(e))}function ka(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:wa(e)}function Aa(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),Aa(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!Ci(t)?t._ctx=F:r===3&&F&&(F.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){Aa(e,{default:t});return}t={default:t,_ctx:F},n=32}else t=String(t),r&64?(n=16,t=[Ta(t)]):n=8;e.children=t,e.shapeFlag|=n}function ja(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=ge([t.class,r.class]));else if(e===`style`)t.style=de([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function Ma(e,t,n,r=null){fn(e,t,7,[n,r])}var Na=ii(),Pa=0;function Fa(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||Na,o={uid:Pa++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ke(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ki(i,a),emitsOptions:di(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=li.bind(null,o),e.ce&&e.ce(o),o}var U=null,Ia=()=>U||F,La,Ra;{let e=ue(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};La=t(`__VUE_INSTANCE_SETTERS__`,e=>U=e),Ra=t(`__VUE_SSR_SETTERS__`,e=>Ha=e)}var za=e=>{let t=U;return La(e),e.scope.on(),()=>{e.scope.off(),La(t)}},Ba=()=>{U&&U.scope.off(),La(null)};function Va(e){return e.vnode.shapeFlag&4}var Ha=!1;function Ua(e,t=!1,n=!1){t&&Ra(t);let{props:r,children:i}=e.vnode,a=Va(e);wi(e,r,a,t),Li(e,i,n||t);let o=a?Wa(e,t):void 0;return t&&Ra(!1),o}function Wa(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Hr);let{setup:r}=n;if(r){qe();let n=e.setupContext=r.length>1?Ja(e):null,i=za(e),a=dn(r,e,0,[e.props,n]),o=y(a);if(Je(),i(),(o||e.sp)&&!fr(e)&&sr(e),o){if(a.then(Ba,Ba),t)return a.then(n=>{Ra(!0);try{Ga(e,n,t)}finally{Ra(!1)}}).catch(t=>{pn(t,e,0)});e.asyncDep=a}else Ga(e,a,t)}else Ka(e,t)}function Ga(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=tn(t)),Ka(e,n)}function Ka(e,t,n){let i=e.type;e.render||=i.render||r;{let t=za(e);qe();try{Gr(e)}finally{Je(),t()}}}var qa={get(e,t){return j(e,`get`,``),e[t]}};function Ja(e){return{attrs:new Proxy(e.attrs,qa),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Ya(e){return e.exposed?e.exposeProxy||=new Proxy(tn(Kt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in Br)return Br[n](e)},has(e,t){return t in e||t in Br}}):e.proxy}function Xa(e,t=!0){return h(e)?e.displayName||e.name:e.name||t&&e.__name}function Za(e){return h(e)&&`__vccOpts`in e}var Qa=(e,t)=>rn(e,t,Ha);function $a(e,t,n){try{ma(-1);let r=arguments.length;return r===2?v(t)&&!d(t)?va(t)?H(e,null,[t]):H(e,t):H(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&va(n)&&(n=[n]),H(e,t,n))}finally{ma(1)}}var eo=`3.5.43`,to=void 0,no=typeof window<`u`&&window.trustedTypes;if(no)try{to=no.createPolicy(`vue`,{createHTML:e=>e})}catch{}var ro=to?e=>to.createHTML(e):e=>e,io=`http://www.w3.org/2000/svg`,ao=`http://www.w3.org/1998/Math/MathML`,oo=typeof document<`u`?document:null,so=oo&&oo.createElement(`template`),co={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?oo.createElementNS(io,e):t===`mathml`?oo.createElementNS(ao,e):n?oo.createElement(e,{is:n}):oo.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>oo.createTextNode(e),createComment:e=>oo.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>oo.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{so.innerHTML=ro(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=so.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},lo=`transition`,uo=`animation`,fo=Symbol(`_vtc`),po={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},mo=s({},Yn,po),ho=(e=>(e.displayName=`Transition`,e.props=mo,e))((e,{slots:t})=>$a($n,vo(e),t)),go=(e,t=[])=>{d(e)?e.forEach(e=>e(...t)):e&&e(...t)},_o=e=>e?d(e)?e.some(e=>e.length>1):e.length>1:!1;function vo(e){let t={};for(let n in e)n in po||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:c=`${n}-enter-to`,appearFromClass:l=a,appearActiveClass:u=o,appearToClass:d=c,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=e,h=yo(i),g=h&&h[0],_=h&&h[1],{onBeforeEnter:v,onEnter:y,onEnterCancelled:b,onLeave:x,onLeaveCancelled:S,onBeforeAppear:C=v,onAppear:w=y,onAppearCancelled:ee=b}=t,te=(e,t,n,r)=>{e._enterCancelled=r,So(e,t?d:c),So(e,t?u:o),n&&n()},ne=(e,t)=>{e._isLeaving=!1,So(e,f),So(e,m),So(e,p),t&&t()},T=e=>(t,n)=>{let i=e?w:y,o=()=>te(t,e,n);go(i,[t,o]),Co(()=>{So(t,e?l:a),xo(t,e?d:c),_o(i)||To(t,r,g,o)})};return s(t,{onBeforeEnter(e){go(v,[e]),xo(e,a),xo(e,o)},onBeforeAppear(e){go(C,[e]),xo(e,l),xo(e,u)},onEnter:T(!1),onAppear:T(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>ne(e,t);xo(e,f),e._enterCancelled?(xo(e,p),ko(e)):(ko(e),xo(e,p)),Co(()=>{e._isLeaving&&(So(e,f),xo(e,m),_o(x)||To(e,r,_,n))}),go(x,[e,n])},onEnterCancelled(e){te(e,!1,void 0,!0),go(b,[e])},onAppearCancelled(e){te(e,!0,void 0,!0),go(ee,[e])},onLeaveCancelled(e){ne(e),go(S,[e])}})}function yo(e){if(e==null)return null;if(v(e))return[bo(e.enter),bo(e.leave)];{let t=bo(e);return[t,t]}}function bo(e){return ce(e)}function xo(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[fo]||(e[fo]=new Set)).add(t)}function So(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[fo];n&&(n.delete(t),n.size||(e[fo]=void 0))}function Co(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var wo=0;function To(e,t,n,r){let i=e._endId=++wo,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=Eo(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function Eo(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${lo}Delay`),a=r(`${lo}Duration`),o=Do(i,a),s=r(`${uo}Delay`),c=r(`${uo}Duration`),l=Do(s,c),u=null,d=0,f=0;t===lo?o>0&&(u=lo,d=o,f=a.length):t===uo?l>0&&(u=uo,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?lo:uo:null,f=u?u===lo?a.length:c.length:0);let p=u===lo&&/\b(?:transform|all)(?:,|$)/.test(r(`${lo}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function Do(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>Oo(t)+Oo(e[n])))}function Oo(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function ko(e){return(e?e.ownerDocument:document).body.offsetHeight}function Ao(e,t,n){let r=e[fo];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var jo=Symbol(`_vod`),Mo=Symbol(`_vsh`),No={name:`show`,beforeMount(e,{value:t},{transition:n}){e[jo]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):Po(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),Po(e,!0),r.enter(e)):r.leave(e,()=>{Po(e,!1)}):Po(e,t))},beforeUnmount(e,{value:t}){Po(e,t)}};function Po(e,t){e.style.display=t?e[jo]:`none`,e[Mo]=!t}var Fo=Symbol(``),Io=/(?:^|;)\s*display\s*:/;function Lo(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??zo(r,t,``)}else for(let e in t)n[e]??zo(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?zo(r,i,``):Uo(e,i,!g(t)&&t?t[i]:void 0,o)||zo(r,i,o)}}else if(i){if(t!==n){let e=r[Fo];e&&(n+=`;`+e),r.cssText=n,a=Io.test(n)}}else t&&e.removeAttribute(`style`);jo in e&&(e[jo]=a?r.display:``,e[Mo]&&(r.display=`none`))}var Ro=/\s*!important$/;function zo(e,t,n){if(d(n))n.forEach(n=>zo(e,t,n));else if(n??=``,t.startsWith(`--`))Ro.test(n)?e.setProperty(t,n.replace(Ro,``),`important`):e.setProperty(t,n);else{let r=Ho(e,t);Ro.test(n)?e.setProperty(E(r),n.replace(Ro,``),`important`):e[r]=n}}var Bo=[`Webkit`,`Moz`,`ms`],Vo={};function Ho(e,t){let n=Vo[t];if(n)return n;let r=T(t);if(r!==`filter`&&r in e)return Vo[t]=r;r=ie(r);for(let n=0;n<Bo.length;n++){let i=Bo[n]+r;if(i in e)return Vo[t]=i}return t}function Uo(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var Wo=`http://www.w3.org/1999/xlink`;function Go(e,t,n,r,i,a=ve(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(Wo,t.slice(6,t.length)):e.setAttributeNS(Wo,t,n):n==null||a&&!ye(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function Ko(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?ro(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);(r!==i||!(`_value`in e))&&(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=ye(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function qo(e,t,n,r){e.addEventListener(t,n,r)}function Jo(e,t,n,r){e.removeEventListener(t,n,r)}var Yo=Symbol(`_vei`);function Xo(e,t,n,r,i=null){let a=e[Yo]||(e[Yo]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=$o(t);r?qo(e,n,a[t]=rs(r,i),s):o&&(Jo(e,n,o,s),a[t]=void 0)}}var Zo=/(Once|Passive|Capture)$/,Qo=/^on:?(?:Once|Passive|Capture)$/;function $o(e){let t,n;for(;(n=e.match(Zo))&&!Qo.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):E(e.slice(2)),t]}var es=0,ts=Promise.resolve(),ns=()=>es||=(ts.then(()=>es=0),Date.now());function rs(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&fn(e,t,5,a)}}else fn(r,t,5,[e])};return n.value=e,n.attached=ns(),n}var is=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,as=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?Ao(e,r,c):t===`style`?Lo(e,n,r):a(t)?o(t)||Xo(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):os(e,t,r,c))?(Ko(e,t,r),!e.tagName.includes(`-`)&&(t===`value`||t===`checked`||t===`selected`)&&Go(e,t,r,c,s,t!==`value`)):e._isVueCE&&(ss(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?Ko(e,T(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),Go(e,t,r,c))};function os(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&is(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return is(t)&&g(n)?!1:t in e}function ss(e,t){let n=e._def.props;if(!n)return!1;let r=T(t);return Array.isArray(n)?n.some(e=>T(e)===r):Object.keys(n).some(e=>T(e)===r)}var cs={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},ls=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`);return n[r]||(n[r]=(n=>{if(!(`key`in n))return;let r=E(n.key);if(t.some(e=>e===r||cs[e]===r))return e(n)}))},us=s({patchProp:as},co),ds;function fs(){return ds||=zi(us)}var ps=((...e)=>{let t=fs().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=hs(e);if(!r)return;let i=t._component;!h(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,ms(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function ms(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function hs(e){return g(e)?document.querySelector(e):e}var gs=globalThis,_s=gs.ShadowRoot&&(gs.ShadyCSS===void 0||gs.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,vs=Symbol(),ys=new WeakMap,bs=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==vs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(_s&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=ys.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&ys.set(t,e))}return e}toString(){return this.cssText}},xs=e=>new bs(typeof e==`string`?e:e+``,void 0,vs),W=(e,...t)=>new bs(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,vs),Ss=(e,t)=>{if(_s)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=gs.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},Cs=_s?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return xs(t)})(e):e,{is:ws,defineProperty:Ts,getOwnPropertyDescriptor:Es,getOwnPropertyNames:Ds,getOwnPropertySymbols:Os,getPrototypeOf:ks}=Object,As=globalThis,js=As.trustedTypes,Ms=js?js.emptyScript:``,Ns=As.reactiveElementPolyfillSupport,Ps=(e,t)=>e,Fs={toAttribute(e,t){switch(t){case Boolean:e=e?Ms:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Is=(e,t)=>!ws(e,t),Ls={attribute:!0,type:String,converter:Fs,reflect:!1,useDefault:!1,hasChanged:Is};Symbol.metadata??=Symbol(`metadata`),As.litPropertyMetadata??=new WeakMap;var Rs=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ls){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Ts(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=Es(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ls}static _$Ei(){if(this.hasOwnProperty(Ps(`elementProperties`)))return;let e=ks(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Ps(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ps(`properties`))){let e=this.properties,t=[...Ds(e),...Os(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(Cs(e))}else e!==void 0&&t.push(Cs(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ss(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?Fs:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Fs:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??Is)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Rs.elementStyles=[],Rs.shadowRootOptions={mode:`open`},Rs[Ps(`elementProperties`)]=new Map,Rs[Ps(`finalized`)]=new Map,Ns?.({ReactiveElement:Rs}),(As.reactiveElementVersions??=[]).push(`2.1.2`);var zs=globalThis,Bs=e=>e,Vs=zs.trustedTypes,Hs=Vs?Vs.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Us=`$lit$`,Ws=`lit$${Math.random().toFixed(9).slice(2)}$`,Gs=`?`+Ws,Ks=`<${Gs}>`,qs=document,Js=()=>qs.createComment(``),Ys=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Xs=Array.isArray,Zs=e=>Xs(e)||typeof e?.[Symbol.iterator]==`function`,Qs=`[ 	
\f\r]`,$s=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ec=/-->/g,tc=/>/g,nc=RegExp(`>|${Qs}(?:([^\\s"'>=/]+)(${Qs}*=${Qs}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),rc=/'/g,ic=/"/g,ac=/^(?:script|style|textarea|title)$/i,oc=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),G=oc(1),sc=oc(2),cc=Symbol.for(`lit-noChange`),K=Symbol.for(`lit-nothing`),lc=new WeakMap,uc=qs.createTreeWalker(qs,129);function dc(e,t){if(!Xs(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Hs===void 0?t:Hs.createHTML(t)}var fc=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=$s;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===$s?c[1]===`!--`?o=ec:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=nc):(ac.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=nc):o=tc:o===nc?c[0]===`>`?(o=i??$s,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?nc:c[3]===`"`?ic:rc):o===ic||o===rc?o=nc:o===ec||o===tc?o=$s:(o=nc,i=void 0);let d=o===nc&&e[t+1].startsWith(`/>`)?` `:``;a+=o===$s?n+Ks:l>=0?(r.push(s),n.slice(0,l)+Us+n.slice(l)+Ws+d):n+Ws+(l===-2?t:d)}return[dc(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},pc=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=fc(t,n);if(this.el=e.createElement(l,r),uc.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=uc.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Us)){let t=u[o++],n=i.getAttribute(e).split(Ws),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?vc:r[1]===`?`?yc:r[1]===`@`?bc:_c}),i.removeAttribute(e)}else e.startsWith(Ws)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ac.test(i.tagName)){let e=i.textContent.split(Ws),t=e.length-1;if(t>0){i.textContent=Vs?Vs.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Js()),uc.nextNode(),c.push({type:2,index:++a});i.append(e[t],Js())}}}else if(i.nodeType===8){if(i.data===Gs)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Ws,e+1))!==-1;)c.push({type:7,index:a}),e+=Ws.length-1}}a++}}static createElement(e,t){let n=qs.createElement(`template`);return n.innerHTML=e,n}};function mc(e,t,n=e,r){if(t===cc)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Ys(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=mc(e,i._$AS(e,t.values),i,r)),t}var hc=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??qs).importNode(t,!0);uc.currentNode=r;let i=uc.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new gc(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new xc(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=uc.nextNode(),a++)}return uc.currentNode=qs,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},gc=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=K,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=mc(this,e,t),Ys(e)?e===K||e==null||e===``?(this._$AH!==K&&this._$AR(),this._$AH=K):e!==this._$AH&&e!==cc&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Zs(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==K&&Ys(this._$AH)?this._$AA.nextSibling.data=e:this.T(qs.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=pc.createElement(dc(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new hc(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=lc.get(e.strings);return t===void 0&&lc.set(e.strings,t=new pc(e)),t}k(t){Xs(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Js()),this.O(Js()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Bs(e).nextSibling;Bs(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},_c=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=K,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=K}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=mc(this,e,t,0),a=!Ys(e)||e!==this._$AH&&e!==cc,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=mc(this,r[n+o],t,o),s===cc&&(s=this._$AH[o]),a||=!Ys(s)||s!==this._$AH[o],s===K?e=K:e!==K&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===K?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},vc=class extends _c{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===K?void 0:e}},yc=class extends _c{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==K)}},bc=class extends _c{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=mc(this,e,t,0)??K)===cc)return;let n=this._$AH,r=e===K&&n!==K||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==K&&(n===K||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},xc=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){mc(this,e)}},Sc=zs.litHtmlPolyfillSupport;Sc?.(pc,gc),(zs.litHtmlVersions??=[]).push(`3.3.3`);var Cc=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new gc(t.insertBefore(Js(),e),e,void 0,n??{})}return i._$AI(e),i},wc=globalThis,q=class extends Rs{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Cc(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return cc}};q._$litElement$=!0,q.finalized=!0,wc.litElementHydrateSupport?.({LitElement:q});var Tc=wc.litElementPolyfillSupport;Tc?.({LitElement:q}),(wc.litElementVersions??=[]).push(`4.2.2`);var J=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},Ec={attribute:!0,type:String,converter:Fs,reflect:!1,hasChanged:Is},Dc=(e=Ec,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function Y(e){return(t,n)=>typeof n==`object`?Dc(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function Oc(e){return Y({...e,state:!0,attribute:!1})}var kc=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Ac(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return kc(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return kc(n,r,{get(){return a(this)}})}}function jc(e){return(t,n)=>{let{slot:r,selector:i}=e??{},a=`slot`+(r?`[name=${r}]`:`:not([name])`);return kc(t,n,{get(){let t=(this.renderRoot?.querySelector(a))?.assignedElements(e)??[];return i===void 0?t:t.filter(e=>e.matches(i))}})}}var Mc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Nc=class extends q{static{this.styles=W`
        :host {
            display: block;
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            border: var(--size-border-width-thin, 1px) solid var(--color-border-default, #e5e7eb);
            border-radius: var(--radius-control, 8px);
            overflow: hidden;
        }

        ::slotted(mfp-accordion-item) {
            display: block;
        }

        ::slotted(mfp-accordion-item:not(:last-of-type)) {
            border-bottom: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
        }
    `}constructor(){super(),this.exclusive=!1,this._onToggle=e=>{if(!this.exclusive)return;let t=e.target;if(t.open)for(let e of this._items)e!==t&&e.open&&(e.open=!1)},this.addEventListener(`mfp-accordion-toggle`,this._onToggle)}render(){return G`<slot></slot>`}};Mc([Y({type:Boolean})],Nc.prototype,`exclusive`,void 0),Mc([jc({selector:`mfp-accordion-item`})],Nc.prototype,`_items`,void 0),Nc=Mc([J(`mfp-accordion`)],Nc);var Pc=class extends q{constructor(){super(...arguments),this.label=``,this.open=!1,this.disabled=!1,this._onToggle=e=>{let t=e.target;this.open!==t.open&&(this.open=t.open),this.dispatchEvent(new CustomEvent(`mfp-accordion-toggle`,{bubbles:!0,composed:!0,detail:{open:this.open}})),this.dispatchEvent(new CustomEvent(`mfp-toggle`,{bubbles:!0,composed:!0,detail:{open:this.open}}))},this._onSummaryClick=e=>{this.disabled&&e.preventDefault()}}static{this.styles=W`
        :host {
            display: block;
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            color: var(--color-text-default, #111827);
            background: var(--color-background-default, #ffffff);
        }

        details > summary {
            list-style: none;
            cursor: pointer;
            padding: var(--space-component-md, 12px) var(--space-component-lg, 16px);
            display: flex;
            align-items: center;
            gap: var(--space-inline-md, 12px);
            font-size: var(--text-body-md, 16px);
            font-weight: var(--font-weight-medium, 500);
            line-height: var(--font-line-height-tight, 1.2);
            user-select: none;
            transition: background var(--motion-duration-fast, 150ms)
                var(--motion-easing-standard, ease);
        }

        /* Hide the browser default disclosure marker (the little triangle). */
        details > summary::-webkit-details-marker {
            display: none;
        }
        details > summary::marker {
            display: none;
        }

        details > summary:hover {
            background: var(--color-background-subtle, #f9fafb);
        }

        details > summary:focus-visible {
            outline: var(--focus-ring-width, 2px) var(--focus-ring-style, solid)
                var(--focus-ring-color, #2563eb);
            outline-offset: -2px;
        }

        .chevron {
            margin-left: auto;
            flex: none;
            color: var(--color-text-muted, #6b7280);
            transition: transform var(--motion-duration-normal, 200ms)
                var(--motion-easing-standard, ease);
        }

        details[open] > summary .chevron {
            transform: rotate(180deg);
        }

        .content {
            padding: 0 var(--space-component-lg, 16px) var(--space-component-lg, 16px);
            font-size: var(--text-body-md, 16px);
            line-height: var(--font-line-height-normal, 1.5);
            color: var(--color-text-default, #111827);
        }

        :host([disabled]) details > summary {
            cursor: not-allowed;
            opacity: var(--opacity-disabled, 0.5);
            pointer-events: none;
        }

        @media (prefers-reduced-motion: reduce) {
            details > summary,
            .chevron {
                transition: none;
            }
        }
    `}render(){return G`
            <details ?open=${this.open} @toggle=${this._onToggle}>
                <summary
                    part="summary"
                    aria-disabled=${this.disabled?`true`:K}
                    tabindex=${this.disabled?`-1`:K}
                    @click=${this._onSummaryClick}
                >
                    <slot name="header">${this.label}</slot>
                    <svg
                        class="chevron"
                        part="chevron"
                        viewBox="0 0 16 16"
                        width="16"
                        height="16"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M4 6l4 4 4-4"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </summary>
                <div class="content" part="content">
                    <slot></slot>
                </div>
            </details>
        `}};Mc([Y()],Pc.prototype,`label`,void 0),Mc([Y({type:Boolean,reflect:!0})],Pc.prototype,`open`,void 0),Mc([Y({type:Boolean,reflect:!0})],Pc.prototype,`disabled`,void 0),Pc=Mc([J(`mfp-accordion-item`)],Pc);var Fc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ic=class extends q{constructor(){super(...arguments),this.variant=`neutral`,this.size=`sm`,this.outlined=!1}static{this.styles=W`
        :host {
            display: inline-flex;
            align-items: center;
            gap: var(--space-inline-xs, 4px);
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            font-weight: var(--font-weight-medium, 500);
            line-height: var(--font-line-height-tight, 1.2);
            border-radius: var(--radius-pill, 9999px);
            padding: 2px var(--space-component-sm, 8px);
            white-space: nowrap;
            background: var(--color-background-muted, #f3f4f6);
            color: var(--color-text-default, #111827);
            border: var(--size-border-width-thin, 1px) solid transparent;
        }

        :host([size='sm']),
        :host(:not([size])) {
            font-size: var(--font-size-2xs, 10px);
            padding: 2px var(--space-component-sm, 8px);
        }
        :host([size='md']) {
            font-size: var(--text-caption, 12px);
            padding: 4px var(--space-component-md, 12px);
        }

        :host([variant='brand']) {
            background: var(--color-brand-primary-subtle, #eff6ff);
            color: var(--color-brand-primary-emphasis, #1e40af);
        }
        :host([variant='success']) {
            background: var(--color-status-success-bg, #dcfce7);
            color: var(--color-status-success-fg, #166534);
        }
        :host([variant='warning']) {
            background: var(--color-status-warning-bg, #fef3c7);
            color: var(--color-status-warning-fg, #92400e);
        }
        :host([variant='error']) {
            background: var(--color-status-error-bg, #fee2e2);
            color: var(--color-status-error-fg, #991b1b);
        }
        :host([variant='info']) {
            background: var(--color-status-info-bg, #dbeafe);
            color: var(--color-status-info-fg, #1e40af);
        }

        :host([outlined]) {
            background: transparent;
            border-color: currentColor;
        }
        /* Outlined sits on the page, not on the subtle tint, so the emphasis
           color vanishes on a dark page. text-brand flips in dark.css. */
        :host([variant='brand'][outlined]) {
            color: var(--color-text-brand, var(--color-brand-primary-emphasis, #1e40af));
        }
    `}render(){return G`<slot></slot>`}};Fc([Y({reflect:!0})],Ic.prototype,`variant`,void 0),Fc([Y({reflect:!0})],Ic.prototype,`size`,void 0),Fc([Y({type:Boolean,reflect:!0})],Ic.prototype,`outlined`,void 0),Ic=Fc([J(`mfp-badge`)],Ic);var Lc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Rc=class extends q{static{this.shadowRootOptions={...q.shadowRootOptions,delegatesFocus:!0}}static{this.formAssociated=!0}constructor(){super(),this.variant=`primary`,this.size=`md`,this.disabled=!1,this.loading=!1,this.type=`button`,this._onClick=()=>{this.disabled||this.loading||(this.type===`submit`?this.form?.requestSubmit():this.type===`reset`&&this.form?.reset())},this._internals=this.attachInternals()}get form(){return this._internals.form}static{this.styles=W`
        :host {
            display: inline-block;
        }

        button {
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            font-weight: var(--font-weight-medium, 500);
            line-height: var(--font-line-height-tight, 1.2);
            border: var(--size-border-width-thin, 1px) solid transparent;
            border-radius: var(--radius-control, 8px);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-inline-sm, 8px);
            white-space: nowrap;
            user-select: none;
            transition:
                background var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                border-color var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                color var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                box-shadow var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease);
        }

        button:focus-visible {
            outline: var(--focus-ring-width, 2px) var(--focus-ring-style, solid)
                var(--focus-ring-color, #2563eb);
            outline-offset: var(--focus-ring-offset, 2px);
        }

        button:disabled {
            cursor: not-allowed;
            opacity: var(--opacity-disabled, 0.5);
        }

        /* Sizes — fall back to medium when no [size] attribute is set */
        :host(:not([size])) button,
        :host([size='md']) button {
            padding: var(--space-component-sm, 8px) var(--space-component-md, 16px);
            font-size: var(--font-size-base, 16px);
            min-height: var(--size-control-md, 40px);
        }
        :host([size='sm']) button {
            padding: var(--space-component-xs, 4px) var(--space-component-md, 12px);
            font-size: var(--text-button, 14px);
            min-height: var(--size-control-sm, 32px);
        }
        :host([size='lg']) button {
            padding: var(--space-component-md, 12px) var(--space-component-lg, 20px);
            font-size: var(--text-body-lg, 18px);
            min-height: var(--size-control-lg, 48px);
        }

        /* Variants — fall back to primary when no [variant] attribute is set */
        :host(:not([variant])) button,
        :host([variant='primary']) button {
            background: var(--color-brand-primary, #2563eb);
            color: var(--color-brand-primary-fg, #ffffff);
        }
        :host(:not([variant])) button:hover:not(:disabled),
        :host([variant='primary']) button:hover:not(:disabled) {
            background: var(--color-brand-primary-hover, #1d4ed8);
            box-shadow: var(--shadow-sm, 0 2px 8px rgba(0, 0, 0, 0.08));
        }

        :host([variant='secondary']) button {
            background: var(--color-background-default, #ffffff);
            color: var(--color-text-default, #111827);
            border-color: var(--color-border-default, #e5e7eb);
        }
        :host([variant='secondary']) button:hover:not(:disabled) {
            background: var(--color-background-subtle, #f9fafb);
            border-color: var(--color-border-strong, #9ca3af);
        }

        :host([variant='danger']) button {
            background: var(--color-status-error-solid, #dc2626);
            color: var(--color-status-error-solid-fg, var(--color-neutral-0, #ffffff));
        }
        :host([variant='danger']) button:hover:not(:disabled) {
            background: var(--color-status-error-fg, #991b1b);
            box-shadow: var(--shadow-sm, 0 2px 8px rgba(0, 0, 0, 0.08));
        }

        :host([variant='ghost']) button {
            background: transparent;
            color: var(--color-text-default, #111827);
        }
        :host([variant='ghost']) button:hover:not(:disabled) {
            background: var(--color-background-muted, #f3f4f6);
        }

        /* Loading spinner — sized relative to current font-size */
        .spinner {
            width: 1em;
            height: 1em;
            border: var(--size-border-width-medium, 2px) solid currentColor;
            border-top-color: transparent;
            border-radius: 50%;
            animation: mfp-button-spin 0.6s linear infinite;
            flex: none;
        }

        @keyframes mfp-button-spin {
            to {
                transform: rotate(360deg);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            button {
                transition: none;
            }
            .spinner {
                animation-duration: 1.5s;
            }
        }
    `}render(){return G`
            <button
                type="button"
                ?disabled=${this.disabled||this.loading}
                aria-busy=${this.loading?`true`:`false`}
                part="button"
                @click=${this._onClick}
            >
                ${this.loading?G`<span class="spinner" aria-hidden="true"></span>`:``}
                <slot></slot>
            </button>
        `}};Lc([Y({reflect:!0})],Rc.prototype,`variant`,void 0),Lc([Y({reflect:!0})],Rc.prototype,`size`,void 0),Lc([Y({type:Boolean,reflect:!0})],Rc.prototype,`disabled`,void 0),Lc([Y({type:Boolean,reflect:!0})],Rc.prototype,`loading`,void 0),Lc([Y()],Rc.prototype,`type`,void 0),Rc=Lc([J(`mfp-button`)],Rc);var zc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Bc=class extends q{constructor(){super(...arguments),this.variant=`default`,this.padding=`default`,this._onSlotChange=e=>{let t=e.target,n=t.parentElement;n&&(t.assignedNodes({flatten:!0}).length>0?n.removeAttribute(`data-empty`):n.setAttribute(`data-empty`,``))}}static{this.styles=W`
        :host {
            display: block;
            background: var(--color-background-default, #ffffff);
            border-radius: var(--radius-surface, 12px);
            color: var(--color-text-default, #111827);
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
        }

        /* Variants — fall back to default when no [variant] attribute is set */
        :host(:not([variant])),
        :host([variant='default']) {
            border: var(--size-border-width-thin, 1px) solid var(--color-border-default, #e5e7eb);
            box-shadow: var(--elevation-subtle, 0 1px 2px rgba(0, 0, 0, 0.05));
        }
        :host([variant='flat']) {
            border: var(--size-border-width-thin, 1px) solid var(--color-border-default, #e5e7eb);
            box-shadow: none;
        }
        :host([variant='elevated']) {
            border: none;
            box-shadow: var(--elevation-overlay, 0 4px 12px rgba(0, 0, 0, 0.1));
        }

        .surface {
            display: flex;
            flex-direction: column;
        }

        /* Padding tiers — fall back to default when no [padding] attribute is set */
        :host(:not([padding])) .surface,
        :host([padding='default']) .surface {
            padding: var(--space-component-lg, 20px);
            gap: var(--space-stack-md, 16px);
        }
        :host([padding='compact']) .surface {
            padding: var(--space-component-md, 12px);
            gap: var(--space-stack-sm, 8px);
        }
        :host([padding='roomy']) .surface {
            padding: var(--space-component-xl, 32px);
            gap: var(--space-component-lg, 20px);
        }
        :host([padding='none']) .surface {
            padding: 0;
            gap: 0;
        }

        .header {
            font-size: var(--text-heading-xs, 18px);
            font-weight: var(--font-weight-semibold, 600);
            line-height: var(--font-line-height-tight, 1.2);
        }

        /*
         * The footer needs a real box for its divider and padding, so it
         * can't be display: contents like the header. A column flex box
         * with the surface's gap lays its children out as before.
         */
        .footer {
            display: flex;
            flex-direction: column;
            gap: inherit;
            border-top: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
            padding-top: var(--space-stack-md, 16px);
        }

        :host([padding='none']) .footer {
            padding-top: 0;
        }

        .header {
            display: contents;
        }

        /* Hide section wrappers that have no slotted content */

        .header[data-empty],
        .footer[data-empty] {
            display: none;
        }
    `}render(){return G`
            <div part="surface" class="surface">
                <div part="header" class="header" data-empty>
                    <slot name="header" @slotchange=${this._onSlotChange}></slot>
                </div>
                <div part="body" class="body">
                    <slot></slot>
                </div>
                <div part="footer" class="footer" data-empty>
                    <slot name="footer" @slotchange=${this._onSlotChange}></slot>
                </div>
            </div>
        `}};zc([Y({reflect:!0})],Bc.prototype,`variant`,void 0),zc([Y({reflect:!0})],Bc.prototype,`padding`,void 0),Bc=zc([J(`mfp-card`)],Bc);var Vc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Hc=`:where(mfp-footer) a { color: inherit; }`,Uc;function Wc(e){(e instanceof Document||e instanceof ShadowRoot)&&`adoptedStyleSheets`in e&&(Uc||(Uc=new CSSStyleSheet,Uc.replaceSync(Hc)),!e.adoptedStyleSheets.includes(Uc)&&(e.adoptedStyleSheets=[...e.adoptedStyleSheets,Uc]))}var Gc=class extends q{constructor(){super(...arguments),this.variant=`default`}static{this.styles=W`
        :host {
            display: block;
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            font-size: var(--text-body-sm, 14px);
            line-height: var(--font-line-height-normal, 1.5);
            background: var(--color-background-subtle, #f9fafb);
            color: var(--color-text-muted, #6b7280);
            border-top: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
        }

        :host([variant='brand']) {
            background: var(--color-brand-primary, #2563eb);
            color: var(--color-brand-primary-fg, #ffffff);
            border-top-color: var(--color-brand-primary-emphasis, #1e40af);
        }

        :host([variant='dark']) {
            /* text-default fallback: tokens 0.9.x has no background-inverse, and
               its dark theme flips text-inverse, so the surface must flip too. */
            background: var(--color-background-inverse, var(--color-text-default, #111827));
            color: var(--color-text-inverse-muted, #d1d5db);
            border-top-color: var(--color-background-inverse, var(--color-text-default, #111827));
        }

        .inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: var(--space-inline-md, 16px);
            padding: var(--space-component-md, 16px) var(--space-component-lg, 20px);
            flex-wrap: wrap;
        }

        ::slotted(*) {
            color: inherit;
        }
    `}connectedCallback(){super.connectedCallback(),Wc(this.getRootNode())}render(){return G` <footer class="inner" part="inner"><slot></slot></footer> `}};Vc([Y({reflect:!0})],Gc.prototype,`variant`,void 0),Gc=Vc([J(`mfp-footer`)],Gc);var Kc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},qc=class extends q{static{this.shadowRootOptions={...q.shadowRootOptions,delegatesFocus:!0}}static{this.formAssociated=!0}constructor(){super(),this._hasWarnedMissingLabel=!1,this.variant=`ghost`,this.size=`md`,this.disabled=!1,this.type=`button`,this.label=``,this._onClick=()=>{this.disabled||(this.type===`submit`?this.form?.requestSubmit():this.type===`reset`&&this.form?.reset())},this._internals=this.attachInternals()}get form(){return this._internals.form}static{this.styles=W`
        :host {
            display: inline-block;
        }

        button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border: var(--size-border-width-thin, 1px) solid transparent;
            border-radius: var(--radius-control, 8px);
            cursor: pointer;
            padding: 0;
            font: inherit;
            color: inherit;
            user-select: none;
            transition:
                background var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                border-color var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                color var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                box-shadow var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease);
        }

        button:focus-visible {
            outline: var(--focus-ring-width, 2px) var(--focus-ring-style, solid)
                var(--focus-ring-color, #2563eb);
            outline-offset: var(--focus-ring-offset, 2px);
        }

        button:disabled {
            cursor: not-allowed;
            opacity: var(--opacity-disabled, 0.5);
        }

        ::slotted(*) {
            width: 1em;
            height: 1em;
            /*
             * Center the icon's content within its 1em x 1em box. Without
             * this, slotted spans/emojis sit on the text baseline and look
             * vertically offset; SVGs inherit text-bottom alignment and
             * end up bottom-aligned. inline-flex + line-height: 1 normalizes.
             */
            display: inline-flex;
            align-items: center;
            justify-content: center;
            line-height: 1;
        }

        /* Sizes — square aspect (control height), font-size sets icon size */
        :host(:not([size])) button,
        :host([size='md']) button {
            width: var(--size-control-md, 40px);
            height: var(--size-control-md, 40px);
            font-size: var(--size-icon-md, 20px);
        }
        :host([size='sm']) button {
            width: var(--size-control-sm, 32px);
            height: var(--size-control-sm, 32px);
            font-size: var(--size-icon-sm, 16px);
        }
        :host([size='lg']) button {
            width: var(--size-control-lg, 48px);
            height: var(--size-control-lg, 48px);
            font-size: var(--size-icon-lg, 24px);
        }

        /*
         * Variants. Default is ghost: transparent background with a faint
         * hover hit-target — matches industry convention (Material, Shoelace,
         * Radix all default icon buttons to no chrome). Filled variants are
         * opt-in for FAB-style or prominent toolbar actions.
         */
        :host([variant='primary']) button {
            background: var(--color-brand-primary, #2563eb);
            color: var(--color-brand-primary-fg, #ffffff);
        }
        :host([variant='primary']) button:hover:not(:disabled) {
            background: var(--color-brand-primary-hover, #1d4ed8);
        }

        :host([variant='secondary']) button {
            background: var(--color-background-default, #ffffff);
            color: var(--color-text-default, #111827);
            border-color: var(--color-border-default, #e5e7eb);
        }
        :host([variant='secondary']) button:hover:not(:disabled) {
            background: var(--color-background-subtle, #f9fafb);
            border-color: var(--color-border-strong, #9ca3af);
        }

        :host([variant='danger']) button {
            background: var(--color-status-error-solid, #dc2626);
            color: var(--color-status-error-solid-fg, var(--color-neutral-0, #ffffff));
        }
        :host([variant='danger']) button:hover:not(:disabled) {
            background: var(--color-status-error-fg, #991b1b);
        }

        :host([variant='ghost']) button {
            background: transparent;
            color: var(--color-text-default, #111827);
        }
        :host([variant='ghost']) button:hover:not(:disabled) {
            background: var(--color-background-muted, #f3f4f6);
        }

        @media (prefers-reduced-motion: reduce) {
            button {
                transition: none;
            }
        }
    `}updated(){this.label||this._hasWarnedMissingLabel||(this._hasWarnedMissingLabel=!0,console.warn("<mfp-icon-button> requires a `label` attribute for accessibility"))}render(){return G`
            <button
                type="button"
                ?disabled=${this.disabled}
                aria-label=${this.label||K}
                part="button"
                @click=${this._onClick}
            >
                <slot></slot>
            </button>
        `}};Kc([Y({reflect:!0})],qc.prototype,`variant`,void 0),Kc([Y({reflect:!0})],qc.prototype,`size`,void 0),Kc([Y({type:Boolean,reflect:!0})],qc.prototype,`disabled`,void 0),Kc([Y()],qc.prototype,`type`,void 0),Kc([Y()],qc.prototype,`label`,void 0),qc=Kc([J(`mfp-icon-button`)],qc);var Jc=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Yc=0,Xc=[`valueMissing`,`typeMismatch`,`patternMismatch`,`tooLong`,`tooShort`,`rangeUnderflow`,`rangeOverflow`,`stepMismatch`,`badInput`],Zc=`Please enter a valid value.`;function Qc(e){let t={};for(let n of Xc)e[n]&&(t[n]=!0);return t}var $c=class extends q{static{this.shadowRootOptions={...q.shadowRootOptions,delegatesFocus:!0}}static{this.styles=W`
        :host {
            display: block;
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            color: var(--color-text-default, #111827);
        }

        :host([disabled]),
        :host(:disabled) {
            opacity: var(--opacity-disabled, 0.5);
        }

        label {
            display: block;
            font-size: var(--text-label, 14px);
            font-weight: var(--font-weight-medium, 500);
            line-height: var(--font-line-height-tight, 1.2);
            margin-bottom: var(--space-stack-sm, 8px);
        }

        .required {
            color: var(--color-status-error-solid, #dc2626);
            margin-left: var(--space-inline-xs, 4px);
        }

        .control {
            display: flex;
            align-items: center;
            gap: var(--space-inline-sm, 8px);
            background: var(--color-background-default, #ffffff);
            border: var(--size-border-width-thin, 1px) solid var(--color-border-default, #e5e7eb);
            border-radius: var(--radius-control, 8px);
            transition:
                border-color var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                box-shadow var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease);
        }

        .control:focus-within {
            border-color: var(--color-brand-primary, #2563eb);
            box-shadow: 0 0 0 3px
                color-mix(in srgb, var(--focus-ring-color, #2563eb) 15%, transparent);
        }

        .control.invalid {
            border-color: var(--color-status-error-solid, #dc2626);
        }

        .control.invalid:focus-within {
            box-shadow: 0 0 0 3px
                color-mix(in srgb, var(--color-status-error-solid, #dc2626) 15%, transparent);
        }

        /* Forced colors remove box-shadow, the only focus indicator here. */
        @media (forced-colors: active) {
            .control:focus-within {
                outline: var(--focus-ring-width, 2px) solid Highlight;
                outline-offset: var(--focus-ring-offset, 2px);
            }
        }

        ::slotted([slot='prefix']),
        ::slotted([slot='suffix']) {
            display: inline-flex;
            align-items: center;
            color: var(--color-text-muted, #6b7280);
            flex: none;
        }

        ::slotted([slot='prefix']) {
            padding-left: var(--space-component-md, 12px);
        }
        ::slotted([slot='suffix']) {
            padding-right: var(--space-component-md, 12px);
        }

        input {
            flex: 1 1 auto;
            min-width: 0;
            background: transparent;
            border: none;
            outline: none;
            font: inherit;
            color: inherit;
            padding: var(--space-component-sm, 8px) var(--space-component-md, 12px);
            /* Let browser-native UI on the input (autofill background, date
               picker popup, spelling-error underlines) follow the page's
               color-scheme. */
            color-scheme: light dark;
        }

        input::placeholder {
            color: var(--color-text-muted, #6b7280);
            opacity: var(--opacity-full, 1);
        }

        input:disabled,
        input:read-only {
            cursor: not-allowed;
        }

        /* Sizes — fall back to medium when no [size] attribute is set */
        :host(:not([size])) input,
        :host([size='md']) input {
            font-size: var(--font-size-base, 16px);
            min-height: var(--size-control-md, 40px);
        }
        :host([size='sm']) input {
            font-size: var(--text-button, 14px);
            min-height: var(--size-control-sm, 32px);
            padding: var(--space-component-xs, 4px) var(--space-component-md, 12px);
        }
        :host([size='lg']) input {
            font-size: var(--text-body-lg, 18px);
            min-height: var(--size-control-lg, 48px);
            padding: var(--space-component-md, 12px) var(--space-component-lg, 16px);
        }

        .hint,
        .error {
            margin: var(--space-stack-sm, 8px) 0 0;
            font-size: var(--text-body-sm, 14px);
            line-height: var(--font-line-height-tight, 1.2);
        }

        .hint {
            color: var(--color-text-muted, #6b7280);
        }

        .error {
            color: var(--color-status-error-solid, #dc2626);
        }

        @media (prefers-reduced-motion: reduce) {
            .control {
                transition: none;
            }
        }
    `}static{this.formAssociated=!0}constructor(){super(),this.size=`md`,this.type=`text`,this.value=``,this.name=``,this.label=``,this.placeholder=``,this.hint=``,this.error=``,this.disabled=!1,this.readonly=!1,this.required=!1,this._id=`mfp-input-${++Yc}`,this._defaultValue=``,this._hasDefault=!1,this._formDisabled=!1,this._onInput=e=>{e.stopPropagation();let t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent(`input`,{bubbles:!0,composed:!0,detail:{value:t.value}}))},this._onChange=e=>{let t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent(`change`,{bubbles:!0,composed:!0,detail:{value:t.value}}))},this._internals=this.attachInternals()}get form(){return this._internals.form}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}get _isDisabled(){return this.disabled||this._formDisabled}formResetCallback(){this.value=this._defaultValue}formDisabledCallback(e){this._formDisabled=e}_syncFormValue(){this._internals.setFormValue(this.value),this._syncValidity()}_syncValidity(){let e=this._inputEl;this.error?this._internals.setValidity({customError:!0},this.error,e??void 0):e?this._internals.setValidity(Qc(e.validity),e.validationMessage||Zc,e):this.required&&!this.value?this._internals.setValidity({valueMissing:!0},`Please fill out this field.`):this._internals.setValidity({})}willUpdate(e){e.has(`value`)&&this._internals.setFormValue(this.value)}updated(){this._syncValidity()}connectedCallback(){super.connectedCallback(),this._hasDefault||=(this._defaultValue=this.value,!0),this._syncFormValue()}render(){let e=this.error.length>0,t=this._id,n=`${t}-hint`,r=`${t}-error`,i=e?r:this.hint?n:void 0;return G`
            ${this.label?G`<label part="label" for=${t}>
                      ${this.label}
                      ${this.required?G`<span class="required" aria-hidden="true">*</span>`:K}
                  </label>`:K}
            <div part="control" class="control ${e?`invalid`:``}">
                <slot name="prefix"></slot>
                <input
                    id=${t}
                    part="input"
                    type=${this.type}
                    .value=${this.value}
                    name=${this.name}
                    placeholder=${this.placeholder}
                    ?disabled=${this._isDisabled}
                    ?readonly=${this.readonly}
                    ?required=${this.required}
                    aria-invalid=${e?`true`:`false`}
                    aria-describedby=${i??K}
                    @input=${this._onInput}
                    @change=${this._onChange}
                />
                <slot name="suffix"></slot>
            </div>
            ${e?G`<p part="error" id=${r} class="error" role="alert">${this.error}</p>`:this.hint?G`<p part="hint" id=${n} class="hint">${this.hint}</p>`:K}
        `}};Jc([Y({reflect:!0})],$c.prototype,`size`,void 0),Jc([Y()],$c.prototype,`type`,void 0),Jc([Y()],$c.prototype,`value`,void 0),Jc([Y()],$c.prototype,`name`,void 0),Jc([Y()],$c.prototype,`label`,void 0),Jc([Y()],$c.prototype,`placeholder`,void 0),Jc([Y()],$c.prototype,`hint`,void 0),Jc([Y()],$c.prototype,`error`,void 0),Jc([Y({type:Boolean,reflect:!0})],$c.prototype,`disabled`,void 0),Jc([Y({type:Boolean,reflect:!0})],$c.prototype,`readonly`,void 0),Jc([Y({type:Boolean,reflect:!0})],$c.prototype,`required`,void 0),Jc([Ac(`input`)],$c.prototype,`_inputEl`,void 0),Jc([Oc()],$c.prototype,`_formDisabled`,void 0),$c=Jc([J(`mfp-input`)],$c);var el=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},tl=class extends q{static{this.styles=W`
        :host {
            display: block;
            width: 100%;
            margin-inline: auto;
            padding-inline: var(--space-component-md, 16px);
            box-sizing: border-box;
        }

        :host(:not([size])),
        :host([size='lg']) {
            max-width: var(--breakpoint-lg, 1024px);
        }
        :host([size='sm']) {
            max-width: var(--breakpoint-sm, 640px);
        }
        :host([size='md']) {
            max-width: var(--breakpoint-md, 768px);
        }
        :host([size='xl']) {
            max-width: var(--breakpoint-xl, 1280px);
        }
        :host([size='2xl']) {
            max-width: var(--breakpoint-2xl, 1536px);
        }
        :host([size='full']) {
            max-width: none;
        }
    `}render(){return G`<slot></slot>`}};el([Y({reflect:!0})],tl.prototype,`size`,void 0),tl=el([J(`mfp-container`)],tl);var nl=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},rl=class extends q{constructor(){super(...arguments),this.wrap=!1}static{this.styles=W`
        :host {
            display: flex;
            flex-direction: row;
            box-sizing: border-box;
        }

        /* Gap — default md when no [gap] attribute is set */
        :host(:not([gap])),
        :host([gap='md']) {
            gap: var(--space-inline-md, 16px);
        }
        :host([gap='none']) {
            gap: 0;
        }
        :host([gap='xs']) {
            gap: var(--space-inline-xs, 4px);
        }
        :host([gap='sm']) {
            gap: var(--space-inline-sm, 8px);
        }
        :host([gap='lg']) {
            gap: var(--space-inline-lg, 24px);
        }
        :host([gap='xl']) {
            gap: var(--space-component-xl, 32px);
        }

        :host([wrap]) {
            flex-wrap: wrap;
        }

        /* Cross-axis alignment */
        :host([align='start']) {
            align-items: flex-start;
        }
        :host([align='center']) {
            align-items: center;
        }
        :host([align='end']) {
            align-items: flex-end;
        }
        :host([align='stretch']) {
            align-items: stretch;
        }
        :host([align='baseline']) {
            align-items: baseline;
        }

        /* Main-axis distribution */
        :host([justify='start']) {
            justify-content: flex-start;
        }
        :host([justify='center']) {
            justify-content: center;
        }
        :host([justify='end']) {
            justify-content: flex-end;
        }
        :host([justify='between']) {
            justify-content: space-between;
        }
        :host([justify='around']) {
            justify-content: space-around;
        }
        :host([justify='evenly']) {
            justify-content: space-evenly;
        }
    `}render(){return G`<slot></slot>`}};nl([Y({reflect:!0})],rl.prototype,`gap`,void 0),nl([Y({type:Boolean,reflect:!0})],rl.prototype,`wrap`,void 0),nl([Y({reflect:!0})],rl.prototype,`align`,void 0),nl([Y({reflect:!0})],rl.prototype,`justify`,void 0),rl=nl([J(`mfp-row`)],rl);var il=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},al=class extends q{static{this.styles=W`
        :host {
            display: block;
            box-sizing: border-box;
            /* Auto column — equal share of row, can shrink with siblings */
            flex: 1 1 0;
            min-width: 0;
        }

        /* 12-column spans: flex-basis as fraction of 12. No grow; allow
           shrink so a row's gap can squeeze cols without overflow. */
        :host([span='1']) {
            flex: 0 1 calc(100% / 12);
        }
        :host([span='2']) {
            flex: 0 1 calc(100% / 12 * 2);
        }
        :host([span='3']) {
            flex: 0 1 calc(100% / 12 * 3);
        }
        :host([span='4']) {
            flex: 0 1 calc(100% / 12 * 4);
        }
        :host([span='5']) {
            flex: 0 1 calc(100% / 12 * 5);
        }
        :host([span='6']) {
            flex: 0 1 calc(100% / 12 * 6);
        }
        :host([span='7']) {
            flex: 0 1 calc(100% / 12 * 7);
        }
        :host([span='8']) {
            flex: 0 1 calc(100% / 12 * 8);
        }
        :host([span='9']) {
            flex: 0 1 calc(100% / 12 * 9);
        }
        :host([span='10']) {
            flex: 0 1 calc(100% / 12 * 10);
        }
        :host([span='11']) {
            flex: 0 1 calc(100% / 12 * 11);
        }
        :host([span='12']) {
            flex: 0 0 100%;
        }

        /* Per-column self-alignment override */
        :host([align='start']) {
            align-self: flex-start;
        }
        :host([align='center']) {
            align-self: center;
        }
        :host([align='end']) {
            align-self: flex-end;
        }
        :host([align='stretch']) {
            align-self: stretch;
        }
    `}render(){return G`<slot></slot>`}};il([Y({type:Number,reflect:!0})],al.prototype,`span`,void 0),il([Y({reflect:!0})],al.prototype,`align`,void 0),al=il([J(`mfp-col`)],al);var X=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ol=class extends q{constructor(){super(...arguments),this.sticky=!1,this.variant=`default`,this.label=`Main`,this.breakpoint=768,this.menuOpen=!1,this.openMenuLabel=`Open menu`,this.closeMenuLabel=`Close menu`,this._isCollapsed=!1,this._onResize=e=>{if(!this.breakpoint)return;let t=e[0];t&&this._setCollapsed(t.contentRect.width<this.breakpoint)},this._onDocumentClick=e=>{this.menuOpen&&(e.composedPath().includes(this)||(this.menuOpen=!1))},this._onKeyDown=e=>{e.key===`Escape`&&this.menuOpen&&(this.menuOpen=!1,this.renderRoot.querySelector(`.menu-toggle`)?.focus())},this._onToggleClick=()=>{this.menuOpen=!this.menuOpen},this._onMenuClick=e=>{this.menuOpen&&e.target.closest(`mfp-nav-item`)&&(this.menuOpen=!1)},this._onSlotChange=()=>{this._syncOrientation(this._isCollapsed?`vertical`:`horizontal`)}}static{this.styles=W`
        :host {
            display: block;
            position: relative;
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            /*
             * Surface tokens — these cascade into <mfp-nav-item>'s shadow DOM
             * via CSS custom properties (which DO pierce shadow boundaries),
             * so changing them here re-skins active/hover/text states on
             * every item without the item needing to know what surface it's
             * sitting on.
             */
            background: var(--color-background-default, #ffffff);
            color: var(--color-text-default, #111827);
            border-bottom: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
            --mfp-nav-item-fg: var(--color-text-muted, #6b7280);
            --mfp-nav-item-fg-strong: var(--color-text-default, #111827);
            --mfp-nav-item-hover-bg: var(--color-background-subtle, #f9fafb);
            --mfp-nav-item-active-bg: var(--color-brand-primary-subtle, #eff6ff);
            --mfp-nav-item-active-fg: var(--color-brand-primary-emphasis, #1e40af);
        }

        :host([variant='brand']) {
            background: var(--color-brand-primary, #2563eb);
            color: var(--color-brand-primary-fg, #ffffff);
            border-bottom-color: var(--color-brand-primary-emphasis, #1e40af);
            /* Items use the full fg color: white at 78% opacity measured ~3.7:1 on
               the blue, emerald and orange bars. The ring takes the fg color too,
               because the default ring is the brand color, invisible on this bar. */
            --mfp-nav-item-fg: var(--color-brand-primary-fg, #ffffff);
            --focus-ring-color: var(--color-brand-primary-fg, #ffffff);
            --mfp-nav-item-fg-strong: var(--color-brand-primary-fg, #ffffff);
            --mfp-nav-item-hover-bg: rgba(255, 255, 255, 0.12);
            --mfp-nav-item-active-bg: rgba(255, 255, 255, 0.2);
            --mfp-nav-item-active-fg: var(--color-brand-primary-fg, #ffffff);
        }

        :host([sticky]) {
            position: sticky;
            top: 0;
            z-index: var(--z-sticky, 200);
        }

        .bar {
            display: flex;
            align-items: center;
            gap: var(--size-spacing-4, 16px);
            padding: var(--size-spacing-3, 12px) var(--size-spacing-5, 20px);
            min-height: 56px;
        }

        .brand {
            display: flex;
            align-items: center;
            min-width: 0;
            flex: 0 1 auto;
        }

        .menu {
            display: flex;
            align-items: center;
            gap: var(--size-spacing-4, 16px);
            flex: 1 1 auto;
            min-width: 0;
            justify-content: space-between;
        }

        .nav {
            display: flex;
            align-items: center;
            gap: var(--size-spacing-1, 4px);
            flex: 1 1 auto;
            min-width: 0;
            overflow-x: auto;
        }

        .actions {
            display: flex;
            align-items: center;
            gap: var(--size-spacing-2, 8px);
            flex: 0 0 auto;
        }

        .menu-toggle {
            display: none;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            margin-left: auto;
            background: none;
            border: var(--size-border-width-thin, 1px) solid transparent;
            border-radius: var(--radius-control, 8px);
            /*
             * Pull from the same surface token the nav items use — this
             * is set by the host's variant selectors above (white for the
             * brand variant, dark for default), so the hamburger glyph
             * always contrasts with the bar's background. "color: inherit"
             * was unreliable here because "currentColor" in the SVG didn't
             * always resolve through the host → button chain.
             */
            color: var(--mfp-nav-item-fg-strong, var(--color-text-default, #111827));
            cursor: pointer;
            transition:
                background var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                border-color var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease);
        }

        .menu-toggle:hover {
            background: var(--mfp-nav-item-hover-bg, var(--color-background-subtle, #f9fafb));
        }

        .menu-toggle:focus-visible {
            outline: var(--focus-ring-width, 2px) var(--focus-ring-style, solid)
                var(--focus-ring-color, #2563eb);
            outline-offset: var(--focus-ring-offset, 2px);
        }

        .menu-toggle svg {
            width: 22px;
            height: 22px;
        }

        ::slotted([slot='brand']) {
            font-size: var(--text-body-lg, 18px);
            color: inherit;
            text-decoration: none;
            white-space: nowrap;
        }

        /*
         * Collapsed (mobile) layout — triggered by JS adding [data-collapsed]
         * when the host's width drops below the breakpoint. Pure-CSS @media
         * queries can't use a JS-configurable breakpoint, and container
         * queries don't help here because the nav-item orientation flip
         * has to happen in JS anyway (the orientation lives on the child
         * element's attribute, not in styles we control from here).
         */
        :host([data-collapsed]) .menu-toggle {
            display: inline-flex;
        }

        :host([data-collapsed]) .menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            padding: var(--size-spacing-2, 8px);
            /*
             * Explicit background, not "inherit". "inherit" would resolve
             * from .bar (the parent), which has no explicit background and
             * therefore computes to transparent — making the dropdown panel
             * see-through and the page content visible behind it.
             */
            background: var(--color-background-default, #ffffff);
            color: var(--color-text-default, #111827);
            border-top: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
            box-shadow: var(--elevation-overlay, 0 4px 6px -1px rgba(0, 0, 0, 0.1));
            z-index: var(--z-dropdown, 100);
        }

        :host([variant='brand'][data-collapsed]) .menu {
            background: var(--color-brand-primary, #2563eb);
            color: var(--color-brand-primary-fg, #ffffff);
            border-top-color: var(--color-brand-primary-emphasis, #1e40af);
        }

        /*
         * Belt-and-suspenders: explicit color override for the hamburger
         * under the brand variant. Relying on the surface-token cascade
         * was unreliable in some consuming apps, so set the color directly
         * with a higher-specificity selector that wins.
         */
        :host([variant='brand']) .menu-toggle {
            color: var(--color-brand-primary-fg, #ffffff);
        }

        :host([data-collapsed][menu-open]) .menu {
            display: flex;
        }

        /*
         * Nav items: stack vertically, full-width, in the collapsed dropdown.
         */
        :host([data-collapsed]) .nav {
            flex-direction: column;
            align-items: stretch;
            flex: 0 0 auto;
            width: 100%;
            overflow: visible;
            gap: var(--size-spacing-1, 4px);
        }

        /*
         * Actions: their own row at the bottom of the dropdown, right-
         * aligned (where users expect "secondary chrome" — theme picker,
         * user menu, etc. — to live on mobile). Separated from the nav
         * items above by a subtle hairline so it doesn't look like part
         * of the nav list.
         */
        :host([data-collapsed]) .actions {
            flex-direction: row;
            align-items: center;
            justify-content: flex-end;
            flex: 0 0 auto;
            width: 100%;
            overflow: visible;
            gap: var(--size-spacing-2, 8px);
            margin-top: var(--size-spacing-2, 8px);
            padding-top: var(--size-spacing-3, 12px);
            border-top: 1px solid var(--color-border-default, rgba(128, 128, 128, 0.2));
        }

        :host([variant='brand'][data-collapsed]) .actions {
            border-top-color: rgba(255, 255, 255, 0.15);
        }
    `}_syncOrientation(e){for(let t of this._items)t.orientation=e}_setCollapsed(e){e!==this._isCollapsed&&(this._isCollapsed=e,this.toggleAttribute(`data-collapsed`,e),this._syncOrientation(e?`vertical`:`horizontal`),e||(this.menuOpen=!1))}firstUpdated(){this._syncOrientation(`horizontal`)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(this._onResize),this._ro.observe(this),document.addEventListener(`click`,this._onDocumentClick),document.addEventListener(`keydown`,this._onKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect(),document.removeEventListener(`click`,this._onDocumentClick),document.removeEventListener(`keydown`,this._onKeyDown)}render(){return G`
            <nav class="bar" aria-label=${this.label||K}>
                <div class="brand"><slot name="brand"></slot></div>
                <button
                    class="menu-toggle"
                    type="button"
                    part="menu-toggle"
                    aria-label=${this.menuOpen?this.closeMenuLabel:this.openMenuLabel}
                    aria-expanded=${this.menuOpen?`true`:`false`}
                    aria-controls="mfp-nav-menu"
                    @click=${this._onToggleClick}
                >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        ${this.menuOpen?sc`
                                  <g transform="rotate(45 12 12)">
                                      <rect x="3" y="11" width="18" height="2" rx="1"></rect>
                                  </g>
                                  <g transform="rotate(-45 12 12)">
                                      <rect x="3" y="11" width="18" height="2" rx="1"></rect>
                                  </g>
                              `:sc`
                                  <rect x="3" y="6" width="18" height="2" rx="1"></rect>
                                  <rect x="3" y="11" width="18" height="2" rx="1"></rect>
                                  <rect x="3" y="16" width="18" height="2" rx="1"></rect>
                              `}
                    </svg>
                </button>
                <div class="menu" id="mfp-nav-menu" part="menu" @click=${this._onMenuClick}>
                    <div class="nav">
                        <slot @slotchange=${this._onSlotChange}></slot>
                    </div>
                    <div class="actions"><slot name="actions"></slot></div>
                </div>
            </nav>
        `}};X([Y({type:Boolean,reflect:!0})],ol.prototype,`sticky`,void 0),X([Y({reflect:!0})],ol.prototype,`variant`,void 0),X([Y()],ol.prototype,`label`,void 0),X([Y({type:Number})],ol.prototype,`breakpoint`,void 0),X([Y({type:Boolean,reflect:!0,attribute:`menu-open`})],ol.prototype,`menuOpen`,void 0),X([Y({attribute:`open-menu-label`})],ol.prototype,`openMenuLabel`,void 0),X([Y({attribute:`close-menu-label`})],ol.prototype,`closeMenuLabel`,void 0),X([jc({selector:`mfp-nav-item`})],ol.prototype,`_items`,void 0),ol=X([J(`mfp-nav-bar`)],ol);var sl=class extends q{constructor(){super(...arguments),this.variant=`default`,this.breakpoint=768,this.open=!1,this.label=`Side navigation`,this.menuLabel=`Open navigation`,this.drawerLabel=`Navigation`,this._collapsed=!1,this._onMediaChange=e=>this._setCollapsed(e.matches),this._onDrawerClose=()=>{this.open=!1,this.renderRoot.querySelector(`.toggle`)?.focus(),this.dispatchEvent(new Event(`close`,{bubbles:!0,composed:!0}))},this._onDrawerClick=e=>{let t=e.target;(t.classList.contains(`drawer`)||t.closest(`mfp-nav-item`))&&this.close()},this._onItemsSlotChange=()=>this._syncOrientation(),this._onNamedSlotChange=e=>{let t=e.target,n=t.parentElement;if(!n)return;let r=t.assignedNodes({flatten:!0}).length>0;n.toggleAttribute(`data-empty`,!r)}}static{this.styles=W`
        :host {
            display: flex;
            flex-direction: column;
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            background: var(--color-background-default, #ffffff);
            border-right: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
            color: var(--color-text-default, #111827);
            width: 240px;
            min-height: 100%;
            --mfp-nav-item-fg: var(--color-text-muted, #6b7280);
            --mfp-nav-item-fg-strong: var(--color-text-default, #111827);
            --mfp-nav-item-hover-bg: var(--color-background-subtle, #f9fafb);
            --mfp-nav-item-active-bg: var(--color-brand-primary-subtle, #eff6ff);
            --mfp-nav-item-active-fg: var(--color-brand-primary-emphasis, #1e40af);
        }

        :host([variant='brand']) {
            background: var(--color-brand-primary, #2563eb);
            color: var(--color-brand-primary-fg, #ffffff);
            border-right-color: var(--color-brand-primary-emphasis, #1e40af);
            /* Items use the full fg color: white at 78% opacity measured ~3.7:1 on
               the blue, emerald and orange bars. The ring takes the fg color too,
               because the default ring is the brand color, invisible on this bar. */
            --mfp-nav-item-fg: var(--color-brand-primary-fg, #ffffff);
            --focus-ring-color: var(--color-brand-primary-fg, #ffffff);
            --mfp-nav-item-fg-strong: var(--color-brand-primary-fg, #ffffff);
            --mfp-nav-item-hover-bg: rgba(255, 255, 255, 0.12);
            --mfp-nav-item-active-bg: rgba(255, 255, 255, 0.2);
            --mfp-nav-item-active-fg: var(--color-brand-primary-fg, #ffffff);
        }

        .header,
        .footer {
            padding: var(--size-spacing-4, 16px);
        }

        .header {
            border-bottom: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
        }

        .items {
            flex: 1 1 auto;
            display: flex;
            flex-direction: column;
            gap: var(--size-spacing-1, 4px);
            padding: var(--size-spacing-3, 12px) var(--size-spacing-2, 8px);
            overflow-y: auto;
        }

        .footer {
            border-top: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
            font-size: var(--text-button, 14px);
            color: var(--color-text-muted, #6b7280);
        }

        /* Auto-hide empty header/footer slots */
        .header[data-empty],
        .footer[data-empty] {
            display: none;
        }

        /*
         * Collapsed: the host stops being the panel and its children render
         * in its place. display: contents keeps the host's custom properties
         * and colors inheriting into the toggle and the drawer.
         */
        :host([data-collapsed]) {
            display: contents;
        }

        .toggle {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            margin: var(--size-spacing-2, 8px);
            padding: 0;
            background: none;
            border: var(--size-border-width-thin, 1px) solid transparent;
            border-radius: var(--radius-control, 8px);
            color: var(--color-text-default, #111827);
            cursor: pointer;
        }
        .toggle:hover {
            background: var(--color-background-subtle, #f9fafb);
        }
        .toggle:focus-visible {
            outline: var(--focus-ring-width, 2px) var(--focus-ring-style, solid)
                var(--focus-ring-color, #2563eb);
            outline-offset: var(--focus-ring-offset, 2px);
        }
        .toggle svg {
            width: 22px;
            height: 22px;
        }

        /* Layout only on [open], so the UA rule keeps a closed dialog hidden. */
        .drawer[open] {
            display: flex;
            flex-direction: column;
        }
        .drawer {
            box-sizing: border-box;
            margin: 0;
            inset: 0 auto 0 0;
            width: min(280px, 85vw);
            height: 100%;
            max-height: none;
            padding: 0;
            border: 0;
            border-right: var(--size-border-width-thin, 1px) solid
                var(--color-border-default, #e5e7eb);
            /* The host's computed colors, which follow its variant. */
            background: inherit;
            color: inherit;
            box-shadow: var(--elevation-float, 0 8px 24px rgba(0, 0, 0, 0.15));
        }
        .drawer::backdrop {
            background: var(--color-background-backdrop, rgba(0, 0, 0, 0.5));
        }
    `}_syncOrientation(){for(let e of this._items)e.orientation=`vertical`}firstUpdated(){this._syncOrientation()}connectedCallback(){super.connectedCallback(),this._watchBreakpoint()}disconnectedCallback(){super.disconnectedCallback(),this._media?.removeEventListener(`change`,this._onMediaChange),this._media=void 0}show(){this._collapsed&&(this.open=!0)}close(){this.open=!1}_watchBreakpoint(){this._media?.removeEventListener(`change`,this._onMediaChange),this._media=this.breakpoint?window.matchMedia(`(max-width: ${this.breakpoint-.02}px)`):void 0,this._media?.addEventListener(`change`,this._onMediaChange),this._setCollapsed(this._media?.matches??!1)}_setCollapsed(e){this._collapsed=e,this.toggleAttribute(`data-collapsed`,e),e||(this.open=!1)}willUpdate(e){e.has(`breakpoint`)&&this.hasUpdated&&this._watchBreakpoint(),e.has(`open`)&&this.open&&!this._collapsed&&(this.open=!1)}updated(e){let t=this.renderRoot.querySelector(`.drawer`);t&&(this.open&&!t.open&&t.showModal(),!this.open&&t.open&&t.close(),e.has(`_collapsed`)&&this._syncOrientation())}render(){let e=G`
            <div class="header" part="header" data-empty>
                <slot name="header" @slotchange=${this._onNamedSlotChange}></slot>
            </div>
            <nav class="items" aria-label=${this.label||K}>
                <slot @slotchange=${this._onItemsSlotChange}></slot>
            </nav>
            <div class="footer" part="footer" data-empty>
                <slot name="footer" @slotchange=${this._onNamedSlotChange}></slot>
            </div>
        `;return this._collapsed?G`
            <button
                class="toggle"
                part="toggle"
                type="button"
                aria-label=${this.menuLabel}
                aria-haspopup="dialog"
                aria-expanded=${this.open?`true`:`false`}
                @click=${this.show}
            >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="3" y="6" width="18" height="2" rx="1"></rect>
                    <rect x="3" y="11" width="18" height="2" rx="1"></rect>
                    <rect x="3" y="16" width="18" height="2" rx="1"></rect>
                </svg>
            </button>
            <dialog
                class="drawer"
                part="drawer"
                aria-label=${this.drawerLabel}
                @close=${this._onDrawerClose}
                @click=${this._onDrawerClick}
            >
                ${e}
            </dialog>
        `:e}};X([Y({reflect:!0})],sl.prototype,`variant`,void 0),X([Y({type:Number})],sl.prototype,`breakpoint`,void 0),X([Y({type:Boolean,reflect:!0})],sl.prototype,`open`,void 0),X([Y()],sl.prototype,`label`,void 0),X([Y({attribute:`menu-label`})],sl.prototype,`menuLabel`,void 0),X([Y({attribute:`drawer-label`})],sl.prototype,`drawerLabel`,void 0),X([Oc()],sl.prototype,`_collapsed`,void 0),X([jc({selector:`mfp-nav-item`})],sl.prototype,`_items`,void 0),sl=X([J(`mfp-side-nav`)],sl);var cl=class extends q{constructor(){super(...arguments),this.href=``,this.active=!1,this.disabled=!1,this.orientation=`horizontal`,this._onClick=e=>{this.disabled&&(e.preventDefault(),e.stopPropagation())}}static{this.styles=W`
        :host {
            display: block;
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            font-size: var(--text-button, 14px);
            font-weight: var(--font-weight-medium, 500);
            /*
             * Surface tokens — set by the parent nav (mfp-nav-bar / mfp-side-nav)
             * via CSS custom properties that cascade into this shadow DOM.
             * Defaults here are what a standalone (no parent) item would use.
             */
            color: var(--mfp-nav-item-fg, var(--color-text-muted, #6b7280));
        }

        a,
        button {
            display: inline-flex;
            align-items: center;
            gap: var(--size-spacing-2, 8px);
            padding: var(--size-spacing-2, 8px) var(--size-spacing-3, 12px);
            border-radius: var(--radius-control, 8px);
            color: inherit;
            background: none;
            border: none;
            font: inherit;
            text-decoration: none;
            cursor: pointer;
            white-space: nowrap;
            transition:
                background var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                color var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease);
        }

        /* Vertical (side nav) takes full row width */
        :host([orientation='vertical']) a,
        :host([orientation='vertical']) button {
            display: flex;
            width: 100%;
            justify-content: flex-start;
        }

        a:hover:not([aria-disabled]),
        button:hover:not(:disabled) {
            background: var(--mfp-nav-item-hover-bg, var(--color-background-subtle, #f9fafb));
            color: var(--mfp-nav-item-fg-strong, var(--color-text-default, #111827));
        }

        a:focus-visible,
        button:focus-visible {
            outline: var(--focus-ring-width, 2px) var(--focus-ring-style, solid)
                var(--focus-ring-color, #2563eb);
            outline-offset: var(--focus-ring-offset, 2px);
        }

        :host([active]) a,
        :host([active]) button {
            background: var(--mfp-nav-item-active-bg, var(--color-brand-primary-subtle, #eff6ff));
            color: var(--mfp-nav-item-active-fg, var(--color-brand-primary-emphasis, #1e40af));
            font-weight: var(--font-weight-semibold, 600);
        }

        :host([disabled]) a,
        :host([disabled]) button {
            opacity: var(--opacity-disabled, 0.5);
            cursor: not-allowed;
            pointer-events: none;
        }

        ::slotted([slot='icon']) {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 1.2em;
            height: 1.2em;
            flex: none;
            line-height: 1;
        }

        @media (prefers-reduced-motion: reduce) {
            a,
            button {
                transition: none;
            }
        }
    `}render(){let e=G`
            <slot name="icon"></slot>
            <span class="label"><slot></slot></span>
        `;return this.href?G`
                <a
                    part="link"
                    href=${this.href}
                    aria-current=${this.active?`page`:K}
                    aria-disabled=${this.disabled?`true`:K}
                    @click=${this._onClick}
                >
                    ${e}
                </a>
            `:G`
            <button
                type="button"
                part="link"
                ?disabled=${this.disabled}
                aria-current=${this.active?`page`:K}
            >
                ${e}
            </button>
        `}};X([Y()],cl.prototype,`href`,void 0),X([Y({type:Boolean,reflect:!0})],cl.prototype,`active`,void 0),X([Y({type:Boolean,reflect:!0})],cl.prototype,`disabled`,void 0),X([Y({reflect:!0})],cl.prototype,`orientation`,void 0),cl=X([J(`mfp-nav-item`)],cl);var ll=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ul=0,dl=class extends q{static{this.shadowRootOptions={...q.shadowRootOptions,delegatesFocus:!0}}static{this.styles=W`
        :host {
            display: block;
            font-family: var(--font-family-sans, system-ui, -apple-system, sans-serif);
            color: var(--color-text-default, #111827);
        }

        :host([disabled]),
        :host(:disabled) {
            opacity: var(--opacity-disabled, 0.5);
        }

        label {
            display: block;
            font-size: var(--text-label, 14px);
            font-weight: var(--font-weight-medium, 500);
            line-height: var(--font-line-height-tight, 1.2);
            margin-bottom: var(--space-stack-sm, 8px);
        }

        .required {
            color: var(--color-status-error-solid, #dc2626);
            margin-left: var(--space-inline-xs, 4px);
        }

        .control {
            position: relative;
            display: flex;
            align-items: center;
            background: var(--color-background-default, #ffffff);
            border: var(--size-border-width-thin, 1px) solid var(--color-border-default, #e5e7eb);
            border-radius: var(--radius-control, 8px);
            transition:
                border-color var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease),
                box-shadow var(--motion-duration-fast, 150ms) var(--motion-easing-standard, ease);
        }

        .control:focus-within {
            border-color: var(--color-brand-primary, #2563eb);
            box-shadow: 0 0 0 3px
                color-mix(in srgb, var(--focus-ring-color, #2563eb) 15%, transparent);
        }

        .control.invalid {
            border-color: var(--color-status-error-solid, #dc2626);
        }

        .control.invalid:focus-within {
            box-shadow: 0 0 0 3px
                color-mix(in srgb, var(--color-status-error-solid, #dc2626) 15%, transparent);
        }

        /* Forced colors remove box-shadow, the only focus indicator here. */
        @media (forced-colors: active) {
            .control:focus-within {
                outline: var(--focus-ring-width, 2px) solid Highlight;
                outline-offset: var(--focus-ring-offset, 2px);
            }
        }

        select {
            flex: 1 1 auto;
            min-width: 0;
            appearance: none;
            -webkit-appearance: none;
            background: transparent;
            border: none;
            outline: none;
            font: inherit;
            color: inherit;
            cursor: pointer;
            padding: var(--space-component-sm, 8px) var(--size-spacing-9, 36px)
                var(--space-component-sm, 8px) var(--space-component-md, 12px);
            /* Lets the browser-native dropdown popup follow the page's
               color-scheme. Without this, the option list stays the
               OS-default light even when the page is in dark mode, because
               color-scheme from <html> doesn't always reach native form
               controls inside a shadow DOM. */
            color-scheme: light dark;
        }

        /* The open list draws its surface from color-scheme, which follows
           the OS, while option text inherits the theme's text color. Set
           both from the theme so the list stays readable when the OS and
           the active theme disagree about light and dark. */
        option,
        optgroup {
            background-color: var(--color-background-default, #ffffff);
            color: var(--color-text-default, #111827);
        }

        select:disabled {
            cursor: not-allowed;
        }

        .chevron {
            position: absolute;
            right: var(--space-component-md, 12px);
            top: 50%;
            transform: translateY(-50%);
            width: 1em;
            height: 1em;
            color: var(--color-text-muted, #6b7280);
            pointer-events: none;
        }

        /* Sizes — fall back to medium when no [size] attribute is set */
        :host(:not([size])) select,
        :host([size='md']) select {
            font-size: var(--font-size-base, 16px);
            min-height: var(--size-control-md, 40px);
        }
        :host([size='sm']) select {
            font-size: var(--text-button, 14px);
            min-height: var(--size-control-sm, 32px);
            padding: var(--space-component-xs, 4px) var(--size-spacing-9, 36px)
                var(--space-component-xs, 4px) var(--space-component-md, 12px);
        }
        :host([size='lg']) select {
            font-size: var(--text-body-lg, 18px);
            min-height: var(--size-control-lg, 48px);
            padding: var(--space-component-md, 12px) var(--size-spacing-10, 40px)
                var(--space-component-md, 12px) var(--space-component-lg, 16px);
        }

        .hint,
        .error {
            margin: var(--space-stack-sm, 8px) 0 0;
            font-size: var(--text-body-sm, 14px);
            line-height: var(--font-line-height-tight, 1.2);
        }

        .hint {
            color: var(--color-text-muted, #6b7280);
        }

        .error {
            color: var(--color-status-error-solid, #dc2626);
        }

        /* Hide the slot — its children get moved into the native select */
        .options-source {
            display: none;
        }

        @media (prefers-reduced-motion: reduce) {
            .control {
                transition: none;
            }
        }
    `}static{this.formAssociated=!0}constructor(){super(),this.size=`md`,this.value=``,this.name=``,this.label=``,this.placeholder=``,this.hint=``,this.error=``,this.disabled=!1,this.required=!1,this._defaultValue=``,this._hasDefault=!1,this._formDisabled=!1,this._id=`mfp-select-${++ul}`,this._onChange=e=>{let t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent(`change`,{bubbles:!0,composed:!0,detail:{value:t.value}}))},this._onSlotChange=e=>{let t=e.target,n=this._selectEl;if(!n)return;let r=this.value;n.querySelectorAll(`[data-mfp-cloned]`).forEach(e=>e.remove());let i=t.assignedNodes({flatten:!0}).filter(e=>e.nodeType===Node.ELEMENT_NODE&&(e.tagName===`OPTION`||e.tagName===`OPTGROUP`));for(let e of i){let t=e.cloneNode(!0);t.setAttribute(`data-mfp-cloned`,``),n.appendChild(t)}if(r){n.value=r;return}let a=n.value;a!==r&&(this._defaultValue===r&&(this._defaultValue=a),this.value=a)},this._internals=this.attachInternals()}get form(){return this._internals.form}checkValidity(){return this._internals.checkValidity()}reportValidity(){return this._internals.reportValidity()}get _isDisabled(){return this.disabled||this._formDisabled}formResetCallback(){this.value=this._defaultValue}formDisabledCallback(e){this._formDisabled=e}_syncFormValue(){this._internals.setFormValue(this.value),this._syncValidity()}_syncValidity(){let e=this._selectEl??void 0;this.error?this._internals.setValidity({customError:!0},this.error,e):this.required&&!this.value?this._internals.setValidity({valueMissing:!0},`Please select an option.`,e):this._internals.setValidity({})}willUpdate(e){e.has(`value`)&&this._internals.setFormValue(this.value)}updated(){this._syncValidity()}connectedCallback(){super.connectedCallback(),this._hasDefault||=(this._defaultValue=this.value,!0),this._syncFormValue()}render(){let e=this.error.length>0,t=this._id,n=`${t}-hint`,r=`${t}-error`,i=e?r:this.hint?n:void 0;return G`
            ${this.label?G`<label part="label" for=${t}>
                      ${this.label}
                      ${this.required?G`<span class="required" aria-hidden="true">*</span>`:K}
                  </label>`:K}
            <div part="control" class="control ${e?`invalid`:``}">
                <select
                    id=${t}
                    part="select"
                    .value=${this.value}
                    name=${this.name}
                    ?disabled=${this._isDisabled}
                    ?required=${this.required}
                    aria-invalid=${e?`true`:`false`}
                    aria-describedby=${i??K}
                    @change=${this._onChange}
                >
                    ${this.placeholder?G`<option value="" disabled selected hidden data-mfp-placeholder>
                              ${this.placeholder}
                          </option>`:K}
                </select>
                <svg
                    class="chevron"
                    part="chevron"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                >
                    <path
                        d="M4 6l4 4 4-4"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </div>
            <div class="options-source">
                <slot @slotchange=${this._onSlotChange}></slot>
            </div>
            ${e?G`<p part="error" id=${r} class="error" role="alert">${this.error}</p>`:this.hint?G`<p part="hint" id=${n} class="hint">${this.hint}</p>`:K}
        `}};ll([Y({reflect:!0})],dl.prototype,`size`,void 0),ll([Y()],dl.prototype,`value`,void 0),ll([Y()],dl.prototype,`name`,void 0),ll([Y()],dl.prototype,`label`,void 0),ll([Y()],dl.prototype,`placeholder`,void 0),ll([Y()],dl.prototype,`hint`,void 0),ll([Y()],dl.prototype,`error`,void 0),ll([Y({type:Boolean,reflect:!0})],dl.prototype,`disabled`,void 0),ll([Y({type:Boolean,reflect:!0})],dl.prototype,`required`,void 0),ll([Oc()],dl.prototype,`_formDisabled`,void 0),ll([Ac(`select`)],dl.prototype,`_selectEl`,void 0),dl=ll([J(`mfp-select`)],dl);var fl=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},pl=class extends q{constructor(){super(...arguments),this.size=`md`,this.label=`Loading`}static{this.styles=W`
        :host {
            display: inline-block;
            color: var(--color-brand-primary, #2563eb);
        }

        .ring {
            width: 1em;
            height: 1em;
            border: 0.15em solid currentColor;
            border-top-color: transparent;
            border-radius: 50%;
            animation: mfp-spinner-spin 0.7s linear infinite;
        }

        .visually-hidden {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        :host(:not([size])),
        :host([size='md']) {
            font-size: var(--size-icon-lg, 24px);
        }
        :host([size='sm']) {
            font-size: var(--size-icon-sm, 16px);
        }
        :host([size='lg']) {
            font-size: var(--size-icon-xl, 32px);
        }
        :host([size='xl']) {
            font-size: 48px;
        }

        /* Forced colors make the transparent top border opaque, which turns
           the spinner into a still, closed ring. */
        @media (forced-colors: active) {
            .ring {
                border-color: CanvasText;
                border-top-color: Canvas;
            }
        }

        @keyframes mfp-spinner-spin {
            to {
                transform: rotate(360deg);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .ring {
                animation-duration: 2s;
            }
        }
    `}render(){return G`<div role="status">
            <div class="ring" aria-hidden="true"></div>
            <span class="visually-hidden">${this.label}</span>
        </div>`}};fl([Y({reflect:!0})],pl.prototype,`size`,void 0),fl([Y()],pl.prototype,`label`,void 0),pl=fl([J(`mfp-spinner`)],pl);var ml=`/*
 * Amethyst theme — lightsaber purple on the default neutrals.
 * Inspired by Mace Windu (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #6b2fa3;
    --color-brand-primary-hover: #56258a;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #f3ebfb;
    --color-brand-primary-emphasis: #3f1a66;
}
`,hl=`/*
 * Astro theme — panel blue on bright silver neutrals.
 * Inspired by R2-D2 (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #24569e;
    --color-brand-primary-hover: #1c4580;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #e8eefa;
    --color-brand-primary-emphasis: #142e5c;

    /* Neutrals */
    --color-text-default: #1c2430;
    --color-text-muted: #56606e;
    --color-background-default: #ffffff;
    --color-background-subtle: #f3f5f8;
    --color-background-muted: #e2e6ec;
    --color-border-default: #dde2e9;
    --color-border-strong: #9aa4b2;
}
`,gl=`/*
 * Badger theme — canary yellow on black, with warm cream neutrals.
 * Inspired by House Hufflepuff (Harry Potter).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * Yellow is the text color, not the button color: black text on a
 * yellow button would work, but a yellow primary is under 3:1
 * against the page, so input borders, checked boxes and the focus
 * ring would disappear. Black buttons with yellow text keep both.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #1f1b16;
    --color-brand-primary-hover: #3d362b;
    --color-brand-primary-fg: #f5c518;
    --color-brand-primary-subtle: #fff4c2;
    --color-brand-primary-emphasis: #5c4a00;
    --color-text-brand: #7a5d00;

    /* Neutrals */
    --color-text-default: #1f1b16;
    --color-text-muted: #5f5641;
    --color-text-inverse: #fffdf5;
    --color-background-default: #fffdf5;
    --color-background-subtle: #fdf6dc;
    --color-background-muted: #f0e6c0;
    --color-border-default: #eadfb8;
    --color-border-strong: #a8955a;
}
`,_l=`/*
 * Bandolier theme — fur brown on warm leather neutrals.
 * Inspired by Chewbacca (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #6b4a2e;
    --color-brand-primary-hover: #553a23;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #f4ece3;
    --color-brand-primary-emphasis: #3f2b19;

    /* Neutrals */
    --color-text-default: #2a1f15;
    --color-text-muted: #6b5a48;
    --color-text-inverse: #fcf9f5;
    --color-background-default: #fcf9f5;
    --color-background-subtle: #f5eee5;
    --color-background-muted: #e6d9c8;
    --color-border-default: #e6d9c8;
    --color-border-strong: #a68e72;
}
`,vl=`/*
 * Blue theme — the design system default, made explicit.
 * Equivalent to loading no theme file at all, but useful if you want to
 * be explicit about which theme an app uses.
 */
:root {
    --color-brand-primary: #2563eb;
    --color-brand-primary-hover: #1d4ed8;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #eff6ff;
    --color-brand-primary-emphasis: #1e40af;
}
`,yl=`/*
 * Bounty theme — weathered olive armor with red brand text, on worn neutrals.
 * Inspired by Boba Fett (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #4d5e37;
    --color-brand-primary-hover: #3c4a2b;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #eef1e6;
    --color-brand-primary-emphasis: #2e3a20;
    --color-text-brand: #9c2a22;

    /* Neutrals */
    --color-text-default: #23241d;
    --color-text-muted: #5e5f52;
    --color-text-inverse: #fbfaf6;
    --color-background-default: #fbfaf6;
    --color-background-subtle: #f2f0e8;
    --color-background-muted: #e0ddd0;
    --color-border-default: #e0ddd0;
    --color-border-strong: #9b9785;
}
`,bl=`/*
 * Emerald theme — fresh emerald-green brand on default neutrals.
 * Designed for Frula Homes (fsbo-platform real-estate app).
 *
 * Source of truth: fsbo-platform/apps/web/tailwind.config.ts defines a
 * \`brand\` color ramp around #1D9E75. This theme maps that ramp into
 * the design system's semantic brand layer so every <mfp-*> component
 * automatically uses the emerald accent for primary buttons, focus
 * rings, stepper progress, etc.
 *
 * Primary is one step darker than #1D9E75 (hover and emphasis move down
 * with it): white text on #1D9E75 is only 3.4:1, under the 4.5:1 WCAG AA
 * minimum. \`pnpm check-contrast\` guards this.
 *
 * Keeps the default neutral palette — doesn't shift text / background /
 * border colors away from cool gray, just the brand accent.
 */
:root {
    --color-brand-primary: #177e5d;
    --color-brand-primary-hover: #125f46;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #e8f7f1;
    --color-brand-primary-emphasis: #0d4634;
}
`,xl=`/*
 * Forge theme — steel gray on cool metal neutrals.
 * Inspired by The Mandalorian (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #4f5d69;
    --color-brand-primary-hover: #3e4a54;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #eef1f4;
    --color-brand-primary-emphasis: #2c343b;

    /* Neutrals */
    --color-text-default: #1d2328;
    --color-text-muted: #56616b;
    --color-text-inverse: #f7f9fa;
    --color-background-default: #f7f9fa;
    --color-background-subtle: #edf0f3;
    --color-background-muted: #dce1e6;
    --color-border-default: #d6dce2;
    --color-border-strong: #8c97a1;
}
`,Sl=`/*
 * Fulcrum theme — burnt orange with blue brand text, on the default neutrals.
 * Inspired by Ahsoka Tano (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #b34a17;
    --color-brand-primary-hover: #923c12;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #fdeee4;
    --color-brand-primary-emphasis: #6e2c0c;
    --color-text-brand: #1f4e8c;
}
`,Cl=`/*
 * Lion theme — scarlet with gold text on it, on parchment neutrals.
 * Inspired by House Gryffindor (Harry Potter).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #9b1c1c;
    --color-brand-primary-hover: #7a1515;
    --color-brand-primary-fg: #ffe9a8;
    --color-brand-primary-subtle: #fdf0e0;
    --color-brand-primary-emphasis: #740001;
    --color-text-brand: #8a6414;

    /* Neutrals */
    --color-text-default: #2a1d14;
    --color-text-muted: #6b5a48;
    --color-text-inverse: #fffbf3;
    --color-background-default: #fffbf3;
    --color-background-subtle: #f9f1e2;
    --color-background-muted: #ecdfc6;
    --color-border-default: #ecdfc6;
    --color-border-strong: #a98f68;
}
`,wl=`/*
 * Navy theme — navy primary on default neutrals.
 * Designed for melissapula.github.io (personal portfolio).
 *
 * The audit found #1a2744 as the dominant brand color across the portfolio.
 */
:root {
    --color-brand-primary: #1a2744;
    --color-brand-primary-hover: #2c4068;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #eef1f7;
    --color-brand-primary-emphasis: #0f1729;
}
`,Tl=`/*
 * Obsidian theme — black and red: black buttons with red text, red brand
 * text and focus ring, on the default neutrals.
 * Inspired by Darth Vader (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * The hover is a red-tinted black rather than a lighter gray, because
 * red text drops under 4.5:1 on gray.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #1a1a1a;
    --color-brand-primary-hover: #2a1012;
    --color-brand-primary-fg: #ff5c5c;
    --color-brand-primary-subtle: #fbe9e9;
    --color-brand-primary-emphasis: #8f0f1b;
    --color-text-brand: #b0101e;
    --focus-ring-color: #c8102e;
}
`,El=`/*
 * Orange theme — Tailwind orange palette.
 * Designed for garage-sales (matches its existing Tailwind theme).
 *
 * Primary is orange-700, not the app's orange-500: white text on
 * orange-500 is only 2.8:1, under the 4.5:1 WCAG AA minimum. Hover and
 * emphasis move down the ramp with it. \`pnpm check-contrast\` guards this.
 *
 * Keeps the design system's default neutral grays — only brand is themed.
 */
:root {
    --color-brand-primary: #c2410c;
    --color-brand-primary-hover: #9a3412;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #fff7ed;
    --color-brand-primary-emphasis: #7c2d12;
}
`,Dl=`/*
 * Protocol theme — polished gold on brass-tinted neutrals.
 * Inspired by C-3PO (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * The gold is darker than the character so white text on it passes
 * 4.5:1; a brighter gold drops under it.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #8a6a12;
    --color-brand-primary-hover: #6f550e;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #fbf3dc;
    --color-brand-primary-emphasis: #5a4409;

    /* Neutrals */
    --color-text-default: #2a2412;
    --color-text-muted: #665d42;
    --color-text-inverse: #fffdf7;
    --color-background-default: #fffdf7;
    --color-background-subtle: #faf5e8;
    --color-background-muted: #ece2c6;
    --color-border-default: #ece2c6;
    --color-border-strong: #a8996d;
}
`,Ol=`/*
 * Raven theme — deep blue and bronze: blue buttons with bronze text, bronze
 * brand text, on the default cool neutrals.
 * Inspired by House Ravenclaw (Harry Potter).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #1f3a7a;
    --color-brand-primary-hover: #172c5e;
    --color-brand-primary-fg: #e0b57a;
    --color-brand-primary-subtle: #e9eef9;
    --color-brand-primary-emphasis: #0e1a40;
    --color-text-brand: #7f5a22;
}
`,kl=`/*
 * Sand theme — warm-neutral palette with a blue accent.
 * Designed for lessonforge (educational, approachable, slightly warm).
 *
 * Keeps the default blue brand for the accent so it feels familiar,
 * but shifts text/background/border to warm sand tones for a softer
 * overall feel.
 */
:root {
    /* Brand stays blue — same as default — but explicitly listed */
    --color-brand-primary: #2563eb;
    --color-brand-primary-hover: #1d4ed8;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #eff6ff;
    --color-brand-primary-emphasis: #1e40af;

    /* Warm-neutral palette */
    --color-text-default: #1f2937;
    --color-text-muted: #6b6963;
    --color-text-inverse: #fafaf7;

    --color-background-default: #fafaf7;
    --color-background-subtle: #f4f3ef;
    --color-background-muted: #e5e3df;

    --color-border-default: #e5e3df;
    --color-border-strong: #cbd5e1;
}
`,Al=`/*
 * Serpent theme — dark green and silver: green buttons with silver text, on
 * cool silver neutrals.
 * Inspired by House Slytherin (Harry Potter).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #1a5c36;
    --color-brand-primary-hover: #134428;
    --color-brand-primary-fg: #dfe3e6;
    --color-brand-primary-subtle: #e7f3ec;
    --color-brand-primary-emphasis: #0f3320;

    /* Neutrals */
    --color-text-default: #1b1f23;
    --color-text-muted: #545d66;
    --color-text-inverse: #f8f9fa;
    --color-background-default: #f8f9fa;
    --color-background-subtle: #eef0f2;
    --color-background-muted: #dfe3e6;
    --color-border-default: #d9dde1;
    --color-border-strong: #8a939b;
}
`,jl=`/*
 * Sphere theme — amber orange on white, with silver borders.
 * Inspired by BB-8 (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #a8500f;
    --color-brand-primary-hover: #8a410b;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #fff1e5;
    --color-brand-primary-emphasis: #6b3208;

    /* Neutrals */
    --color-background-default: #ffffff;
    --color-background-subtle: #f5f6f7;
    --color-background-muted: #e6e8eb;
    --color-border-default: #e1e4e8;
    --color-border-strong: #a3a9b1;
}
`,Ml=`/*
 * Swamp Sage theme — muted sage green on tan, robe-colored neutrals.
 * Inspired by Yoda (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #4f6b2a;
    --color-brand-primary-hover: #3e5521;
    --color-brand-primary-fg: #ffffff;
    --color-brand-primary-subtle: #eef3e2;
    --color-brand-primary-emphasis: #2f3f18;

    /* Neutrals */
    --color-text-default: #2b2a22;
    --color-text-muted: #645e4f;
    --color-text-inverse: #faf7f0;
    --color-background-default: #faf7f0;
    --color-background-subtle: #f2ece0;
    --color-background-muted: #e2d8c4;
    --color-border-default: #e2d8c4;
    --color-border-strong: #a89a7c;
}
`,Nl=`/*
 * Terracotta theme — earthy cream/brown/gold palette.
 * Designed for MFP Studios (warm artisan/gallery aesthetic).
 *
 * Overrides both brand colors AND the neutral semantic layer so the
 * whole UI reads as warm. Apps that only want the terracotta accent
 * (without shifting backgrounds and text) can copy just the
 * --color-brand-* block.
 *
 * Primary is #a3501f rather than the studio's #c4622a: cream text on
 * #c4622a is only 3.9:1, under the 4.5:1 WCAG AA minimum. Hover and
 * emphasis are darkened so their text stays readable too.
 * \`pnpm check-contrast\` guards this.
 */
:root {
    /* Brand: terracotta accent */
    --color-brand-primary: #a3501f;
    --color-brand-primary-hover: #87421a;
    --color-brand-primary-fg: #fcfaf7;
    --color-brand-primary-subtle: #f5e6d8;
    --color-brand-primary-emphasis: #7a5c12;

    /* Warm neutral palette */
    --color-text-default: #2c2416;
    --color-text-muted: #6b5d4f;
    --color-text-inverse: #fcfaf7;
    --color-text-brand: #8b6914;

    --color-background-default: #fcfaf7;
    --color-background-subtle: #f5f0e8;
    --color-background-muted: #e4d8c4;

    --color-border-default: #e4d8c4;
    --color-border-strong: #a89470;
}
`,Pl=`/*
 * Twin Suns theme — sunset orange and sun yellow: orange buttons with yellow
 * text, on desert-sand neutrals.
 * Inspired by Tatooine (Star Wars).
 * Named for its colors, not its source, so the package ships no one
 * else's trademark.
 *
 * The orange is a shade darker than a true sunset so the yellow text on it
 * passes 4.5:1.
 *
 * \`pnpm check-contrast\` guards the pairs components render.
 */
:root {
    /* Brand */
    --color-brand-primary: #a14a16;
    --color-brand-primary-hover: #8f4215;
    --color-brand-primary-fg: #ffe7a3;
    --color-brand-primary-subtle: #fcefe3;
    --color-brand-primary-emphasis: #6e3310;

    /* Neutrals */
    --color-text-default: #2e2416;
    --color-text-muted: #6c5c43;
    --color-text-inverse: #fdf8ef;
    --color-background-default: #fdf8ef;
    --color-background-subtle: #f7eedd;
    --color-background-muted: #eadcc0;
    --color-border-default: #eadcc0;
    --color-border-strong: #b39d74;
}
`,Fl=`mfp-theme`,Il=`mfp-active-theme`,Ll=[{label:`Brand`,themes:{navy:{label:`Navy`,css:wl},blue:{label:`Blue`,css:vl},emerald:{label:`Emerald`,css:bl},orange:{label:`Orange`,css:El},sand:{label:`Sand`,css:kl},terracotta:{label:`Terracotta`,css:Nl}}},{label:`Character`,themes:{amethyst:{label:`Amethyst`,css:ml},astro:{label:`Astro`,css:hl},badger:{label:`Badger`,css:gl},bandolier:{label:`Bandolier`,css:_l},bounty:{label:`Bounty`,css:yl},forge:{label:`Forge`,css:xl},fulcrum:{label:`Fulcrum`,css:Sl},lion:{label:`Lion`,css:Cl},obsidian:{label:`Obsidian`,css:Tl},protocol:{label:`Protocol`,css:Dl},raven:{label:`Raven`,css:Ol},serpent:{label:`Serpent`,css:Al},sphere:{label:`Sphere`,css:jl},"swamp-sage":{label:`Swamp Sage`,css:Ml},"twin-suns":{label:`Twin Suns`,css:Pl}}}],Rl=Object.assign({},...Ll.map(e=>e.themes)),zl=`navy`,Bl={portfolio:`navy`,warm:`terracotta`,earth:`sand`};function Vl(){let e=localStorage.getItem(Fl);return e&&Bl[e]?Bl[e]:e&&e in Rl?e:zl}function Hl(e){if(!(e in Rl))return;let t=document.getElementById(Il);t||(t=document.createElement(`style`),t.id=Il,document.head.appendChild(t)),t.textContent=Rl[e].css,localStorage.setItem(Fl,e)}function Ul(){Hl(Vl())}var Wl=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},Gl={name:`App`,data(){return{currentYear:new Date().getFullYear(),themeGroups:Ll,activeTheme:Vl(),navLinks:[{to:`/`,label:`Home`},{to:`/about`,label:`About`},{to:`/resume`,label:`Resume`},{to:`/portfolio`,label:`Projects`},{to:`/python`,label:`Python`},{to:`/data`,label:`Data Analysis`}]}},methods:{go(e){this.$route.path!==e&&this.$router.push(e)},onThemeChange(e){let t=e.detail?.value;t&&(Hl(t),this.activeTheme=t)},syncNavHeight(){let e=this.$refs.navBar?.offsetHeight;e&&document.documentElement.style.setProperty(`--site-nav-height`,`${e}px`)},syncFooterHeight(){let e=this.$refs.footer?.offsetHeight;e&&document.documentElement.style.setProperty(`--site-footer-height`,`${e}px`)}},mounted(){this.syncNavHeight(),this.syncFooterHeight(),this._navResizeObserver=new ResizeObserver(()=>this.syncNavHeight()),this._navResizeObserver.observe(this.$refs.navBar),this._footerResizeObserver=new ResizeObserver(()=>this.syncFooterHeight()),this._footerResizeObserver.observe(this.$refs.footer)},beforeUnmount(){this._navResizeObserver?.disconnect(),this._footerResizeObserver?.disconnect()}},Kl={class:`app-shell`},ql={ref:`navBar`,sticky:``,variant:`brand`},Jl=[`active`,`onClick`],Yl={slot:`actions`,class:`navbar-actions`},Xl=[`active`],Zl={class:`theme-group`},Ql=[`value`],$l=[`label`],eu=[`value`],tu={ref:`footer`,variant:`brand`},nu={class:`footer-copy`};function ru(e,t,n,r,i,a){let o=jr(`router-link`),s=jr(`router-view`);return B(),ga(`div`,Kl,[V(`mfp-nav-bar`,ql,[H(o,{slot:`brand`,to:`/`,class:`brand-link`},{default:Mn(()=>[...t[2]||=[Ta(`Melissa Freundschuh-Pula`,-1)]]),_:1}),(B(!0),ga(R,null,Ir(i.navLinks,t=>(B(),ga(`mfp-nav-item`,{key:t.to,active:e.$route.path===t.to,onClick:e=>a.go(t.to)},Ee(t.label),9,Jl))),128)),V(`div`,Yl,[V(`mfp-nav-item`,{active:e.$route.path===`/contact`,onClick:t[0]||=e=>a.go(`/contact`)},`Contact`,8,Xl),V(`label`,Zl,[t[3]||=V(`span`,{class:`theme-label`},`Theme:`,-1),V(`mfp-select`,{class:`theme-switcher`,size:`sm`,"aria-label":`Theme`,value:i.activeTheme,onChange:t[1]||=(...e)=>a.onThemeChange&&a.onThemeChange(...e)},[(B(!0),ga(R,null,Ir(i.themeGroups,e=>(B(),ga(`optgroup`,{key:e.label,label:e.label},[(B(!0),ga(R,null,Ir(e.themes,(e,t)=>(B(),ga(`option`,{key:t,value:t},Ee(e.label),9,eu))),128))],8,$l))),128))],40,Ql)])])],512),H(s,null,{default:Mn(({Component:e})=>[H(ho,{name:`fade`,mode:`out-in`},{default:Mn(()=>[(B(),_a(Zi,null,{fallback:Mn(()=>[...t[4]||=[V(`div`,{class:`route-loading`},[V(`mfp-spinner`,{size:`lg`,label:`Loading page`})],-1)]]),default:Mn(()=>[(B(),_a(Nr(e)))]),_:2},1024))]),_:2},1024)]),_:1}),V(`mfp-footer`,tu,[V(`span`,nu,`© `+Ee(i.currentYear)+` Melissa Freundschuh-Pula`,1),t[5]||=Ea(`<div class="footer-links"><a href="https://github.com/melissapula" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i class="fab fa-github" aria-hidden="true"></i></a><a href="https://www.linkedin.com/in/melissa-freundschuh-pula-833748172" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i class="fab fa-linkedin" aria-hidden="true"></i></a><a href="mailto:melissa_m_24@yahoo.com" aria-label="Email"><i class="fas fa-envelope" aria-hidden="true"></i></a></div>`,1)],512)])}var iu=Wl(Gl,[[`render`,ru]]),au=typeof document<`u`;function ou(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function su(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&ou(e.default)}var Z=Object.assign;function cu(e,t){let n={};for(let r in t){let i=t[r];n[r]=uu(i)?i.map(e):e(i)}return n}var lu=()=>{},uu=Array.isArray;function du(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var fu=/#/g,pu=/&/g,mu=/\//g,hu=/=/g,gu=/\?/g,_u=/\+/g,vu=/%5B/g,yu=/%5D/g,bu=/%5E/g,xu=/%60/g,Su=/%7B/g,Cu=/%7C/g,wu=/%7D/g,Tu=/%20/g;function Eu(e){return e==null?``:encodeURI(``+e).replace(Cu,`|`).replace(vu,`[`).replace(yu,`]`)}function Du(e){return Eu(e).replace(Su,`{`).replace(wu,`}`).replace(bu,`^`)}function Ou(e){return Eu(e).replace(_u,`%2B`).replace(Tu,`+`).replace(fu,`%23`).replace(pu,`%26`).replace(xu,"`").replace(Su,`{`).replace(wu,`}`).replace(bu,`^`)}function ku(e){return Ou(e).replace(hu,`%3D`)}function Au(e){return Eu(e).replace(fu,`%23`).replace(gu,`%3F`)}function ju(e){return Au(e).replace(mu,`%2F`)}function Mu(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}var Nu=/\/$/,Pu=e=>e.replace(Nu,``);function Fu(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r||=t.slice(0,s),o=t.slice(s,t.length)),r=Uu(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:Mu(o)}}function Iu(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function Lu(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function Ru(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&zu(t.matched[r],n.matched[i])&&Bu(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function zu(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function Bu(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!Vu(e[n],t[n]))return!1;return!0}function Vu(e,t){return uu(e)?Hu(e,t):uu(t)?Hu(t,e):e?.valueOf()===t?.valueOf()}function Hu(e,t){return uu(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function Uu(e,t){if(e.startsWith(`/`))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`){if(s===`..`)a>1&&a--;else break}return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}var Wu={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0},Gu=function(e){return e.pop=`pop`,e.push=`push`,e}({}),Ku=function(e){return e.back=`back`,e.forward=`forward`,e.unknown=``,e}({});function qu(e){if(!e){if(au){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^\/]+/,``)}else e=`/`}return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),Pu(e)}var Ju=/^[^#]+#/;function Yu(e,t){return e.replace(Ju,`#`)+t}function Xu(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}var Zu=()=>({left:window.scrollX,top:window.scrollY});function Qu(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=Xu(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}function $u(e,t){return(history.state?history.state.position-t:-1)+e}var ed=new Map;function td(e,t){ed.set(e,t)}function nd(e){let t=ed.get(e);return ed.delete(e),t}function rd(e){return typeof e==`string`||e&&typeof e==`object`}function id(e){return typeof e==`string`||typeof e==`symbol`}var Q=function(e){return e[e.MATCHER_NOT_FOUND=1]=`MATCHER_NOT_FOUND`,e[e.NAVIGATION_GUARD_REDIRECT=2]=`NAVIGATION_GUARD_REDIRECT`,e[e.NAVIGATION_ABORTED=4]=`NAVIGATION_ABORTED`,e[e.NAVIGATION_CANCELLED=8]=`NAVIGATION_CANCELLED`,e[e.NAVIGATION_DUPLICATED=16]=`NAVIGATION_DUPLICATED`,e}({}),ad=Symbol(``);Q.MATCHER_NOT_FOUND,Q.NAVIGATION_GUARD_REDIRECT,Q.NAVIGATION_ABORTED,Q.NAVIGATION_CANCELLED,Q.NAVIGATION_DUPLICATED;function od(e,t){return Z(Error(),{type:e,[ad]:!0},t)}function sd(e,t){return e instanceof Error&&ad in e&&(t==null||!!(e.type&t))}function cd(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(_u,` `),i=r.indexOf(`=`),a=Mu(i<0?r:r.slice(0,i)),o=i<0?null:Mu(r.slice(i+1));if(a in t){let e=t[a];uu(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function ld(e){let t=``;for(let n in e){let r=e[n];if(n=ku(n),r==null){r!==void 0&&(t+=(t.length?`&`:``)+n);continue}(uu(r)?r.map(e=>e&&Ou(e)):[r&&Ou(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function ud(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=uu(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}var dd=Symbol(``),fd=Symbol(``),pd=Symbol(``),md=Symbol(``),hd=Symbol(``);function gd(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function _d(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(od(Q.NAVIGATION_ABORTED,{from:n,to:t})):e instanceof Error?c(e):rd(e)?c(od(Q.NAVIGATION_GUARD_REDIRECT,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function vd(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(t===`beforeRouteEnter`||o.instances[e]){if(ou(s)){let c=(s.__vccOpts||s)[t];c&&a.push(_d(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=su(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=(s.__vccOpts||s)[t];return c&&_d(c,n,r,o,e,i)()}))}}}return a}function yd(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>zu(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>zu(e,s))||i.push(s))}return[n,r,i]}var bd=()=>location.protocol+`//`+location.host;function xd(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),Lu(n,``)}return Lu(n,e)+r+i}function Sd(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=xd(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:Gu.pop,direction:u?u>0?Ku.forward:Ku.back:Ku.unknown})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){if(document.visibilityState===`hidden`){let{history:e}=window;if(!e.state)return;e.replaceState(Z({},e.state,{scroll:Zu()}),``)}}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,u),document.removeEventListener(`visibilitychange`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,u),document.addEventListener(`visibilitychange`,u),{pauseListeners:c,listen:l,destroy:d}}function Cd(e,t,n,r=!1,i=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:i?Zu():null}}function wd(e){let{history:t,location:n}=window,r={value:xd(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:bd()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){a(e,Z({},t.state,Cd(i.value.back,e,i.value.forward,!0),n,{position:i.value.position}),!0),r.value=e}function s(e,n){let o=Z({},i.value,t.state,{forward:e,scroll:Zu()});a(o.current,o,!0),a(e,Z({},Cd(r.value,e,null),{position:o.position+1},n),!1),r.value=e}return{location:r,state:i,push:s,replace:o}}function Td(e){e=qu(e);let t=wd(e),n=Sd(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=Z({location:``,base:e,go:r,createHref:Yu.bind(null,e)},t,n);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>t.state.value}),i}function Ed(e){return e=location.host?e||location.pathname+location.search:``,e.includes(`#`)||(e+=`#`),Td(e)}var Dd=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.Group=2]=`Group`,e}({}),$=function(e){return e[e.Static=0]=`Static`,e[e.Param=1]=`Param`,e[e.ParamRegExp=2]=`ParamRegExp`,e[e.ParamRegExpEnd=3]=`ParamRegExpEnd`,e[e.EscapeNext=4]=`EscapeNext`,e}($||{}),Od={type:Dd.Static,value:``},kd=/[a-zA-Z0-9_]/;function Ad(e){if(!e)return[[]];if(e===`/`)return[[Od]];if(!e.startsWith(`/`))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=$.Static,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){l&&=(n===$.Static?a.push({type:Dd.Static,value:l}):n===$.Param||n===$.ParamRegExp||n===$.ParamRegExpEnd?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:Dd.Param,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),``)}function f(){l+=c}for(;s<e.length;){if(c=e[s++],c===`\\`&&n!==$.ParamRegExp){r=n,n=$.EscapeNext;continue}switch(n){case $.Static:c===`/`?(l&&d(),o()):c===`:`?(d(),n=$.Param):f();break;case $.EscapeNext:f(),n=r;break;case $.Param:c===`(`?n=$.ParamRegExp:kd.test(c)?f():(d(),n=$.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case $.ParamRegExp:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=$.ParamRegExpEnd:u+=c;break;case $.ParamRegExpEnd:d(),n=$.Static,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`)}}return n===$.ParamRegExp&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}var jd=`[^/]+?`,Md={sensitive:!1,strict:!1,start:!0,end:!0},Nd=function(e){return e[e._multiplier=10]=`_multiplier`,e[e.Root=90]=`Root`,e[e.Segment=40]=`Segment`,e[e.SubSegment=30]=`SubSegment`,e[e.Static=40]=`Static`,e[e.Dynamic=20]=`Dynamic`,e[e.BonusCustomRegExp=10]=`BonusCustomRegExp`,e[e.BonusWildcard=-50]=`BonusWildcard`,e[e.BonusRepeatable=-20]=`BonusRepeatable`,e[e.BonusOptional=-8]=`BonusOptional`,e[e.BonusStrict=.7000000000000001]=`BonusStrict`,e[e.BonusCaseSensitive=.25]=`BonusCaseSensitive`,e}(Nd||{}),Pd=/[.+*?^${}()[\]/\\]/g;function Fd(e,t){let n=Z({},Md,t),r=[],i=n.start?`^`:``,a=[];for(let t of e){let e=t.length?[]:[Nd.Root];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let o=t[r],s=Nd.Segment+(n.sensitive?Nd.BonusCaseSensitive:0);if(o.type===Dd.Static)r||(i+=`/`),i+=o.value.replace(Pd,`\\$&`),s+=Nd.Static;else if(o.type===Dd.Param){let{value:e,repeatable:n,optional:c,regexp:l}=o;a.push({name:e,repeatable:n,optional:c});let u=l||jd;if(u!==jd){s+=Nd.BonusCustomRegExp;try{`${u}`}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${u}): `+t.message)}}let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;r||(d=c&&t.length<2?`(?:/${d})`:`/`+d),c&&(d+=`?`),i+=d,s+=Nd.Dynamic,c&&(s+=Nd.BonusOptional),n&&(s+=Nd.BonusRepeatable),u===`.*`&&(s+=Nd.BonusWildcard)}e.push(s)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=Nd.BonusStrict}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let o=new RegExp(i,n.sensitive?``:`i`);function s(e){let t=e.match(o),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function c(t){let n=``,r=!1;for(let i of e){(!r||!n.endsWith(`/`))&&(n+=`/`),r=!1;for(let e of i)if(e.type===Dd.Static)n+=e.value;else if(e.type===Dd.Param){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(uu(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=uu(c)?c.join(`/`):c;if(!l){if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`)}n+=l}}return n||`/`}return{re:o,score:r,keys:a,parse:s,stringify:c}}function Id(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===Nd.Static+Nd.Segment?-1:1:e.length>t.length?t.length===1&&t[0]===Nd.Static+Nd.Segment?1:-1:0}function Ld(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=Id(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(Rd(r))return 1;if(Rd(i))return-1}return i.length-r.length}function Rd(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}var zd={strict:!1,end:!0,sensitive:!1};function Bd(e,t,n){let r=Z(Fd(Ad(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function Vd(e,t){let n=[],r=new Map;t=du(zd,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=Ud(e);s.aliasOf=r&&r.record;let l=du(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(Ud(Z({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&u[0]!==`/`){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=Bd(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!Gd(d)&&o(e.name)),Yd(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:lu}function o(e){if(id(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o))}}function s(){return n}function c(e){let t=qd(e,n);n.splice(t,0,e),e.record.name&&!Gd(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw od(Q.MATCHER_NOT_FOUND,{location:e});s=i.record.name,a=Z(Hd(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&Hd(e.params,i.keys.map(e=>e.name))),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name);else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw od(Q.MATCHER_NOT_FOUND,{location:e,currentLocation:t});s=i.record.name,a=Z({},t.params,e.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:Kd(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function Hd(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function Ud(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:Wd(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function Wd(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function Gd(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function Kd(e){return e.reduce((e,t)=>Z(e,t.meta),{})}function qd(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;Ld(e,t[i])<0?r=i:n=i+1}let i=Jd(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function Jd(e){let t=e;for(;t=t.parent;)if(Yd(t)&&Ld(e,t)===0)return t}function Yd({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function Xd(e){let t=In(pd),n=In(md),r=Qa(()=>{let n=$t(e.to);return t.resolve(n)}),i=Qa(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(zu.bind(null,i));if(o>-1)return o;let s=tf(e[t-2]);return t>1&&tf(i)===s&&a[a.length-1].path!==s?a.findIndex(zu.bind(null,e[t-2])):o}),a=Qa(()=>i.value>-1&&ef(n.params,r.value.params)),o=Qa(()=>i.value>-1&&i.value===n.matched.length-1&&Bu(n.params,r.value.params));function s(n={}){if($d(n)){let n=t[$t(e.replace)?`replace`:`push`]($t(e.to)).catch(lu);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>n),n}return Promise.resolve()}return{route:r,href:Qa(()=>r.value.href),isActive:a,isExactActive:o,navigate:s}}function Zd(e){return e.length===1?e[0]:e}var Qd=or({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:Xd,setup(e,{slots:t}){let n=Rt(Xd(e)),{options:r}=In(pd),i=Qa(()=>({[nf(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[nf(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&Zd(t.default(n));return e.custom?r:$a(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}});function $d(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&(e.button===void 0||e.button===0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function ef(e,t){for(let n in t){let r=t[n],i=e[n];if(typeof r==`string`){if(r!==i)return!1}else if(!uu(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}return!0}function tf(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}var nf=(e,t,n)=>e??t??n,rf=or({name:`RouterView`,inheritAttrs:!1,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let r=In(hd),i=Qa(()=>e.route||r.value),a=In(fd,0),o=Qa(()=>{let e=$t(a),{matched:t}=i.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),s=Qa(()=>i.value.matched[o.value]);Fn(fd,Qa(()=>o.value+1)),Fn(dd,s),Fn(hd,i);let c=Yt();return zn(()=>[c.value,s.value,e.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),e&&t&&(!i||!zu(t,i)||!r)&&(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),()=>{let r=i.value,a=e.name,o=s.value,l=o&&o.components[a];if(!l)return af(n.default,{Component:l,route:r});let u=o.props[a],d=$a(l,Z({},u?u===!0?r.params:typeof u==`function`?u(r):u:null,t,{onVnodeUnmounted:e=>{e.component.isUnmounted&&(o.instances[a]=null)},ref:c}));return af(n.default,{Component:d,route:r})||d}}});function af(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var of=rf;function sf(e){let t=Vd(e.routes,e),n=e.parseQuery||cd,r=e.stringifyQuery||ld,i=e.history,a=gd(),o=gd(),s=gd(),c=Xt(Wu),l=Wu;au&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let u=cu.bind(null,e=>``+e),d=cu.bind(null,ju),f=cu.bind(null,Mu);function p(e,n){let r,i;return id(e)?(r=t.getRecordMatcher(e),i=n):i=e,t.addRoute(i,r)}function m(e){let n=t.getRecordMatcher(e);n&&t.removeRoute(n)}function h(){return t.getRoutes().map(e=>e.record)}function g(e){return!!t.getRecordMatcher(e)}function _(e,a){if(a=Z({},a||c.value),typeof e==`string`){let r=Fu(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return Z(r,o,{params:f(o.params),hash:Mu(r.hash),redirectedFrom:void 0,href:s})}let o;if(e.path!=null)o=Z({},e,{path:Fu(n,e.path,a.path).path});else{let t=Z({},e.params);for(let e in t)t[e]??delete t[e];o=Z({},e,{params:d(t)}),a.params=d(a.params)}let s=t.resolve(o,a),l=e.hash||``;s.params=u(f(s.params));let p=Iu(r,Z({},e,{hash:Du(l),path:s.path})),m=i.createHref(p);return Z({fullPath:p,hash:l,query:r===ld?ud(e.query):e.query||{}},s,{redirectedFrom:void 0,href:m})}function v(e){return typeof e==`string`?Fu(n,e,c.value.path):Z({},e)}function y(e,t){if(l!==e)return od(Q.NAVIGATION_CANCELLED,{from:t,to:e})}function b(e){return C(e)}function x(e){return b(Z(v(e),{replace:!0}))}function S(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=v(i):{path:i},i.params={}),Z({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function C(e,t){let n=l=_(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,u=S(n,i);if(u)return C(Z(v(u),{state:typeof u==`object`?Z({},a,u.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&Ru(r,i,n)&&(f=od(Q.NAVIGATION_DUPLICATED,{to:d,from:i}),ce(i,i,!0,!1)),(f?Promise.resolve(f):te(d,i)).catch(e=>sd(e)?sd(e,Q.NAVIGATION_GUARD_REDIRECT)?e:se(e):oe(e,d,i)).then(e=>{if(e){if(sd(e,Q.NAVIGATION_GUARD_REDIRECT))return C(Z({replace:s},v(e.to),{state:typeof e.to==`object`?Z({},a,e.to.state):a,force:o}),t||d)}else e=T(d,i,!0,s,a);return ne(d,i,e),e})}function w(e,t){let n=y(e,t);return n?Promise.reject(n):Promise.resolve()}function ee(e){let t=de.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function te(e,t){let n,[r,i,s]=yd(e,t);n=vd(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(_d(r,e,t))});let c=w.bind(null,e,t);return n.push(c),pe(n).then(()=>{n=[];for(let r of a.list())n.push(_d(r,e,t));return n.push(c),pe(n)}).then(()=>{n=vd(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(_d(r,e,t))});return n.push(c),pe(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter){if(uu(r.beforeEnter))for(let i of r.beforeEnter)n.push(_d(i,e,t));else n.push(_d(r.beforeEnter,e,t))}return n.push(c),pe(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=vd(s,`beforeRouteEnter`,e,t,ee),n.push(c),pe(n))).then(()=>{n=[];for(let r of o.list())n.push(_d(r,e,t));return n.push(c),pe(n)}).catch(e=>sd(e,Q.NAVIGATION_CANCELLED)?e:Promise.reject(e))}function ne(e,t,n){s.list().forEach(r=>ee(()=>r(e,t,n)))}function T(e,t,n,r,a){let o=y(e,t);if(o)return o;let s=t===Wu,l=au?history.state:{};n&&(r||s?i.replace(e.fullPath,Z({scroll:s&&l&&l.scroll},a)):i.push(e.fullPath,a)),c.value=e,ce(e,t,n,s),se()}let re;function E(){re||=i.listen((e,t,n)=>{if(!fe.listening)return;let r=_(e),a=S(r,fe.currentRoute.value);if(a){C(Z(a,{replace:!0,force:!0}),r).catch(lu);return}l=r;let o=c.value;au&&td($u(o.fullPath,n.delta),Zu()),te(r,o).catch(e=>sd(e,Q.NAVIGATION_ABORTED|Q.NAVIGATION_CANCELLED)?e:sd(e,Q.NAVIGATION_GUARD_REDIRECT)?(C(Z(v(e.to),{force:!0}),r).then(e=>{sd(e,Q.NAVIGATION_ABORTED|Q.NAVIGATION_DUPLICATED)&&!n.delta&&n.type===Gu.pop&&i.go(-1,!1)}).catch(lu),Promise.reject()):(n.delta&&i.go(-n.delta,!1),oe(e,r,o))).then(e=>{e||=T(r,o,!1),e&&(n.delta&&!sd(e,Q.NAVIGATION_CANCELLED)?i.go(-n.delta,!1):n.type===Gu.pop&&sd(e,Q.NAVIGATION_ABORTED|Q.NAVIGATION_DUPLICATED)&&i.go(-1,!1)),ne(r,o,e)}).catch(lu)})}let ie=gd(),ae=gd(),D;function oe(e,t,n){se(e);let r=ae.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function O(){return D&&c.value!==Wu?Promise.resolve():new Promise((e,t)=>{ie.add([e,t])})}function se(e){return D||(D=!e,E(),ie.list().forEach(([t,n])=>e?n(e):t()),ie.reset()),e}function ce(t,n,r,i){let{scrollBehavior:a}=e;if(!au||!a)return Promise.resolve();let o=!r&&nd($u(t.fullPath,0))||(i||!r)&&history.state&&history.state.scroll||null;return xn().then(()=>a(t,n,o)).then(e=>e&&Qu(e)).catch(e=>oe(e,t,n))}let le=e=>i.go(e),ue,de=new Set,fe={currentRoute:c,listening:!0,addRoute:p,removeRoute:m,clearRoutes:t.clearRoutes,hasRoute:g,getRoutes:h,resolve:_,options:e,push:b,replace:x,go:le,back:()=>le(-1),forward:()=>le(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:ae.add,isReady:O,install(e){e.component(`RouterLink`,Qd),e.component(`RouterView`,of),e.config.globalProperties.$router=fe,Object.defineProperty(e.config.globalProperties,"$route",{enumerable:!0,get:()=>$t(c)}),au&&!ue&&c.value===Wu&&(ue=!0,b(i.location).catch(e=>{}));let t={};for(let e in Wu)Object.defineProperty(t,e,{get:()=>c.value[e],enumerable:!0});e.provide(pd,fe),e.provide(md,zt(t)),e.provide(hd,c);let n=e.unmount;de.add(e),e.unmount=function(){de.delete(e),de.size<1&&(l=Wu,re&&re(),re=null,c.value=Wu,ue=!1,D=!1),n()}}};function pe(e){return e.reduce((e,t)=>e.then(()=>ee(t)),Promise.resolve())}return fe}var cf=`/assets/Family-TJUrK4ZO.jpeg`,lf={name:`Home`},uf={size:`xl`,class:`home-page`},df={class:`hero-grid`},ff={class:`hero-text`},pf={class:`mt-lg hero-actions`},mf=[`onClick`],hf=[`onClick`],gf=[`onClick`];function _f(e,t,n,r,i,a){let o=jr(`router-link`);return B(),ga(`mfp-container`,uf,[V(`div`,df,[t[3]||=V(`div`,{class:`hero-image text-center`},[V(`img`,{src:cf,class:`img-fluid rounded shadow`,style:{"max-height":`calc(100vh - 120px - var(--site-footer-height, 64px))`,"object-fit":`contain`},alt:`Melissa with her wife and four kids`})],-1),V(`div`,ff,[t[0]||=V(`h1`,{class:`hero-name`},`Melissa Freundschuh-Pula`,-1),t[1]||=V(`h4`,{class:`hero-title mt-sm`},`Full-Stack Software Engineer`,-1),t[2]||=V(`p`,{class:`hero-intro mt-md`,style:{color:`#2c3e50`}},` Six-plus years building enterprise web apps, plus live products I ship on my own. Wife, mom of four, Marine Corps veteran, and a believer that the best software is shipped, not just shipped on paper. `,-1),V(`div`,pf,[H(o,{to:`/portfolio`,custom:``},{default:Mn(({navigate:e})=>[V(`mfp-button`,{variant:`primary`,onClick:e},`See Projects`,8,mf)]),_:1}),H(o,{to:`/resume`,custom:``},{default:Mn(({navigate:e})=>[V(`mfp-button`,{variant:`secondary`,onClick:e},`Resume`,8,hf)]),_:1}),H(o,{to:`/contact`,custom:``},{default:Mn(({navigate:e})=>[V(`mfp-button`,{variant:`secondary`,onClick:e},`Get In Touch`,8,gf)]),_:1})])])])])}var vf=Wl(lf,[[`render`,_f],[`__scopeId`,`data-v-ef79255b`]]),yf=`modulepreload`,bf=function(e){return`/`+e},xf={},Sf=function(e){return e.pathname.endsWith(`.css`)},Cf=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=bf(t,n);let r=s(t);if(r.href in xf)return;xf[r.href]=!0;let i=Sf(r);if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:yf,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),i)return new Promise((e,t)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>t(Error(`Unable to preload CSS for ${r}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},wf=[{path:`/`,name:`Home`,component:vf,meta:{title:`Home`}},{path:`/about`,name:`About`,component:()=>Cf(()=>import(`./about-CTUgtDel.js`),__vite__mapDeps([0,1])),meta:{title:`About`}},{path:`/resume`,name:`Resume`,component:()=>Cf(()=>import(`./resume-CxteCjHV.js`),__vite__mapDeps([2,3])),meta:{title:`Resume`}},{path:`/portfolio`,name:`Portfolio`,component:()=>Cf(()=>import(`./portfolio-Dbb9W1vg.js`),__vite__mapDeps([4,5,6,7])),meta:{title:`Projects`}},{path:`/python`,name:`PythonCode`,component:()=>Cf(()=>import(`./pythonCode-D6Q4UAo4.js`),__vite__mapDeps([8,9,10,5,6,11])),meta:{title:`Python`}},{path:`/data`,name:`DataAnalysis`,component:()=>Cf(()=>import(`./dataAnalysis-BoPnENs0.js`),__vite__mapDeps([12,9,10,5,6,13])),meta:{title:`Data Analysis`}},{path:`/contact`,name:`Contact`,component:()=>Cf(()=>import(`./contact-BdKJ_etY.js`),__vite__mapDeps([14,15])),meta:{title:`Contact`}},{path:`/:pathMatch(.*)*`,name:`NotFound`,component:()=>Cf(()=>import(`./notFound-BJ6TC-MT.js`),__vite__mapDeps([16,17])),meta:{title:`Page Not Found`}}],Tf=`Melissa Freundschuh-Pula`,Ef=sf({history:Ed(),routes:wf,scrollBehavior(e,t,n){return n??{top:0}}});Ef.afterEach(e=>{let t=e.meta?.title;document.title=t?`${t} | ${Tf}`:Tf});var Df=(e,t={})=>new Promise((n,r)=>{if(typeof document>`u`)return;let i=document.head||document.getElementsByTagName(`head`)[0],a=document.createElement(`script`);if(a.async=!0,a.src=e,a.defer=t.defer,t.preconnectOrigin){let e=document.createElement(`link`);e.href=t.preconnectOrigin,e.rel=`preconnect`,i.appendChild(e)}i.appendChild(a),a.onload=n,a.onerror=r}),Of=e=>typeof e==`function`,kf=e=>e&&typeof e==`object`&&!Array.isArray(e),Af=(e,...t)=>{if(!t.length)return e;let n=t.shift();if(kf(e)&&kf(n)){for(let t in n)kf(n[t])?(e[t]||Object.assign(e,{[t]:{}}),Af(e[t],n[t])):Object.assign(e,{[t]:n[t]});return Af(e,...t)}},jf=()=>typeof window<`u`&&typeof document<`u`,Mf=(e={})=>(e.app_name,e.screen_name,e);function Nf(e=``,t=``){let n=e.split(`/`),r=t.split(`/`);return n[0]===``&&t[t.length-1]===`/`&&n.shift(),r.join(`/`)+n.join(`/`)}var Pf=()=>({bootstrap:!0,onReady:null,onError:null,onBeforeTrack:null,onAfterTrack:null,pageTrackerTemplate:null,customResourceURL:`https://www.googletagmanager.com/gtag/js`,customPreconnectOrigin:`https://www.googletagmanager.com`,deferScriptLoad:!1,pageTrackerExcludedRoutes:[],pageTrackerEnabled:!0,enabled:!0,disableScriptLoad:!1,pageTrackerScreenviewEnabled:!1,appName:null,pageTrackerUseFullPath:!1,pageTrackerPrependBase:!0,pageTrackerSkipSamePath:!0,globalDataLayerName:`dataLayer`,globalObjectName:`gtag`,defaultGroupName:`default`,includes:null,config:{id:null,params:{send_page_view:!1}}}),Ff={},If=(e={})=>{Ff=Af(Pf(),e)},Lf=()=>Ff,Rf=(...e)=>{let{globalObjectName:t}=Lf();!jf()||typeof window[t]>`u`||window[t](...e)},zf=(...e)=>{let{config:t,includes:n}=Lf();if(Rf(`config`,t.id,...e),Array.isArray(n))for(let t of n)Rf(`config`,t.id,...e)},Bf=(e,t)=>{jf()&&(window[`ga-disable-${e}`]=t)},Vf=(e=!0)=>{let{config:t,includes:n}=Lf();if(Bf(t.id,e),Array.isArray(n))for(let t of n)Bf(t.id,e)},Hf=()=>{Vf(!0)},Uf=()=>{Vf(!1)},Wf=(e,t={})=>{let{includes:n,defaultGroupName:r}=Lf();t.send_to==null&&Array.isArray(n)&&n.length&&(t.send_to=n.map(e=>e.id).concat(r)),Rf(`event`,e,t)},Gf,Kf=e=>{Gf=e},qf=()=>Gf,Jf=e=>{if(!jf())return;let t;if(typeof e==`string`)t={page_path:e};else if(e.path||e.fullPath){let{pageTrackerUseFullPath:n,pageTrackerPrependBase:r}=Lf(),i=qf()?.options.base,a=n?e.fullPath:e.path;t={...e.name&&{page_title:e.name},page_path:r?Nf(a,i):a}}else t=e;t.page_location??(t.page_location=window.location.href),t.send_page_view??(t.send_page_view=!0),Wf(`page_view`,t)},Yf=e=>{let{appName:t}=Lf();if(!e)return;let n;n=typeof e==`string`?{screen_name:e}:e,n.app_name=n.app_name||t,Wf(`screen_view`,n)},Xf=Object.freeze(Object.defineProperty({__proto__:null,config:zf,customMap:e=>{zf({custom_map:e})},event:Wf,exception:(...e)=>{Wf(`exception`,...e)},linker:e=>{zf(`linker`,e)},optIn:Uf,optOut:Hf,pageview:Jf,purchase:e=>{Wf(`purchase`,e)},query:Rf,refund:(...e)=>{Wf(`refund`,...e)},screenview:Yf,set:(...e)=>{Rf(`set`,...e)},time:e=>{Wf(`timing_complete`,e)}},Symbol.toStringTag,{value:`Module`})),Zf=e=>{e.config.globalProperties.$gtag=Xf},Qf=e=>({send_page_view:!1,...e}),$f=()=>{let{config:e,includes:t}=Lf();if(Rf(`config`,e.id,Qf(e.params)),Array.isArray(t))for(let e of t)Rf(`config`,e.id,Qf(e.params))},ep=(e={},t={})=>{let{appName:n,pageTrackerTemplate:r,pageTrackerScreenviewEnabled:i,pageTrackerSkipSamePath:a}=Lf();if(a&&e.path===t.path)return;let o=e;if(Of(r)?o=r(e,t):i&&(o=Mf({app_name:n,screen_name:e.name})),i){Yf(o);return}Jf(o)},tp=e=>{let{pageTrackerExcludedRoutes:t}=Lf();return t.includes(e.path)||t.includes(e.name)},np=()=>{let{onBeforeTrack:e,onAfterTrack:t}=Lf(),n=qf();n.isReady().then(()=>{xn().then(()=>{let{currentRoute:e}=n;$f(),!tp(e.value)&&ep(e.value)}),n.afterEach((n,r)=>{xn().then(()=>{tp(n)||(Of(e)&&e(n,r),ep(n,r),Of(t)&&t(n,r))})})})},rp=()=>{if(!jf())return;let{enabled:e,globalObjectName:t,globalDataLayerName:n}=Lf();return window[t]??(window[n]=window[n]||[],window[t]=function(){window[n].push(arguments)}),window[t](`js`,new Date),e||Hf(),window[t]},ip=()=>{let{onReady:e,onError:t,globalObjectName:n,globalDataLayerName:r,config:i,customResourceURL:a,customPreconnectOrigin:o,deferScriptLoad:s,pageTrackerEnabled:c,disableScriptLoad:l}=Lf(),u=!!(c&&qf());if(rp(),u?np():$f(),!l)return Df(`${a}?id=${i.id}&l=${r}`,{preconnectOrigin:o,defer:s}).then(()=>{e&&e(window[n])}).catch(e=>(t&&t(e),e))},ap=(e,t,n)=>{Zf(e),If(t),Kf(n),Lf().bootstrap&&ip()};Ul();var op=ps(iu);op.use(Ef),op.use(ap,{config:{id:`G-ZP2LCLVZ2X`,params:{send_page_view:!1}}},Ef),op.mount(`#app`);export{Ee as C,ge as S,jr as _,V as a,Nn as b,ga as c,H as d,wr as f,Lr as g,Ir as h,R as i,Ea as l,B as m,No as n,_a as o,xr as p,ls as r,Da as s,Wl as t,Ta as u,Nr as v,Yt as x,Mn as y};