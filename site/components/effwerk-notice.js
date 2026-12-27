/*! © 2026 effwerk · build login-test */
import{LitElement as y,html as c,css as v,nothing as l,repeat as k}from"../lit.js";import{tokens as $}from"./theme.js";import{composedContains as u,cycleTab as S,deepActiveElement as g,focusFirstOf as C,isEditableElement as z,tabbables as R}from"./utils/focus.js";import{enterLayer as b,isModalExempt as E,leaveLayer as x,layers as d,topLayer as L,watchLayers as A}from"./utils/modal.js";import{LayerFocus as O}from"./utils/layerFocus.js";import{stateChanged as P}from"./utils/state.js";import"./effwerk-icon-button.js";import"./effwerk-round-button.js";import"./effwerk-copy-button.js";import"./effwerk-button.js";import{T as h,subscribe as M,unsubscribe as F}from"./utils/i18n.js";const T=new Set(["grey","red","green"]),m={info:"var(--effwerk-notice-info, var(--effwerk-green, #00bf5c))",error:"var(--effwerk-notice-error, var(--effwerk-red, #ff1010))",warn:"var(--effwerk-notice-warn, light-dark(#f0a500, #f5b52e))"},w=new Set(["info","error","warn"]);class p extends y{static properties={items:{attribute:!1},label:{type:String}};static styles=[$,v`
      :host {
        position: fixed;
        inset: auto;
        width: auto;
        height: auto;
        margin: 0;
        padding: 0;
        border: 0;
        overflow: visible;
        background: transparent;
        color: inherit;
        top: var(--effwerk-notice-top, var(--effwerk-edge));
        left: var(--effwerk-edge);
        right: var(--effwerk-edge);
        z-index: var(--effwerk-notice-z, 1100);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--effwerk-notice-gap, 10px);
        font-family: var(--effwerk-font);
        pointer-events: none;
      }
      @media (max-width: 700px) {
        :host {
          align-items: center;
        }
      }
      :host([data-panel]) {
        align-items: center;
        top: calc(var(--effwerk-notice-panel-top) + var(--effwerk-notice-offset, 10px));
        left: calc(var(--effwerk-notice-panel-left) + 10px);
        right: auto;
        width: calc(var(--effwerk-notice-panel-width) - 20px);
      }
      .lock {
        position: fixed;
        inset: 0;
        z-index: -1;
        pointer-events: auto;
        background: var(--effwerk-dim);
      }
      .bar,
      .card {
        pointer-events: auto;
        box-sizing: border-box;
        max-width: 100%;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        color: var(--effwerk-text);
      }
      .bar {
        display: flex;
        align-items: center;
        gap: 14px;
        min-height: var(--effwerk-notice-bar-height, 44px);
        max-width: min(100%, var(--effwerk-notice-bar-max-width, 480px));
        padding: 6px 8px 6px 16px;
        border: 2px solid var(--c);
      }
      .bar.bare {
        padding-right: 16px;
      }
      .act {
        flex: none;
        --effwerk-button-height: 28px;
        --effwerk-button-font-size: 14px;
      }
      .act + effwerk-icon-button {
        margin-inline-start: -6px;
      }
      .act.icon + effwerk-icon-button {
        margin-inline-start: -6px;
      }
      .bar effwerk-icon-button {
        --effwerk-button-size: 32px;
        --effwerk-icon-size: 20px;
        margin-block: -2px;
      }
      .bar .act.icon {
        --effwerk-icon-size: 22px;
      }
      .bar:not(.bare) {
        padding-right: 6px;
      }
      @media (pointer: coarse) {
        .bar effwerk-icon-button {
          --effwerk-button-size: 38px;
          --effwerk-icon-size: 22px;
          margin-block: -5px;
        }
        .bar .act.icon {
          --effwerk-icon-size: 24px;
        }
        .bar:not(.bare) {
          padding-right: 3px;
        }
      }
      .bar.outside {
        cursor: pointer;
      }
      .card:focus {
        outline: none;
      }
      .card {
        width: max-content;
        max-width: min(100%, var(--effwerk-notice-card-max-width, 480px));
        padding: var(--effwerk-notice-card-pad, 30px 30px 20px);
        background: var(--effwerk-surface-confirm);
        box-shadow: var(--effwerk-shadow-confirm);
      }
      .text {
        margin: 0;
        font-size: 15px;
        white-space: pre-line;
        overflow-wrap: anywhere;
      }
      .bar .text {
        line-height: 20px;
      }
      .card .text {
        line-height: 24px;
        text-align: center;
        text-wrap: balance;
      }
      .cards {
        position: fixed;
        inset: 0;
        box-sizing: border-box;
        padding: var(--effwerk-edge);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        gap: var(--effwerk-notice-gap, 10px);
        pointer-events: none;
      }
      @media (max-width: 700px) {
        .cards {
          align-items: center;
        }
      }
      .copy {
        display: inline-flex;
        vertical-align: top;
        white-space: normal;
        --effwerk-button-size: 32px;
        --effwerk-icon-size: 20px;
        margin-block: -4px;
        margin-inline-start: 0;
      }
      @media (pointer: coarse) {
        .copy {
          --effwerk-button-size: 38px;
          --effwerk-icon-size: 22px;
          margin-block: -7px;
          margin-inline-start: -3px;
        }
      }
      .actions {
        display: flex;
        justify-content: center;
        gap: var(--effwerk-notice-actions-gap, 30px);
        margin-top: var(--effwerk-notice-actions-top, 30px);
      }
    `];#s=new O(this);#b={keys:new Set,items:new Set};#x=new WeakMap;#m=0;#y="";#e=[];#i=[];#l=!1;#d=!1;get#h(){return this.#d}set#h(e){const t=this.#d;this.#d=e,P(this,"#modal",t,e)}#t={element:this,rank:()=>1/0,active:()=>this.isConnected&&this.#i.length>0&&d().length>1,contains:e=>u(this,e),restore:()=>this.#s.restore(()=>this.#f()),enter:e=>this.#s.enter(this,e,()=>this.#f()),focus:()=>this.#f(),onStackChange:()=>this.#u(),yieldsScanner:()=>!0};constructor(){super(),this.items=[],this.label="",this.addEventListener("keydown",e=>this.#A(e))}#p=new WeakMap;#v=e=>{if(!e.composedPath().includes(this))for(const{item:t}of this.#e){if(t.dismiss!=="outside"||!w.has(t.kind))continue;const i=this.#p.get(t);i!==void 0&&i<e.timeStamp&&this.#n(t,"outside")}};createRenderRoot(){const e=super.createRenderRoot();return this.#s.track(e,()=>this.#u()),e}#u(){this.#h=this.#t.active()}connectedCallback(){super.connectedCallback(),M(this),this.hasAttribute("popover")||this.setAttribute("popover","manual"),document.addEventListener("pointerdown",this.#v,!0),this.#k=A(this.#r),window.addEventListener("resize",this.#r),this.hasUpdated&&this.#r(),this.hasUpdated&&this.#i.length&&b(this.#t,{keepOrder:!0}),this.hasUpdated&&this.#$(!1)}#$(e){if(!(!this.isConnected||typeof this.showPopover!="function"))try{const t=this.matches(":popover-open");if(!this.#e.length){t&&this.hidePopover();return}if(t&&!e)return;t&&this.hidePopover(),this.showPopover()}catch{}}#S={keys:new Set,items:new Set};disconnectedCallback(){super.disconnectedCallback(),F(this),document.removeEventListener("pointerdown",this.#v,!0),this.#k?.(),this.#k=null,window.removeEventListener("resize",this.#r),this.#R(null),this.#a?.disconnect(),this.#o=null,x(this.#t)}#o=null;#a=null;#C=!1;static#z(e){const t=document.createRange();t.selectNodeContents(e);const i=new Map;for(const o of t.getClientRects()){if(!o.width)continue;const s=o.top+o.height/2;let a=s;for(const f of i.keys())Math.abs(f-s)<=4&&(a=f);const n=i.get(a);n?(n.left=Math.min(n.left,o.left),n.right=Math.max(n.right,o.right)):i.set(a,{left:o.left,right:o.right})}let r=0;for(const o of i.values())r=Math.max(r,o.right-o.left);return{count:i.size,longest:r}}#w=()=>{const e=this.renderRoot?.querySelector(".cards")??null;if(e!==this.#o&&(this.#o&&this.#a?.unobserve(this.#o),this.#o=e,e&&typeof ResizeObserver=="function"&&(this.#a??=new ResizeObserver(()=>this.#w()),this.#a.observe(e))),!!e){!this.#C&&document.fonts?.ready&&(this.#C=!0,document.fonts.ready.then(()=>this.isConnected&&this.#w()));for(const t of e.querySelectorAll(".card")){const i=t.querySelector(".text");if(!i)continue;t.style.width="";const r=p.#z(i);if(r.count<2)continue;const o=getComputedStyle(t),s=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight)+parseFloat(o.borderLeftWidth)+parseFloat(o.borderRightWidth),a=Math.ceil(r.longest+s+1);a>=t.getBoundingClientRect().width||(t.style.width=`${a}px`,p.#z(i).count>r.count&&(t.style.width=""))}}};#k=null;#c=null;#g=null;#R(e){e!==this.#c&&(this.#c&&this.#g?.unobserve(this.#c),this.#c=e,!(!e||typeof ResizeObserver!="function")&&(this.#g??=new ResizeObserver(()=>this.#r()),this.#g.observe(e)))}#r=()=>{let e=null;if(this.isConnected&&this.#e.length)for(const i of d().reverse()){const r=typeof i.box=="function"?i.box():null;if(r){e=r;break}}this.#R(e);const t=e?.getBoundingClientRect();if(!t||!t.width){this.removeAttribute("data-panel");return}this.style.setProperty("--effwerk-notice-panel-top",`${t.top}px`),this.style.setProperty("--effwerk-notice-panel-left",`${t.left}px`),this.style.setProperty("--effwerk-notice-panel-width",`${t.width}px`),this.setAttribute("data-panel","")};updated(e){if(!e.has("items"))return;this.#r(),this.#w();for(const{item:n}of this.#e)n.dismiss==="outside"&&!this.#p.has(n)&&this.#p.set(n,performance.now());const t=this.#S,i=this.#e.some(n=>!t.keys.has(n.key)&&!t.items.has(n.item));this.#S={keys:new Set(this.#e.map(n=>n.key)),items:new Set(this.#e.map(n=>n.item))},this.#$(i);const r=this.#l;this.#l=!1;const o=this.#i,s=this.#b,a=o.filter(n=>!s.keys.has(n.key)&&!s.items.has(n.item));if(this.#b={keys:new Set(o.map(n=>n.key)),items:new Set(o.map(n=>n.item))},o.length){d().includes(this.#t)||(this.#s.rememberOpener(),this.isConnected&&b(this.#t));const n=g();a.length&&this.#L(n)?this.#E(a[a.length-1]):r&&(!n||n===document.body)&&this.#f(),this.#u();return}d().includes(this.#t)&&(x(this.#t),this.#s.release())}#L(e){if(!e||e===document.body||u(this,e))return!0;const t=d().filter(r=>r!==this.#t),i=t[t.length-1];return i&&i.contains(e)?!0:!E(e)&&!z(e)}#E(e){const t=this.#i.indexOf(e);if(t<0)return!1;const i=this.renderRoot.querySelector(".cards")?.children[t];return!i||!i.classList.contains("card")?!1:!!C([i],{preventScroll:!0})}#f(){const e=this.#i;e.length&&this.#E(e[e.length-1])}#A(e){e.key!=="Tab"||e.defaultPrevented||L()!==this.#t||!this.#t.active()||S(e,this,R(this),{focusOptions:{preventScroll:!0}})}#n(e,t){this.dispatchEvent(new CustomEvent("effwerk-notice",{detail:{id:e.id,action:t,item:e},bubbles:!0,composed:!0}))}#O(e){const t=document.getSelection();t?.type==="Range"&&t.toString()!==""||this.#n(e,"close")}#P(e){const t=e.dismiss==="outside",i=t||e.dismiss==="none";return c`
      <div
        class="bar ${i?"bare":""} ${t?"outside":""}"
        style=${"--c:"+(m[e.kind]??m.info)}
        role=${e.kind==="error"?"alert":"status"}
        aria-label=${e.label||e.text||l}
        @click=${t?()=>this.#O(e):l}
      >
        <span class="text">${e.text}</span>
        ${typeof e.action=="string"&&e.action&&typeof e.actionIcon=="string"&&e.actionIcon?c`<effwerk-icon-button
              class="act icon"
              icon=${e.actionIcon}
              tone="plain"
              label=${e.action}
              @click=${r=>{r.stopPropagation(),this.#n(e,"action")}}
            ></effwerk-icon-button>`:typeof e.action=="string"&&e.action?c`<effwerk-button
              class="act"
              @click=${r=>{r.stopPropagation(),this.#n(e,"action")}}
            >${e.action}</effwerk-button>`:l}
        ${i?l:c`<effwerk-icon-button
              icon="close"
              tone="plain"
              label=${h("Close")}
              @click=${()=>this.#n(e,"close")}
            ></effwerk-icon-button>`}
      </div>
    `}#M(e,t){const i=e.kind==="alert",r="text-"+t,o=e.label?r:l;return c`
      <div
        class="card"
        tabindex="-1"
        role="alertdialog"
        aria-label=${e.label||e.text||l}
        aria-describedby=${o}
        aria-modal=${this.#h?"true":l}
      >
        <p class="text" id=${r}>${e.text}${typeof e.copy=="string"&&e.copy?c`<effwerk-copy-button
              class="copy"
              .text=${e.copy}
              tone="plain"
              @effwerk-copy-failed=${s=>this.#F(s.currentTarget.parentElement)}
            ></effwerk-copy-button>`:l}</p>
        <div class="actions">
          ${i?"":c`
                <effwerk-round-button
                  icon="check"
                  color=${e.kind==="danger"?"red":"green"}
                  label=${h("OK")}
                  @click=${()=>this.#n(e,"confirm")}
                ></effwerk-round-button>
              `}
          <effwerk-round-button
            icon="close"
            color=${i&&T.has(e.color)?e.color:"grey"}
            label=${i?h("Close"):h("Cancel")}
            @click=${()=>this.#n(e,i?"close":"cancel")}
          ></effwerk-round-button>
        </div>
      </div>
    `}#F(e){const t=document.getSelection();if(!e||!t)return;const i=document.createRange();i.selectNodeContents(e),t.removeAllRanges(),t.addRange(i)}willUpdate(e){if(this.hasAttribute("role")||this.setAttribute("role","region"),this.setAttribute("aria-label",this.label||h("Notice")),e.has("items")){const t=g();this.#l=!!t&&t!==this&&u(this,t),this.#e=this.#T(this.items),this.#i=this.#e.filter(i=>!w.has(i.item.kind))}}#T(e){const t=(e??[]).filter(s=>s&&s.id!=null),i=new Map;for(const s of t)i.set(String(s.id),(i.get(String(s.id))??0)+1);const r=new Set,o=t.map(s=>{const a=String(s.id),n=typeof s=="object"?this.#x.get(s):void 0;let f=i.get(a)===1?a:n;return(f===void 0||r.has(f))&&(this.#m+=1,f=a+"\0#"+this.#m,typeof s=="object"&&n===void 0&&this.#x.set(s,f)),r.add(f),{item:s,key:f}});return this.#B([...i].filter(([,s])=>s>1).map(([s])=>s)),o}#B(e){const t=e.length?JSON.stringify(e):"";t&&t!==this.#y&&console.warn("effwerk-notice 的 id 重复："+e.join("、")+"。重复的条目照样画出来、按条目对象区分；请用 detail.item 识别、按对象去掉（id 应当唯一；重复又每次换新对象时，这些卡片的节点每次都会重建）。",this),this.#y=t}render(){const e=this.#e.filter(i=>w.has(i.item.kind)),t=this.#i;return c`${t.length?c`<div class="lock" @mousedown=${i=>i.preventDefault()}></div>`:""}${k(e,i=>i.key,i=>this.#P(i.item))}${t.length?c`<div class="cards">${k(t,i=>i.key,(i,r)=>this.#M(i.item,r))}</div>`:""}`}}customElements.get("effwerk-notice")||customElements.define("effwerk-notice",p);export{p as EffwerkNotice};
