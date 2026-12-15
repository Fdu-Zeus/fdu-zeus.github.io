import{c as l,j as e}from"./DemoUI.DJD0duay.js";/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m=[["path",{d:"M5 22h14",key:"ehvnwv"}],["path",{d:"M5 2h14",key:"pdyrp9"}],["path",{d:"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22",key:"1d314k"}],["path",{d:"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2",key:"1vvvr6"}]],u=l("hourglass",m);function f({text:c,masked:r=!1,highlight:s}){const o=c.match(/[^，。]*[，。]|[^，。]+$/g)??[c];return e.jsx(e.Fragment,{children:o.map((a,d)=>{const n=s?a.indexOf(s):-1;return e.jsx("span",{className:"example-clause",children:r?Array.from(a,(x,t)=>e.jsx("i",{},t)):s&&n>=0?e.jsxs(e.Fragment,{children:[a.slice(0,n),e.jsx("b",{children:s}),a.slice(n+s.length)]}):a},d)})})}export{f as E,u as H};
