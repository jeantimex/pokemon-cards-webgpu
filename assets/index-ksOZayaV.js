(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&t(d)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function t(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();function L(r){const e=r.startsWith("/")?r.slice(1):r;return new URL(e,document.baseURI).href}function rr(){const r=document.documentElement.style;r.setProperty("--asset-grain",`url(${L("img/grain.webp")})`),r.setProperty("--asset-glitter",`url(${L("img/glitter.png")})`),r.setProperty("--asset-cosmos-bottom",`url(${L("img/cosmos-bottom.png")})`),r.setProperty("--asset-cosmos-middle-trans",`url(${L("img/cosmos-middle-trans.png")})`),r.setProperty("--asset-cosmos-top-trans",`url(${L("img/cosmos-top-trans.png")})`),r.setProperty("--asset-illusion",`url(${L("img/illusion.png")})`),r.setProperty("--asset-illusion-mask",`url(${L("img/illusion-mask.png")})`),r.setProperty("--asset-geometric",`url(${L("img/geometric.png")})`),r.setProperty("--asset-trainerbg",`url(${L("img/trainerbg.png")})`),r.setProperty("--asset-vmaxbg",`url(${L("img/vmaxbg.jpg")})`),r.setProperty("--asset-ancient",`url(${L("img/ancient.png")})`)}function nr(r){return`cards${new URL(r).pathname}`}function tr(r){return L(nr(r))}function De(r,e,n){var s,d;const t=r.rarity.toLowerCase(),i=r.number.toLowerCase().startsWith("sv");return e==="Trainer Gallery Holofoil"&&t==="illustration rare"?"trainer gallery rare holo":n==="reverse-holo"?`${t} reverse holo`:e==="Shiny Vault"&&i?t==="rare holo vmax"||(s=r.subtypes)!=null&&s.includes("VMAX")?"rare shiny vmax":t==="rare holo v"||(d=r.subtypes)!=null&&d.includes("V")?"rare shiny v":"rare shiny":e==="VMax (Alternate/Rainbow)"?"rare rainbow alt":t}const ir={"amazing rare":{etch:"etched",style:"swsecret"},"rare holo cosmos":{etch:"holo",style:"cosmos"},"rare holo":{etch:"holo",style:"swholo"},"rare holo v":{etch:"holo",style:"sunpillar"},"rare holo vmax":{etch:"etched",style:"sunpillar"},"rare holo vstar":{etch:"etched",style:"sunpillar"},"rare ultra":{etch:"etched",style:"sunpillar"},"rare secret":{etch:"etched",style:"swsecret"},"rare rainbow":{etch:"etched",style:"swsecret"},"rare shiny":{etch:"etched",style:"sunpillar"},"rare shiny v":{etch:"etched",style:"sunpillar"},"rare shiny vmax":{etch:"etched",style:"swsecret"}};function ar(r,e){var n;return e.endsWith("reverse holo")?{etch:"holo",style:"reverse"}:e==="trainer gallery rare holo"?{etch:"holo",style:"rainbow"}:e==="rare holo v"?{etch:r.number.match(/^[tg]g/i)?"etched":"holo",style:"sunpillar"}:e==="rare rainbow alt"?{etch:"etched",style:(n=r.subtypes)!=null&&n.includes("VMAX")?"swsecret":"sunpillar"}:ir[e]??null}function lr(r,e,n,t){if(r.rarity.toLowerCase()==="illustration rare")return"";const i=De(r,n,t),s=i==="trainer gallery rare holo"?"rare holo":i,v=s==="rare holo"&&(i==="trainer gallery rare holo"||r.number.match(/^[tg]g/i))?{etch:"holo",style:"rainbow"}:ar(r,s);if(!v)return"";const c=r.number.toString().toLowerCase().replace("swsh","").padStart(3,"0"),o=r.set.toString().toLowerCase().replace(/(tg|gg|sv)$/,""),m=(v==null?void 0:v.etch)??"holo",g=(v==null?void 0:v.style)??"cosmos";return`foils/${o}/${e}/upscaled/${c}_foil_${m}_${g}_2x.webp`}function j(...r){const e=lr(...r);return e?L(e):""}function z(r,e,n,t="standard"){return{name:r,description:e,cards:n.filter(i=>i.categories.includes(r)),variant:t}}function or(r){return z("Common & Uncommon","All cards get a 3d rotation with CSS based on the cursor position. The default basic non-holo cards simply apply a flare/glare effect.",r)}function sr(r){return z("Galaxy/Cosmos Holofoil","Special image background of a galaxy effect with a gradient rainbow set to color-dodge & color-burn on top.",r)}function cr(r){return z("Holofoil Amazing Rare","Unique shiny foil that extends past the frame and is much shinier than a regular holo effect, and textured.",r)}function dr(r){return z("Holofoil Rare","Holo cards have an additional vertical beam holo effect. This uses a combintation of repeating gradients and filters.",r)}function fr(r){return z("Trainer Gallery Holofoil","Kind of metallic effect with iridescent shine. Achieved with a large color dodge linear gradient.",r)}function ur(r){return z("Secret Rare (Gold)","GOLD! Here we apply two glitter layers on top of each other with a overlay effect and slide the two layers in opposite directions.",r)}function pr(r){return z("Shiny Vault","Foil background is a shiny silver color. Applied with radial gradients to darken the foil over the background.",r)}function vr(r){return z("Pokemon V (Alternate Art)","Practically the same holo effect as the Ultra Rare (Full Art) cards. The only difference is the pattern texture.",r)}function gr(r){return z("Pokemon V","Diagonal holographic effect which that appears to travel in opposite directions when you tilt the card.",r)}function hr(r){return z("Pokemon V (Full Art)","Similar to the Pokemon V effect, but they have additional texture when looked at from certain angles.",r)}function mr(r){return z("Radiant Holofoil","The newest holofoil added to the series! Uses a criss-cross linear gradient pattern that moves across the card.",r)}function br(r){return z("Rainbow Rare","Super glittery effect on top of pastel gradients. Achieved with background glitter and color-burn/hard-light blends.",r)}function xr(r){return z("Reverse Holo non-rares","Reverse holo cards come in many shapes and sizes. The background uses a foil and a mask layer along with a glare.",r,"reverse-holo")}function yr(r){return z("VMax (Alternate/Rainbow)","Vibrant and glittery overlay. Achieved with a background image of glitter/sparkles sandwiching linear gradients.",r)}function wr(r){return z("VMax","The gradient effect of Pokemon VMax is more subtle, using a larger background gradient which moves more slowly.",r)}function Sr(r){return z("VStar","Diagonal gradients overlaying a texture. Brighter with a pastel hue, making the gradient and texture more subtle.",r)}function kr(r){return z("Trainer Gallery (VMax)","Generally quite similar to the normal V and VMax cards, with a different background texture.",r)}function Cr(r){return z("Trainer Gallery (V)","Generally quite similar to the normal V and VMax cards, with a different background texture.",r)}function zr(r){return z("Trainer Holo","Diagonal gradients overlaying a texture, quite similar to the Ultra Rare cards but generally brighter.",r)}function Lr(r){return[]}function Pr(r,e){const n=[ur(r),or(r),xr(r),dr(r),fr(r),sr(r),cr(r),mr(r),gr(r),hr(r),vr(r),br(r),pr(r),wr(r),yr(r),Sr(r),Cr(r),kr(r),zr(r),...Lr()].map(o=>({...o,cards:o.cards.filter(m=>!e.has(m.id)).sort((m,g)=>m.name.localeCompare(g.name))})).filter(o=>o.cards.length>0).sort((o,m)=>o.name.localeCompare(m.name)),t=Object.fromEntries(n.map(o=>[o.name,o.cards])),i=Object.fromEntries(n.map(o=>[o.name,o.description])),s=Object.fromEntries(n.map(o=>[o.name,o.variant])),d=n.map(o=>o.name),v=d[0],c=t[v][0];return{categories:t,descriptions:i,variants:s,categoryNames:d,initialCategory:v,initialCard:c}}function Ve(r,e){let n=e;for(let t=0;t<r.length;t+=1)n^=r.charCodeAt(t),n=Math.imul(n,16777619);return n>>>0}function Ee(r){return r/4294967295}function Oe(r){const e=`${r.id}:${r.set}:${r.number}`,n=Ee(Ve(e,2166136261)),t=Ee(Ve(e,709607)),i={x:Math.floor(n*734),y:Math.floor(t*1280)};return{x:n,y:t,cosmosPixels:i}}function Tr({cssCard:r,cssCardImage:e,cssCardFront:n,cssCardRotator:t}){function i(l,x=0,k=100){return Math.min(Math.max(l,x),k)}function s(l,x=3){return parseFloat(l.toFixed(x))}function d(l,x,k,F,U){return s(F+(U-F)*(l-x)/(k-x))}function v(l){return["card","interactive",...(l.types??[]).map(x=>x.toLowerCase())].join(" ")}let c={pointerX:50,pointerY:50,rotateX:0,rotateY:0,backgroundX:50,backgroundY:50,opacity:0},o={...c},m;function g(l){const x=i(Math.sqrt((l.pointerY-50)*(l.pointerY-50)+(l.pointerX-50)*(l.pointerX-50))/50,0,1);r.style.setProperty("--pointer-x",`${l.pointerX}%`),r.style.setProperty("--pointer-y",`${l.pointerY}%`),r.style.setProperty("--pointer-from-center",String(x)),r.style.setProperty("--pointer-from-top",String(l.pointerY/100)),r.style.setProperty("--pointer-from-left",String(l.pointerX/100)),r.style.setProperty("--card-opacity",String(l.opacity)),r.style.setProperty("--rotate-x",`${l.rotateX}deg`),r.style.setProperty("--rotate-y",`${l.rotateY}deg`),r.style.setProperty("--background-x",`${l.backgroundX}%`),r.style.setProperty("--background-y",`${l.backgroundY}%`),r.style.setProperty("--card-scale","1"),r.style.setProperty("--translate-x","0px"),r.style.setProperty("--translate-y","0px")}function y(l=500){window.clearTimeout(m),m=window.setTimeout(()=>{r.classList.remove("interacting"),c={pointerX:50,pointerY:50,rotateX:0,rotateY:0,backgroundX:50,backgroundY:50,opacity:0}},l)}function h(l,x,k,F){const U=Oe(l);r.className=`${v(l)} loading`;const M=j(l,"masks",k,F),K=j(l,"foils",k,F);r.classList.toggle("masked",!!M),r.dataset.number=l.number.toLowerCase(),r.dataset.set=l.set,r.dataset.subtypes=(l.subtypes??[]).join(" ").toLowerCase(),r.dataset.supertype=l.supertype.toLowerCase(),r.dataset.rarity=De(l,k,F),r.dataset.trainerGallery=String(!!l.number.match(/^[tg]g/i)),t.setAttribute("aria-label",`Expand the Pokemon Card; ${l.name}.`),e.alt=`Front design of the ${l.name} Pokemon Card, with the stats and info around the edge`,n.style.setProperty("--seedx",String(U.x)),n.style.setProperty("--seedy",String(U.y)),n.style.setProperty("--cosmosbg",`${U.cosmosPixels.x}px ${U.cosmosPixels.y}px`),M?(n.style.setProperty("--mask",`url(${M})`),n.style.setProperty("--foil",`url(${K})`)):(n.style.removeProperty("--mask"),n.style.removeProperty("--foil")),e.onload=()=>{r.classList.remove("loading")},e.src=x}function b(l){window.clearTimeout(m),r.classList.add("interacting");const x={x:i(s(l.x*100)),y:i(s(l.y*100))},k={x:x.x-50,y:x.y-50};c={backgroundX:d(x.x,0,100,37,63),backgroundY:d(x.y,0,100,33,67),rotateX:s(-(k.x/3.5)),rotateY:s(k.y/3.5),pointerX:s(x.x),pointerY:s(x.y),opacity:1}}function S(l){const x=t.getBoundingClientRect(),k={x:l.clientX-x.left,y:l.clientY-x.top},F={x:i(k.x/x.width,0,1),y:i(k.y/x.height,0,1)};return b(F),F}function C(){y()}function f(){y(0)}function a(){o={pointerX:o.pointerX+(c.pointerX-o.pointerX)*.15,pointerY:o.pointerY+(c.pointerY-o.pointerY)*.15,rotateX:o.rotateX+(c.rotateX-o.rotateX)*.15,rotateY:o.rotateY+(c.rotateY-o.rotateY)*.15,backgroundX:o.backgroundX+(c.backgroundX-o.backgroundX)*.15,backgroundY:o.backgroundY+(c.backgroundY-o.backgroundY)*.15,opacity:o.opacity+(c.opacity-o.opacity)*.15},g(o)}return{updateCard:h,setPointer:b,handlePointerMove:S,handlePointerLeave:C,handleBlur:f,tick:a}}function V(r){return r.normalize("NFKD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().replace(/[^a-z0-9]/g,"")}function Fr(r,e){const n=r.categoryNames.flatMap(c=>r.categories[c].map(o=>({card:o,category:c,name:V(o.name),id:V(o.id),effect:V(c),rarity:V(o.rarity)}))).sort((c,o)=>c.card.name.localeCompare(o.card.name)),t=document.createElement("div");t.className="card-search";const i=document.createElement("input");i.type="search",i.placeholder="Search all cards by name, ID or effect",i.setAttribute("aria-label","Search all cards");const s=document.createElement("div");s.setAttribute("role","status");const d=document.createElement("div");d.className="card-results",t.append(i,s,d);function v(){i.value="",d.replaceChildren(),s.textContent=""}return i.addEventListener("input",()=>{const c=i.value.trim(),o=c.split(/\s+/).map(V).filter(Boolean),m=V(c);if(d.replaceChildren(),!c)return v();const g=n.filter(({name:h,id:b,effect:S,rarity:C})=>o.length&&o.every(f=>h.includes(f)||b.includes(f)||S.includes(f)||C.includes(f))),y=h=>h.id===m||h.name===m?0:1;g.sort((h,b)=>y(h)-y(b)),s.textContent=g.length?`${g.length} ${g.length===1?"match":"matches"}`:"No matching cards";for(const{card:h,category:b}of g){const S=document.createElement("button");S.type="button",S.textContent=h.name;const C=document.createElement("small");C.textContent=`${h.id} · ${b}`,S.append(C),S.onclick=()=>{i.focus(),e(h,b)},d.append(S)}d.scrollTop=0}),t.addEventListener("keydown",c=>{var m;if(c.isComposing)return;const o=c.target;if(c.key==="Escape")v(),i.focus();else if(c.key==="Enter"&&o===i)(m=d.querySelector("button"))==null||m.click();else if(c.key==="ArrowDown"||c.key==="ArrowUp"){const g=c.key==="ArrowDown"?o===i?d.firstElementChild:o.nextElementSibling:o===i?d.lastElementChild:o.previousElementSibling??i;g instanceof HTMLElement&&g.focus()}else return;c.preventDefault()}),{element:t,clear:v}}/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.21.0
 * @author George Michael Brower
 * @license MIT
 */class B{constructor(e,n,t,i,s="div"){this.parent=e,this.object=n,this.property=t,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(s),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(i),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),B.nextNameID=B.nextNameID||0,this.$name.id=`lil-gui-name-${++B.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",d=>d.stopPropagation()),this.domElement.addEventListener("keyup",d=>d.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(t)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("lil-disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const n=this.parent.add(this.object,this.property,e);return n.name(this._name),this.destroy(),n}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class Br extends B{constructor(e,n,t){super(e,n,t,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function fe(r){let e,n;return(e=r.match(/(#|0x)?([a-f0-9]{6})/i))?n=e[2]:(e=r.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=r.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),n?"#"+n:!1}const Ur={isPrimitive:!0,match:r=>typeof r=="string",fromHexString:fe,toHexString:fe},G={isPrimitive:!0,match:r=>typeof r=="number",fromHexString:r=>parseInt(r.substring(1),16),toHexString:r=>"#"+r.toString(16).padStart(6,0)},_r={isPrimitive:!1,match:r=>Array.isArray(r)||ArrayBuffer.isView(r),fromHexString(r,e,n=1){const t=G.fromHexString(r);e[0]=(t>>16&255)/255*n,e[1]=(t>>8&255)/255*n,e[2]=(t&255)/255*n},toHexString([r,e,n],t=1){t=255/t;const i=r*t<<16^e*t<<8^n*t<<0;return G.toHexString(i)}},Ar={isPrimitive:!1,match:r=>Object(r)===r,fromHexString(r,e,n=1){const t=G.fromHexString(r);e.r=(t>>16&255)/255*n,e.g=(t>>8&255)/255*n,e.b=(t&255)/255*n},toHexString({r,g:e,b:n},t=1){t=255/t;const i=r*t<<16^e*t<<8^n*t<<0;return G.toHexString(i)}},Mr=[Ur,G,_r,Ar];function Vr(r){return Mr.find(e=>e.match(r))}class Er extends B{constructor(e,n,t,i){super(e,n,t,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Vr(this.initialValue),this._rgbScale=i,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const s=fe(this.$text.value);s&&this._setValueFromHexString(s)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const n=this._format.fromHexString(e);this.setValue(n)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class de extends B{constructor(e,n,t){super(e,n,t,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",i=>{i.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class Rr extends B{constructor(e,n,t,i,s,d){super(e,n,t,"lil-number"),this._initInput(),this.min(i),this.max(s);const v=d!==void 0;this.step(v?d:this._getImplicitStep(),v),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,n=!0){return this._step=e,this._stepExplicit=n,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let n=(e-this._min)/(this._max-this._min);n=Math.max(0,Math.min(n,1)),this.$fill.style.width=n*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const n=()=>{let a=parseFloat(this.$input.value);isNaN(a)||(this._stepExplicit&&(a=this._snap(a)),this.setValue(this._clamp(a)))},t=a=>{const l=parseFloat(this.$input.value);isNaN(l)||(this._snapClampSetValue(l+a),this.$input.value=this.getValue())},i=a=>{a.key==="Enter"&&this.$input.blur(),a.code==="ArrowUp"&&(a.preventDefault(),t(this._step*this._arrowKeyMultiplier(a))),a.code==="ArrowDown"&&(a.preventDefault(),t(this._step*this._arrowKeyMultiplier(a)*-1))},s=a=>{this._inputFocused&&(a.preventDefault(),t(this._step*this._normalizeMouseWheel(a)))};let d=!1,v,c,o,m,g;const y=5,h=a=>{v=a.clientX,c=o=a.clientY,d=!0,m=this.getValue(),g=0,window.addEventListener("mousemove",b),window.addEventListener("mouseup",S)},b=a=>{if(d){const l=a.clientX-v,x=a.clientY-c;Math.abs(x)>y?(a.preventDefault(),this.$input.blur(),d=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(l)>y&&S()}if(!d){const l=a.clientY-o;g-=l*this._step*this._arrowKeyMultiplier(a),m+g>this._max?g=this._max-m:m+g<this._min&&(g=this._min-m),this._snapClampSetValue(m+g)}o=a.clientY},S=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",b),window.removeEventListener("mouseup",S)},C=()=>{this._inputFocused=!0},f=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",n),this.$input.addEventListener("keydown",i),this.$input.addEventListener("wheel",s,{passive:!1}),this.$input.addEventListener("mousedown",h),this.$input.addEventListener("focus",C),this.$input.addEventListener("blur",f)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");const e=(f,a,l,x,k)=>(f-a)/(l-a)*(k-x)+x,n=f=>{const a=this.$slider.getBoundingClientRect();let l=e(f,a.left,a.right,this._min,this._max);this._snapClampSetValue(l)},t=f=>{this._setDraggingStyle(!0),n(f.clientX),window.addEventListener("mousemove",i),window.addEventListener("mouseup",s)},i=f=>{n(f.clientX)},s=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",i),window.removeEventListener("mouseup",s)};let d=!1,v,c;const o=f=>{f.preventDefault(),this._setDraggingStyle(!0),n(f.touches[0].clientX),d=!1},m=f=>{f.touches.length>1||(this._hasScrollBar?(v=f.touches[0].clientX,c=f.touches[0].clientY,d=!0):o(f),window.addEventListener("touchmove",g,{passive:!1}),window.addEventListener("touchend",y))},g=f=>{if(d){const a=f.touches[0].clientX-v,l=f.touches[0].clientY-c;Math.abs(a)>Math.abs(l)?o(f):(window.removeEventListener("touchmove",g),window.removeEventListener("touchend",y))}else f.preventDefault(),n(f.touches[0].clientX)},y=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",g),window.removeEventListener("touchend",y)},h=this._callOnFinishChange.bind(this),b=400;let S;const C=f=>{if(Math.abs(f.deltaX)<Math.abs(f.deltaY)&&this._hasScrollBar)return;f.preventDefault();const l=this._normalizeMouseWheel(f)*this._step;this._snapClampSetValue(this.getValue()+l),this.$input.value=this.getValue(),clearTimeout(S),S=setTimeout(h,b)};this.$slider.addEventListener("mousedown",t),this.$slider.addEventListener("touchstart",m,{passive:!1}),this.$slider.addEventListener("wheel",C,{passive:!1})}_setDraggingStyle(e,n="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",e),document.body.classList.toggle("lil-dragging",e),document.body.classList.toggle(`lil-${n}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:n,deltaY:t}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(n=0,t=-e.wheelDelta/120,t*=this._stepExplicit?1:10),n+-t}_arrowKeyMultiplier(e){let n=this._stepExplicit?1:10;return e.shiftKey?n*=10:e.altKey&&(n/=10),n}_snap(e){let n=0;return this._hasMin?n=this._min:this._hasMax&&(n=this._max),e-=n,e=Math.round(e/this._step)*this._step,e+=n,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class Gr extends B{constructor(e,n,t,i){super(e,n,t,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(i)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(n=>{const t=document.createElement("option");t.textContent=n,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),n=this._values.indexOf(e);return this.$select.selectedIndex=n,this.$display.textContent=n===-1?e:this._names[n],this}}class $r extends B{constructor(e,n,t){super(e,n,t,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",i=>{i.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var Dr=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function Or(r){const e=document.createElement("style");e.innerHTML=r;const n=document.querySelector("head link[rel=stylesheet], head style");n?document.head.insertBefore(e,n):document.head.appendChild(e)}let Re=!1;class ue{constructor({parent:e,autoPlace:n=e===void 0,container:t,width:i,title:s="Controls",closeFolders:d=!1,injectStyles:v=!0,touchStyles:c=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),c&&this.domElement.classList.add("lil-allow-touch-styles"),!Re&&v&&(Or(Dr),Re=!0),t?t.appendChild(this.domElement):n&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),i&&this.domElement.style.setProperty("--width",i+"px"),this._closeFolders=d}add(e,n,t,i,s){if(Object(t)===t)return new Gr(this,e,n,t);const d=e[n];switch(typeof d){case"number":return new Rr(this,e,n,t,i,s);case"boolean":return new Br(this,e,n);case"string":return new $r(this,e,n);case"function":return new de(this,e,n)}console.error(`gui.add failed
	property:`,n,`
	object:`,e,`
	value:`,d)}addColor(e,n,t=1){return new Er(this,e,n,t)}addFolder(e){const n=new ue({parent:this,title:e});return this.root._closeFolders&&n.close(),n}load(e,n=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof de||t._name in e.controllers&&t.load(e.controllers[t._name])}),n&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){const n={controllers:{},folders:{}};return this.controllers.forEach(t=>{if(!(t instanceof de)){if(t._name in n.controllers)throw new Error(`Cannot save GUI with duplicate property "${t._name}"`);n.controllers[t._name]=t.save()}}),e&&this.folders.forEach(t=>{if(t._title in n.folders)throw new Error(`Cannot save GUI with duplicate folder "${t._title}"`);n.folders[t._title]=t.save()}),n}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const n=this.$children.clientHeight;this.$children.style.height=n+"px",this.domElement.classList.add("lil-transition");const t=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",t))};this.$children.addEventListener("transitionend",t);const i=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!e),requestAnimationFrame(()=>{this.$children.style.height=i+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(t=>t.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(n=>{e=e.concat(n.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(n=>{e=e.concat(n.foldersRecursive())}),e}}function Wr({cardLibrary:r,cards:e,initialCategory:n,initialCardId:t,onShowCssChange:i,onCardChange:s,onSelectionChange:d}){const v=new ue({title:"Card Library"});v.close();const c={category:r.categoryNames.includes(n)?n:r.initialCategory,showCss:!1,upscale:!0,activeId:t};i(c.showCss);const o=document.createElement("div");o.className="gui-description";const m=f=>Object.fromEntries(r.categories[f].map(a=>[`${a.name} (${a.id})`,a.id])),g=async(f,a)=>{h.clear(),c.category=a,y.updateDisplay(),c.activeId=f.id,o.textContent=r.descriptions[a],b.options(m(a)),b.updateDisplay(),d==null||d(f,a),S.enable(!!f.images.upscaled),await s(f,a,c.upscale)},y=v.add(c,"category",r.categoryNames).name("Type").onChange(async f=>{const a=r.categories[f];a.length>0&&await g(a[0],f)}),h=Fr(r,g);y.domElement.before(h.element),y.domElement.after(o),o.textContent=r.descriptions[c.category];const b=v.add(c,"activeId",m(c.category)).name("Select Card").onChange(async f=>{const a=e.find(l=>l.id===f);a&&await g(a,c.category)});v.add(c,"showCss").name("Show CSS").onChange(i);const S=v.add(c,"upscale").name("4× AI Upscale").onChange(async()=>{const f=e.find(a=>a.id===c.activeId);f&&await s(f,c.category,c.upscale)}),C=r.categories[c.category].find(f=>f.id===t)??r.categories[c.category][0];C&&(c.activeId=C.id,g(C,c.category))}const Hr="secret-rare-gold",Xr="swsh12pt5-160";function We(r){return r.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function Yr(r,e){return r.categoryNames.find(n=>n===e)??r.categoryNames.find(n=>We(n)===e)}function Ir(r,e){const n=new URLSearchParams(window.location.search),t=n.get("type")??Hr,i=Yr(r,t)??r.initialCategory,s=r.categories[i],d=n.get("card")??Xr,v=s.find(c=>c.id===d)??s[0]??e[0];return{category:i,card:v}}function Nr(r,e){const n=new URL(window.location.href);n.searchParams.set("type",We(r)),n.searchParams.set("card",e.id),history.replaceState({},"",n)}const qr=`struct Uniforms {\r
    resolution: vec2f,\r
    pointer: vec2f,\r
    rotation: vec2f,\r
    time: f32,\r
    dpr: f32,\r
    perspective: f32,\r
    opacity: f32,\r
    foilBrightness: f32,\r
    patternScaleX: f32,\r
    patternScaleY: f32,\r
    cosmosOffsetX: f32,\r
    cosmosOffsetY: f32,\r
    clipMode: f32,\r
    shinyKind: f32,\r
    hasMask: f32,\r
    viewportWidth: f32,\r
    _pad1: f32,\r
    focusGlow: vec4f,\r
};\r
\r
@group(0) @binding(0) var<uniform> uniforms: Uniforms;\r
\r
// Work in the unprojected card plane, in CSS pixels. CSS paints the\r
// shadow onto the same layer as the rounded button before rotating it.\r
fn cardBox(pos: vec2f, size: vec2f) -> vec4f {\r
    let viewport = uniforms.resolution / uniforms.dpr;\r
    let extent = size * viewport.y;\r
    let origin = floor((viewport - extent) * 0.5 + 0.5);\r
    let halfSize = max(floor(extent + 0.5), vec2f(1)) * 0.5;\r
    let center = origin + halfSize - viewport * 0.5;\r
    return vec4f(pos * (viewport.y * 0.5) - center * vec2f(1, -1), halfSize);\r
}\r
\r
fn cardDistance(pos: vec2f, halfSize: vec2f) -> f32 {\r
    let radius = halfSize * vec2f(0.091, 0.07);\r
    let edge = abs(pos) - halfSize;\r
    let q = edge + radius;\r
    if (min(q.x, q.y) <= 0.0) { return max(edge.x, edge.y); }\r
    return (length(max(q, vec2f(0)) / radius) - 1.0) * min(radius.x, radius.y);\r
}\r
\r
// Gaussian edge coverage. CSS box-shadow blur is twice the standard\r
// deviation. At a corner both edges attenuate the shadow.\r
fn shadowCoverage(p: vec2f, size: vec2f, blur: f32, spread: f32) -> f32 {\r
    let sigma = blur * 0.5;\r
    let edge = abs(p) - size - spread;\r
    let t = edge / sigma;\r
    let cdf = 1.0 / (1.0 + exp(clamp(t * (1.5976 + 0.070566 * t * t), vec2f(-20), vec2f(20))));\r
    let radius = max(0.0, min(size.x * 0.091, size.y * 0.07) + spread);\r
    let q = max(edge + radius, vec2f(0));\r
    let curve = (length(q) - radius) / sigma;\r
    let rounded = 1.0 / (1.0 + exp(clamp(curve * (1.5976 + 0.070566 * curve * curve), -20.0, 20.0)));\r
    return mix(cdf.x * cdf.y, rounded, smoothstep(0.0, sigma * 3.0, radius));\r
}\r
\r
// Premultiplied source-over, in back-to-front order from base.css.\r
fn shadowOver(under: vec4f, color: vec3f, alpha: f32) -> vec4f {\r
    return under * (1.0 - alpha) + vec4f(color * alpha, alpha);\r
}\r
\r
fn compositeCard(face: vec4f, pos: vec2f, size: vec2f) -> vec4f {\r
    if (face.a >= 1.0) { return face; }\r
    let focus = uniforms.focusGlow.a;\r
    let glow = uniforms.focusGlow.rgb;\r
    var shadow = vec4f(0);\r
    if (focus > 0.0) {\r
        shadow = shadowOver(shadow, glow, focus * shadowCoverage(pos, size, mix(20.0, 50.0, focus), -20.0 * focus));\r
    }\r
    let contact = shadowCoverage(pos + vec2f(0, 2.0 * (1.0 - focus)), size,\r
                                 mix(15.0, 40.0, focus), mix(-5.0, -30.0, focus));\r
    shadow = shadowOver(shadow, glow * focus, contact);\r
    shadow = shadowOver(shadow, vec3f(0), shadowCoverage(pos + vec2f(0, 10), size, 20.0, -5.0));\r
    if (focus > 0.0) {\r
        shadow = shadowOver(shadow, glow, focus * shadowCoverage(pos, size, mix(5.0, 12.0, focus), 2.0 * focus));\r
        shadow = shadowOver(shadow, vec3f(1, 0.905, 0.56), focus * shadowCoverage(pos, size, 2.0 + focus, 1.0));\r
        shadow = shadowOver(shadow, vec3f(1), focus * shadowCoverage(pos, size, 3.0, -1.0));\r
    }\r
    return shadowOver(shadow, face.rgb, face.a);\r
}\r
`,jr=`// Let the sampler wrap continuous coordinates. Wrapping with fract() before\r
// sampling creates derivative spikes and picks the wrong mip at tile seams.\r
@group(0) @binding(8) var repeatSampler: sampler;\r
\r
// CSS paints the image into a CSS-pixel-aligned rectangle before the card tilts.\r
fn paintedUv(uv: vec2f) -> vec2f {\r
    let size = getCardSize() * uniforms.resolution.y / uniforms.dpr;\r
    let origin = (uniforms.resolution / uniforms.dpr - size) * 0.5;\r
    return (uv * size + origin - floor(origin + 0.5)) / max(floor(size + 0.5), vec2f(1.0));\r
}\r
\r
fn sampleCard(uv: vec2f) -> vec4f {\r
    return textureSample(cardTexture, linearSampler, paintedUv(uv));\r
}\r
\r
// Centered background-size: cover crops the longer axis of the foil and mask.\r
fn sampleCover(tex: texture_2d<f32>, uv: vec2f) -> vec4f {\r
    let ratio = getCardSize() / vec2f(textureDimensions(tex));\r
    let scale = ratio / max(ratio.x, ratio.y);\r
    return textureSample(tex, linearSampler, (paintedUv(uv) - 0.5) * scale + 0.5);\r
}\r
\r
// A CSS circle is round in display pixels, not in normalized card coordinates.\r
fn circleRadiusFraction(uv: vec2f, center: vec2f) -> f32 {\r
    let size = getCardSize();\r
    return length((uv - center) * size) / length(max(center, 1.0 - center) * size);\r
}\r
\r
// CSS interpolates color stops with premultiplied alpha.\r
fn gradientMix(a: vec4f, b: vec4f, t: f32) -> vec4f {\r
    let alpha = mix(a.a, b.a, t);\r
    return vec4f(mix(a.rgb * a.a, b.rgb * b.a, t) / max(alpha, 0.00001), alpha);\r
}\r
\r
// CSS rasterizes the flat card before tilting. Reconstruct its four neighboring\r
// pixels and interpolate after the nonlinear glare and shine blends.\r
struct PaintGrid {\r
    size: vec2f,\r
    origin: vec2f,\r
    fraction: vec2f,\r
    lod: f32,\r
};\r
\r
fn paintGrid(uv: vec2f) -> PaintGrid {\r
    let size = max(vec2f(1), floor(getCardSize() * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr);\r
    let pixel = paintedUv(uv) * size - 0.5;\r
    let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
    // The final projection adds another bilinear filter.\r
    let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);\r
    return PaintGrid(size, floor(pixel) + 0.5, fract(pixel), lod);\r
}\r
\r
fn paintSample(grid: PaintGrid, i: u32) -> vec3f {\r
    let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
    let weight = mix(1.0 - grid.fraction, grid.fraction, corner);\r
    return vec3f((grid.origin + corner) / grid.size, weight.x * weight.y);\r
}\r
\r
// Center a cover-sized image on the same pixel grid. The bias preserves\r
// high-frequency etching through the subsequent projection.\r
fn paintCover(tex: texture_2d<f32>, uv: vec2f, size: vec2f, bias: f32) -> vec4f {\r
    let dims = vec2f(textureDimensions(tex));\r
    let layoutSize = getCardSize() * uniforms.resolution.y;\r
    let ratio = layoutSize / dims;\r
    let scale = max(ratio.x, ratio.y);\r
    let cover = dims * scale;\r
    let origin = (layoutSize - cover) * 0.5;\r
    let lod = max(0.0, -log2(scale) - bias);\r
    return textureSampleLevel(tex, linearSampler, (uv * size - origin) / cover, lod);\r
}\r
\r
// A foil in a blended background is aligned to the center of the\r
// rasterized box. Its parent mask is painted in layout coordinates.\r
fn blendedFoil(tex: texture_2d<f32>, uv: vec2f) -> vec4f {\r
    let ratio = getCardSize() * uniforms.resolution.y / vec2f(textureDimensions(tex));\r
    let scale = max(ratio.x, ratio.y);\r
    let pos = (uv - 0.5) * ratio / scale + 0.5;\r
    return textureSampleLevel(tex, linearSampler, pos, max(0.0, -log2(scale) - 1.0));\r
}\r
\r
// Repeating CSS backgrounds retain fractional layout dimensions. Chromium\r
// scales from the original image into a rounded, power-of-two reduced tile,\r
// then interpolates that tile. A recursive mip chain loses isolated grains.\r
fn paintTile(tex: texture_2d<f32>, uv: vec2f, fraction: f32) -> vec3f {\r
    let dims = vec2f(textureDimensions(tex));\r
    let ratio = dims / (getCardSize() * uniforms.resolution.y * fraction);\r
    let level = max(0.0, floor(log2(min(ratio.x, ratio.y))));\r
    let size = ceil(dims / exp2(level));\r
    let pixel = uv * size - 0.5;\r
    let origin = floor(pixel) + 0.5;\r
    let f = fract(pixel);\r
    let a = textureSampleLevel(tex, repeatSampler, origin / size, 0.0).rgb;\r
    let b = textureSampleLevel(tex, repeatSampler, (origin + vec2f(1, 0)) / size, 0.0).rgb;\r
    let c = textureSampleLevel(tex, repeatSampler, (origin + vec2f(0, 1)) / size, 0.0).rgb;\r
    let d = textureSampleLevel(tex, repeatSampler, (origin + 1.0) / size, 0.0).rgb;\r
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);\r
}\r
\r
// Glare pseudo-elements use the default mask-position (top left).\r
fn glareMask(tex: texture_2d<f32>, uv: vec2f) -> f32 {\r
    let dims = vec2f(textureDimensions(tex));\r
    let ratio = getCardSize() * uniforms.resolution.y / dims;\r
    let scale = max(ratio.x, ratio.y);\r
    return textureSampleLevel(tex, linearSampler, uv * (getCardSize() * uniforms.resolution.y) / (dims * scale), max(0.0, -log2(scale) - 1.0)).a;\r
}\r
`,Kr=`@group(0) @binding(0) var linearSampler: sampler;\r
@group(0) @binding(1) var source: texture_2d<f32>;\r
\r
struct Vertex {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
};\r
\r
@vertex\r
fn vertexMain(@builtin(vertex_index) i: u32) -> Vertex {\r
    let uv = vec2f(f32((i << 1u) & 2u), f32(i & 2u));\r
    return Vertex(vec4f(uv * vec2f(2, -2) + vec2f(-1, 1), 0, 1), uv);\r
}\r
\r
override gallery: bool = false;\r
\r
// Match the browser's integer box reduction. An odd axis needs three texels\r
// with weights 1:2:1 so the last row or column contributes at the same phase.\r
fn reduceArtwork(pos: vec2u) -> vec4f {\r
    let size = textureDimensions(source);\r
    let odd = size % vec2u(2);\r
    var sum = vec4f(0.0);\r
    for (var y = 0u; y < 2u + odd.y; y++) {\r
        for (var x = 0u; x < 2u + odd.x; x++) {\r
            let coord = min(2u * pos + vec2u(x, y), size - 1u);\r
            let weight = select(vec2u(1), 1u + odd, vec2u(x, y) == vec2u(1));\r
            sum += round(textureLoad(source, coord, 0) * 255.0) * f32(weight.x * weight.y);\r
        }\r
    }\r
    return floor(sum / f32(4u << (odd.x + odd.y))) / 255.0;\r
}\r
\r
@fragment\r
fn fragmentMain(input: Vertex) -> @location(0) vec4f {\r
    if (gallery) { return reduceArtwork(vec2u(input.position.xy)); }\r
    return textureSampleLevel(source, linearSampler, input.uv, 0.0);\r
}\r
`;function Zr(r,e){const n=r.createShaderModule({code:Kr}),t=d=>r.createRenderPipeline({layout:"auto",vertex:{module:n,entryPoint:"vertexMain"},fragment:{module:n,entryPoint:"fragmentMain",constants:{gallery:Number(d)},targets:[{format:"rgba8unorm"}]}}),i=t(!1),s=t(!0);return(d,v=!1)=>{const c=v?s:i,o=c.getBindGroupLayout(0),m=r.createCommandEncoder();let g=d.createView({mipLevelCount:1});for(let y=1;y<d.mipLevelCount;y++){const h=d.createView({baseMipLevel:y,mipLevelCount:1}),b=m.beginRenderPass({colorAttachments:[{view:h,loadOp:"clear",storeOp:"store"}]});b.setPipeline(c),b.setBindGroup(0,r.createBindGroup({layout:o,entries:[{binding:0,resource:e},{binding:1,resource:g}]})),b.draw(3),b.end(),g=h}r.queue.submit([m.finish()])}}const $=`fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn pointerFromCenter() -> f32 {\r
    return clamp(length(uniforms.pointer - vec2f(0.5)) / 0.5, 0.0, 1.0);\r
}\r
\r
fn cssBackgroundPosition() -> vec2f {\r
    return vec2f(\r
        mix(0.37, 0.63, uniforms.pointer.x),\r
        mix(0.33, 0.67, uniforms.pointer.y)\r
    );\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),\r
// box is the background layer's dimensions (only the aspect matters).\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);\r
    let high = base + (2.0 * blend - 1.0) * (d - base);\r
    return mix(low, high, step(0.5, blend));\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn exclusionBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return base + blend - 2.0 * base * blend;\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
// CSS hue preserves the backdrop's luminosity and channel range.\r
fn hueBlend(base: vec3f, hue: vec3f) -> vec3f {\r
    let weights = vec3f(0.30, 0.59, 0.11);\r
    let lum = dot(base, weights);\r
    let saturation = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));\r
    let delta = hue - dot(hue, weights);\r
    let lo = min(delta.r, min(delta.g, delta.b));\r
    let hi = max(delta.r, max(delta.g, delta.b));\r
    let scale = saturation / max(hi - lo, 0.00001);\r
    let limit = min(lum / max(-lo, 0.00001), (1.0 - lum) / max(hi, 0.00001));\r
    return lum + delta * min(scale, limit);\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
fn alphaOver(bottom: vec4f, top: vec4f) -> vec4f {\r
    let a = top.a + bottom.a * (1.0 - top.a);\r
    let rgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(a, 0.0001);\r
    return vec4f(rgb, a);\r
}\r
\r
// Six 5% intervals from the first stop at 5% to its repeat at 35%.\r
// The shared CSS moves purple to the first stop on ::after.\r
fn sunpillar(tRaw: f32, afterLayer: bool) -> vec3f {\r
    let colors = array<vec3f, 6>(\r
        vec3f(1.0, 0.478, 0.46), vec3f(1.0, 0.928, 0.38),\r
        vec3f(0.659, 1.0, 0.38), vec3f(0.52, 1.0, 0.968),\r
        vec3f(0.48, 0.584, 1.0), vec3f(0.847, 0.46, 1.0)\r
    );\r
    let t = fract((tRaw - select(0.05, 0.10, afterLayer)) / 0.30) * 6.0;\r
    let idx = i32(floor(t));\r
    let f = fract(t);\r
    return mix(colors[idx % 6], colors[(idx + 1) % 6], f);\r
}\r
\r
// 133deg repeating stripe, projected in the layer's px box so both the\r
// front and :after layers render parallel beams (only spacing differs).\r
fn diagonalStripeColor(layerUv: vec2f, box: vec2f) -> vec3f {\r
    let t = cssLinearGradientT(layerUv, 133.0, box) % 0.12;\r
    let dark = vec3f(14, 21, 46) / 255.0;\r
    let gray = vec3f(0.56, 0.64, 0.64);\r
    let cyan = vec3f(0.5614, 0.7586, 0.7586);\r
    if (t < 0.038) { return mix(dark, gray, t / 0.038); }\r
    if (t < 0.045) { return mix(gray, cyan, (t - 0.038) / 0.007); }\r
    if (t < 0.052) { return mix(cyan, gray, (t - 0.045) / 0.007); }\r
    if (t < 0.100) { return mix(gray, dark, (t - 0.052) / 0.048); }\r
    return dark;\r
}\r
\r
// Both shine backgrounds use the same 200% wide radial gradient.\r
fn radialAlpha(uv: vec2f, bg: vec2f) -> f32 {\r
    let size = vec2f(2.0, 1.0);\r
    let delta = backgroundSampleUv(uv, size, bg) - uniforms.pointer;\r
    let box = getCardSize() * size;\r
    let t = length(delta * box) / length(max(uniforms.pointer, 1.0 - uniforms.pointer) * box);\r
    return 0.1 + 0.05 * linearStep(0.12, 0.20, t) + 0.10 * linearStep(0.20, 1.20, t);\r
}\r
\r
fn stripeLayer(uv: vec2f, bg: vec2f, alpha: f32, after: bool, diagonalPos: vec2f) -> vec3f {\r
    let sunSize = vec2f(2.0, select(7.0, 4.0, after));\r
    let sun = sunpillar(1.0 - backgroundSampleUv(uv, sunSize, vec2f(0.0, bg.y)).y, after);\r
    let size = vec2f(select(3.0, 1.95, after), 1.0);\r
    // The negative position of ::after exposes part of the preceding tile.\r
    let tile = fract(backgroundSampleUv(uv, size, select(diagonalPos, -diagonalPos, after)));\r
    let stripe = diagonalStripeColor(tile, getCardSize() * size);\r
    let diagonal = mix(stripe, hardLightBlend(vec3f(0), stripe), alpha);\r
    return hueBlend(diagonal, sun);\r
}\r
\r
fn shineLayer(uv: vec2f, bg: vec2f, alpha: f32, after: bool) -> vec3f {\r
    return stripeLayer(uv, bg, alpha, after, vec2f(bg.x + bg.y * 0.2, bg.y));\r
}\r
\r
// The parent mask clips the exclusion layer and any white glow.\r
fn combinedShine(front: vec3f, after: vec3f, foil: vec4f, pfc: f32, mask: f32, glow: f32) -> vec3f {\r
    if (uniforms.hasMask < 0.5) {\r
        let base = exclusionBlend(front, foil.rgb);\r
        let upper = applyFilter(exclusionBlend(after, foil.rgb), pfc * 0.5 + 0.8, 1.6, 1.4);\r
        return applyFilter(exclusionBlend(base, upper), pfc * 0.3 + 0.35, 2.0, 1.5);\r
    }\r
    let base = mix(front, softLightBlend(front, foil.rgb), foil.a);\r
    let upper = mix(after, softLightBlend(after, foil.rgb), foil.a);\r
    let filtered = applyFilter(upper, pfc * 0.4 + 0.8, 1.5, 1.25);\r
    let combined = mix(base, exclusionBlend(base, filtered), mask);\r
    let highlighted = mix(combined, min(2.0 * combined, vec3f(1)), glow);\r
    return applyFilter(highlighted, pfc * 0.4 + 0.4, 1.4, 2.25);\r
}\r
`,Jr=`@group(0) @binding(1) var linearSampler: sampler;
@group(0) @binding(2) var cardTexture: texture_2d<f32>;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) localPos: vec2f,
};

fn rotateX(p: vec3f, angle: f32) -> vec3f {
    let s = sin(angle);
    let c = cos(angle);
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
}

fn rotateY(p: vec3f, angle: f32) -> vec3f {
    let s = sin(angle);
    let c = cos(angle);
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
}

@vertex
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {
    var output: VertexOutput;
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;
    var p = vec3f(pos, 0.0);
    p = rotateX(p, uniforms.rotation.y);
    p = rotateY(p, uniforms.rotation.x);
    let perspective = uniforms.perspective;
    let w = perspective - p.z;
    let x = (p.x / canvasAspect) * perspective;
    let y = p.y * perspective;
    output.position = vec4f(x, y, 0.0, w);
    output.uv = uv;
    output.localPos = pos;
    return output;
}

fn getCardSize() -> vec2f {
    let cardAspect = 0.718;
    let panePadding = 48.0 * uniforms.dpr;
    let maxWidthFromHeight = 0.6;
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);
    return vec2f(cardWidth, cardWidth / cardAspect);
}

// CSS: radial-gradient(farthest-corner circle at pointer, white 10%, white 20%, black 90%)
fn glareLayer(uv: vec2f) -> vec4f {
    let t = circleRadiusFraction(uv, uniforms.pointer);
    let white = vec4f(1, 1, 1, 0.65);
    let inner = gradientMix(vec4f(1, 1, 1, 0.8), white, clamp((t - 0.1) / 0.1, 0.0, 1.0));
    let glare = gradientMix(inner, vec4f(0, 0, 0, 0.5), clamp((t - 0.2) / 0.7, 0.0, 1.0));
    return vec4f(glare.rgb, glare.a * uniforms.opacity);
}

// CSS: mix-blend-mode: overlay
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {
    return mix(
        2.0 * base * blend,
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),
        step(vec3f(0.5), base)
    );
}

@fragment
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {
    let cardSize = getCardSize();
    let box = cardBox(localPos, cardSize);
    let dist = cardDistance(box.xy, box.zw);
    let cardUV = vec2f(
        (localPos.x / (cardSize.x * 2.0)) + 0.5,
        0.5 - (localPos.y / (cardSize.y * 2.0))
    );

    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);
    var card: vec4f;
    if (uniforms.opacity == 0.0) {
        card = sampleCard(cardUV);
    } else {
        let grid = paintGrid(cardUV);
        let glare = glareLayer(cardUV);
        card = vec4f(0);
        for (var i = 0u; i < 4u; i++) {
            let tap = paintSample(grid, i);
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);
            let rgb = mix(art.rgb, overlayBlend(art.rgb, glare.rgb), glare.a * cardMask);
            card += tap.z * vec4f(rgb, art.a);
        }
    }
    let finalCard = vec4f(card.rgb, card.a * cardMask);
    return compositeCard(finalCard, box.xy, box.zw);
}
`,Qr=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var cosmosBottomTexture: texture_2d<f32>;\r
@group(0) @binding(6) var cosmosMiddleTexture: texture_2d<f32>;\r
@group(0) @binding(7) var cosmosTopTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn pointerFromCenter() -> f32 {\r
    return clamp(length(uniforms.pointer - vec2f(0.5)) / 0.5, 0.0, 1.0);\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),\r
// box is the background layer's dimensions (only the aspect matters).\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
fn multiplyBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return base * blend;\r
}\r
\r
fn lightenBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return max(base, blend);\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);\r
    let high = base + (2.0 * blend - 1.0) * (d - base);\r
    return mix(low, high, step(0.5, blend));\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
fn colorBurnBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let burned = 1.0 - min((vec3f(1.0) - base) / max(blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(burned, vec3f(0.0), blend <= vec3f(0.0));\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
fn alphaOver(bottom: vec4f, top: vec4f) -> vec4f {\r
    let a = top.a + bottom.a * (1.0 - top.a);\r
    let rgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(a, 0.0001);\r
    return vec4f(rgb, a);\r
}\r
\r
// CSS background-blend-mode compositing: the blend result only applies where\r
// the backdrop has coverage; over transparent backdrop the source paints as-is.\r
// mode: 0 multiply, 1 color-burn, 2 lighten\r
fn compositeBackgroundLayer(bottom: vec4f, top: vec4f, mode: i32) -> vec4f {\r
    var blended: vec3f;\r
    if (mode == 0) {\r
        blended = multiplyBlend(bottom.rgb, top.rgb);\r
    } else if (mode == 1) {\r
        blended = colorBurnBlend(bottom.rgb, top.rgb);\r
    } else {\r
        blended = lightenBlend(bottom.rgb, top.rgb);\r
    }\r
    let co = top.a * (1.0 - bottom.a) * top.rgb\r
        + top.a * bottom.a * blended\r
        + (1.0 - top.a) * bottom.a * bottom.rgb;\r
    let ao = top.a + bottom.a * (1.0 - top.a);\r
    return vec4f(co / max(ao, 0.00001), ao);\r
}\r
\r
// repeating-linear-gradient(82deg, 12 stops at 4% spacing): a rainbow that\r
// runs up and mirrors back down. Tile spans 4%..48% (period 44%, 11 intervals).\r
fn rainbowColor(index: i32) -> vec3f {\r
    switch (((index % 11) + 11) % 11) {\r
        case 0: { return vec3f(0.860, 0.799, 0.340); }\r
        case 1: { return vec3f(0.472, 0.780, 0.220); }\r
        case 2: { return vec3f(0.225, 0.755, 0.719); }\r
        case 3: { return vec3f(0.284, 0.391, 0.816); }\r
        case 4: { return vec3f(0.667, 0.280, 0.820); }\r
        case 5: { return vec3f(0.799, 0.221, 0.549); }\r
        case 6: { return vec3f(0.799, 0.221, 0.549); }\r
        case 7: { return vec3f(0.667, 0.280, 0.820); }\r
        case 8: { return vec3f(0.284, 0.391, 0.816); }\r
        case 9: { return vec3f(0.225, 0.755, 0.719); }\r
        default: { return vec3f(0.472, 0.780, 0.220); }\r
    }\r
}\r
\r
// The 12th stop wraps back to the 1st color, so interval 10 ends on stop 0.\r
fn rainbow82(uv: vec2f, pos: vec2f, cardBox: vec2f) -> vec3f {\r
    let layerUv = backgroundSampleUv(uv, vec2f(4.0, 9.0), pos);\r
    let tRaw = cssLinearGradientT(layerUv, 82.0, cardBox * vec2f(4.0, 9.0));\r
    let phase = fract((tRaw - 0.04) / 0.44) * 11.0;\r
    let idx = i32(floor(phase));\r
    let f = phase - floor(phase);\r
    let c0 = rainbowColor(idx);\r
    let c1 = select(rainbowColor(idx + 1), vec3f(0.860, 0.799, 0.340), idx == 10);\r
    return mix(c0, c1, f);\r
}\r
\r
// Element bottom layer: radial with per-stop alpha (0.5 / 0.3 / 1.0).\r
fn shineRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec4f(0.780, 1.000, 1.000, 0.5);\r
    let mid = vec4f(0.510, 0.630, 0.630, 0.3);\r
    let dark = vec4f(0.0, 0.0, 0.0, 1.0);\r
    if (t < 0.40) {\r
        return gradientMix(light, mid, linearStep(0.05, 0.40, t));\r
    }\r
    return gradientMix(mid, dark, linearStep(0.40, 1.30, t));\r
}\r
\r
// Artwork clip: 0 = basic (--clip), 1 = stage (--clip-stage approximated as\r
// its bounding inset), 2 = trainer (--clip-trainer).\r
fn artworkClip(uv: vec2f) -> f32 {\r
    if (uniforms.clipMode < 0.5) {\r
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= 0.92 && uv.y >= 0.0985 && uv.y <= 0.4715);\r
    }\r
    if (uniforms.clipMode < 1.5) {\r
        let base = uv.x >= 0.08 && uv.x <= 0.92 && uv.y >= 0.16 && uv.y <= 0.4715;\r
        let topLeft = uv.x >= 0.12 && uv.x < 0.17 && uv.y >= mix(0.16, 0.12, linearStep(0.12, 0.17, uv.x)) && uv.y <= 0.4715;\r
        let topMid = uv.x >= 0.17 && uv.x < 0.54 && uv.y >= 0.12 && uv.y <= 0.4715;\r
        let topRight = uv.x >= 0.54 && uv.x < 0.57 && uv.y >= mix(0.12, 0.0985, linearStep(0.54, 0.57, uv.x)) && uv.y <= 0.4715;\r
        let right = uv.x >= 0.57 && uv.x <= 0.915 && uv.y >= 0.0985 && uv.y <= 0.4715;\r
        return select(0.0, 1.0, base || topLeft || topMid || topRight || right);\r
    }\r
    return select(0.0, 1.0, uv.x >= 0.085 && uv.x <= 0.915 && uv.y >= 0.145 && uv.y <= 0.518);\r
}\r
\r
// Combined shine content of the element and its pseudo-layers, before the\r
// parent filter. Each pseudo has its own filter, then blends into the group.\r
fn combinedShine(uv: vec2f, galaxyUv: vec2f, lod: f32, mask: f32) -> vec3f {\r
    let cardBox = getCardSize();\r
    let pfl = clamp(uniforms.pointer.x, 0.0, 1.0);\r
    let pft = clamp(uniforms.pointer.y, 0.0, 1.0);\r
\r
    // Element: cosmos-bottom (color-burn) over rainbow (multiply) over radial.\r
    let bottomTex = textureSampleLevel(cosmosBottomTexture, repeatSampler, galaxyUv, lod);\r
    var layer = shineRadial(uv);\r
    let rainbowA = rainbow82(uv, vec2f(0.10 + pfl * 0.80, 0.10 + pft * 0.80), cardBox);\r
    layer = compositeBackgroundLayer(layer, vec4f(rainbowA, 1.0), 0);\r
    layer = compositeBackgroundLayer(layer, bottomTex, 1);\r
\r
    // :before — cosmos-middle (lighten) over rainbow, overlay into the group.\r
    let middleTex = textureSampleLevel(cosmosMiddleTexture, repeatSampler, galaxyUv, lod);\r
    let rainbowB = rainbow82(uv, vec2f(0.15 + pfl * 0.70, 0.15 + pft * 0.70), cardBox);\r
    var before = compositeBackgroundLayer(vec4f(rainbowB, 1.0), middleTex, 2);\r
    let beforeFiltered = applyFilter(before.rgb, 1.25, 1.75, 0.8);\r
    var group = mix(layer.rgb, overlayBlend(layer.rgb, beforeFiltered), mask);\r
\r
    // :after — cosmos-top (multiply) over rainbow, multiply into the group.\r
    let topTex = textureSampleLevel(cosmosTopTexture, repeatSampler, galaxyUv, lod);\r
    let rainbowC = rainbow82(uv, vec2f(0.20 + pfl * 0.60, 0.20 + pft * 0.60), cardBox);\r
    var after = compositeBackgroundLayer(vec4f(rainbowC, 1.0), topTex, 0);\r
    let afterFiltered = applyFilter(after.rgb, 1.25, 1.75, 0.8);\r
    group = mix(group, multiplyBlend(group, afterFiltered), mask);\r
\r
    // Parent filter: brightness(1) contrast(1) saturate(0.8).\r
    return applyFilter(group, 1.0, 1.0, 0.8);\r
}\r
\r
// Glare element: radial with per-stop alpha (0.8 -> 1.0), overlay blend.\r
fn glareRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec4f(0.900, 0.960, 1.000, 0.8);\r
    let dark = vec4f(0.180, 0.170, 0.230, 1.0);\r
    return gradientMix(light, dark, linearStep(0.05, 1.50, t));\r
}\r
\r
// Glare :after: soft-light radial, opacity 1 - pointer-from-top * 0.75.\r
fn glareAfterRadial(uv: vec2f) -> vec3f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec3f(0.973, 0.920, 1.000);\r
    let dark = vec3f(0.10, 0.10, 0.10);\r
    return mix(light, dark, linearStep(0.05, 0.60, t));\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let maskColor = sampleCover(maskTexture, cardUV);\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    let foilMask = select(1.0, maskColor.a, uniforms.hasMask > 0.5);\r
    let clipMask = artworkClip(cardUV);\r
\r
    // Soft-light only blends with the covered part of the translucent radial.\r
    let bg = glareRadial(cardUV);\r
    let after = applyFilter(glareAfterRadial(cardUV), 0.75, 2.5, 2.0);\r
    let afterOpacity = (1.0 - uniforms.pointer.y * 0.75) * clipMask;\r
    let blended = mix(after, softLightBlend(bg.rgb, after), bg.a);\r
    let glare = alphaOver(bg, vec4f(blended, afterOpacity));\r
    let glareRgb = applyFilter(glare.rgb, 0.75, 2.0, 2.0);\r
    let glareAlpha = glare.a * min((0.25 + pointerFromCenter()) * uniforms.opacity, 1.0) * cardMask;\r
\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        // Reconstruct the browser's flat artwork grid before projecting it.\r
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
        let pixel = paintedUv(cardUV) * size - 0.5;\r
        let origin = floor(pixel) + 0.5;\r
        let f = fract(pixel);\r
        let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);\r
        // CSS cover scales all three images together. The seeded background\r
        // offset is in CSS pixels and stays fixed while the card rotates.\r
        let image = vec2f(textureDimensions(cosmosBottomTexture));\r
        let scale = max(size.x / image.x, size.y / image.y);\r
        let offset = vec2f(uniforms.cosmosOffsetX, uniforms.cosmosOffsetY) * uniforms.dpr;\r
        let galaxyLod = max(0.0, -log2(scale));\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
            let weight = mix(1.0 - f, f, corner);\r
            let pos = origin + corner;\r
            let art = textureSampleLevel(cardTexture, linearSampler, pos / size, lod);\r
            let lit = mix(art.rgb, overlayBlend(art.rgb, glareRgb), glareAlpha);\r
            var rgb = lit;\r
            if (clipMask * foilMask > 0.0) {\r
                let galaxyUv = (pos - offset) / (image * scale);\r
                let shine = combinedShine(pos / size, galaxyUv, galaxyLod, foilMask);\r
                rgb = mix(lit, colorDodgeBlend(lit, shine), foilMask * uniforms.opacity * cardMask);\r
            }\r
            card += weight.x * weight.y * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,en=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn cssBackgroundPosition() -> vec2f {\r
    return vec2f(\r
        mix(0.37, 0.63, uniforms.pointer.x),\r
        mix(0.33, 0.67, uniforms.pointer.y)\r
    );\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),\r
// box is the background layer's dimensions (only the aspect matters).\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn screenBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return 1.0 - (1.0 - base) * (1.0 - blend);\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let weights = vec3f(0.30, 0.59, 0.11);\r
    let lum = dot(blend, weights);\r
    let delta = base - dot(base, weights);\r
    let lo = min(delta.r, min(delta.g, delta.b));\r
    let hi = max(delta.r, max(delta.g, delta.b));\r
    let limit = min(lum / max(-lo, 0.00001), (1.0 - lum) / max(hi, 0.00001));\r
    return lum + delta * min(1.0, limit);\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
fn alphaOver(bottom: vec4f, top: vec4f) -> vec4f {\r
    let a = top.a + bottom.a * (1.0 - top.a);\r
    let rgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(a, 0.0001);\r
    return vec4f(rgb, a);\r
}\r
\r
// --violet, --blue, --green, --yellow, --red from base.css.\r
fn holoRainbowColor(index: i32) -> vec3f {\r
    switch (((index % 5) + 5) % 5) {\r
        case 0: { return vec3f(0.788, 0.161, 0.945); }\r
        case 1: { return vec3f(0.051, 0.741, 0.914); }\r
        case 2: { return vec3f(0.129, 0.914, 0.522); }\r
        case 3: { return vec3f(0.933, 0.875, 0.063); }\r
        default: { return vec3f(0.973, 0.055, 0.208); }\r
    }\r
}\r
\r
// 110deg gradient with 15 evenly-spaced stops (5 colors x 3): 14 intervals.\r
fn holoRainbow(uv: vec2f, cardBox: vec2f) -> vec3f {\r
    let bg = cssBackgroundPosition();\r
    let pos = vec2f((0.5 - bg.x) * 2.6 + 0.5, (0.5 - bg.y) * 3.5 + 0.5);\r
    let layerUv = fract(backgroundSampleUv(uv, vec2f(4.0), pos));\r
    let t = clamp(cssLinearGradientT(layerUv, 110.0, cardBox * 4.0), 0.0, 1.0) * 14.0;\r
    let idx = i32(floor(min(t, 13.0)));\r
    let f = t - floor(t);\r
    return mix(holoRainbowColor(idx), holoRainbowColor(idx + 1), f);\r
}\r
\r
// The media query follows viewport width even when the panes stack.\r
fn scanlines(pixelX: f32) -> vec3f {\r
    let period = select(4.0, 2.0, uniforms.viewportWidth <= 900.0);\r
    return select(vec3f(0.4), vec3f(0.0), fract(pixelX / (period * uniforms.dpr)) < 0.5);\r
}\r
\r
// :before bar gradient: black background with two gray beams per tile.\r
// Stops at 6% / 9% / 10.5% / 12% / 15% of the gradient line, tile ends at\r
// tileEnd (42% for the first layer, 30% for the second).\r
fn barGradient(x: f32, tileEnd: f32) -> vec3f {\r
    let barColor = vec3f(0.7);\r
    let barBg = vec3f(0.0);\r
    let period = tileEnd - 0.06;\r
    let p = fract((x - 0.06) / period) * period;\r
    if (p < 0.03) { return mix(barBg, barColor, linearStep(0.0, 0.03, p)); }\r
    if (p < 0.045) { return mix(barColor, barBg, linearStep(0.03, 0.045, p)); }\r
    if (p < 0.06) { return mix(barBg, barColor, linearStep(0.045, 0.06, p)); }\r
    if (p < 0.09) { return mix(barColor, barBg, linearStep(0.06, 0.09, p)); }\r
    return barBg;\r
}\r
\r
// :before — two 90deg beam layers, screen-blended, then hard-light.\r
fn beamLayer(uv: vec2f) -> vec3f {\r
    let bg = cssBackgroundPosition();\r
    let pos1 = vec2f((0.5 - bg.x) * 1.65 + 0.5 + bg.y * 0.5, bg.x);\r
    let pos2 = vec2f((0.5 - bg.x) * -0.9 + 0.5 - bg.y * 0.75, bg.y);\r
    let x1 = backgroundSampleUv(uv, vec2f(2.0, 2.0), pos1).x;\r
    let x2 = backgroundSampleUv(uv, vec2f(2.0, 2.0), pos2).x;\r
    let layer = screenBlend(barGradient(fract(x2), 0.30), barGradient(fract(x1), 0.42));\r
    return applyFilter(layer, 1.15, 1.1, 1.0);\r
}\r
\r
// :after — luminosity radial with per-stop alpha (0.8 / 0.1 / 1.0).\r
fn luminosityRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec4f(0.90, 0.90, 0.90, 0.8);\r
    let mid = vec4f(0.78, 0.78, 0.78, 0.1);\r
    let dark = vec4f(0.0, 0.0, 0.0, 1.0);\r
    if (t < 0.25) {\r
        return gradientMix(light, mid, linearStep(0.0, 0.25, t));\r
    }\r
    return gradientMix(mid, dark, linearStep(0.25, 0.90, t));\r
}\r
\r
// Artwork clip: 0 = basic (--clip), 1 = stage, 2 = trainer/item/supporter.\r
fn artworkClip(uv: vec2f) -> f32 {\r
    if (uniforms.clipMode < 0.5) {\r
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= 0.92 && uv.y >= 0.0985 && uv.y <= 0.4715);\r
    }\r
    if (uniforms.clipMode < 1.5) {\r
        // --clip-stage leaves space for the evolution badge at top left.\r
        let top = 0.16 - 0.02 * linearStep(0.12, 0.16, uv.x)\r
                       - 0.02 * linearStep(0.16, 0.17, uv.x)\r
                       - 0.0215 * linearStep(0.54, 0.57, uv.x);\r
        let right = mix(0.915, 0.92, linearStep(0.0985, 0.4715, uv.y));\r
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= right && uv.y >= top && uv.y <= 0.4715);\r
    }\r
    return select(0.0, 1.0, uv.x >= 0.085 && uv.x <= 0.915 && uv.y >= 0.145 && uv.y <= 0.518);\r
}\r
\r
// Base .card__glare radial: white(0.8) 10%, white(0.65) 20%, black(0.5) 90%.\r
fn glareRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    if (t < 0.10) {\r
        return vec4f(1.0, 1.0, 1.0, 0.8);\r
    }\r
    if (t < 0.20) {\r
        return vec4f(1.0, 1.0, 1.0, mix(0.8, 0.65, linearStep(0.10, 0.20, t)));\r
    }\r
    let f = linearStep(0.20, 0.90, t);\r
    return gradientMix(vec4f(1, 1, 1, 0.65), vec4f(0, 0, 0, 0.5), f);\r
}\r
\r
// Glare :after radial: cyan-white 5%, gray(0.25) 55%, black(0.36) 110%.\r
fn glareAfterRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec4f(0.90, 1.00, 1.00, 1.0);\r
    let mid = vec4f(0.39, 0.39, 0.39, 0.25);\r
    let dark = vec4f(0.0, 0.0, 0.0, 0.36);\r
    if (t < 0.55) {\r
        return gradientMix(light, mid, linearStep(0.05, 0.55, t));\r
    }\r
    return gradientMix(mid, dark, linearStep(0.55, 1.10, t));\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let mask = select(1.0, sampleCover(maskTexture, cardUV).a, uniforms.hasMask > 0.5);\r
        let opacity = uniforms.opacity * cardMask;\r
        let bg = glareRadial(cardUV);\r
        let after = glareAfterRadial(cardUV);\r
        let filtered = applyFilter(after.rgb, 0.6, 3.0, 1.0);\r
        let blended = mix(filtered, overlayBlend(bg.rgb, filtered), bg.a);\r
        let lum = luminosityRadial(cardUV);\r
        let lumColor = applyFilter(lum.rgb, 0.6, 4.0, 1.0);\r
\r
        // Reconstruct the browser's flat artwork grid before projecting it.\r
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
        let pixel = paintedUv(cardUV) * size - 0.5;\r
        let origin = floor(pixel) + 0.5;\r
        let f = fract(pixel);\r
        let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
            let weight = mix(1.0 - f, f, corner);\r
            let pos = origin + corner;\r
            let point = pos / size;\r
            let art = textureSampleLevel(cardTexture, linearSampler, point, lod);\r
            let clip = artworkClip(point);\r
            let glare = alphaOver(bg, vec4f(blended, after.a * clip));\r
            let glareRgb = applyFilter(glare.rgb, 0.8, 1.5, 1.0);\r
            var rgb = mix(art.rgb, overlayBlend(art.rgb, glareRgb), glare.a * 0.8 * opacity);\r
\r
            // Blend at fixed card pixel centers so tilting never switches\r
            // a whole screen pixel between the dark and bright scanlines.\r
            if (clip * mask > 0.0) {\r
                var group = overlayBlend(scanlines(pos.x), holoRainbow(point, cardSize));\r
                group = mix(group, hardLightBlend(group, beamLayer(point)), mask);\r
                group = mix(group, luminosityBlend(group, lumColor), lum.a * mask);\r
                let shine = applyFilter(group, 1.1, 1.1, 1.2);\r
                rgb = mix(rgb, colorDodgeBlend(rgb, shine), mask * opacity);\r
            }\r
            card += weight.x * weight.y * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,rn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn adjustBrightnessContrast(color: vec3f, brightness: f32, contrast: f32) -> vec3f {\r
    return clamp((color * brightness - vec3f(0.5)) * contrast + vec3f(0.5), vec3f(0.0), vec3f(1.0));\r
}\r
\r
fn differenceBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return abs(base - blend);\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);\r
    let high = base + (2.0 * blend - 1.0) * (d - base);\r
    return mix(low, high, step(0.5, blend));\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.00001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
fn radialReversePattern(uv: vec2f) -> vec3f {\r
    let backgroundUv = ((uv - vec2f(0.5)) / 1.2) + vec2f(0.5);\r
    let t = circleRadiusFraction(backgroundUv, uniforms.pointer);\r
    let whiteToBlack = 1.0 - clamp((t - 0.05) / 0.45, 0.0, 1.0);\r
    let blackToWhite = clamp((t - 0.5) / 0.3, 0.0, 1.0);\r
    return vec3f(max(whiteToBlack, blackToWhite));\r
}\r
\r
fn diagonalPattern(uv: vec2f) -> vec3f {\r
    let backgroundUv = (uv + uniforms.pointer) * 0.5;\r
    let axis = 1.0 - dot(backgroundUv, vec2f(0.718, 1.0)) / 1.718;\r
    let blackToWhite = clamp((axis - 0.15) / 0.35, 0.0, 1.0);\r
    let whiteToBlack = 1.0 - clamp((axis - 0.5) / 0.35, 0.0, 1.0);\r
    let band = blackToWhite * whiteToBlack;\r
    return vec3f(band);\r
}\r
\r
fn linearStep(a: f32, b: f32, x: f32) -> f32 {\r
    return clamp((x - a) / (b - a), 0.0, 1.0);\r
}\r
\r
fn artworkClip(uv: vec2f) -> f32 {\r
    if (uniforms.clipMode < 0.5) {\r
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= 0.92 && uv.y >= 0.0985 && uv.y <= 0.4715);\r
    }\r
    if (uniforms.clipMode < 1.5) {\r
        // --clip-stage leaves space for the evolution badge at top left.\r
        let top = 0.16 - 0.02 * linearStep(0.12, 0.16, uv.x)\r
                       - 0.02 * linearStep(0.16, 0.17, uv.x)\r
                       - 0.0215 * linearStep(0.54, 0.57, uv.x);\r
        let right = mix(0.915, 0.92, linearStep(0.0985, 0.4715, uv.y));\r
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= right && uv.y >= top && uv.y <= 0.4715);\r
    }\r
    return select(0.0, 1.0, uv.x >= 0.085 && uv.x <= 0.915 && uv.y >= 0.145 && uv.y <= 0.518);\r
}\r
\r
fn glareLayer(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let white = vec4f(1, 1, 1, 0.5);\r
    let inner = gradientMix(vec4f(1, 1, 1, 0.8), white, linearStep(0.1, 0.2, t));\r
    let base = gradientMix(inner, vec4f(0, 0, 0, 0.75), linearStep(0.2, 0.9, t));\r
\r
    // The artwork glare is composited inside the filtered parent.\r
    let highlight = gradientMix(vec4f(1), white, linearStep(0.1, 0.2, t));\r
    let artwork = gradientMix(highlight, vec4f(0, 0, 0, 0.5), linearStep(0.2, 1.2, t));\r
    let a = artwork.a * artworkClip(uv) * uniforms.opacity;\r
    let alpha = a + base.a * (1.0 - a);\r
    let rgb = mix(base.rgb, adjustBrightnessContrast(artwork.rgb, 1.0, 1.5), a / alpha);\r
    return vec4f(adjustBrightnessContrast(rgb, 0.7, 1.5), alpha * uniforms.opacity);\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let grid = paintGrid(cardUV);\r
        let pfc = min(1.0, length(uniforms.pointer - 0.5) * 2.0);\r
        let opacity = clamp(1.5 * uniforms.opacity - pfc, 0.0, 1.0) * cardMask;\r
        let diagonal = diagonalPattern(cardUV);\r
        let radial = radialReversePattern(cardUV);\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let tap = paintSample(grid, i);\r
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);\r
            let foil = blendedFoil(foilTexture, tap.xy);\r
            let mask = paintCover(maskTexture, tap.xy, grid.size, 0.0).a;\r
            let pattern = softLightBlend(differenceBlend(foil.rgb, diagonal), radial);\r
            let shine = adjustBrightnessContrast(pattern, uniforms.foilBrightness, 1.5);\r
            let glare = glareLayer(tap.xy);\r
            let lit = mix(art.rgb, overlayBlend(art.rgb, glare.rgb), glare.a * cardMask);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), opacity * mask);\r
            card += tap.z * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,nn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
// Blend modes\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
}\r
\r
fn colorBurnBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(1.0) - min((vec3f(1.0) - base) / max(blend, vec3f(0.0001)), vec3f(1.0));\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    if (blend <= 0.5) {\r
        return base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    } else {\r
        let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(base), base > 0.25);\r
        return base + (2.0 * blend - 1.0) * (d - base);\r
    }\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
// CSS saturation uses channel range and preserves the backdrop luminosity.\r
fn saturationBlend(base: vec3f, saturation: f32) -> vec3f {\r
    let weights = vec3f(0.30, 0.59, 0.11);\r
    let lum = dot(base, weights);\r
    let low = min(base.r, min(base.g, base.b));\r
    let high = max(base.r, max(base.g, base.b));\r
    if (high <= low) { return base; }\r
    // Limit the scale to keep the result in gamut without shifting luminosity.\r
    let scale = min(saturation / (high - low),\r
                    min(lum / max(lum - low, 0.00001), (1.0 - lum) / max(high - lum, 0.00001)));\r
    return lum + (base - lum) * scale;\r
}\r
\r
// The ::after gradient starts at 5% and repeats at 35%, with six intervals.\r
fn stripeSaturation(uv: vec2f) -> f32 {\r
    let colors = array<vec3f, 6>(\r
        vec3f(0.847, 0.46, 1.0), vec3f(1.0, 0.478, 0.46),\r
        vec3f(1.0, 0.928, 0.38), vec3f(0.659, 1.0, 0.38),\r
        vec3f(0.52, 1.0, 0.968), vec3f(0.48, 0.584, 1.0)\r
    );\r
    let centered = uniforms.pointer - 0.5;\r
    let pos = 0.5 - centered * vec2f(0.26, 0.34) * 3.0;\r
    let size = vec2f(4.0, 8.0);\r
    let layer = (uv + (size - 1.0) * pos) / size;\r
    let angle = radians(133.0);\r
    let axis = vec2f(sin(angle), -cos(angle)) * size * getCardSize();\r
    let t = dot(layer, axis) / (axis.x + axis.y);\r
    let phase = fract((t - 0.05) / 0.30) * 6.0;\r
    let i = u32(phase) % 6u;\r
    let color = mix(colors[i], colors[(i + 1u) % 6u], fract(phase));\r
    let brightness = 0.75 - min(length(centered), 0.5);\r
    return brightness * (max(color.r, max(color.g, color.b)) - min(color.r, min(color.g, color.b)));\r
}\r
\r
fn radialStops(t: f32, stops: vec3f, a: vec4f, b: vec4f, c: vec4f) -> vec4f {\r
    if (t < stops.y) {\r
        return gradientMix(a, b, linearStep(t, stops.x, stops.y));\r
    }\r
    return gradientMix(b, c, linearStep(t, stops.y, stops.z));\r
}\r
\r
fn linearStep(t: f32, start: f32, end: f32) -> f32 {\r
    return clamp((t - start) / (end - start), 0.0, 1.0);\r
}\r
\r
// Blend an opaque image over a radial background with partial coverage.\r
fn burnOver(radial: vec4f, image: vec3f) -> vec3f {\r
    return mix(image, colorBurnBlend(radial.rgb, image), radial.a);\r
}\r
\r
const PALE = vec3f(0.92, 0.913, 0.88);\r
const GREEN = vec3f(0.24, 0.36, 0.30);\r
\r
fn paintLayer(uv: vec2f, t: f32, opacity: f32) -> vec4f {\r
    let radial = radialStops(t, vec3f(0.1, 0.5, 0.9),\r
        vec4f(0.08, 0.12, 0.10, 1), vec4f(0.756, 0.844, 0.84, 0.1), vec4f(0.95, 0.95, 0.95, 0.98));\r
    let underFoil = radialStops(t, vec3f(0.1, 0.5, 0.6),\r
        vec4f(PALE, 0.95), vec4f(0.710, 0.545, 0.643, 0.5), vec4f(0, 0, 0, 1));\r
\r
    let saturation = stripeSaturation(uv);\r
\r
    // Composite the two 25% tiles on the card grid before projecting the shine.\r
    let size = floor(getCardSize() * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
    let pixel = paintedUv(uv) * size - 0.5;\r
    let origin = floor(pixel) + 0.5;\r
    let f = fract(pixel);\r
\r
    let cardFootprint = vec2f(textureDimensions(cardTexture)) / size;\r
    // The four projected samples add a second bilinear filter. A small negative\r
    // bias keeps type and fine artwork close to the browser's rasterized layer.\r
    let cardLod = max(0.0, log2(max(cardFootprint.x, cardFootprint.y)) - 0.4);\r
    var result = vec4f(0);\r
    for (var i = 0u; i < 4u; i++) {\r
        let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
        let weight = mix(1.0 - f, f, corner);\r
        let pos = (origin + corner) / size;\r
        let glare = glareLayer(t, glareMask(maskTexture, pos));\r
        let coverage = paintCover(maskTexture, pos, size, 0.3).a;\r
        let a = (pos * size / (getCardSize() * uniforms.resolution.y) - vec2f(0.40, 0.45) * 0.75) / 0.25;\r
        let b = (pos * size / (getCardSize() * uniforms.resolution.y) - vec2f(0.55) * 0.75) / 0.25;\r
        let glitterA = paintTile(glitterTexture, a, 0.25);\r
        let glitterB = paintTile(glitterTexture, b, 0.25);\r
        let base = softLightBlend(burnOver(radial, glitterB), glitterA);\r
        let etched = burnOver(underFoil, blendedFoil(foilTexture, pos).rgb);\r
        let combined = mix(base, max(base, etched), 0.5);\r
        let saturated = saturationBlend(combined, saturation);\r
        let gray = dot(saturated, vec3f(0.2126, 0.7152, 0.0722));\r
        let shine = mix(vec3f(gray), saturated, 0.9);\r
\r
        // The shine has z-index 3. Dodge against the card after the glare overlay.\r
        let card = textureSampleLevel(cardTexture, linearSampler, pos, cardLod);\r
        let lit = mix(card.rgb, overlayBlend(card.rgb, glare.rgb), glare.a * opacity);\r
        let rgb = mix(lit, colorDodgeBlend(lit, shine), opacity * coverage);\r
        result += weight.x * weight.y * vec4f(rgb, card.a);\r
    }\r
    return result;\r
}\r
\r
fn glareLayer(t: f32, mask: f32) -> vec4f {\r
    let base = radialStops(t, vec3f(0, 0.45, 1.2),\r
        vec4f(PALE, 0.45), vec4f(GREEN, 0.45), vec4f(0, 0, 0, 0.9));\r
    let upper = radialStops(t, vec3f(0, 0.45, 0.9),\r
        vec4f(PALE, 0.75), vec4f(GREEN, 0.65), vec4f(0, 0, 0, 1));\r
    let filtered = clamp(upper.rgb * 1.5 - 0.25, vec3f(0), vec3f(1));\r
    // The masked overlay is a child of the glare. Apply the parent filter last.\r
    let src = mix(filtered, overlayBlend(base.rgb, filtered), base.a);\r
    let coverage = upper.a * mask;\r
    let alpha = coverage + base.a * (1.0 - coverage);\r
    let rgb = mix(base.rgb, src, coverage / alpha);\r
    return vec4f(clamp(rgb * 1.8 - 0.5, vec3f(0), vec3f(1)), alpha);\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
\r
    let t = circleRadiusFraction(cardUV, uniforms.pointer);\r
    let opacity = uniforms.opacity * cardMask;\r
    var painted: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        painted = sampleCard(cardUV);\r
    } else {\r
        painted = paintLayer(cardUV, t, opacity);\r
    }\r
    let finalCard = vec4f(painted.rgb, painted.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,tn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;\r
@group(0) @binding(6) var trainerTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
// Blend modes\r
fn exclusionBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return base + blend - 2.0 * base * blend;\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
// Each 1.2% step has a 0.01% transition, except at the repeat seam.\r
fn barPattern(t: f32) -> f32 {\r
    let bars = array<f32, 10>(0.10, 0.20, 0.35, 0.425, 0.50, 0.425, 0.35, 0.20, 0.10, 0.0);\r
    let pos = fract(t / 0.12) * 10.0;\r
    let index = min(u32(pos), 9u);\r
    if (index == 0u) { return bars[0]; }\r
    return mix(bars[index - 1u], bars[index], min(fract(pos) * 120.0, 1.0));\r
}\r
\r
// Project the two 210% backgrounds onto the CSS gradient axes in card pixels.\r
fn crissCrossPattern(uv: vec2f) -> f32 {\r
    let pos = 0.5 + (uniforms.pointer - 0.5) * vec2f(0.26, 0.34) * 1.5;\r
    let layer = (uv + 1.1 * pos) / 2.1;\r
    let weights = vec2f(0.718, 1.0) / 1.718;\r
    return min(barPattern(dot(vec2f(layer.x, 1.0-layer.y), weights)),\r
               barPattern(dot(1.0-layer, weights)));\r
}\r
\r
fn ellipseFraction(uv: vec2f) -> f32 {\r
    let center = uniforms.pointer * 0.5 + 0.25;\r
    return length((uv - center) / max(center, 1.0-center)) / sqrt(2.0);\r
}\r
\r
fn rainbowGradient(uv: vec2f) -> vec3f {\r
    let size = getCardSize() * uniforms.resolution.y / uniforms.dpr;\r
    let pos = 0.5 - (uniforms.pointer.x - 0.5) * 0.26 * 2.5;\r
    let axis = vec2f(sin(radians(55.0)), cos(radians(55.0)));\r
    let pixels = dot(vec2f(uv.x + 3.0 * pos, 1.0 - uv.y) * size, axis);\r
    let stops = array<vec3f, 6>(vec3f(0.9925, 0.722, 0.7075), vec3f(0.68, 0.856, 1),\r
        vec3f(1, 0.845, 0.7), vec3f(0.72, 1, 0.907), vec3f(0.992, 0.748, 0.956),\r
        vec3f(0.708, 0.955, 0.993));\r
    let t = fract((pixels / 200.0 - 1.0) / 6.0) * 6.0;\r
    return mix(stops[u32(t) % 6u], stops[(u32(t) + 1u) % 6u], fract(t));\r
}\r
\r
// Check if UV is within artwork clip area (--clip: inset(9.85% 8% 52.85% 8%))\r
fn isInArtworkArea(uv: vec2f) -> f32 {\r
    let top = 0.0985;\r
    let right = 0.08;\r
    let bottom = 0.5285;\r
    let left = 0.08;\r
\r
    let inX = step(left, uv.x) * step(uv.x, 1.0 - right);\r
    let inY = step(top, uv.y) * step(uv.y, 1.0 - bottom);\r
\r
    return inX * inY;\r
}\r
\r
// The parent shine uses inset(2.8% 4% round 2.55% / 1.5%).\r
fn insideShine(uv: vec2f) -> bool {\r
    let radius = vec2f(0.0255, 0.015);\r
    let corner = max(abs(uv - 0.5) - vec2f(0.46, 0.472) + radius, vec2f(0));\r
    return length(corner / radius) <= 1.0;\r
}\r
\r
// The opaque glitter covers a translucent radial background. CSS color-dodge\r
// blends only where the background has coverage.\r
fn glitterBackdrop(uv: vec2f) -> vec4f {\r
    let t = ellipseFraction((uv - 0.5) / 3.5 + 0.5);\r
    let mid = vec4f(0.2, 0.2, 0.2, 0.9);\r
    if (t < 0.2) {\r
        return gradientMix(vec4f(0.58, 0.58, 0.58, 0.8), mid, clamp((t - 0.1) / 0.1, 0.0, 1.0));\r
    }\r
    return gradientMix(mid, vec4f(0.2, 0.2, 0.2, 0.5), clamp((t - 0.2) / 0.3, 0.0, 1.0));\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let opacity = uniforms.opacity * cardMask;\r
        let glare = gradientMix(vec4f(1, 1, 1, 0.33), vec4f(0.25, 0.25, 0.25, 1),\r
                                circleRadiusFraction(cardUV, uniforms.pointer) / 1.1);\r
        let glareRgb = applyFilter(glare.rgb, 0.92, 1.35, 1.0);\r
        let radial = mix(vec3f(0.95), uniforms.focusGlow.rgb, clamp((ellipseFraction(cardUV) - 0.2) / 1.1, 0.0, 1.0));\r
        let backdrop = glitterBackdrop(cardUV);\r
        let rainbow = rainbowGradient(cardUV);\r
\r
        // Reconstruct the browser's flat artwork grid before projecting it.\r
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
        let pixel = paintedUv(cardUV) * size - 0.5;\r
        let origin = floor(pixel) + 0.5;\r
        let f = fract(pixel);\r
        let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);\r
        // CSS centers both tiles. The artwork texture keeps its aspect ratio.\r
        let dims = vec2f(textureDimensions(trainerTexture));\r
        let tile = dims * (0.25 * size.x / dims.x);\r
        let foilLod = max(0.0, floor(log2(dims.x / tile.x)));\r
        let layoutSize = cardSize * uniforms.resolution.y;\r
        let glitterSize = layoutSize * 0.15;\r
\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
            let weight = mix(1.0 - f, f, corner);\r
            let pos = origin + corner;\r
            let point = pos / size;\r
            let art = textureSampleLevel(cardTexture, linearSampler, point, lod);\r
            var rgb = mix(art.rgb, hardLightBlend(art.rgb, glareRgb), glare.a * opacity);\r
            if (insideShine(point)) {\r
                var shine = exclusionBlend(vec3f(crissCrossPattern(point)), radial);\r
                let centered = pos - layoutSize * 0.5;\r
                if (isInArtworkArea(point) > 0.0) {\r
                    let foil = textureSampleLevel(trainerTexture, repeatSampler, centered / tile + 0.5, foilLod);\r
                    let artwork = applyFilter(abs(rainbow - foil.rgb), 0.52, 2.6, 1.8);\r
                    shine = colorDodgeBlend(shine, artwork);\r
                }\r
\r
                // ::before has z-index 2 and overlays the artwork-only ::after.\r
                let glitterUv = centered / glitterSize + 0.5;\r
                let glitter = paintTile(glitterTexture, glitterUv, 0.15);\r
                let grain = mix(glitter, colorDodgeBlend(backdrop.rgb, glitter), backdrop.a);\r
                let overlay = applyFilter(grain, 0.56, 1.75, 0.45);\r
                shine = applyFilter(overlayBlend(shine, overlay), 0.44, 1.85, 1.5);\r
                rgb = mix(rgb, colorDodgeBlend(rgb, shine), opacity);\r
            }\r
            card += weight.x * weight.y * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,an=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise).\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
// Rainbow colors from CSS\r
fn getRainbowColor(index: i32) -> vec3f {\r
    switch(index % 7) {\r
        case 0: { return vec3f(0.581, 0.159, 0.159); } // hsl(0, 57%, 37%) - Red\r
        case 1: { return vec3f(0.597, 0.459, 0.183); } // hsl(40, 53%, 39%) - Orange\r
        case 2: { return vec3f(0.350, 0.560, 0.140); } // hsl(90, 60%, 35%) - Green\r
        case 3: { return vec3f(0.140, 0.560, 0.560); } // hsl(180, 60%, 35%) - Cyan\r
        case 4: { return vec3f(0.140, 0.560, 0.560); } // hsl(180, 60%, 35%) - Cyan\r
        case 5: { return vec3f(0.168, 0.390, 0.612); } // hsl(210, 57%, 39%) - Blue\r
        case 6: { return vec3f(0.367, 0.140, 0.480); } // hsl(280, 55%, 31%) - Purple\r
        default: { return vec3f(0.581, 0.159, 0.159); }\r
    }\r
}\r
\r
// Rainbow gradient along an angle (smooth gradient through 7 colors repeated 3x)\r
fn rainbowGradient(uv: vec2f, angleDeg: f32, position: vec2f, size: vec2f) -> vec3f {\r
    let layerUv = backgroundSampleUv(uv, size, position);\r
    let t = cssLinearGradientT(layerUv, angleDeg, vec2f(0.718, 1.0) * size);\r
    let stop = clamp(t, 0.0, 1.0) * 21.0;\r
    let idx = i32(floor(stop));\r
    let f = fract(stop);\r
    return mix(getRainbowColor(idx), getRainbowColor(idx + 1), f);\r
}\r
\r
// Simple diagonal gradient (2 colors)\r
fn diagonalGradient(uv: vec2f, position: vec2f) -> vec3f {\r
    let size = vec2f(2.0);\r
    let layerUv = backgroundSampleUv(uv, size, position);\r
    let t = clamp(cssLinearGradientT(layerUv, -45.0, vec2f(0.718, 1.0) * size), 0.0, 1.0);\r
    let color1 = vec3f(0.581, 0.159, 0.159); // Red\r
    let color5 = vec3f(0.140, 0.560, 0.560); // Cyan\r
\r
    return mix(color1, color5, t);\r
}\r
\r
// Blend modes\r
fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    // CSS SetLum and ClipColor preserve hue when a channel goes out of gamut.\r
    let weights = vec3f(0.30, 0.59, 0.11);\r
    let lum = dot(blend, weights);\r
    let c = base + (lum - dot(base, weights));\r
    let low = min(c.r, min(c.g, c.b));\r
    let high = max(c.r, max(c.g, c.b));\r
    if (low < 0.0) { return lum + (c - lum) * lum / (lum - low); }\r
    if (high > 1.0) { return lum + (c - lum) * (1.0-lum) / (high-lum); }\r
    return c;\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    if (blend <= 0.5) {\r
        return base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    } else {\r
        let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(base), base > 0.25);\r
        return base + (2.0 * blend - 1.0) * (d - base);\r
    }\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
}\r
\r
fn darkenBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return min(base, blend);\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
// Glare radial gradient\r
fn glareGradient(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let mid = vec4f(0.835, 0.862, 0.865, 0.25);\r
    if (t < 0.3) {\r
        return gradientMix(vec4f(0.8, 0.8, 0.8, 1), mid, t / 0.3);\r
    }\r
    return gradientMix(mid, vec4f(0.235, 0.2565, 0.265, 1), (t - 0.3) / 0.9);\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let grid = paintGrid(cardUV);\r
        let pfc = min(1.0, length(uniforms.pointer - 0.5) * 2.0);\r
        let bg = 0.25 + uniforms.pointer * 0.5;\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let tap = paintSample(grid, i);\r
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);\r
            let pos = tap.xy;\r
            let tileUv = pos * grid.size / (cardSize * uniforms.resolution.y);\r
            let foil = paintCover(foilTexture, pos, grid.size, 0.0).rgb;\r
            let mask = select(1.0, paintCover(maskTexture, pos, grid.size, 0.0).a, uniforms.hasMask > 0.5);\r
            let glitter = paintTile(glitterTexture, (tileUv - 0.375) * 4.0, 0.25);\r
            let base = rainbowGradient(pos, -30.0, bg, vec2f(4.0));\r
            var shine = luminosityBlend(softLightBlend(base, glitter), diagonalGradient(pos, bg));\r
            let before = applyFilter(foil, 2.5, 1.0, 1.0);\r
            shine = mix(shine, darkenBlend(shine, before), (pfc + 0.4) * 0.6 * mask);\r
            let upper = rainbowGradient(pos, -60.0, uniforms.pointer, vec2f(4.0));\r
            let after = applyFilter(softLightBlend(upper, glitter), pfc * 0.3 + 0.55, 2.0, 1.0);\r
            shine = applyFilter(colorDodgeBlend(shine, after), pfc * 0.25 + 0.6, 2.2, 0.75);\r
            let glare = glareGradient(pos);\r
            let light = applyFilter(glare.rgb, 0.9, 1.75, 1.0);\r
            let lit = mix(art.rgb, hardLightBlend(art.rgb, light), glare.a * pfc * 0.9 * uniforms.opacity);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * uniforms.opacity);\r
            card += tap.z * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,ln=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);\r
    let high = base + (2.0 * blend - 1.0) * (d - base);\r
    return mix(low, high, step(0.5, blend));\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
fn multiplyBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return base * blend;\r
}\r
\r
fn lightenBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return max(base, blend);\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
const SUNPILLAR_1: vec3f = vec3f(1.0, 0.478, 0.46);\r
const SUNPILLAR_4: vec3f = vec3f(0.52, 1.0, 0.968);\r
const SUNPILLAR_5: vec3f = vec3f(0.48, 0.584, 1.0);\r
const SUNPILLAR_6: vec3f = vec3f(0.847, 0.46, 1.0);\r
\r
fn secretConicGradient(uv: vec2f) -> vec3f {\r
    // CSS conic gradients start at twelve o'clock and rotate clockwise.\r
    let delta = (uv - 0.5) * getCardSize();\r
    let t = fract(atan2(delta.x, -delta.y) / 6.28318531);\r
\r
    if (t < 0.25) {\r
        return mix(SUNPILLAR_4, SUNPILLAR_5, t * 4.0);\r
    }\r
    if (t < 0.5) {\r
        return mix(SUNPILLAR_5, SUNPILLAR_6, (t - 0.25) * 4.0);\r
    }\r
    if (t < 0.75) {\r
        return mix(SUNPILLAR_6, SUNPILLAR_1, (t - 0.5) * 4.0);\r
    }\r
    return mix(SUNPILLAR_1, SUNPILLAR_4, (t - 0.75) * 4.0);\r
}\r
\r
// CSS radial-gradient uses LINEAR interpolation between color stops\r
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn baseRadialGradient(uv: vec2f) -> vec4f {\r
    // CSS: radial-gradient(farthest-corner circle at pointer, hsla(150,0%,0%,.98) 10%, hsla(0,0%,95%,.15) 90%)\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let dark = vec4f(0.0, 0.0, 0.0, 0.98);\r
    let pale = vec4f(0.95, 0.95, 0.95, 0.15);\r
    let s = linearStep(0.10, 0.90, t);\r
    return gradientMix(dark, pale, s);\r
}\r
\r
fn beforeRadialGradient(uv: vec2f) -> vec4f {\r
    // CSS: radial-gradient(farthest-corner circle at pointer, hsla(10,20%,90%,0.95) 10%, hsl(0,0%,0%) 70%)\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let pale = vec4f(0.918, 0.882, 0.863, 0.95);\r
    let black = vec4f(0.0, 0.0, 0.0, 1.0);\r
    let s = linearStep(0.10, 0.70, t);\r
    return gradientMix(pale, black, s);\r
}\r
\r
fn glareGradient(uv: vec2f) -> vec4f {\r
    // CSS: radial-gradient(farthest-corner circle at pointer, hsla(45,8%,80%,0.3) 0%, hsl(22,15%,12%) 180%)\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec4f(0.812, 0.807, 0.788, 0.30);\r
    let dark = vec4f(0.138, 0.116, 0.102, 1.0);\r
    let s = linearStep(0.0, 1.8, t);\r
    if (uniforms.shinyKind > 0.5) {\r
        return gradientMix(vec4f(1, 0.967, 0.9, 0.2), vec4f(0.06, 0.053, 0.04, 1),\r
                           linearStep(0.1, 1.8, t));\r
    }\r
    return gradientMix(light, dark, s);\r
}\r
\r
fn goldLinearGradient(uv: vec2f) -> vec3f {\r
    let size = getCardSize();\r
    let t = dot(vec2f(uv.x, 1.0 - uv.y), size) / (size.x + size.y);\r
    return mix(vec3f(0.975, 0.7533, 0.025), vec3f(1.0, 0.9173, 0.38), t);\r
}\r
\r
fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    // CSS SetLum and ClipColor preserve hue when a channel goes out of gamut.\r
    let weights = vec3f(0.30, 0.59, 0.11);\r
    let lum = dot(blend, weights);\r
    let c = base + (lum - dot(base, weights));\r
    let low = min(c.r, min(c.g, c.b));\r
    let high = max(c.r, max(c.g, c.b));\r
    if (low < 0.0) { return lum + (c - lum) * lum / (lum - low); }\r
    if (high > 1.0) { return lum + (c - lum) * (1.0-lum) / (high-lum); }\r
    return c;\r
}\r
\r
// Trainer Gallery gold has an unmasked exclusion layer and a six-color cone.\r
fn galleryGold(pos: vec2f, shifted: vec2f, foil: vec3f, a: vec3f, b: vec3f, moving: vec3f, pfc: f32) -> vec3f {\r
    let t = circleRadiusFraction(pos, uniforms.pointer);\r
    let mid = vec4f(0.756, 0.844, 0.84, 0.1);\r
    let wash = gradientMix(gradientMix(vec4f(0.078, 0.122, 0.102, 1), mid, linearStep(0.1, 0.5, t)),\r
                           vec4f(0.95, 0.95, 0.95, 0.98), linearStep(0.5, 0.9, t));\r
    let gold = goldLinearGradient(pos);\r
    let color = mix(gold, luminosityBlend(wash.rgb, gold), wash.a);\r
    let base = softLightBlend(min(color, b), a);\r
    let radial = gradientMix(gradientMix(vec4f(0.92, 0.913, 0.88, 0.95), vec4f(0.711, 0.549, 0.646, 0.5),\r
                                        linearStep(0.1, 0.5, t)), vec4f(0, 0, 0, 1), linearStep(0.5, 0.9, t));\r
    let burn = 1.0 - min(vec3f(1), (1.0 - radial.rgb) / max(foil, vec3f(0.0001)));\r
    let before = mix(foil, burn, radial.a);\r
    let excluded = base + before - 2.0 * base * before;\r
    let colors = array<vec3f, 7>(vec3f(0.659, 1, 0.38), SUNPILLAR_4, SUNPILLAR_5, SUNPILLAR_6,\r
                                  SUNPILLAR_1, vec3f(1, 0.928, 0.38), vec3f(0.659, 1, 0.38));\r
    let delta = (fract(shifted) - 0.5) * getCardSize();\r
    let sector = fract(atan2(delta.x, -delta.y) / 6.28318531) * 6.0;\r
    let i = min(u32(sector), 5u);\r
    let cone = mix(colors[i], colors[i+1u], fract(sector));\r
    return softLightBlend(excluded, applyFilter(luminosityBlend(cone, moving), pfc * 0.5 + 0.6, 2.0, 3.0));\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let grid = paintGrid(cardUV);\r
        let pfc = min(1.0, length(uniforms.pointer - 0.5) * 2.0);\r
        let gallery = uniforms.shinyKind > 0.5;\r
        let shift = (uniforms.pointer * 2.0 - 1.0) * uniforms.dpr / grid.size;\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let tap = paintSample(grid, i);\r
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);\r
            let pos = tap.xy;\r
            let tileUv = pos * grid.size / (cardSize * uniforms.resolution.y);\r
            let foil = blendedFoil(foilTexture, pos).rgb;\r
            let mask = select(1.0, paintCover(maskTexture, pos, grid.size, 0.0).a, uniforms.hasMask > 0.5 && !gallery);\r
            let anchor = vec2f(select(0.45, 0.4, gallery), 0.45);\r
            let a = paintTile(glitterTexture, tileUv * 4.0 - anchor * 3.0, 0.25);\r
            let b = paintTile(glitterTexture, tileUv * 4.0 - 1.65, 0.25);\r
            let moving = paintTile(glitterTexture, (tileUv + shift) * 4.0 - 1.5, 0.25);\r
            var shine: vec3f;\r
            if (gallery) {\r
                shine = galleryGold(pos, pos + shift, foil, a, b, moving, pfc);\r
            } else {\r
                let radial = baseRadialGradient(pos);\r
                let cone = secretConicGradient(pos);\r
                let base = mix(cone, overlayBlend(radial.rgb, cone), radial.a);\r
                shine = softLightBlend(hardLightBlend(base, b), a);\r
                let gold = beforeRadialGradient(pos).rgb * goldLinearGradient(pos);\r
                let before = applyFilter(hardLightBlend(gold, foil), 1.25, 1.25, 0.35);\r
                shine = mix(shine, lightenBlend(shine, before), 0.8);\r
                let after = applyFilter(moving, pfc * 0.6 + 0.6, 1.5, 1.0);\r
                shine = applyFilter(overlayBlend(shine, after), 0.4 + pfc * 0.2, 1.0, 2.7);\r
            }\r
            let glare = glareGradient(pos);\r
            let light = select(applyFilter(glare.rgb, 1.3, 1.5, 1.0), glare.rgb, gallery);\r
            let lit = mix(art.rgb, hardLightBlend(art.rgb, light), glare.a * uniforms.opacity);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * uniforms.opacity);\r
            card += tap.z * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,on=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn pointerFromCenter() -> f32 {\r
    return clamp(length(uniforms.pointer - vec2f(0.5)) / 0.5, 0.0, 1.0);\r
}\r
\r
fn cssBackgroundPosition() -> vec2f {\r
    return vec2f(\r
        mix(0.37, 0.63, uniforms.pointer.x),\r
        mix(0.33, 0.67, uniforms.pointer.y)\r
    );\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),\r
// box is the background layer's dimensions (only the aspect matters).\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);\r
    let high = base + (2.0 * blend - 1.0) * (d - base);\r
    return mix(low, high, step(0.5, blend));\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = (c - 0.5) * contrast + 0.5;\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
fn alphaOver(bottom: vec4f, top: vec4f) -> vec4f {\r
    let a = top.a + bottom.a * (1.0 - top.a);\r
    let rgb = (top.rgb * top.a + bottom.rgb * bottom.a * (1.0 - top.a)) / max(a, 0.0001);\r
    return vec4f(rgb, a);\r
}\r
\r
// repeating-linear-gradient(-22deg, 7 hsla stops at 5% spacing, all at 0.75\r
// alpha): tile spans 5%..35%, i.e. period 30% with 6 intervals.\r
fn rainbowColor(index: i32) -> vec3f {\r
    switch (((index % 7) + 7) % 7) {\r
        case 0: { return vec3f(0.685, 0.404, 0.796); }\r
        case 1: { return vec3f(0.893, 0.307, 0.287); }\r
        case 2: { return vec3f(0.845, 0.771, 0.215); }\r
        case 3: { return vec3f(0.493, 0.789, 0.251); }\r
        case 4: { return vec3f(0.310, 0.690, 0.665); }\r
        case 5: { return vec3f(0.540, 0.632, 1.000); }\r
        default: { return vec3f(0.693, 0.419, 0.801); }\r
    }\r
}\r
\r
fn rainbowGradient(uv: vec2f, cardBox: vec2f) -> vec3f {\r
    let bg = cssBackgroundPosition();\r
    let layerUv = backgroundSampleUv(uv, vec2f(3.0, 4.0), vec2f(0.0, bg.y));\r
    let tRaw = cssLinearGradientT(layerUv, -22.0, cardBox * vec2f(3.0, 4.0));\r
    let phase = fract((tRaw - 0.05) / 0.30) * 6.0;\r
    let idx = i32(floor(phase));\r
    let f = phase - floor(phase);\r
    return mix(rainbowColor(idx), rainbowColor(idx + 1), f);\r
}\r
\r
// :after — farthest-corner ELLIPSE at (pointer * 0.5 + 25%) in a 400% x 500%\r
// layer: white 5%, deep magenta (0.6) 40%, dark gray 120%.\r
fn afterEllipse(uv: vec2f) -> vec4f {\r
    let size = vec2f(4.0, 5.0);\r
    let layerUv = backgroundSampleUv(uv, size, vec2f(0.5, 0.5));\r
    let center = uniforms.pointer * 0.5 + vec2f(0.25);\r
    // Normalize by the farthest sides. The farthest corner then lies at (1, 1).\r
    let radii = max(center, 1.0 - center);\r
    let t = length((layerUv - center) / radii) / sqrt(2.0);\r
\r
    let white = vec4f(1.0, 1.0, 1.0, 1.0);\r
    let magenta = vec4f(0.220, 0.000, 0.220, 0.6);\r
    let gray = vec4f(0.220, 0.220, 0.220, 1.0);\r
    if (t < 0.40) {\r
        return gradientMix(white, magenta, linearStep(0.05, 0.40, t));\r
    }\r
    return gradientMix(magenta, gray, linearStep(0.40, 1.20, t));\r
}\r
\r
// Glare: soft-light radial, white 10%, white(0.6) 35%, slate 60%.\r
fn glareRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let white = vec4f(1.0, 1.0, 1.0, 1.0);\r
    let faint = vec4f(1.0, 1.0, 1.0, 0.6);\r
    let slate = vec4f(0.311, 0.389, 0.389, 1.0);\r
    if (t < 0.10) {\r
        return white;\r
    }\r
    if (t < 0.35) {\r
        return mix(white, faint, linearStep(0.10, 0.35, t));\r
    }\r
    return gradientMix(faint, slate, linearStep(0.35, 0.60, t));\r
}\r
\r
// The parent shine uses inset(2.8% 4% round 2.55% / 1.5%).\r
fn insideShine(uv: vec2f) -> bool {\r
    let radius = vec2f(0.0255, 0.015);\r
    let corner = max(abs(uv - 0.5) - vec2f(0.46, 0.472) + radius, vec2f(0));\r
    return length(corner / radius) <= 1.0;\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
    let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
    // Unmasked illustrations use the browser-style mip chain for both idle and tilt.\r
    let bias = select(0.47, 0.4, uniforms.hasMask > 0.5);\r
    let lod = max(0.0, log2(max(footprint.x, footprint.y)) - bias);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        if (uniforms.hasMask > 0.5) {\r
            card = sampleCard(cardUV);\r
        } else {\r
            card = textureSampleLevel(cardTexture, linearSampler, paintedUv(cardUV), lod);\r
        }\r
    } else {\r
        let opacity = uniforms.opacity * cardMask;\r
        let pfc = pointerFromCenter();\r
        let glare = glareRadial(cardUV);\r
        let rainbow = rainbowGradient(cardUV, cardSize);\r
        let after = afterEllipse(cardUV);\r
        let filtered = applyFilter(after.rgb, pfc * 0.2 + 0.4, 0.85, 1.1);\r
        // Hard-light blends only with the covered part of the 75% opaque rainbow.\r
        let blended = mix(filtered, hardLightBlend(rainbow, filtered), 0.75);\r
\r
        // Reconstruct the browser's flat artwork grid before projecting it.\r
        let pixel = paintedUv(cardUV) * size - 0.5;\r
        let origin = floor(pixel) + 0.5;\r
        let f = fract(pixel);\r
        let maskDims = vec2f(textureDimensions(maskTexture));\r
        let ratio = size / maskDims;\r
        let scale = max(ratio.x, ratio.y);\r
        let maskSize = max(size, floor(maskDims * scale));\r
        let maskOrigin = floor((size - maskSize) * 0.5 + 0.5);\r
        let maskLod = max(0.0, -log2(scale));\r
\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
            let weight = mix(1.0 - f, f, corner);\r
            let pos = origin + corner;\r
            let point = pos / size;\r
            let art = textureSampleLevel(cardTexture, linearSampler, point, lod);\r
            var rgb = mix(art.rgb, softLightBlend(art.rgb, glare.rgb), glare.a * opacity);\r
            if (insideShine(point)) {\r
                // CSS masks ::after and the filtered parent independently.\r
                let maskUv = (pos - maskOrigin) / maskSize;\r
                let alpha = textureSampleLevel(maskTexture, linearSampler, maskUv, maskLod).a;\r
                let mask = select(1.0, alpha, uniforms.hasMask > 0.5);\r
                let group = alphaOver(vec4f(rainbow, 0.75), vec4f(blended, after.a * mask));\r
                let shine = applyFilter(group.rgb, pfc * 0.3 + 0.5, 2.3, 1.0);\r
                rgb = mix(rgb, colorDodgeBlend(rgb, shine), group.a * mask * opacity);\r
            }\r
            card += weight.x * weight.y * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,sn=`// Trainer Gallery V shares the Full Art foil shader and inherits the\r
// regular V radial gradient, with a lower hard-light opacity.\r
fn glareGradient(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let white = vec4f(1.0, 1.0, 1.0, 1.0);\r
    let grayish = vec4f(0.5262, 0.54, 0.5538, 0.33);\r
    let dark = vec4f(0.2, 0.2, 0.2, 0.9);\r
    if (t < 0.45) {\r
        return gradientMix(white, grayish, linearStep(0.0, 0.45, t));\r
    }\r
    return gradientMix(grayish, dark, linearStep(0.45, 1.30, t));\r
}\r
\r
fn cardGlare(uv: vec2f) -> vec4f {\r
    let glare = glareGradient(uv);\r
    return vec4f(applyFilter(glare.rgb, 0.9, 1.75, 1.0), glare.a * 0.4);\r
}\r
\r
// The rare ultra ::before selector does not apply to Trainer Gallery V.\r
fn glowAlpha(uv: vec2f) -> f32 {\r
    return 0.0;\r
}\r
`,cn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn pointerFromCenter() -> f32 {\r
    return clamp(length(uniforms.pointer - vec2f(0.5)) / 0.5, 0.0, 1.0);\r
}\r
\r
fn cssBackgroundPosition() -> vec2f {\r
    return vec2f(\r
        mix(0.37, 0.63, uniforms.pointer.x),\r
        mix(0.33, 0.67, uniforms.pointer.y)\r
    );\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let baseLum = dot(base, vec3f(0.299, 0.587, 0.114));\r
    let blendLum = dot(blend, vec3f(0.299, 0.587, 0.114));\r
    return clamp(base + (blendLum - baseLum), vec3f(0.0), vec3f(1.0));\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0.0), vec3f(1.0));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),\r
// box is the background layer's dimensions (only the aspect matters).\r
// Returns t in [0,1] across the gradient line for points inside the box.\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
// linear-gradient(-30deg / -60deg, r-clr 1..7 repeated three times + r-clr-1):\r
// 22 stops evenly spaced, i.e. 21 intervals cycling through 7 colors.\r
fn rainbowColor(index: i32) -> vec3f {\r
    switch (((index % 7) + 7) % 7) {\r
        case 0: { return vec3f(0.581, 0.159, 0.159); }\r
        case 1: { return vec3f(0.597, 0.459, 0.183); }\r
        case 2: { return vec3f(0.350, 0.560, 0.140); }\r
        case 3: { return vec3f(0.140, 0.560, 0.560); }\r
        case 4: { return vec3f(0.140, 0.560, 0.560); }\r
        case 5: { return vec3f(0.168, 0.390, 0.612); }\r
        default: { return vec3f(0.367, 0.140, 0.480); }\r
    }\r
}\r
\r
fn rainbowGradient(t: f32) -> vec3f {\r
    let tt = clamp(t, 0.0, 1.0) * 21.0;\r
    let idx = i32(floor(tt));\r
    let f = fract(tt);\r
    return mix(rainbowColor(idx), rainbowColor(idx + 1), f);\r
}\r
\r
// repeating-linear-gradient(133deg, 7 hsla stops at 6% spacing):\r
// tile spans 6%..42%, i.e. period 36% with 6 intervals.\r
fn hueStripeColor(index: i32) -> vec3f {\r
    switch (((index % 7) + 7) % 7) {\r
        case 0: { return vec3f(0.685, 0.404, 0.796); }\r
        case 1: { return vec3f(0.874, 0.306, 0.286); }\r
        case 2: { return vec3f(0.845, 0.771, 0.215); }\r
        case 3: { return vec3f(0.493, 0.789, 0.251); }\r
        case 4: { return vec3f(0.310, 0.690, 0.665); }\r
        case 5: { return vec3f(0.540, 0.632, 1.000); }\r
        default: { return vec3f(0.693, 0.419, 0.801); }\r
    }\r
}\r
\r
fn hueStripeGradient(tRaw: f32) -> vec3f {\r
    let phase = fract((tRaw - 0.06) / 0.36) * 6.0;\r
    let idx = i32(floor(phase));\r
    let f = phase - floor(phase);\r
    return mix(hueStripeColor(idx), hueStripeColor(idx + 1), f);\r
}\r
\r
// The 400% rainbow backgrounds repeat, including at negative positions.\r
fn rainbowLayer(uv: vec2f, angle: f32, pos: vec2f) -> vec3f {\r
    let tile = fract(backgroundSampleUv(uv, vec2f(4.0), pos));\r
    return rainbowGradient(cssLinearGradientT(tile, angle, getCardSize() * 4.0));\r
}\r
\r
// Trainer-gallery VMAX glare: hard-light radial, opacity driven by pointer.\r
fn glareGradient(uv: vec2f) -> vec3f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec3f(0.930, 0.920, 0.870);\r
    let mid = vec3f(0.380, 0.420, 0.408);\r
    let dark = vec3f(0.0, 0.0, 0.0);\r
    // The unspecified middle stop is halfway between 0% and 120%.\r
    if (t < 0.6) {\r
        return mix(light, mid, linearStep(0.0, 0.6, t));\r
    }\r
    return mix(mid, dark, linearStep(0.6, 1.2, t));\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let grid = paintGrid(cardUV);\r
        let pfc = min(1.0, length(uniforms.pointer - 0.5) * 2.0);\r
        let bg = cssBackgroundPosition();\r
        let hueSize = vec2f(2.0, 4.0);\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let tap = paintSample(grid, i);\r
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);\r
            let pos = tap.xy;\r
            let tileUv = pos * grid.size / (cardSize * uniforms.resolution.y);\r
            let foil = paintCover(foilTexture, pos, grid.size, 0.0).rgb;\r
            let mask = select(1.0, paintCover(maskTexture, pos, grid.size, 0.0).a, uniforms.hasMask > 0.5);\r
            let glitter = paintTile(glitterTexture, (tileUv - 0.375) * 4.0, 0.25);\r
            let base = rainbowLayer(pos, -30.0, bg * 1.5);\r
            let upper = rainbowLayer(pos, -60.0, -bg * 1.5);\r
            let hueUv = backgroundSampleUv(pos, hueSize, vec2f(0.0, bg.y));\r
            let hue = hueStripeGradient(cssLinearGradientT(hueUv, 133.0, getCardSize() * hueSize));\r
            var shine = overlayBlend(base, glitter);\r
            shine = mix(shine, luminosityBlend(shine, hue), 0.75);\r
            let before = applyFilter(foil, 1.5, 1.5, 1.0);\r
            let opacity = select(0.0, (pfc + 0.6) * 0.4 * mask, uniforms.hasMask > 0.5);\r
            shine = mix(shine, colorDodgeBlend(shine, before), opacity);\r
            let after = applyFilter(overlayBlend(upper, glitter), pfc * 0.5 + 0.6, 3.0, 1.0);\r
            shine = mix(shine, colorDodgeBlend(shine, after), min(1.2 - pfc * 0.5, 1.0));\r
            shine = applyFilter(shine, pfc * 0.3 + 0.3, 3.0, 1.8);\r
            let lit = mix(art.rgb, hardLightBlend(art.rgb, glareGradient(pos)), pfc * 0.85 * uniforms.opacity);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * uniforms.opacity);\r
            card += tap.z * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,dn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var trainerBgTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn colorBurnBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let burned = 1.0 - min((vec3f(1.0) - base) / max(blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(burned, vec3f(0.0), blend <= vec3f(0.0));\r
}\r
\r
fn beforeGlowAlpha(uv: vec2f) -> f32 {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    return (1.0 - linearStep(0.0, 0.8, t)) * 0.5;\r
}\r
\r
// Supporter glare: v-full-art radial colors in a 170% x 170% centered layer,\r
// multiply blend with brightness(1.5) contrast(1.4).\r
fn glareColor(uv: vec2f) -> vec3f {\r
    let size = vec2f(1.7, 1.7);\r
    let layerUv = backgroundSampleUv(uv, size, vec2f(0.5, 0.5));\r
    let boxAspect = vec2f(0.718, 1.0) * size;\r
    let d = length((layerUv - uniforms.pointer) * boxAspect);\r
    let c0 = abs(vec2f(0.0, 0.0) - uniforms.pointer) * boxAspect;\r
    let c1 = abs(vec2f(1.0, 0.0) - uniforms.pointer) * boxAspect;\r
    let c2 = abs(vec2f(0.0, 1.0) - uniforms.pointer) * boxAspect;\r
    let c3 = abs(vec2f(1.0, 1.0) - uniforms.pointer) * boxAspect;\r
    let farthest = max(max(length(c0), length(c1)), max(length(c2), length(c3)));\r
    let t = d / max(farthest, 0.001);\r
\r
    let light = vec3f(0.750, 0.750, 0.750);\r
    let mid = vec3f(0.332, 0.356, 0.367);\r
    let dark = vec3f(0.140, 0.060, 0.113);\r
    if (t < 0.60) {\r
        return mix(light, mid, linearStep(0.05, 0.60, t));\r
    }\r
    return mix(mid, dark, linearStep(0.60, 1.50, t));\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let grid = paintGrid(cardUV);\r
        let opacity = uniforms.opacity * cardMask;\r
        let hasMask = uniforms.hasMask > 0.5;\r
        let pfc = pointerFromCenter();\r
        let bg = cssBackgroundPosition();\r
        let alpha = radialAlpha(cardUV, bg);\r
        let base = shineLayer(cardUV, bg, alpha, false);\r
        let after = shineLayer(cardUV, bg, alpha, true);\r
        let glow = beforeGlowAlpha(cardUV);\r
        let glare = applyFilter(glareColor(cardUV), 1.5, 1.4, 1.0);\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let tap = paintSample(grid, i);\r
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);\r
            let mask = select(1.0, paintCover(maskTexture, tap.xy, grid.size, 0.0).a, hasMask);\r
            var front: vec3f;\r
            var upper: vec3f;\r
            if (hasMask) {\r
                let foil = blendedFoil(foilTexture, tap.xy);\r
                front = mix(base, softLightBlend(base, foil.rgb), foil.a);\r
                upper = mix(after, softLightBlend(after, foil.rgb), foil.a);\r
            } else {\r
                let dims = vec2f(textureDimensions(trainerBgTexture));\r
                let scale = grid.size.x * 0.2 / dims.x;\r
                let tile = (tap.xy - 0.5) * grid.size / (scale * dims) + 0.5;\r
                let foil = textureSampleLevel(trainerBgTexture, repeatSampler, tile, max(0.0, -log2(scale)));\r
                front = colorBurnBlend(base, foil.rgb);\r
                upper = colorBurnBlend(after, foil.rgb);\r
            }\r
            let filtered = select(applyFilter(upper, pfc * 0.05 + 0.6, 1.5, 1.2),\r
                                  applyFilter(upper, pfc * 0.4 + 0.85, 2.0, 0.5), hasMask);\r
            let combined = mix(front, exclusionBlend(front, filtered), mask);\r
            let group = mix(combined, vec3f(1), glow);\r
            let shine = select(applyFilter(group, pfc * 0.05 + 0.6, 1.5, 1.2),\r
                               applyFilter(group, pfc * 0.05 + 0.8, 1.75, 1.2), hasMask);\r
            let lit = mix(art.rgb, art.rgb * glare, 0.75 * opacity);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * opacity);\r
            card += tap.z * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,fn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn pointerFromCenter() -> f32 {\r
    return clamp(length(uniforms.pointer - vec2f(0.5)) / 0.5, 0.0, 1.0);\r
}\r
\r
fn cssBackgroundPosition() -> vec2f {\r
    return vec2f(\r
        mix(0.37, 0.63, uniforms.pointer.x),\r
        mix(0.33, 0.67, uniforms.pointer.y)\r
    );\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let baseLum = dot(base, vec3f(0.299, 0.587, 0.114));\r
    let blendLum = dot(blend, vec3f(0.299, 0.587, 0.114));\r
    return clamp(base + (blendLum - baseLum), vec3f(0.0), vec3f(1.0));\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0.0), vec3f(1.0));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),\r
// box is the background layer's dimensions (only the aspect matters).\r
// Returns t in [0,1] across the gradient line for points inside the box.\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
// linear-gradient(-30deg / -60deg, r-clr 1..7 repeated three times + r-clr-1):\r
// 22 stops evenly spaced, i.e. 21 intervals cycling through 7 colors.\r
fn rainbowColor(index: i32) -> vec3f {\r
    switch (((index % 7) + 7) % 7) {\r
        case 0: { return vec3f(0.581, 0.159, 0.159); }\r
        case 1: { return vec3f(0.597, 0.459, 0.183); }\r
        case 2: { return vec3f(0.350, 0.560, 0.140); }\r
        case 3: { return vec3f(0.140, 0.560, 0.560); }\r
        case 4: { return vec3f(0.140, 0.560, 0.560); }\r
        case 5: { return vec3f(0.168, 0.390, 0.612); }\r
        default: { return vec3f(0.367, 0.140, 0.480); }\r
    }\r
}\r
\r
fn rainbowGradient(t: f32) -> vec3f {\r
    let tt = clamp(t, 0.0, 1.0) * 21.0;\r
    let idx = i32(floor(min(tt, 20.0)));\r
    let f = tt - floor(tt);\r
    return mix(rainbowColor(idx), rainbowColor(idx + 1), f);\r
}\r
\r
// repeating-linear-gradient(133deg, 7 hsla stops at 5% spacing):\r
// tile spans 5%..35%, i.e. period 30% with 6 intervals (base --space: 5%).\r
fn hueStripeColor(index: i32) -> vec3f {\r
    switch (((index % 7) + 7) % 7) {\r
        case 0: { return vec3f(0.685, 0.404, 0.796); }\r
        case 1: { return vec3f(0.874, 0.306, 0.286); }\r
        case 2: { return vec3f(0.845, 0.771, 0.215); }\r
        case 3: { return vec3f(0.493, 0.789, 0.251); }\r
        case 4: { return vec3f(0.310, 0.690, 0.665); }\r
        case 5: { return vec3f(0.540, 0.632, 1.000); }\r
        default: { return vec3f(0.693, 0.419, 0.801); }\r
    }\r
}\r
\r
fn hueStripeGradient(tRaw: f32) -> vec3f {\r
    let phase = fract((tRaw - 0.05) / 0.30) * 6.0;\r
    let idx = i32(floor(phase));\r
    let f = phase - floor(phase);\r
    return mix(hueStripeColor(idx), hueStripeColor(idx + 1), f);\r
}\r
\r
// Rainbow-alt glare: radial with per-stop alpha (0.75 / 0.65 / 1.0),\r
// overlay blend with brightness(0.9) contrast(2) at 0.75 opacity.\r
fn glareGradient(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec4f(0.920, 0.913, 0.880, 0.75);\r
    let mid = vec4f(0.240, 0.360, 0.300, 0.65);\r
    let dark = vec4f(0.0, 0.0, 0.0, 1.0);\r
    if (t < 0.45) {\r
        return gradientMix(light, mid, linearStep(0.0, 0.45, t));\r
    }\r
    return gradientMix(mid, dark, linearStep(0.45, 1.0, t));\r
}\r
\r
// The 400% rainbow backgrounds repeat, including at negative positions.\r
fn rainbowLayer(uv: vec2f, angle: f32, pos: vec2f) -> vec3f {\r
    let tile = fract(backgroundSampleUv(uv, vec2f(4.0), pos));\r
    return rainbowGradient(cssLinearGradientT(tile, angle, getCardSize() * 4.0));\r
}\r
\r
fn paintCard(uv: vec2f, opacity: f32) -> vec4f {\r
    let pfc = pointerFromCenter();\r
    let glare = glareGradient(uv);\r
    let glareFiltered = applyFilter(glare.rgb, 0.9, 2.0, 1.0);\r
    let bg = cssBackgroundPosition();\r
    let base = rainbowLayer(uv, -30.0, bg * 1.5);\r
    let upper = rainbowLayer(uv, -60.0, -bg * 1.5);\r
    let hueSize = vec2f(2.0, 4.0);\r
    let hueUv = backgroundSampleUv(uv, hueSize, vec2f(0.0, bg.y));\r
    let hue = hueStripeGradient(cssLinearGradientT(hueUv, 133.0, getCardSize() * hueSize));\r
    let afterOpacity = min(1.2 - pfc * 0.5, 1.0);\r
\r
    // Composite both backgrounds at the same card-local pixel centers. Filtering\r
    // before the high-contrast color dodge would erase the bright grains.\r
    let size = floor(getCardSize() * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
    let pixel = paintedUv(uv) * size - 0.5;\r
    let origin = floor(pixel) + 0.5;\r
    let f = fract(pixel);\r
    let cardFootprint = vec2f(textureDimensions(cardTexture)) / size;\r
    // Compensate for the additional bilinear filter when projecting the artwork.\r
    let cardLod = max(0.0, log2(max(cardFootprint.x, cardFootprint.y)) - 0.4);\r
    var result = vec4f(0);\r
    for (var i = 0u; i < 4u; i++) {\r
        let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
        let weight = mix(1.0 - f, f, corner);\r
        let pos = (origin + corner) / size;\r
        let mask = select(1.0, paintCover(maskTexture, pos, size, 0.0).a, uniforms.hasMask > 0.5);\r
        let beforeOpacity = (pfc + 0.6) * 0.4 * select(0.0, mask, uniforms.hasMask > 0.5);\r
        let tile = (pos * size / (getCardSize() * uniforms.resolution.y) - 0.375) / 0.25;\r
        let glitter = paintTile(glitterTexture, tile, 0.25);\r
        var shine = overlayBlend(base, glitter);\r
        shine = mix(shine, luminosityBlend(shine, hue), 0.75);\r
        shine = mix(shine, colorDodgeBlend(shine, applyFilter(paintCover(foilTexture, pos, size, 0.0).rgb, 1.5, 1.5, 1.0)), beforeOpacity);\r
        let after = applyFilter(overlayBlend(upper, glitter), pfc * 0.5 + 0.6, 3.0, 1.0);\r
        shine = mix(shine, colorDodgeBlend(shine, after), afterOpacity);\r
        shine = applyFilter(shine, pfc * 0.3 + 0.3, 3.0, 1.8);\r
\r
        let card = textureSampleLevel(cardTexture, linearSampler, pos, cardLod);\r
        let lit = mix(card.rgb, overlayBlend(card.rgb, glareFiltered), glare.a * 0.75 * opacity);\r
        // The parent mask clips the full shine stack, including ::after.\r
        let rgb = mix(lit, colorDodgeBlend(lit, shine), opacity * mask);\r
        result += weight.x * weight.y * vec4f(rgb, card.a);\r
    }\r
    return result;\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    // Before the first interaction Chrome paints the artwork directly. Once\r
    // easing starts, opacity approaches zero and the transformed layer persists.\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        card = paintCard(cardUV, uniforms.opacity * cardMask);\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,un=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var ancientTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn beforeRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec4f(0.786, 0.809, 0.814, 0.75);\r
    let mid = vec4f(0.488, 0.465, 0.535, 0.25);\r
    let dark = vec4f(0.535, 0.465, 0.523, 1.0);\r
    if (t < 0.45) {\r
        return gradientMix(light, mid, linearStep(0.0, 0.45, t));\r
    }\r
    return gradientMix(mid, dark, linearStep(0.45, 1.20, t));\r
}\r
\r
fn glareGradient(uv: vec2f) -> vec3f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec3f(0.810, 0.945, 0.990);\r
    let mid = vec3f(0.612, 0.588, 0.612);\r
    let dark = vec3f(0.150, 0.150, 0.150);\r
    if (t < 0.60) {\r
        return mix(light, mid, linearStep(0.05, 0.60, t));\r
    }\r
    return mix(mid, dark, linearStep(0.60, 1.50, t));\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let grid = paintGrid(cardUV);\r
        let opacity = uniforms.opacity * cardMask;\r
        let hasMask = uniforms.hasMask > 0.5;\r
        let pfc = pointerFromCenter();\r
        let bg = cssBackgroundPosition();\r
        let alpha = radialAlpha(cardUV, bg);\r
        let base = stripeLayer(cardUV, bg, alpha, false, bg);\r
        let after = stripeLayer(cardUV, bg, alpha, true, bg);\r
        let before = beforeRadial(cardUV);\r
        let glare = applyFilter(glareGradient(cardUV), select(0.55, 0.7, hasMask), 2.0, 1.0);\r
        let radialMask = 0.5 * linearStep(0.0, 1.2, circleRadiusFraction(cardUV, uniforms.pointer));\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let tap = paintSample(grid, i);\r
            let art = textureSampleLevel(cardTexture, linearSampler, tap.xy, grid.lod);\r
            let mask = select(1.0, blendedFoil(maskTexture, tap.xy).a, hasMask);\r
            var front: vec3f;\r
            var upper: vec3f;\r
            if (hasMask) {\r
                let foil = blendedFoil(foilTexture, tap.xy);\r
                front = mix(base, softLightBlend(base, foil.rgb), foil.a);\r
                upper = mix(after, softLightBlend(after, foil.rgb), foil.a);\r
            } else {\r
                let tileSize = vec2f(0.18, 0.15);\r
                let ratio = vec2f(textureDimensions(ancientTexture)) / (tileSize * grid.size);\r
                let tile = (tap.xy - 0.5) / tileSize + 0.5;\r
                let foil = textureSampleLevel(ancientTexture, repeatSampler, tile, max(0.0, log2(max(ratio.x, ratio.y))));\r
                front = exclusionBlend(base, foil.rgb);\r
                upper = exclusionBlend(after, foil.rgb);\r
            }\r
            // CSS mask-composite: add uses source-over for each layer.\r
            let coverage = mask + (1.0 - mask) * radialMask;\r
            let filtered = applyFilter(upper, pfc * 0.75 + 0.5, 1.5, 1.5);\r
            let combined = mix(front, exclusionBlend(front, filtered), coverage);\r
            let group = mix(combined, hardLightBlend(combined, before.rgb), before.a * 0.8 * coverage);\r
            let shine = select(applyFilter(group, pfc * 0.25 + 0.35, 1.8, 1.75),\r
                               applyFilter(group, pfc * 0.75 + 0.25, 2.0, 1.25), hasMask);\r
            let lit = mix(art.rgb, hardLightBlend(art.rgb, glare), pfc * 0.75 * opacity);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), coverage * opacity);\r
            card += tap.z * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,pn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var grainTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn cssBackgroundPosition() -> vec2f {\r
    return vec2f(\r
        mix(0.37, 0.63, uniforms.pointer.x),\r
        mix(0.33, 0.67, uniforms.pointer.y)\r
    );\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),\r
// box is the background layer's dimensions (only the aspect matters).\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);\r
    let high = base + (2.0 * blend - 1.0) * (d - base);\r
    return mix(low, high, step(0.5, blend));\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn screenBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return 1.0 - (1.0 - base) * (1.0 - blend);\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
// CSS hue preserves the backdrop's luminosity and channel range.\r
fn hueBlend(base: vec3f, hue: vec3f) -> vec3f {\r
    let weights = vec3f(0.30, 0.59, 0.11);\r
    let lum = dot(base, weights);\r
    let saturation = max(base.r, max(base.g, base.b)) - min(base.r, min(base.g, base.b));\r
    let delta = hue - dot(hue, weights);\r
    let lo = min(delta.r, min(delta.g, delta.b));\r
    let hi = max(delta.r, max(delta.g, delta.b));\r
    let scale = saturation / max(hi - lo, 0.00001);\r
    let limit = min(lum / max(-lo, 0.00001), (1.0 - lum) / max(hi, 0.00001));\r
    return lum + delta * min(scale, limit);\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = clamp((c - 0.5) * contrast + 0.5, vec3f(0), vec3f(1));\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
// Six 5% intervals from the first stop at 5% to its repeat at 35%.\r
// The shared CSS moves purple to the first stop on ::after.\r
fn verticalSunpillar(layerUv: vec2f, afterLayer: bool) -> vec3f {\r
    let colors = array<vec3f, 6>(\r
        vec3f(1.0, 0.478, 0.46), vec3f(1.0, 0.928, 0.38),\r
        vec3f(0.659, 1.0, 0.38), vec3f(0.52, 1.0, 0.968),\r
        vec3f(0.48, 0.584, 1.0), vec3f(0.847, 0.46, 1.0)\r
    );\r
    let t = fract((1.0 - layerUv.y - select(0.05, 0.10, afterLayer)) / 0.30) * 6.0;\r
    let idx = i32(floor(t));\r
    let f = fract(t);\r
    return mix(colors[idx % 6], colors[(idx + 1) % 6], f);\r
}\r
\r
// 133deg repeating stripe, projected in the layer's px box so both the\r
// front and :after layers render parallel beams (only spacing differs).\r
fn diagonalStripeColor(layerUv: vec2f, box: vec2f) -> vec3f {\r
    let t = cssLinearGradientT(layerUv, 133.0, box) % 0.12;\r
    let dark = vec3f(14, 21, 46) / 255.0;\r
    let gray = vec3f(0.56, 0.64, 0.64);\r
    let cyan = vec3f(0.5614, 0.7586, 0.7586);\r
    if (t < 0.038) { return mix(dark, gray, t / 0.038); }\r
    if (t < 0.045) { return mix(gray, cyan, (t - 0.038) / 0.007); }\r
    if (t < 0.052) { return mix(cyan, gray, (t - 0.045) / 0.007); }\r
    if (t < 0.100) { return mix(gray, dark, (t - 0.052) / 0.048); }\r
    return dark;\r
}\r
\r
// Both shine backgrounds use the same 200% wide radial gradient.\r
fn radialAlpha(uv: vec2f, bg: vec2f) -> f32 {\r
    let size = vec2f(2.0, 1.0);\r
    let delta = backgroundSampleUv(uv, size, bg) - uniforms.pointer;\r
    let box = getCardSize() * size;\r
    let t = length(delta * box) / length(max(uniforms.pointer, 1.0 - uniforms.pointer) * box);\r
    return 0.1 + 0.05 * linearStep(0.12, 0.20, t) + 0.10 * linearStep(0.20, 1.20, t);\r
}\r
\r
fn shineLayer(uv: vec2f, bg: vec2f, alpha: f32, after: bool) -> vec3f {\r
    let sunSize = vec2f(2.0, select(7.0, 4.0, after));\r
    let sun = verticalSunpillar(backgroundSampleUv(uv, sunSize, vec2f(0.0, bg.y)), after);\r
    let size = vec2f(select(3.0, 1.95, after), 1.0);\r
    // The negative position of ::after exposes part of the preceding tile.\r
    let tile = fract(backgroundSampleUv(uv, size, select(bg, -bg, after)));\r
    let stripe = diagonalStripeColor(tile, getCardSize() * size);\r
    let diagonal = mix(stripe, hardLightBlend(vec3f(0), stripe), alpha);\r
    return hueBlend(diagonal, sun);\r
}\r
\r
// V glare: white -> gray(0.33) 45% -> dark(0.9) 130%, hard-light at 0.5.\r
fn glareGradient(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let white = vec4f(1.0, 1.0, 1.0, 1.0);\r
    let grayish = vec4f(0.5262, 0.54, 0.5538, 0.33);\r
    let dark = vec4f(0.2, 0.2, 0.2, 0.9);\r
    if (t < 0.45) {\r
        return gradientMix(white, grayish, linearStep(0.0, 0.45, t));\r
    }\r
    return gradientMix(grayish, dark, linearStep(0.45, 1.30, t));\r
}\r
\r
fn paintCard(uv: vec2f, mask: f32, opacity: f32) -> vec4f {\r
    let bg = cssBackgroundPosition();\r
    let alpha = radialAlpha(uv, bg);\r
    let front = shineLayer(uv, bg, alpha, false);\r
    let after = shineLayer(uv, bg, alpha, true);\r
    let glare = glareGradient(uv);\r
    let glareFiltered = applyFilter(glare.rgb, 0.9, 1.75, 1.0);\r
\r
    // Paint the 500px grain and artwork together before the perspective transform.\r
    let size = floor(getCardSize() * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
    let pixel = paintedUv(uv) * size - 0.5;\r
    let origin = floor(pixel) + 0.5;\r
    let f = fract(pixel);\r
    let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
    let cardLod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);\r
    let grainSize = vec2f(500.0 * uniforms.dpr, size.y);\r
    let grainFootprint = vec2f(textureDimensions(grainTexture)) / grainSize;\r
    let grainLod = max(0.0, log2(max(grainFootprint.x, grainFootprint.y)));\r
    var result = vec4f(0);\r
    for (var i = 0u; i < 4u; i++) {\r
        let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
        let weight = mix(1.0 - f, f, corner);\r
        let pos = origin + corner;\r
        let grainUv = (pos - size * 0.5) / grainSize + 0.5;\r
        let grain = textureSampleLevel(grainTexture, repeatSampler, grainUv, grainLod).rgb;\r
        let base = screenBlend(front, grain);\r
        let upper = applyFilter(screenBlend(after, grain), 1.0, 2.5, 1.75);\r
        let combined = mix(base, softLightBlend(base, upper), mask);\r
        var shine = applyFilter(combined, 0.8, 2.95, 0.65);\r
        if (uniforms.hasMask < 0.5) {\r
            shine = applyFilter(combined, 0.7, 2.0, 0.5);\r
        }\r
        let card = textureSampleLevel(cardTexture, linearSampler, pos / size, cardLod);\r
        let lit = mix(card.rgb, hardLightBlend(card.rgb, glareFiltered), glare.a * 0.5 * opacity);\r
        let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * opacity);\r
        result += weight.x * weight.y * vec4f(rgb, card.a);\r
    }\r
    return result;\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let maskColor = sampleCover(maskTexture, cardUV);\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    let foilMask = select(1.0, maskColor.a, uniforms.hasMask > 0.5);\r
\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        card = paintCard(cardUV, foilMask, uniforms.opacity * cardMask);\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,vn=`fn glareGradient(uv: vec2f) -> vec3f {\r
    let size = vec2f(1.2, 1.5);\r
    let layerUv = backgroundSampleUv(uv, size, vec2f(0.5, 0.5));\r
    let box = getCardSize() * size;\r
    let farthest = max(uniforms.pointer, 1.0 - uniforms.pointer);\r
    let t = length((layerUv - uniforms.pointer) * box) / length(farthest * box);\r
\r
    let light = vec3f(0.750, 0.750, 0.750);\r
    let mid = vec3f(0.332, 0.356, 0.367);\r
    let dark = vec3f(0.140, 0.060, 0.113);\r
    if (t < 0.60) {\r
        return mix(light, mid, linearStep(0.05, 0.60, t));\r
    }\r
    return mix(mid, dark, linearStep(0.60, 1.50, t));\r
}\r
\r
fn cardGlare(uv: vec2f) -> vec4f {\r
    return vec4f(applyFilter(glareGradient(uv), 1.0, 1.2, 1.0), 0.75);\r
}\r
\r
fn glowAlpha(uv: vec2f) -> f32 {\r
    return (1.0 - linearStep(0.0, 0.4, circleRadiusFraction(uv, uniforms.pointer))) * 0.75;\r
}\r
`,He=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var illusionTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let pfc = pointerFromCenter();\r
        let bg = cssBackgroundPosition();\r
        let alpha = radialAlpha(cardUV, bg);\r
        let front = shineLayer(cardUV, bg, alpha, false);\r
        let after = shineLayer(cardUV, bg, alpha, true);\r
        let glare = cardGlare(cardUV);\r
        let glow = glowAlpha(cardUV);\r
        let opacity = uniforms.opacity * cardMask;\r
\r
        // Reconstruct the browser's flat artwork grid before projecting it.\r
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
        let pixel = paintedUv(cardUV) * size - 0.5;\r
        let origin = floor(pixel) + 0.5;\r
        let f = fract(pixel);\r
        let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);\r
        // background-size: 33% auto, centered.\r
        let illusion = vec2f(textureDimensions(illusionTexture));\r
        let fallbackSize = 0.33 * size.x * illusion / (illusion.x * size);\r
        let fallbackRatio = illusion / (size * fallbackSize);\r
        let fallbackLod = max(0.0, log2(max(fallbackRatio.x, fallbackRatio.y)));\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
            let weight = mix(1.0 - f, f, corner);\r
            let pos = (origin + corner) / size;\r
            let mask = select(1.0, paintCover(maskTexture, pos, size, 0.0).a, uniforms.hasMask > 0.5);\r
            var foil: vec4f;\r
            if (uniforms.hasMask > 0.5) {\r
                foil = blendedFoil(foilTexture, pos);\r
            } else {\r
                let tile = (pos - 0.5) / fallbackSize + 0.5;\r
                foil = textureSampleLevel(illusionTexture, repeatSampler, tile, fallbackLod);\r
            }\r
            let shine = combinedShine(front, after, foil, pfc, mask, glow);\r
            let art = textureSampleLevel(cardTexture, linearSampler, pos, lod);\r
            let lit = mix(art.rgb, hardLightBlend(art.rgb, glare.rgb), glare.a * opacity);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * opacity);\r
            card += weight.x * weight.y * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,gn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var vmaxBgTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn linearStep(edge0: f32, edge1: f32, x: f32) -> f32 {\r
    return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);\r
}\r
\r
fn pointerFromCenter() -> f32 {\r
    return clamp(length(uniforms.pointer - vec2f(0.5)) / 0.5, 0.0, 1.0);\r
}\r
\r
fn cssBackgroundPosition() -> vec2f {\r
    return vec2f(\r
        mix(0.37, 0.63, uniforms.pointer.x),\r
        mix(0.33, 0.67, uniforms.pointer.y)\r
    );\r
}\r
\r
fn backgroundSampleUv(uv: vec2f, size: vec2f, pos: vec2f) -> vec2f {\r
    let origin = (vec2f(1.0) - size) * pos;\r
    return (uv - origin) / size;\r
}\r
\r
// CSS linear-gradient projection: angle in degrees (0 = to top, clockwise),\r
// box is the background layer's dimensions (only the aspect matters).\r
fn cssLinearGradientT(layerUv: vec2f, angleDeg: f32, box: vec2f) -> f32 {\r
    let a = radians(angleDeg);\r
    let dir = vec2f(sin(a), -cos(a));\r
    let p = (layerUv - vec2f(0.5)) * box;\r
    let lineLength = abs(dir.x) * box.x + abs(dir.y) * box.y;\r
    return dot(p, dir) / lineLength + 0.5;\r
}\r
\r
fn hardLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), blend)\r
    );\r
}\r
\r
fn softLightChannel(base: f32, blend: f32) -> f32 {\r
    let low = base - (1.0 - 2.0 * blend) * base * (1.0 - base);\r
    let d = select(((16.0 * base - 12.0) * base + 4.0) * base, sqrt(max(base, 0.0)), base > 0.25);\r
    let high = base + (2.0 * blend - 1.0) * (d - base);\r
    return mix(low, high, step(0.5, blend));\r
}\r
\r
fn softLightBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return vec3f(\r
        softLightChannel(base.r, blend.r),\r
        softLightChannel(base.g, blend.g),\r
        softLightChannel(base.b, blend.b)\r
    );\r
}\r
\r
fn differenceBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return abs(base - blend);\r
}\r
\r
fn lightenBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return max(base, blend);\r
}\r
\r
fn colorDodgeBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    let dodged = min(base / max(vec3f(1.0) - blend, vec3f(0.0001)), vec3f(1.0));\r
    return select(dodged, vec3f(1.0), blend >= vec3f(1.0));\r
}\r
\r
// Clip out-of-gamut colors without shifting their target luminosity.\r
fn withLuminosity(color: vec3f, lum: f32, scale: f32) -> vec3f {\r
    let delta = color - dot(color, vec3f(0.30, 0.59, 0.11));\r
    let lo = min(delta.r, min(delta.g, delta.b));\r
    let hi = max(delta.r, max(delta.g, delta.b));\r
    let limit = min(lum / max(-lo, 0.00001), (1.0 - lum) / max(hi, 0.00001));\r
    return lum + delta * min(scale, limit);\r
}\r
\r
fn luminosityBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return withLuminosity(base, dot(blend, vec3f(0.30, 0.59, 0.11)), 1.0);\r
}\r
\r
fn channelRange(c: vec3f) -> f32 {\r
    return max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b));\r
}\r
\r
fn hueBlend(base: vec3f, hue: vec3f) -> vec3f {\r
    let scale = channelRange(base) / max(channelRange(hue), 0.00001);\r
    return withLuminosity(hue, dot(base, vec3f(0.30, 0.59, 0.11)), scale);\r
}\r
\r
fn applyFilter(color: vec3f, brightness: f32, contrast: f32, saturate: f32) -> vec3f {\r
    var c = color * brightness;\r
    c = (c - 0.5) * contrast + 0.5;\r
    let gray = dot(c, vec3f(0.2126, 0.7152, 0.0722));\r
    c = mix(vec3f(gray), c, saturate);\r
    return clamp(c, vec3f(0.0), vec3f(1.0));\r
}\r
\r
// CSS background-blend-mode compositing: the blend result only applies where\r
// the backdrop has coverage; over transparent backdrop the source paints as-is.\r
// mode: 0 soft-light, 1 hue, 2 hard-light, 3 difference, 4 luminosity\r
fn compositeBackgroundLayer(bottom: vec4f, top: vec4f, mode: i32) -> vec4f {\r
    var blended: vec3f;\r
    if (mode == 0) {\r
        blended = softLightBlend(bottom.rgb, top.rgb);\r
    } else if (mode == 1) {\r
        blended = hueBlend(bottom.rgb, top.rgb);\r
    } else if (mode == 2) {\r
        blended = hardLightBlend(bottom.rgb, top.rgb);\r
    } else if (mode == 3) {\r
        blended = differenceBlend(bottom.rgb, top.rgb);\r
    } else {\r
        blended = luminosityBlend(bottom.rgb, top.rgb);\r
    }\r
    let co = top.a * (1.0 - bottom.a) * top.rgb\r
        + top.a * bottom.a * blended\r
        + (1.0 - top.a) * bottom.a * bottom.rgb;\r
    let ao = top.a + bottom.a * (1.0 - top.a);\r
    return vec4f(co / max(ao, 0.00001), ao);\r
}\r
\r
// The ::after gradient starts with purple at 6% and repeats at 42%.\r
fn verticalSunpillar(layerUv: vec2f) -> vec3f {\r
    let colors = array<vec3f, 6>(\r
        vec3f(0.847, 0.46, 1.0), vec3f(1.0, 0.478, 0.46),\r
        vec3f(1.0, 0.928, 0.38), vec3f(0.659, 1.0, 0.38),\r
        vec3f(0.52, 1.0, 0.968), vec3f(0.48, 0.584, 1.0)\r
    );\r
    let t = fract((1.0 - layerUv.y - 0.06) / 0.36) * 6.0;\r
    let idx = i32(floor(t));\r
    return mix(colors[idx % 6], colors[(idx + 1) % 6], fract(t));\r
}\r
\r
// Element layer 4 (bottom): pastel radial, four stops all at alpha 0.6.\r
fn pastelRadial(layerUv: vec2f) -> vec3f {\r
    let t = circleRadiusFraction(layerUv, uniforms.pointer);\r
    let cyan = vec3f(0.595, 0.892, 0.945);\r
    let mint = vec3f(0.634, 0.906, 0.756);\r
    let lavender = vec3f(0.696, 0.519, 0.861);\r
    let pink = vec3f(0.877, 0.563, 0.589);\r
    if (t < 0.25) { return mix(cyan, mint, linearStep(0.0, 0.25, t)); }\r
    if (t < 0.50) { return mix(mint, lavender, linearStep(0.25, 0.50, t)); }\r
    return mix(lavender, pink, linearStep(0.50, 0.75, t));\r
}\r
\r
// Element layer 3: repeating-linear-gradient(133deg, navy(0.5) 0%, gray 2.5%,\r
// green 5%, gray 7.5%, navy(0.5) 10%, navy(0.5) 15%) — color + alpha.\r
fn stripe133(tRaw: f32) -> vec4f {\r
    let navy = vec3f(0.056, 0.084, 0.184);\r
    let gray = vec3f(0.450, 0.550, 0.550);\r
    let green = vec3f(0.391, 0.525, 0.175);\r
    let ph = fract(tRaw / 0.15) * 0.15;\r
    if (ph < 0.025) {\r
        let f = linearStep(0.0, 0.025, ph);\r
        return gradientMix(vec4f(navy, 0.5), vec4f(gray, 1.0), f);\r
    }\r
    if (ph < 0.05) {\r
        return vec4f(mix(gray, green, linearStep(0.025, 0.05, ph)), 1.0);\r
    }\r
    if (ph < 0.075) {\r
        return vec4f(mix(green, gray, linearStep(0.05, 0.075, ph)), 1.0);\r
    }\r
    if (ph < 0.10) {\r
        let f = linearStep(0.075, 0.10, ph);\r
        return gradientMix(vec4f(gray, 1.0), vec4f(navy, 0.5), f);\r
    }\r
    return vec4f(navy, 0.5);\r
}\r
\r
// Element layer 2: repeating-linear-gradient(-33deg, 5 colors at 6% spacing),\r
// tile spans 6%..36% of the gradient line.\r
fn rainbowColor(index: i32) -> vec3f {\r
    switch (((index % 5) + 5) % 5) {\r
        case 0: { return vec3f(0.799, 0.163, 0.141); }\r
        case 1: { return vec3f(0.424, 0.510, 0.856); }\r
        case 2: { return vec3f(0.175, 0.605, 0.576); }\r
        case 3: { return vec3f(0.112, 0.588, 0.136); }\r
        default: { return vec3f(0.710, 0.248, 0.892); }\r
    }\r
}\r
\r
fn rainbow33(tRaw: f32) -> vec3f {\r
    let phase = fract((tRaw - 0.06) / 0.30) * 5.0;\r
    let idx = i32(floor(phase));\r
    let f = phase - floor(phase);\r
    return mix(rainbowColor(idx), rainbowColor(idx + 1), f);\r
}\r
\r
// :after bottom layer: the v-full-art 133deg stripe (12% cycle).\r
fn afterStripeColor(layerUv: vec2f, box: vec2f) -> vec3f {\r
    let t = cssLinearGradientT(layerUv, 133.0, box) % 0.12;\r
    let dark = vec3f(14, 21, 46) / 255.0;\r
    let gray = vec3f(0.56, 0.64, 0.64);\r
    let cyan = vec3f(0.5614, 0.7586, 0.7586);\r
    if (t < 0.038) { return mix(dark, gray, t / 0.038); }\r
    if (t < 0.045) { return mix(gray, cyan, (t - 0.038) / 0.007); }\r
    if (t < 0.052) { return mix(cyan, gray, (t - 0.045) / 0.007); }\r
    if (t < 0.100) { return mix(gray, dark, (t - 0.052) / 0.048); }\r
    return dark;\r
}\r
\r
// Shine element background: foil (difference) over rainbow (luminosity) over\r
// 133deg stripe (soft-light) over the pastel radial (alpha 0.6).\r
fn shineBackground(uv: vec2f, cardBox: vec2f) -> vec4f {\r
    let bg = cssBackgroundPosition();\r
\r
    let radialUv = backgroundSampleUv(uv, vec2f(2.0, 2.0), bg);\r
    var layer = vec4f(pastelRadial(radialUv), 0.6);\r
\r
    let stripeUv = backgroundSampleUv(uv, vec2f(6.0, 6.0), bg);\r
    let stripe = stripe133(cssLinearGradientT(stripeUv, 133.0, cardBox * 6.0));\r
    layer = compositeBackgroundLayer(layer, stripe, 0);\r
\r
    let rainbowUv = backgroundSampleUv(uv, vec2f(11.0, 11.0), bg);\r
    let rainbow = rainbow33(cssLinearGradientT(rainbowUv, -33.0, cardBox * 11.0));\r
    layer = compositeBackgroundLayer(layer, vec4f(rainbow, 1.0), 4);\r
\r
    return layer;\r
}\r
\r
// :after — shifted sunpillar (hue) over the v-full-art stripe, saturate(1.5),\r
// blended lighten into the shine element at 0.3 + 0.5 * pointer-from-center.\r
fn afterLayer(uv: vec2f, cardBox: vec2f) -> vec3f {\r
    let bg = cssBackgroundPosition();\r
    let stripeUv = backgroundSampleUv(uv, vec2f(3.0, 1.0), bg);\r
    var layer = vec4f(afterStripeColor(stripeUv, cardBox * vec2f(3.0, 1.0)), 1.0);\r
    let sunUv = backgroundSampleUv(uv, vec2f(2.0, 7.0), vec2f(0.0, bg.y));\r
    layer = compositeBackgroundLayer(layer, vec4f(verticalSunpillar(sunUv), 1.0), 1);\r
    return applyFilter(layer.rgb, 1.0, 1.0, 1.5);\r
}\r
\r
// VMAX glare: radial white(0.75) 0% -> black(1.0) 120%, hard-light,\r
// opacity 0.2 + 0.8 * pointer-from-center.\r
fn glareLayer(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let f = linearStep(0.0, 1.2, t);\r
    return gradientMix(vec4f(1, 1, 1, 0.75), vec4f(0, 0, 0, 1), f);\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let pfc = pointerFromCenter();\r
        let background = shineBackground(cardUV, cardSize);\r
        let after = afterLayer(cardUV, cardSize);\r
\r
        let glare = glareLayer(cardUV);\r
        let opacity = uniforms.opacity * cardMask;\r
        let glareAlpha = glare.a * (0.2 + pfc * 0.8) * opacity;\r
\r
        // Reconstruct the browser's flat artwork grid before projecting it.\r
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
        let pixel = paintedUv(cardUV) * size - 0.5;\r
        let origin = floor(pixel) + 0.5;\r
        let f = fract(pixel);\r
        let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);\r
        let fallbackSize = vec2f(0.6, 0.3);\r
        let fallbackRatio = vec2f(textureDimensions(vmaxBgTexture)) / (size * fallbackSize);\r
        let fallbackLod = max(0.0, log2(max(fallbackRatio.x, fallbackRatio.y)));\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
            let weight = mix(1.0 - f, f, corner);\r
            let pos = (origin + corner) / size;\r
            let mask = select(1.0, paintCover(maskTexture, pos, size, 0.0).a, uniforms.hasMask > 0.5);\r
            let afterOpacity = (0.3 + pfc * 0.5) * mask * uniforms.opacity;\r
            var foil: vec4f;\r
            if (uniforms.hasMask > 0.5) {\r
                foil = blendedFoil(foilTexture, pos);\r
            } else {\r
                let tile = (pos - 0.5) / fallbackSize + 0.5;\r
                foil = textureSampleLevel(vmaxBgTexture, repeatSampler, tile, fallbackLod);\r
            }\r
            let base = compositeBackgroundLayer(background, foil, 3).rgb;\r
            let combined = mix(base, lightenBlend(base, after), afterOpacity);\r
            let shine = applyFilter(combined, 0.4 + 0.4 * pfc, 2.0, 1.0);\r
            let art = textureSampleLevel(cardTexture, linearSampler, pos, lod);\r
            let lit = mix(art.rgb, hardLightBlend(art.rgb, glare.rgb), glareAlpha);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), mask * opacity);\r
            card += weight.x * weight.y * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,hn=`@group(0) @binding(1) var linearSampler: sampler;\r
@group(0) @binding(2) var cardTexture: texture_2d<f32>;\r
@group(0) @binding(3) var foilTexture: texture_2d<f32>;\r
@group(0) @binding(4) var maskTexture: texture_2d<f32>;\r
@group(0) @binding(5) var glitterTexture: texture_2d<f32>;\r
@group(0) @binding(6) var illusionTexture: texture_2d<f32>;\r
\r
struct VertexOutput {\r
    @builtin(position) position: vec4f,\r
    @location(0) uv: vec2f,\r
    @location(1) localPos: vec2f,\r
};\r
\r
fn rotateX(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x, p.y * c - p.z * s, p.y * s + p.z * c);\r
}\r
\r
fn rotateY(p: vec3f, angle: f32) -> vec3f {\r
    let s = sin(angle);\r
    let c = cos(angle);\r
    return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);\r
}\r
\r
@vertex\r
fn vertexMain(@location(0) pos: vec2f, @location(1) uv: vec2f) -> VertexOutput {\r
    var output: VertexOutput;\r
    let canvasAspect = uniforms.resolution.x / uniforms.resolution.y;\r
    var p = vec3f(pos, 0.0);\r
    p = rotateX(p, uniforms.rotation.y);\r
    p = rotateY(p, uniforms.rotation.x);\r
    let w = uniforms.perspective - p.z;\r
    output.position = vec4f((p.x / canvasAspect) * uniforms.perspective, p.y * uniforms.perspective, 0.0, w);\r
    output.uv = uv;\r
    output.localPos = pos;\r
    return output;\r
}\r
\r
fn getCardSize() -> vec2f {\r
    let cardAspect = 0.718;\r
    let panePadding = 48.0 * uniforms.dpr;\r
    let maxWidthFromHeight = 0.6;\r
    let maxWidthFromPane = max((uniforms.resolution.x - panePadding) / uniforms.resolution.y, 0.0);\r
    let cardWidth = min(maxWidthFromHeight, maxWidthFromPane);\r
    return vec2f(cardWidth, cardWidth / cardAspect);\r
}\r
\r
fn overlayBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return mix(\r
        2.0 * base * blend,\r
        1.0 - 2.0 * (1.0 - base) * (1.0 - blend),\r
        step(vec3f(0.5), base)\r
    );\r
}\r
\r
fn colorBurnBlend(base: vec3f, blend: vec3f) -> vec3f {\r
    return 1.0 - min((1.0 - base) / max(blend, vec3f(0.0001)), vec3f(1.0));\r
}\r
\r
fn rainbowVmaxColor(index: i32) -> vec3f {\r
    switch (((index % 7) + 7) % 7) {\r
        case 0: { return vec3f(0.581, 0.159, 0.159); }\r
        case 1: { return vec3f(0.597, 0.459, 0.183); }\r
        case 2: { return vec3f(0.35, 0.56, 0.14); }\r
        case 3: { return vec3f(0.14, 0.56, 0.56); }\r
        case 4: { return vec3f(0.14, 0.56, 0.56); }\r
        case 5: { return vec3f(0.168, 0.39, 0.612); }\r
        default: { return vec3f(0.367, 0.14, 0.48); }\r
    }\r
}\r
\r
fn vmaxRainbowGradient(layerUv: vec2f) -> vec3f {\r
    let t = cssLinearGradientT(fract(layerUv), -30.0, getCardSize()) * 21.0;\r
    let idx = i32(floor(t));\r
    return mix(rainbowVmaxColor(idx), rainbowVmaxColor(idx + 1), fract(t));\r
}\r
\r
fn vmaxMainRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let dark = vec4f(0.098, 0.096, 0.105, 1.0);\r
    let pale = vec4f(0.795, 0.8, 0.805, 0.1);\r
    let white = vec4f(0.95, 0.95, 0.95, 0.98);\r
    if (t < 0.10) { return dark; }\r
    if (t < 0.50) { return gradientMix(dark, pale, linearStep(0.10, 0.50, t)); }\r
    return gradientMix(pale, white, linearStep(0.50, 0.90, t));\r
}\r
\r
fn vmaxBeforeRadial(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = vec4f(0.91, 0.909, 0.915, 0.95);\r
    let gray = vec4f(0.676, 0.681, 0.684, 0.5);\r
    let black = vec4f(0.0, 0.0, 0.0, 1.0);\r
    if (t < 0.10) { return light; }\r
    if (t < 0.50) { return gradientMix(light, gray, linearStep(0.10, 0.50, t)); }\r
    return gradientMix(gray, black, linearStep(0.50, 1.20, t));\r
}\r
\r
// Artwork clip: 0 = basic (--clip), 1 = stage, 2 = trainer/item/supporter.\r
fn artworkClip(uv: vec2f) -> f32 {\r
    if (uniforms.clipMode < 0.5) {\r
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= 0.92 && uv.y >= 0.0985 && uv.y <= 0.4715);\r
    }\r
    if (uniforms.clipMode < 1.5) {\r
        // --clip-stage leaves space for the evolution badge at top left.\r
        let top = 0.16 - 0.02 * linearStep(0.12, 0.16, uv.x)\r
                       - 0.02 * linearStep(0.16, 0.17, uv.x)\r
                       - 0.0215 * linearStep(0.54, 0.57, uv.x);\r
        let right = mix(0.915, 0.92, linearStep(0.0985, 0.4715, uv.y));\r
        return select(0.0, 1.0, uv.x >= 0.08 && uv.x <= right && uv.y >= top && uv.y <= 0.4715);\r
    }\r
    return select(0.0, 1.0, uv.x >= 0.085 && uv.x <= 0.915 && uv.y >= 0.145 && uv.y <= 0.518);\r
}\r
\r
fn shinyRareGlare(uv: vec2f) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let white = vec4f(1.0, 1.0, 1.0, 1.0);\r
    let dark = vec4f(0.157, 0.143, 0.153, 1.0);\r
    return mix(white, dark, linearStep(0.0, 1.50, t));\r
}\r
\r
fn shinyVGlare(uv: vec2f) -> vec4f {\r
    let size = vec2f(1.2, 1.4);\r
    let pos = (uv - 0.5) / size + 0.5;\r
    let pixels = size * getCardSize();\r
    let t = length((pos - uniforms.pointer)*pixels) / length(max(uniforms.pointer, 1.0-uniforms.pointer)*pixels);\r
    let light = vec4f(0.9, 0.9, 0.9, 1.0);\r
    let mid = vec4f(0.4275, 0.4575, 0.4725, 1.0);\r
    let dark = vec4f(0.14, 0.06, 0.113, 1.0);\r
    if (t < 0.05) { return light; }\r
    if (t < 0.80) { return mix(light, mid, linearStep(0.05, 0.80, t)); }\r
    return mix(mid, dark, linearStep(0.80, 1.50, t));\r
}\r
\r
fn vmaxGlare(uv: vec2f, strong: bool) -> vec4f {\r
    let t = circleRadiusFraction(uv, uniforms.pointer);\r
    let light = select(vec4f(0.898, 0.897, 0.903, 0.45), vec4f(0.898, 0.897, 0.903, 0.75), strong);\r
    let mid = select(vec4f(0.285, 0.302, 0.315, 0.45), vec4f(0.285, 0.302, 0.315, 0.65), strong);\r
    let dark = select(vec4f(0.0, 0.0, 0.0, 0.33), vec4f(0.0, 0.0, 0.0, 0.75), strong);\r
    if (t < 0.45) { return gradientMix(light, mid, linearStep(0.0, 0.45, t)); }\r
    return gradientMix(mid, dark, linearStep(0.45, select(1.20, 1.00, strong), t));\r
}\r
\r
// The masked glare overlays the translucent parent before its contrast filter.\r
fn vmaxGlareGroup(uv: vec2f, mask: f32) -> vec4f {\r
    let bg = vmaxGlare(uv, false);\r
    let upper = vmaxGlare(uv, true);\r
    let color = applyFilter(upper.rgb, 1.0, 1.25, 1.0);\r
    let blended = mix(color, overlayBlend(bg.rgb, color), bg.a);\r
    let group = alphaOver(bg, vec4f(blended, upper.a * mask));\r
    return vec4f(applyFilter(group.rgb, 1.0, 1.25, 1.0), group.a);\r
}\r
\r
fn vmaxShine(pos: vec2f, base: vec3f, radial: vec4f, foil: vec4f, hue: vec3f) -> vec3f {\r
    // CSS percentage positions refer to the free space around the 25% tile.\r
    let a = (pos - vec2f(0.40, 0.45) * 0.75) / 0.25;\r
    let b = (pos - vec2f(0.55) * 0.75) / 0.25;\r
    let glitterA = paintTile(glitterTexture, a, 0.25);\r
    let glitterB = paintTile(glitterTexture, b, 0.25);\r
    let shine = softLightBlend(overlayBlend(base, glitterB), glitterA);\r
    let burn = mix(foil.rgb, colorBurnBlend(radial.rgb, foil.rgb), radial.a);\r
    let etched = alphaOver(radial, vec4f(burn, foil.a));\r
    let before = applyFilter(etched.rgb, 1.0, 1.0, 0.4);\r
    let combined = mix(shine, max(shine, before), etched.a * 0.35);\r
    return applyFilter(hueBlend(combined, hue), 1.0, 1.0, 0.85);\r
}\r
\r
@fragment\r
fn fragmentMain(@location(0) uv: vec2f, @location(1) localPos: vec2f) -> @location(0) vec4f {\r
    let cardSize = getCardSize();\r
    let box = cardBox(localPos, cardSize);\r
    let dist = cardDistance(box.xy, box.zw);\r
    let cardUV = vec2f(\r
        (localPos.x / (cardSize.x * 2.0)) + 0.5,\r
        0.5 - (localPos.y / (cardSize.y * 2.0))\r
    );\r
\r
    let cardMask = clamp(0.5 - dist * uniforms.dpr, 0.0, 1.0);\r
    var card: vec4f;\r
    if (uniforms.opacity == 0.0) {\r
        card = sampleCard(cardUV);\r
    } else {\r
        let pfc = pointerFromCenter();\r
        let bg = cssBackgroundPosition();\r
        let isVmax = uniforms.shinyKind > 1.5;\r
        let isV = uniforms.shinyKind == 1.0;\r
        var front: vec3f;\r
        var after: vec3f;\r
        var glare: vec4f;\r
        var radial: vec4f;\r
        let glow = (1.0 - linearStep(0.0, 0.4, circleRadiusFraction(cardUV, uniforms.pointer))) * 0.75;\r
        if (isVmax) {\r
            let rainbow = vmaxRainbowGradient(backgroundSampleUv(cardUV, vec2f(4), bg * 1.5));\r
            let main = vmaxMainRadial(cardUV);\r
            front = mix(rainbow, colorBurnBlend(main.rgb, rainbow), main.a);\r
            radial = vmaxBeforeRadial(cardUV);\r
            let layerSize = vec2f(4, 8);\r
            let tile = fract(backgroundSampleUv(cardUV, layerSize, 0.5 + (0.5 - bg) * 3.0));\r
            let t = cssLinearGradientT(tile, -30.0, cardSize * layerSize);\r
            after = sunpillar(t, true) * (0.75 - pfc * 0.5);\r
        } else {\r
            let alpha = radialAlpha(cardUV, bg);\r
            front = shineLayer(cardUV, bg, alpha, false);\r
            after = shineLayer(cardUV, bg, alpha, true);\r
            if (isV) {\r
                glare = vec4f(applyFilter(shinyVGlare(cardUV).rgb, 0.88, 2.25, 0.7), pfc * 0.75);\r
            } else {\r
                glare = vec4f(applyFilter(shinyRareGlare(cardUV).rgb, 1.2, 1.0, 0.7), pfc);\r
            }\r
        }\r
        let opacity = uniforms.opacity * cardMask;\r
\r
        // Reconstruct the browser's flat artwork grid before projecting it.\r
        let size = floor(cardSize * uniforms.resolution.y / uniforms.dpr + 0.5) * uniforms.dpr;\r
        let pixel = paintedUv(cardUV) * size - 0.5;\r
        let origin = floor(pixel) + 0.5;\r
        let f = fract(pixel);\r
        let footprint = vec2f(textureDimensions(cardTexture)) / size;\r
        let lod = max(0.0, log2(max(footprint.x, footprint.y)) - 0.4);\r
        // background-size: 33% auto, centered.\r
        let illusion = vec2f(textureDimensions(illusionTexture));\r
        let fallbackSize = 0.33 * size.x * illusion / (illusion.x * size);\r
        let fallbackRatio = illusion / (size * fallbackSize);\r
        let fallbackLod = max(0.0, log2(max(fallbackRatio.x, fallbackRatio.y)));\r
        // Repeating glitter uses fractional CSS dimensions.\r
        let layoutSize = cardSize * uniforms.resolution.y;\r
        card = vec4f(0);\r
        for (var i = 0u; i < 4u; i++) {\r
            let corner = vec2f(f32(i & 1u), f32(i >> 1u));\r
            let weight = mix(1.0 - f, f, corner);\r
            let pos = (origin + corner) / size;\r
            let mask = select(1.0, paintCover(maskTexture, pos, size, 0.3).a, uniforms.hasMask > 0.5);\r
            var foil: vec4f;\r
            if (uniforms.hasMask > 0.5) {\r
                foil = blendedFoil(foilTexture, pos);\r
            } else {\r
                let tile = (pos - 0.5) / fallbackSize + 0.5;\r
                foil = textureSampleLevel(illusionTexture, repeatSampler, tile, fallbackLod);\r
            }\r
            let art = textureSampleLevel(cardTexture, linearSampler, pos, lod);\r
            var reflected: vec3f;\r
            var shine: vec3f;\r
            var coverage = mask;\r
            if (isVmax) {\r
                glare = vmaxGlareGroup(pos, glareMask(maskTexture, pos));\r
                reflected = overlayBlend(art.rgb, glare.rgb);\r
                shine = vmaxShine((origin + corner) / layoutSize, front, radial, foil, after);\r
            } else {\r
                reflected = select(art.rgb * glare.rgb, min(art.rgb, glare.rgb), isV);\r
                coverage *= select(artworkClip(pos), 1.0, isV);\r
                if (uniforms.hasMask < 0.5 && !isV) {\r
                    // Unmasked Shiny Rare uses difference for ::after.\r
                    let base = exclusionBlend(front, foil.rgb);\r
                    let upper = applyFilter(exclusionBlend(after, foil.rgb), pfc * 0.4 + 0.5, 1.4, 1.2);\r
                    let group = abs(base - upper);\r
                    let highlighted = mix(group, min(2.0 * group, vec3f(1)), glow);\r
                    shine = applyFilter(highlighted, pfc * 0.3 + 0.35, 2.0, 1.5);\r
                } else {\r
                    shine = combinedShine(front, after, foil, pfc, mask, glow);\r
                }\r
            }\r
            let lit = mix(art.rgb, reflected, glare.a * opacity);\r
            let rgb = mix(lit, colorDodgeBlend(lit, shine), coverage * opacity);\r
            card += weight.x * weight.y * vec4f(rgb, art.a);\r
        }\r
    }\r
    let finalCard = vec4f(card.rgb, card.a * cardMask);\r
    return compositeCard(finalCard, box.xy, box.zw);\r
}\r
`,mn={id:"glare",shaderCode:Jr},bn={id:"reverse-holo",shaderCode:rn},xn={id:"amazing-rare",shaderCode:nn},yn={id:"galaxy-cosmos-holo",shaderCode:Qr,auxiliaryTextureUrls:["img/cosmos-bottom.png","img/cosmos-middle-trans.png","img/cosmos-top-trans.png"]},wn={id:"holofoil-rare",shaderCode:en},Sn={id:"radiant-holo",auxiliaryTextureUrls:["img/glitter.png","img/trainerbg.png"],shaderCode:tn},kn={id:"rainbow-rare",shaderCode:an},Cn={id:"secret-rare",shaderCode:ln},zn={id:"trainer-gallery-holo",shaderCode:on},Ln={id:"trainer-gallery-v",shaderCode:$+He+sn,auxiliaryTextureUrl:"img/illusion.png"},Pn={id:"trainer-gallery-v-max",shaderCode:cn},Tn={id:"trainer-holo",shaderCode:$+dn,auxiliaryTextureUrl:"img/trainerbg.png"},Fn={id:"pokemon-v",shaderCode:pn,auxiliaryTextureUrl:"img/grain.webp"},Ge={id:"pokemon-v-full-art",shaderCode:$+He+vn,auxiliaryTextureUrl:"img/illusion.png"},Bn={id:"v-star",shaderCode:$+un,auxiliaryTextureUrl:"img/ancient.png"},Un={id:"v-max-alt",shaderCode:fn},_n={id:"v-max",shaderCode:gn,auxiliaryTextureUrl:"img/vmaxbg.jpg"},An={id:"shiny-vault",shaderCode:$+hn,auxiliaryTextureUrls:["img/glitter.png","img/illusion.png"]},Mn={"Reverse Holo non-rares":bn,"Holofoil Rare":wn,"Trainer Gallery (V)":Ln,"Trainer Gallery (VMax)":Pn,"Trainer Holo":Tn,"Holofoil Amazing Rare":xn,"Galaxy/Cosmos Holofoil":yn,"Trainer Gallery Holofoil":zn,"Radiant Holofoil":Sn,"Rainbow Rare":kn,"Secret Rare (Gold)":Cn,"Pokemon V":Fn,"Pokemon V (Alternate Art)":Ge,"Pokemon V (Full Art)":Ge,VMax:_n,"VMax (Alternate/Rainbow)":Un,VStar:Bn,"Shiny Vault":An};function $e(r){return Mn[r]??mn}function Vn(r){if(r>=1)return 1;let e=r;for(let n=0;n<5;n++){const t=e*(.75+e*(e-.75));e-=(t-r)/(.75+e*(3*e-1.5))}return e*(.3+e*(2.4-1.7*e))}function En(r){const e=new Set((r.types??[]).map(n=>n.toLowerCase()));return e.has("lightning")?.7:e.has("darkness")?.8:e.has("metal")?.6:.55}function Rn(r){const e=(r.subtypes??[]).map(n=>n.toLowerCase());return r.supertype.toLowerCase()==="trainer"?2:e.some(n=>n.startsWith("stage"))?1:0}function Gn(r,e){if(r==="Secret Rare (Gold)"&&e.number.match(/^[tg]g/i))return 1;if(r!=="Shiny Vault"||!e.number.toLowerCase().startsWith("sv"))return 0;const n=new Set((e.subtypes??[]).map(t=>t.toLowerCase()));return n.has("vmax")?2:n.has("v")?1:0}async function $n({canvas:r,webgpuPane:e}){if(!navigator.gpu)throw alert("WebGPU not supported on this browser."),new Error("WebGPU not supported");const n=await navigator.gpu.requestAdapter();if(!n)throw alert("No appropriate GPUAdapter found."),new Error("No appropriate GPUAdapter found");const t=await n.requestDevice(),i=r.getContext("webgpu");if(!i)throw new Error("Unable to acquire WebGPU context");let s=window.devicePixelRatio||1;const d=navigator.gpu.getPreferredCanvasFormat(),v={device:t,format:d,alphaMode:"premultiplied"};i.configure(v);const c={magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"},o=t.createSampler(c),m=t.createSampler({...c,addressModeU:"repeat",addressModeV:"repeat"}),g=Zr(t,o),y=.718,h=1.2,b=new Float32Array([-1*h,-1/y*h,0,1,1*h,-1/y*h,1,1,1*h,1/y*h,1,0,-1*h,1/y*h,0,0]),S=new Uint16Array([0,1,2,0,2,3]),C=t.createBuffer({size:b.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(C,0,b);const f=t.createBuffer({size:S.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(f,0,S);const a=t.createBuffer({size:96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=t.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:5,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:6,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:7,visibility:GPUShaderStage.FRAGMENT,texture:{}},{binding:8,visibility:GPUShaderStage.FRAGMENT,sampler:{}}]}),x=t.createPipelineLayout({bindGroupLayouts:[l]}),k=new Map;function F(p){const u=t.createShaderModule({code:qr+jr+p.shaderCode});return t.createRenderPipeline({layout:x,vertex:{module:u,entryPoint:"vertexMain",buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"float32x2"},{shaderLocation:1,offset:8,format:"float32x2"}]}]},fragment:{module:u,entryPoint:"fragmentMain",targets:[{format:d,blend:{color:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha",operation:"add"}}}]},primitive:{topology:"triangle-list"}})}function U(p){let u=k.get(p.id);return u||(u=F(p),k.set(p.id,u)),u}const M=new Map;function K(p){let u=M.get(p);return u||(u=N(L(p)).catch(w=>{throw M.delete(p),w}),M.set(p,u)),u}async function pe(p){const u=p.auxiliaryTextureUrls??[p.auxiliaryTextureUrl??"img/glitter.png"],w=[u[0]??"img/glitter.png",u[1]??"img/glitter.png",u[2]??"img/glitter.png"];return Promise.all(w.map(K))}function ve(p,u,w,T){return t.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:a}},{binding:1,resource:o},{binding:2,resource:p.createView()},{binding:3,resource:u.createView()},{binding:4,resource:w.createView()},{binding:5,resource:T[0].createView()},{binding:6,resource:T[1].createView()},{binding:7,resource:T[2].createView()},{binding:8,resource:m}]})}let D=R([255,255,255,255]),O=R([0,0,0,255]),W=R([0,0,0,0]);const ge=$e("");let he=U(ge),Z=await pe(ge),me=ve(D,O,W,Z),H=.5,X=.5,J=.5,Q=.5,ee=0,re=0,ne=0,te=0,ie=0,ae=0,be=.55,xe=0,ye=0,we=0,Se=0,ke=0;const Xe=performance.now();let Y=1,E=1,I;function Ce(){window.clearTimeout(I),H=.5,X=.5,ee=0,re=0,ie=0}function Ye(p=500){window.clearTimeout(I),I=window.setTimeout(Ce,p)}function ze(){const p=r.getBoundingClientRect(),u=Math.min(p.height*.6,p.width-48),w=u/y,T=p.left+(p.width-u)/2,P=p.top+(p.height-w)/2;return{width:u,height:w,cardLeft:T,cardTop:P}}function Le(p){window.clearTimeout(I),H=Math.min(Math.max(p.x,0),1),X=Math.min(Math.max(p.y,0),1);const u=H-.5,w=X-.5;ee=-(u*100)/3.5*(Math.PI/180),re=-(w*100)/3.5*(Math.PI/180),ie=1}r.addEventListener("pointerdown",p=>{const u=ze();(Math.abs(p.clientX-u.cardLeft-u.width/2)>u.width/2||Math.abs(p.clientY-u.cardTop-u.height/2)>u.height/2)&&(p.preventDefault(),r.blur())});function Ie(p){const u=ze(),w={x:(p.clientX-u.cardLeft)/u.width,y:(p.clientY-u.cardTop)/u.height};return Le(w),w}function Ne(){Ye()}function le(){s=window.devicePixelRatio||1;const p=r.getBoundingClientRect();Y=Math.max(1,Math.round(p.width*s)),E=Math.max(1,Math.round(p.height*s)),(r.width!==Y||r.height!==E)&&(r.width=Y,r.height=E,i.configure(v))}new ResizeObserver(le).observe(e),window.addEventListener("resize",le),le();function R(p){const u=t.createTexture({size:[1,1,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return t.queue.writeTexture({texture:u},new Uint8Array(p),{bytesPerRow:4},[1,1]),u}async function N(p,u=!1){const w=await fetch(p);if(!w.ok)throw new Error(`Unable to load texture: ${p}`);const T=await w.blob(),P=await createImageBitmap(T),_=t.createTexture({size:[P.width,P.height,1],mipLevelCount:1+Math.floor(Math.log2(Math.max(P.width,P.height))),format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});return t.queue.copyExternalImageToTexture({source:P},{texture:_},[P.width,P.height]),P.close(),g(_,u),_}let Pe=0;async function qe(p,u,w,T){const P=++Pe,_=$e(u),A=U(_),Be=j(w,"foils",u,T),q=j(w,"masks",u,T),[Ue,_e,Ae,Ze]=await Promise.all([N(p,u==="Trainer Gallery Holofoil"&&!q),Be?N(Be):Promise.resolve(R([0,0,0,255])),q?N(q):Promise.resolve(R([0,0,0,0])),pe(_)]);if(P!==Pe){Ue.destroy(),_e.destroy(),Ae.destroy();return}const Je=D,Qe=O,er=W;D=Ue,O=_e,W=Ae,he=A,Z=Ze,be=En(w);const Me=Oe(w);xe=Me.cosmosPixels.x,ye=Me.cosmosPixels.y,we=Rn(w),Se=Gn(u,w),ke=q?1:0,me=ve(D,O,W,Z),Je.destroy(),Qe.destroy(),er.destroy()}let Te=[0,0,0],oe=0,se=0,ce=0,Fe=0;function je(p,u){const w=u.match(/[\d.]+/g);w&&w.length>=3&&(Te=w.slice(0,3).map(T=>Number(T)/255)),ce!==Number(p)&&(se=oe,ce=p?1:0,Fe=performance.now())}function Ke(){const p=Math.min(1,(performance.now()-Fe)/400);oe=se+(ce-se)*Vn(p),J+=(H-J)*.15,Q+=(X-Q)*.15,ne+=(ee-ne)*.15,te+=(re-te)*.15,ae+=(ie-ae)*.15;const u=(performance.now()-Xe)/1e3,w=600*(2*s/E),T=new Float32Array([Y,E,J,Q,ne,te,u,s,w,ae,be,0,0,xe,ye,we,Se,ke,window.innerWidth,0,...Te,oe]);t.queue.writeBuffer(a,0,T);const P=t.createCommandEncoder(),_=i.getCurrentTexture().createView(),A=P.beginRenderPass({colorAttachments:[{view:_,clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}]});A.setPipeline(he),A.setBindGroup(0,me),A.setVertexBuffer(0,C),A.setIndexBuffer(f,"uint16"),A.drawIndexed(S.length),A.end(),t.queue.submit([P.finish()])}return{updateTexture:qe,setPointer:Le,handlePointerMove:Ie,handlePointerLeave:Ne,resetPointer:Ce,setFocus:je,render:Ke}}async function Dn(){rr();const r=document.createElement("a");r.className="github-link",r.href="https://github.com/jeantimex/pokemon-cards-webgpu",r.target="_blank",r.rel="noreferrer noopener",r.setAttribute("aria-label","GitHub profile for jeantimex"),r.innerHTML=`
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 2a10 10 0 0 0-3.16 19.48c.5.09.68-.22.68-.48v-1.68c-2.78.61-3.37-1.17-3.37-1.17-.46-1.18-1.11-1.49-1.11-1.49-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.66.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.83-2.34 4.68-4.57 4.93.36.31.69.92.69 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"/>
    </svg>
    <span>jeantimex</span>
  `,document.body.appendChild(r);const e=document.querySelector("#webgpu-canvas"),n=document.querySelector("#css-card"),t=document.querySelector("#css-card-image"),i=document.querySelector(".pane-css .card__front"),s=document.querySelector(".pane-css .card__rotator"),d=document.querySelector(".pane-css"),v=document.querySelector(".pane-webgpu"),o=await(await fetch(L("cards.json"))).json(),g=Pr(o,new Set),y=Ir(g,o),h=Tr({cssCard:n,cssCardImage:t,cssCardFront:i,cssCardRotator:s}),b=await $n({canvas:e,webgpuPane:v});function S(){const a=document.activeElement===e,l=a||document.activeElement===s;n.classList.toggle("active",a),b.setFocus(l,getComputedStyle(n).color)}for(const a of[s,e])a.addEventListener("focus",S),a.addEventListener("blur",S);const C=async(a,l,x=!1)=>{const k=x&&a.images.upscaled?L(a.images.upscaled):tr(a.images.large);h.updateCard(a,k,l,g.variants[l]),S(),await b.updateTexture(k,l,a,g.variants[l])};Wr({cardLibrary:g,cards:o,initialCategory:y.category,initialCardId:y.card.id,onCardChange:C,onShowCssChange:a=>{d.hidden=!a},onSelectionChange:(a,l)=>{Nr(l,a)}}),s.addEventListener("pointermove",a=>{const l=h.handlePointerMove(a);b.setPointer(l)}),s.addEventListener("pointerleave",()=>{h.handlePointerLeave(),b.handlePointerLeave()}),s.addEventListener("blur",()=>{h.handleBlur(),b.resetPointer()}),v.addEventListener("pointermove",a=>{const l=b.handlePointerMove(a);h.setPointer(l)}),v.addEventListener("pointerleave",()=>{b.handlePointerLeave(),h.handlePointerLeave()}),window.addEventListener("blur",()=>{b.resetPointer(),h.handleBlur()});function f(){d.hidden||h.tick(),b.render(),requestAnimationFrame(f)}requestAnimationFrame(f)}Dn();
