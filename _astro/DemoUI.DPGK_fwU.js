import{r as d}from"./index.DLkBFFtG.js";/* empty css                       */var j={exports:{}},y={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $;function W(){if($)return y;$=1;var t=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function r(a,o,n){var h=null;if(n!==void 0&&(h=""+n),o.key!==void 0&&(h=""+o.key),"key"in o){n={};for(var u in o)u!=="key"&&(n[u]=o[u])}else n=o;return o=n.ref,{$$typeof:t,type:a,key:h,ref:o!==void 0?o:null,props:n}}return y.Fragment=s,y.jsx=r,y.jsxs=r,y}var A;function B(){return A||(A=1,j.exports=W()),j.exports}var e=B();/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),F=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(s,r,a)=>a?a.toUpperCase():r.toLowerCase()),L=t=>{const s=F(t);return s.charAt(0).toUpperCase()+s.slice(1)},S=(...t)=>t.filter((s,r,a)=>!!s&&s.trim()!==""&&a.indexOf(s)===r).join(" ").trim(),H=t=>{for(const s in t)if(s.startsWith("aria-")||s==="role"||s==="title")return!0};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var U={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=d.forwardRef(({color:t="currentColor",size:s=24,strokeWidth:r=2,absoluteStrokeWidth:a,className:o="",children:n,iconNode:h,...u},v)=>d.createElement("svg",{ref:v,...U,width:s,height:s,stroke:t,strokeWidth:a?Number(r)*24/Number(s):r,className:S("lucide",o),...!n&&!H(u)&&{"aria-hidden":"true"},...u},[...h.map(([i,m])=>d.createElement(i,m)),...Array.isArray(n)?n:[n]]));/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=(t,s)=>{const r=d.forwardRef(({className:a,...o},n)=>d.createElement(Y,{ref:n,iconNode:s,className:S(`lucide-${D(L(t))}`,`lucide-${t}`,a),...o}));return r.displayName=L(t),r};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],G=x("check",Z);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],V=x("chevron-left",O);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],X=x("chevron-right",Q);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],ee=x("maximize-2",K);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],se=x("minimize-2",te);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],re=x("pause",ne);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],ae=x("play",oe);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],ce=x("rotate-ccw",ie),le=4800;function he(t){const[s,r]=d.useState(0),[a,o]=d.useState(!1),n=d.useCallback(()=>o(!1),[]),h=d.useCallback(v=>{n(),r(Math.min(t-1,Math.max(0,v)))},[n,t]);function u(){if(a){n();return}s>=t-1&&r(0),o(!0)}return d.useEffect(()=>{if(!a)return;if(s>=t-1){n();return}const v=window.setTimeout(()=>r(m=>Math.min(t-1,m+1)),le),i=()=>{document.hidden&&n()};return document.addEventListener("visibilitychange",i),()=>{window.clearTimeout(v),document.removeEventListener("visibilitychange",i)}},[a,s,t,n]),{step:s,playing:a,pause:n,seek:h,toggle:u}}function me({items:t,value:s,onChange:r,label:a}){return e.jsx("div",{role:"group","aria-label":a,className:"choices",children:t.map((o,n)=>e.jsx("button",{type:"button","aria-pressed":n===s,onClick:()=>r(n),children:o},o))})}function pe({kind:t,player:s,labels:r,captions:a,status:o,tools:n,children:h,aside:u,onReset:v}){const{step:i,seek:m,pause:k,toggle:T,playing:w}=s,[p,C]=d.useState(!1),[g,q]=d.useState(0),N=i===r.length-1,P=w?"暂停":N?"重播":"播放";function z(){m(0),v?.(),q(c=>c+1)}d.useEffect(()=>{if(!p)return;const c=document.querySelector(".workbench"),l=document.body.style.overflow;document.body.style.overflow="hidden";const J=document.activeElement,_=f=>{if(f.key==="Escape"&&(C(!1),k()),f.key!=="Tab")return;const E=Array.from(c.querySelectorAll('button:not(:disabled), select, summary, [tabindex="0"], a[href]')).filter(I=>I.getClientRects().length),R=E.at(0),M=E.at(-1);f.shiftKey&&document.activeElement===R&&(f.preventDefault(),M?.focus()),!f.shiftKey&&document.activeElement===M&&(f.preventDefault(),R?.focus())};return document.addEventListener("keydown",_),()=>{document.body.style.overflow=l,document.removeEventListener("keydown",_),J?.focus({preventScroll:!0})}},[p,k]);const b=c=>String(c+1).padStart(2,"0");return e.jsxs("div",{className:"workbench wb-"+t+(p?" enlarged":""),role:p?"dialog":"region","aria-modal":p||void 0,"aria-label":"交互工作台",onClickCapture:c=>{c.target.closest("summary,select,.choices,.wb-main button,.wb-aside button")&&k()},children:[e.jsxs("div",{className:"wb-tools",children:[n,e.jsxs("span",{className:"wb-mode",children:[e.jsx("i",{}),o]})]}),e.jsxs("div",{className:"wb-controls",children:[e.jsxs("button",{type:"button",className:"wb-play",onClick:T,children:[w?e.jsx(re,{size:14,fill:"currentColor"}):e.jsx(ae,{size:14,fill:"currentColor"}),P]}),e.jsx("button",{type:"button",onClick:()=>m(i-1),disabled:i===0,"aria-label":"上一步",title:"上一步",children:e.jsx(V,{})}),e.jsxs("div",{className:"wb-count",children:[e.jsx("strong",{children:b(i)})," / ",b(r.length-1)]}),e.jsx("button",{type:"button",onClick:()=>m(i+1),disabled:N,"aria-label":"下一步",title:"下一步",children:e.jsx(X,{})}),e.jsx("div",{className:"wb-ticks","aria-hidden":"true",children:r.map((c,l)=>e.jsx("i",{className:l<=i?"current":""},l))}),e.jsxs("button",{type:"button",className:"wb-reset",onClick:z,"aria-label":"重新开始",title:"重新开始",children:[e.jsx(ce,{}),e.jsx("span",{children:"重置"})]}),e.jsx("button",{type:"button",title:p?"退出专注模式":"专注模式","aria-label":p?"退出专注模式":"专注模式",onClick:()=>C(!p),children:p?e.jsx(se,{}):e.jsx(ee,{})})]}),e.jsxs("div",{className:"wb-grid",children:[e.jsxs("div",{className:"wb-rail",children:[e.jsx("div",{className:"wb-label",children:"执行步骤"}),e.jsx("div",{role:"group","aria-label":"演示步骤",className:"steps",children:r.map((c,l)=>e.jsxs("button",{type:"button","aria-current":l===i?"step":void 0,onClick:()=>m(l),children:[e.jsx("span",{children:l<i?e.jsx(G,{size:14}):b(l)}),e.jsxs("div",{children:[c,a?.[l]&&e.jsx("small",{children:a[l]})]})]},l))}),e.jsx("select",{value:i,"aria-label":"跳转步骤",onChange:c=>m(Number(c.target.value)),children:r.map((c,l)=>e.jsxs("option",{value:l,children:[b(l),"　",c]},c))})]}),e.jsxs("div",{className:"sr-only","aria-live":"polite",children:["第 ",i+1," 步，",r[i]]}),e.jsx("div",{className:"wb-main",children:h},"m"+g),e.jsx("div",{className:"wb-aside",children:u},"a"+g)]})]})}export{me as C,pe as W,G as a,x as c,e as j,he as u};
