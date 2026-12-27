/*! © 2026 effwerk · build login-test */
import{LitElement as t,html as r,css as o,nothing as e}from"../lit.js";import{tokens as a}from"./theme.js";import{T as i,subscribe as s,unsubscribe as n}from"./utils/i18n.js";class c extends t{static properties={active:{type:Boolean,reflect:!0}};static styles=[a,o`
      :host {
        display: block;
        position: relative;
        height: 0;
        pointer-events: none;
      }
      .track {
        position: absolute;
        top: var(--effwerk-progress-offset, 0px);
        right: 0;
        left: 0;
        height: 2px;
        overflow: hidden;
        opacity: 0;
        transition: opacity 0s;
      }
      :host([active]) .track {
        opacity: 1;
        transition: opacity calc(0.15s * var(--effwerk-motion, 1)) var(--effwerk-progress-delay, 200ms);
      }
      .bar {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: calc(100% - 70% * var(--effwerk-motion, 1));
        border-radius: 1px;
        background: var(--effwerk-brand);
        opacity: calc(1 - 0.5 * (1 - var(--effwerk-motion, 1)));
      }
      :host([active]) .bar {
        animation: run calc(1.2s * var(--effwerk-motion, 1)) ease-in-out infinite;
      }
      @keyframes run {
        from {
          transform: translateX(-100%);
        }
        to {
          transform: translateX(334%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([active]) .bar {
          width: 100%;
          opacity: 0.5;
          animation: none;
        }
      }
    `];constructor(){super(),this.active=!1}connectedCallback(){super.connectedCallback(),s(this)}disconnectedCallback(){super.disconnectedCallback(),n(this)}render(){return r`<div
      class="track"
      role=${this.active?"progressbar":e}
      aria-label=${this.active?i("Loading…"):e}
      aria-hidden=${this.active?e:"true"}
    >
      <div class="bar"></div>
    </div>`}}customElements.get("effwerk-progress")||customElements.define("effwerk-progress",c);export{c as EffwerkProgress};
