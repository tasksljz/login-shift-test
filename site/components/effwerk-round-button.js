/*! © 2026 effwerk · build login-test */
import{LitElement as r,html as t,css as i,nothing as n}from"../lit.js";import{tokens as l,resetButton as s,tooltip as f}from"./theme.js";import"./effwerk-icon.js";import{watchTip as a}from"./utils/tooltip.js";class c extends r{static properties={icon:{type:String},color:{type:String,reflect:!0},size:{type:Number},iconSize:{type:Number,attribute:"icon-size"},disabled:{type:Boolean,reflect:!0},label:{type:String}};static styles=[l,s,f,i`
      :host {
        display: inline-block;
        position: relative;
      }
      button {
        --fill: var(--effwerk-grey);
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: var(--effwerk-round-size, 32px);
        height: var(--effwerk-round-size, 32px);
        border: 1px solid color-mix(in srgb, var(--fill) 85%, black);
        border-radius: 50%;
        background: var(--fill);
        color: var(--effwerk-text-on-fill);
      }
      :host([color='green']) button {
        --fill: var(--effwerk-green);
      }
      :host([color='red']) button {
        --fill: var(--effwerk-red);
      }
      :host([color='ink']) button {
        --fill: var(--effwerk-ink);
      }
      :host([color='dark']) button {
        --fill: var(--effwerk-fill-overlay);
      }
      @media (hover: hover) and (pointer: fine) {
        :host([color='dark']) button:hover {
          background: var(--effwerk-fill-overlay-strong);
          filter: none;
        }
      }
      :host([color='dark']) button:active {
        background: var(--effwerk-fill-overlay-strong);
        filter: none;
      }
      @media (hover: hover) and (pointer: fine) {
        button:hover {
          filter: brightness(0.92);
        }
      }
      button:active {
        filter: brightness(0.85);
      }
      button:disabled {
        opacity: 0.45;
        filter: none;
      }
      effwerk-icon {
        display: block;
        flex: none;
      }
    `];constructor(){super(),this.icon="check",this.color="grey",this.size=0,this.iconSize=0,this.disabled=!1,this.label="",a(this)}focus(e){this.renderRoot?.querySelector("button")?.focus(e)}render(){const e=this.size||32,o=this.iconSize||Math.round(e*.625);return t`
      <button
        style=${"--effwerk-round-size:"+e+"px"}
        ?disabled=${this.disabled}
        aria-label=${this.label||n}
      >
        <effwerk-icon name=${this.icon} .size=${o}></effwerk-icon>
      </button>
      ${this.label?t`<span class="tip" popover="manual">${this.label}</span>`:""}
    `}}customElements.get("effwerk-round-button")||customElements.define("effwerk-round-button",c);export{c as EffwerkRoundButton};
