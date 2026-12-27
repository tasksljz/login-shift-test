/*! © 2026 effwerk · build login-test */
import{LitElement as b,html as r,css as g,nothing as k}from"../lit.js";import{tokens as x,resetButton as v,trimTextBox as h,statusColor as d,visuallyHidden as y,skeleton as $,checkMark as S,pickOption as C}from"./theme.js";import"./effwerk-scroll.js";import"./effwerk-popover.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import{stateChanged as p}from"./utils/state.js";import{T as c,subscribe as R,unsubscribe as B}from"./utils/i18n.js";function A(l,e){return String(l.label).toLowerCase().includes(e)||l.sublabel!=null&&String(l.sublabel).toLowerCase().includes(e)?!0:(l.keywords==null?[]:[].concat(l.keywords)).some(n=>String(n).toLowerCase().includes(e))}function w(l){try{return l?.matches(":focus-visible")??!1}catch{return!1}}class u extends b{static properties={items:{attribute:!1},selected:{},placement:{type:String},open:{type:Boolean,reflect:!0},searchable:{type:Boolean,reflect:!0},searchPlaceholder:{type:String,attribute:"search-placeholder"},multiple:{type:Boolean},counting:{type:Boolean}};static#f(e){return typeof e=="number"&&Number.isFinite(e)||typeof e=="string"&&/^\d[\d.,\s]*\+?$/.test(e.trim())}static styles=[x,v,$,S,g`
      :host {
        display: inline-block;
      }
      effwerk-popover {
        --effwerk-popover-offset: 4px;
      }
      ul {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        list-style: none;
        width: var(--effwerk-menu-width, max-content);
        min-width: calc(var(--effwerk-menu-min-width, 72px) - var(--effwerk-menu-padding, 5px) * 2);
        max-width: calc(100vw - 40px);
      }
      .scroll {
        border-radius: var(--effwerk-radius);
        overflow: hidden;
        padding: var(--effwerk-menu-padding, 5px);
        max-height: calc(
          var(--effwerk-menu-max-items, 999) *
            (var(--effwerk-menu-item-height, 40px) + var(--effwerk-menu-gap, 0px)) -
            var(--effwerk-menu-gap, 0px)
        );
      }
      :host([searchable]) ul {
        width: var(--effwerk-menu-width, 100%);
      }
      li:not(.out) ~ li:not(.out) {
        margin-top: var(--effwerk-menu-gap, 0px);
      }
      li.out {
        height: 0;
        overflow: hidden;
        visibility: hidden;
        scroll-snap-align: none;
      }
      .search {
        display: flex;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: var(--effwerk-menu-item-height, 40px);
        margin: var(--effwerk-menu-padding, 5px) var(--effwerk-menu-padding, 5px) 0;
        padding: 0 calc(var(--effwerk-menu-item-padding-x, 14px) - 4px) 0 var(--effwerk-menu-item-padding-x, 14px);
        border-bottom: 1px solid var(--effwerk-border-soft);
        max-width: calc(100vw - 40px);
      }
      .search effwerk-icon {
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        flex: none;
        color: var(--effwerk-icon);
      }
      .search .field {
        position: relative;
        align-self: stretch;
        flex: 1 1 auto;
        min-width: 0;
      }
      .search .sizer {
        display: block;
        height: 0;
        overflow: hidden;
        visibility: hidden;
        white-space: pre;
        font-family: var(--effwerk-font);
        font-size: 14px;
      }
      .search effwerk-icon-button.idle {
        visibility: hidden;
      }
      .search input {
        -webkit-user-select: text;
        user-select: text;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 14px;
        line-height: 1;
        outline: none;
      }
      .search input::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      .empty-hint {
        display: flex;
        align-items: center;
        height: var(--effwerk-menu-item-height, 40px);
        padding-inline: var(--effwerk-menu-item-padding-x, 14px);
        color: var(--effwerk-text-muted);
        font-size: 14px;
        white-space: nowrap;
      }
      .scroll::part(viewport) {
        scroll-snap-type: y mandatory;
      }
      li {
        scroll-snap-align: start;
      }
      button {
        border-radius: var(--effwerk-menu-item-radius, var(--effwerk-radius));
        display: flex;
        align-items: center;
        justify-content: var(--effwerk-menu-item-align, flex-start);
        width: 100%;
        box-sizing: border-box;
        padding-inline: var(--effwerk-menu-item-padding-x, 14px);
        white-space: nowrap;
        height: var(--effwerk-menu-item-height, 40px);
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 14px;
        line-height: 1;
      }
      button > span {
        ${h}
      }
      @media (hover: hover) and (pointer: fine) {
        button:hover:not(:disabled):not(.is-selected) {
          background: var(--effwerk-menu-item-hover, var(--effwerk-fill-hover-raised));
        }
      }
      button.is-selected {
        background: var(--effwerk-menu-item-selected, var(--effwerk-fill-selected-raised));
        box-shadow: inset 0 0 0 1px var(--effwerk-menu-item-selected-border, var(--effwerk-border-button-strong));
      }
      button:disabled {
        color: var(--effwerk-text-placeholder);
      }
      button:focus {
        outline: none;
      }
      ul.ring button:focus {
        outline: 2px solid var(--effwerk-brand);
        outline-offset: -2px;
      }
      .scroll.two-line {
        --effwerk-menu-item-height: 52px;
      }
      ul.two-line > li.one > button {
        height: 40px;
      }
      ul.two-line {
        width: max-content;
        --effwerk-menu-item-align: flex-start;
      }
      .two {
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;
        text-align: left;
        text-box: none;
      }
      .two > span {
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        white-space: nowrap;
        ${h}
      }
      .two > .sub {
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      button:disabled .two > .sub {
        color: var(--effwerk-text-placeholder);
      }
      button:has(.count) {
        gap: 15px;
      }
      .count {
        flex: none;
        margin-left: auto;
        color: var(--effwerk-text-count);
        font-variant-numeric: tabular-nums;
        ${h}
      }
      .count.span {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .count effwerk-icon {
        --effwerk-icon-width: 16px;
        --effwerk-icon-height: 16px;
      }
      button:has(.icon) {
        gap: 10px;
      }
      .icon {
        flex: none;
        width: 20px;
        height: 20px;
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        color: var(--effwerk-icon);
      }
      button:disabled .icon {
        opacity: 0.4;
      }
      ul.iconed {
        --effwerk-menu-item-align: flex-start;
      }
      button:disabled .count {
        color: var(--effwerk-text-placeholder);
      }
      button:has(.dot) {
        gap: 8px;
      }
      .dot {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--c, transparent);
      }
      button:disabled .dot {
        opacity: 0.4;
      }
      .count .cdot {
        display: block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--c);
      }
      button:disabled .cdot {
        opacity: 0.4;
      }
      button[data-on] {
        position: relative;
      }
      button[data-on]::before {
        content: '';
        position: absolute;
        left: 3px;
        top: 50%;
        width: 2px;
        height: 16px;
        margin-top: -8px;
        border-radius: 1px;
        background: var(--effwerk-green);
      }
      .sr {
        ${y}
      }
      button:has(.dot) .count {
        margin-left: auto;
        padding-left: 7px;
      }
      ul.counts .count.num {
        min-width: 4ch;
        text-align: end;
      }
      .count .bone {
        width: 22px;
        height: 10px;
        margin-left: auto;
      }
      ul:not(.multi) button.is-selected .count .bone {
        background: var(--effwerk-border-button-strong);
      }
      ul.multi button.is-selected {
        background: transparent;
        box-shadow: none;
      }
      @media (hover: hover) and (pointer: fine) {
        ul.multi button.is-selected:hover:not(:disabled) {
          background: var(--effwerk-menu-item-hover, var(--effwerk-fill-hover-raised));
        }
      }
      button:has(.cbox) {
        gap: 10px;
      }
      button:has(.cbox) .dot {
        margin-right: -2px;
      }
      button:has(.cbox) .count {
        padding-left: 5px;
      }
      ul button {
        ${C}
      }
      ul button:disabled {
        pointer-events: none;
      }
    `];constructor(){super(),this.items=[],this.selected=void 0,this.placement="cover-end",this.open=!1,this.searchable=!1,this.searchPlaceholder="",this.multiple=!1,this.counting=!1}#o(e){return this.multiple?[].concat(this.selected??[]).includes(e.value):e.value===this.selected}#l="";get#e(){return this.#l}set#e(e){const o=this.#l;this.#l=e,p(this,"#query",o,e)}#a=!1;get#t(){return this.#a}set#t(e){const o=this.#a;this.#a=e,p(this,"#ring",o,e)}#c=-1/0;#n=null;#r=void 0;connectedCallback(){super.connectedCallback(),R(this)}disconnectedCallback(){super.disconnectedCallback(),B(this)}willUpdate(e){if(e.has("open")&&!this.open&&(this.#n=null),e.has("open")&&this.open&&(this.#e="",this.#t=!1,this.#c=-1/0),this.#r=void 0,e.has("items")&&this.open){const n=[...this.renderRoot.querySelectorAll('li > button[role^="menuitem"]')].indexOf(this.renderRoot.activeElement),i=e.get("items")??[];n>=0&&n<i.length&&(this.#r={value:i[n].value})}}#m(){const e=this.#n,o=this.#r;if(this.#n=null,this.#r=void 0,!this.open)return;const n=[...this.renderRoot.querySelectorAll('li > button[role^="menuitem"]')],i=this.renderRoot.activeElement;if(o){const f=this.items.findIndex(m=>m.value===o.value),a=n[f];if(a&&!a.disabled){i!==a&&(a.focus({preventScroll:!0}),this.#s(a));return}}if(e==null||e<0||i&&!i.disabled&&!o)return;const s=this.#i(),t=s[Math.min(e,s.length-1)];t&&(t.focus({preventScroll:!0}),this.#s(t))}#h(e){const o=this.searchable?this.#e.trim().toLowerCase():"";return!o||e.pinned||A(e,o)}updated(e){e.has("items")&&this.#m(),!(!e.has("open")||!this.open)&&(this.#y(),this.#b())}async#b(){if(await this.#w?.updateComplete,!this.open)return;const e=this.#d({preventScroll:!0});w(e)&&(this.#t=!0)}#u(){this.renderRoot.querySelector(".search input")?.focus({preventScroll:!0})}#g(e){this.#e=e.target.value,this.updateComplete.then(()=>{const o=this.renderRoot.querySelector(".scroll")?.viewport;o&&(o.scrollTop=0)})}#k(){this.#e="",this.#u()}#x(e){if(e.key==="Tab"){this.hide();return}if(e.altKey||e.ctrlKey||e.metaKey||e.key!=="ArrowDown"&&e.key!=="Enter")return;const o=this.#i(),n=o[0];if(n){if(e.preventDefault(),e.key==="Enter"){(this.#e.trim()?o.find(s=>!s.hasAttribute("data-pinned")):n)?.click();return}n.focus({preventScroll:!0}),this.#s(n)}}#d(e){const o=this.#i(),n=o.find(i=>i.classList.contains("is-selected"))??o[0];return n?.focus(e),n}focus(e){if(this.open){w(this.#d(e))&&(this.#t=!0);return}this.querySelector(':scope > [slot="anchor"]')?.focus(e)}#i(){return[...this.renderRoot.querySelectorAll('li:not(.out) > button[role^="menuitem"]')].filter(e=>!e.disabled)}#v(e){if(e.key==="Tab"){this.hide();return}if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key.length===1&&e.key!==" "&&(this.#c=e.timeStamp),e.key==="Enter"&&e.timeStamp-this.#c<500){e.preventDefault();return}if(this.searchable&&e.key.length===1&&e.key!==" "&&e.target?.closest?.(".search")==null){this.#u();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;this.#t=!0;const o=this.#i();if(!o.length)return;e.preventDefault();const n=o.indexOf(e.target);if(this.searchable&&e.key==="ArrowUp"&&n===0){this.#u();return}let i=0;e.key==="End"?i=o.length-1:e.key==="ArrowDown"?i=(n+1)%o.length:e.key==="ArrowUp"&&(i=n<0?o.length-1:(n-1+o.length)%o.length),o[i].focus({preventScroll:!0}),this.#s(o[i])}#s(e){const o=this.renderRoot.querySelector(".scroll")?.viewport;if(!o)return;const n=o.getBoundingClientRect(),i=e.getBoundingClientRect();i.top<n.top?o.scrollTop-=n.top-i.top:i.bottom>n.bottom&&(o.scrollTop+=i.bottom-n.bottom)}async#y(){const e=this.renderRoot.querySelector(".scroll"),o=this.renderRoot.querySelector(".is-selected");if(!e||!o)return;e.viewport||await e.updateComplete;const n=e.viewport;if(!n||!this.open)return;let i=n.getBoundingClientRect();if(!i.height&&(await new Promise(f=>requestAnimationFrame(f)),!this.open||(i=n.getBoundingClientRect(),!i.height)))return;const s=o.getBoundingClientRect(),t=n.scrollTop+s.top-i.top-(i.height-s.height)/2;n.scrollTop=Math.max(0,Math.round(t/this.#p)*this.#p)}get#p(){const e=this.renderRoot.querySelectorAll("li:not(.out)");if(e.length>1){const o=e[1].getBoundingClientRect().top-e[0].getBoundingClientRect().top;if(o>0)return o}return e[0]?.getBoundingClientRect().height||1}get#w(){return this.renderRoot.querySelector("effwerk-popover")}hide(){this.#n=null,this.#w?.hide()}#$(e){e.disabled||(this.multiple?this.#n=this.#i().indexOf(this.renderRoot.activeElement):this.hide(),this.dispatchEvent(new CustomEvent("effwerk-select",{detail:{value:e.value},bubbles:!0,composed:!0})))}render(){const e=this.items.some(t=>t.sublabel)?"two-line":"",o=this.items.some(t=>t.color),n=this.items.some(t=>t.icon),i=this.searchable&&!this.items.some(t=>this.#h(t)),s=this.counting||this.items.some(t=>!t.countColor&&u.#f(t.count));return r`
      <effwerk-popover
        placement=${this.placement}
        .open=${this.open}
        @effwerk-open=${()=>this.open=!0}
        @effwerk-close=${()=>this.open=!1}
      >
        <slot name="anchor" slot="anchor"></slot>
        ${this.searchable?this.#S():""}
        <!-- no-focus：项自己用方向键移焦点，项多了溢出时滚动口也不自己进 Tab 序列（见 effwerk-scroll） -->
        <effwerk-scroll class="scroll ${e}" axis="y" no-focus>
        <ul role="menu" class=${[e,n?"iconed":"",this.multiple?"multi":"",s?"counts":"",this.#t?"ring":""].filter(Boolean).join(" ")} @keydown=${this.#v}>
          ${i?r`<li role="none"><div class="empty-hint">${c("No matches")}</div></li>`:""}
          ${this.items.map(t=>r`
              <li role="none" class=${[this.#h(t)?"":"out",e&&!t.sublabel?"one":""].filter(Boolean).join(" ")}>
                <button
                  role=${this.multiple?"menuitemcheckbox":"menuitem"}
                  tabindex="-1"
                  class=${this.#o(t)?"is-selected":""}
                  aria-current=${!this.multiple&&this.#o(t)?"true":"false"}
                  aria-checked=${this.multiple?t.mixed?"mixed":String(this.#o(t)):k}
                  ?disabled=${t.disabled}
                  ?data-pinned=${t.pinned}
                  ?data-on=${t.on}
                  @click=${()=>this.#$(t)}
                >
                  ${this.multiple?r`<span class="cbox ${this.#o(t)||t.mixed?"on":""}" aria-hidden="true">${t.mixed?r`<effwerk-icon name="remove" size="16"></effwerk-icon>`:this.#o(t)?r`<effwerk-icon name="check" size="16"></effwerk-icon>`:""}</span>`:""}
                  ${t.color?r`<span class="dot" aria-hidden="true" style=${"--c:"+d(t.color)}></span>`:o?r`<span class="dot" aria-hidden="true"></span>`:""}
                  ${t.icon?r`<effwerk-icon class="icon" name=${t.icon} aria-hidden="true"></effwerk-icon>`:n?r`<span class="icon" aria-hidden="true"></span>`:""}
                  ${t.sublabel?r`<span class="two"><span>${t.label}</span> <span class="sub">${t.sublabel}</span></span>`:r`<span>${t.label}</span>`}
                  ${t.on?r`<span class="sr">${c("(on)")}</span>`:""}
                  ${t.countColor?r` <span class="count"
                        ><span class="cdot" role="img" aria-label=${t.count??""} title=${t.count??""} style=${"--c:"+d(t.countColor)}></span
                      ></span>`:Array.isArray(t.count)?r` <span class="count span"
                        >${t.count[0]}<effwerk-icon name="commit" aria-hidden="true"></effwerk-icon>${t.count[1]}</span
                      >`:t.count!=null&&t.count!==""?r` <span class=${u.#f(t.count)?"count num":"count"}>${t.count}</span>`:this.counting?r` <span class="count num" aria-hidden="true"><span class="bone"></span></span>`:""}
                </button>
              </li>
            `)}
        </ul>
        </effwerk-scroll>
      </effwerk-popover>
    `}#S(){const e=this.searchPlaceholder||c("Type a keyword");return r`
      <div class="search">
        <effwerk-icon name="manage_search" aria-hidden="true"></effwerk-icon>
        <span class="field">
          <span class="sizer" aria-hidden="true">${e}</span>
          <input
            type="text"
            .value=${this.#e}
            placeholder=${e}
            aria-label=${c("Search options")}
            autocomplete="off"
            @input=${this.#g}
            @keydown=${this.#x}
          />
        </span>
        <effwerk-icon-button
          class=${this.#e?"":"idle"}
          icon="close"
          tone="plain"
          size="24"
          icon-size="14"
          label=${c("Clear keyword")}
          aria-hidden=${this.#e?"false":"true"}
          @click=${this.#k}
        ></effwerk-icon-button>
      </div>
    `}}customElements.get("effwerk-menu")||customElements.define("effwerk-menu",u);export{u as EffwerkMenu};
