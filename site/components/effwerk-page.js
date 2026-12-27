/*! © 2026 effwerk · build login-test */
import{LitElement as K,html as c,css as V,nothing as X}from"../lit.js";import{tokens as Y,resetButton as J,trimTextBox as Q}from"./theme.js";import"./effwerk-scroll.js";import{showScrim as Z,hideScrim as y,scrimOwner as G}from"./utils/scrim.js";import{stateChanged as d}from"./utils/state.js";import{composedContains as u,cycleTab as ee,deepActiveElement as m,focusFirstOf as te,tabbables as ie}from"./utils/focus.js";import{enterLayer as b,leaveLayer as P,topLayer as R,layers as S,isModalExempt as se,layersMoved as $}from"./utils/modal.js";import{motionLevel as w,motionFactor as k,trackPress as re,pressOrigin as ne}from"./utils/motion.js";import{LayerFocus as oe}from"./utils/layerFocus.js";import{closeLayersIn as ae}from"./utils/placement.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-button.js";import"./effwerk-menu.js";import"./effwerk-confirm.js";import"./effwerk-progress.js";import{T as p,subscribe as le,unsubscribe as fe}from"./utils/i18n.js";function he(){const a=Symbol.for("effwerk.viewportHeight.v1");if(globalThis[a]||typeof window>"u")return;globalThis[a]=!0;const e=document.documentElement,t=()=>{const i=window.innerHeight;i>0&&e.style.setProperty("--effwerk-viewport-height",`${i}px`)};t(),window.addEventListener("resize",t),window.addEventListener("orientationchange",t),window.addEventListener("pageshow",t),document.addEventListener("visibilitychange",t),window.visualViewport?.addEventListener("resize",t)}const ce=901,A=3,O=a=>ce+2*a;re();const pe="cubic-bezier(0.2, 0, 0, 1)",de=250,q="cubic-bezier(0.05, 0.7, 0.1, 1)",N="cubic-bezier(0.3, 0, 0.8, 0.15)",H=()=>!!globalThis.matchMedia?.("(max-width: 700px)").matches,ue="(max-width: 500px)",ge=450,F=()=>!!globalThis.matchMedia?.(ue).matches;function B(a,e){const t=a.getBoundingClientRect();if(!e)return H()?"top center":"top left";const i=Math.min(Math.max(e.left+e.width/2,t.left),t.right)-t.left,s=Math.min(Math.max(e.top+e.height/2,t.top),t.bottom)-t.top;return`${Math.round(i)}px ${Math.round(s)}px`}function D(a,e,t,i){if(!e)return"0px 0px";const s=a.getBoundingClientRect(),r=e.left+e.width/2,n=e.top+e.height/2,o=r-Math.min(Math.max(r,s.left),s.right),l=n-Math.min(Math.max(n,s.top),s.bottom),f=Math.hypot(o,l);if(!f)return"0px 0px";const h=Math.min(f*t,i)/f;return`${Math.round(o*h)}px ${Math.round(l*h)}px`}const me=[{ancestor:"effwerk-popover",message:"effwerk-page 不能放在 effwerk-popover（含 effwerk-menu、effwerk-confirm 的浮层）里：浮层自成层叠上下文，面板会被压在遮罩底下，浮层收起（点外面、Esc）时面板跟着消失、焦点也会乱。请把面板渲染在浮层外面，从浮层里的按钮（例如菜单的 effwerk-select 事件）打开它。"},{ancestor:"effwerk-page",message:"effwerk-page 放在了另一个 effwerk-page 的内容里：外层面板自成层叠上下文，子面板会被压在遮罩底下。子面板必须写成外层面板的兄弟节点（给 level），不要放进它的 slot。"}],U=new Set;function we(a,e){let t=a.assignedSlot??a.parentNode??null;for(;t;){if(t.localName===e)return!0;t=t.assignedSlot??t.parentNode??t.host??null}return!1}const ke=40;function ve(a){const{key:e,altKey:t,ctrlKey:i,metaKey:s,shiftKey:r}=a,n=!t&&!i&&!s;if(e==="Home"||e==="End")return n||i&&!t&&!s?e==="Home"?"top":"bottom":null;if(e==="ArrowUp"||e==="ArrowDown"){const o=e==="ArrowUp";return n?o?"line-up":"line-down":s&&!t&&!i?o?"top":"bottom":t&&!i&&!s?o?"page-up":"page-down":null}return n?e==="PageUp"?"page-up":e==="PageDown"?"page-down":e===" "?r?"page-up":"page-down":e==="ArrowLeft"||e==="ArrowRight"?"none":null:null}function xe(a,e){return e?a.scrollTop>.5:a.scrollTop+a.clientHeight<a.scrollHeight-.5}function E(a){return a?.localName!=="effwerk-scroll"||a.axis==="x"||a.off?null:a.viewport??null}function C(a){return a.scrollHeight-a.clientHeight>1}function ye(a){return a.assignedSlot??a.parentNode??a.host??null}function be(a,e){const t=new Set,i=[...a].reverse();for(;i.length;){const s=i.pop();if(!s||s.nodeType!==1||t.has(s))continue;if(t.add(s),s!==e){const n=E(s);if(n&&C(n))return n}const r=[...s.shadowRoot?.children??[],...s.children];for(let n=r.length-1;n>=0;n-=1)i.push(r[n])}return null}class Se extends K{static properties={open:{type:Boolean,reflect:!0},icon:{type:String},heading:{type:String},width:{type:Number},fit:{type:Boolean,reflect:!0},level:{type:Number},locked:{type:Boolean,reflect:!0},busy:{type:Boolean,reflect:!0},failed:{type:String},menu:{attribute:!1},tools:{attribute:!1},actions:{attribute:!1}};static styles=[Y,J,V`
      :host {
        display: contents;
        --effwerk-page-head-gap: 15px;
        --effwerk-page-ink-room: 5px;
      }
      .dialog:focus {
        outline: none;
      }
      .page {
        position: fixed;
        z-index: var(--effwerk-page-z, 901);
        top: var(--effwerk-page-top, var(--effwerk-edge));
        left: var(--effwerk-page-left, var(--effwerk-edge));
        box-sizing: border-box;
        --effwerk-page-w: min(
          var(--effwerk-page-width, 200px),
          var(--effwerk-page-max-width, 1200px),
          calc(100vw - var(--effwerk-page-left, var(--effwerk-edge)) - var(--effwerk-page-gap-right, var(--effwerk-edge)))
        );
        width: fit-content;
        min-width: var(--effwerk-page-w);
        max-width: min(
          var(--effwerk-page-max-width, 1200px),
          calc(100vw - var(--effwerk-page-left, var(--effwerk-edge)) - var(--effwerk-page-gap-right, var(--effwerk-edge)))
        );
        max-height: calc(100vh - var(--effwerk-page-top, var(--effwerk-edge)) * 2);
        max-height: calc(100dvh - var(--effwerk-page-top, var(--effwerk-edge)) * 2);
        max-height: calc(min(100dvh, var(--effwerk-viewport-height, 100dvh)) - var(--effwerk-page-top, var(--effwerk-edge)) * 2);
        display: flex;
        flex-direction: column;
        padding: 15px 0 0;
        border-radius: 3px;
        background: var(--effwerk-surface);
        box-shadow: var(--effwerk-shadow-page);
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }
      :host([fit]) .body::part(viewport) {
        display: flex;
        flex-direction: column;
      }
      :host([fit]) .content {
        flex: 1 1 auto;
        min-height: 0;
        padding-bottom: 0;
      }
      :host([fit]) .content::after {
        content: '';
        flex: none;
        height: 1px;
        margin-top: -1px;
      }
      :host(:not([open])) .page {
        display: none;
      }
      :host([data-growing]) .page {
        background: transparent;
        box-shadow: none;
      }
      .backing {
        position: absolute;
        z-index: -1;
        inset: 0;
        pointer-events: none;
        border-radius: inherit;
        background: var(--effwerk-surface);
        box-shadow: var(--effwerk-shadow-page);
      }
      .page.dimmed::after {
        content: '';
        position: absolute;
        z-index: 2;
        inset: 0;
        border-radius: inherit;
        background: var(--effwerk-dim);
        box-shadow: 0 0 0 1px light-dark(transparent, var(--effwerk-dim));
      }
      .dialog {
        position: absolute;
      }
      :host(:not([open])) .dialog {
        display: none;
      }
      @media (max-width: 700px) {
        .page {
          left: 50%;
          transform: translateX(-50%);
        }
      }
      .head {
        display: flex;
        flex: none;
        align-items: center;
        height: 24px;
        margin: 0 15px calc(var(--effwerk-page-head-gap) - var(--effwerk-page-ink-room));
      }
      .head {
        position: relative;
      }
      .head.is-scrolled::after {
        content: '';
        position: absolute;
        right: -15px;
        bottom: calc((var(--effwerk-page-head-gap) - var(--effwerk-page-ink-room)) * -1);
        left: -15px;
        height: 1px;
        background: var(--effwerk-border-soft);
      }
      .head effwerk-icon {
        color: var(--effwerk-text);
      }
      .head .close {
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
        touch-action: manipulation;
      }
      .head .close.stacked {
        --effwerk-button-size: 30px;
        margin: -3px 0;
      }
      .actions {
        position: relative;
        flex: none;
        min-width: 0;
        margin: calc(var(--effwerk-page-ink-room) - 4px) 0 calc(var(--effwerk-page-head-gap) - var(--effwerk-page-ink-room) - 4px);
        contain: inline-size;
        --effwerk-button-height: 38px;
        --effwerk-button-font-size: 14px;
        --effwerk-button-padding-x: 15px;
      }
      .actions .strip::part(viewport) {
        padding: 4px 15px;
      }
      .actions .row {
        display: flex;
        gap: 10px;
        width: max-content;
      }
      .actions effwerk-button {
        flex: none;
      }
      :host([busy]) .actions effwerk-button {
        opacity: 0.4;
        transition: opacity calc(0.15s * var(--effwerk-motion, 1)) 200ms;
      }
      .actions.is-scrolled::after {
        content: '';
        position: absolute;
        right: 0;
        bottom: calc((var(--effwerk-page-head-gap) - var(--effwerk-page-ink-room) - 4px) * -1);
        left: 0;
        height: 1px;
        background: var(--effwerk-border-soft);
      }
      h2 {
        ${Q}
        margin: 0 auto 0 5px;
        font-size: 15px;
        font-weight: 400;
        line-height: 1;
      }
      .body {
        flex: 1 1 auto;
        min-height: 0;
        --effwerk-scroll-inset-top: calc(var(--effwerk-page-scroll-top, var(--effwerk-scroll-inset, 2px)) + var(--effwerk-page-ink-room));
      }
      .slotted {
        display: contents;
      }
      ::slotted(*) {
        transition: opacity 0s;
      }
      :host([busy]) ::slotted(*) {
        opacity: 0.4;
        transition: opacity calc(0.15s * var(--effwerk-motion, 1)) 200ms;
      }
      .loading {
        padding: 20px 0;
        color: var(--effwerk-text-muted);
        font-size: 14px;
        text-align: center;
        opacity: 0;
        animation: appear calc(0.15s * var(--effwerk-motion, 1)) 200ms forwards;
      }
      @keyframes appear {
        to {
          opacity: 1;
        }
      }
      .failed {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        color: var(--effwerk-red);
        font-size: 14px;
      }
      .retry {
        color: var(--effwerk-brand);
        font: inherit;
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      .progress {
        flex: none;
        --effwerk-progress-offset: -1px;
      }
      .content {
        --effwerk-table-card-flat-bg: var(--effwerk-surface);
        --effwerk-table-card-flat-fill: var(--effwerk-fill);
        display: flex;
        flex-direction: column;
        gap: var(--effwerk-page-gap, 15px);
        box-sizing: border-box;
        min-width: calc(var(--effwerk-page-w) - 30px);
        margin: 0 15px;
        padding-top: var(--effwerk-page-ink-room);
        padding-bottom: 15px;
        --effwerk-scroll-inset-top: initial;
        --effwerk-page-scroll-top: initial;
      }
      .more {
        margin-right: 20px;
      }
      .tool {
        margin-right: 10px;
      }
      .tool.last {
        margin-right: 20px;
      }
      .float {
        position: fixed;
        z-index: var(--effwerk-page-float-z, 903);
        line-height: 0;
      }
      .float .anchor {
        display: block;
      }
      @media (max-width: 500px) {
        .page {
          --effwerk-page-w: calc(
            100vw - 10px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)
          );
          top: calc(5px + env(safe-area-inset-top, 0px));
          left: calc(5px + env(safe-area-inset-left, 0px));
          transform: none;
          width: var(--effwerk-page-w);
          min-width: var(--effwerk-page-w);
          max-width: var(--effwerk-page-w);
          max-height: calc(100vh - 10px - env(safe-area-inset-top, 0px));
          max-height: calc(100dvh - 10px - env(safe-area-inset-top, 0px));
          max-height: calc(min(100dvh, var(--effwerk-viewport-height, 100dvh)) - 10px - env(safe-area-inset-top, 0px));
        }
        .head {
          margin-right: 10px;
          margin-left: 10px;
        }
        .head.is-scrolled::after {
          right: -10px;
          left: -10px;
        }
        .actions .strip::part(viewport) {
          padding-right: 10px;
          padding-left: 10px;
        }
        .content {
          min-width: calc(var(--effwerk-page-w) - 20px);
          margin: 0 10px;
        }
      }
    `];#E;get#i(){return this.#E}set#i(e){const t=this.#E;this.#E=e,d(this,"#menuOpen",t,e)}#C=new Set;#M=!1;get#w(){return this.#M}set#w(e){const t=this.#M;this.#M=e,d(this,"#dimmed",t,e)}#L;get#e(){return this.#L}set#e(e){const t=this.#L;this.#L=e,d(this,"#pending",t,e)}#T;get#r(){return this.#T}set#r(e){const t=this.#T;this.#T=e,d(this,"#anchor",t,e)}#z;get#o(){return this.#z}set#o(e){const t=this.#z;this.#z=e,d(this,"#scrolled",t,e)}#f=new oe(this);#t={element:this,rank:()=>Number(this.level)||0,active:()=>this.open&&this.isConnected&&G()===this,contains:e=>u(this,e),restore:()=>this.#f.restore(()=>this.#c?.focus({preventScroll:!0})),enter:e=>this.#f.enter(this.#Y,e,()=>this.#c?.focus({preventScroll:!0})),focus:()=>this.#G(),reapplyScrim:()=>this.#ee(),box:()=>this.renderRoot?.querySelector(".page")??null,onStackChange:()=>this.#ne()};#P=!1;get#h(){return this.#P}set#h(e){const t=this.#P;this.#P=e,d(this,"#stacked",t,e)}#ne(){this.#h=this.#R().length>0}#R(){const e=S(),t=e.indexOf(this.#t);return t<0?[]:e.slice(0,t).map(i=>i.element).filter(i=>i&&i!==this&&i.localName==="effwerk-page"&&i.open&&i.isConnected)}#A=null;get#n(){return this.#A}set#n(e){const t=this.#A;this.#A=e,d(this,"#jumpItems",t,e)}#k=new Map;#O=0;#p=null;#v=!1;#V(){if(this.locked||this.#s)return;const e=this.#R().reverse(),t=[this],i=[];this.#k=new Map;let s=!1;for(const[o,l]of e.entries()){const f="layer-"+o;if(i.push({value:f,label:l.heading||p("Untitled")}),this.#k.set(f,{to:l,close:[...t]}),l.locked){s=!0;break}t.push(l)}if(!i.length)return;s||(i.push({value:"all",label:p("Close all")}),this.#k.set("all",{to:null,close:[...t]}));const r=this.renderRoot.querySelector(".close");if(!r)return;const n=r.getBoundingClientRect();this.#r={left:n.left,top:n.top,width:n.width,height:n.height},this.#n=i,this.#i=!0}#oe(e){const t=this.#k.get(e);if(this.#n=null,this.#i=!1,!t)return;const i=()=>this.#he(t.close),s=t.close.flatMap(r=>#S in r?r.#re():[]);if(s.length){this.#e={confirm:p("Discard unsaved changes?"),discard:s,run:i};return}if(!t.to){this.#e={confirm:p("Close all @{n} layers?",{n:t.close.length}),run:i};return}i()}#ae=e=>{!this.#h||this.locked||e.pointerType!=="mouse"&&(clearTimeout(this.#O),this.#v=!1,this.#p={x:e.clientX,y:e.clientY},this.#O=setTimeout(()=>{this.#v=!0,this.#V()},ge))};#le=e=>{this.#p&&Math.hypot(e.clientX-this.#p.x,e.clientY-this.#p.y)>10&&this.#d()};#d=()=>{clearTimeout(this.#O),this.#p=null};#fe=e=>{this.#h&&(e.preventDefault(),this.#d(),this.#s||this.#V())};async#he(e){const t=e.filter(r=>r.isConnected&&r.open&&!r.#x),i=[];for(const r of t)i.push(new Promise(n=>{r.#Z(n,{hold:!0})||n()}));await Promise.all(i);const s=r=>r.forEach(n=>n.#l?.style.removeProperty("opacity"));for(const[r,n]of t.entries()){if(n.isConnected&&n.open){n.#I(!1);const o=Date.now()+1e3;for(;n.isConnected&&Date.now()<o;)await new Promise(l=>requestAnimationFrame(l))}if(n.#l?.style.removeProperty("opacity"),n.isConnected&&n.open){s(t.slice(r+1));return}}}#ce(){if(this.#v){this.#v=!1;return}this.#Me()}get#X(){return R()===this.#t}get#c(){return this.renderRoot.querySelector(".dialog")}get#Y(){return this.#s&&this.renderRoot.querySelector(".float")||this.renderRoot.querySelector(".page")}#J(){for(const{ancestor:e,message:t}of me)U.has(e)||!we(this,e)||(U.add(e),console.warn(t,this))}constructor(){super(),this.addEventListener("keydown",e=>{this.#ie=this.#s?e:null},!0),this.addEventListener("keydown",e=>this.#we(e)),this.addEventListener("effwerk-dim",e=>{e.stopPropagation();const t={};this.#C.add(t),this.#w=!0,e.detail.release=()=>{this.#C.delete(t),this.#w=this.#C.size>0}}),this.addEventListener("pointerdown",e=>{this.#D=e.composedPath()[0]??null},!0),this.addEventListener("effwerk-form-unsaved",e=>{const t=e.composedPath()[0];e.detail?.unsaved?this.#S.add(t):this.#S.delete(t)}),this.open=!1,this.icon="article",this.heading="",this.width=0,this.fit=!1,this.level=0,this.locked=!1,this.menu=[],this.tools=[],this.actions=[],this.#e=null,this.#i=!1,this.#o=!1,this.#r=null}createRenderRoot(){const e=super.createRenderRoot();return this.#f.track(e),e}connectedCallback(){super.connectedCallback(),le(this),he(),this.hasUpdated&&this.open&&(this.#me(),this.#b(!0))}disconnectedCallback(){super.disconnectedCallback(),fe(this),cancelAnimationFrame(this.#a),this.#a=0,this.#K(),this.#b(!1),this.#m(!1),y(this),P(this.#t),queueMicrotask(()=>{this.isConnected||this.#te()})}#a=0;#q=null;#x=null;#y=null;#u=null;#N=!1;get#l(){return this.renderRoot?.querySelector(".page")??null}#g=null;#H(){return!!this.renderRoot?.querySelector(".slotted > slot")?.assignedNodes({flatten:!0}).some(t=>t.nodeType===Node.ELEMENT_NODE||t.textContent.trim())}#pe(){const e=this.#l,t=w();if(this.#q=ne(),!(!e||t==="none"||typeof e.animate!="function")){if(!this.failed&&!this.#H()){this.#de(e);return}this.#Q(e,t)}}#de(e){const t=e.animate([{opacity:0},{opacity:0}],{duration:de*k(),fill:"forwards"});e.style.pointerEvents="none",this.#g=t,t.finished.then(()=>this.#m(!0),()=>{})}#m(e){const t=this.#g;if(!t)return;this.#g=null,t.cancel();const i=this.#l;if(!i||(i.style.pointerEvents="",!e||!this.open||!this.isConnected))return;this.#u={width:i.offsetWidth,height:i.offsetHeight},this.#N=!!this.busy||!this.#H();const s=w();s!=="none"&&this.#Q(i,s)}#Q(e,t){const i=k();if(t==="fade"){e.animate([{opacity:0},{opacity:1}],{duration:120*i,easing:"linear"});return}if(F()){e.animate([{opacity:0},{opacity:1}],{duration:110*i,easing:"linear"}),e.animate([{translate:"0px 16px"},{translate:"0px 0px"}],{duration:200*i,easing:q}).finished.then(()=>$(),()=>{});return}const s=this.#q;e.style.transformOrigin=B(e,s),e.animate([{opacity:0},{opacity:1}],{duration:(s?110:80)*i,easing:"linear"}),e.animate([{scale:s?"0.9":"0.94",translate:D(e,s,.35,96)},{scale:"1",translate:"0px 0px"}],{duration:(s?200:180)*i,easing:s?pe:q}).finished.then(()=>{e.style.transformOrigin="",$()},()=>{})}#Z(e,{hold:t=!1}={}){const i=this.#l,s=w();if(this.#g)return this.#m(!1),!1;if(!i||s==="none"||typeof i.animate!="function")return!1;const r=k(),n=this.#q;let o;s==="fade"?o=i.animate([{opacity:1},{opacity:0}],{duration:100*r,easing:"linear",fill:"forwards"}):F()?o=i.animate([{opacity:1,translate:"0px 0px"},{opacity:0,translate:"0px 12px"}],{duration:110*r,easing:N,fill:"forwards"}):(i.style.transformOrigin=B(i,n),o=i.animate([{opacity:1,scale:"1",translate:"0px 0px"},{opacity:0,scale:"0.94",translate:D(i,n,.2,48)}],{duration:110*r,easing:N,fill:"forwards"})),i.style.pointerEvents="none",this.#x=o,t||this.dispatchEvent(new CustomEvent("effwerk-page-closing",{bubbles:!0,composed:!0,detail:{duration:o.effect?.getComputedTiming?.().endTime??0}}));let l;y(this,{holdUntil:new Promise(h=>l=h)});const f=()=>{this.#x=null,t&&(i.style.opacity="0"),o.cancel(),i.style.pointerEvents="",i.style.transformOrigin="";try{e()}finally{requestAnimationFrame(()=>l())}};return o.finished.then(f,f),!0}#b(e){if(!e||typeof ResizeObserver!="function"){this.#y?.disconnect(),this.#u=null;return}const t=this.#l;t&&(this.#y??=new ResizeObserver(()=>this.#ue()),this.#y.disconnect(),this.#u=null,this.#y.observe(t))}#ue(){const e=this.#l;if(!e||!this.open)return;const t={width:e.offsetWidth,height:e.offsetHeight},i=this.#u,s=this.#N;if(this.#u=t,this.#N=!!this.busy||!this.#$,!i||!s)return;const r=t.width-i.width,n=t.height-i.height;r<=1&&n<=1||this.#ge(e,Math.max(r,0),Math.max(n,0))}#ge(e,t,i){const s=w();if(s==="none"||typeof e.animate!="function")return;const r=k(),n=e.querySelector(":scope > .body");if(s==="fade"){n?.animate([{opacity:0},{opacity:1}],{duration:120*r,easing:"linear"});return}const o=e.offsetWidth,l=e.offsetHeight;if(!o||!l)return;const f=20,h=Math.min(t,f),I=Math.min(i,f),v=120*r,M="cubic-bezier(0.2, 0.8, 0.2, 1)",x=H(),g=document.createElement("div");g.className="backing",g.style.transformOrigin=x?"top center":"top left",e.prepend(g),this.toggleAttribute("data-growing",!0);const _=g.animate([{scale:`${(o-h)/o} ${(l-I)/l}`},{scale:"1 1"}],{duration:v,easing:M});if(h>1){const W=x?-h/2:-h,j=x?h/2:0;for(const T of e.querySelector(":scope > .head")?.children??[]){const z=T.matches(".tool, .more, .close")?W:j;z&&T.animate([{translate:`${z}px 0`},{translate:"0 0"}],{duration:v,easing:M})}}n?.animate([{opacity:0},{opacity:1}],{duration:110*r,delay:v*.4,easing:"linear",fill:"backwards"});const L=()=>{g.remove(),this.removeAttribute("data-growing"),$()};_.finished.then(L,L)}#G(){const e=this.#c;e&&te([e],{preventScroll:!0})||(cancelAnimationFrame(this.#a),this.#a=requestAnimationFrame(()=>{if(this.#a=0,!this.open||!this.isConnected||!this.#X)return;const t=m();t&&t!==document.body&&u(this,t)||this.#c?.focus({preventScroll:!0})}))}#me(){b(this.#t,{keepOrder:!0}),this.#F(),this.#B("reattach"),this.#J()}#F(){this.#ee();const e=S(),t=e.indexOf(this.#t);if(!(t<0))for(const i of e.slice(t+1))i.reapplyScrim?.()}#ee(){const e=this.level>0?O(this.level)-1:null;Z(this,void 0,e)}#B(e){const t=m(),i=!!t&&t!==document.body&&u(this,t);if(e==="open"){if(i)return;this.#f.rememberOpener(t)}else if(t&&se(t))return;const s=R();if(s===this.#t){if(i||e==="reattach"&&this.#f.restoreLast())return;this.#G();return}if(!s||e==="reattach")return;const r=!!t&&t!==document.body&&s.contains(t);(e==="open"||i)&&!r&&s.focus()}#te(){cancelAnimationFrame(this.#a),this.#a=0,this.#D=null,P(this.#t),this.#f.release()}#we(e){if(e.defaultPrevented||!this.open)return;if(e.key!=="Tab"){this.#ke(e);return}if(!this.#X)return;const t=this.#c,i=this.#Y;if(!i||!t)return;this.#ie===e&&!this.#s&&m()===t&&this.renderRoot.querySelector(".more")?.focus({preventScroll:!0});const s=this.#s&&i.classList.contains("float")?i.querySelector("effwerk-menu"):null;if(s&&e.composedPath().includes(s))return;const r=ie(i);!r.length&&s?.open&&(e.preventDefault(),s.focus({preventScroll:!0}),m()!==t&&u(i,m()))||ee(e,i,r,{fallback:t})}#ie=null;#ke(e){if(e.isComposing)return;const t=ve(e);if(!t)return;const i=this.#c;if(!i||e.composedPath()[0]!==i||(e.preventDefault(),t==="none"))return;const s=t.endsWith("-up")||t==="top",r=this.#ve(s);if(!r)return;if(t==="top"||t==="bottom"){r.scrollTop=t==="top"?0:r.scrollHeight;return}const n=Math.max(1,Math.round(r.clientHeight*.875)),o=t.startsWith("line")?ke:n;r.scrollBy({top:s?-o:o})}#D=null;#ve(e){const t=this.renderRoot.querySelector(".body"),i=E(t),s=this.#D;if(s?.isConnected&&u(this,s)){let n=!1;for(let o=s;o&&o!==this;o=ye(o)){const l=E(o);if(l&&(o!==t&&(n=!0),xe(l,e)))return l}if(n)return i&&C(i)?i:null}if(i&&C(i))return i;const r=this.renderRoot.querySelector(".content slot");return be(r?.assignedElements({flatten:!0})??[],t)}get#s(){return this.#i||!!this.#e}willUpdate(e){(e.has("busy")||e.has("failed"))&&this.#K()}updated(e){if(e.has("level")){const t=this.open&&S().includes(this.#t),i=O(this.level);this.level>0?(this.style.setProperty("--effwerk-page-z",String(i)),this.style.setProperty("--effwerk-page-float-z",String(i+2))):(this.style.removeProperty("--effwerk-page-z"),this.style.removeProperty("--effwerk-page-float-z")),t&&(b(this.#t),this.#F(),this.#B("reorder"))}e.has("open")&&(this.open?(this.#ye(),b(this.#t),this.#F(),this.#B("open"),this.#J(),this.#pe(),this.#b(!0)):(this.#i=!1,this.#e=null,this.#b(!1),this.#m(!1),y(this),ae(this.renderRoot.querySelector(".content slot")?.assignedElements({flatten:!0})??[]),this.#te())),this.#g&&this.open&&(this.failed||this.#H())&&this.#m(!0)}#xe(e){const t=e.detail.top>0;t!==this.#o&&(this.#o=t)}#ye(){const e=this.renderRoot.querySelector(".body");if(!e)return;const t=()=>{e.viewport&&(e.viewport.scrollTop=0),this.#be()};e.viewport?t():e.updateComplete.then(t)}#be(){this.#o=(this.renderRoot.querySelector(".body")?.viewport?.scrollTop??0)>0}#Se(){const e=this.renderRoot.querySelector(".more");if(!e)return;const t=e.getBoundingClientRect();this.#r={left:t.left,top:t.top,width:t.width,height:t.height},this.#i=!0}#$e(){const e=Array.isArray(this.actions)?this.actions:[];return e.length>A&&!this.#se&&(this.#se=!0,console.warn("effwerk-page 的 actions 最多写 "+A+" 个（RULES §4 版式第 5 条），其余放 menu。",this)),e}#se=!1;#Ee(e,t){if(!(e.disabled||this.#s)){if(e.confirm){const i=t.getBoundingClientRect();this.#r={left:i.left,top:i.top,width:i.width,height:i.height},this.#e={...e,placement:"cover-start"};return}this.#U(e.value)}}#Ce(e){const t=this.menu.find(i=>i.value===e);if(t?.confirm){this.#e=t;return}this.#U(e)}#U(e){this.#e=null,this.dispatchEvent(new CustomEvent("effwerk-menu",{detail:{value:e},bubbles:!0,composed:!0}))}focus(e){this.renderRoot?.querySelector(".dialog")?.focus(e)}#S=new Set;#re(){return[...this.#S].filter(e=>e.isConnected&&e.unsaved&&u(this,e))}#Me(){const e=this.#re();if(!e.length){this.close();return}const t=this.renderRoot.querySelector(".close");if(!t)return;const i=t.getBoundingClientRect();this.#r={left:i.left,top:i.top,width:i.width,height:i.height},this.#e={confirm:p("Discard unsaved changes?"),discard:e}}close(){this.#x||this.open&&this.isConnected&&this.#Z(()=>this.#I(!0))||this.#I(!1)}#Le(){for(const e of this.renderRoot?.querySelectorAll(".head effwerk-icon-button")??[]){if(e.hasAttribute("data-no-hover"))continue;e.setAttribute("data-no-hover","");const t=()=>{e.removeAttribute("data-no-hover"),e.removeEventListener("pointerleave",t),e.removeEventListener("pointerdown",t)};e.addEventListener("pointerleave",t),e.addEventListener("pointerdown",t)}}#I(e){this.#R().at(-1)?.#Le();const t=e&&!this.isConnected;this.open=!1,this.#e=null,t||this.dispatchEvent(new CustomEvent("effwerk-close",{bubbles:!0,composed:!0}))}#Te(){if(!this.#s||!this.#r)return"";const{left:e,top:t,width:i,height:s}=this.#r,r=c`
      <span class="anchor" slot="anchor" style="width:${i}px;height:${s}px"></span>
    `,n=o=>o.stopPropagation();return c`
      <div class="float" style="left:${e}px;top:${t}px">
        ${this.#e?c`
              <effwerk-confirm
                open
                message=${this.#e.confirm}
                color=${this.#e.confirmColor==="green"?"green":"red"}
                placement=${this.#e.placement??"cover-end"}
                @effwerk-confirm=${o=>{n(o);const{discard:l,run:f}=this.#e;if(f){this.#e=null;for(const h of l??[])h.discard?.();f();return}if(!l){this.#U(this.#e.value);return}this.#e=null;for(const h of l)h.discard?.();this.close()}}
                @effwerk-cancel=${o=>{n(o),this.#e=null}}
                @effwerk-open=${n}
                @effwerk-close=${o=>{n(o),this.#e=null}}
              >
                ${r}
              </effwerk-confirm>
            `:c`
              <effwerk-menu
                open
                .items=${this.#n??this.menu}
                @effwerk-select=${o=>{if(n(o),this.#n){this.#oe(o.detail.value);return}this.#Ce(o.detail.value)}}
                @effwerk-open=${n}
                @effwerk-close=${o=>{n(o),this.#i=!1,this.#n&&queueMicrotask(()=>this.#n=this.#i?this.#n:null)}}
              >
                ${r}
              </effwerk-menu>
            `}
      </div>
    `}#_=!1;get#$(){return this.#_}set#$(e){const t=this.#_;this.#_=e,d(this,"#hasContent",t,e)}#ze(e){this.#$=e.target.assignedNodes({flatten:!0}).some(t=>t.nodeType===Node.ELEMENT_NODE||t.textContent.trim())}#W=!1;#j=0;#K(){clearTimeout(this.#j),this.#j=0,this.#W=!1}#Pe=()=>{this.busy||this.#W||(this.#W=!0,this.#j=setTimeout(()=>this.#K(),1e3),this.dispatchEvent(new CustomEvent("effwerk-retry",{bubbles:!0,composed:!0})))};#Re(){const e=this.#$e();return!e.length||this.failed&&!this.busy?"":c`
      <div class="actions ${this.#o?"is-scrolled":""}" ?inert=${this.busy}>
        <effwerk-scroll class="strip" axis="x">
          <div class="row" role="toolbar">
            ${e.map(t=>c`
                <effwerk-button ?disabled=${!!t.disabled} @click=${i=>this.#Ee(t,i.currentTarget)}>${t.label}</effwerk-button>
              `)}
          </div>
        </effwerk-scroll>
      </div>
    `}render(){const e=this.width?`--effwerk-page-width:${this.width}px`:"",t=this.#Re();return c`
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby=${this.heading?"heading":X} tabindex="-1">
        <section class="page ${this.#w?"dimmed":""}" style=${e}>
          <header class="head ${this.#o&&!t?"is-scrolled":""}">
            <effwerk-icon name=${this.icon} .size=${24}></effwerk-icon>
            <h2 id="heading">${this.heading}</h2>
            ${(this.tools??[]).map((i,s,r)=>c`
                <effwerk-icon-button
                  class="tool ${s===r.length-1&&!this.menu.length?"last":""}"
                  icon=${i.icon}
                  tone="plain"
                  icon-size="24"
                  label=${i.label}
                  ?pressed=${!!i.pressed}
                  ?disabled=${!!i.disabled}
                  @click=${()=>this.dispatchEvent(new CustomEvent("effwerk-tool",{detail:{value:i.value},bubbles:!0,composed:!0}))}
                ></effwerk-icon-button>
              `)}
            ${this.menu.length?c`
                  <effwerk-icon-button
                    class="more"
                    icon="more_vert"
                    tone="plain"
                    icon-size="24"
                    label=${p("More")}
                    aria-haspopup="menu"
                    aria-expanded=${this.#s?"true":"false"}
                    @click=${()=>this.#Se()}
                  ></effwerk-icon-button>
                `:""}
            <effwerk-icon-button
              class="close ${this.#h?"stacked":""}"
              icon="close"
              tone=${this.#h?"quiet":"plain"}
              icon-size="24"
              label=${p("Close")}
              ?disabled=${this.locked}
              @pointerdown=${this.#ae}
              @pointermove=${this.#le}
              @pointerup=${this.#d}
              @pointercancel=${this.#d}
              @pointerleave=${this.#d}
              @contextmenu=${this.#fe}
              @click=${()=>this.#ce()}
            ></effwerk-icon-button>
          </header>
          ${t}
          <effwerk-progress class="progress" ?active=${this.busy}></effwerk-progress>
          <effwerk-scroll class="body" axis="y" @effwerk-scroll=${this.#xe}>
            <div class="content">
              ${this.failed&&!this.busy?c`<div class="failed" role="alert">
                    ${this.failed}<button type="button" class="retry" @click=${this.#Pe}>${p("Retry")}</button>
                  </div>`:""}
              ${this.busy&&!this.#$?c`<div class="loading" role="status">${p("Loading…")}</div>`:""}
              <div class="slotted" ?inert=${this.busy}><slot @slotchange=${this.#ze}></slot></div>
            </div>
          </effwerk-scroll>
        </section>
        ${this.#Te()}
      </div>
    `}}customElements.get("effwerk-page")||customElements.define("effwerk-page",Se);export{Se as EffwerkPage};
