/*! © 2026 effwerk · build login-test */
import{LitElement as E,html as l,css as C,nothing as n}from"../lit.js";import{tokens as z,resetButton as q,trimTextBox as x,trimLine as g,fieldLabel as A,fieldHint as R,fieldHelp as B,registerArialCjk as L,fieldRequired as O,fieldError as D,searchInput as j,checkMark as N,pickOption as P}from"./theme.js";import"./effwerk-scroll.js";import{showScrim as T,hideScrim as k,scrimOwner as M,isScrim as H}from"./utils/scrim.js";import{resolveFlip as I,anchorVisible as V,clampToViewport as y,viewportRect as K,watchLayout as U,placeFixed as Y,scrollMovesAnchor as G,scrollSnapshot as X,scrolledSince as F,OPEN_GRACE as _,MARGIN as u}from"./utils/placement.js";import{stateChanged as b}from"./utils/state.js";import{DASH as W}from"./utils/format.js";import{FormControl as Z}from"./utils/formControl.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import{T as c,subscribe as J,unsubscribe as Q}from"./utils/i18n.js";function ee(f,e){return String(f.label).toLowerCase().includes(e)||f.sublabel!=null&&String(f.sublabel).toLowerCase().includes(e)?!0:(f.keywords==null?[]:[].concat(f.keywords)).some(i=>String(i).toLowerCase().includes(e))}class te extends Z(E){static properties={options:{attribute:!1},value:{type:String},multiple:{type:Boolean,reflect:!0},values:{attribute:!1},selectAll:{type:Boolean,attribute:"select-all"},placeholder:{type:String},variant:{type:String,reflect:!0},icon:{type:String,reflect:!0},modal:{type:Boolean,reflect:!0},searchable:{type:Boolean,reflect:!0},showSublabel:{type:Boolean,attribute:"show-sublabel",reflect:!0},searchPlaceholder:{type:String,attribute:"search-placeholder"},width:{type:Number},label:{type:String},field:{type:String},hint:{type:String},help:{type:String},required:{type:Boolean},error:{type:String},ariaLabel:{type:String,attribute:"aria-label"},disabled:{type:Boolean,reflect:!0},open:{type:Boolean,reflect:!0}};static styles=[z,q,N,C`
      :host {
        display: inline-block;
        position: relative;
        font-family: var(--effwerk-font);
        --effwerk-select-font: var(--effwerk-font-centered);
      }
      label {
        ${A}
      }
      .required {
        ${O}
      }
      .hint {
        ${R}
      }
      .anchor {
        display: block;
        position: relative;
      }
      .box {
        display: flex;
        align-items: center;
        gap: 15px;
        box-sizing: border-box;
        width: var(--effwerk-select-width, auto);
        max-width: 100%;
        height: var(--effwerk-select-height, 44px);
        padding: 0 15px 0 15px;
        border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-select-box-background, var(--effwerk-input-background, light-dark(#ffffff, #141414)));
        color: var(--effwerk-text);
        font-family: var(--effwerk-select-font);
        font-size: var(--effwerk-select-font-size, 14px);
        line-height: 1;
        text-align: left;
      }
      .box:disabled {
        color: var(--effwerk-text-placeholder);
        background: var(--effwerk-fill-input);
      }
      .label {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        white-space: nowrap;
        ${g}
      }
      .label.empty {
        color: var(--effwerk-text-placeholder);
      }
      .field {
        flex: none;
        margin-inline-end: -7px;
        font-size: 13px;
        color: var(--effwerk-text-muted);
        white-space: nowrap;
        ${g}
      }
      effwerk-icon {
        --effwerk-icon-width: calc(var(--effwerk-select-chevron, 14px) * 4 / 7);
        --effwerk-icon-height: var(--effwerk-select-chevron, 14px);
        --effwerk-icon-size: calc(var(--effwerk-select-chevron, 14px) * 10 / 7);
        color: var(--effwerk-text);
      }
      .chevron {
        flex: none;
        display: block;
        width: calc(var(--effwerk-select-chevron, 14px) * 4 / 7);
        height: var(--effwerk-select-chevron, 14px);
        fill: currentColor;
        color: var(--effwerk-text);
      }
      .lead {
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        flex: none;
        margin-right: -5px;
        color: var(--effwerk-select-icon-color, var(--effwerk-text));
      }
      .box:disabled effwerk-icon,
      .box:disabled .chevron {
        color: var(--effwerk-text-placeholder);
        opacity: 0.5;
      }
      .lead-row {
        display: flex;
        flex: none;
        align-items: center;
        box-sizing: border-box;
        height: calc(var(--effwerk-select-height, 44px) - 2px);
        padding: 0 17px;
      }
      .lead-row .lead {
        --effwerk-icon-width: 16px;
        --effwerk-icon-height: 16px;
        margin-right: 0;
      }
      .panel.y-bottom .lead-row {
        order: 1;
      }
      .panel {
        --effwerk-option-height: 40px;
        --effwerk-option-gap: 8px;
        font-family: var(--effwerk-select-font);
        --effwerk-list-padding: 5px;
        position: fixed;
        inset: auto;
        top: 0;
        left: 0;
        margin: 0;
        padding: 0;
        overflow: visible;
        color: inherit;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        max-width: calc(100vw - var(--effwerk-select-panel-inset, 40px));
        border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
        box-shadow: var(--effwerk-shadow);
      }
      .search {
        display: flex;
        flex: none;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: calc(var(--effwerk-option-height) + 12px);
        padding: 0 12px;
        border-bottom: 1px solid var(--effwerk-border-soft);
      }
      .search effwerk-icon {
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        color: var(--effwerk-icon);
      }
      .search input {
        ${j}
      }
      .search input::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      .empty-hint {
        padding: 0 12px;
        color: var(--effwerk-text-muted);
        font-size: var(--effwerk-select-font-size, 14px);
        line-height: var(--effwerk-option-height);
        white-space: nowrap;
      }
      .list {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .scroll {
        flex: 1 1 auto;
        min-height: 0;
        padding: var(--effwerk-list-padding);
        max-height: min(
          calc(
            var(--effwerk-select-max-items, 6) *
              (var(--effwerk-option-height) + var(--effwerk-option-gap)) -
              var(--effwerk-option-gap)
          ),
          60vh
        );
        max-height: min(
          calc(
            var(--effwerk-select-max-items, 6) *
              (var(--effwerk-option-height) + var(--effwerk-option-gap)) -
              var(--effwerk-option-gap)
          ),
          60dvh
        );
      }
      .scroll::part(viewport) {
        overscroll-behavior: contain;
        scroll-snap-type: y mandatory;
      }
      :host(:not([open])) .panel {
        display: none;
      }
      li {
        scroll-snap-align: start;
      }
      li + li {
        margin-top: var(--effwerk-option-gap);
      }
      .option {
        cursor: default;
        display: flex;
        align-items: center;
        justify-content: var(--effwerk-select-option-align, flex-start);
        box-sizing: border-box;
        width: var(--effwerk-select-option-width, 100%);
        height: var(--effwerk-option-height);
        padding: 0 12px;
        border-radius: var(--effwerk-radius);
        color: var(--effwerk-text);
        font-size: var(--effwerk-select-font-size, 14px);
        line-height: 1;
        white-space: nowrap;
      }
      .option > span {
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        ${x}
      }
      .option.active {
        background: var(--effwerk-fill-hover);
      }
      .option[aria-selected='true'] {
        background: var(--effwerk-fill-selected);
        box-shadow: inset 0 0 0 1px var(--effwerk-border-button-strong);
      }
      :host([multiple]) .option {
        gap: 10px;
      }
      :host([multiple]) .option[aria-selected='true'] {
        background: none;
        box-shadow: none;
      }
      :host([multiple]) .option.active {
        background: var(--effwerk-fill-hover);
      }
      @media (hover: hover) and (pointer: fine) {
        .option.all:hover:not(:disabled) {
          background: var(--effwerk-fill-hover);
        }
      }
      .all-row {
        flex: none;
        padding: var(--effwerk-list-padding);
        border-bottom: 1px solid var(--effwerk-border-soft);
      }
      .option {
        ${P}
      }
      .option:disabled {
        pointer-events: none;
        color: var(--effwerk-text-placeholder);
        background: none;
      }
      .panel.two-line {
        --effwerk-option-height: 52px;
        --effwerk-option-gap: 4px;
      }
      .panel.two-line li.one .option {
        height: 40px;
      }
      .panel.two-line li.one + li.one {
        margin-top: 8px;
      }
      .option > .two {
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;
        overflow: visible;
        text-box: none;
        text-align: left;
      }
      .two > span {
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        white-space: nowrap;
        ${x}
      }
      .two > .sub {
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      .option:disabled .two > .sub {
        color: var(--effwerk-text-placeholder);
      }
      .label > .sub {
        margin-left: 8px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      :host([icon]:not([icon='']):not([variant='compact'])) .box {
        padding: 0 8px 0 6px;
      }
      :host([icon]:not([icon='']):not([variant='compact'])) .lead-row {
        padding: 0 8px;
      }
      :host([variant='compact']) .box {
        width: var(--effwerk-select-width, auto);
        height: 34px;
        gap: 6px;
        padding: 0 7px 0 10px;
        border-color: transparent;
        background: var(--effwerk-fill-stepper);
        font-size: 15px;
      }
      :host([variant='compact']) .panel {
        --effwerk-option-height: 32px;
        --effwerk-option-gap: 6px;
        --effwerk-list-padding: 6px;
      }
      :host([variant='compact']) .lead-row {
        height: 32px;
        padding: 0 12px;
      }
      :host([variant='compact']) .box .lead {
        margin-right: 4px;
      }
      :host([variant='compact']) .search {
        height: 34px;
        gap: 6px;
        padding: 0 10px;
      }
      :host([variant='compact']) .search input,
      :host([variant='compact']) .empty-hint {
        font-size: 14px;
      }
      :host([variant='compact']) .option {
        width: 100%;
        padding: 0 10px;
        font-size: 14px;
      }
      :host([modal][open]) {
        z-index: var(--effwerk-select-z, 901);
      }
      .box.is-error {
        border-color: var(--effwerk-red);
      }
      .error {
        ${D}
      }
      .help-text {
        ${B}
      }
      label {
        grid-row: 1;
        align-self: end;
      }
      .anchor {
        grid-row: 2;
      }
      .below {
        grid-row: 3;
      }
    `];#w;#b=0;#h=new Map;#l=null;#f;#c;get#e(){return this.#c}set#e(e){const t=this.#c;this.#c=e,b(this,"#active",t,e)}#p;get#t(){return this.#p}set#t(e){const t=this.#p;this.#p=e,b(this,"#query",t,e)}#d;get#o(){return this.#d}set#o(e){const t=this.#d;this.#d=e,b(this,"#flipX",t,e)}#u;get#i(){return this.#u}set#i(e){const t=this.#u;this.#u=e,b(this,"#flipY",t,e)}constructor(){super(),this.options=[],this.value="",this.placeholder="",this.variant="",this.icon="",this.modal=!1,this.showSublabel=!1,this.searchPlaceholder="",this.width=0,this.label="",this.hint="",this.help="",this.required=!1,this.multiple=!1,this.values=[],this.selectAll=!1,this.error="",this.ariaLabel="",this.disabled=!1,this.open=!1,this.#e=-1,this.#t="",this.#o=!1,this.#i=!1,this.#w=e=>{if(e?.type==="scroll"&&G(this,e)&&F(this.#h,e)&&performance.now()-this.#b>=_){this.hide();return}this.#x()},this.#f=e=>{const t=e.composedPath();this.modal&&M()===this&&H(t[0])||t.includes(this)||this.hide()}}connectedCallback(){super.connectedCallback(),L(),J(this),this.hasUpdated&&this.open&&this.#v()}disconnectedCallback(){super.disconnectedCallback(),Q(this),this.#m(),k(this)}#v(){document.addEventListener("pointerdown",this.#f,!0),this.modal&&T(this,()=>this.hide());const e=this.renderRoot.querySelector(".panel");e?.isConnected&&!e.matches(":popover-open")&&e.showPopover(),this.#b=performance.now(),this.#h=X(this),this.#x(),this.#l?.(),this.#l=U(this,this.#w,{resize:[this.renderRoot.querySelector(".anchor"),e]})}#m(){this.#h=new Map,document.removeEventListener("pointerdown",this.#f,!0),this.#l?.(),this.#l=null;const e=this.renderRoot?.querySelector?.(".panel");e?.matches(":popover-open")&&e.hidePopover()}updated(e){e.has("open")&&(this.open?(this.isConnected&&this.#v(),this.updateComplete.then(()=>this.#R())):(this.#m(),this.#o=!1,this.#i=!1,k(this)))}#x(){if(!this.open)return;const e=this.renderRoot.querySelector(".panel");if(!e?.matches(":popover-open"))return;const t=this.renderRoot.querySelector(".anchor")??this,i=t.getBoundingClientRect();e.style.minWidth=`${i.width}px`,e.style.maxHeight="";const{width:o,height:r}=e.getBoundingClientRect(),a=K(),p=this.getBoundingClientRect().top,s=p<i.top&&p-4-r>=a.top+u?p-4:i.bottom,h=I("cover-start",{top:i.top,bottom:s,left:i.left,right:i.right,width:i.width,height:i.height},{width:o,height:r},4,a);let w=h.y,d=r;const v=a.bottom-u-Math.max(i.top,a.top+u),m=Math.min(i.bottom,a.bottom-u)-(a.top+u);r>v&&r>m&&(w=m>v,d=Math.max(w?m:v,0),e.style.maxHeight=`${d}px`),this.#o=h.x,this.#i=w;const $=w?(d===r?s:i.bottom)-d:i.top,S=h.x?i.right-o:i.left;Y(e,y($,d,a.top,a.bottom),y(S,o,a.left,a.right)),e.style.visibility=V(t,a)?"":"hidden"}async#R(){const e=this.renderRoot.querySelector(".list"),t=this.renderRoot.querySelector(".scroll");t&&!t.viewport&&await t.updateComplete;const i=t?.viewport;if(!e||!i||!this.open||i.scrollHeight<=i.clientHeight)return;const o=e.querySelector(".option"),r=e.querySelector('.option[aria-selected="true"]');if(!o||!r)return;const a=r.offsetTop-o.offsetTop;if(!this.#i){i.scrollTop=a;return}i.scrollTop=a-(i.clientHeight-r.offsetHeight)}get formValue(){return this.multiple?this.values??[]:this.value}set formValue(e){this.multiple?this.values=e:this.value=e}get#a(){return this.searchable??this.options.length>10}#r(e){return(this.values??[]).includes(e.value)}#s(e){return this.required&&this.#r(e)&&(this.values??[]).length===1}#g(e){const t=new Set(e),i=this.options.map(r=>r.value).filter(r=>t.has(r)),o=new Set(i);return[...i,...[...t].filter(r=>!o.has(r))]}get#k(){if(!this.required)return!1;const e=new Set(this.#n.map(t=>t.value));return(this.values??[]).every(t=>e.has(t))}#y(e){this.values=e,this.error="",this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{values:e},bubbles:!0,composed:!0}))}get#n(){return this.visibleOptions.filter(e=>!e.disabled)}get#$(){const e=this.#n,t=e.filter(i=>this.#r(i)).length;return t===0?"none":t===e.length?"all":"some"}#B(){const e=this.#n,t=this.#$,i=this.values??[];let o;if(t==="all"){if(this.#k)return;const r=new Set(e.map(a=>a.value));o=i.filter(a=>!r.has(a))}else o=this.#g([...i,...e.map(r=>r.value)]);this.#y(o),this.updateComplete.then(()=>{const r=this.renderRoot.activeElement;this.open&&this.renderRoot.querySelector(".option.all")?.disabled&&(!r||r.disabled)&&this.focus({preventScroll:!0})})}#S(e,t,i){return l`<span class="cbox ${e||t?"on":""} ${i?"off":""}" aria-hidden="true">${t?l`<effwerk-icon name="remove" .size=${16}></effwerk-icon>`:e?l`<effwerk-icon name="check" .size=${16}></effwerk-icon>`:""}</span>`}get selected(){return this.options.find(e=>e.value===this.value)}get visibleOptions(){const e=this.#a?this.#t.trim().toLowerCase():"";return e?this.options.filter(t=>ee(t,e)):this.options}show(){this.isDisabled||(this.#t="",this.#e=this.options.findIndex(e=>e.value===this.value),this.open=!0,this.#a&&this.updateComplete.then(()=>this.focus({preventScroll:!0})))}#E(){this.renderRoot.querySelector(".search input")?.focus()}#L(e){this.#t=e.target.value;const t=this.visibleOptions;this.#e=t.findIndex(i=>!i.disabled&&!(this.multiple&&this.#s(i))),this.updateComplete.then(()=>{const i=this.renderRoot.querySelector(".scroll")?.viewport;i&&(i.scrollTop=0)})}#O(){this.#t="",this.#e=this.options.findIndex(e=>e.value===this.value),this.#E()}#D(e){const t=this.visibleOptions,i=t.length;if(!i)return;let o=this.#e;for(let r=0;r<i;r+=1)if(o=(o+e+i)%i,!t[o].disabled&&!(this.multiple&&this.#s(t[o]))){this.#e=o;return}}hide(){const e=this.renderRoot?.querySelector?.(".panel"),t=!!e&&e.contains(this.renderRoot.activeElement);this.open=!1,t&&this.focus()}focus(e){this.renderRoot?.querySelector(".box")?.focus(e)}#C(e){if(!e.disabled){if(this.multiple){if(this.#s(e))return;const t=this.values??[],i=this.#g(this.#r(e)?t.filter(o=>o!==e.value):[...t,e.value]);this.#y(i);return}this.hide(),e.value!==this.value&&(this.value=e.value,this.error="",this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:e.value,option:e},bubbles:!0,composed:!0})))}}#z(e){const{key:t}=e;if(t==="Escape"&&this.open){this.hide(),e.stopPropagation(),e.preventDefault();return}if(!this.open&&(t==="ArrowDown"||t==="ArrowUp"||t==="Enter"||t===" ")){this.show(),e.preventDefault();return}if(this.open){if(this.#a&&!this.#A(e)&&t.length===1&&t!==" "&&!e.altKey&&!e.ctrlKey&&!e.metaKey){this.#E();return}if(t==="ArrowDown"||t==="ArrowUp")this.#D(t==="ArrowDown"?1:-1),e.preventDefault();else if(t==="Enter"||t===" "&&!this.#A(e)){const i=this.visibleOptions[this.#e];i&&this.#C(i),e.preventDefault()}}}#j(e){e.key!=="Escape"||!this.open||(this.hide(),e.stopPropagation(),e.preventDefault())}get#q(){return this.open&&this.#e>=0&&this.#e<this.visibleOptions.length?"option-"+this.#e:n}#A(e){return e.target?.closest?.(".search")!=null}render(){const e=this.selected,t=this.visibleOptions,i=this.multiple?this.options.filter(s=>this.#r(s)):[],o=this.multiple&&this.selectAll?this.#$:"",r=o&&(this.#n.length===0||o==="all"&&this.#k),a=this.width?`--effwerk-select-width:${this.width}px`:"",p=this.label?l`<label for="control">
          ${this.required?l`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?l`<span class="hint">${this.hint}</span>`:""}
        </label>`:"";return l`
      ${p}
      <div class="anchor" style=${a}>
        <button
          id="control"
          class="box ${this.shownError?"is-error":""}"
          aria-invalid=${this.shownError?"true":"false"}
          aria-describedby=${[this.help?"help-text":"",this.shownError?"error":""].filter(Boolean).join(" ")||n}
          ?disabled=${this.isDisabled}
          aria-label=${this.label||!this.ariaLabel?n:this.ariaLabel}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="listbox"
          aria-activedescendant=${this.#q}
          @click=${()=>this.open?this.hide():this.show()}
          @keydown=${this.#z}
        >
          ${this.icon?l`<effwerk-icon class="lead" name=${this.icon} aria-hidden="true"></effwerk-icon>`:n}
          ${this.field?l`<span class="field">${this.field}</span>`:n}<span class="label ${(this.multiple?i.length:e)?"":"empty"}">${this.multiple?i.length?i.map(s=>s.label).join(c(", ")):this.placeholder:e?.label??this.placeholder}${!this.multiple&&this.showSublabel&&e?.sublabel?l`<span class="sub">${e.sublabel}</span>`:n}</span>
          <svg class="chevron" viewBox="288 -816 384 672" aria-hidden="true"><path d="M480-144 318-306l51-51 111 111 111-111 51 51-162 162ZM369-603l-51-51 162-162 162 162-51 51-111-111-111 111Z"/></svg>
        </button>
        <div
          class="panel ${this.options.some(s=>s.sublabel)?"two-line":""} ${this.#i?"y-bottom":"y-top"} ${this.#o?"x-right":"x-left"}"
          popover="manual"
          @keydown=${this.#j}
        >
          ${this.icon?l`<div class="lead-row" aria-hidden="true" @click=${()=>this.hide()}><effwerk-icon class="lead" name=${this.icon}></effwerk-icon></div>`:n}
          ${this.#a?this.#N():""}
          ${o?l`<div class="all-row"><button class="option all" role="option" aria-selected=${o==="all"?"true":"false"}
                ?disabled=${r} @click=${()=>this.#B()}>
                ${this.#S(o==="all",o==="some",r)}<span>${c("Select all")}</span>
              </button></div>`:""}
          <effwerk-scroll class="scroll" axis="y">
            <ul class="list" id="listbox" role="listbox" aria-label=${this.label||this.ariaLabel||n}>
              ${t.length===0?l`<li role="none"><div class="empty-hint">${c("No matches")}</div></li>`:""}
              ${t.map((s,h)=>l`
                  <li role="none" class=${s.sublabel?"two":"one"}>
                    <button
                      id=${"option-"+h}
                      class="option ${h===this.#e?"active":""}"
                      role="option"
                      ?disabled=${s.disabled||this.multiple&&this.#s(s)}
                      aria-selected=${(this.multiple?this.#r(s):s.value===this.value)?"true":"false"}
                      aria-disabled=${s.disabled?"true":"false"}
                      @click=${()=>this.#C(s)}
                      @mouseenter=${()=>s.disabled||(this.#e=h)}
                    >
                      ${this.multiple?this.#S(this.#r(s),!1,s.disabled||this.#s(s)):""}${s.sublabel?l`<span class="two"><span>${s.label}</span> <span class="sub">${s.sublabel}</span></span>`:l`<span>${s.label}</span>`}
                    </button>
                  </li>
                `)}
            </ul>
          </effwerk-scroll>
        </div>
      </div>
      ${this.help||this.shownError?l`<div class="below">
            ${this.help?l`<p class="help-text" id="help-text">${this.help}</p>`:""}${this.shownError?l`<p class="error" id="error" role="alert">${W} ${this.shownError}</p>`:""}
          </div>`:""}
    `}#N(){return l`
      <div class="search">
        <effwerk-icon name="manage_search"></effwerk-icon>
        <input
          type="text"
          .value=${this.#t}
          placeholder=${this.searchPlaceholder||c("Type a keyword")}
          aria-label=${c("Search options")}
          aria-controls="listbox"
          aria-activedescendant=${this.#q}
          autocomplete="off"
          @input=${this.#L}
          @keydown=${this.#z}
        />
        ${this.#t?l`
              <effwerk-icon-button
                icon="close"
                tone="plain"
                size="24"
                icon-size="14"
                label=${c("Clear keyword")}
                @click=${this.#O}
              ></effwerk-icon-button>
            `:""}
      </div>
    `}}customElements.get("effwerk-select")||customElements.define("effwerk-select",te);export{te as EffwerkSelect};
