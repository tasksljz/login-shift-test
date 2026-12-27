/*! © 2026 effwerk · build login-test */
import{LitElement as a,html as r,css as f,nothing as o}from"../lit.js";import{tokens as d,fieldLabel as h,fieldHint as p,fieldHelp as u,registerArialCjk as c,fieldRequired as w,fieldError as g}from"./theme.js";import{DASH as l}from"./utils/format.js";import{FormControl as b}from"./utils/formControl.js";import"./effwerk-icon.js";const n=new Set(["email","url"]);let m=0;const y=()=>`effwerk-na-${Date.now().toString(36)}-${m+=1}-${Math.random().toString(36).slice(2,8)}`;class k extends b(a){static properties={label:{type:String},required:{type:Boolean,reflect:!0},hint:{type:String},help:{type:String},value:{type:String},placeholder:{type:String},ariaLabel:{type:String,attribute:"aria-label"},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},error:{type:String},warning:{type:String},type:{type:String},autocomplete:{type:String},noAutofill:{type:Boolean,attribute:"no-autofill",reflect:!0},fit:{type:Boolean,reflect:!0}};static styles=[d,f`
      :host {
        display: block;
        font-family: var(--effwerk-font);
      }
      label {
        ${h}
      }
      .required {
        ${w}
      }
      .hint {
        ${p}
      }
      .control {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        width: 100%;
        padding: 0;
        border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
        color: var(--effwerk-input-color, var(--effwerk-text));
        cursor: text;
      }
      .field {
        -webkit-user-select: text;
        user-select: text;
        box-sizing: border-box;
        display: block;
        width: 100%;
        min-width: 0;
        margin: 0;
        padding: var(--effwerk-input-padding-y, 10px) 10px;
        border: 0;
        background: none;
        color: inherit;
        cursor: inherit;
        font-family: inherit;
        font-size: 14px;
        line-height: var(--effwerk-input-line-height, 20px);
        outline: none;
      }
      .field::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      .field:placeholder-shown {
        font-family: var(--effwerk-font-centered);
      }
      ::slotted([slot='trailing']) {
        display: flex;
        flex: none;
        align-items: center;
        height: var(--effwerk-input-line-height, 20px);
        margin-left: -4px;
        margin-right: 10px;
      }
      .control:focus-within {
        border-color: var(--effwerk-border-focus);
      }
      :host([fit]) {
        width: fit-content;
        max-width: 100%;
        align-self: flex-start;
        justify-self: start;
      }
      :host([fit]) .field {
        field-sizing: content;
        width: auto;
      }
      :host([readonly]) .control {
        border-color: transparent;
        background: var(--effwerk-fill-input);
        cursor: default;
      }
      :host([readonly]) .field {
        caret-color: transparent;
      }
      :host([disabled]) .control, :host(:disabled) .control {
        border-color: var(--effwerk-input-border, var(--effwerk-border));
        background: var(--effwerk-fill-input);
        opacity: 0.55;
        cursor: default;
      }
      .control.is-error,
      .control.is-error:focus-within {
        border-color: var(--effwerk-red);
      }
      .control.is-warning,
      .control.is-warning:focus-within {
        border-color: var(--effwerk-yellow);
      }
      .warning {
        margin: 4px 0 0 3px;
        color: var(--effwerk-yellow);
        font-size: 12px;
        line-height: 12px;
      }
      .error {
        ${g}
      }
      .help-text {
        ${u}
      }
      label {
        grid-row: 1;
        align-self: end;
      }
      .control {
        grid-row: 2;
      }
      .below {
        grid-row: 3;
      }
    `];constructor(){super(),this.label="",this.required=!1,this.hint="",this.help="",this.value="",this.placeholder="",this.ariaLabel="",this.readonly=!1,this.disabled=!1,this.error="",this.warning="",this.type="",this.autocomplete="",this.noAutofill=!1}connectedCallback(){super.connectedCallback(),c()}get controlOffset(){const e=this.renderRoot.querySelector(".control");return e?e.getBoundingClientRect().top-this.getBoundingClientRect().top:0}focus(e){this.renderRoot?.querySelector(".field")?.focus(e)}#i(e){if(this.isDisabled||this.readonly||e.target?.closest?.('[slot="trailing"]'))return;const t=this.renderRoot.querySelector(".field");!t||e.target===t||(e.preventDefault(),t.focus())}#r(e,t){this.value=t.target.value,this.error="",this.warning="",this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value,error:this.error},bubbles:!0,composed:!0}))}#o(){return[this.help?"help-text":"",this.shownError?"error":this.#e?"warning":""].filter(Boolean).join(" ")}get#e(){return this.shownError?"":this.warning}#t="";#l(){return this.noAutofill?(this.#t||(this.#t=y()),this.#t):this.getAttribute("name")??""}#n(){const e={value:this.value,placeholder:this.placeholder,onInput:i=>this.#r("effwerk-input",i),onChange:i=>this.#r("effwerk-change",i)},t=r`<input
      id="control"
      class="field"
      type=${n.has(this.type)?"text":this.type||"text"}
      inputmode=${n.has(this.type)?this.type:o}
      name=${this.#l()||o}
      autocomplete=${this.noAutofill?this.type==="password"?"new-password":"off":this.autocomplete||"off"}
      data-1p-ignore=${this.noAutofill?"":o}
      data-lpignore=${this.noAutofill?"true":o}
      data-bwignore=${this.noAutofill?"":o}
      data-form-type=${this.noAutofill?"other":o}
      .value=${e.value}
      placeholder=${e.placeholder}
      ?readonly=${this.readonly}
      ?disabled=${this.isDisabled}
      aria-required=${this.required&&!this.readonly?"true":o}
      aria-label=${this.label||!this.ariaLabel?o:this.ariaLabel}
      aria-invalid=${this.shownError?"true":"false"}
      aria-describedby=${this.#o()||o}
      @input=${e.onInput}
      @change=${e.onChange}
      @keydown=${i=>i.key==="Enter"&&this.requestImplicitSubmit(i)}
    />`;return r`<div
      class="control ${this.shownError?"is-error":this.#e?"is-warning":""}"
      @pointerdown=${this.#i}
    >
      ${t}
      <slot name="trailing"></slot>
    </div>`}render(){const e=this.label?r`<label for="control">
          ${this.required&&!this.readonly?r`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?r`<span class="hint">${this.hint}</span>`:""}
        </label>`:"",t=this.shownError?r`<p class="error" id="error" role="alert">${l} ${this.shownError}</p>`:this.#e?r`<p class="warning" id="warning" role="status">${l} ${this.#e}</p>`:"",i=this.help?r`<p class="help-text" id="help-text">${this.help}</p>`:"",s=i||t?r`<div class="below">${i}${t}</div>`:"";return r`${e}${this.#n()}${s}`}}customElements.get("effwerk-input")||customElements.define("effwerk-input",k);export{k as EffwerkInput};
