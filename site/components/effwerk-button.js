/*! © 2026 effwerk · build login-test */
import{LitElement as e,html as r,css as o}from"../lit.js";import{tokens as i,resetButton as n,trimTextBox as s}from"./theme.js";class l extends e{static formAssociated=!0;#t=typeof this.attachInternals=="function"?this.attachInternals():null;get#e(){return!!this.closest?.("fieldset:disabled")}static properties={color:{type:String,reflect:!0},type:{type:String},disabled:{type:Boolean,reflect:!0}};static styles=[i,n,o`
      :host {
        display: inline-block;
      }
      button {
        --fill: var(--effwerk-green);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        height: var(--effwerk-button-height, 42px);
        padding: 0 calc(var(--effwerk-button-padding-x, 20px) - 1px);
        border: 1px solid color-mix(in srgb, var(--fill) 85%, black);
        border-radius: var(--effwerk-radius);
        background: var(--fill);
        color: var(--effwerk-text-on-fill);
        font-family: var(--effwerk-font);
        font-size: var(--effwerk-button-font-size, 16px);
        line-height: 1;
        letter-spacing: 0.5px;
        white-space: nowrap;
      }
      button > span {
        ${s}
      }
      :host([color='grey']) button {
        --fill: var(--effwerk-grey);
      }
      :host([color='red']) button {
        --fill: var(--effwerk-red);
      }
      :host(:not([color='green']):not([color='grey']):not([color='red'])) button {
        --fill: var(--effwerk-fill-button-outline);
        border-color: var(--effwerk-border-button-outline);
        color: var(--effwerk-text-button-outline);
      }
      @media (hover: hover) and (pointer: fine) {
        button:hover {
          filter: brightness(0.94);
        }
      }
      button:active {
        filter: brightness(0.88);
      }
      button:disabled {
        opacity: 0.45;
        filter: none;
      }
    `];constructor(){super(),this.color="outline",this.type="button",this.disabled=!1,this.addEventListener("click",()=>{const t=this.#t?.form;!t||this.disabled||this.#e||(this.type==="submit"?t.requestSubmit():this.type==="reset"&&t.reset())})}get form(){return this.#t?.form??null}focus(t){this.renderRoot?.querySelector("button")?.focus(t)}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}render(){return r`
      <button type="button" ?disabled=${this.disabled||this.#e}>
        <span><slot></slot></span>
      </button>
    `}}customElements.get("effwerk-button")||customElements.define("effwerk-button",l);export{l as EffwerkButton};
