/*! © 2026 effwerk · build login-test */
import{LitElement as A,html as p,css as q,nothing as g,staticHtml as C,unsafeStatic as E}from"../lit.js";import{tokens as z}from"../components/theme.js";import{stateChanged as d}from"../utils/state.js";import{blockImageMenu as H}from"../utils/imagemenu.js";import{registerTopEdge as M}from"../utils/topedge.js";import*as b from"../service/api.js";import*as L from"../service/events.js";import*as T from"../service/loader.js";import*as R from"../service/netstatus.js";import*as i from"../service/router.js";import*as a from"../service/session.js";import*as u from"../service/toast.js";import*as D from"../utils/pageswitch.js";import*as I from"../utils/iconpack.js";import"../components/effwerk-scroll.js";import"../components/effwerk-notice.js";import"../components/effwerk-button.js";import"../components/effwerk-icon.js";import"./page-main/main-header.js";import"./page-main/main-content.js";import"./page-main/main-placeholder.js";import{T as f,subscribe as B,unsubscribe as U}from"../utils/i18n.js";const v="dashboard",K=74,k=40,N=250,_=120,j=120,F=/^ResizeObserver loop (completed with undelivered notifications|limit exceeded)/;class G extends A{static properties={note:{attribute:!1}};static styles=[z,q`
      :host {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        background: var(--effwerk-page);
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
      }
      main-header {
        position: fixed;
        z-index: 100;
        top: 0;
        left: 0;
        right: 0;
      }
      .scroll {
        flex: 1 1 auto;
        min-height: 0;
        margin-top: var(--page-main-header-compact, 40px);
        --effwerk-scroll-inset-top: calc(var(--page-main-header-extra, 34px) + 2px);
      }
      .scroll::part(viewport) {
        scroll-padding-top: var(--page-main-header-extra, 34px);
      }
      .body {
        box-sizing: border-box;
        padding: var(--page-main-header-extra, 34px) var(--effwerk-edge) calc(var(--effwerk-edge) + env(safe-area-inset-bottom, 0px));
      }
      .column {
        width: fit-content;
        min-width: min(694px, 100%);
        max-width: 100%;
      }
      .body.to-top {
        padding-bottom: calc(var(--effwerk-edge) + 44px + var(--effwerk-edge) + env(safe-area-inset-bottom, 0px));
      }
      .to-top-button {
        position: fixed;
        bottom: calc(var(--effwerk-edge) + env(safe-area-inset-bottom, 0px));
        left: var(--effwerk-edge);
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: 44px;
        height: 44px;
        padding: 0;
        border: 1px solid var(--effwerk-border-button);
        border-radius: 50%;
        background: var(--effwerk-fill);
        box-shadow: var(--effwerk-shadow);
        color: var(--effwerk-icon);
        cursor: pointer;
      }
      @media (hover: hover) and (pointer: fine) {
        .to-top-button:hover {
          filter: brightness(0.95);
        }
      }
      .to-top-button:active {
        filter: brightness(0.9);
      }
      .failed {
        margin: var(--effwerk-edge);
        color: var(--effwerk-text-muted);
        font-size: 15px;
      }
      .failed effwerk-button {
        margin-top: 15px;
      }
    `];#w=!1;get#u(){return this.#w}set#u(e){const t=this.#w;this.#w=e,d(this,"#ready",t,e)}#S=!1;get#n(){return this.#S}set#n(e){const t=this.#S;this.#S=e,d(this,"#toTop",t,e)}#i=K;#o=k;#p=null;#l=null;#a=0;#x=new ResizeObserver(()=>this.#B());#$=new MutationObserver(()=>{clearTimeout(this.#a),this.#a=setTimeout(()=>{this.#a=0,this.#B()},N)});#E=!1;get#f(){return this.#E}set#f(e){const t=this.#E;this.#E=e,d(this,"#failed",t,e)}#L={module:null,tab:null,route:null,dashboard:!1};get#t(){return this.#L}set#t(e){const t=this.#L;this.#L=e,d(this,"#view",t,e)}#T=!1;get#m(){return this.#T}set#m(e){const t=this.#T;this.#T=e,d(this,"#tabLoading",t,e)}#R={text:"",hideOnScroll:!0};get#h(){return this.#R}set#h(e){const t=this.#R;this.#R=e,d(this,"#controls",t,e)}#D=null;get#e(){return this.#D}set#e(e){const t=this.#D;this.#D=e,d(this,"#layer",t,e)}#O=0;#P=null;get#r(){return this.#P}set#r(e){const t=this.#P;this.#P=e,d(this,"#panelQuery",t,e)}#A=!1;get#b(){return this.#A}set#b(e){const t=this.#A;this.#A=e,d(this,"#panelLoaded",t,e)}#q=[];get#C(){return this.#q}set#C(e){const t=this.#q;this.#q=e,d(this,"#notices",t,e)}#z=null;#d=null;#H=null;#M=null;#_="";#I=!1;get#g(){return this.#I}set#g(e){const t=this.#I;this.#I=e,d(this,"#dashboardLoaded",t,e)}createRenderRoot(){const e=super.createRenderRoot();return e.addEventListener("main-content-loading",t=>{t.stopPropagation(),this.#m=!0}),e.addEventListener("main-content-loaded",t=>{t.stopPropagation(),this.#m=!1,this.#M?.()}),e}constructor(){super(),this.note=null,this.addEventListener("main-header-controls",e=>{e.stopPropagation(),this.#h={text:typeof e.detail?.text=="string"?e.detail.text:"",hideOnScroll:e.detail?.hideOnScroll!==!1}}),this.addEventListener("main-module-change",e=>{if(e.stopPropagation(),e.detail.key===v&&a.dashboard().enabled){this.#y(e,i.DASHBOARD,()=>i.go(i.DASHBOARD));return}const t=a.modules().find(s=>s.key===e.detail.key);t?.tabs[0]&&this.#y(e,t.tabs[0].path,()=>i.go(t.tabs[0].path))}),this.addEventListener("main-tab-change",e=>{e.stopPropagation();const t=(this.#t.module?.tabs??[]).find(s=>s.key===e.detail.key);!t||!i.canGo(t.path)?e.preventDefault():this.#y(e,t.path,()=>i.replace(t.path))}),this.addEventListener("main-header-menu",e=>{e.stopPropagation();const t=e.detail.layer?i.layerHref([],{},e.detail.layer):e.detail.path;this.#y(e,t,()=>i.go(t))}),this.addEventListener("main-account",e=>{e.stopPropagation();const t=a.panels()[0];t&&i.go(i.withQuery(null,{panel:t.key}))}),this.addEventListener("panel-logout",e=>{e.stopPropagation();const t=this.#se();e.detail&&(e.detail.done=t)}),this.addEventListener("panel-self-changed",e=>{e.stopPropagation(),typeof e.detail?.name=="string"&&a.setName(e.detail.name),this.requestUpdate()}),this.addEventListener("panel-avatar-changed",e=>{e.stopPropagation(),this.requestUpdate()})}#c=0;#s=()=>{this.#c||(this.#c=requestAnimationFrame(()=>{this.#c=0;const e=window.visualViewport;(window.scrollX!==0||window.scrollY!==0||document.documentElement.scrollTop!==0||document.body.scrollTop!==0||e&&(Math.abs(e.offsetTop)>.5||Math.abs(e.offsetLeft)>.5))&&(e&&(e.scale>1.01||e.height<window.innerHeight-j)||(window.scrollTo(0,0),document.documentElement.scrollTop=0,document.body.scrollTop=0))}))};#X=()=>{setTimeout(this.#s,300)};#j(e){const t=e?"addEventListener":"removeEventListener";window[t]("scroll",this.#s),window[t]("pageshow",this.#s),window[t]("focusout",this.#X),window[t]("touchend",this.#s,{passive:!0}),document[t]("visibilitychange",this.#s),window.visualViewport?.[t]("resize",this.#s),window.visualViewport?.[t]("scroll",this.#s),e?this.#s():(cancelAnimationFrame(this.#c),this.#c=0)}connectedCallback(){super.connectedCallback(),H(),B(this),this.#j(!0),this.#z=u.subscribe(e=>{this.#C=e}),globalThis.addEventListener("error",this.#F),globalThis.addEventListener("unhandledrejection",this.#G),this.hasUpdated?this.#u&&!this.#d&&(this.#d=i.subscribe(e=>this.#W(e))):this.#V()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.#v),U(this),this.#j(!1),this.#z?.(),this.#z=null,this.#d?.(),this.#d=null,globalThis.removeEventListener("error",this.#F),globalThis.removeEventListener("unhandledrejection",this.#G),this.#x.disconnect(),this.#$.disconnect(),this.#p=null,this.#l?.(),this.#l=null,clearTimeout(this.#a),this.#a=0}updated(){const e=this.renderRoot.querySelector("main-header");e!==this.#p&&(this.#x.disconnect(),this.#$.disconnect(),this.#p=e,this.#l?.(),this.#l=null,e&&(this.#l=M(e),this.#x.observe(e),this.#$.observe(e,{attributes:!0,attributeFilter:["compact"]}),this.#B()))}#B(){const e=this.#p;if(!e||this.#a)return;const t=e.getBoundingClientRect().height,s=e.keepNote&&!!e.note;e.compact?s&&(this.#o=t):(this.#i=t,s?this.#o===k&&(this.#o=t-33):this.#o=k);const o=Math.min(this.#o,this.#i);this.style.setProperty("--page-main-header-compact",`${o}px`),this.style.setProperty("--page-main-header-extra",`${this.#i-o}px`)}#F=e=>{if(!e.error&&F.test(String(e.message??"")))return;const t=b.reportClientError({kind:"error",message:String(e.message??""),stack:String(e.error?.stack??""),at:location.pathname});this.#Q(t)};#G=e=>{const t=e.reason;if(t?.name==="AbortError"||t?.name==="ApiError"||t?.name==="LoadError")return;const s=b.reportClientError({kind:"rejection",message:String(t?.message??t),stack:String(t?.stack??""),at:location.pathname});this.#Q(s)};#Q(e){u.once("error",e?()=>f("Something went wrong on the page, please reload and try again. Reference number: @{ref}",{ref:e}):()=>f("Something went wrong on the page, please reload and try again"))}#Z=null;async#V(){this.#f=!1,this.#Z??=D.onLeave(()=>{L.stop(),R.reset(),i.reset(),b.reset(),a.reset(),u.reset()}),I.fromElement(this);try{await a.load()}catch(s){s?.status!==401&&(this.#f=!0);return}const e=a.personal();i.start({urlState:e.system.urlState}),this.note&&u.info(this.note),this.#u=!0,this.#d=i.subscribe(s=>this.#W(s)),L.start(),R.start({probe:()=>b.get("/auth/session",void 0,{retries:0})}),import("./page-main/page-panel.js").catch(()=>{});const t=a.panels()[0];t&&T.load(t.entry).catch(()=>{}),this.#U()&&import("./page-main/main-dashboard.js").catch(()=>{})}#U(){return a.dashboard().enabled&&a.modules().length>0}#W(e){const t=a.modules(),s=this.#U(),o=s?i.DASHBOARD:t[0]?.tabs[0]?.path??null,l=new URLSearchParams,n=new URLSearchParams;for(const[r,c]of e.query)i.isLayerParam(r)||(r.startsWith("panel")?n:l).append(r,c);const m=()=>{u.warn(f("This address does not belong to any tab you can access, you have been taken back to the home page")),i.replace(o)};let h={module:null,tab:null,route:null,dashboard:!1};if(o){if(e.path==="/"){i.replace(`${o}${e.query.toString()?`?${e.query}`:""}`);return}const r=s&&i.isDashboard(e.path),c=r?null:i.claim(e.path,t);if(!r&&!c){m();return}const w=e.path.slice(r?i.DASHBOARD.length:c.tab.path.length);let S;try{S=w.split("/").filter(Boolean).map(y=>decodeURIComponent(y))}catch{m();return}const O=r?v:c.module.key,P=r?"":c.tab.key,x=`${O}|${P}|${e.path}?${l}`,$=x===this.#_&&this.#t.route?this.#t.route:{path:e.path,rest:w,segments:S,query:l};(r?!this.#t.dashboard:c.tab.key!==this.#t.tab?.key||c.module.key!==this.#t.module?.key)&&(this.#h={text:"",hideOnScroll:!0},this.#H=new Promise(y=>{this.#M=y})),this.#_=x,h=r?{module:null,tab:null,route:$,dashboard:!0}:{module:c.module,tab:c.tab,route:$,dashboard:!1},r&&this.#ee()}else this.#H=Promise.resolve();(h.route!==this.#t.route||h.tab!==this.#t.tab||h.dashboard!==this.#t.dashboard)&&(this.#t=h),this.#J(h.module,e.query),this.#te(n)}async#J(e,t){const s=++this.#O,o=i.layerOf(t);if(!o){this.#e=null;return}const l=i.layerHref([],{},null),n=(e?.headerMenu??[]).find(r=>r.key===o.key&&r.entry&&i.onTab(r,this.#t.tab))??(e||this.#t.dashboard?a.layers().find(r=>r.key===o.key):null);if(!n){this.#e=null,u.warn(f("This page does not exist")),i.replace(l);return}if(!o.segments){i.replace(i.layerHref([],o.query,n.key));return}const m=`${o.level}:${o.segments.map(encodeURIComponent).join("/")}?${o.query}`,h=this.#e?.item.key===n.key&&this.#e.routeKey===m?this.#e.route:{rest:o.segments.length?`/${o.segments.map(encodeURIComponent).join("/")}`:"",segments:o.segments,query:o.query};if(this.#e?.item.key===n.key){(this.#e.base!==l||this.#e.route!==h)&&(this.#e={...this.#e,base:l,route:h,routeKey:m,level:o.level});return}try{await T.load(n.entry)}catch(r){s===this.#O&&b.reportError(r);return}s===this.#O&&(this.#e={item:n,base:l,route:h,routeKey:m,level:o.level,own:{key:n.key,children:n.children??{}}})}async#ee(){if(!this.#g)try{await import("./page-main/main-dashboard.js"),this.#g=!0}catch{this.#M?.(),u.error(f("Loading failed, please check the network and try again."))}}async#te(e){if(!e.get("panel")){this.#r=null;return}if(this.#r&&this.#r.toString()===e.toString()||(this.#r=e),!this.#b){await(this.#H??Promise.resolve());try{await import("./page-main/page-panel.js"),this.#b=!0}catch{u.error(f("The management panel failed to load, please reload and try again"))}}}#y(e,t,s){if(!i.unsaved(t)){s()||e.preventDefault();return}e.preventDefault(),i.confirmLeave(t).then(o=>o&&s())}async#se(){const e=i.blocked();if(e){u.info(e);return}if(await i.confirmLeave()){try{await b.del("/auth/session")}catch(t){if(t?.name==="AbortError"||t?.code===40102)return;if(t?.status!==401){b.reportError(t);return}}await D.enter({home:!0})}}#ie(e){const t=this.renderRoot.querySelector("main-header");if(!t)return;const{top:s}=e.detail;t.toggleAttribute("data-scrolled",s>0),s>this.#i-Math.min(this.#o,this.#i)?t.compact=!0:s<=0&&(t.compact=!1),s>e.currentTarget.viewport.clientHeight?this.#n=!0:s<=0&&(this.#n=!1),this.#Y()}#v=0;#K=!1;#Y(){clearTimeout(this.#v),this.#v=setTimeout(()=>this.#oe(),_)}#oe(){if(this.#v=0,this.#K)return;const e=this.renderRoot.querySelector("main-header"),t=this.renderRoot.querySelector(".scroll")?.viewport;if(!e?.compact||!t)return;const s=this.#i-Math.min(this.#o,this.#i),o=t.scrollTop;if(o<=0||o>=s)return;const l=matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollTo({top:o<s/2?0:s,behavior:l?"instant":"smooth"})}#N={handleEvent:e=>{this.#K=e.touches.length>0,this.#K||this.#Y()},passive:!0};#re(){const e=matchMedia("(prefers-reduced-motion: reduce)").matches;this.renderRoot.querySelector(".scroll")?.viewport.scrollTo({top:0,behavior:e?"instant":"smooth"})}#k=null;#ae(e){const t=a.labelOf(e);return(this.#k?.key!==e.key||this.#k.label!==t)&&(this.#k=Object.freeze({key:e.key,label:t})),this.#k}#ne(e){e.stopPropagation(),this.renderRoot.querySelector("main-content")?.layerChanged({key:this.#e?.item.key??null}),this.renderRoot.querySelector("main-dashboard")?.layerChanged()}#le(e){e.stopPropagation(),u.handle(e.detail)}render(){const e=p`<effwerk-notice .items=${this.#C} @effwerk-notice=${this.#le}></effwerk-notice>`;if(this.#f)return p`
        <div class="failed" role="alert">
          <div>${f("Loading failed, please check the network and try again.")}</div>
          <effwerk-button color="outline" @click=${()=>{this.#V()}}>${f("Retry")}</effwerk-button>
        </div>
        ${e}
      `;const t=a.personal();if(!this.#u||!t)return e;const{module:s,tab:o,route:l,dashboard:n}=this.#t,m=!n&&s?s.tabs.map(h=>({key:h.key,label:a.labelOf(h)})):[];return p`
      <main-header
        .modules=${a.modules()}
        .groups=${a.groups()}
        ?dashboard=${this.#U()}
        .current=${n?v:s?.key??""}
        .tabs=${m}
        .tab=${n?"":o?.key??""}
        .user=${t.user}
        .note=${this.#h.text}
        ?keep-note=${!this.#h.hideOnScroll}
        ?loading=${this.#m}
      ></main-header>
      <effwerk-scroll class="scroll" axis="y" scrim-lock @effwerk-scroll=${this.#ie} @touchstart=${this.#N} @touchend=${this.#N} @touchcancel=${this.#N}>
        <div class=${this.#n?"body to-top":"body"}>
          ${n?p`<div class="column">${this.#g?p`<main-dashboard .route=${l}></main-dashboard>`:g}</div>`:s?p`
                <div class="column">
                  <main-content .route=${l} .tab=${o} .module=${this.#ae(s)}></main-content>
                </div>
              `:p`<main-placeholder></main-placeholder>`}
        </div>
      </effwerk-scroll>
      ${this.#n?p`<button class="to-top-button" aria-label=${f("Back to top")} @click=${this.#re}><effwerk-icon name="/icons/arrow_upward.svg"></effwerk-icon></button>`:g}
      ${this.#e?C`<${E(this.#e.item.tag)} .base=${this.#e.base} .route=${this.#e.route} .level=${this.#e.level} .layer=${this.#e.own} @layer-changed=${this.#ne}></${E(this.#e.item.tag)}>`:g}
      ${this.#b&&this.#r?p`<page-panel .panels=${a.panels()} .query=${this.#r}></page-panel>`:g}
      ${e}
    `}}customElements.get("page-main")||customElements.define("page-main",G);export{G as PageMain};
