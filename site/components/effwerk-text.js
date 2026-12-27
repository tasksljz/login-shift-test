/*! © 2026 effwerk · build login-test */
import{LitElement as n,html as a,css as o}from"../lit.js";import{tokens as f,trimTextBox as l}from"./theme.js";class h extends n{static properties={tone:{type:String,reflect:!0}};static styles=[f,o`
      :host {
        display: inline-flex;
        align-items: center;
        gap: var(--effwerk-text-gap, 10px);
        box-sizing: border-box;
        height: var(--effwerk-text-height, 44px);
        padding: var(--effwerk-text-padding, 0 15px);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-tag);
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: var(--effwerk-text-font-size, 15px);
        line-height: 1;
        white-space: nowrap;
        user-select: none;
      }
      .text {
        display: block;
        ${l}
      }
      :host([tone='quiet']) {
        height: var(--effwerk-text-height, 38px);
        padding: var(--effwerk-text-padding, 0 14px);
        background: var(--effwerk-fill);
        font-size: var(--effwerk-text-font-size, 15px);
      }
      :host([data-trailing]) {
        padding-right: var(--effwerk-text-trailing-inset, var(--effwerk-text-auto-inset, 6px));
      }
    `];#t=new ResizeObserver(()=>this.#s());#e=null;constructor(){super(),this.tone=""}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.#i()}disconnectedCallback(){super.disconnectedCallback(),this.#t.disconnect()}firstUpdated(){this.#e=this.renderRoot.querySelector('slot[name="trailing"]'),this.#e.addEventListener("slotchange",()=>this.#i()),this.#i()}#i(){const t=this.#e;if(!(!t||!this.isConnected)){this.#t.disconnect(),this.#t.observe(this);for(const e of t.assignedElements())this.#t.observe(e);this.#s()}}#s(){const t=this.#e;if(!t||!this.isConnected)return;const e=t.assignedElements();if(this.toggleAttribute("data-trailing",e.length>0),!e.length){this.style.removeProperty("--effwerk-text-auto-inset");return}const s=Math.max(...e.map(r=>r.offsetHeight)),i=`${Math.max(0,(this.offsetHeight-s)/2)}px`;this.style.getPropertyValue("--effwerk-text-auto-inset")!==i&&this.style.setProperty("--effwerk-text-auto-inset",i)}render(){return a`<span class="text"><slot></slot></span><slot name="trailing"></slot>`}}customElements.get("effwerk-text")||customElements.define("effwerk-text",h);export{h as EffwerkText};
