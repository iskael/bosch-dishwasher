var Ee=Object.defineProperty;var Ce=(r,e,t)=>e in r?Ee(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var E=(r,e,t)=>Ce(r,typeof e!="symbol"?e+"":e,t);var U=globalThis,H=U.ShadowRoot&&(U.ShadyCSS===void 0||U.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,K=Symbol(),ae=new WeakMap,C=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==K)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(H&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=ae.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&ae.set(t,e))}return e}toString(){return this.cssText}},ne=r=>new C(typeof r=="string"?r:r+"",void 0,K),q=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((i,s,a)=>i+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+r[a+1],r[0]);return new C(t,r,K)},oe=(r,e)=>{if(H)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),s=U.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=t.cssText,r.appendChild(i)}},V=H?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return ne(t)})(r):r;var{is:Pe,defineProperty:Ne,getOwnPropertyDescriptor:Me,getOwnPropertyNames:Oe,getOwnPropertySymbols:ze,getPrototypeOf:Ie}=Object,b=globalThis,le=b.trustedTypes,Re=le?le.emptyScript:"",Te=b.reactiveElementPolyfillSupport,P=(r,e)=>r,Y={toAttribute(r,e){switch(e){case Boolean:r=r?Re:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},ce=(r,e)=>!Pe(r,e),de={attribute:!0,type:String,converter:Y,reflect:!1,useDefault:!1,hasChanged:ce};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),b.litPropertyMetadata??(b.litPropertyMetadata=new WeakMap);var m=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=de){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&Ne(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:a}=Me(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:s,set(n){let l=s?.call(this);a?.call(this,n),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??de}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let e=Ie(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let t=this.properties,i=[...Oe(t),...ze(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(V(s))}else e!==void 0&&t.push(V(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return oe(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let a=(i.converter?.toAttribute!==void 0?i.converter:Y).toAttribute(t,i.type);this._$Em=e,a==null?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let a=i.getPropertyOptions(s),n=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Y;this._$Em=s;let l=n.fromAttribute(t,a.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(e,t,i,s=!1,a){if(e!==void 0){let n=this.constructor;if(s===!1&&(a=this[e]),i??(i=n.getPropertyOptions(e)),!((i.hasChanged??ce)(a,t)||i.useDefault&&i.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:a},n){i&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,n??t??this[e]),a!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[s,a]of this._$Ep)this[s]=a;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,a]of i){let{wrapped:n}=a,l=this[s];n!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,a,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};m.elementStyles=[],m.shadowRootOptions={mode:"open"},m[P("elementProperties")]=new Map,m[P("finalized")]=new Map,Te?.({ReactiveElement:m}),(b.reactiveElementVersions??(b.reactiveElementVersions=[])).push("2.1.2");var M=globalThis,he=r=>r,B=M.trustedTypes,pe=B?B.createPolicy("lit-html",{createHTML:r=>r}):void 0,be="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,ye="?"+y,Le=`<${ye}>`,$=document,O=()=>$.createComment(""),z=r=>r===null||typeof r!="object"&&typeof r!="function",ie=Array.isArray,je=r=>ie(r)||typeof r?.[Symbol.iterator]=="function",J=`[ 	
\f\r]`,N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ue=/-->/g,fe=/>/g,v=RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_e=/'/g,me=/"/g,ve=/^(?:script|style|textarea|title)$/i,se=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),c=se(1),G=se(2),tt=se(3),x=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),ge=new WeakMap,w=$.createTreeWalker($,129);function we(r,e){if(!ie(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return pe!==void 0?pe.createHTML(e):e}var De=(r,e)=>{let t=r.length-1,i=[],s,a=e===2?"<svg>":e===3?"<math>":"",n=N;for(let l=0;l<t;l++){let o=r[l],p,u,h=-1,_=0;for(;_<o.length&&(n.lastIndex=_,u=n.exec(o),u!==null);)_=n.lastIndex,n===N?u[1]==="!--"?n=ue:u[1]!==void 0?n=fe:u[2]!==void 0?(ve.test(u[2])&&(s=RegExp("</"+u[2],"g")),n=v):u[3]!==void 0&&(n=v):n===v?u[0]===">"?(n=s??N,h=-1):u[1]===void 0?h=-2:(h=n.lastIndex-u[2].length,p=u[1],n=u[3]===void 0?v:u[3]==='"'?me:_e):n===me||n===_e?n=v:n===ue||n===fe?n=N:(n=v,s=void 0);let f=n===v&&r[l+1].startsWith("/>")?" ":"";a+=n===N?o+Le:h>=0?(i.push(p),o.slice(0,h)+be+o.slice(h)+y+f):o+y+(h===-2?l:f)}return[we(r,a+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},I=class r{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let a=0,n=0,l=e.length-1,o=this.parts,[p,u]=De(e,t);if(this.el=r.createElement(p,i),w.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(s=w.nextNode())!==null&&o.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let h of s.getAttributeNames())if(h.endsWith(be)){let _=u[n++],f=s.getAttribute(h).split(y),D=/([.?@])?(.*)/.exec(_);o.push({type:1,index:a,name:D[2],strings:f,ctor:D[1]==="."?Q:D[1]==="?"?X:D[1]==="@"?ee:A}),s.removeAttribute(h)}else h.startsWith(y)&&(o.push({type:6,index:a}),s.removeAttribute(h));if(ve.test(s.tagName)){let h=s.textContent.split(y),_=h.length-1;if(_>0){s.textContent=B?B.emptyScript:"";for(let f=0;f<_;f++)s.append(h[f],O()),w.nextNode(),o.push({type:2,index:++a});s.append(h[_],O())}}}else if(s.nodeType===8)if(s.data===ye)o.push({type:2,index:a});else{let h=-1;for(;(h=s.data.indexOf(y,h+1))!==-1;)o.push({type:7,index:a}),h+=y.length-1}a++}}static createElement(e,t){let i=$.createElement("template");return i.innerHTML=e,i}};function k(r,e,t=r,i){if(e===x)return e;let s=i!==void 0?t._$Co?.[i]:t._$Cl,a=z(e)?void 0:e._$litDirective$;return s?.constructor!==a&&(s?._$AO?.(!1),a===void 0?s=void 0:(s=new a(r),s._$AT(r,t,i)),i!==void 0?(t._$Co??(t._$Co=[]))[i]=s:t._$Cl=s),s!==void 0&&(e=k(r,s._$AS(r,e.values),s,i)),e}var Z=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??$).importNode(t,!0);w.currentNode=s;let a=w.nextNode(),n=0,l=0,o=i[0];for(;o!==void 0;){if(n===o.index){let p;o.type===2?p=new R(a,a.nextSibling,this,e):o.type===1?p=new o.ctor(a,o.name,o.strings,this,e):o.type===6&&(p=new te(a,this,e)),this._$AV.push(p),o=i[++l]}n!==o?.index&&(a=w.nextNode(),n++)}return w.currentNode=$,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},R=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=k(this,e,t),z(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==x&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):je(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&z(this._$AH)?this._$AA.nextSibling.data=e:this.T($.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=I.createElement(we(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let a=new Z(s,this),n=a.u(this.options);a.p(t),this.T(n),this._$AH=a}}_$AC(e){let t=ge.get(e.strings);return t===void 0&&ge.set(e.strings,t=new I(e)),t}k(e){ie(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let a of e)s===t.length?t.push(i=new r(this.O(O()),this.O(O()),this,this.options)):i=t[s],i._$AI(a),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=he(e).nextSibling;he(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},A=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,a){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=a,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=d}_$AI(e,t=this,i,s){let a=this.strings,n=!1;if(a===void 0)e=k(this,e,t,0),n=!z(e)||e!==this._$AH&&e!==x,n&&(this._$AH=e);else{let l=e,o,p;for(e=a[0],o=0;o<a.length-1;o++)p=k(this,l[i+o],t,o),p===x&&(p=this._$AH[o]),n||(n=!z(p)||p!==this._$AH[o]),p===d?e=d:e!==d&&(e+=(p??"")+a[o+1]),this._$AH[o]=p}n&&!s&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Q=class extends A{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},X=class extends A{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},ee=class extends A{constructor(e,t,i,s,a){super(e,t,i,s,a),this.type=5}_$AI(e,t=this){if((e=k(this,e,t,0)??d)===x)return;let i=this._$AH,s=e===d&&i!==d||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,a=e!==d&&(i===d||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},te=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){k(this,e)}};var Ue=M.litHtmlPolyfillSupport;Ue?.(I,R),(M.litHtmlVersions??(M.litHtmlVersions=[])).push("3.3.2");var $e=(r,e,t)=>{let i=t?.renderBefore??e,s=i._$litPart$;if(s===void 0){let a=t?.renderBefore??null;i._$litPart$=s=new R(e.insertBefore(O(),a),a,void 0,t??{})}return s._$AI(r),s};var T=globalThis,g=class extends m{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;let e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=$e(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};g._$litElement$=!0,g.finalized=!0,T.litElementHydrateSupport?.({LitElement:g});var He=T.litElementPolyfillSupport;He?.({LitElement:g});(T.litElementVersions??(T.litElementVersions=[])).push("4.2.2");var qe="https://fonts.googleapis.com/css2?family=Saira:wght@300;400;500;600&display=swap";function Be(){if(document.querySelector("link[data-bosch-dw-font]"))return;let r=document.createElement("link");r.rel="stylesheet",r.href=qe,r.dataset.boschDwFont="1",document.head.appendChild(r)}var S={en:{ready:"Ready",off:"Off",running:"Washing",paused:"Paused",delayed:"Waiting to start",finished:"Finished",aborting:"Cancelling",error:"Needs attention",action_required:"Needs attention",offline:"Offline",inactive:"Off",min_left:"min left",h:"h",ends_at:"Ends at {t}",starts_at:"Starts at {t}",starts_in:"in {d}",can_open:"You can open it",start_now:"Start now",start_at:"Start at {t}",cancel:"Cancel start",stop:"Stop",program:"Program",delay:"Start",now:"now",door:"Door",door_open:"Open",door_closed:"Closed",salt:"Salt",rinse:"Rinse aid",low:"Low",ok:"OK",link_local:"Local",link_cloud:"Cloud",link_offline:"Offline",details:"Details",energy:"Energy",water:"Water",expected:"expected for this program",care:"Machine care",care_in:"in {n} washes",care_now:"due now",washes:"Washes",remote:"Remote start",allowed:"Allowed",not_allowed:"Enable it on the dishwasher",link:"Connection",why_door:"Close the door to start",why_remote:"Enable remote start on the dishwasher",why_program:"Pick a program",why_offline:"The dishwasher is offline",turbo:"Speed",silence:"Silence",extra_dry:"Extra dry",half_load:"Half load",child_lock:"Child lock",power:"Power",check:"Check",pick_device:"Open the editor and pick a Bosch dishwasher."},es:{ready:"Listo",off:"Apagado",running:"Lavando",paused:"En pausa",delayed:"Esperando para iniciar",finished:"Termin\xF3",aborting:"Cancelando",error:"Requiere atenci\xF3n",action_required:"Requiere atenci\xF3n",offline:"Sin conexi\xF3n",inactive:"Apagado",min_left:"min restantes",h:"h",ends_at:"Termina a las {t}",starts_at:"Empieza a las {t}",starts_in:"en {d}",can_open:"Ya se puede abrir",start_now:"Iniciar ahora",start_at:"Iniciar a las {t}",cancel:"Cancelar inicio",stop:"Detener",program:"Programa",delay:"Inicio",now:"ahora",door:"Puerta",door_open:"Abierta",door_closed:"Cerrada",salt:"Sal",rinse:"Abrillantador",low:"Baja",ok:"OK",link_local:"Local",link_cloud:"Nube",link_offline:"Sin conexi\xF3n",details:"Detalles",energy:"Energ\xEDa",water:"Agua",expected:"previsto para este programa",care:"Cuidado de la m\xE1quina",care_in:"en {n} lavados",care_now:"toca ahora",washes:"Lavados",remote:"Inicio remoto",allowed:"Permitido",not_allowed:"Act\xEDvalo en el lavavajillas",link:"Conexi\xF3n",why_door:"Cierra la puerta para iniciar",why_remote:"Activa el inicio remoto en el lavavajillas",why_program:"Elige un programa",why_offline:"El lavavajillas est\xE1 sin conexi\xF3n",turbo:"R\xE1pido",silence:"Silencio",extra_dry:"Extra seco",half_load:"Media carga",child_lock:"Bloqueo",power:"Encendido",check:"Revisar",pick_device:"Abre el editor y elige un lavavajillas Bosch."},de:{ready:"Bereit",off:"Aus",running:"Sp\xFClt",paused:"Pausiert",delayed:"Wartet auf Start",finished:"Fertig",aborting:"Wird abgebrochen",error:"Braucht Aufmerksamkeit",action_required:"Braucht Aufmerksamkeit",offline:"Offline",inactive:"Aus",min_left:"Min. \xFCbrig",h:"Std.",ends_at:"Fertig um {t}",starts_at:"Startet um {t}",starts_in:"in {d}",can_open:"Kann ge\xF6ffnet werden",start_now:"Jetzt starten",start_at:"Starten um {t}",cancel:"Start abbrechen",stop:"Stoppen",program:"Programm",delay:"Start",now:"jetzt",door:"T\xFCr",door_open:"Offen",door_closed:"Geschlossen",salt:"Salz",rinse:"Klarsp\xFCler",low:"Niedrig",ok:"OK",link_local:"Lokal",link_cloud:"Cloud",link_offline:"Offline",details:"Details",energy:"Energie",water:"Wasser",expected:"erwartet f\xFCr dieses Programm",care:"Maschinenpflege",care_in:"in {n} Sp\xFClg\xE4ngen",care_now:"jetzt f\xE4llig",washes:"Sp\xFClg\xE4nge",remote:"Fernstart",allowed:"Erlaubt",not_allowed:"Am Geschirrsp\xFCler aktivieren",link:"Verbindung",why_door:"Zum Starten die T\xFCr schlie\xDFen",why_remote:"Fernstart am Geschirrsp\xFCler aktivieren",why_program:"Programm w\xE4hlen",why_offline:"Der Geschirrsp\xFCler ist offline",turbo:"Schnell",silence:"Leise",extra_dry:"Extra trocken",half_load:"Halbe Beladung",child_lock:"Kindersicherung",power:"Ein/Aus",check:"Pr\xFCfen",pick_device:"\xD6ffne den Editor und w\xE4hle einen Bosch-Geschirrsp\xFCler."},pt:{ready:"Pronta",off:"Desligada",running:"Lavando",paused:"Pausada",delayed:"Aguardando o in\xEDcio",finished:"Conclu\xEDdo",aborting:"Cancelando",error:"Requer aten\xE7\xE3o",action_required:"Requer aten\xE7\xE3o",offline:"Sem conex\xE3o",inactive:"Desligada",min_left:"min restantes",h:"h",ends_at:"Termina \xE0s {t}",starts_at:"Come\xE7a \xE0s {t}",starts_in:"em {d}",can_open:"J\xE1 pode abrir",start_now:"Iniciar agora",start_at:"Iniciar \xE0s {t}",cancel:"Cancelar in\xEDcio",stop:"Parar",program:"Programa",delay:"In\xEDcio",now:"agora",door:"Porta",door_open:"Aberta",door_closed:"Fechada",salt:"Sal",rinse:"Abrilhantador",low:"Baixo",ok:"OK",link_local:"Local",link_cloud:"Nuvem",link_offline:"Sem conex\xE3o",details:"Detalhes",energy:"Energia",water:"\xC1gua",expected:"previsto para este programa",care:"Cuidado da m\xE1quina",care_in:"em {n} lavagens",care_now:"agora",washes:"Lavagens",remote:"In\xEDcio remoto",allowed:"Permitido",not_allowed:"Ative na lava-lou\xE7as",link:"Conex\xE3o",why_door:"Feche a porta para iniciar",why_remote:"Ative o in\xEDcio remoto na lava-lou\xE7as",why_program:"Escolha um programa",why_offline:"A lava-lou\xE7as est\xE1 sem conex\xE3o",turbo:"R\xE1pido",silence:"Sil\xEAncio",extra_dry:"Extra seco",half_load:"Meia carga",child_lock:"Trava infantil",power:"Liga/desliga",check:"Verificar",pick_device:"Abra o editor e escolha uma lava-lou\xE7as Bosch."}},Ge={en:{auto_2:"Auto",eco_50:"Eco 50\xB0",intensiv_70:"Intensive 70\xB0",intensiv_power:"Intensive Power",kurz_60:"Speed 60\xB0",quick_45:"Quick 45\xB0",super_60:"Super 60\xB0",glas_40:"Glass 40\xB0",mixed_load:"Mixed load",night_wash:"Night wash",pre_rinse:"Pre-rinse",machine_care:"Machine care"},es:{auto_2:"Auto",eco_50:"Eco 50\xB0",intensiv_70:"Intensivo 70\xB0",intensiv_power:"Intensivo Power",kurz_60:"R\xE1pido 60\xB0",quick_45:"R\xE1pido 45\xB0",super_60:"Super 60\xB0",glas_40:"Cristal 40\xB0",mixed_load:"Carga mixta",night_wash:"Nocturno",pre_rinse:"Prelavado",machine_care:"Cuidado de la m\xE1quina"},de:{auto_2:"Auto",eco_50:"Eco 50\xB0",intensiv_70:"Intensiv 70\xB0",intensiv_power:"Intensiv Power",kurz_60:"Kurz 60\xB0",quick_45:"Schnell 45\xB0",super_60:"Super 60\xB0",glas_40:"Glas 40\xB0",mixed_load:"Gemischte Beladung",night_wash:"Nachtsp\xFClen",pre_rinse:"Vorsp\xFClen",machine_care:"Maschinenpflege"},pt:{auto_2:"Auto",eco_50:"Eco 50\xB0",intensiv_70:"Intensivo 70\xB0",intensiv_power:"Intensivo Power",kurz_60:"R\xE1pido 60\xB0",quick_45:"R\xE1pido 45\xB0",super_60:"Super 60\xB0",glas_40:"Vidros 40\xB0",mixed_load:"Carga mista",night_wash:"Noturno",pre_rinse:"Pr\xE9-lavagem",machine_care:"Cuidado da m\xE1quina"}},Fe=["en","es","de","pt"];function Ae(r){let e=(r?.locale?.language??"en").split("-")[0];return Fe.includes(e)?e:"en"}var xe={power:{domain:"switch",tk:"power"},child_lock:{domain:"switch",tk:"child_lock"},vario_speed:{domain:"switch",tk:"vario_speed_plus"},silence_on_demand:{domain:"switch",tk:"silence_on_demand"},extra_dry:{domain:"switch",tk:"extra_dry"},half_load:{domain:"switch",tk:"half_load"},active_program:{domain:"select",tk:"active_program"},selected_program:{domain:"select",tk:"selected_program"},door:{domain:"sensor",tk:"door_state"},operation_state:{domain:"sensor",tk:"operation_state"},progress:{domain:"sensor",tk:"program_progress"},finish_time:{domain:"sensor",tk:"remaining_program_time"},start_time:{domain:"sensor",tk:"start_in_relative"},salt:{domain:"binary_sensor",tk:"salt_nearly_empty"},rinse:{domain:"binary_sensor",tk:"rinse_aid_nearly_empty"},remote_start:{domain:"binary_sensor",tk:"remote_control_start_allowed"},connected:{domain:"binary_sensor",tk:"connected"},stop_program:{domain:"button",tk:"stop_program"},start_program:{domain:"button",tk:"start_program"},start_delay:{domain:"number",tk:"start_delay"},energy:{domain:"sensor",tk:"energy_forecast"},water:{domain:"sensor",tk:"water_forecast"},transport:{domain:"sensor",tk:"transport"},care_runs:{domain:"sensor",tk:"machine_care_remaining_runs"},washes:{domain:"sensor",tk:"programs_started"}},We=["aqua_stop","low_water_pressure","salt_lack","rinse_aid_lack","check_filter","drain_pump_blocked","draining_not_possible","waterheater_calcified","internal_error","machine_care_reminder","machine_care_filter_reminder","filter_cleaning_reminder"],Se=[{key:"vario_speed",icon:"mdi:flash-outline",label:"turbo"},{key:"silence_on_demand",icon:"mdi:volume-off",label:"silence"},{key:"extra_dry",icon:"mdi:heat-wave",label:"extra_dry"},{key:"half_load",icon:"mdi:circle-half-full",label:"half_load"},{key:"child_lock",icon:"mdi:lock-outline",label:"child_lock"}],Ke=[{key:"status",label:{en:"Status chips",es:"Indicadores",de:"Statusanzeigen",pt:"Indicadores"}},{key:"forecast",label:{en:"Energy / water forecast",es:"Consumo previsto",de:"Energie-/Wasserprognose",pt:"Consumo previsto"}},{key:"delay",label:{en:"Delayed start",es:"Inicio diferido",de:"Startzeitvorwahl",pt:"In\xEDcio programado"}},{key:"details",label:{en:"Details",es:"Detalles",de:"Details",pt:"Detalhes"}},{key:"power",label:{en:"Power button",es:"Bot\xF3n de encendido",de:"Ein/Aus-Taste",pt:"Bot\xE3o liga/desliga"}},...Se.map(r=>({key:r.key,label:{en:S.en[r.label],es:S.es[r.label],de:S.de[r.label],pt:S.pt[r.label]}}))],Ve=["child_lock"],Ye=["power","vario_speed","silence_on_demand","extra_dry","half_load","child_lock"];function re(r){return Array.isArray(r.hide)?new Set(r.hide):Array.isArray(r.controls)?new Set(Ye.filter(e=>!r.controls.includes(e))):new Set(Ve)}var W=88,F=2*Math.PI*W,ke=48,L=class extends g{constructor(){super(),this._open=!1,this._delayDraft=null,this._tick=0}setConfig(e){this.config={...e},this._hidden=re(this.config)}static getStubConfig(e){let t="";for(let i of Object.values(e?.entities??{}))if(i.platform==="bosch_dishwasher"&&i.device_id){t=i.device_id;break}return{type:"custom:bosch-dishwasher-card",device:t}}static getConfigElement(){return document.createElement("bosch-dishwasher-card-editor")}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:"auto",min_columns:6,max_columns:12}}connectedCallback(){super.connectedCallback(),Be(),this._timer=setInterval(()=>{this._tick++},3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._timer)}_lang(){return Ae(this.hass)}_t(e,t){let i=S[this._lang()][e]??S.en[e]??e;if(t)for(let[s,a]of Object.entries(t))i=i.replace(`{${s}}`,a);return i}_shown(e){return!this._hidden?.has(e)}_entityId(e){let t=xe[e];if(!(!t||!this.config?.device||!this.hass?.entities)){for(let i of Object.values(this.hass.entities))if(i.device_id===this.config.device&&i.entity_id?.startsWith(`${t.domain}.`)&&i.translation_key===t.tk)return i.entity_id}}_st(e){let t=this._entityId(e);return t?this.hass.states[t]:void 0}_s(e){return this._st(e)?.state??"unavailable"}_has(e){let t=this._s(e);return t!=="unavailable"&&t!=="unknown"}_call(e,t,i={}){let s=this._entityId(e);s&&this.hass.callService(s.split(".")[0],t,{entity_id:s,...i})}_problems(){return this.config?.device?Object.values(this.hass?.entities??{}).filter(e=>e.device_id===this.config.device&&e.platform==="bosch_dishwasher"&&e.entity_id?.startsWith("binary_sensor.")&&We.includes(e.translation_key)):[]}_watched(){return[...Object.keys(xe).map(e=>this._entityId(e)),...this._problems().map(e=>e.entity_id)].filter(Boolean)}shouldUpdate(e){if(e.has("config")||e.has("_open")||e.has("_delayDraft")||e.has("_tick"))return!0;if(!e.has("hass"))return!1;let t=e.get("hass");return t?this._watched().some(i=>t.states[i]!==this.hass.states[i]):!0}_program(e){if(!e||e==="unavailable"||e==="unknown")return null;let t=e.replace(/^.*_program_/,"");return Ge[this._lang()][t]??t.replace(/_/g," ").replace(/^\w/,i=>i.toUpperCase())}_clock(e){let t=this.hass?.locale?.language||void 0;return e.toLocaleTimeString(t,{hour:"2-digit",minute:"2-digit"})}_ts(e){let t=this._s(e);if(!/^\d{4}-\d{2}-\d{2}T/.test(t))return null;let i=new Date(t);return Number.isNaN(i.getTime())?null:i}_duration(e){if(e<60)return`${e} min`;let t=Math.floor(e/60),i=e%60;return i?`${t} ${this._t("h")} ${i} min`:`${t} ${this._t("h")}`}_phase(){if(this._s("connected")==="off"||this._s("transport")==="offline")return"offline";let e=this._s("operation_state").toLowerCase();return e==="run"?"running":e==="pause"?"paused":e==="delayed_start"?"delayed":e==="finished"?"finished":e==="error"||e==="action_required"||e==="aborting"?"error":e==="inactive"||this._s("power")==="off"?"off":"idle"}_startBlocker(){return this._phase()==="offline"?this._t("why_offline"):this._s("door").toLowerCase()==="open"?this._t("why_door"):this._s("remote_start")==="off"?this._t("why_remote"):this._program(this._s("selected_program"))?null:this._t("why_program")}_renderDial(e,t,i){let s=F*(1-t/100),a=[];for(let l=0;l<ke;l++){let o=l/ke*2*Math.PI-Math.PI/2,p=97,u=l%4===0?91.5:94;a.push(G`<line class="tick" x1=${100+p*Math.cos(o)} y1=${100+p*Math.sin(o)}
        x2=${100+u*Math.cos(o)} y2=${100+u*Math.sin(o)}></line>`)}let n=[-66,-56,-46,46,56,66];return c`
      <div class="dial ${e}" role="img" aria-label=${i.big+" "+(i.small??"")}>
        <div class="bezel"></div>
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <radialGradient id="bdw-water" cx="50%" cy="38%" r="70%">
              <stop offset="0%" class="w0"></stop>
              <stop offset="100%" class="w1"></stop>
            </radialGradient>
            <linearGradient id="bdw-arm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#e9eef1"></stop>
              <stop offset="55%" stop-color="#9aa6ae"></stop>
              <stop offset="100%" stop-color="#6c7881"></stop>
            </linearGradient>
            <linearGradient id="bdw-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16"></stop>
              <stop offset="45%" stop-color="#ffffff" stop-opacity="0"></stop>
            </linearGradient>
          </defs>
          <circle class="glass" cx="100" cy="100" r="80" fill="url(#bdw-water)"></circle>
          <g class="arm-wrap">
            <g class="arm">
              <g class="jets">
                ${n.map((l,o)=>G`
                  <line class="jet j${o%3}" x1=${100+l} y1="96" x2=${100+l+(l>0?-6:6)} y2="78"></line>
                  <line class="jet j${(o+1)%3}" x1=${100+l} y1="104" x2=${100+l+(l>0?6:-6)} y2="122"></line>`)}
              </g>
              <rect x="27" y="95.5" width="146" height="9" rx="4.5" fill="url(#bdw-arm)"></rect>
              ${n.map(l=>G`<circle class="nozzle" cx=${100+l} cy="100" r="1.6"></circle>`)}
              <circle cx="100" cy="100" r="11" fill="url(#bdw-arm)"></circle>
              <circle cx="100" cy="100" r="4" class="hub"></circle>
            </g>
          </g>
          <g class="steam">
            <path class="s0" d="M86 128 q-6 -10 0 -20 q6 -10 0 -20"></path>
            <path class="s1" d="M100 132 q-6 -10 0 -20 q6 -10 0 -20"></path>
            <path class="s2" d="M114 128 q-6 -10 0 -20 q6 -10 0 -20"></path>
          </g>
          <circle class="veil" cx="100" cy="100" r="80"></circle>
          <circle class="lens" cx="100" cy="100" r="44"></circle>
          <circle cx="100" cy="100" r="80" fill="url(#bdw-glass)"></circle>
          ${a}
          <circle class="track" cx="100" cy="100" r=${W}></circle>
          <circle class="ring" cx="100" cy="100" r=${W}
                  stroke-dasharray=${F} stroke-dashoffset=${s}
                  transform="rotate(-90 100 100)"></circle>
          <circle class="shimmer" cx="100" cy="100" r=${W}
                  stroke-dasharray="10 ${F}" transform="rotate(-90 100 100)"></circle>
        </svg>
        <div class="readout">
          <span class="big">${i.big}</span>
          ${i.unit?c`<span class="unit">${i.unit}</span>`:d}
          ${i.small?c`<span class="small">${i.small}</span>`:d}
        </div>
      </div>`}_centre(e){let t=Date.now();if(e==="running"||e==="paused"){let i=this._ts("finish_time"),s=i?Math.max(0,Math.round((i-t)/6e4)):null;return{big:s!==null?s>=60?`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`:`${s}`:"\u2026",unit:s!==null?s>=60?this._t("h"):"min":null,small:null,ends:i?this._t("ends_at",{t:this._clock(i)}):null}}if(e==="delayed"){let i=this._ts("start_time");return{big:i?this._clock(i):"\u2026",unit:null,small:i?this._t("starts_in",{d:this._duration(Math.max(0,Math.round((i-t)/6e4)))}):null}}return e==="finished"?{big:"\u2713",unit:null,small:this._t("can_open")}:{big:this._t(e==="idle"?"ready":e),unit:null,small:null,word:!0}}_ringProgress(e){if(e==="running"||e==="paused"){let t=parseInt(this._s("progress"),10);return Number.isNaN(t)?0:Math.min(100,Math.max(0,t))}if(e==="finished")return 100;if(e==="delayed"){let t=this._ts("start_time");if(!t)return 0;let i=Math.max(0,(t-Date.now())/6e4);return Math.min(100,i/720*100)}return 0}_chip(e,t,i,s=!1){return c`<span class="chip ${s?"warn":""}" title=${`${t}: ${i}`}>
      <ha-icon .icon=${e}></ha-icon><span class="chip-label">${t}</span><span class="chip-value">${i}</span>
    </span>`}_renderStatus(){if(!this._shown("status"))return d;let e=[],t=this._s("door").toLowerCase();if(this._has("door")&&e.push(this._chip(t==="open"?"mdi:door-open":"mdi:door-closed",this._t("door"),t==="open"?this._t("door_open"):this._t("door_closed"),t==="open")),this._has("salt")){let s=this._s("salt")==="on";e.push(this._chip("mdi:shaker-outline",this._t("salt"),s?this._t("low"):this._t("ok"),s))}if(this._has("rinse")){let s=this._s("rinse")==="on";e.push(this._chip("mdi:water-opacity",this._t("rinse"),s?this._t("low"):this._t("ok"),s))}let i=this._s("transport");(i==="local"||i==="cloud"||i==="offline")&&e.push(this._chip(i==="local"?"mdi:home-variant-outline":i==="cloud"?"mdi:cloud-outline":"mdi:cloud-off-outline",this._t("link"),this._t(`link_${i}`),i==="offline"));for(let s of this._problems()){let a=this.hass.states[s.entity_id];if(a?.state!=="on")continue;let n=(a.attributes.friendly_name??"").replace(/^.*?(Lavaplatos|Lavavajillas|Dishwasher)\s*/i,"");e.push(c`<span class="chip warn" title=${n}><ha-icon icon="mdi:alert-outline"></ha-icon><span class="chip-value">${n||this._t("check")}</span></span>`)}return c`<div class="chips">${e}</div>`}_renderForecast(){if(!this._shown("forecast"))return d;let e=[["energy","mdi:lightning-bolt-outline"],["water","mdi:water-outline"]].filter(([t])=>/^\d+(\.\d+)?$/.test(this._s(t))).map(([t,i])=>{let s=Math.round(Number(this._s(t)));return c`<div class="meter" title=${`${this._t(t)} ${s}% \u2014 ${this._t("expected")}`}>
          <ha-icon .icon=${i}></ha-icon>
          <span class="meter-track"><span class="meter-fill" style=${`width:${Math.min(100,s)}%`}></span></span>
          <span class="meter-value">${s}%</span>
        </div>`});return e.length?c`<div class="meters">${e}</div>`:d}_renderStart(e){if(!this._entityId("start_program"))return d;if(e==="delayed")return c`<button class="primary ghost" @click=${()=>this._call("stop_program","press")}>
        <ha-icon icon="mdi:close"></ha-icon>${this._t("cancel")}</button>`;let t=parseInt(this._s("start_delay"),10)||0,i=this._delayDraft??t,s=i>0?this._clock(new Date(Date.now()+i*6e4)):null,a=this._startBlocker(),n=this._shown("delay")&&this._entityId("start_delay");return c`
      ${n?c`
        <div class="delay">
          <span class="delay-label">${this._t("delay")}</span>
          <input type="range" min="0" max="720" step="30" .value=${String(i)}
                 aria-label=${this._t("delay")}
                 style=${`--fill:${i/720*100}%`}
                 @input=${l=>{this._delayDraft=Number(l.target.value)}}
                 @change=${l=>{this._call("start_delay","set_value",{value:Number(l.target.value)}),this._delayDraft=null}}>
          <span class="delay-value">${i>0?this._duration(i):this._t("now")}</span>
        </div>`:d}
      <button class="primary" ?disabled=${!!a} @click=${()=>this._call("start_program","press")}>
        <ha-icon icon="mdi:play"></ha-icon>${s?this._t("start_at",{t:s}):this._t("start_now")}
      </button>
      ${a?c`<p class="hint">${a}</p>`:d}`}_renderOptions(e){let t=Se.filter(i=>this._shown(i.key)&&this._entityId(i.key));return t.length?c`<div class="toggles">
      ${t.map(i=>{let s=this._s(i.key),a=s==="on";return c`<button class="toggle ${a?"on":""}" ?disabled=${!(s!=="unavailable")} aria-pressed=${a}
                     @click=${()=>this._call(i.key,"toggle")}>
          <ha-icon .icon=${i.icon}></ha-icon><span>${this._t(i.label)}</span></button>`})}
    </div>`:d}_renderDetails(){if(!this._shown("details"))return d;let e=[];for(let[s,a]of[["energy","mdi:lightning-bolt-outline"],["water","mdi:water-outline"]])/^\d/.test(this._s(s))&&e.push([a,this._t(s),`${Math.round(Number(this._s(s)))}%`,this._t("expected")]);let t=parseInt(this._s("care_runs"),10);Number.isNaN(t)||e.push(["mdi:wrench-clock",this._t("care"),t<=0?this._t("care_now"):this._t("care_in",{n:t}),null,t<=0]);let i=parseInt(this._s("washes"),10);if(Number.isNaN(i)||e.push(["mdi:counter",this._t("washes"),String(i)]),this._has("remote_start")){let s=this._s("remote_start")==="on";e.push(["mdi:remote",this._t("remote"),s?this._t("allowed"):this._t("not_allowed"),null,!s])}return e.length?c`
      <button class="details-toggle" aria-expanded=${this._open} @click=${()=>{this._open=!this._open}}>
        ${this._t("details")}<ha-icon icon="mdi:chevron-down" class=${this._open?"flip":""}></ha-icon>
      </button>
      <div class="details ${this._open?"open":""}" ?inert=${!this._open}>
        <div class="details-inner">
          ${e.map(([s,a,n,l,o])=>c`
            <div class="detail ${o?"warn":""}">
              <ha-icon .icon=${s}></ha-icon>
              <span class="detail-label">${a}${l?c`<small>${l}</small>`:d}</span>
              <span class="detail-value">${n}</span>
            </div>`)}
        </div>
      </div>`:d}render(){if(!this.hass||!this.config)return d;if(!this.config.device)return c`<ha-card><div class="empty"><ha-icon icon="bdw:dishwasher"></ha-icon><p>${this._t("pick_device")}</p></div></ha-card>`;let e=this.hass.devices?.[this.config.device],t=this.config.name??e?.name_by_user??e?.name??"Dishwasher",i=this._phase(),s=this._ringProgress(i),a=this._centre(i),n=this._s("active_program"),l=this._s("selected_program"),o=this._program(n)?n:l,p=this._program(o),u=i==="running"||i==="paused",h=this._st("selected_program")?.attributes?.options??[],_=this._s("power")==="on";return c`
      <ha-card>
        <div class="wrap phase-${i}">
          <header>
            <div class="titles">
              <h2>${t}</h2>
              <p class="state">${["running","paused","delayed","finished","error","offline"].includes(i)?c`<span>${this._t(i)}</span>`:d}${p&&i!=="off"?c`<span class="prog">${p}</span>`:d}</p>
            </div>
            ${this._shown("power")&&this._entityId("power")?c`
              <button class="power ${_?"on":""}" aria-pressed=${_} title=${this._t("power")}
                      @click=${()=>this._call("power","toggle")}><ha-icon icon="mdi:power"></ha-icon></button>`:d}
          </header>

          <div class="main">
            ${this._renderDial(i,s,a)}
            <div class="side">
              ${u?c`
                <div class="running-info">
                  ${a.ends?c`<p class="ends">${a.ends}</p>`:d}
                  <button class="primary ghost danger" @click=${()=>this._call("stop_program","press")}>
                    <ha-icon icon="mdi:stop"></ha-icon>${this._t("stop")}</button>
                </div>`:c`
                <label class="field">
                  <span>${this._t("program")}</span>
                  <select ?disabled=${i==="delayed"||!h.length}
                          @change=${f=>this._call("selected_program","select_option",{option:f.target.value})}>
                    ${h.map(f=>c`<option value=${f} ?selected=${f===l}>${this._program(f)}</option>`)}
                  </select>
                </label>
                ${i!=="delayed"?this._renderForecast():d}
                ${this._renderStart(i)}`}
              ${this._renderOptions(i)}
            </div>
          </div>

          ${this._renderStatus()}
          ${this._renderDetails()}
        </div>
      </ha-card>`}};E(L,"properties",{hass:{attribute:!1},config:{attribute:!1},_open:{state:!0},_delayDraft:{state:!0},_tick:{state:!0}}),E(L,"styles",q`
    :host {
      --bd-bg: #16212b;
      --bd-raised: #1c2a36;
      --bd-line: #2a3d4b;
      --bd-text: #e6eef2;
      --bd-muted: #8ba1ad;
      --bd-water: #57c7ec;
      --bd-water-deep: #1f6fb8;
      --bd-wait: #f0b24a;
      --bd-done: #6fe0b4;
      --bd-alert: #ff7a6e;
      --bd-ring: var(--bd-line);
      --bd-display: 'Saira', 'Roboto', system-ui, sans-serif;
    }
    ha-card {
      background: var(--bd-bg); color: var(--bd-text); border-radius: 22px; overflow: hidden;
      border: 1px solid #ffffff0d;
      font-family: var(--paper-font-body1_-_font-family, 'Roboto', system-ui, sans-serif);
    }
    .wrap { container-type: inline-size; padding: 18px 20px 14px; display: flex; flex-direction: column; gap: 14px; }
    .wrap.phase-running, .wrap.phase-paused { --bd-ring: var(--bd-water); }
    .wrap.phase-delayed  { --bd-ring: var(--bd-wait); }
    .wrap.phase-finished { --bd-ring: var(--bd-done); }
    .wrap.phase-error    { --bd-ring: var(--bd-alert); }

    header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
    h2 { margin: 0; font: 500 20px/1.2 var(--bd-display); letter-spacing: .2px; }
    .state { margin: 2px 0 0; color: var(--bd-muted); font-size: 13px; display: flex; flex-wrap: wrap; gap: 0 10px; }
    .phase-running .state, .phase-paused .state { color: var(--bd-water); }
    .phase-delayed .state { color: var(--bd-wait); }
    .phase-finished .state { color: var(--bd-done); }
    .phase-error .state, .phase-offline .state { color: var(--bd-alert); }
    .state .prog { color: var(--bd-muted); }
    .power {
      width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--bd-line); background: transparent;
      color: var(--bd-muted); cursor: pointer; display: grid; place-items: center; flex-shrink: 0;
      transition: color .2s, border-color .2s, box-shadow .2s;
    }
    .power.on { color: var(--bd-water); border-color: color-mix(in srgb, var(--bd-water) 55%, transparent);
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--bd-water) 12%, transparent); }

    .main { display: grid; grid-template-columns: 1fr; gap: 18px; justify-items: center; }
    @container (min-width: 540px) {
      .main { grid-template-columns: 228px 1fr; justify-items: stretch; align-items: center; gap: 26px; }
    }
    .side { width: 100%; display: flex; flex-direction: column; gap: 12px; min-width: 0; }

    /* ── dial ─────────────────────────────────────────── */
    .dial { position: relative; width: 228px; aspect-ratio: 1; }
    .bezel {
      position: absolute; inset: 0; border-radius: 50%;
      background: conic-gradient(from 210deg, #7f8b94, #e9eef1 12%, #8c99a2 24%, #d5dde2 38%, #6f7b84 52%,
                                 #eef2f4 64%, #85929b 78%, #cbd4da 90%, #7f8b94);
      -webkit-mask: radial-gradient(closest-side, transparent 96%, #000 96.5%, #000 99.5%, transparent 100%);
              mask: radial-gradient(closest-side, transparent 96%, #000 96.5%, #000 99.5%, transparent 100%);
      opacity: .75;
    }
    .dial svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .w0 { stop-color: #20313e; } .w1 { stop-color: #0f1820; }
    .running .w0, .paused .w0 { stop-color: #2c86c4; } .running .w1, .paused .w1 { stop-color: #0b2a45; }
    .finished .w0 { stop-color: #2a6b5b; } .finished .w1 { stop-color: #0d2720; }
    .delayed .w0 { stop-color: #3b3424; } .delayed .w1 { stop-color: #17140d; }
    .error .w0 { stop-color: #4a2723; } .error .w1 { stop-color: #1c0f0d; }
    .glass { transition: opacity .6s; }
    .veil { fill: #0b1218; opacity: .38; transition: opacity .6s; }
    .running .veil, .paused .veil { opacity: .05; }
    .off .veil, .offline .veil { opacity: .6; }
    .tick { stroke: #ffffff24; stroke-width: 1; }
    .lens { fill: #0c151c; fill-opacity: .93; stroke: #ffffff14; stroke-width: 1; }
    .finished .lens { fill-opacity: .7; }
    .track { fill: none; stroke: #ffffff12; stroke-width: 5; }
    .ring {
      fill: none; stroke: var(--bd-ring); stroke-width: 5; stroke-linecap: round;
      transition: stroke-dashoffset 1s cubic-bezier(.4,0,.2,1), stroke .4s;
      filter: drop-shadow(0 0 6px color-mix(in srgb, var(--bd-ring) 55%, transparent));
    }
    .shimmer { fill: none; stroke: #ffffff; stroke-width: 5; stroke-linecap: round; opacity: 0; }
    .running .shimmer { opacity: .55; animation: shimmer 4.5s linear infinite; }
    @keyframes shimmer { from { stroke-dashoffset: 0; } to { stroke-dashoffset: ${-F}; } }

    .arm-wrap { transform-origin: 100px 100px; transform: rotate(-18deg); }
    .arm { transform-origin: 100px 100px; }
    .running .arm { animation: spin 2.8s linear infinite; }
    .paused .arm { animation: spin 2.8s linear infinite; animation-play-state: paused; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .nozzle { fill: #22313b; }
    .hub { fill: #30414d; }
    .jet { stroke: #bfe9f8; stroke-width: 1.4; stroke-linecap: round; opacity: 0; }
    .running .jet { animation: jet 0.9s ease-out infinite; }
    .running .jet.j1 { animation-delay: .3s; } .running .jet.j2 { animation-delay: .6s; }
    @keyframes jet { 0% { opacity: 0; } 30% { opacity: .9; } 100% { opacity: 0; } }
    .off .arm, .offline .arm { opacity: .55; }

    .steam path { fill: none; stroke: #e6fff5; stroke-width: 2.4; stroke-linecap: round; opacity: 0; }
    .finished .steam path { animation: steam 3.2s ease-in-out infinite; }
    .finished .steam .s1 { animation-delay: 1s; } .finished .steam .s2 { animation-delay: 2s; }
    @keyframes steam { 0% { opacity: 0; transform: translateY(8px); } 40% { opacity: .55; }
                       100% { opacity: 0; transform: translateY(-18px); } }
    .finished .arm { opacity: .35; }

    .readout {
      position: absolute; inset: 29%; display: flex; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; pointer-events: none; text-shadow: 0 1px 12px #000a;
    }
    .big { font: 300 44px/1 var(--bd-display); font-variant-numeric: tabular-nums; letter-spacing: -.5px; }
    .unit { font: 400 13px/1.2 var(--bd-display); color: var(--bd-muted); margin-top: 2px; }
    .small { font-size: 11px; color: var(--bd-muted); margin-top: 5px; max-width: 86px; line-height: 1.25; }
    .idle .big, .off .big, .offline .big, .error .big { font-size: 17px; font-weight: 400; letter-spacing: .2px; }
    .delayed .big { font-size: 26px; font-weight: 400; color: var(--bd-wait); }
    .finished .big { color: var(--bd-done); font-size: 40px; }

    /* ── side ─────────────────────────────────────────── */
    .field { display: flex; flex-direction: column; gap: 5px; font-size: 12px; color: var(--bd-muted); }
    select {
      appearance: none; -webkit-appearance: none; width: 100%;
      background: var(--bd-raised) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%238ba1ad' stroke-width='1.6'/%3E%3C/svg%3E") no-repeat right 14px center;
      color: var(--bd-text); border: 1px solid var(--bd-line); border-radius: 12px;
      padding: 11px 38px 11px 14px; font: 500 15px/1.2 var(--bd-display); cursor: pointer;
    }
    select:disabled { opacity: .5; cursor: default; }
    .meters { display: flex; gap: 14px; }
    .meter { flex: 1; display: flex; align-items: center; gap: 7px; color: var(--bd-muted); font-size: 12px; }
    .meter ha-icon { --mdc-icon-size: 16px; }
    .meter-track { flex: 1; height: 4px; border-radius: 2px; background: #ffffff12; overflow: hidden; }
    .meter-fill { display: block; height: 100%; background: var(--bd-muted); border-radius: 2px; }
    .meter-value { font-variant-numeric: tabular-nums; color: var(--bd-text); min-width: 32px; text-align: right; }

    .delay { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px; font-size: 13px; }
    .delay-label { color: var(--bd-muted); }
    .delay-value { font: 500 14px/1 var(--bd-display); font-variant-numeric: tabular-nums; min-width: 64px; text-align: right; }
    input[type=range] {
      -webkit-appearance: none; appearance: none; width: 100%; height: 28px; background: transparent; cursor: pointer; margin: 0;
    }
    input[type=range]::-webkit-slider-runnable-track {
      height: 4px; border-radius: 2px;
      background: linear-gradient(90deg, var(--bd-wait) var(--fill), #ffffff1a var(--fill));
    }
    input[type=range]::-moz-range-track { height: 4px; border-radius: 2px; background: #ffffff1a; }
    input[type=range]::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--bd-wait); }
    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; margin-top: -8px;
      background: #eef2f4; border: 4px solid var(--bd-bg); box-shadow: 0 0 0 1px var(--bd-line);
    }
    input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #eef2f4; border: 3px solid var(--bd-bg); }

    button { font: inherit; }
    .primary {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%;
      padding: 13px 16px; border-radius: 14px; border: 0; cursor: pointer;
      background: var(--bd-water); color: #04202d; font: 600 15px/1 var(--bd-display); letter-spacing: .2px;
      transition: filter .15s, transform .1s;
    }
    .primary:hover:not(:disabled) { filter: brightness(1.08); }
    .primary:active:not(:disabled) { transform: scale(.99); }
    .primary:disabled { background: var(--bd-raised); color: var(--bd-muted); cursor: not-allowed; }
    .primary.ghost { background: transparent; color: var(--bd-text); border: 1px solid var(--bd-line); }
    .primary.ghost.danger { color: var(--bd-alert); border-color: color-mix(in srgb, var(--bd-alert) 40%, transparent); }
    .phase-delayed .primary.ghost { color: var(--bd-wait); border-color: color-mix(in srgb, var(--bd-wait) 45%, transparent); }
    .primary ha-icon { --mdc-icon-size: 18px; }
    .hint { margin: -4px 0 0; font-size: 12px; color: var(--bd-wait); }
    .running-info { display: flex; flex-direction: column; gap: 12px; }
    .ends { margin: 0; font: 400 22px/1.2 var(--bd-display); }

    .toggles { display: flex; flex-wrap: wrap; gap: 8px; }
    .toggle {
      display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border-radius: 999px;
      background: transparent; border: 1px solid var(--bd-line); color: var(--bd-muted); font-size: 13px; cursor: pointer;
      transition: color .15s, border-color .15s, background .15s;
    }
    .toggle ha-icon { --mdc-icon-size: 16px; }
    .toggle.on { color: var(--bd-text); background: var(--bd-raised); border-color: color-mix(in srgb, var(--bd-water) 50%, transparent); }
    .toggle.on ha-icon { color: var(--bd-water); }
    .toggle:disabled { opacity: .35; cursor: default; }

    /* ── status + details ─────────────────────────────── */
    .chips { display: flex; flex-wrap: wrap; gap: 6px 16px; padding-top: 12px; border-top: 1px solid #ffffff0f; }
    .chip { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--bd-muted); }
    .chip ha-icon { --mdc-icon-size: 16px; }
    .chip-value { color: var(--bd-text); }
    .chip.warn, .chip.warn .chip-value { color: var(--bd-wait); }

    .details-toggle {
      align-self: flex-start; display: inline-flex; align-items: center; gap: 2px; margin-top: -4px;
      background: none; border: 0; color: var(--bd-muted); font-size: 12.5px; padding: 4px 0; cursor: pointer;
    }
    .details-toggle ha-icon { --mdc-icon-size: 18px; transition: transform .25s; }
    .details-toggle ha-icon.flip { transform: rotate(180deg); }
    .details { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
    .details.open { grid-template-rows: 1fr; }
    .details-inner { overflow: hidden; display: grid; grid-template-columns: 1fr; gap: 0 24px; }
    @container (min-width: 540px) { .details-inner { grid-template-columns: 1fr 1fr; } }
    .detail { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-bottom: 1px solid #ffffff0a; font-size: 13px; }
    .detail ha-icon { --mdc-icon-size: 18px; color: var(--bd-muted); }
    .detail-label { flex: 1; color: var(--bd-muted); display: flex; flex-direction: column; }
    .detail-label small { font-size: 11px; opacity: .7; }
    .detail-value { font-variant-numeric: tabular-nums; }
    .detail.warn .detail-value { color: var(--bd-wait); }

    .empty { padding: 32px 20px; text-align: center; color: var(--bd-muted); }
    .empty ha-icon { --mdc-icon-size: 40px; }

    button:focus-visible, select:focus-visible, input:focus-visible {
      outline: 2px solid var(--bd-water); outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      .running .arm, .running .jet, .running .shimmer, .finished .steam path { animation: none; }
      .running .jet { opacity: .5; }
      .ring, .details { transition: none; }
    }
  `);var j=class extends g{setConfig(e){this._config={...e}}_lang(){return Ae(this.hass)}_emit(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e}}))}_set(e,t){let i={...this._config,[e]:t};e==="name"&&!t&&delete i.name,this._emit(i)}_toggleHide(e){let t=re(this._config);t.has(e)?t.delete(e):t.add(e);let i={...this._config,hide:[...t]};delete i.sensors,delete i.controls,this._emit(i)}render(){if(!this.hass||!this._config)return d;let e=this._lang(),t={device:{en:"Dishwasher",es:"Lavavajillas",de:"Geschirrsp\xFCler",pt:"Lava-lou\xE7as"}[e],name:{en:"Name (optional)",es:"Nombre (opcional)",de:"Name (optional)",pt:"Nome (opcional)"}[e],show:{en:"Show",es:"Mostrar",de:"Anzeigen",pt:"Mostrar"}[e]},i=re(this._config),s=new Set(Object.values(this.hass.entities??{}).filter(a=>a.platform==="bosch_dishwasher"&&a.device_id).map(a=>a.device_id));return c`
      <div class="form">
        <ha-device-picker .hass=${this.hass} .value=${this._config.device??""}
          .deviceFilter=${a=>s.has(a.id)} label=${t.device}
          @value-changed=${a=>this._set("device",a.detail.value)}></ha-device-picker>
        <ha-textfield .value=${this._config.name??""} label=${t.name}
          @input=${a=>this._set("name",a.target.value)}></ha-textfield>
        <p class="title">${t.show}</p>
        <div class="grid">
          ${Ke.map(a=>c`
            <label class="row">
              <input type="checkbox" .checked=${!i.has(a.key)} @change=${()=>this._toggleHide(a.key)}>
              <span>${a.label[e]}</span>
            </label>`)}
        </div>
      </div>`}};E(j,"properties",{hass:{attribute:!1},_config:{state:!0}}),E(j,"styles",q`
    .form { display: flex; flex-direction: column; gap: 14px; padding: 8px 0; }
    ha-device-picker, ha-textfield { display: block; width: 100%; }
    .title { margin: 4px 0 0; font-size: 13px; font-weight: 500; color: var(--secondary-text-color); }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; }
    .row { display: flex; align-items: center; gap: 8px; font-size: 14px; cursor: pointer; padding: 4px 0; }
    .row input { width: 16px; height: 16px; accent-color: var(--primary-color); }
  `);customElements.define("bosch-dishwasher-card",L);customElements.define("bosch-dishwasher-card-editor",j);window.customCards=window.customCards||[];window.customCards.push({type:"bosch-dishwasher-card",name:"Bosch Dishwasher",description:"Bosch / Siemens / Neff / Balay dishwasher: live spray-arm dial, delayed start, maintenance.",preview:!0,documentationURL:"https://github.com/iskael/bosch-dishwasher"});
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
