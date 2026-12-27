/*! © 2026 effwerk · build login-test */
import{LitElement as g,html as l,css as b,nothing as h}from"../../lit.js";import{tokens as k}from"../../components/theme.js";import*as p from"../../service/session.js";import"../../components/effwerk-select.js";import"../../components/effwerk-text.js";import"../../components/effwerk-icon.js";import"../../components/effwerk-menu.js";import"../../components/effwerk-scroll.js";import"../../components/effwerk-progress.js";import{logo as w}from"../logo.js";import"./main-avatar.js";import{T as c,subscribe as x,unsubscribe as v}from"../../utils/i18n.js";import*as d from"../../utils/theme.js";const y=16;for(const[s,e]of[["--main-header-select-height","44px"],["--main-header-select-font","15px"],["--main-header-chevron","14px"],["--main-header-note-font","13px"]])try{CSS.registerProperty({name:s,syntax:"<length>",inherits:!1,initialValue:e})}catch{}function m(s){const e=p.sublabelOf(s);return{value:s.key,label:p.labelOf(s),...e?{sublabel:e}:{}}}class $ extends g{static properties={modules:{attribute:!1},groups:{attribute:!1},current:{type:String},tabs:{attribute:!1},tab:{type:String},dashboard:{type:Boolean},compact:{type:Boolean,reflect:!0},user:{attribute:!1},note:{type:String},keepNote:{type:Boolean,reflect:!0,attribute:"keep-note"},loading:{type:Boolean}};static styles=[k,b`
      .loading {
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;
        --effwerk-progress-offset: -2px;
      }
      :host {
        position: relative;
        z-index: 1;
        background: var(--effwerk-page);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        row-gap: 10px;
        padding-block: 15px;
        padding-inline: var(--effwerk-edge);
      }
      :host([data-scrolled])::after {
        content: '';
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;
        height: 1px;
        background: var(--effwerk-border-soft);
      }
      .strip {
        flex: 1 1 auto;
        min-width: 0;
        margin: -4px calc(-1 * var(--effwerk-edge));
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        width: max-content;
        min-width: 100%;
        padding: 4px var(--effwerk-edge);
      }
      .row > * {
        flex: none;
      }
      effwerk-select {
        --main-header-select-height: 44px;
        --main-header-select-font: 15px;
        --main-header-chevron: 14px;
        --effwerk-select-height: var(--main-header-select-height);
        --effwerk-select-font-size: var(--main-header-select-font);
        --effwerk-select-chevron: var(--main-header-chevron);
      }
      .note {
        flex: 1 0 100%;
        display: grid;
        grid-template-rows: 1fr;
        margin-bottom: -5px;
      }
      .note-inner {
        display: flex;
        min-height: 0;
        overflow: hidden;
      }
      .note effwerk-text {
        --effwerk-text-padding: 10px;
        --main-header-note-font: 13px;
        --effwerk-text-font-size: var(--main-header-note-font);
        box-sizing: border-box;
        height: auto;
        max-width: 100%;
        white-space: normal;
        line-height: 1.4;
      }
      .more {
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: light-dark(var(--effwerk-surface), var(--effwerk-fill));
        color: var(--effwerk-text);
        cursor: pointer;
      }
      effwerk-menu {
        height: 36px;
      }
      @media (hover: hover) and (pointer: fine) {
        .more:hover {
          filter: brightness(0.95);
        }
      }
      .more:active {
        filter: brightness(0.9);
      }
      .account {
        display: flex;
        align-items: center;
        height: 44px;
      }
      .account button {
        display: flex;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        height: 44px;
        padding: 0 12px 0 6px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: light-dark(var(--effwerk-surface), var(--effwerk-fill));
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 15px;
        line-height: 1;
        cursor: pointer;
      }
      @media (hover: hover) and (pointer: fine) {
        .account button:hover {
          filter: brightness(0.97);
        }
      }
      .account effwerk-icon {
        flex: none;
        color: var(--effwerk-text);
      }
      .logo {
        display: block;
        flex: none;
        margin-left: auto;
        -webkit-touch-callout: none;
      }
      :host([compact]) {
        padding-block: 3px;
      }
      :host([compact]) effwerk-select {
        --main-header-select-height: 34px;
        --main-header-select-font: 14px;
        --main-header-chevron: 11px;
      }
      :host([compact]) .row {
        gap: 6px;
      }
      :host([compact]) .more {
        width: 28px;
        height: 28px;
      }
      :host([compact]) effwerk-menu {
        height: 28px;
      }
      :host([compact]) .account,
      :host([compact]) .account button {
        height: 34px;
      }
      :host([compact]) .account button {
        padding: 0 8px 0 4px;
      }
      :host([compact]) .logo {
        width: auto;
        height: 20px;
      }
      main-avatar {
        transform-origin: left center;
      }
      :host([compact]) main-avatar {
        transform: scale(0.8);
        margin-right: -6px;
      }
      :host([compact]:not([keep-note])) {
        row-gap: 0;
      }
      :host([compact]:not([keep-note])) .note {
        grid-template-rows: 0fr;
        margin-bottom: 0;
        opacity: 0;
        visibility: hidden;
      }
      :host([compact][keep-note]) {
        padding-block: 4px;
        row-gap: 4px;
      }
      :host([compact][keep-note]) .note {
        margin-bottom: 0;
      }
      :host([compact][keep-note]) .note effwerk-text {
        --main-header-note-font: 12px;
      }
      @media (prefers-reduced-motion: no-preference) {
        :host {
          transition: padding-block 0.2s, row-gap 0.2s;
        }
        .row {
          transition: gap 0.2s;
        }
        effwerk-select {
          transition: --main-header-select-height 0.2s, --main-header-select-font 0.2s, --main-header-chevron 0.2s;
        }
        effwerk-menu,
        .more,
        .account,
        .account button,
        .logo {
          transition: width 0.2s, height 0.2s, padding 0.2s;
        }
        main-avatar {
          transition: transform 0.2s, margin-right 0.2s;
        }
        .note effwerk-text {
          transition: --main-header-note-font 0.2s;
        }
        .note {
          transition: grid-template-rows 0.2s, margin-bottom 0.2s, opacity 0.2s, visibility 0s;
        }
        :host([compact]:not([keep-note])) .note {
          transition: grid-template-rows 0.2s, margin-bottom 0.2s, opacity 0.2s, visibility 0s 0.2s;
        }
      }
    `];constructor(){super(),this.modules=[],this.groups=[],this.current="",this.tabs=[],this.tab="",this.dashboard=!1,this.compact=!1,this.user=null,this.note="",this.keepNote=!1,this.loading=!1}#t(){const e=new Set([...this.modules.map(t=>t.key),...this.groups.map(t=>t.key)]);return[...this.groups,...this.modules.filter(t=>!t.parent||!e.has(t.parent))].sort((t,o)=>t.order-o.order)}#o(e){const t=this.modules.filter(r=>r.parent===e);if(!t.length)return[];const o=this.modules.find(r=>r.key===e);return o?[o,...t]:t}#r(e){const t=this.modules.find(o=>o.key===e);return t?.parent&&this.#t().some(o=>o.key===t.parent)?t.parent:e}#a(e,t,o){if(e===this.current)return;this.dispatchEvent(new CustomEvent("main-module-change",{detail:{key:e},bubbles:!0,composed:!0,cancelable:!0}))||(t.value=o)}#n(e){e.stopPropagation();const t=e.detail.value,o=this.#r(this.current);t!==o&&this.#a(t==="dashboard"?t:this.#o(t)[0]?.key??t,e.currentTarget,o)}#s(e){e.stopPropagation(),this.#a(e.detail.value,e.currentTarget,this.current)}#l(e){e.stopPropagation();const t=e.detail.value;if(t===this.tab)return;this.dispatchEvent(new CustomEvent("main-tab-change",{detail:{key:t},bubbles:!0,composed:!0,cancelable:!0}))||(e.currentTarget.value=this.tab)}#c(e){e.stopPropagation();const t=this.#i().find(o=>o.key===e.detail.value);t&&this.dispatchEvent(new CustomEvent("main-header-menu",{detail:t.path?{path:t.path}:{layer:t.key},bubbles:!0,composed:!0}))}#i(){return this.current==="dashboard"?(p.dashboard().menu??[]).map(e=>({...e,path:`/dashboard/${e.key}`})):(this.modules.find(e=>e.key===this.current)?.headerMenu??[]).filter(e=>!e.tabs||e.tabs.includes(this.tab))}#f(){this.dispatchEvent(new CustomEvent("main-account",{bubbles:!0,composed:!0}))}get#e(){return this.renderRoot.querySelector(".strip")}#h=e=>{const t=this.#e?.viewport;if(!t||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const o=e.deltaMode===1?e.deltaY*y:e.deltaMode===2?e.deltaY*t.clientWidth:e.deltaY;(o>0?t.scrollWidth-t.clientWidth-t.scrollLeft:t.scrollLeft)<=0||(e.preventDefault(),t.scrollLeft+=o)};#p(e){const t=this.#e?.viewport,o=e.composedPath().find(a=>a.parentElement?.classList?.contains("row"));if(!t||!o)return;const r=parseFloat(getComputedStyle(o.parentElement).paddingLeft)||0,i=t.getBoundingClientRect(),n=o.getBoundingClientRect();n.left<i.left+r?t.scrollLeft-=i.left+r-n.left:n.right>i.right-r&&(t.scrollLeft+=n.right-(i.right-r))}connectedCallback(){super.connectedCallback(),x(this),d.subscribe(this)}disconnectedCallback(){super.disconnectedCallback(),v(this),d.unsubscribe(this)}firstUpdated(){this.#e.addEventListener("wheel",this.#h,{passive:!1})}render(){const e=this.#t(),t=this.#r(this.current),o=[...this.dashboard?[{value:"dashboard",label:c("Dashboard")}]:[],...e.map(m)],r=this.#o(t).map(m),i=(this.tabs??[]).map(f=>({value:f.key,label:f.label})),n=this.#i().map(f=>({value:f.key,label:p.labelOf(f)})),a=this.user??{},u=c("Management panel – @{name}",{name:a.name||a.email||""});return l`
      <effwerk-scroll class="strip" axis="x" bars="none" @focusin=${this.#p}>
        <div class="row">
          ${o.length>1?l`<effwerk-select modal aria-label=${c("Choose a module")} .options=${o} .value=${t} @effwerk-change=${this.#n}></effwerk-select>`:h}
          ${r.length>1?l`<effwerk-select modal aria-label=${c("Choose a sub-module")} .options=${r} .value=${this.current} @effwerk-change=${this.#s}></effwerk-select>`:h}
          ${i.length>1?l`<effwerk-select modal aria-label=${c("Choose a page")} .options=${i} .value=${this.tab} @effwerk-change=${this.#l}></effwerk-select>`:h}
          ${n.length?l`
                <effwerk-menu placement="cover-start" .items=${n} @effwerk-select=${this.#c}>
                  <button slot="anchor" class="more" aria-label=${c("More")}><effwerk-icon name="/icons/more_vert.svg"></effwerk-icon></button>
                </effwerk-menu>
              `:h}
          <div class="account">
            <button aria-haspopup="dialog" aria-label=${u} @click=${this.#f}>
              <main-avatar .size=${30} .avatar=${a.avatar} .userId=${a.id} .name=${a.name} .email=${a.email}></main-avatar>
              <effwerk-icon name="/icons/more_horiz.svg"></effwerk-icon>
            </button>
          </div>
          ${w(document.title)}
        </div>
      </effwerk-scroll>
      ${this.note?l`<div class="note"><div class="note-inner"><effwerk-text>${this.note}</effwerk-text></div></div>`:h}
      <effwerk-progress class="loading" ?active=${this.loading}></effwerk-progress>
    `}}customElements.get("main-header")||customElements.define("main-header",$);export{$ as MainHeader};
