var z=globalThis,j=z.ShadowRoot&&(z.ShadyCSS===void 0||z.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V=Symbol(),dt=new WeakMap,R=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==V)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(j&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=dt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&dt.set(e,t))}return t}toString(){return this.cssText}},ut=n=>new R(typeof n=="string"?n:n+"",void 0,V),k=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((i,s,r)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[r+1],n[0]);return new R(e,n,V)},ht=(n,t)=>{if(j)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),s=z.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=e.cssText,n.appendChild(i)}},W=j?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return ut(e)})(n):n;var{is:Ft,defineProperty:Kt,getOwnPropertyDescriptor:Bt,getOwnPropertyNames:Vt,getOwnPropertySymbols:Wt,getPrototypeOf:Gt}=Object,F=globalThis,pt=F.trustedTypes,qt=pt?pt.emptyScript:"",Jt=F.reactiveElementPolyfillSupport,T=(n,t)=>n,G={toAttribute(n,t){switch(t){case Boolean:n=n?qt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ft=(n,t)=>!Ft(n,t),mt={attribute:!0,type:String,converter:G,reflect:!1,useDefault:!1,hasChanged:ft};Symbol.metadata??=Symbol("metadata"),F.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=mt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&Kt(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){let{get:s,set:r}=Bt(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:s,set(o){let l=s?.call(this);r?.call(this,o),this.requestUpdate(t,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??mt}static _$Ei(){if(this.hasOwnProperty(T("elementProperties")))return;let t=Gt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(T("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(T("properties"))){let e=this.properties,i=[...Vt(e),...Wt(e)];for(let s of i)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,s]of e)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let s=this._$Eu(e,i);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let s of i)e.unshift(W(s))}else t!==void 0&&e.push(W(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ht(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:G).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,s=i._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:G;this._$Em=s;let l=o.fromAttribute(e,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(t!==void 0){let o=this.constructor;if(s===!1&&(r=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??ft)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:o}=r,l=this[s];o!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[T("elementProperties")]=new Map,_[T("finalized")]=new Map,Jt?.({ReactiveElement:_}),(F.reactiveElementVersions??=[]).push("2.1.2");var tt=globalThis,gt=n=>n,K=tt.trustedTypes,_t=K?K.createPolicy("lit-html",{createHTML:n=>n}):void 0,xt="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,bt="?"+$,Zt=`<${bt}>`,w=document,M=()=>w.createComment(""),H=n=>n===null||typeof n!="object"&&typeof n!="function",et=Array.isArray,Yt=n=>et(n)||typeof n?.[Symbol.iterator]=="function",q=`[ 	
\f\r]`,L=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,yt=/-->/g,$t=/>/g,v=RegExp(`>|${q}(?:([^\\s"'>=/]+)(${q}*=${q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),vt=/'/g,At=/"/g,Et=/^(?:script|style|textarea|title)$/i,it=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),p=it(1),ge=it(2),_e=it(3),x=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),wt=new WeakMap,A=w.createTreeWalker(w,129);function St(n,t){if(!et(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return _t!==void 0?_t.createHTML(t):t}var Qt=(n,t)=>{let e=n.length-1,i=[],s,r=t===2?"<svg>":t===3?"<math>":"",o=L;for(let l=0;l<e;l++){let a=n[l],u,h,d=-1,g=0;for(;g<a.length&&(o.lastIndex=g,h=o.exec(a),h!==null);)g=o.lastIndex,o===L?h[1]==="!--"?o=yt:h[1]!==void 0?o=$t:h[2]!==void 0?(Et.test(h[2])&&(s=RegExp("</"+h[2],"g")),o=v):h[3]!==void 0&&(o=v):o===v?h[0]===">"?(o=s??L,d=-1):h[1]===void 0?d=-2:(d=o.lastIndex-h[2].length,u=h[1],o=h[3]===void 0?v:h[3]==='"'?At:vt):o===At||o===vt?o=v:o===yt||o===$t?o=L:(o=v,s=void 0);let y=o===v&&n[l+1].startsWith("/>")?" ":"";r+=o===L?a+Zt:d>=0?(i.push(u),a.slice(0,d)+xt+a.slice(d)+$+y):a+$+(d===-2?l:y)}return[St(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},O=class n{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,o=0,l=t.length-1,a=this.parts,[u,h]=Qt(t,e);if(this.el=n.createElement(u,i),A.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=A.nextNode())!==null&&a.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(xt)){let g=h[o++],y=s.getAttribute(d).split($),U=/([.?@])?(.*)/.exec(g);a.push({type:1,index:r,name:U[2],strings:y,ctor:U[1]==="."?Z:U[1]==="?"?Y:U[1]==="@"?Q:S}),s.removeAttribute(d)}else d.startsWith($)&&(a.push({type:6,index:r}),s.removeAttribute(d));if(Et.test(s.tagName)){let d=s.textContent.split($),g=d.length-1;if(g>0){s.textContent=K?K.emptyScript:"";for(let y=0;y<g;y++)s.append(d[y],M()),A.nextNode(),a.push({type:2,index:++r});s.append(d[g],M())}}}else if(s.nodeType===8)if(s.data===bt)a.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf($,d+1))!==-1;)a.push({type:7,index:r}),d+=$.length-1}r++}}static createElement(t,e){let i=w.createElement("template");return i.innerHTML=t,i}};function E(n,t,e=n,i){if(t===x)return t;let s=i!==void 0?e._$Co?.[i]:e._$Cl,r=H(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(n),s._$AT(n,e,i)),i!==void 0?(e._$Co??=[])[i]=s:e._$Cl=s),s!==void 0&&(t=E(n,s._$AS(n,t.values),s,i)),t}var J=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??w).importNode(e,!0);A.currentNode=s;let r=A.nextNode(),o=0,l=0,a=i[0];for(;a!==void 0;){if(o===a.index){let u;a.type===2?u=new P(r,r.nextSibling,this,t):a.type===1?u=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(u=new X(r,this,t)),this._$AV.push(u),a=i[++l]}o!==a?.index&&(r=A.nextNode(),o++)}return A.currentNode=w,s}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},P=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=E(this,t,e),H(t)?t===c||t==null||t===""?(this._$AH!==c&&this._$AR(),this._$AH=c):t!==this._$AH&&t!==x&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Yt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==c&&H(this._$AH)?this._$AA.nextSibling.data=t:this.T(w.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=O.createElement(St(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{let r=new J(s,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=wt.get(t.strings);return e===void 0&&wt.set(t.strings,e=new O(t)),e}k(t){et(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,s=0;for(let r of t)s===e.length?e.push(i=new n(this.O(M()),this.O(M()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=gt(t).nextSibling;gt(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},S=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=c,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=c}_$AI(t,e=this,i,s){let r=this.strings,o=!1;if(r===void 0)t=E(this,t,e,0),o=!H(t)||t!==this._$AH&&t!==x,o&&(this._$AH=t);else{let l=t,a,u;for(t=r[0],a=0;a<r.length-1;a++)u=E(this,l[i+a],e,a),u===x&&(u=this._$AH[a]),o||=!H(u)||u!==this._$AH[a],u===c?t=c:t!==c&&(t+=(u??"")+r[a+1]),this._$AH[a]=u}o&&!s&&this.j(t)}j(t){t===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Z=class extends S{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===c?void 0:t}},Y=class extends S{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==c)}},Q=class extends S{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=E(this,t,e,0)??c)===x)return;let i=this._$AH,s=t===c&&i!==c||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==c&&(i===c||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},X=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){E(this,t)}};var Xt=tt.litHtmlPolyfillSupport;Xt?.(O,P),(tt.litHtmlVersions??=[]).push("3.3.3");var Ct=(n,t,e)=>{let i=e?.renderBefore??t,s=i._$litPart$;if(s===void 0){let r=e?.renderBefore??null;i._$litPart$=s=new P(t.insertBefore(M(),r),r,void 0,e??{})}return s._$AI(n),s};var nt=globalThis,f=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ct(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};f._$litElement$=!0,f.finalized=!0,nt.litElementHydrateSupport?.({LitElement:f});var te=nt.litElementPolyfillSupport;te?.({LitElement:f});(nt.litElementVersions??=[]).push("4.2.2");var b=["accident","closure","other"];var ee="digitraffic",st="digitraffic",rt={accident:{icon:"mdi:car-emergency",color:"#db4437"},closure:{icon:"mdi:road-variant",color:"#ff9800"},other:{icon:"mdi:alert",color:"#f4b400"}},Rt=/kiertotie|detour/i,m=n=>typeof n=="string"&&n.trim()?n.trim():null,C=n=>{let t=typeof n=="number"?n:typeof n=="string"?parseFloat(n):NaN;return Number.isFinite(t)?t:null},kt=n=>{if(typeof n!="string")return null;let t=new Date(n);return Number.isNaN(t.getTime())?null:t};function ie(n){let t=n.category;if(typeof t=="string"&&b.includes(t))return t;if(n.icon==="mdi:car-emergency")return"accident";if(n.icon==="mdi:road-variant")return"closure";let e=Array.isArray(n.features)?n.features.map(String):[],i=String(n.type??"").toLowerCase(),s=[String(n.friendly_name??n.title??""),...e].join(" ").toLowerCase();return i.includes("accident")||s.includes("onnettomuus")?"accident":s.includes("suljettu")||s.includes("closed")?"closure":"other"}function ne(n){let t=m(n.detour);if(t)return t;let e=m(n.comment);for(let s of e?.split(`
`)??[])if(Rt.test(s))return s.trim();return(Array.isArray(n.features)?n.features.map(String):[]).find(s=>Rt.test(s))??null}function se(n){let t=n.attributes;return{entityId:n.entity_id,id:m(t.external_id)??n.entity_id,title:m(t.title)??m(t.friendly_name)??n.entity_id,category:ie(t),type:m(t.type)??"general",road:C(t.road),roadName:m(t.road_name),municipality:m(t.municipality),distanceKm:C(n.state),latitude:C(t.latitude),longitude:C(t.longitude),startTime:kt(t.start_time),endTime:kt(t.end_time),description:m(t.description),comment:m(t.comment),features:Array.isArray(t.features)?t.features.map(String).filter(Boolean):[],detour:ne(t),estimatedDuration:m(t.estimated_duration),estimatedMin:C(t.estimated_duration_min),estimatedMax:C(t.estimated_duration_max)}}function Tt(n){return Object.keys(n.states).filter(t=>t.startsWith("sensor.")).filter(t=>{let e=n.entities?.[t];if(e?.platform)return e.platform===st;let i=n.states[t].attributes;return Array.isArray(i.incidents)&&"total_in_finland"in i}).sort()}function re(n,t){let e=Object.values(n.states).filter(l=>l.entity_id.startsWith("geo_location.")&&l.attributes.source===ee);if(!t)return e;let i=n.states[t];if(!i)return[];let s=n.entities?.[t]?.device_id;if(s){let l=e.filter(a=>n.entities?.[a.entity_id]?.device_id===s);if(l.length||e.every(a=>n.entities?.[a.entity_id]?.device_id))return l}let r=Array.isArray(i.attributes.incidents)?i.attributes.incidents:[],o=new Set(r.map(l=>l?.situation_id).filter(Boolean));return o.size?e.filter(l=>o.has(l.attributes.external_id)):i.state==="0"?[]:e}function Lt(n,t){let e=t.types?.length?t.types:b;return re(n,t.entity).map(se).filter(i=>e.includes(i.category)).sort((i,s)=>(i.distanceKm??1/0)-(s.distanceKm??1/0)||i.title.localeCompare(s.title))}var oe=/\s*(liikennetiedote|ensitiedote|traffic announcement)[^.]*\.?\s*$/i,ae=/^(tie|road)\s+\d+\s*,\s*(eli\s+)?/i;function Mt(n){return n.replace(oe,"").replace(ae,"").replace(/\.\s*$/,"").trim()||n}function Ht(n,t,e){return n===null?"":t!=="fi"?e("road",{road:n}):`${n<40?"Vt":n<100?"Kt":n<1e3?"St":"Mt"} ${n}`}function D(n,t){let e=Math.max(0,Math.round(n));if(e<60)return t("unit.min",{n:e});if(e<1440){let i=Math.floor(e/60),s=e%60;return s?t("unit.h_min",{h:i,m:s}):t("unit.h",{n:i})}return t("unit.d",{n:Math.round(e/1440)})}function Ot(n,t,e=new Date){if(!n.startTime)return"";let i=(e.getTime()-n.startTime.getTime())/6e4;return i<0?t("starts_in",{duration:D(-i,t)}):t("ongoing",{duration:D(i,t)})}function Pt(n,t){if(n.estimatedDuration)return n.estimatedDuration;let{estimatedMin:e,estimatedMax:i}=n;if(e!==null&&i!==null&&i!==e)return`${D(e,t)} \u2013 ${D(i,t)}`;let s=e??i;return s!==null?D(s,t):""}function Dt(n,t){if(n===null)return"";let e=n<10?1:0;return`${n.toLocaleString(t,{maximumFractionDigits:e,minimumFractionDigits:e})} km`}function Nt(n,t){return b.map(e=>{let i=n.filter(s=>s.category===e).length;return i?i===1?t(`summary.${e}_one`):t(`summary.${e}`,{count:i}):""}).filter(Boolean).join(" \xB7 ")}var It={title:"Traffic messages",no_incidents:"No traffic disruptions",no_entity:"No Digitraffic area found. Add the Digitraffic integration first.",entity_missing:"Entity not found: {entity}",more:"+{count} more",more_info:"Details","category.accident":"Accident","category.closure":"Closure","category.other":"Other disruption","summary.accident":"{count} accidents","summary.accident_one":"1 accident","summary.closure":"{count} closures","summary.closure_one":"1 closure","summary.other":"{count} other","summary.other_one":"1 other",road:"Road {road}",ongoing:"for {duration}",starts_in:"starts in {duration}","detail.description":"Location","detail.features":"Details","detail.comment":"Comment","detail.detour":"Detour","detail.estimated":"Estimated duration","detail.start":"Started","detail.end":"Ends","detail.municipality":"Municipality","unit.min":"{n} min","unit.h":"{n} h","unit.h_min":"{h} h {m} min","unit.d":"{n} d","editor.entity":"Area (incident sensor)","editor.title":"Title (optional)","editor.types":"Show types","editor.max_rows":"Maximum rows","editor.show_map":"Show map","editor.map_height":"Map height","editor.show_home":"Show home on the map","editor.language":"Language","editor.language.auto":"Same as Home Assistant","editor.language.fi":"Suomi","editor.language.en":"English",description:"Map and list of nearby traffic disruptions from Fintraffic Digitraffic."},le={title:"Liikennetiedotteet",no_incidents:"Ei liikenneh\xE4iri\xF6it\xE4",no_entity:"Digitraffic-aluetta ei l\xF6ytynyt. Lis\xE4\xE4 ensin Digitraffic-integraatio.",entity_missing:"Entiteetti\xE4 ei l\xF6ydy: {entity}",more:"+{count} muuta",more_info:"Lis\xE4tiedot","category.accident":"Onnettomuus","category.closure":"Sulku","category.other":"Muu h\xE4iri\xF6","summary.accident":"{count} onnettomuutta","summary.accident_one":"1 onnettomuus","summary.closure":"{count} sulkua","summary.closure_one":"1 sulku","summary.other":"{count} muuta","summary.other_one":"1 muu",road:"Tie {road}",ongoing:"{duration}",starts_in:"alkaa {duration} p\xE4\xE4st\xE4","detail.description":"Sijainti","detail.features":"Tiedot","detail.comment":"Lis\xE4tieto","detail.detour":"Kiertotie","detail.estimated":"Arvioitu kesto","detail.start":"Alkoi","detail.end":"P\xE4\xE4ttyy","detail.municipality":"Kunta","unit.min":"{n} min","unit.h":"{n} h","unit.h_min":"{h} h {m} min","unit.d":"{n} vrk","editor.entity":"Alue (h\xE4iri\xF6anturi)","editor.title":"Otsikko (valinnainen)","editor.types":"N\xE4ytett\xE4v\xE4t tyypit","editor.max_rows":"Rivej\xE4 enint\xE4\xE4n","editor.show_map":"N\xE4yt\xE4 kartta","editor.map_height":"Kartan korkeus","editor.show_home":"N\xE4yt\xE4 koti kartalla","editor.language":"Kieli","editor.language.auto":"Sama kuin Home Assistantissa","editor.language.fi":"Suomi","editor.language.en":"English",description:"Kartta ja lista l\xE4hialueen liikenneh\xE4iri\xF6ist\xE4 (Fintraffic Digitraffic)."},ce={fi:le,en:It};function N(n,t){return t==="fi"||t==="en"?t:(n?.locale?.language??n?.language??navigator.language??"en").toLowerCase().startsWith("fi")?"fi":"en"}function I(n){let t=ce[n];return(e,i)=>{let s=t[e]??It[e]??e;for(let[r,o]of Object.entries(i??{}))s=s.replaceAll(`{${r}}`,String(o));return s}}var ot;function at(n=1e4){return customElements.get("ha-map")?Promise.resolve(!0):(ot??=(async()=>{try{(await window.loadCardHelpers?.())?.createCardElement({type:"map",entities:["zone.home"]})}catch{}let t=customElements.whenDefined("ha-map").then(()=>!0),e=new Promise(s=>setTimeout(()=>s(!1),n)),i=await Promise.race([t,e]);return i||(ot=void 0),i})(),ot)}var Ut=13;function zt(n,t,e,i){let s=n.leafletMap;if(s?.setView){s.setView([e,i],Math.max(s.getZoom?.()??0,Ut),{animate:!0});return}n.fitMarker?.call(n,t,{zoom:Ut})}var jt={types:[...b],max_rows:5,show_map:!0,map_height:220,show_home:!0,language:"auto"};function de(n){return[{name:"entity",selector:{entity:{filter:[{integration:st,domain:"sensor"}]}}},{name:"title",selector:{text:{}}},{name:"types",selector:{select:{multiple:!0,mode:"list",options:b.map(t=>({value:t,label:n(`category.${t}`)}))}}},{type:"grid",name:"",schema:[{name:"max_rows",selector:{number:{min:1,max:50,mode:"box"}}},{name:"language",selector:{select:{mode:"dropdown",options:["auto","fi","en"].map(t=>({value:t,label:n(`editor.language.${t}`)}))}}}]},{type:"grid",name:"",schema:[{name:"show_map",selector:{boolean:{}}},{name:"show_home",selector:{boolean:{}}}]},{name:"map_height",selector:{number:{min:100,max:600,step:10,mode:"slider",unit_of_measurement:"px"}}}]}var lt=class extends f{static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}render(){if(!this.hass||!this._config)return c;let t=I(N(this.hass,this._config.language)),e={...jt,...this._config},i=de(t).filter(s=>s.name!=="map_height"||e.show_map!==!1);return p`
      <ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${i}
        .computeLabel=${s=>t(`editor.${s.name}`)}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(t){t.stopPropagation();let e={...t.detail.value};for(let[s,r]of Object.entries(jt))JSON.stringify(e[s])===JSON.stringify(r)&&delete e[s];e.title||delete e.title;let i={...e,type:this._config?.type??"custom:digitraffic-card"};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}static{this.styles=k`
    :host {
      display: block;
    }
  `}};customElements.get("digitraffic-card-editor")||customElements.define("digitraffic-card-editor",lt);var ue="1.0.0",B={max_rows:5,show_map:!0,map_height:220,show_home:!0},ct=class extends f{constructor(){super(...arguments);this._mapReady=!1;this._showAll=!1}static{this.properties={hass:{attribute:!1},_config:{state:!0},_expanded:{state:!0},_mapReady:{state:!0},_showAll:{state:!0}}}static getConfigElement(){return document.createElement("digitraffic-card-editor")}static getStubConfig(e){let[i]=Tt(e);return i?{entity:i}:{}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.entity&&!e.entity.startsWith("sensor."))throw new Error("entity must be the Digitraffic incident sensor (sensor.*)");this._config={...e}}getCardSize(){let e=Math.min(this._incidents().length||1,this._maxRows);return 1+(this._showMap?Math.ceil(this._mapHeight/50):0)+e}getGridOptions(){return{columns:12,min_columns:6,min_rows:2}}get _maxRows(){return Math.max(1,this._config?.max_rows??B.max_rows)}get _showMap(){return this._config?.show_map??B.show_map}get _mapHeight(){return this._config?.map_height??B.map_height}get _lang(){return N(this.hass,this._config?.language)}get _t(){return I(this._lang)}_incidents(){return!this.hass||!this._config?[]:Lt(this.hass,this._config)}connectedCallback(){super.connectedCallback(),this._showMap&&!this._mapReady&&at().then(e=>this._mapReady=e)}updated(e){super.updated(e),e.has("_config")&&this._showMap&&!this._mapReady&&at().then(i=>this._mapReady=i),this._updateMap()}_mapEntities(e){let i=e.filter(r=>r.latitude!==null&&r.longitude!==null).map(r=>({entity_id:r.entityId,color:rt[r.category].color}));return(this._config?.show_home??B.show_home)&&this.hass?.states["zone.home"]?[{entity_id:"zone.home",color:"var(--primary-color)"},...i]:i}_updateMap(){let e=this.renderRoot.querySelector("ha-map");if(!e||!this.hass)return;this._mapEl=e,e.hass=this.hass;let i=this._mapEntities(this._incidents()),s=JSON.stringify(i);e.dataset.entities!==s&&(e.dataset.entities=s,e.entities=i)}_toggle(e){let i=this._expanded!==e.id;this._expanded=i?e.id:void 0,i&&this._mapEl&&e.latitude!==null&&e.longitude!==null&&zt(this._mapEl,e.entityId,e.latitude,e.longitude)}_moreInfo(e,i){e.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:i},bubbles:!0,composed:!0}))}render(){if(!this._config||!this.hass)return c;let e=this._t,{entity:i}=this._config;if(i&&!this.hass.states[i])return p`<ha-card><div class="warning">${e("entity_missing",{entity:i})}</div></ha-card>`;let s=this._incidents(),r=this._showAll?s:s.slice(0,this._maxRows),o=s.length-r.length,l=this._config.title??e("title");return p`
      <ha-card>
        <div class="header">
          <div class="title">${l}</div>
          ${s.length?p`<div class="summary">${Nt(s,e)}</div>`:c}
        </div>
        ${this._showMap&&this._mapReady?p`<ha-map
                style="height:${this._mapHeight}px"
                .autoFit=${!0}
                .fitZones=${!1}
              ></ha-map>`:c}
        ${s.length?p`<ul class="list" role="list">
                ${r.map(a=>this._renderRow(a,e))}
              </ul>`:p`<div class="empty">
                <ha-icon icon="mdi:check-circle-outline"></ha-icon>${e("no_incidents")}
              </div>`}
        ${o>0?p`<button class="more" @click=${()=>this._showAll=!0}>
                ${e("more",{count:o})}
              </button>`:c}
      </ha-card>
    `}_renderRow(e,i){let s=rt[e.category],r=this._expanded===e.id,o=[Ht(e.road,this._lang,i),Ot(e,i),Dt(e.distanceKm,this._lang)].filter(Boolean);return p`
      <li class="row ${r?"expanded":""}" style="--incident-color:${s.color}">
        <button
          class="row-main"
          aria-expanded=${r?"true":"false"}
          title=${i(`category.${e.category}`)}
          @click=${()=>this._toggle(e)}
        >
          <span class="badge"><ha-icon .icon=${s.icon}></ha-icon></span>
          <span class="text">
            <span class="row-title" title=${e.title}>${Mt(e.title)}</span>
            <span class="meta">${o.join(" \xB7 ")}</span>
          </span>
          <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
        </button>
        ${r?this._renderDetails(e,i):c}
      </li>
    `}_renderDetails(e,i){let s=this._lang==="fi"?"fi-FI":"en-GB",r=a=>a.toLocaleString(s,{dateStyle:"short",timeStyle:"short"}),o=Pt(e,i),l=(a,u)=>u?p`<dt>${a}</dt>
            <dd>${u}</dd>`:c;return p`
      <div class="details">
        <dl>
          ${l(i("detail.description"),e.description)}
          ${l(i("detail.municipality"),e.municipality)}
          ${l(i("detail.features"),e.features.length?p`<ul>
                  ${e.features.map(a=>p`<li>${a}</li>`)}
                </ul>`:null)}
          ${l(i("detail.detour"),e.detour)} ${l(i("detail.estimated"),o)}
          ${l(i("detail.start"),e.startTime?r(e.startTime):null)}
          ${l(i("detail.end"),e.endTime?r(e.endTime):null)}
          ${l(i("detail.comment"),e.comment&&e.comment!==e.detour?e.comment:null)}
        </dl>
        <button class="link" @click=${a=>this._moreInfo(a,e.entityId)}>
          ${i("more_info")}
        </button>
      </div>
    `}static{this.styles=k`
    :host {
      display: block;
    }
    ha-card {
      overflow: hidden;
      height: 100%;
    }
    .header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 4px 12px;
      padding: 12px 16px 8px;
    }
    .title {
      font-size: var(--ha-card-header-font-size, 1.25rem);
      font-weight: 500;
      color: var(--ha-card-header-color, var(--primary-text-color));
    }
    .summary {
      color: var(--secondary-text-color);
      font-size: 0.875rem;
    }
    ha-map {
      display: block;
      width: 100%;
    }
    .list {
      list-style: none;
      margin: 0;
      padding: 4px 0;
    }
    .row + .row {
      border-top: 1px solid var(--divider-color);
    }
    button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      cursor: pointer;
    }
    .row-main {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 8px 16px;
      text-align: start;
    }
    .row-main:hover,
    .row-main:focus-visible {
      background: var(--secondary-background-color);
      outline: none;
    }
    .badge {
      flex: none;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      color: var(--incident-color);
      background: color-mix(in srgb, var(--incident-color) 18%, transparent);
    }
    .text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }
    .row-title {
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    .expanded .row-title {
      display: block;
    }
    .meta {
      color: var(--secondary-text-color);
      font-size: 0.875rem;
    }
    .chevron {
      flex: none;
      color: var(--secondary-text-color);
      transition: transform 0.2s;
    }
    .expanded .chevron {
      transform: rotate(180deg);
    }
    .details {
      padding: 0 16px 12px 64px;
      font-size: 0.875rem;
    }
    dl {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: 4px 12px;
      margin: 0;
    }
    dt {
      color: var(--secondary-text-color);
    }
    dd {
      margin: 0;
      overflow-wrap: anywhere;
    }
    dd.text {
      white-space: pre-line;
    }
    dd ul {
      margin: 0;
      padding-inline-start: 16px;
    }
    .link,
    .more {
      color: var(--primary-color);
      font-weight: 500;
      padding: 8px 0 0;
    }
    .more {
      display: block;
      width: 100%;
      padding: 8px 16px 12px;
      text-align: center;
    }
    .empty,
    .warning {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px 16px;
      color: var(--secondary-text-color);
    }
    .empty ha-icon {
      color: var(--success-color, #43a047);
    }
    .warning {
      color: var(--error-color);
      padding-top: 16px;
    }
    @media (max-width: 450px) {
      .details {
        padding-inline-start: 16px;
      }
    }
  `}};customElements.get("digitraffic-card")||customElements.define("digitraffic-card",ct);window.customCards=window.customCards??[];window.customCards.some(n=>n.type==="digitraffic-card")||window.customCards.push({type:"digitraffic-card",name:"Digitraffic",description:I(N(void 0))("description"),preview:!0,documentationURL:"https://github.com/PilcQ/ha-digitraffic-card"});console.info(`%c DIGITRAFFIC-CARD %c ${ue} `,"color:#fff;background:#db4437;font-weight:700","color:#db4437;background:#fff;font-weight:700");export{ue as CARD_VERSION,B as DEFAULTS,ct as DigitrafficCard};
