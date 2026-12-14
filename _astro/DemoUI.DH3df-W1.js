import{r as a}from"./index.DLkBFFtG.js";/* empty css                       */var R={exports:{}},C={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var H;function Z(){if(H)return C;H=1;var t=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function s(c,i,o){var u=null;if(o!==void 0&&(u=""+o),i.key!==void 0&&(u=""+i.key),"key"in i){o={};for(var l in i)l!=="key"&&(o[l]=i[l])}else o=i;return i=o.ref,{$$typeof:t,type:c,key:u,ref:i!==void 0?i:null,props:o}}return C.Fragment=n,C.jsx=s,C.jsxs=s,C}var I;function G(){return I||(I=1,R.exports=Z()),R.exports}var e=G();/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),O=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,s,c)=>c?c.toUpperCase():s.toLowerCase()),J=t=>{const n=O(t);return n.charAt(0).toUpperCase()+n.slice(1)},W=(...t)=>t.filter((n,s,c)=>!!n&&n.trim()!==""&&c.indexOf(n)===s).join(" ").trim(),Q=t=>{for(const n in t)if(n.startsWith("aria-")||n==="role"||n==="title")return!0};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var X={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=a.forwardRef(({color:t="currentColor",size:n=24,strokeWidth:s=2,absoluteStrokeWidth:c,className:i="",children:o,iconNode:u,...l},j)=>a.createElement("svg",{ref:j,...X,width:n,height:n,stroke:t,strokeWidth:c?Number(s)*24/Number(n):s,className:W("lucide",i),...!o&&!Q(l)&&{"aria-hidden":"true"},...l},[...u.map(([b,h])=>a.createElement(b,h)),...Array.isArray(o)?o:[o]]));/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=(t,n)=>{const s=a.forwardRef(({className:c,...i},o)=>a.createElement(ee,{ref:o,iconNode:n,className:W(`lucide-${K(J(t))}`,`lucide-${t}`,c),...i}));return s.displayName=J(t),s};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],se=p("arrow-right",te);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],re=p("check",ne);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],oe=p("chevron-down",ie);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],ce=p("chevron-left",ae);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],de=p("chevron-right",le);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],he=p("maximize-2",ue);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],pe=p("minimize-2",me);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],ye=p("pause",xe);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],ve=p("play",fe);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],F=p("rotate-ccw",be);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],ke=p("sliders-horizontal",je),we=4800;function Ne(t,n=0){const[s,c]=a.useState(n),[i,o]=a.useState(!1),u=a.useRef(void 0),l=a.useCallback(()=>{window.clearTimeout(u.current),o(!1)},[]),j=a.useCallback(h=>{l(),c(Math.min(t-1,Math.max(0,h)))},[l,t]);function b(){if(i){l();return}s>=t-1&&c(0),o(!0)}return a.useEffect(()=>{if(!i)return;if(s>=t-1){l();return}const h=()=>{document.hidden&&l()};return u.current=window.setTimeout(()=>c(m=>Math.min(t-1,m+1)),we),document.addEventListener("visibilitychange",h),window.addEventListener("pagehide",l),()=>{window.clearTimeout(u.current),document.removeEventListener("visibilitychange",h),window.removeEventListener("pagehide",l)}},[i,s,t,l]),{step:s,playing:i,pause:l,seek:j,toggle:b}}function Ee({items:t,value:n,onChange:s,label:c}){const i=a.useId();return e.jsx("div",{role:"radiogroup","aria-label":c,className:"choices",children:t.map((o,u)=>e.jsxs("label",{children:[e.jsx("input",{type:"radio",name:i,value:u,checked:n===u,onChange:()=>s(u)}),e.jsx("span",{children:o})]},o))})}const E=t=>String(t+1).padStart(2,"0");function _e({kind:t,player:n,labels:s,captions:c,status:i,tools:o,children:u,aside:l,onReset:j,onRecommend:b,action:h}){const{step:m,seek:k,pause:v,toggle:D,playing:z}=n,[x,L]=a.useState(!1),[M,$]=a.useState(0),N=a.useRef(null),w=a.useRef(null),A=a.useRef(null),_=a.useRef(null),S=m===s.length-1,V=z?"暂停":S?"重播":"播放",B=t==="search"?"案例与实验模式":t==="op"?"案例与轮次预算":"切换案例";function U(){k(0),w.current&&(w.current.open=!1),j?.(),$(r=>r+1)}a.useEffect(()=>{const r=document.querySelector("[data-demo-recommend]"),d=y=>{y instanceof MouseEvent&&(y.ctrlKey||y.metaKey||y.shiftKey||y.altKey)||(v(),w.current&&(w.current.open=!1),b(),$(f=>f+1),requestAnimationFrame(()=>_.current?.focus({preventScroll:!0})))};return r?.addEventListener("click",d),()=>r?.removeEventListener("click",d)},[b,v]),a.useEffect(()=>{if(!x||!N.current)return;const r=N.current,d=document.body.style.overflow;document.body.style.overflow="hidden",r.scrollTop=0,_.current?.focus({preventScroll:!0});const y=f=>{if(f.key==="Escape"){v(),L(!1);return}if(f.key!=="Tab")return;const q=Array.from(r.querySelectorAll('button:not(:disabled),select,summary,input:checked,[tabindex="0"],a[href]')).filter(g=>g.closest("details:not([open])")&&!g.matches("details:not([open]) > summary")?!1:g.getClientRects().length>0&&(!g.checkVisibility||g.checkVisibility())),T=q.at(0),P=q.at(-1);f.shiftKey&&document.activeElement===T&&(f.preventDefault(),P?.focus()),!f.shiftKey&&document.activeElement===P&&(f.preventDefault(),T?.focus())};return document.addEventListener("keydown",y),()=>{document.body.style.overflow=d,document.removeEventListener("keydown",y),r.parentElement&&(r.parentElement.style.minHeight=""),A.current?.focus({preventScroll:!0})}},[x,v]);function Y(){v();const r=N.current;r?.parentElement&&(r.parentElement.style.minHeight=x?"":r.offsetHeight+"px"),L(!x)}return e.jsx("div",{className:"wb-holder",children:e.jsxs("div",{ref:N,className:"workbench wb-"+t+(x?" enlarged":""),role:x?"dialog":"region","aria-modal":x||void 0,"aria-label":"交互工作台",onClickCapture:r=>{r.target.closest("summary,select,.choices,.wb-main button,.wb-aside button")&&v()},children:[e.jsxs("div",{className:"wb-action",children:[e.jsxs("div",{children:[e.jsx("div",{className:"wb-mode",children:i}),e.jsxs("div",{"aria-live":"polite","aria-atomic":"true",children:[e.jsx("h3",{children:h.title}),e.jsx("p",{children:h.detail})]})]}),e.jsxs("button",{type:"button",ref:_,className:"btn"+(h.done?"":" primary"),onClick:()=>{v(),h.onClick()},children:[h.label,h.done?e.jsx(F,{size:16}):e.jsx(se,{size:17})]})]}),e.jsxs("div",{className:"wb-bar",children:[e.jsxs("details",{className:"wb-options",ref:w,children:[e.jsxs("summary",{children:[e.jsx(ke,{size:15}),B,e.jsx(oe,{size:15})]}),e.jsx("div",{className:"wb-tools",children:o})]}),e.jsxs("label",{className:"wb-rail wb-mobile",children:[e.jsx("span",{children:"完整流程"}),e.jsx("select",{value:m,"aria-label":"跳转步骤",onChange:r=>k(Number(r.target.value)),children:s.map((r,d)=>e.jsxs("option",{value:d,children:[E(d),"　",r]},r))})]}),e.jsxs("div",{className:"wb-controls",children:[e.jsxs("button",{type:"button",className:"wb-play",onClick:D,children:[z?e.jsx(ye,{size:14,fill:"currentColor"}):e.jsx(ve,{size:14,fill:"currentColor"}),V]}),e.jsx("button",{type:"button",onClick:()=>k(m-1),disabled:m===0,"aria-label":"上一步",title:"上一步",children:e.jsx(ce,{})}),e.jsxs("div",{className:"wb-count",children:[e.jsx("strong",{children:E(m)})," / ",E(s.length-1)]}),e.jsx("button",{type:"button",onClick:()=>k(m+1),disabled:S,"aria-label":"下一步",title:"下一步",children:e.jsx(de,{})}),e.jsx("div",{className:"wb-ticks","aria-hidden":"true",children:s.map((r,d)=>e.jsx("i",{className:d<=m?"current":""},d))}),e.jsxs("button",{type:"button",className:"wb-reset",onClick:U,"aria-label":"从头查看，重新开始",title:"重置当前案例并从头查看",children:[e.jsx(F,{}),e.jsxs("span",{children:["从头",e.jsx("span",{children:"查看"})]})]}),e.jsx("button",{type:"button",ref:A,className:"wb-zoom",title:x?"退出专注模式":"专注模式","aria-label":x?"退出专注模式":"专注模式",onClick:Y,children:x?e.jsx(pe,{}):e.jsx(he,{})})]})]}),e.jsxs("div",{className:"wb-grid",children:[e.jsxs("div",{className:"wb-rail wb-desktop",children:[e.jsx("div",{className:"wb-label",children:"完整流程"}),e.jsx("div",{role:"group","aria-label":"演示步骤",className:"steps",children:s.map((r,d)=>e.jsxs("button",{type:"button","aria-current":d===m?"step":void 0,onClick:()=>k(d),children:[e.jsx("span",{children:d<m?e.jsx(re,{size:14}):E(d)}),e.jsxs("div",{children:[r,c?.[d]&&e.jsx("small",{children:c[d]})]})]},d))})]}),e.jsxs("div",{className:"sr-only","aria-live":"polite",children:["第 ",m+1," 步，",s[m]]}),e.jsx("div",{className:"wb-main",children:u},"m"+M),e.jsx("div",{className:"wb-aside",children:l},"a"+M)]})]})})}export{se as A,Ee as C,_e as W,re as a,p as c,e as j,Ne as u};
