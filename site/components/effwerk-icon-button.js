/*! © 2026 effwerk · build login-test */
import{LitElement as n,html as i,css as s,nothing as t}from"../lit.js";import{tokens as a,resetButton as f,tooltip as l}from"./theme.js";import"./effwerk-icon.js";import{stateChanged as u}from"./utils/state.js";import{watchTip as p}from"./utils/tooltip.js";import{reducedMotion as o}from"./utils/motion.js";class c extends n{static properties={icon:{type:String},size:{type:Number},iconSize:{type:Number,attribute:"icon-size"},tone:{type:String,reflect:!0},pressed:{type:Boolean,reflect:!0},dot:{type:Boolean,reflect:!0},busy:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},label:{type:String}};static styles=[a,f,l,s`
      :host {
        display: inline-block;
        position: relative;
      }
      button {
        position: relative;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: var(--effwerk-button-size, 32px);
        height: var(--effwerk-button-size, 32px);
        border: 1px solid var(--effwerk-border-button-strong);
        border-radius: var(--effwerk-icon-button-radius, var(--effwerk-radius));
        background: var(--effwerk-fill-button);
        color: var(--effwerk-icon-button-color, var(--effwerk-icon));
      }
      :host([tone='quiet']) button {
        border-color: var(--effwerk-border-button);
        background: var(--effwerk-fill);
      }
      :host([pressed]) button {
        border-color: color-mix(in srgb, var(--effwerk-fill-pressed) 85%, var(--effwerk-shade));
        background: var(--effwerk-fill-pressed);
        color: var(--effwerk-text);
      }
      :host([tone='plain']) button {
        border-color: transparent;
        background: none;
        color: var(--effwerk-icon-button-color, var(--effwerk-text));
      }
      @media (hover: hover) and (pointer: fine) {
        :host(:not([data-no-hover])[tone='plain']) button:hover {
          background: var(--effwerk-icon-button-hover, var(--effwerk-fill));
        }
        :host(:not([data-no-hover])) button:hover {
          filter: brightness(0.95);
        }
        :host(:not([data-no-hover])[tone='plain']) button:hover {
          filter: none;
        }
      }
      button:active {
        filter: brightness(0.9);
      }
      .dot {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--effwerk-green);
        pointer-events: none;
      }
      .spin effwerk-icon {
        animation: effwerk-icon-button-spin 0.8s linear infinite;
      }
      @keyframes effwerk-icon-button-spin {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes effwerk-icon-button-breathe {
        50% {
          opacity: 0.35;
        }
      }
      .spin.calm effwerk-icon {
        animation: effwerk-icon-button-breathe 1.6s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .spin effwerk-icon {
          animation: effwerk-icon-button-breathe 1.6s ease-in-out infinite;
        }
      }
      button:disabled {
        opacity: 0.45;
        filter: none;
      }
    `];constructor(){super(),this.icon="",this.size=0,this.iconSize=0,this.tone="",this.pressed=!1,this.dot=!1,this.busy=!1,this.disabled=!1,this.label="",p(this),this.addEventListener("click",e=>{this.busy&&(e.preventDefault(),e.stopImmediatePropagation())})}#t=!1;get#e(){return this.#t}set#e(e){const r=this.#t;this.#t=e,u(this,"#spinning",r,e)}willUpdate(e){e.has("busy")&&(this.busy?(this.#e=!0,this.#i=o()):this.#e&&o()&&(this.#e=!1))}#i=!1;#o=()=>{this.busy||(this.#e=!1)};focus(e){this.renderRoot?.querySelector("button")?.focus(e)}render(){const e=this.size?`--effwerk-button-size:${this.size}px`:"";return i`
      <button
        style=${e}
        ?disabled=${this.disabled}
        aria-label=${this.label||t}
        aria-pressed=${this.pressed?"true":t}
        aria-busy=${this.busy?"true":t}
        class=${this.#e?this.#i?"spin calm":"spin":""}
        @animationiteration=${this.#o}
      >
        <effwerk-icon name=${this.icon} .size=${this.iconSize}></effwerk-icon>
        ${this.dot?i`<span class="dot" aria-hidden="true"></span>`:t}
      </button>
      ${this.label?i`<span class="tip" popover="manual">${this.label}</span>`:""}
    `}}customElements.get("effwerk-icon-button")||customElements.define("effwerk-icon-button",c);export{c as EffwerkIconButton};
