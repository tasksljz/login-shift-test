/*! © 2026 effwerk · build login-test */
import{css as e}from"../lit.js";const s=e`
  :host {
    --effwerk-surface: var(--effwerk-theme-surface, light-dark(#ffffff, #1c1c1c));        
    --effwerk-fill: var(--effwerk-theme-fill, light-dark(#f4f4f4, #262626));           
    --effwerk-page: var(--effwerk-theme-page, light-dark(var(--effwerk-fill), #121212));        
    --effwerk-fill-hover: var(--effwerk-theme-fill-hover, light-dark(var(--effwerk-fill), #262626));
    --effwerk-fill-input: var(--effwerk-theme-fill-input, light-dark(#eeeeee, #2a2a2a));     
    --effwerk-surface-raised: var(--effwerk-theme-surface-raised, light-dark(var(--effwerk-surface), #2a2a2a));
    --effwerk-surface-confirm: var(--effwerk-theme-surface-confirm, light-dark(var(--effwerk-surface), #303030));
    --effwerk-fill-hover-raised: var(--effwerk-theme-fill-hover-raised, light-dark(var(--effwerk-fill-hover), #363636));
    --effwerk-fill-selected-raised: var(--effwerk-theme-fill-selected-raised, light-dark(var(--effwerk-fill-selected), #444444));
    --effwerk-fill-selected: var(--effwerk-theme-fill-selected, light-dark(#e5e5e5, #3a3a3a));
    --effwerk-fill-tag: var(--effwerk-fill-selected);      
    --effwerk-fill-button: var(--effwerk-theme-fill-button, var(--effwerk-fill-selected));   
    --effwerk-fill-button-outline: var(--effwerk-theme-fill-button-outline, light-dark(#ffffff, #4a4a4a));
    --effwerk-fill-header: var(--effwerk-theme-fill-header, light-dark(#cacaca, #474747));    
    --effwerk-fill-pressed: var(--effwerk-theme-fill-pressed, var(--effwerk-fill-header));
    --effwerk-field: var(--effwerk-theme-field, light-dark(#fcfcfc, #181818));          
    --effwerk-scrollbar-thumb: var(--effwerk-theme-scrollbar-thumb, light-dark(#c4c4c4, #474747));
    --effwerk-scrollbar-thumb-hover: var(--effwerk-theme-scrollbar-thumb-hover, light-dark(#a8a8a8, #5c5c5c));
    --effwerk-border: var(--effwerk-theme-border, light-dark(#dddddd, #353535));         
    --effwerk-border-button: var(--effwerk-theme-border-button, var(--effwerk-border));   
    --effwerk-fill-stepper: var(--effwerk-border);    
    --effwerk-border-soft: var(--effwerk-theme-border-soft, light-dark(var(--effwerk-fill-selected), #2c2c2c));  
    --effwerk-border-input: var(--effwerk-theme-border-input, light-dark(#999999, #6a6a6a));   
    --effwerk-border-button-strong: var(--effwerk-theme-border-button-strong, light-dark(#d2d2d2, #424242));  
    --effwerk-border-button-outline: var(--effwerk-theme-border-button-outline, light-dark(#999999, #7a7a7a));
    --effwerk-border-strong: var(--effwerk-theme-border-strong, light-dark(#95989a, #6f7072));  
    --effwerk-border-focus: var(--effwerk-theme-border-focus, light-dark(#444444, #d8d8d8));
    --effwerk-text: var(--effwerk-theme-text, light-dark(#444444, #d8d8d8));           
    --effwerk-text-label: var(--effwerk-theme-text-label, light-dark(#555555, #c2c2c2));     
    --effwerk-text-muted: var(--effwerk-theme-text-muted, light-dark(#666666, #9c9c9c));
    --effwerk-text-header: var(--effwerk-text-muted);   
    --effwerk-text-count: var(--effwerk-text-muted);
    --effwerk-text-placeholder: var(--effwerk-theme-text-placeholder, light-dark(#aaaaaa, #6c6c6c));
    --effwerk-text-button-outline: var(--effwerk-theme-text-button-outline, light-dark(#444444, #f0f0f0));
    --effwerk-text-inverse: var(--effwerk-surface);   
    --effwerk-text-on-fill: var(--effwerk-theme-text-on-fill, light-dark(var(--effwerk-text-inverse), #ffffff));
    --effwerk-icon: var(--effwerk-theme-icon, light-dark(#777777, #a3a3a3));           
    --effwerk-green: var(--effwerk-theme-green, light-dark(#00bf5c, #1ec46c));
    --effwerk-red: var(--effwerk-theme-red, light-dark(#ff1010, #ff5c5c));
    --effwerk-grey: var(--effwerk-theme-grey, #8b8b8b);
    --effwerk-yellow: var(--effwerk-theme-yellow, light-dark(#eda100, #dd9301));
    --effwerk-blue: var(--effwerk-theme-blue, light-dark(#0083d0, #43abff));
    --effwerk-orange: var(--effwerk-theme-orange, light-dark(#eb6834, #fe7643));
    --effwerk-purple: var(--effwerk-theme-purple, light-dark(#6250d6, #9f94fe));
    --effwerk-pink: var(--effwerk-theme-pink, light-dark(#e87ba4, #ff689e));
    --effwerk-ink: var(--effwerk-theme-ink, light-dark(#2f4156, #6f8db0));
    --effwerk-brand: var(--effwerk-theme-brand, light-dark(#0083d0, #4aa8f0));
    --effwerk-fill-overlay: var(--effwerk-theme-fill-overlay, light-dark(#00000050, #00000070));
    --effwerk-fill-overlay-strong: var(--effwerk-theme-fill-overlay-strong, light-dark(#00000080, #000000a0));
    --effwerk-fill-veil: var(--effwerk-theme-fill-veil, light-dark(rgb(0 0 0 / 0.06), rgb(0 0 0 / 0.22)));
    --effwerk-shadow: var(--effwerk-theme-shadow, 0 2px 10px light-dark(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.6)));
    --effwerk-shadow-page: var(--effwerk-theme-shadow-page, 0 0 0 1px light-dark(transparent, #3d3d3d), var(--effwerk-shadow));
    --effwerk-shadow-raised: var(--effwerk-theme-shadow-raised, 0 0 0 1px light-dark(#d2d2d2, #5a5a5a), var(--effwerk-shadow));
    --effwerk-shadow-floating: var(--effwerk-theme-shadow-floating, 0 0 0 1px light-dark(#d2d2d2, #5a5a5a), var(--effwerk-shadow));
    --effwerk-shadow-confirm: var(--effwerk-theme-shadow-confirm, 0 0 0 1px light-dark(transparent, #5a5a5a), 0 10px 32px light-dark(rgba(0, 0, 0, 0.24), rgba(0, 0, 0, 0.75)),
      0 2px 6px light-dark(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.5)));
    --effwerk-dim: var(--effwerk-theme-dim, light-dark(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.45)));
    --effwerk-shadow-knob: var(--effwerk-theme-shadow-knob, 0 0 0 1px light-dark(rgb(0 0 0 / 0.06), rgb(0 0 0 / 0.3)), 0 0 2px light-dark(rgb(0 0 0 / 0.12), rgb(0 0 0 / 0.4)));
    --effwerk-shade: var(--effwerk-theme-shade, light-dark(#000000, #ffffff));
    --effwerk-scrim: var(--effwerk-theme-scrim, rgba(0, 0, 0, 0.55));
    --effwerk-scrim-blur: 6px;
    --effwerk-edge: 20px;
    --effwerk-radius: 3px;
    --effwerk-font: "PingFang SC", "Helvetica Neue", var(--effwerk-font-native, Arial), "Hiragino Sans GB",
    "Microsoft YaHei UI", "Microsoft YaHei", "Source Han Sans SC", "Noto Sans CJK SC",
    sans-serif;
    --effwerk-font-centered: var(--effwerk-font);
  }
  :host(:lang(zh)),
  :host(:lang(ja)),
  :host(:lang(ko)) {
    --effwerk-font-centered: "PingFang SC", "Helvetica Neue", effwerk-arial-zh, var(--effwerk-font);
  }
  @media (max-width: 700px) {
    :host {
      --effwerk-edge: 10px;
    }
  }
`,a=Symbol.for("effwerk.arialCjk.v4");function l(){if(globalThis[a]||typeof FontFace>"u"||!document.fonts)return;globalThis[a]=!0;const r=new FontFace("effwerk-arial-zh",'local("Arial"), local("ArialMT")',{ascentOverride:"100.85%",descentOverride:"10.85%"});document.fonts.add(r);const t=document.documentElement.style,f=(o,i)=>new FontFace(o,i).load().then(()=>!0,()=>!1);r.load().catch(async()=>{t.setProperty("--effwerk-line-trim","trim-both"),await f("effwerk-probe-roboto",'local("Roboto"), local("Roboto-Regular")')&&(await f("effwerk-probe-liberation",'local("Liberation Sans"), local("LiberationSans"), local("Arimo"), local("Arimo-Regular")')||t.setProperty("--effwerk-font-native","sans-serif"))})}l();const n=e`
  text-box-trim: trim-both;
  text-box-edge: cap alphabetic;
`,w=e`
  text-box-trim: var(--effwerk-line-trim, none);
  text-box-edge: cap alphabetic;
`,p=e`
  .tip {
    position: absolute;
    z-index: 10;
    top: var(--effwerk-tooltip-top, calc(100% + 6px));
    bottom: var(--effwerk-tooltip-bottom, auto);
    left: var(--effwerk-tooltip-left, 50%);
    transform: translate(var(--effwerk-tooltip-shift, -50%), var(--effwerk-tooltip-shift-y, 0));
    padding: 5px 8px;
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-text);
    color: var(--effwerk-text-inverse);
    font-family: var(--effwerk-font);
    font-size: 12px;
    line-height: 1;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition: opacity calc(0.12s * var(--effwerk-motion, 1)), visibility calc(0.12s * var(--effwerk-motion, 1));
    ${n}
  }
  .tip[popover] {
    right: auto;
    margin: 0;
    border: 0;
    overflow: visible;
  }
  .tip[popover][data-measure] {
    display: block;
    opacity: 0;
    visibility: hidden;
    transition: none;
  }
  .tip:popover-open {
    position: fixed;
    top: var(--effwerk-tip-y);
    left: var(--effwerk-tip-x);
    bottom: auto;
    transform: none;
  }
  @starting-style {
    .tip.tip:popover-open {
      opacity: 0;
      visibility: hidden;
    }
  }
  @media (hover: hover) and (pointer: fine) {
    button:hover ~ .tip {
      opacity: 1;
      visibility: visible;
      transition-delay: 0.4s;
    }
    button:active ~ .tip {
      opacity: 0;
      visibility: hidden;
      transition-delay: 0s;
    }
  }
  button:focus-visible ~ .tip {
    opacity: 1;
    visibility: visible;
    transition-delay: 0s;
  }
  button ~ .tip[data-muted] {
    opacity: 0;
    visibility: hidden;
    transition-delay: 0s;
  }
`,c=e`
  scrollbar-width: thin;
  scrollbar-color: var(--effwerk-scrollbar-thumb) transparent;
  @media (hover: hover) and (pointer: fine) {
    scrollbar-color: transparent transparent;
    &:hover,
    &:focus-within {
      scrollbar-color: var(--effwerk-scrollbar-thumb) transparent;
    }
  }
`,h=e`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--effwerk-clamp-lines, 2);
  line-clamp: var(--effwerk-clamp-lines, 2);
  overflow: hidden;
  overflow-wrap: anywhere;
  padding-block: 1px;
  margin-block: -1px;
`,b=e`
  display: flex;
  align-items: center;
  line-height: 20px;
  white-space: var(--effwerk-field-label-white-space, nowrap);
  flex-wrap: var(--effwerk-field-label-wrap, nowrap);
  margin-bottom: var(--effwerk-input-label-gap, 2px);
  margin-left: 3px;
  color: var(--effwerk-text-label);
  font-size: 14px;
`,v=e`
  margin-left: 6px;
  color: var(--effwerk-text-placeholder);
  font-size: 12px;
`,u=e`
  margin: 4px 0 0 3px;
  color: var(--effwerk-text-placeholder);
  font-size: 12px;
  line-height: 16px;
`,g=e`
  --effwerk-icon-width: 10px;
  --effwerk-icon-height: 10px;
  margin-right: 4px;
  vertical-align: middle;
`,x=e`
  margin: 4px 0 0 3px;
  color: var(--effwerk-red);
  font-size: 12px;
  line-height: 12px;
`,m=e`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,y=e`
  grid-row: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: 42px;
  padding: 0 10px;
  border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
  border-radius: var(--effwerk-radius);
  background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
  color: var(--effwerk-text);
  font-size: 14px;
  line-height: 20px;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
`,S=e`
  -webkit-user-select: text;
  user-select: text;
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--effwerk-text);
  font-family: inherit;
  font-size: var(--effwerk-select-font-size, 14px);
  line-height: 1;
  outline: none;
`,A=e`
  --effwerk-popover-min-width: 100%;
  --effwerk-menu-width: 100%;
  --effwerk-menu-min-width: 0px;
  --effwerk-menu-max-items: 6;
  --effwerk-menu-gap: 5px;
  --effwerk-menu-item-radius: var(--effwerk-radius);
  --effwerk-popover-border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
  --effwerk-popover-background: var(--effwerk-field);
  --effwerk-menu-item-hover: var(--effwerk-fill-hover);
  --effwerk-menu-item-selected: var(--effwerk-fill-selected);
`,C=e`
  .cbox {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 18px;
    height: 18px;
    border: 1px solid var(--effwerk-checkbox-border, var(--effwerk-border-input));
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-surface);
  }
  .cbox.on {
    border-color: var(--effwerk-border-focus);
    background: var(--effwerk-border-focus);
  }
  .cbox effwerk-icon {
    color: var(--effwerk-text-inverse);
    --effwerk-icon-width: 16px;
    --effwerk-icon-height: 16px;
  }
  button:disabled .cbox,
  .cbox.off {
    opacity: 0.4;
  }
`,z=e`
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
`,j=e`
  .rt-token {
    display: inline-block;
    padding: 0 6px;
    margin: 0 1px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--effwerk-blue) 14%, transparent);
    color: var(--effwerk-blue);
    line-height: 20px;
    white-space: nowrap;
    -webkit-user-select: all;
    user-select: all;
  }
  ul.rt-todo {
    list-style: none;
    padding-left: 26px;
  }
  ul.rt-todo > li {
    position: relative;
  }
  ul.rt-todo > li::before {
    content: '';
    position: absolute;
    left: -24px;
    top: 3px;
    width: 14px;
    height: 14px;
    border: 2px solid var(--effwerk-text-muted);
    border-radius: 3px;
    box-sizing: content-box;
  }
  ul.rt-todo > li[data-done]::before {
    background: var(--effwerk-green);
    border-color: var(--effwerk-green);
  }
  ul.rt-todo > li[data-done]::after {
    content: '';
    position: absolute;
    left: -18px;
    top: 5px;
    width: 5px;
    height: 10px;
    border: solid var(--effwerk-text-inverse);
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
  ul.rt-todo > li[data-done] {
    color: var(--effwerk-text-muted);
    text-decoration: line-through;
  }
`,H=e`
  button {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    color: inherit;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
    -webkit-tap-highlight-color: transparent;
  }
  button:disabled {
    cursor: default;
  }
  button:focus-visible {
    outline: 2px solid var(--effwerk-brand);
    outline-offset: 1px;
  }
`,F=e`
  opacity: 0.55;
`,k=Object.freeze({green:"var(--effwerk-green)",red:"var(--effwerk-red)",grey:"var(--effwerk-grey)",yellow:"var(--effwerk-yellow)",blue:"var(--effwerk-blue)",orange:"var(--effwerk-orange)",purple:"var(--effwerk-purple)",pink:"var(--effwerk-pink)"});function O(r){return k[r]??String(r)}const E=e`
  .bone {
    position: relative;
    display: block;
    height: 12px;
    overflow: hidden;
    border-radius: 6px;
    background: var(--effwerk-fill-selected);
    animation: effwerk-bone-in calc(0.15s * var(--effwerk-motion, 1)) 0.2s both;
  }
  .bone::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, var(--effwerk-fill), transparent);
    opacity: var(--effwerk-motion, 1);
    transform: translateX(-100%);
    animation: effwerk-bone-shine calc(1.4s * var(--effwerk-motion, 1)) 0.35s ease-in-out infinite;
  }
  @keyframes effwerk-bone-in {
    from {
      opacity: 0;
    }
  }
  @keyframes effwerk-bone-shine {
    to {
      transform: translateX(100%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .bone::after {
      display: none;
    }
  }
`;export{C as checkMark,h as clampLines,x as fieldError,u as fieldHelp,v as fieldHint,b as fieldLabel,g as fieldRequired,F as lockedBox,z as pickOption,y as pickerBox,l as registerArialCjk,H as resetButton,j as richMarks,c as scrollbar,S as searchInput,A as selectMenu,E as skeleton,O as statusColor,s as tokens,p as tooltip,w as trimLine,n as trimTextBox,m as visuallyHidden};
