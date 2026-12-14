import{r as u}from"./index.DLkBFFtG.js";/* empty css                       */var T={exports:{}},R={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V;function ee(){if(V)return R;V=1;var t=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function n(i,o,a){var c=null;if(a!==void 0&&(c=""+a),o.key!==void 0&&(c=""+o.key),"key"in o){a={};for(var l in o)l!=="key"&&(a[l]=o[l])}else a=o;return o=a.ref,{$$typeof:t,type:i,key:c,ref:o!==void 0?o:null,props:a}}return R.Fragment=r,R.jsx=n,R.jsxs=n,R}var W;function te(){return W||(W=1,T.exports=ee()),T.exports}var e=te();/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),se=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(r,n,i)=>i?i.toUpperCase():n.toLowerCase()),K=t=>{const r=se(t);return r.charAt(0).toUpperCase()+r.slice(1)},O=(...t)=>t.filter((r,n,i)=>!!r&&r.trim()!==""&&i.indexOf(r)===n).join(" ").trim(),re=t=>{for(const r in t)if(r.startsWith("aria-")||r==="role"||r==="title")return!0};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var oe={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=u.forwardRef(({color:t="currentColor",size:r=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:o="",children:a,iconNode:c,...l},j)=>u.createElement("svg",{ref:j,...oe,width:r,height:r,stroke:t,strokeWidth:i?Number(n)*24/Number(r):n,className:O("lucide",o),...!a&&!re(l)&&{"aria-hidden":"true"},...l},[...c.map(([k,h])=>u.createElement(k,h)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=(t,r)=>{const n=u.forwardRef(({className:i,...o},a)=>u.createElement(ie,{ref:a,iconNode:r,className:O(`lucide-${ne(K(t))}`,`lucide-${t}`,i),...o}));return n.displayName=K(t),n};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],ce=f("arrow-right",ae);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],de=f("check",le);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],he=f("chevron-down",ue);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],pe=f("chevron-left",me);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ye=f("chevron-right",fe);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],ve=f("maximize-2",xe);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]],we=f("minimize-2",be);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],ge=f("pause",ke);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],Ce=f("play",je);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],G=f("rotate-ccw",Ee);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],Re=f("sliders-horizontal",Ne);function _e(t){const r=[];let n=t;for(;n.parentElement&&n!==document.body;){for(const o of n.parentElement.children)!(o instanceof HTMLElement)||o===n||o.inert||o.matches("style,script,link,template")||(o.inert=!0,r.push(o));n=n.parentElement}const i=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=i;for(const o of r)o.inert=!1}}function Se(t){const r=t.closest(".workbench");!r||!t.closest(".wb-grid")||requestAnimationFrame(()=>{if(t!==document.activeElement||!t.matches(":focus-visible"))return;const n=r.querySelector(".wb-bar"),i=getComputedStyle(n);if(i.position!=="sticky")return;const o=t.getBoundingClientRect();if(o.top>=n.getBoundingClientRect().bottom+3)return;const a=r.classList.contains("enlarged")?r:window,c=parseFloat(i.top)+n.offsetHeight+5,l=Math.floor(o.top-c);l<0&&a.scrollBy({top:l,behavior:"instant"})})}function qe(t,r){const n=Array.from(t.querySelectorAll('button,select,summary,input:checked,[tabindex="0"],a[href]')).filter(c=>c.tabIndex<0||c.matches(":disabled")||c.closest("details:not([open])")&&!c.matches("details:not([open])>summary")?!1:c.getClientRects().length>0&&(!c.checkVisibility||c.checkVisibility())),i=n.at(0),o=n.at(-1);if(!i||!o)return;const a=document.activeElement;r.shiftKey&&a===i?(r.preventDefault(),o.focus()):!r.shiftKey&&a===o?(r.preventDefault(),i.focus()):t.contains(a)||(r.preventDefault(),(r.shiftKey?o:i).focus())}function Le(t){if(!t?.isConnected)return;t.focus({preventScroll:!0});const r=document.querySelector(".toc")?.getBoundingClientRect(),n=t.getBoundingClientRect();(n.top<(r?.bottom??0)-1||n.bottom>innerHeight+1)&&t.scrollIntoView({behavior:"instant",block:"center"})}const Me=4800;function Te(t,r=0){const[n,i]=u.useState(r),[o,a]=u.useState(!1),c=u.useRef(void 0),l=u.useCallback(()=>{window.clearTimeout(c.current),a(!1)},[]),j=u.useCallback(h=>{l(),i(Math.min(t-1,Math.max(0,h)))},[l,t]);function k(){if(o){l();return}n>=t-1&&i(0),a(!0)}return u.useEffect(()=>{if(!o)return;if(n>=t-1){l();return}const h=()=>{document.hidden&&l()};return c.current=window.setTimeout(()=>i(m=>Math.min(t-1,m+1)),Me),document.addEventListener("visibilitychange",h),window.addEventListener("pagehide",l),()=>{window.clearTimeout(c.current),document.removeEventListener("visibilitychange",h),window.removeEventListener("pagehide",l)}},[o,n,t,l]),{step:n,playing:o,pause:l,seek:j,toggle:k}}function $e({items:t,value:r,onChange:n,label:i}){const o=u.useId();return e.jsx("div",{role:"radiogroup","aria-label":i,className:"choices",children:t.map((a,c)=>e.jsxs("label",{children:[e.jsx("input",{type:"radio",name:o,value:c,checked:r===c,onChange:()=>n(c)}),e.jsx("span",{children:a})]},a))})}const q=t=>String(t+1).padStart(2,"0");function Be({kind:t,player:r,labels:n,captions:i,status:o,tools:a,children:c,aside:l,onReset:j,onRecommend:k,action:h}){const{step:m,seek:_,pause:x,toggle:U,playing:L}=r,[p,$]=u.useState(!1),[B,F]=u.useState(0),C=u.useRef(null),b=u.useRef(null),H=u.useRef(null),M=u.useRef(null),S=m===n.length-1,z=m===0,Y=L?"暂停":S?"重播":"播放",Z=t==="search"?"案例与实验模式":t==="op"?"案例与轮次预算":"切换案例";function w(){requestAnimationFrame(()=>{const s=C.current;if(!s?.isConnected)return;const d=s.querySelector(".wb-bar"),v=s.querySelector(".wb-action"),g=parseFloat(getComputedStyle(d).top),N=v.getBoundingClientRect().bottom-g;N<-1&&(s.classList.contains("enlarged")?s:window).scrollBy({top:Math.floor(N),behavior:"instant"})})}function E(){b.current&&(b.current.open=!1)}function Q(){_(0),E(),w(),j?.(),F(s=>s+1)}u.useEffect(()=>{const s=document.querySelector("[data-demo-recommend]"),d=v=>{v instanceof MouseEvent&&(v.ctrlKey||v.metaKey||v.shiftKey||v.altKey)||(x(),b.current&&(b.current.open=!1),k(),F(g=>g+1),requestAnimationFrame(()=>M.current?.focus({preventScroll:!0})))};return s?.addEventListener("click",d),()=>s?.removeEventListener("click",d)},[k,x]),u.useEffect(()=>{if(!p||!C.current)return;const s=C.current,d=_e(s),v=H.current;s.scrollTop=0,M.current?.focus({preventScroll:!0});const g=()=>{x(),$(!1)};let N=()=>Le(v);function A(){const y=document.querySelector(":target"),D=y?.getBoundingClientRect().top;N=()=>{if(!y?.isConnected||D===void 0||s.contains(y))return;const J=y.getBoundingClientRect().top-D;Math.abs(J)>1&&window.scrollBy({top:J,behavior:"instant"})},g()}const P=y=>{y.defaultPrevented||(y.key==="Escape"?(y.preventDefault(),g()):y.key==="Tab"&&qe(s,y))};return document.addEventListener("keydown",P),window.addEventListener("hashchange",A),()=>{d(),document.removeEventListener("keydown",P),window.removeEventListener("hashchange",A),s.parentElement&&(s.parentElement.style.minHeight=""),N()}},[p,x]);function X(){x(),E();const s=C.current;s?.parentElement&&(s.parentElement.style.minHeight=p?"":s.offsetHeight+"px"),$(!p)}function I(s){s<0&&z||s>0&&S||(_(m+s),w())}return e.jsx("div",{className:"wb-holder",children:e.jsxs("div",{ref:C,className:"workbench wb-"+t+(p?" enlarged":""),role:p?"dialog":"region","aria-modal":p||void 0,"aria-label":"交互工作台",onKeyDown:s=>{s.key==="Escape"&&!p&&b.current?.open&&(s.preventDefault(),E(),b.current.querySelector("summary")?.focus({preventScroll:!0}))},onFocusCapture:s=>{s.target.matches("select,input")&&x(),Se(s.target)},onClickCapture:s=>{s.target.closest("summary,select,.choices,.wb-main button,.wb-aside button")&&x()},children:[e.jsxs("div",{className:"wb-action",children:[e.jsxs("div",{"aria-live":"polite","aria-atomic":"true",children:[e.jsx("span",{className:"wb-mode",children:o}),e.jsxs("span",{className:"sr-only",children:["第 ",m+1," 步，共 ",n.length," 步。",n[m],"。"]}),e.jsx("h3",{children:h.title}),e.jsx("p",{children:h.detail})]}),e.jsxs("button",{type:"button",ref:M,className:"btn"+(h.done?"":" primary"),onClick:()=>{x(),E(),h.onClick()},children:[h.label,h.done?e.jsx(G,{size:16}):e.jsx(ce,{size:17})]})]}),e.jsxs("div",{className:"wb-bar",children:[e.jsxs("details",{className:"wb-options",ref:b,onToggle:s=>{s.currentTarget.open&&(x(),w())},onChangeCapture:w,children:[e.jsxs("summary",{children:[e.jsx(Re,{size:15}),Z,e.jsx(he,{size:15})]}),e.jsx("div",{className:"wb-tools",children:a})]}),e.jsxs("label",{className:"wb-rail wb-mobile",children:[e.jsx("span",{children:"完整流程"}),e.jsx("select",{value:m,"aria-label":"跳转步骤",onChange:s=>{_(Number(s.target.value)),w()},children:n.map((s,d)=>e.jsxs("option",{value:d,children:[q(d),"　",s]},s))})]}),e.jsxs("div",{className:"wb-controls",role:"group","aria-label":"播放控制",children:[e.jsxs("button",{type:"button",className:"wb-play",onClick:()=>{E(),L||w(),U()},children:[L?e.jsx(ge,{size:14,fill:"currentColor"}):e.jsx(Ce,{size:14,fill:"currentColor"}),Y]}),e.jsx("button",{type:"button",onClick:()=>I(-1),"aria-disabled":z,tabIndex:z?-1:0,"aria-label":"上一步",title:"上一步",children:e.jsx(pe,{})}),e.jsxs("div",{className:"wb-count","aria-hidden":"true",children:[e.jsx("strong",{children:q(m)})," / ",q(n.length-1)]}),e.jsx("button",{type:"button",onClick:()=>I(1),"aria-disabled":S,tabIndex:S?-1:0,"aria-label":"下一步",title:"下一步",children:e.jsx(ye,{})}),e.jsx("div",{className:"wb-ticks","aria-hidden":"true",children:n.map((s,d)=>e.jsx("i",{className:d<=m?"current":""},d))}),e.jsxs("button",{type:"button",className:"wb-reset",onClick:Q,"aria-label":"从头查看，重新开始",title:"重置当前案例并从头查看",children:[e.jsx(G,{}),e.jsxs("span",{children:["从头",e.jsx("span",{children:"查看"})]})]}),e.jsx("button",{type:"button",ref:H,className:"wb-zoom",title:p?"退出专注模式":"专注模式","aria-label":p?"退出专注模式":"专注模式",onClick:X,children:p?e.jsx(we,{}):e.jsx(ve,{})})]})]}),e.jsxs("div",{className:"wb-grid",children:[e.jsxs("div",{className:"wb-rail wb-desktop",children:[e.jsx("div",{className:"wb-label",children:"完整流程"}),e.jsx("div",{role:"group","aria-label":"演示步骤",className:"steps",children:n.map((s,d)=>e.jsxs("button",{type:"button","data-past":d<m||void 0,"aria-current":d===m?"step":void 0,onClick:()=>{_(d),w()},children:[e.jsx("span",{children:d<m?e.jsx(de,{"aria-hidden":"true",size:14}):q(d)}),e.jsxs("div",{children:[s,i?.[d]&&e.jsx("small",{children:i[d]})]})]},d))})]}),e.jsx("div",{className:"wb-main",children:c},"m"+B),e.jsx("div",{className:"wb-aside",children:l},"a"+B)]})]})})}export{ce as A,$e as C,Be as W,de as a,f as c,e as j,Te as u};
