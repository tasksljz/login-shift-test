/*! © 2026 effwerk · build login-test */
import{LitElement as a,html as i,css as o}from"../lit.js";import{tokens as h}from"./theme.js";const c=new URL("./icons/",import.meta.url).href,n=new Map;class r extends a{static properties={name:{type:String},size:{type:Number},height:{type:Number}};static styles=[h,o`
      :host {
        display: inline-block;
        flex: none;
        line-height: 0;
      }
      span {
        display: block;
        width: var(--effwerk-svg-width, var(--effwerk-icon-width, var(--effwerk-svg-size, var(--effwerk-icon-size, 20px))));
        height: var(--effwerk-svg-height, var(--effwerk-icon-height, var(--effwerk-svg-size, var(--effwerk-icon-size, 20px))));
        background-color: currentColor;
        -webkit-mask: var(--effwerk-svg-src) no-repeat center / var(--effwerk-svg-size, var(--effwerk-icon-size, 20px));
        mask: var(--effwerk-svg-src) no-repeat center / var(--effwerk-svg-size, var(--effwerk-icon-size, 20px));
      }
      span.fit {
        width: auto;
        height: var(--effwerk-svg-height, var(--effwerk-icon-height, var(--effwerk-svg-fit-height)));
        -webkit-mask-size: contain;
        mask-size: contain;
      }
      span.fit img {
        display: block;
        height: 100%;
        width: auto;
        visibility: hidden;
        pointer-events: none;
      }
    `];constructor(){super(),this.name="",this.size=0,this.height=0}static urlOf(e){return e?/^[a-z0-9_]+$/.test(e)?`${c}${e}.svg`:new URL(e,document.baseURI).href:""}static addIcons(e){for(const[t,s]of Object.entries(e??{}))typeof s!="string"||!s||n.set(new URL(t,document.baseURI).href,`data:image/svg+xml,${encodeURIComponent(s)}`)}render(){const e=r.urlOf(this.name),t=e&&n.get(e)||e,s=t?`--effwerk-svg-src:url("${t.replaceAll('"',"%22")}");`:"";if(this.height>0)return i`<span class="fit" style="${s}--effwerk-svg-fit-height:${this.height}px;"
        >${t?i`<img src=${t} alt="" aria-hidden="true" />`:""}</span
      >`;const f=this.size?`--effwerk-svg-size:${this.size}px;`:"";return i`<span style="${s}${f}"></span>`}}customElements.get("effwerk-svg")||customElements.define("effwerk-svg",r);export{r as EffwerkSvg};
