var G=globalThis,q=G.ShadowRoot&&(G.ShadyCSS===void 0||G.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,lt=Symbol(),St=new WeakMap,N=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==lt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(q&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=St.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&St.set(t,e))}return e}toString(){return this.cssText}},Ct=r=>new N(typeof r=="string"?r:r+"",void 0,lt),S=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((i,n,s)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+r[s+1],r[0]);return new N(t,r,lt)},Tt=(r,e)=>{if(q)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),n=G.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=t.cssText,r.appendChild(i)}},ct=q?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return Ct(t)})(r):r;var{is:ye,defineProperty:be,getOwnPropertyDescriptor:ve,getOwnPropertyNames:xe,getOwnPropertySymbols:$e,getPrototypeOf:we}=Object,X=globalThis,zt=X.trustedTypes,Ae=zt?zt.emptyScript:"",ke=X.reactiveElementPolyfillSupport,U=(r,e)=>r,dt={toAttribute(r,e){switch(e){case Boolean:r=r?Ae:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},Rt=(r,e)=>!ye(r,e),Lt={attribute:!0,type:String,converter:dt,reflect:!1,useDefault:!1,hasChanged:Rt};Symbol.metadata??=Symbol("metadata"),X.litPropertyMetadata??=new WeakMap;var $=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Lt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(e,i,t);n!==void 0&&be(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){let{get:n,set:s}=ve(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:n,set(o){let a=n?.call(this);s?.call(this,o),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Lt}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;let e=we(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){let t=this.properties,i=[...xe(t),...$e(t)];for(let n of i)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,n]of t)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let n=this._$Eu(t,i);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let n of i)t.unshift(ct(n))}else e!==void 0&&t.push(ct(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Tt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(n!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute!==void 0?i.converter:dt).toAttribute(t,i.type);this._$Em=e,s==null?this.removeAttribute(n):this.setAttribute(n,s),this._$Em=null}}_$AK(e,t){let i=this.constructor,n=i._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let s=i.getPropertyOptions(n),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:dt;this._$Em=n;let a=o.fromAttribute(t,s.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(e,t,i,n=!1,s){if(e!==void 0){let o=this.constructor;if(n===!1&&(s=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??Rt)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:s},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),s!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,s]of this._$Ep)this[n]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,s]of i){let{wrapped:o}=s,a=this[n];o!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,s,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[U("elementProperties")]=new Map,$[U("finalized")]=new Map,ke?.({ReactiveElement:$}),(X.reactiveElementVersions??=[]).push("2.1.2");var ht=globalThis,It=r=>r,Z=ht.trustedTypes,Ot=Z?Z.createPolicy("lit-html",{createHTML:r=>r}):void 0,pt="$lit$",w=`lit$${Math.random().toFixed(9).slice(2)}$`,mt="?"+w,Me=`<${mt}>`,z=document,F=()=>z.createComment(""),B=r=>r===null||typeof r!="object"&&typeof r!="function",ft=Array.isArray,Kt=r=>ft(r)||typeof r?.[Symbol.iterator]=="function",ut=`[ 	
\f\r]`,K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Pt=/-->/g,Dt=/>/g,C=RegExp(`>|${ut}(?:([^\\s"'>=/]+)(${ut}*=${ut}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ht=/'/g,Nt=/"/g,Ft=/^(?:script|style|textarea|title)$/i,gt=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),_=gt(1),Bt=gt(2),ri=gt(3),A=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),Ut=new WeakMap,T=z.createTreeWalker(z,129);function jt(r,e){if(!ft(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ot!==void 0?Ot.createHTML(e):e}var Vt=(r,e)=>{let t=r.length-1,i=[],n,s=e===2?"<svg>":e===3?"<math>":"",o=K;for(let a=0;a<t;a++){let l=r[a],u,p,d=-1,m=0;for(;m<l.length&&(o.lastIndex=m,p=o.exec(l),p!==null);)m=o.lastIndex,o===K?p[1]==="!--"?o=Pt:p[1]!==void 0?o=Dt:p[2]!==void 0?(Ft.test(p[2])&&(n=RegExp("</"+p[2],"g")),o=C):p[3]!==void 0&&(o=C):o===C?p[0]===">"?(o=n??K,d=-1):p[1]===void 0?d=-2:(d=o.lastIndex-p[2].length,u=p[1],o=p[3]===void 0?C:p[3]==='"'?Nt:Ht):o===Nt||o===Ht?o=C:o===Pt||o===Dt?o=K:(o=C,n=void 0);let c=o===C&&r[a+1].startsWith("/>")?" ":"";s+=o===K?l+Me:d>=0?(i.push(u),l.slice(0,d)+pt+l.slice(d)+w+c):l+w+(d===-2?a:c)}return[jt(r,s+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},j=class r{constructor({strings:e,_$litType$:t},i){let n;this.parts=[];let s=0,o=0,a=e.length-1,l=this.parts,[u,p]=Vt(e,t);if(this.el=r.createElement(u,i),T.currentNode=this.el.content,t===2||t===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(n=T.nextNode())!==null&&l.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let d of n.getAttributeNames())if(d.endsWith(pt)){let m=p[o++],c=n.getAttribute(d).split(w),h=/([.?@])?(.*)/.exec(m);l.push({type:1,index:s,name:h[2],strings:c,ctor:h[1]==="."?Q:h[1]==="?"?tt:h[1]==="@"?et:R}),n.removeAttribute(d)}else d.startsWith(w)&&(l.push({type:6,index:s}),n.removeAttribute(d));if(Ft.test(n.tagName)){let d=n.textContent.split(w),m=d.length-1;if(m>0){n.textContent=Z?Z.emptyScript:"";for(let c=0;c<m;c++)n.append(d[c],F()),T.nextNode(),l.push({type:2,index:++s});n.append(d[m],F())}}}else if(n.nodeType===8)if(n.data===mt)l.push({type:2,index:s});else{let d=-1;for(;(d=n.data.indexOf(w,d+1))!==-1;)l.push({type:7,index:s}),d+=w.length-1}s++}}static createElement(e,t){let i=z.createElement("template");return i.innerHTML=e,i}};function L(r,e,t=r,i){if(e===A)return e;let n=i!==void 0?t._$Co?.[i]:t._$Cl,s=B(e)?void 0:e._$litDirective$;return n?.constructor!==s&&(n?._$AO?.(!1),s===void 0?n=void 0:(n=new s(r),n._$AT(r,t,i)),i!==void 0?(t._$Co??=[])[i]=n:t._$Cl=n),n!==void 0&&(e=L(r,n._$AS(r,e.values),n,i)),e}var J=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??z).importNode(t,!0);T.currentNode=n;let s=T.nextNode(),o=0,a=0,l=i[0];for(;l!==void 0;){if(o===l.index){let u;l.type===2?u=new P(s,s.nextSibling,this,e):l.type===1?u=new l.ctor(s,l.name,l.strings,this,e):l.type===6&&(u=new it(s,this,e)),this._$AV.push(u),l=i[++a]}o!==l?.index&&(s=T.nextNode(),o++)}return T.currentNode=z,n}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},P=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,n){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=L(this,e,t),B(e)?e===g||e==null||e===""?(this._$AH!==g&&this._$AR(),this._$AH=g):e!==this._$AH&&e!==A&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Kt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==g&&B(this._$AH)?this._$AA.nextSibling.data=e:this.T(z.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,n=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=j.createElement(jt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(t);else{let s=new J(n,this),o=s.u(this.options);s.p(t),this.T(o),this._$AH=s}}_$AC(e){let t=Ut.get(e.strings);return t===void 0&&Ut.set(e.strings,t=new j(e)),t}k(e){ft(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,n=0;for(let s of e)n===t.length?t.push(i=new r(this.O(F()),this.O(F()),this,this.options)):i=t[n],i._$AI(s),n++;n<t.length&&(this._$AR(i&&i._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=It(e).nextSibling;It(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,s){this.type=1,this._$AH=g,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=g}_$AI(e,t=this,i,n){let s=this.strings,o=!1;if(s===void 0)e=L(this,e,t,0),o=!B(e)||e!==this._$AH&&e!==A,o&&(this._$AH=e);else{let a=e,l,u;for(e=s[0],l=0;l<s.length-1;l++)u=L(this,a[i+l],t,l),u===A&&(u=this._$AH[l]),o||=!B(u)||u!==this._$AH[l],u===g?e=g:e!==g&&(e+=(u??"")+s[l+1]),this._$AH[l]=u}o&&!n&&this.j(e)}j(e){e===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Q=class extends R{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===g?void 0:e}},tt=class extends R{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==g)}},et=class extends R{constructor(e,t,i,n,s){super(e,t,i,n,s),this.type=5}_$AI(e,t=this){if((e=L(this,e,t,0)??g)===A)return;let i=this._$AH,n=e===g&&i!==g||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==g&&(i===g||n);n&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},it=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){L(this,e)}},Wt={M:pt,P:w,A:mt,C:1,L:Vt,R:J,D:Kt,V:L,I:P,H:R,N:tt,U:et,B:Q,F:it},Ee=ht.litHtmlPolyfillSupport;Ee?.(j,P),(ht.litHtmlVersions??=[]).push("3.3.3");var Yt=(r,e,t)=>{let i=t?.renderBefore??e,n=i._$litPart$;if(n===void 0){let s=t?.renderBefore??null;i._$litPart$=n=new P(e.insertBefore(F(),s),s,void 0,t??{})}return n._$AI(r),n};var _t=globalThis,b=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Yt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};b._$litElement$=!0,b.finalized=!0,_t.litElementHydrateSupport?.({LitElement:b});var Se=_t.litElementPolyfillSupport;Se?.({LitElement:b});(_t.litElementVersions??=[]).push("4.2.2");var I=["accident","closure","other"],Gt=["accident","fire","vehicle","animal","obstacle","weather","closure","lane_closure","roadwork","ferry","traffic_lights","special_transport","restriction","congestion","other"];var Ce="digitraffic",yt="digitraffic",bt={accident:{icon:"mdi:car-emergency",color:"#db4437"},closure:{icon:"mdi:road-variant",color:"#ff9800"},other:{icon:"mdi:alert",color:"#f4b400"}},vt={accident:"mdi:car-emergency",fire:"mdi:fire",vehicle:"mdi:car-wrench",animal:"mdi:paw",obstacle:"mdi:sign-caution",weather:"mdi:weather-snowy-rainy",closure:"mdi:boom-gate",lane_closure:"mdi:arrow-collapse-horizontal",roadwork:"mdi:traffic-cone",ferry:"mdi:ferry",traffic_lights:"mdi:traffic-light",special_transport:"mdi:truck-trailer",restriction:"mdi:car-off",congestion:"mdi:car-multiple",other:"mdi:alert-circle"};function Te(r,e){let t=r.kind;return typeof t=="string"&&Gt.includes(t)?t:e==="other"?"other":e}var qt=/kiertotie|detour/i,v=r=>typeof r=="string"&&r.trim()?r.trim():null,k=r=>{let e=typeof r=="number"?r:typeof r=="string"?parseFloat(r):NaN;return Number.isFinite(e)?e:null},Xt=r=>{if(typeof r!="string")return null;let e=new Date(r);return Number.isNaN(e.getTime())?null:e};function ze(r){let e=r.category;if(typeof e=="string"&&I.includes(e))return e;if(r.icon==="mdi:car-emergency")return"accident";if(r.icon==="mdi:road-variant")return"closure";let t=Array.isArray(r.features)?r.features.map(String):[],i=String(r.type??"").toLowerCase(),n=[String(r.friendly_name??r.title??""),...t].join(" ").toLowerCase();return i.includes("accident")||n.includes("onnettomuus")?"accident":n.includes("suljettu")||n.includes("closed")?"closure":"other"}function Le(r){let e=v(r.detour);if(e)return e;let t=v(r.comment);for(let n of t?.split(`
`)??[])if(qt.test(n))return n.trim();return(Array.isArray(r.features)?r.features.map(String):[]).find(n=>qt.test(n))??null}function Re(r){let e=r.attributes,t=ze(e);return{entityId:r.entity_id,id:v(e.external_id)??r.entity_id,title:v(e.title)??v(e.friendly_name)??r.entity_id,category:t,kind:Te(e,t),type:v(e.type)??"general",road:k(e.road),roadName:v(e.road_name),municipality:v(e.municipality),distanceKm:k(r.state),latitude:k(e.latitude),longitude:k(e.longitude),startTime:Xt(e.start_time),endTime:Xt(e.end_time),description:v(e.description),comment:v(e.comment),features:Array.isArray(e.features)?e.features.map(String).filter(Boolean):[],detour:Le(e),estimatedDuration:v(e.estimated_duration),estimatedMin:k(e.estimated_duration_min),estimatedMax:k(e.estimated_duration_max)}}function Jt(r){return Object.keys(r.states).filter(e=>e.startsWith("sensor.")).filter(e=>{let t=r.entities?.[e];if(t?.platform)return t.platform===yt;let i=r.states[e].attributes;return Array.isArray(i.incidents)&&"total_in_finland"in i}).sort()}function Ie(r,e){let t=Object.values(r.states).filter(a=>a.entity_id.startsWith("geo_location.")&&a.attributes.source===Ce);if(!e)return t;let i=r.states[e];if(!i)return[];let n=r.entities?.[e]?.device_id;if(n){let a=t.filter(l=>r.entities?.[l.entity_id]?.device_id===n);if(a.length||t.every(l=>r.entities?.[l.entity_id]?.device_id))return a}let s=Array.isArray(i.attributes.incidents)?i.attributes.incidents:[],o=new Set(s.map(a=>a?.situation_id).filter(Boolean));return o.size?t.filter(a=>o.has(a.attributes.external_id)):i.state==="0"?[]:t}function Qt(r,e){let t=e.types?.length?e.types:I;return Ie(r,e.entity).map(Re).filter(i=>t.includes(i.category)).sort((i,n)=>(i.distanceKm??1/0)-(n.distanceKm??1/0)||i.title.localeCompare(n.title))}var Oe=/\s*(liikennetiedote|ensitiedote|traffic announcement)[^.]*\.?\s*$/i,Pe=/^(tie|road)\s+\d+\s*,\s*(eli\s+)?/i;function nt(r){return r.replace(Oe,"").replace(Pe,"").replace(/\.\s*$/,"").trim()||r}function te(r,e,t){return r===null?"":e!=="fi"?t("road",{road:r}):`${r<40?"Vt":r<100?"Kt":r<1e3?"St":"Mt"} ${r}`}function V(r,e){let t=Math.max(0,Math.round(r));if(t<60)return e("unit.min",{n:t});if(t<1440){let i=Math.floor(t/60),n=t%60;return n?e("unit.h_min",{h:i,m:n}):e("unit.h",{n:i})}return e("unit.d",{n:Math.round(t/1440)})}function ee(r,e,t=new Date){if(!r.startTime)return"";let i=(t.getTime()-r.startTime.getTime())/6e4;return i<0?e("starts_in",{duration:V(-i,e)}):e("ongoing",{duration:V(i,e)})}function xt(r,e){if(r.estimatedDuration)return r.estimatedDuration;let{estimatedMin:t,estimatedMax:i}=r;if(t!==null&&i!==null&&i!==t)return`${V(t,e)} \u2013 ${V(i,e)}`;let n=t??i;return n!==null?V(n,e):""}function ie(r,e){if(r===null)return"";let t=r<10?1:0;return`${r.toLocaleString(e,{maximumFractionDigits:t,minimumFractionDigits:t})} km`}function ne(r,e){return I.map(t=>{let i=r.filter(n=>n.category===t).length;return i?i===1?e(`summary.${t}_one`):e(`summary.${t}`,{count:i}):""}).filter(Boolean).join(" \xB7 ")}function re(r,e){if(!e)return null;let t=r.states[e]?.attributes??{},i=k(t.center_latitude),n=k(t.center_longitude);return i===null||n===null?null:{latitude:i,longitude:n,radiusKm:k(t.radius_km)??0}}var De=[[59.7,19.5],[70.1,31.6]],Zt=111.32;function se(r,e){let t=e.filter(s=>s.latitude!==null&&s.longitude!==null).map(s=>[s.latitude,s.longitude]);if(r){if(r.radiusKm>0){let s=r.radiusKm/Zt,o=r.radiusKm/(Zt*Math.cos(r.latitude*Math.PI/180));t.push([r.latitude-s,r.longitude-o],[r.latitude+s,r.longitude+o])}else if(!t.length)return De}if(!t.length)return null;let i=t.map(s=>s[0]),n=t.map(s=>s[1]);return[[Math.min(...i),Math.min(...n)],[Math.max(...i),Math.max(...n)]]}var oe={title:"Traffic messages",no_incidents:"No traffic disruptions",no_entity:"No Digitraffic area found. Add the Digitraffic integration first.",entity_missing:"Entity not found: {entity}",more:"+{count} more",more_info:"Details","category.accident":"Accident","category.closure":"Closure","category.other":"Other disruption","kind.accident":"Accident","kind.fire":"Fire","kind.vehicle":"Stranded vehicle","kind.animal":"Animal on the road","kind.obstacle":"Obstacle","kind.weather":"Weather","kind.closure":"Road closed","kind.lane_closure":"Lane closed","kind.roadwork":"Roadworks","kind.ferry":"Ferry","kind.traffic_lights":"Traffic lights","kind.special_transport":"Special transport","kind.restriction":"Restriction","kind.congestion":"Congestion","kind.other":"Disruption","summary.accident":"{count} accidents","summary.accident_one":"1 accident","summary.closure":"{count} closures","summary.closure_one":"1 closure","summary.other":"{count} other","summary.other_one":"1 other",road:"Road {road}",ongoing:"for {duration}",starts_in:"starts in {duration}","detail.description":"Location","detail.features":"Details","detail.comment":"Comment","detail.detour":"Detour","detail.estimated":"Estimated duration","detail.start":"Started","detail.end":"Ends","detail.municipality":"Municipality","unit.min":"{n} min","unit.h":"{n} h","unit.h_min":"{h} h {m} min","unit.d":"{n} d","editor.entity":"Area (incident sensor)","editor.title":"Title (optional)","editor.types":"Show types","editor.max_rows":"Maximum rows","editor.show_map":"Show map","editor.map_height":"Map height","editor.show_home":"Show home on the map","editor.touch_pan":"Moving the map on a phone","editor.touch_pan.one_finger":"One finger","editor.touch_pan.two_fingers":"Two fingers","editor.touch_pan.help":"One finger: the page does not scroll when you swipe on the map. Two fingers: one finger scrolls the page.","editor.theme":"Map style","editor.theme.auto":"Same as Home Assistant","editor.theme.light":"Light","editor.theme.dark":"Dark","editor.tile_url":"Own map tiles URL (optional)","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.recenter":"Show the whole area","map.fullscreen":"Full screen","map.close":"Close","editor.language":"Language","editor.language.auto":"Same as Home Assistant","editor.language.fi":"Suomi","editor.language.en":"English",description:"Map and list of nearby traffic disruptions from Fintraffic Digitraffic."},He={title:"Liikennetiedotteet",no_incidents:"Ei liikenneh\xE4iri\xF6it\xE4",no_entity:"Digitraffic-aluetta ei l\xF6ytynyt. Lis\xE4\xE4 ensin Digitraffic-integraatio.",entity_missing:"Entiteetti\xE4 ei l\xF6ydy: {entity}",more:"+{count} muuta",more_info:"Lis\xE4tiedot","category.accident":"Onnettomuus","category.closure":"Sulku","category.other":"Muu h\xE4iri\xF6","kind.accident":"Onnettomuus","kind.fire":"Tulipalo","kind.vehicle":"Ajoneuvo tiell\xE4","kind.animal":"El\xE4in tiell\xE4","kind.obstacle":"Este tiell\xE4","kind.weather":"Keli","kind.closure":"Tie suljettu","kind.lane_closure":"Kaista suljettu","kind.roadwork":"Tiety\xF6","kind.ferry":"Lautta","kind.traffic_lights":"Liikennevalot","kind.special_transport":"Erikoiskuljetus","kind.restriction":"Rajoitus","kind.congestion":"Ruuhka","kind.other":"H\xE4iri\xF6","summary.accident":"{count} onnettomuutta","summary.accident_one":"1 onnettomuus","summary.closure":"{count} sulkua","summary.closure_one":"1 sulku","summary.other":"{count} muuta","summary.other_one":"1 muu",road:"Tie {road}",ongoing:"{duration}",starts_in:"alkaa {duration} p\xE4\xE4st\xE4","detail.description":"Sijainti","detail.features":"Tiedot","detail.comment":"Lis\xE4tieto","detail.detour":"Kiertotie","detail.estimated":"Arvioitu kesto","detail.start":"Alkoi","detail.end":"P\xE4\xE4ttyy","detail.municipality":"Kunta","unit.min":"{n} min","unit.h":"{n} h","unit.h_min":"{h} h {m} min","unit.d":"{n} vrk","editor.entity":"Alue (h\xE4iri\xF6anturi)","editor.title":"Otsikko (valinnainen)","editor.types":"N\xE4ytett\xE4v\xE4t tyypit","editor.max_rows":"Rivej\xE4 enint\xE4\xE4n","editor.show_map":"N\xE4yt\xE4 kartta","editor.map_height":"Kartan korkeus","editor.show_home":"N\xE4yt\xE4 koti kartalla","editor.touch_pan":"Kartan liikutus puhelimella","editor.touch_pan.one_finger":"Yhdell\xE4 sormella","editor.touch_pan.two_fingers":"Kahdella sormella","editor.touch_pan.help":"Yhdell\xE4 sormella: sivu ei vieri, kun pyyhk\xE4iset kartan p\xE4\xE4ll\xE4. Kahdella sormella: yksi sormi vieritt\xE4\xE4 sivua.","editor.theme":"Kartan tyyli","editor.theme.auto":"Sama kuin Home Assistantissa","editor.theme.light":"Vaalea","editor.theme.dark":"Tumma","editor.tile_url":"Oman karttapalvelimen osoite (valinnainen)","map.zoom_in":"L\xE4henn\xE4","map.zoom_out":"Loitonna","map.recenter":"N\xE4yt\xE4 koko alue","map.fullscreen":"Koko n\xE4ytt\xF6","map.close":"Sulje","editor.language":"Kieli","editor.language.auto":"Sama kuin Home Assistantissa","editor.language.fi":"Suomi","editor.language.en":"English",description:"Kartta ja lista l\xE4hialueen liikenneh\xE4iri\xF6ist\xE4 (Fintraffic Digitraffic)."},Ne={fi:He,en:oe};function W(r,e){return e==="fi"||e==="en"?e:(r?.locale?.language??r?.language??navigator.language??"en").toLowerCase().startsWith("fi")?"fi":"en"}function Y(r){let e=Ne[r];return(t,i)=>{let n=e[t]??oe[t]??t;for(let[s,o]of Object.entries(i??{}))n=n.replaceAll(`{${s}}`,String(o));return n}}var ae={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},le=r=>(...e)=>({_$litDirective$:r,values:e}),rt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:Ue}=Wt,ce=r=>r;var de=()=>document.createComment(""),D=(r,e,t)=>{let i=r._$AA.parentNode,n=e===void 0?r._$AB:e._$AA;if(t===void 0){let s=i.insertBefore(de(),n),o=i.insertBefore(de(),n);t=new Ue(s,o,r,r.options)}else{let s=t._$AB.nextSibling,o=t._$AM,a=o!==r;if(a){let l;t._$AQ?.(r),t._$AM=r,t._$AP!==void 0&&(l=r._$AU)!==o._$AU&&t._$AP(l)}if(s!==n||a){let l=t._$AA;for(;l!==s;){let u=ce(l).nextSibling;ce(i).insertBefore(l,n),l=u}}}return t},M=(r,e,t=r)=>(r._$AI(e,t),r),Ke={},ue=(r,e=Ke)=>r._$AH=e,he=r=>r._$AH,st=r=>{r._$AR(),r._$AA.remove()};var pe=(r,e,t)=>{let i=new Map;for(let n=e;n<=t;n++)i.set(r[n],n);return i},$t=le(class extends rt{constructor(r){if(super(r),r.type!==ae.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,e,t){let i;t===void 0?t=e:e!==void 0&&(i=e);let n=[],s=[],o=0;for(let a of r)n[o]=i?i(a,o):o,s[o]=t(a,o),o++;return{values:s,keys:n}}render(r,e,t){return this.dt(r,e,t).values}update(r,[e,t,i]){let n=he(r),{values:s,keys:o}=this.dt(e,t,i);if(!Array.isArray(n))return this.ut=o,s;let a=this.ut??=[],l=[],u,p,d=0,m=n.length-1,c=0,h=s.length-1;for(;d<=m&&c<=h;)if(n[d]===null)d++;else if(n[m]===null)m--;else if(a[d]===o[c])l[c]=M(n[d],s[c]),d++,c++;else if(a[m]===o[h])l[h]=M(n[m],s[h]),m--,h--;else if(a[d]===o[h])l[h]=M(n[d],s[h]),D(r,l[h+1],n[d]),d++,h--;else if(a[m]===o[c])l[c]=M(n[m],s[c]),D(r,n[d],n[m]),m--,c++;else if(u===void 0&&(u=pe(o,c,h),p=pe(a,d,m)),u.has(a[d]))if(u.has(a[m])){let f=p.get(o[c]),y=f!==void 0?n[f]:null;if(y===null){let E=D(r,n[d]);M(E,s[c]),l[c]=E}else l[c]=M(y,s[c]),D(r,n[d],y),n[f]=null;c++}else st(n[m]),m--;else st(n[d]),d++;for(;c<=h;){let f=D(r,l[h+1]);M(f,s[c]),l[c++]=f}for(;d<=m;){let f=n[d++];f!==null&&st(f)}return this.ut=o,ue(r,l),A}});function H(r,e){let t=()=>{customElements.get(r)||customElements.define(r,e)};document.querySelector("home-assistant")&&!customElements.get("home-assistant")?customElements.whenDefined("home-assistant").then(t):t()}var fe=256,Fe=3,Be=18,ge=13,je="https://tile.openstreetmap.org/{z}/{x}/{y}.png",Ve=40075016686e-3,me=24,We=400,Ye=24,wt=r=>Math.max(Fe,Math.min(Be,r)),kt=r=>fe*2**r;function O(r,e,t){let i=kt(t),n=Math.max(-85,Math.min(85,r))*Math.PI/180;return{x:(e+180)/360*i,y:(1-Math.log(Math.tan(n)+1/Math.cos(n))/Math.PI)/2*i}}function ot(r,e,t){let i=kt(t),n=Math.PI-2*Math.PI*e/i;return{lat:180/Math.PI*Math.atan(Math.sinh(n)),lon:r/i*360-180}}var Ge=(r,e)=>kt(e)/(Ve*Math.cos(r*Math.PI/180));function qe(r,e,t,i=ge){let[[n,s],[o,a]]=r,l=O(o,s,0),u=O(n,a,0),p=ot((l.x+u.x)/2,(l.y+u.y)/2,0),d=Math.max(32,e-2*me),m=Math.max(32,t-2*me),c=Math.max(u.x-l.x,1e-9),h=Math.max(u.y-l.y,1e-9),f=Math.log2(Math.min(d/c,m/h)),y=Math.floor(f*4)/4;return{lat:p.lat,lon:p.lon,z:wt(Math.min(y,i))}}function Xe(r,e,t,i){return r.replace("{z}",String(e)).replace("{x}",String(t)).replace("{y}",String(i)).replace("{s}","abc"[(t+i)%3])}var At=class extends b{constructor(){super(...arguments);this.markers=[];this.bounds=null;this.circle=null;this.dark=!1;this.full=!1;this.oneFinger=!0;this.info=null;this.labels={zoomIn:"Zoom in",zoomOut:"Zoom out",recenter:"Show the whole area",fullscreen:"Full screen",close:"Close"};this._view=null;this._size={w:0,h:0};this._boundsKey=""}static{this.properties={markers:{attribute:!1},bounds:{attribute:!1},circle:{attribute:!1},selected:{attribute:!1},tileUrl:{attribute:!1},dark:{type:Boolean},full:{type:Boolean,reflect:!0},oneFinger:{type:Boolean,reflect:!0,attribute:"one-finger"},info:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_size:{state:!0}}}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<"u"&&(this._resize=new ResizeObserver(()=>this._measure()),this._resize.observe(this))}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect()}firstUpdated(){this._measure(),this._setupInput(this.renderRoot.querySelector(".map"))}willUpdate(t){if(t.has("bounds")){let i=JSON.stringify(this.bounds);i!==this._boundsKey&&(this._boundsKey=i,this._view=null)}}_measure(){let t=this.clientWidth,i=this.clientHeight;t&&i&&(t!==this._size.w||i!==this._size.h)&&(this._size={w:t,h:i})}get _dims(){return{w:this._size.w||this.clientWidth||400,h:this._size.h||this.clientHeight||220}}get view(){if(this._view)return this._view;if(!this.bounds)return null;let{w:t,h:i}=this._dims;return qe(this.bounds,t,i)}focusOn(t,i){let n=Math.max(this.view?.z??0,ge);this._view={lat:t,lon:i,z:wt(n)}}copyViewFrom(t){this._view=t._view?{...t._view}:null,this._boundsKey=t._boundsKey}focus(t){this.renderRoot.querySelector(".map")?.focus(t)}recenter(){this._view=null}_panBy(t,i){let n=this.view;if(!n)return;let s=O(n.lat,n.lon,n.z),o=ot(s.x+t,s.y+i,n.z);this._view={lat:o.lat,lon:o.lon,z:n.z}}zoomBy(t,i,n){let s=this.view;if(!s)return;let o=wt(t>0?Math.floor(s.z)+t:Math.ceil(s.z)+t);if(o===s.z)return;let{w:a,h:l}=this._dims,u=i===void 0?0:i-a/2,p=n===void 0?0:n-l/2,d=O(s.lat,s.lon,s.z),m=ot(d.x+u,d.y+p,s.z),c=O(m.lat,m.lon,o),h=ot(c.x-u,c.y-p,o);this._view={lat:h.lat,lon:h.lon,z:o}}_setupInput(t){let i=c=>{let h=t.getBoundingClientRect();return[c.clientX-h.left,c.clientY-h.top]};t.addEventListener("wheel",c=>{let h=c.ctrlKey||c.metaKey;(h||this.full&&!c.target.closest?.(".info"))&&c.preventDefault(),h&&this.zoomBy(c.deltaY<0?1:-1,...i(c))},{passive:!1}),t.addEventListener("keydown",c=>{let f={ArrowLeft:[-64,0],ArrowRight:[64,0],ArrowUp:[0,-64],ArrowDown:[0,64]}[c.key];f?(c.preventDefault(),this._panBy(...f)):c.key==="+"||c.key==="="?this.zoomBy(1):c.key==="-"?this.zoomBy(-1):c.key==="Escape"&&this.full&&(c.stopPropagation(),this.info?this._emit("marker-clear"):this._emit("fullscreen-toggle"))});let n=c=>{c.touches.length>1&&c.cancelable&&c.preventDefault()};t.addEventListener("touchstart",n,{passive:!1}),t.addEventListener("touchmove",n,{passive:!1});let s=new Map,o=!1,a=null,l,u=null,p=c=>{try{t.setPointerCapture?.(c)}catch{}},d=()=>{let[c,h]=[...s.values()];return{d:Math.hypot(c.x-h.x,c.y-h.y),x:(c.x+h.x)/2,y:(c.y+h.y)/2}};t.addEventListener("pointerdown",c=>{let h=c.target;if(!h.closest?.(".controls, .info, .attr a")&&(s.set(c.pointerId,{x:c.clientX,y:c.clientY}),o=s.size>1,l=h.closest?.(".marker")?.dataset.id,(c.pointerType!=="touch"||this.full||this.oneFinger)&&p(c.pointerId),s.size===2)){a=d();for(let f of s.keys())p(f)}}),t.addEventListener("pointermove",c=>{let h=s.get(c.pointerId);if(!h)return;let f={x:c.clientX,y:c.clientY};if(s.size===2&&a){s.set(c.pointerId,f);let x=d();this._panBy(a.x-x.x,a.y-x.y),a.x=x.x,a.y=x.y,Math.abs(Math.log2(x.d/a.d))>=.6&&(this.zoomBy(x.d>a.d?1:-1,...i({clientX:x.x,clientY:x.y})),a.d=x.d);return}let y=f.x-h.x,E=f.y-h.y;!o&&Math.hypot(y,E)<3||(o=!0,s.set(c.pointerId,f),!(c.pointerType==="touch"&&!this.full&&!this.oneFinger)&&this._panBy(-y,-E))});let m=c=>{if(!s.delete(c.pointerId))return;if(s.size<2&&(a=null),o||c.type!=="pointerup"){u=null;return}l?this._emit("marker-select",{id:l}):this.info&&this._emit("marker-clear");let h={x:c.clientX,y:c.clientY,at:c.timeStamp};u&&h.at-u.at<We&&Math.hypot(h.x-u.x,h.y-u.y)<Ye?(this.zoomBy(1,...i(c)),u=null):u=h};t.addEventListener("pointerup",m),t.addEventListener("pointercancel",m)}_emit(t,i){this.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))}_onMarkerClick(t,i){t.detail===0&&this._emit("marker-select",{id:i.id})}render(){let t=this.view,{w:i,h:n}=this._dims,s=t?O(t.lat,t.lon,t.z):{x:0,y:0},o=(a,l)=>{let u=O(a,l,t.z);return{x:Math.round(u.x-s.x+i/2),y:Math.round(u.y-s.y+n/2)}};return _`
      <div
        class="map ${this.dark?"dark":""} ${this.tileUrl?"own-tiles":""}"
        tabindex="0"
        role="application"
      >
        <div class="tiles">${t?this._renderTiles(t,s,i,n):g}</div>
        ${t&&this.circle&&this.circle.radiusKm>0?this._renderCircle(this.circle,o,t.z):g}
        <div class="markers">
          ${t?$t(this.markers,a=>a.id,a=>{let l=o(a.latitude,a.longitude);return _`<button
                      class="marker ${a.home?"home":""} ${a.id===this.selected?"selected":""}"
                      style="transform:translate(${l.x}px,${l.y}px);--marker-color:${a.color}"
                      data-id=${a.id}
                      title=${a.label}
                      aria-label=${a.label}
                      @click=${u=>this._onMarkerClick(u,a)}
                    >
                      <ha-icon .icon=${a.icon}></ha-icon>
                    </button>`}):g}
        </div>
        <div class="controls">
          <button type="button" title=${this.labels.zoomIn} @click=${()=>this.zoomBy(1)}>
            +
          </button>
          <button type="button" title=${this.labels.zoomOut} @click=${()=>this.zoomBy(-1)}>
            −
          </button>
          <button type="button" title=${this.labels.recenter} @click=${()=>this.recenter()}>
            <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
          </button>
          <button
            type="button"
            class="full-btn"
            title=${this.full?this.labels.close:this.labels.fullscreen}
            @click=${()=>this._emit("fullscreen-toggle")}
          >
            <ha-icon .icon=${this.full?"mdi:close":"mdi:fullscreen"}></ha-icon>
          </button>
        </div>
        ${this.full&&this.info?_`<div class="info" role="status">
                <div class="info-title">${this.info.title}</div>
                ${this.info.lines.map(a=>_`<div>${a}</div>`)}
              </div>`:g}
        <div class="attr">
          ©
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener"
            >OpenStreetMap</a
          >
        </div>
      </div>
    `}_renderTiles(t,i,n,s){let o=Math.round(t.z),a=fe*2**(t.z-o),l=2**o,u=this.tileUrl||je,p=[],d=Math.floor((i.x-n/2)/a),m=Math.floor((i.x+n/2)/a),c=Math.max(0,Math.floor((i.y-s/2)/a)),h=Math.min(l-1,Math.floor((i.y+s/2)/a));for(let f=d;f<=m;f++)for(let y=c;y<=h;y++){let E=(f%l+l)%l;p.push({key:`${u}/${o}/${f}/${y}`,src:Xe(u,o,E,y),x:Math.round(f*a-i.x+n/2),y:Math.round(y*a-i.y+s/2)})}return $t(p,f=>f.key,f=>_`<img
          alt=""
          draggable="false"
          decoding="async"
          referrerpolicy="strict-origin-when-cross-origin"
          src=${f.src}
          style="transform:translate(${f.x}px,${f.y}px);width:${Math.ceil(a)}px;height:${Math.ceil(a)}px"
          @error=${y=>y.target.classList.add("missing")}
        />`)}_renderCircle(t,i,n){let s=i(t.latitude,t.longitude),o=t.radiusKm*1e3*Ge(t.latitude,n);return _`<svg class="overlay">
      ${Bt`<circle class="radius" cx=${s.x} cy=${s.y} r=${o}></circle>`}
    </svg>`}static{this.styles=S`
    :host {
      display: block;
      position: relative;
    }
    :host([full]) {
      position: fixed;
      inset: 0;
      z-index: 2147483000;
    }
    .map {
      position: absolute;
      inset: 0;
      overflow: hidden;
      /* Two-finger moving: one finger scrolls the dashboard. */
      touch-action: pan-y;
      user-select: none;
      cursor: grab;
      background: #aad3df;
      outline: none;
    }
    :host([one-finger]) .map,
    :host([full]) .map {
      touch-action: none;
    }
    .map:active {
      cursor: grabbing;
    }
    .map:focus-visible {
      box-shadow: inset 0 0 0 2px var(--primary-color, #03a9f4);
    }
    .map.dark {
      background: #262b30;
    }
    .tiles,
    .markers,
    .overlay {
      position: absolute;
      inset: 0;
    }
    .tiles img {
      position: absolute;
      top: 0;
      left: 0;
      width: 256px;
      height: 256px;
      pointer-events: none;
    }
    .tiles img.missing {
      visibility: hidden;
    }
    .map.dark:not(.own-tiles) .tiles img {
      filter: invert(1) hue-rotate(180deg) brightness(0.9) contrast(0.9);
    }
    .overlay {
      width: 100%;
      height: 100%;
      pointer-events: none;
      overflow: visible;
    }
    .radius {
      fill: color-mix(in srgb, var(--primary-color, #03a9f4) 6%, transparent);
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 1.5;
      stroke-dasharray: 6 5;
    }
    .markers {
      pointer-events: none;
    }
    button {
      font: inherit;
      border: none;
      cursor: pointer;
    }
    .marker {
      position: absolute;
      top: -15px;
      left: -15px;
      width: 30px;
      height: 30px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      border: 2px solid #fff;
      background: var(--marker-color);
      color: #fff;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
      pointer-events: auto;
      --mdc-icon-size: 18px;
    }
    .marker.home {
      top: -11px;
      left: -11px;
      width: 22px;
      height: 22px;
      --mdc-icon-size: 14px;
    }
    .marker.selected {
      z-index: 1;
      outline: 3px solid var(--marker-color);
      outline-offset: 2px;
    }
    .controls {
      position: absolute;
      z-index: 2;
      top: 8px;
      right: 8px;
      display: flex;
      /* A low map puts the last buttons in a second column on the left. */
      flex-flow: column wrap-reverse;
      max-height: calc(100% - 16px);
      gap: 4px;
    }
    .controls button {
      width: 34px;
      height: 34px;
      font-size: 20px;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
      --mdc-icon-size: 20px;
    }
    :host([full]) .controls {
      top: calc(8px + env(safe-area-inset-top, 0px));
      right: calc(8px + env(safe-area-inset-right, 0px));
    }
    .info {
      position: absolute;
      z-index: 3;
      left: calc(8px + env(safe-area-inset-left, 0px));
      bottom: calc(24px + env(safe-area-inset-bottom, 0px));
      box-sizing: border-box;
      max-width: min(360px, calc(100% - 16px));
      max-height: 40%;
      overflow-y: auto;
      touch-action: pan-y;
      padding: 10px 12px;
      border-radius: 12px;
      font-size: 0.875rem;
      line-height: 1.4;
      cursor: default;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    }
    .info-title {
      font-weight: 500;
    }
    :host([full]) .attr {
      padding-bottom: calc(1px + env(safe-area-inset-bottom, 0px));
    }
    .attr {
      position: absolute;
      z-index: 2;
      right: 0;
      bottom: 0;
      padding: 1px 6px;
      font-size: 10px;
      background: rgba(255, 255, 255, 0.75);
      color: #333;
      border-top-left-radius: 6px;
    }
    .attr a {
      color: inherit;
    }
    .map.dark .attr {
      background: rgba(0, 0, 0, 0.55);
      color: #ddd;
    }
  `}};H("digitraffic-osm-map",At);var _e={types:[...I],max_rows:5,show_map:!0,map_height:220,show_home:!0,touch_pan:"one_finger",theme:"auto",language:"auto"},Ze=["map_height","touch_pan","theme","tile_url"];function Je(r){return[{name:"entity",selector:{entity:{filter:[{integration:yt,domain:"sensor"}]}}},{name:"title",selector:{text:{}}},{name:"types",selector:{select:{multiple:!0,mode:"list",options:I.map(e=>({value:e,label:r(`category.${e}`)}))}}},{type:"grid",name:"",schema:[{name:"max_rows",selector:{number:{min:1,max:50,mode:"box"}}},{name:"language",selector:{select:{mode:"dropdown",options:["auto","fi","en"].map(e=>({value:e,label:r(`editor.language.${e}`)}))}}}]},{type:"grid",name:"",schema:[{name:"show_map",selector:{boolean:{}}},{name:"show_home",selector:{boolean:{}}}]},{name:"map_height",selector:{number:{min:100,max:600,step:10,mode:"slider",unit_of_measurement:"px"}}},{name:"touch_pan",selector:{select:{mode:"dropdown",options:["one_finger","two_fingers"].map(e=>({value:e,label:r(`editor.touch_pan.${e}`)}))}}},{name:"theme",selector:{select:{mode:"dropdown",options:["auto","light","dark"].map(e=>({value:e,label:r(`editor.theme.${e}`)}))}}},{name:"tile_url",selector:{text:{type:"url"}}}]}var Mt=class extends b{static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(e){this._config=e}render(){if(!this.hass||!this._config)return g;let e=Y(W(this.hass,this._config.language)),t={..._e,...this._config},i=Je(e).filter(n=>!Ze.includes(n.name)||t.show_map!==!1);return _`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${i}
        .computeLabel=${n=>e(`editor.${n.name}`)}
        .computeHelper=${n=>n.name==="touch_pan"?e("editor.touch_pan.help"):void 0}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_valueChanged(e){e.stopPropagation();let t={...e.detail.value};for(let[n,s]of Object.entries(_e))JSON.stringify(t[n])===JSON.stringify(s)&&delete t[n];t.title||delete t.title,t.tile_url||delete t.tile_url;let i={...t,type:this._config?.type??"custom:digitraffic-card"};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}static{this.styles=S`
    :host {
      display: block;
    }
  `}};H("digitraffic-card-editor",Mt);var Qe="1.5.0",at={max_rows:5,show_map:!0,map_height:220,show_home:!0},Et=class extends b{constructor(){super(...arguments);this._showAll=!1}static{this.properties={hass:{attribute:!1},_config:{state:!0},_expanded:{state:!0},_showAll:{state:!0}}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._scrollTimer),this._closeFullMap()}updated(){this._fullMap&&(this._showMap&&this.hass?this._updateFullMap():this._closeFullMap())}static getConfigElement(){return document.createElement("digitraffic-card-editor")}static getStubConfig(t){let[i]=Jt(t);return i?{entity:i}:{}}setConfig(t){if(!t)throw new Error("Invalid configuration");if(t.entity&&!t.entity.startsWith("sensor."))throw new Error("entity must be the Digitraffic incident sensor (sensor.*)");this._config={...t}}getCardSize(){let t=Math.min(this._incidents().length||1,this._maxRows);return 1+(this._showMap?Math.ceil(this._mapHeight/50):0)+t}getGridOptions(){return{columns:12,min_columns:6,min_rows:2}}get _maxRows(){return Math.max(1,this._config?.max_rows??at.max_rows)}get _showMap(){return this._config?.show_map??at.show_map}get _mapHeight(){return this._config?.map_height??at.map_height}get _lang(){return W(this.hass,this._config?.language)}get _t(){return Y(this._lang)}_incidents(){return!this.hass||!this._config?[]:Qt(this.hass,this._config)}_markers(t){let i=this._t,n=t.filter(p=>p.latitude!==null&&p.longitude!==null).map(p=>({id:p.id,latitude:p.latitude,longitude:p.longitude,icon:vt[p.kind],color:bt[p.category].color,label:`${i(`kind.${p.kind}`)}: ${nt(p.title)}`})),s=this.hass?.states["zone.home"],o=this._config?.show_home??at.show_home,a=Number(s?.attributes.latitude),l=Number(s?.attributes.longitude);return!o||!s||!Number.isFinite(a)||!Number.isFinite(l)?n:[{id:"zone.home",latitude:a,longitude:l,icon:"mdi:home",color:"var(--primary-color, #03a9f4)",label:String(s.attributes.friendly_name??"Home"),home:!0},...n]}_darkMap(){let t=this._config?.theme??"auto";return t==="dark"?!0:t==="light"?!1:!!this.hass?.themes?.darkMode}_onMarker(t){let n=this._incidents().findIndex(s=>s.id===t.detail.id);n<0||(n>=this._maxRows&&(this._showAll=!0),this._expanded=t.detail.id,clearTimeout(this._scrollTimer),!this._fullMap&&(this._scrollTimer=setTimeout(()=>this.renderRoot.querySelector(".row.expanded")?.scrollIntoView?.({block:"nearest",behavior:"smooth"}),450)))}get _cardMap(){return this.renderRoot.querySelector("digitraffic-osm-map")}_openFullMap(){let t=this._cardMap;if(this._fullMap||!t)return;let i=document.createElement("digitraffic-osm-map");i.full=!0,i.copyViewFrom(t),i.addEventListener("marker-select",n=>this._onMarker(n)),i.addEventListener("marker-clear",()=>this._expanded=void 0),i.addEventListener("fullscreen-toggle",()=>this._closeFullMap()),this._fullMap=i,this._updateFullMap(),document.body.appendChild(i),i.updateComplete.then(()=>i.focus())}_closeFullMap(){this._fullMap&&(this._fullMap.remove(),this._fullMap=void 0,this._cardMap?.focus({preventScroll:!0}))}_updateFullMap(){let t=this._incidents(),i=t.find(n=>n.id===this._expanded);Object.assign(this._fullMap,this._mapProps(t,this._t),{info:i?this._mapInfo(i,this._t):null})}_mapInfo(t,i){let n=(s,o)=>o&&`${i(s)}: ${o}`;return{title:nt(t.title),lines:[this._meta(t,i),t.description,n("detail.estimated",xt(t,i)),n("detail.detour",t.detour)].filter(s=>!!s)}}_toggle(t){let i=this._expanded!==t.id;this._expanded=i?t.id:void 0;let n=this._cardMap;i&&n&&t.latitude!==null&&t.longitude!==null&&n.focusOn(t.latitude,t.longitude)}_moreInfo(t,i){t.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:i},bubbles:!0,composed:!0}))}render(){if(!this._config||!this.hass)return g;let t=this._t,{entity:i}=this._config;if(i&&!this.hass.states[i])return _`<ha-card><div class="warning">${t("entity_missing",{entity:i})}</div></ha-card>`;let n=this._incidents(),s=this._showAll?n:n.slice(0,this._maxRows),o=n.length-s.length,a=this._config.title??t("title");return _`
      <ha-card>
        <div class="header">
          <div class="title">${a}</div>
          ${n.length?_`<div class="summary">${ne(n,t)}</div>`:g}
        </div>
        ${this._showMap?this._renderMap(n,t):g}
        ${n.length?_`<ul class="list" role="list">
                ${s.map(l=>this._renderRow(l,t))}
              </ul>`:_`<div class="empty">
                <ha-icon icon="mdi:check-circle-outline"></ha-icon>${t("no_incidents")}
              </div>`}
        ${o>0?_`<button class="more" @click=${()=>this._showAll=!0}>
                ${t("more",{count:o})}
              </button>`:g}
      </ha-card>
    `}_mapProps(t,i){let n=re(this.hass,this._config?.entity);return{markers:this._markers(t),bounds:se(n,t),circle:n,selected:this._expanded,tileUrl:this._config?.tile_url,dark:this._darkMap(),labels:{zoomIn:i("map.zoom_in"),zoomOut:i("map.zoom_out"),recenter:i("map.recenter"),fullscreen:i("map.fullscreen"),close:i("map.close")}}}_renderMap(t,i){let n=this._mapProps(t,i);return _`<digitraffic-osm-map
      style="height:${this._mapHeight}px"
      .markers=${n.markers}
      .bounds=${n.bounds}
      .circle=${n.circle}
      .selected=${n.selected}
      .tileUrl=${n.tileUrl}
      .dark=${n.dark}
      .labels=${n.labels}
      .oneFinger=${this._config?.touch_pan!=="two_fingers"}
      @marker-select=${this._onMarker}
      @fullscreen-toggle=${this._openFullMap}
    ></digitraffic-osm-map>`}_meta(t,i){return[i(`kind.${t.kind}`),te(t.road,this._lang,i),ee(t,i),ie(t.distanceKm,this._lang)].filter(Boolean).join(" \xB7 ")}_renderRow(t,i){let n=bt[t.category],s=this._expanded===t.id,o=i(`kind.${t.kind}`);return _`
      <li class="row ${s?"expanded":""}" style="--incident-color:${n.color}">
        <button
          class="row-main"
          aria-expanded=${s?"true":"false"}
          title=${o}
          @click=${()=>this._toggle(t)}
        >
          <span class="badge"><ha-icon .icon=${vt[t.kind]}></ha-icon></span>
          <span class="text">
            <span class="row-title" title=${t.title}>${nt(t.title)}</span>
            <span class="meta">${this._meta(t,i)}</span>
          </span>
          <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
        </button>
        ${s?this._renderDetails(t,i):g}
      </li>
    `}_renderDetails(t,i){let n=this._lang==="fi"?"fi-FI":"en-GB",s=l=>l.toLocaleString(n,{dateStyle:"short",timeStyle:"short"}),o=xt(t,i),a=(l,u)=>u?_`<dt>${l}</dt>
            <dd>${u}</dd>`:g;return _`
      <div class="details">
        <dl>
          ${a(i("detail.description"),t.description)}
          ${a(i("detail.municipality"),t.municipality)}
          ${a(i("detail.features"),t.features.length?_`<ul>
                  ${t.features.map(l=>_`<li>${l}</li>`)}
                </ul>`:null)}
          ${a(i("detail.detour"),t.detour)} ${a(i("detail.estimated"),o)}
          ${a(i("detail.start"),t.startTime?s(t.startTime):null)}
          ${a(i("detail.end"),t.endTime?s(t.endTime):null)}
          ${a(i("detail.comment"),t.comment&&t.comment!==t.detour?t.comment:null)}
        </dl>
        <button class="link" @click=${l=>this._moreInfo(l,t.entityId)}>
          ${i("more_info")}
        </button>
      </div>
    `}static{this.styles=S`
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
    digitraffic-osm-map {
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
  `}};H("digitraffic-card",Et);window.customCards=window.customCards??[];window.customCards.some(r=>r.type==="digitraffic-card")||window.customCards.push({type:"digitraffic-card",name:"Digitraffic",description:Y(W(void 0))("description"),preview:!0,documentationURL:"https://github.com/PilcQ/ha-digitraffic"});console.info(`%c DIGITRAFFIC-CARD %c ${Qe} `,"color:#fff;background:#db4437;font-weight:700","color:#db4437;background:#fff;font-weight:700");export{Qe as CARD_VERSION,at as DEFAULTS,Et as DigitrafficCard};
