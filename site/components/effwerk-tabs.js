/*! © 2026 effwerk · build login-test */
import{LitElement as d,html as l,css as f,nothing as c,repeat as u}from"../lit.js";import{tokens as b,resetButton as h,registerArialCjk as k,trimLine as g}from"./theme.js";import"./effwerk-scroll.js";import{deepActiveElement as p}from"./utils/focus.js";class y extends d{static properties={tabs:{attribute:!1},selected:{type:String,reflect:!0},label:{type:String}};static styles=[b,h,f`
      :host {
        display: block;
        box-sizing: border-box;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        font-family: var(--effwerk-font);
      }
      .strip {
        display: flex;
        gap: 10px;
        padding: 14px;
        min-width: max-content;
      }
      .tab {
        flex: none;
        height: 38px;
        padding: 0 14px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-field);
        color: var(--effwerk-text);
        font-family: var(--effwerk-font-centered);
        font-size: 15px;
        line-height: 1;
      }
      .tab > span {
        display: block;
        ${g}
      }
      @media (hover: hover) and (pointer: fine) {
        .tab:hover {
          background: var(--effwerk-fill);
        }
      }
      .tab[aria-selected='true'] {
        border-color: var(--effwerk-border-button-strong);
        background: var(--effwerk-fill-button);
      }
      .tab:disabled {
        opacity: 0.55;
      }
      @media (hover: hover) and (pointer: fine) {
        .tab:disabled:not([aria-selected='true']):hover {
          background: var(--effwerk-field);
        }
      }
    `];constructor(){super(),this.tabs=[],this.selected="",this.label=""}connectedCallback(){super.connectedCallback(),k()}#e=null;get#t(){const e=new Set,n=[],t=(this.tabs??[]).filter(s=>{const i=String(s.key);return e.has(i)?(n.push(i),!1):(e.add(i),!0)}),r=n.length?JSON.stringify([...new Set(n)]):"";return r&&r!==this.#r&&console.warn("effwerk-tabs 的 key 重复："+[...new Set(n)].join("、")+"。重复的页签只保留第一个，其余不显示（key 按 String() 比）。",this),this.#r=r,t}#r="";#n(e){return(e.find(t=>String(t.key)===String(this.selected)&&!t.disabled)??e.find(t=>!t.disabled))?.key}willUpdate(e){if(!e.has("tabs"))return;const n=this.renderRoot?.activeElement;this.#e=n?.classList?.contains("tab")?n.dataset.key:null}updated(){const e=this.#e;if(this.#e=null,e==null)return;const n=p();if(n&&n!==document.body)return;const t=[...this.renderRoot.querySelectorAll(".tab")],r=this.#n(this.#t);(t.find(i=>i.dataset.key===e&&!i.disabled)??(r==null?void 0:t.find(i=>i.dataset.key===String(r))))?.focus({preventScroll:!0})}focus(e){this.renderRoot?.querySelector('.tab[tabindex="0"]')?.focus(e)}#i(e){String(e)!==String(this.selected)&&(this.selected=e,this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:e},bubbles:!0,composed:!0})))}#s(e){if(e.altKey||e.ctrlKey||e.metaKey||!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;const t=[...this.renderRoot.querySelectorAll(".tab")].filter(a=>!a.disabled);if(!t.length)return;const r=t.indexOf(e.target);let s=0;e.key==="End"?s=t.length-1:e.key==="ArrowRight"?s=(r+1)%t.length:e.key==="ArrowLeft"&&(s=r<0?t.length-1:(r-1+t.length)%t.length),e.preventDefault();const i=t[s];i.focus();const o=this.#t.find(a=>String(a.key)===i.dataset.key);o&&this.#i(o.key)}render(){const e=this.#t,n=this.#n(e),t=n==null?null:String(n);return l`
      <effwerk-scroll axis="x">
        <nav class="strip" role="tablist" aria-label=${this.label||c} @keydown=${this.#s}>
          ${u(e,r=>String(r.key),r=>l`
              <button
                class="tab"
                data-key=${r.key}
                role="tab"
                aria-selected=${String(r.key)===String(this.selected)?"true":"false"}
                tabindex=${String(r.key)===t?"0":"-1"}
                ?disabled=${!!r.disabled}
                @click=${()=>this.#i(r.key)}
              >
                <span>${r.label}</span>
              </button>
            `)}
        </nav>
      </effwerk-scroll>
    `}}customElements.get("effwerk-tabs")||customElements.define("effwerk-tabs",y);export{y as EffwerkTabs};
