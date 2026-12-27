/*! © 2026 effwerk · build login-test */
import{LitElement as i,html as r,css as s,nothing as n}from"../lit.js";import{tokens as c}from"./theme.js";import"./effwerk-popover.js";import"./effwerk-round-button.js";import{T as o,subscribe as f,unsubscribe as l}from"./utils/i18n.js";import{stateChanged as a}from"./utils/state.js";class p extends i{static properties={message:{type:String},color:{type:String},placement:{type:String},open:{type:Boolean,reflect:!0}};static styles=[c,s`
      :host {
        display: inline-block;
        --effwerk-popover-background: var(--effwerk-surface-confirm);
        --effwerk-popover-shadow: var(--effwerk-shadow-confirm);
      }
      .body {
        box-sizing: border-box;
        width: var(--effwerk-confirm-width, max-content);
        max-width: var(--effwerk-confirm-max-width, 260px);
        padding: 15px 20px;
        text-align: center;
        position: relative;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface-confirm);
      }
      .lock {
        position: fixed;
        inset: 0;
        z-index: -1;
        background: var(--effwerk-dim);
      }
      p {
        margin: 0;
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 15px;
        line-height: 24px;
      }
      .actions {
        display: flex;
        justify-content: center;
        gap: 20px;
        margin-top: 20px;
      }
    `];constructor(){super(),this.message="",this.color="red",this.placement="cover-end",this.open=!1}hide(){this.renderRoot.querySelector("effwerk-popover")?.hide()}updated(e){e.has("open")&&this.open&&this.#s(),e.has("open")&&this.#r(this.open)}#e=null;#o=!1;get#t(){return this.#o}set#t(e){const t=this.#o;this.#o=e,a(this,"#lock",t,e)}#r(e){if(e&&!this.#e&&this.isConnected){const t={release:null};this.dispatchEvent(new CustomEvent("effwerk-dim",{bubbles:!0,composed:!0,detail:t})),this.#e=typeof t.release=="function"?t.release:null,this.#t=!this.#e}else e||(this.#t=!1);if(!e&&this.#e){const t=this.#e;this.#e=null,t()}}async#s(){await this.renderRoot.querySelector("effwerk-popover")?.updateComplete,this.open&&this.renderRoot.querySelector(".cancel")?.focus({preventScroll:!0})}focus(e){if(this.open){this.renderRoot?.querySelector(".cancel")?.focus(e);return}this.querySelector(':scope > [slot="anchor"]')?.focus(e)}#i(e){this.hide(),this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}connectedCallback(){super.connectedCallback(),f(this)}disconnectedCallback(){super.disconnectedCallback(),l(this),this.#r(!1)}render(){return r`
      <effwerk-popover
        persistent
        content-role
        placement=${this.placement}
        .open=${this.open}
        @effwerk-open=${()=>this.open=!0}
        @effwerk-close=${()=>this.open=!1}
      >
        <slot name="anchor" slot="anchor"></slot>
        ${this.#t?r`<div class="lock" @mousedown=${e=>e.preventDefault()}></div>`:n}
        <div class="body" role="alertdialog" aria-label=${o("Please confirm")} aria-describedby="message">
          <p id="message">${this.message}</p>
          <div class="actions">
            <effwerk-round-button
              icon="check"
              color=${this.color}
              label=${o("Confirm")}
              @click=${()=>this.#i("effwerk-confirm")}
            ></effwerk-round-button>
            <effwerk-round-button
              class="cancel"
              icon="close"
              color="grey"
              label=${o("Cancel")}
              @click=${()=>this.#i("effwerk-cancel")}
            ></effwerk-round-button>
          </div>
        </div>
      </effwerk-popover>
    `}}customElements.get("effwerk-confirm")||customElements.define("effwerk-confirm",p);export{p as EffwerkConfirm};
