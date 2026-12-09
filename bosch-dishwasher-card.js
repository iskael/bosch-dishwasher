var Ne=Object.defineProperty;var ze=(a,e,t)=>e in a?Ne(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var y=(a,e,t)=>ze(a,typeof e!="symbol"?e+"":e,t);var U=globalThis,B=U.ShadowRoot&&(U.ShadyCSS===void 0||U.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Y=Symbol(),oe=new WeakMap,E=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==Y)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(B&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=oe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&oe.set(t,e))}return e}toString(){return this.cssText}},le=a=>new E(typeof a=="string"?a:a+"",void 0,Y),H=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((s,i,r)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[r+1],a[0]);return new E(t,a,Y)},de=(a,e)=>{if(B)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=U.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,a.appendChild(s)}},J=B?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return le(t)})(a):a;var{is:Oe,defineProperty:Me,getOwnPropertyDescriptor:De,getOwnPropertyNames:Ie,getOwnPropertySymbols:Te,getPrototypeOf:Re}=Object,b=globalThis,ce=b.trustedTypes,je=ce?ce.emptyScript:"",Le=b.reactiveElementPolyfillSupport,C=(a,e)=>a,Z={toAttribute(a,e){switch(e){case Boolean:a=a?je:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},pe=(a,e)=>!Oe(a,e),he={attribute:!0,type:String,converter:Z,reflect:!1,useDefault:!1,hasChanged:pe};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),b.litPropertyMetadata??(b.litPropertyMetadata=new WeakMap);var m=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=he){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&Me(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:r}=De(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let l=i?.call(this);r?.call(this,n),this.requestUpdate(e,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??he}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;let e=Re(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){let t=this.properties,s=[...Ie(t),...Te(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(J(i))}else e!==void 0&&t.push(J(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return de(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let r=(s.converter?.toAttribute!==void 0?s.converter:Z).toAttribute(t,s.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=s.getPropertyOptions(i),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Z;this._$Em=i;let l=n.fromAttribute(t,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,t,s,i=!1,r){if(e!==void 0){let n=this.constructor;if(i===!1&&(r=this[e]),s??(s=n.getPropertyOptions(e)),!((s.hasChanged??pe)(r,t)||s.useDefault&&s.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:r},n){s&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,n??t??this[e]),r!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,r]of s){let{wrapped:n}=r,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};m.elementStyles=[],m.shadowRootOptions={mode:"open"},m[C("elementProperties")]=new Map,m[C("finalized")]=new Map,Le?.({ReactiveElement:m}),(b.reactiveElementVersions??(b.reactiveElementVersions=[])).push("2.1.2");var N=globalThis,ue=a=>a,G=N.trustedTypes,_e=G?G.createPolicy("lit-html",{createHTML:a=>a}):void 0,ye="$lit$",v=`lit$${Math.random().toFixed(9).slice(2)}$`,we="?"+v,qe=`<${we}>`,x=document,z=()=>x.createComment(""),O=a=>a===null||typeof a!="object"&&typeof a!="function",ae=Array.isArray,Ue=a=>ae(a)||typeof a?.[Symbol.iterator]=="function",Q=`[ 	
\f\r]`,P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,fe=/-->/g,me=/>/g,w=RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ge=/'/g,be=/"/g,$e=/^(?:script|style|textarea|title)$/i,re=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),c=re(1),W=re(2),it=re(3),k=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),ve=new WeakMap,$=x.createTreeWalker(x,129);function xe(a,e){if(!ae(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return _e!==void 0?_e.createHTML(e):e}var Be=(a,e)=>{let t=a.length-1,s=[],i,r=e===2?"<svg>":e===3?"<math>":"",n=P;for(let l=0;l<t;l++){let o=a[l],p,u,h=-1,f=0;for(;f<o.length&&(n.lastIndex=f,u=n.exec(o),u!==null);)f=n.lastIndex,n===P?u[1]==="!--"?n=fe:u[1]!==void 0?n=me:u[2]!==void 0?($e.test(u[2])&&(i=RegExp("</"+u[2],"g")),n=w):u[3]!==void 0&&(n=w):n===w?u[0]===">"?(n=i??P,h=-1):u[1]===void 0?h=-2:(h=n.lastIndex-u[2].length,p=u[1],n=u[3]===void 0?w:u[3]==='"'?be:ge):n===be||n===ge?n=w:n===fe||n===me?n=P:(n=w,i=void 0);let _=n===w&&a[l+1].startsWith("/>")?" ":"";r+=n===P?o+qe:h>=0?(s.push(p),o.slice(0,h)+ye+o.slice(h)+v+_):o+v+(h===-2?l:_)}return[xe(a,r+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},M=class a{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let r=0,n=0,l=e.length-1,o=this.parts,[p,u]=Be(e,t);if(this.el=a.createElement(p,s),$.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=$.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(ye)){let f=u[n++],_=i.getAttribute(h).split(v),q=/([.?@])?(.*)/.exec(f);o.push({type:1,index:r,name:q[2],strings:_,ctor:q[1]==="."?ee:q[1]==="?"?te:q[1]==="@"?se:S}),i.removeAttribute(h)}else h.startsWith(v)&&(o.push({type:6,index:r}),i.removeAttribute(h));if($e.test(i.tagName)){let h=i.textContent.split(v),f=h.length-1;if(f>0){i.textContent=G?G.emptyScript:"";for(let _=0;_<f;_++)i.append(h[_],z()),$.nextNode(),o.push({type:2,index:++r});i.append(h[f],z())}}}else if(i.nodeType===8)if(i.data===we)o.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf(v,h+1))!==-1;)o.push({type:7,index:r}),h+=v.length-1}r++}}static createElement(e,t){let s=x.createElement("template");return s.innerHTML=e,s}};function A(a,e,t=a,s){if(e===k)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,r=O(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(a),i._$AT(a,t,s)),s!==void 0?(t._$Co??(t._$Co=[]))[s]=i:t._$Cl=i),i!==void 0&&(e=A(a,i._$AS(a,e.values),i,s)),e}var X=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??x).importNode(t,!0);$.currentNode=i;let r=$.nextNode(),n=0,l=0,o=s[0];for(;o!==void 0;){if(n===o.index){let p;o.type===2?p=new D(r,r.nextSibling,this,e):o.type===1?p=new o.ctor(r,o.name,o.strings,this,e):o.type===6&&(p=new ie(r,this,e)),this._$AV.push(p),o=s[++l]}n!==o?.index&&(r=$.nextNode(),n++)}return $.currentNode=x,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},D=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=A(this,e,t),O(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==k&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ue(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&O(this._$AH)?this._$AA.nextSibling.data=e:this.T(x.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=M.createElement(xe(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new X(i,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(e){let t=ve.get(e.strings);return t===void 0&&ve.set(e.strings,t=new M(e)),t}k(e){ae(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let r of e)i===t.length?t.push(s=new a(this.O(z()),this.O(z()),this,this.options)):s=t[i],s._$AI(r),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=ue(e).nextSibling;ue(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},S=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,r){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=d}_$AI(e,t=this,s,i){let r=this.strings,n=!1;if(r===void 0)e=A(this,e,t,0),n=!O(e)||e!==this._$AH&&e!==k,n&&(this._$AH=e);else{let l=e,o,p;for(e=r[0],o=0;o<r.length-1;o++)p=A(this,l[s+o],t,o),p===k&&(p=this._$AH[o]),n||(n=!O(p)||p!==this._$AH[o]),p===d?e=d:e!==d&&(e+=(p??"")+r[o+1]),this._$AH[o]=p}n&&!i&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ee=class extends S{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},te=class extends S{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}},se=class extends S{constructor(e,t,s,i,r){super(e,t,s,i,r),this.type=5}_$AI(e,t=this){if((e=A(this,e,t,0)??d)===k)return;let s=this._$AH,i=e===d&&s!==d||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,r=e!==d&&(s===d||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ie=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){A(this,e)}};var He=N.litHtmlPolyfillSupport;He?.(M,D),(N.litHtmlVersions??(N.litHtmlVersions=[])).push("3.3.2");var ke=(a,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let r=t?.renderBefore??null;s._$litPart$=i=new D(e.insertBefore(z(),r),r,void 0,t??{})}return i._$AI(a),i};var I=globalThis,g=class extends m{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;let e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ke(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};g._$litElement$=!0,g.finalized=!0,I.litElementHydrateSupport?.({LitElement:g});var Ge=I.litElementPolyfillSupport;Ge?.({LitElement:g});(I.litElementVersions??(I.litElementVersions=[])).push("4.2.2");var We="https://fonts.googleapis.com/css2?family=Saira:wght@300;400;500;600&display=swap";function Fe(){if(document.querySelector("link[data-bosch-dw-font]"))return;let a=document.createElement("link");a.rel="stylesheet",a.href=We,a.dataset.boschDwFont="1",document.head.appendChild(a)}var V={en:{ready:"Ready",off:"Off",running:"Washing",paused:"Paused",delayed:"Waiting to start",finished:"Finished",aborting:"Cancelling",error:"Needs attention",action_required:"Needs attention",offline:"Offline",inactive:"Off",min_left:"min left",h:"h",ends_at:"Ends at {t}",starts_at:"Starts at {t}",starts_in:"in {d}",can_open:"You can open it",start_now:"Start now",start_at:"Start at {t}",cancel:"Cancel start",stop:"Stop",program:"Program",delay:"Start",now:"now",door:"Door",door_open:"Open",door_closed:"Closed",salt:"Salt",rinse:"Rinse aid",low:"Low",ok:"OK",link_local:"Local",link_cloud:"Cloud",link_offline:"Offline",details:"Details",energy:"Energy",water:"Water",expected:"expected for this program",care:"Machine care",care_in:"in {n} washes",care_now:"due now",washes:"Washes",remote:"Remote start",allowed:"Allowed",not_allowed:"Enable it on the dishwasher",link:"Connection",why_door:"Close the door to start",why_remote:"Enable remote start on the dishwasher",why_program:"Pick a program",why_offline:"The dishwasher is offline",turbo:"Speed",silence:"Silence",extra_dry:"Extra dry",half_load:"Half load",child_lock:"Child lock",power:"Power",check:"Check",pick_device:"Open the editor and pick a Bosch dishwasher.",phase:"Program phase",phase_pre_rinse:"Pre-rinse",phase_main_wash:"Wash",phase_final_rinse:"Rinse",phase_drying:"Dry",ed_device:"Dishwasher",ed_device_help:"The dishwasher this card shows and controls.",ed_name:"Name",ed_name_help:"Title at the top of the card. Leave it empty to use the device name.",ed_group_info:"What to show",ed_group_controls:"Buttons and options",ed_none:"No Bosch dishwasher found. Add the Bosch Dishwasher integration under Settings \u2192 Devices & services, then come back here.",hide_status:"Status chips",hide_status_help:"Door, salt, rinse aid, connection and any warning.",hide_phase:"Program phase",hide_phase_help:"Pre-rinse, wash, rinse, dry while a program runs. Needs the local network connection.",hide_forecast:"Energy and water forecast",hide_forecast_help:"What the selected program is expected to use.",hide_details:"Details",hide_details_help:"Machine care, wash count and other extras, folded away.",hide_power:"Power button",hide_power_help:"Turns the dishwasher on and off.",hide_delay:"Delayed start",hide_delay_help:"Slider to start the program later (up to 12 h)."},es:{ready:"Listo",off:"Apagado",running:"Lavando",paused:"En pausa",delayed:"Esperando para iniciar",finished:"Termin\xF3",aborting:"Cancelando",error:"Requiere atenci\xF3n",action_required:"Requiere atenci\xF3n",offline:"Sin conexi\xF3n",inactive:"Apagado",min_left:"min restantes",h:"h",ends_at:"Termina a las {t}",starts_at:"Empieza a las {t}",starts_in:"en {d}",can_open:"Ya se puede abrir",start_now:"Iniciar ahora",start_at:"Iniciar a las {t}",cancel:"Cancelar inicio",stop:"Detener",program:"Programa",delay:"Inicio",now:"ahora",door:"Puerta",door_open:"Abierta",door_closed:"Cerrada",salt:"Sal",rinse:"Abrillantador",low:"Baja",ok:"OK",link_local:"Local",link_cloud:"Nube",link_offline:"Sin conexi\xF3n",details:"Detalles",energy:"Energ\xEDa",water:"Agua",expected:"previsto para este programa",care:"Cuidado de la m\xE1quina",care_in:"en {n} lavados",care_now:"toca ahora",washes:"Lavados",remote:"Inicio remoto",allowed:"Permitido",not_allowed:"Act\xEDvalo en el lavavajillas",link:"Conexi\xF3n",why_door:"Cierra la puerta para iniciar",why_remote:"Activa el inicio remoto en el lavavajillas",why_program:"Elige un programa",why_offline:"El lavavajillas est\xE1 sin conexi\xF3n",turbo:"R\xE1pido",silence:"Silencio",extra_dry:"Extra seco",half_load:"Media carga",child_lock:"Bloqueo",power:"Encendido",check:"Revisar",pick_device:"Abre el editor y elige un lavavajillas Bosch.",phase:"Fase del programa",phase_pre_rinse:"Prelavado",phase_main_wash:"Lavado",phase_final_rinse:"Enjuague",phase_drying:"Secado",ed_device:"Lavavajillas",ed_device_help:"El lavavajillas que muestra y controla esta tarjeta.",ed_name:"Nombre",ed_name_help:"T\xEDtulo en la parte de arriba de la tarjeta. D\xE9jalo vac\xEDo para usar el nombre del dispositivo.",ed_group_info:"Qu\xE9 mostrar",ed_group_controls:"Botones y opciones",ed_none:"No se encontr\xF3 ning\xFAn lavavajillas Bosch. Agrega la integraci\xF3n Bosch Dishwasher en Ajustes \u2192 Dispositivos y servicios y vuelve aqu\xED.",hide_status:"Indicadores",hide_status_help:"Puerta, sal, abrillantador, conexi\xF3n y cualquier aviso.",hide_phase:"Fase del programa",hide_phase_help:"Prelavado, lavado, enjuague y secado mientras corre un programa. Requiere la conexi\xF3n por red local.",hide_forecast:"Consumo previsto de energ\xEDa y agua",hide_forecast_help:"Lo que se espera que gaste el programa elegido.",hide_details:"Detalles",hide_details_help:"Cuidado de la m\xE1quina, contador de lavados y otros datos, plegados.",hide_power:"Bot\xF3n de encendido",hide_power_help:"Enciende y apaga el lavavajillas.",hide_delay:"Inicio diferido",hide_delay_help:"Deslizador para iniciar el programa m\xE1s tarde (hasta 12 h)."},de:{ready:"Bereit",off:"Aus",running:"Sp\xFClt",paused:"Pausiert",delayed:"Wartet auf Start",finished:"Fertig",aborting:"Wird abgebrochen",error:"Braucht Aufmerksamkeit",action_required:"Braucht Aufmerksamkeit",offline:"Offline",inactive:"Aus",min_left:"Min. \xFCbrig",h:"Std.",ends_at:"Fertig um {t}",starts_at:"Startet um {t}",starts_in:"in {d}",can_open:"Kann ge\xF6ffnet werden",start_now:"Jetzt starten",start_at:"Starten um {t}",cancel:"Start abbrechen",stop:"Stoppen",program:"Programm",delay:"Start",now:"jetzt",door:"T\xFCr",door_open:"Offen",door_closed:"Geschlossen",salt:"Salz",rinse:"Klarsp\xFCler",low:"Niedrig",ok:"OK",link_local:"Lokal",link_cloud:"Cloud",link_offline:"Offline",details:"Details",energy:"Energie",water:"Wasser",expected:"erwartet f\xFCr dieses Programm",care:"Maschinenpflege",care_in:"in {n} Sp\xFClg\xE4ngen",care_now:"jetzt f\xE4llig",washes:"Sp\xFClg\xE4nge",remote:"Fernstart",allowed:"Erlaubt",not_allowed:"Am Geschirrsp\xFCler aktivieren",link:"Verbindung",why_door:"Zum Starten die T\xFCr schlie\xDFen",why_remote:"Fernstart am Geschirrsp\xFCler aktivieren",why_program:"Programm w\xE4hlen",why_offline:"Der Geschirrsp\xFCler ist offline",turbo:"Schnell",silence:"Leise",extra_dry:"Extra trocken",half_load:"Halbe Beladung",child_lock:"Kindersicherung",power:"Ein/Aus",check:"Pr\xFCfen",pick_device:"\xD6ffne den Editor und w\xE4hle einen Bosch-Geschirrsp\xFCler.",phase:"Programmphase",phase_pre_rinse:"Vorsp\xFClen",phase_main_wash:"Sp\xFClen",phase_final_rinse:"Klarsp\xFClen",phase_drying:"Trocknen",ed_device:"Geschirrsp\xFCler",ed_device_help:"Der Geschirrsp\xFCler, den diese Karte anzeigt und steuert.",ed_name:"Name",ed_name_help:"Titel oben auf der Karte. Leer lassen, um den Ger\xE4tenamen zu verwenden.",ed_group_info:"Was angezeigt wird",ed_group_controls:"Tasten und Optionen",ed_none:"Kein Bosch-Geschirrsp\xFCler gefunden. F\xFCge die Integration Bosch Dishwasher unter Einstellungen \u2192 Ger\xE4te & Dienste hinzu und komm dann hierher zur\xFCck.",hide_status:"Statusanzeigen",hide_status_help:"T\xFCr, Salz, Klarsp\xFCler, Verbindung und Warnungen.",hide_phase:"Programmphase",hide_phase_help:"Vorsp\xFClen, Sp\xFClen, Klarsp\xFClen, Trocknen w\xE4hrend eines Programms. Ben\xF6tigt die lokale Netzwerkverbindung.",hide_forecast:"Energie- und Wasserprognose",hide_forecast_help:"Was das gew\xE4hlte Programm voraussichtlich verbraucht.",hide_details:"Details",hide_details_help:"Maschinenpflege, Sp\xFClgangz\xE4hler und weitere Angaben, eingeklappt.",hide_power:"Ein/Aus-Taste",hide_power_help:"Schaltet den Geschirrsp\xFCler ein und aus.",hide_delay:"Startzeitvorwahl",hide_delay_help:"Schieberegler, um das Programm sp\xE4ter zu starten (bis 12 Std.)."},pt:{ready:"Pronta",off:"Desligada",running:"Lavando",paused:"Pausada",delayed:"Aguardando o in\xEDcio",finished:"Conclu\xEDdo",aborting:"Cancelando",error:"Requer aten\xE7\xE3o",action_required:"Requer aten\xE7\xE3o",offline:"Sem conex\xE3o",inactive:"Desligada",min_left:"min restantes",h:"h",ends_at:"Termina \xE0s {t}",starts_at:"Come\xE7a \xE0s {t}",starts_in:"em {d}",can_open:"J\xE1 pode abrir",start_now:"Iniciar agora",start_at:"Iniciar \xE0s {t}",cancel:"Cancelar in\xEDcio",stop:"Parar",program:"Programa",delay:"In\xEDcio",now:"agora",door:"Porta",door_open:"Aberta",door_closed:"Fechada",salt:"Sal",rinse:"Abrilhantador",low:"Baixo",ok:"OK",link_local:"Local",link_cloud:"Nuvem",link_offline:"Sem conex\xE3o",details:"Detalhes",energy:"Energia",water:"\xC1gua",expected:"previsto para este programa",care:"Cuidado da m\xE1quina",care_in:"em {n} lavagens",care_now:"agora",washes:"Lavagens",remote:"In\xEDcio remoto",allowed:"Permitido",not_allowed:"Ative na lava-lou\xE7as",link:"Conex\xE3o",why_door:"Feche a porta para iniciar",why_remote:"Ative o in\xEDcio remoto na lava-lou\xE7as",why_program:"Escolha um programa",why_offline:"A lava-lou\xE7as est\xE1 sem conex\xE3o",turbo:"R\xE1pido",silence:"Sil\xEAncio",extra_dry:"Extra seco",half_load:"Meia carga",child_lock:"Trava infantil",power:"Liga/desliga",check:"Verificar",pick_device:"Abra o editor e escolha uma lava-lou\xE7as Bosch.",phase:"Fase do programa",phase_pre_rinse:"Pr\xE9-lavagem",phase_main_wash:"Lavagem",phase_final_rinse:"Enx\xE1gue",phase_drying:"Secagem",ed_device:"Lava-lou\xE7as",ed_device_help:"A lava-lou\xE7as que este cart\xE3o mostra e controla.",ed_name:"Nome",ed_name_help:"T\xEDtulo no topo do cart\xE3o. Deixe vazio para usar o nome do dispositivo.",ed_group_info:"O que mostrar",ed_group_controls:"Bot\xF5es e op\xE7\xF5es",ed_none:"Nenhuma lava-lou\xE7as Bosch encontrada. Adicione a integra\xE7\xE3o Bosch Dishwasher em Configura\xE7\xF5es \u2192 Dispositivos e servi\xE7os e volte aqui.",hide_status:"Indicadores",hide_status_help:"Porta, sal, abrilhantador, conex\xE3o e qualquer aviso.",hide_phase:"Fase do programa",hide_phase_help:"Pr\xE9-lavagem, lavagem, enx\xE1gue e secagem enquanto um programa roda. Requer a conex\xE3o pela rede local.",hide_forecast:"Consumo previsto de energia e \xE1gua",hide_forecast_help:"O que o programa escolhido deve gastar.",hide_details:"Detalhes",hide_details_help:"Cuidado da m\xE1quina, contador de lavagens e outros dados, recolhidos.",hide_power:"Bot\xE3o liga/desliga",hide_power_help:"Liga e desliga a lava-lou\xE7as.",hide_delay:"In\xEDcio programado",hide_delay_help:"Controle deslizante para iniciar o programa mais tarde (at\xE9 12 h)."}},Ke={en:{auto_2:"Auto",eco_50:"Eco 50\xB0",intensiv_70:"Intensive 70\xB0",intensiv_power:"Intensive Power",kurz_60:"Speed 60\xB0",quick_45:"Quick 45\xB0",super_60:"Super 60\xB0",glas_40:"Glass 40\xB0",mixed_load:"Mixed load",night_wash:"Night wash",pre_rinse:"Pre-rinse",machine_care:"Machine care"},es:{auto_2:"Auto",eco_50:"Eco 50\xB0",intensiv_70:"Intensivo 70\xB0",intensiv_power:"Intensivo Power",kurz_60:"R\xE1pido 60\xB0",quick_45:"R\xE1pido 45\xB0",super_60:"Super 60\xB0",glas_40:"Cristal 40\xB0",mixed_load:"Carga mixta",night_wash:"Nocturno",pre_rinse:"Prelavado",machine_care:"Cuidado de la m\xE1quina"},de:{auto_2:"Auto",eco_50:"Eco 50\xB0",intensiv_70:"Intensiv 70\xB0",intensiv_power:"Intensiv Power",kurz_60:"Kurz 60\xB0",quick_45:"Schnell 45\xB0",super_60:"Super 60\xB0",glas_40:"Glas 40\xB0",mixed_load:"Gemischte Beladung",night_wash:"Nachtsp\xFClen",pre_rinse:"Vorsp\xFClen",machine_care:"Maschinenpflege"},pt:{auto_2:"Auto",eco_50:"Eco 50\xB0",intensiv_70:"Intensivo 70\xB0",intensiv_power:"Intensivo Power",kurz_60:"R\xE1pido 60\xB0",quick_45:"R\xE1pido 45\xB0",super_60:"Super 60\xB0",glas_40:"Vidros 40\xB0",mixed_load:"Carga mista",night_wash:"Noturno",pre_rinse:"Pr\xE9-lavagem",machine_care:"Cuidado da m\xE1quina"}},Ve=["en","es","de","pt"];function Ee(a){let e=(a?.locale?.language??"en").split("-")[0];return Ve.includes(e)?e:"en"}var Ae={power:{domain:"switch",tk:"power"},child_lock:{domain:"switch",tk:"child_lock"},vario_speed:{domain:"switch",tk:"vario_speed_plus"},silence_on_demand:{domain:"switch",tk:"silence_on_demand"},extra_dry:{domain:"switch",tk:"extra_dry"},half_load:{domain:"switch",tk:"half_load"},active_program:{domain:"select",tk:"active_program"},selected_program:{domain:"select",tk:"selected_program"},door:{domain:"sensor",tk:"door_state"},operation_state:{domain:"sensor",tk:"operation_state"},progress:{domain:"sensor",tk:"program_progress"},phase:{domain:"sensor",tk:"program_phase"},finish_time:{domain:"sensor",tk:"remaining_program_time"},start_time:{domain:"sensor",tk:"start_in_relative"},salt:{domain:"binary_sensor",tk:"salt_nearly_empty"},rinse:{domain:"binary_sensor",tk:"rinse_aid_nearly_empty"},remote_start:{domain:"binary_sensor",tk:"remote_control_start_allowed"},connected:{domain:"binary_sensor",tk:"connected"},stop_program:{domain:"button",tk:"stop_program"},start_program:{domain:"button",tk:"start_program"},start_delay:{domain:"number",tk:"start_delay"},energy:{domain:"sensor",tk:"energy_forecast"},water:{domain:"sensor",tk:"water_forecast"},transport:{domain:"sensor",tk:"transport"},care_runs:{domain:"sensor",tk:"machine_care_remaining_runs"},washes:{domain:"sensor",tk:"programs_started"}},Ye=["aqua_stop","low_water_pressure","salt_lack","rinse_aid_lack","check_filter","drain_pump_blocked","draining_not_possible","waterheater_calcified","internal_error","machine_care_reminder","machine_care_filter_reminder","filter_cleaning_reminder"],Ce=[{key:"vario_speed",icon:"mdi:flash-outline",label:"turbo"},{key:"silence_on_demand",icon:"mdi:volume-off",label:"silence"},{key:"extra_dry",icon:"mdi:heat-wave",label:"extra_dry"},{key:"half_load",icon:"mdi:circle-half-full",label:"half_load"},{key:"child_lock",icon:"mdi:lock-outline",label:"child_lock"}],ne=["pre_rinse","main_wash","final_rinse","drying"],T=[{key:"status",group:"info"},{key:"phase",group:"info"},{key:"forecast",group:"info"},{key:"details",group:"info"},{key:"power",group:"controls"},{key:"delay",group:"controls"},...Ce.map(a=>({key:a.key,group:"controls",label:a.label}))],Je=["child_lock"],Ze=["power","vario_speed","silence_on_demand","extra_dry","half_load","child_lock"];function Pe(a){return Array.isArray(a.hide)?new Set(a.hide):Array.isArray(a.controls)?new Set(Ze.filter(e=>!a.controls.includes(e))):new Set(Je)}var K=88,F=2*Math.PI*K,Se=48,j=class extends g{constructor(){super(),this._open=!1,this._delayDraft=null,this._tick=0}setConfig(e){this.config={...e},this._hidden=Pe(this.config)}static getStubConfig(e){let t="";for(let s of Object.values(e?.entities??{}))if(s.platform==="bosch_dishwasher"&&s.device_id){t=s.device_id;break}return{type:"custom:bosch-dishwasher-card",device:t}}static getConfigElement(){return document.createElement("bosch-dishwasher-card-editor")}getCardSize(){return 5}getGridOptions(){return{columns:12,rows:"auto",min_columns:6,max_columns:12}}connectedCallback(){super.connectedCallback(),Fe(),this._timer=setInterval(()=>{this._tick++},3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._timer)}_lang(){return Ee(this.hass)}_t(e,t){let s=V[this._lang()][e]??V.en[e]??e;if(t)for(let[i,r]of Object.entries(t))s=s.replace(`{${i}}`,r);return s}_shown(e){return!this._hidden?.has(e)}_entityId(e){let t=Ae[e];if(!(!t||!this.config?.device||!this.hass?.entities)){for(let s of Object.values(this.hass.entities))if(s.device_id===this.config.device&&s.entity_id?.startsWith(`${t.domain}.`)&&s.translation_key===t.tk)return s.entity_id}}_st(e){let t=this._entityId(e);return t?this.hass.states[t]:void 0}_s(e){return this._st(e)?.state??"unavailable"}_has(e){let t=this._s(e);return t!=="unavailable"&&t!=="unknown"}_call(e,t,s={}){let i=this._entityId(e);i&&this.hass.callService(i.split(".")[0],t,{entity_id:i,...s})}_problems(){return this.config?.device?Object.values(this.hass?.entities??{}).filter(e=>e.device_id===this.config.device&&e.platform==="bosch_dishwasher"&&e.entity_id?.startsWith("binary_sensor.")&&Ye.includes(e.translation_key)):[]}_watched(){return[...Object.keys(Ae).map(e=>this._entityId(e)),...this._problems().map(e=>e.entity_id)].filter(Boolean)}shouldUpdate(e){if(e.has("config")||e.has("_open")||e.has("_delayDraft")||e.has("_tick"))return!0;if(!e.has("hass"))return!1;let t=e.get("hass");return t?this._watched().some(s=>t.states[s]!==this.hass.states[s]):!0}_program(e){if(!e||e==="unavailable"||e==="unknown")return null;let t=e.replace(/^.*_program_/,"");return Ke[this._lang()][t]??t.replace(/_/g," ").replace(/^\w/,s=>s.toUpperCase())}_clock(e){let t=this.hass?.locale??{},s=t.time_format,i=!s||s==="language"||s==="system"?new Date("January 1, 2023 22:00:00").toLocaleString(s==="system"?void 0:t.language).includes("10"):s==="12",r=t.time_zone==="server"?this.hass?.config?.time_zone:void 0,n={hour:i?"numeric":"2-digit",minute:"2-digit",hourCycle:i?"h12":"h23",timeZone:r};try{return e.toLocaleTimeString(t.language||void 0,n)}catch{return e.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})}}_ts(e){let t=this._s(e);if(!/^\d{4}-\d{2}-\d{2}T/.test(t))return null;let s=new Date(t);return Number.isNaN(s.getTime())?null:s}_duration(e){if(e<60)return`${e} min`;let t=Math.floor(e/60),s=e%60;return s?`${t} ${this._t("h")} ${s} min`:`${t} ${this._t("h")}`}_phase(){if(this._s("connected")==="off"||this._s("transport")==="offline")return"offline";let e=this._s("operation_state").toLowerCase();return e==="run"?"running":e==="pause"?"paused":e==="delayed_start"?"delayed":e==="finished"?"finished":e==="error"||e==="action_required"||e==="aborting"?"error":e==="inactive"||this._s("power")==="off"?"off":"idle"}_startBlocker(){return this._phase()==="offline"?this._t("why_offline"):this._s("door").toLowerCase()==="open"?this._t("why_door"):this._s("remote_start")==="off"?this._t("why_remote"):this._program(this._s("selected_program"))?null:this._t("why_program")}_renderDial(e,t,s){let i=F*(1-t/100),r=[];for(let l=0;l<Se;l++){let o=l/Se*2*Math.PI-Math.PI/2,p=97,u=l%4===0?91.5:94;r.push(W`<line class="tick" x1=${100+p*Math.cos(o)} y1=${100+p*Math.sin(o)}
        x2=${100+u*Math.cos(o)} y2=${100+u*Math.sin(o)}></line>`)}let n=[-66,-56,-46,46,56,66];return c`
      <div class="dial ${e}" role="img" aria-label=${s.big+" "+(s.small??"")}>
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
                ${n.map((l,o)=>W`
                  <line class="jet j${o%3}" x1=${100+l} y1="96" x2=${100+l+(l>0?-6:6)} y2="78"></line>
                  <line class="jet j${(o+1)%3}" x1=${100+l} y1="104" x2=${100+l+(l>0?6:-6)} y2="122"></line>`)}
              </g>
              <rect x="27" y="95.5" width="146" height="9" rx="4.5" fill="url(#bdw-arm)"></rect>
              ${n.map(l=>W`<circle class="nozzle" cx=${100+l} cy="100" r="1.6"></circle>`)}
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
          ${r}
          <circle class="track" cx="100" cy="100" r=${K}></circle>
          <circle class="ring" cx="100" cy="100" r=${K}
                  stroke-dasharray=${F} stroke-dashoffset=${i}
                  transform="rotate(-90 100 100)"></circle>
          <circle class="shimmer" cx="100" cy="100" r=${K}
                  stroke-dasharray="10 ${F}" transform="rotate(-90 100 100)"></circle>
        </svg>
        <div class="readout">
          <span class="big">${s.big}</span>
          ${s.unit?c`<span class="unit">${s.unit}</span>`:d}
          ${s.small?c`<span class="small">${s.small}</span>`:d}
        </div>
      </div>`}_centre(e){let t=Date.now();if(e==="running"||e==="paused"){let s=this._ts("finish_time"),i=s?Math.max(0,Math.round((s-t)/6e4)):null;return{big:i!==null?i>=60?`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`:`${i}`:"\u2026",unit:i!==null?i>=60?this._t("h"):"min":null,small:this._phaseName(),ends:s?this._t("ends_at",{t:this._clock(s)}):null}}if(e==="delayed"){let s=this._ts("start_time");return{big:s?this._clock(s):"\u2026",unit:null,small:s?this._t("starts_in",{d:this._duration(Math.max(0,Math.round((s-t)/6e4)))}):null}}return e==="finished"?{big:"\u2713",unit:null,small:this._t("can_open")}:{big:this._t(e==="idle"?"ready":e),unit:null,small:null,word:!0}}_phaseIndex(){return this._shown("phase")?ne.indexOf(this._s("phase")):-1}_phaseName(){let e=this._phaseIndex();return e<0?null:this._t(`phase_${ne[e]}`)}_renderPhases(){if(!this._shown("phase")||!this._entityId("phase")||!this._has("phase"))return d;let e=this._phaseIndex();return c`<ol class="phases" aria-label=${this._t("phase")}>
      ${ne.map((t,s)=>c`
        <li class=${s<e?"done":s===e?"now":""} aria-current=${s===e?"step":d}>
          <span class="dot"></span><span class="lbl">${this._t(`phase_${t}`)}</span>
        </li>`)}
    </ol>`}_ringProgress(e){if(e==="running"||e==="paused"){let t=parseInt(this._s("progress"),10);return Number.isNaN(t)?0:Math.min(100,Math.max(0,t))}if(e==="finished")return 100;if(e==="delayed"){let t=this._ts("start_time");if(!t)return 0;let s=Math.max(0,(t-Date.now())/6e4);return Math.min(100,s/720*100)}return 0}_chip(e,t,s,i=!1){return c`<span class="chip ${i?"warn":""}" title=${`${t}: ${s}`}>
      <ha-icon .icon=${e}></ha-icon><span class="chip-label">${t}</span><span class="chip-value">${s}</span>
    </span>`}_renderStatus(){if(!this._shown("status"))return d;let e=[],t=this._s("door").toLowerCase();if(this._has("door")&&e.push(this._chip(t==="open"?"mdi:door-open":"mdi:door-closed",this._t("door"),t==="open"?this._t("door_open"):this._t("door_closed"),t==="open")),this._has("salt")){let i=this._s("salt")==="on";e.push(this._chip("mdi:shaker-outline",this._t("salt"),i?this._t("low"):this._t("ok"),i))}if(this._has("rinse")){let i=this._s("rinse")==="on";e.push(this._chip("mdi:water-opacity",this._t("rinse"),i?this._t("low"):this._t("ok"),i))}let s=this._s("transport");(s==="local"||s==="cloud"||s==="offline")&&e.push(this._chip(s==="local"?"mdi:home-variant-outline":s==="cloud"?"mdi:cloud-outline":"mdi:cloud-off-outline",this._t("link"),this._t(`link_${s}`),s==="offline"));for(let i of this._problems()){let r=this.hass.states[i.entity_id];if(r?.state!=="on")continue;let n=(r.attributes.friendly_name??"").replace(/^.*?(Lavaplatos|Lavavajillas|Dishwasher)\s*/i,"");e.push(c`<span class="chip warn" title=${n}><ha-icon icon="mdi:alert-outline"></ha-icon><span class="chip-value">${n||this._t("check")}</span></span>`)}return c`<div class="chips">${e}</div>`}_renderForecast(){if(!this._shown("forecast"))return d;let e=[["energy","mdi:lightning-bolt-outline"],["water","mdi:water-outline"]].filter(([t])=>/^\d+(\.\d+)?$/.test(this._s(t))).map(([t,s])=>{let i=Math.round(Number(this._s(t)));return c`<div class="meter" title=${`${this._t(t)} ${i}% \u2014 ${this._t("expected")}`}>
          <ha-icon .icon=${s}></ha-icon>
          <span class="meter-track"><span class="meter-fill" style=${`width:${Math.min(100,i)}%`}></span></span>
          <span class="meter-value">${i}%</span>
        </div>`});return e.length?c`<div class="meters">${e}</div>`:d}_renderStart(e){if(!this._entityId("start_program"))return d;if(e==="delayed")return c`<button class="primary ghost" @click=${()=>this._call("stop_program","press")}>
        <ha-icon icon="mdi:close"></ha-icon>${this._t("cancel")}</button>`;let t=parseInt(this._s("start_delay"),10)||0,s=this._delayDraft??t,i=s>0?this._clock(new Date(Date.now()+s*6e4)):null,r=this._startBlocker(),n=this._shown("delay")&&this._entityId("start_delay");return c`
      ${n?c`
        <div class="delay">
          <span class="delay-label">${this._t("delay")}</span>
          <input type="range" min="0" max="720" step="30" .value=${String(s)}
                 aria-label=${this._t("delay")}
                 style=${`--fill:${s/720*100}%`}
                 @input=${l=>{this._delayDraft=Number(l.target.value)}}
                 @change=${l=>{this._call("start_delay","set_value",{value:Number(l.target.value)}),this._delayDraft=null}}>
          <span class="delay-value">${s>0?this._duration(s):this._t("now")}</span>
        </div>`:d}
      <button class="primary" ?disabled=${!!r} @click=${()=>this._call("start_program","press")}>
        <ha-icon icon="mdi:play"></ha-icon>${i?this._t("start_at",{t:i}):this._t("start_now")}
      </button>
      ${r?c`<p class="hint">${r}</p>`:d}`}_renderOptions(e){let t=Ce.filter(s=>this._shown(s.key)&&this._entityId(s.key));return t.length?c`<div class="toggles">
      ${t.map(s=>{let i=this._s(s.key),r=i==="on";return c`<button class="toggle ${r?"on":""}" ?disabled=${!(i!=="unavailable")} aria-pressed=${r}
                     @click=${()=>this._call(s.key,"toggle")}>
          <ha-icon .icon=${s.icon}></ha-icon><span>${this._t(s.label)}</span></button>`})}
    </div>`:d}_renderDetails(){if(!this._shown("details"))return d;let e=[];for(let[i,r]of[["energy","mdi:lightning-bolt-outline"],["water","mdi:water-outline"]])/^\d/.test(this._s(i))&&e.push([r,this._t(i),`${Math.round(Number(this._s(i)))}%`,this._t("expected")]);let t=parseInt(this._s("care_runs"),10);Number.isNaN(t)||e.push(["mdi:wrench-clock",this._t("care"),t<=0?this._t("care_now"):this._t("care_in",{n:t}),null,t<=0]);let s=parseInt(this._s("washes"),10);if(Number.isNaN(s)||e.push(["mdi:counter",this._t("washes"),String(s)]),this._has("remote_start")){let i=this._s("remote_start")==="on";e.push(["mdi:remote",this._t("remote"),i?this._t("allowed"):this._t("not_allowed"),null,!i])}return e.length?c`
      <button class="details-toggle" aria-expanded=${this._open} @click=${()=>{this._open=!this._open}}>
        ${this._t("details")}<ha-icon icon="mdi:chevron-down" class=${this._open?"flip":""}></ha-icon>
      </button>
      <div class="details ${this._open?"open":""}" ?inert=${!this._open}>
        <div class="details-inner">
          ${e.map(([i,r,n,l,o])=>c`
            <div class="detail ${o?"warn":""}">
              <ha-icon .icon=${i}></ha-icon>
              <span class="detail-label">${r}${l?c`<small>${l}</small>`:d}</span>
              <span class="detail-value">${n}</span>
            </div>`)}
        </div>
      </div>`:d}render(){if(!this.hass||!this.config)return d;if(!this.config.device)return c`<ha-card><div class="empty"><ha-icon icon="bdw:dishwasher"></ha-icon><p>${this._t("pick_device")}</p></div></ha-card>`;let e=this.hass.devices?.[this.config.device],t=this.config.name??e?.name_by_user??e?.name??"Dishwasher",s=this._phase(),i=this._ringProgress(s),r=this._centre(s),n=this._s("active_program"),l=this._s("selected_program"),o=this._program(n)?n:l,p=this._program(o),u=s==="running"||s==="paused",h=this._st("selected_program")?.attributes?.options??[],f=this._s("power")==="on";return c`
      <ha-card>
        <div class="wrap phase-${s}">
          <header>
            <div class="titles">
              <h2>${t}</h2>
              <p class="state">${["running","paused","delayed","finished","error","offline"].includes(s)?c`<span>${this._t(s)}</span>`:d}${p&&s!=="off"?c`<span class="prog">${p}</span>`:d}</p>
            </div>
            ${this._shown("power")&&this._entityId("power")?c`
              <button class="power ${f?"on":""}" aria-pressed=${f} title=${this._t("power")}
                      @click=${()=>this._call("power","toggle")}><ha-icon icon="mdi:power"></ha-icon></button>`:d}
          </header>

          <div class="main">
            ${this._renderDial(s,i,r)}
            <div class="side">
              ${u?c`
                <div class="running-info">
                  ${this._renderPhases()}
                  ${r.ends?c`<p class="ends">${r.ends}</p>`:d}
                  <button class="primary ghost danger" @click=${()=>this._call("stop_program","press")}>
                    <ha-icon icon="mdi:stop"></ha-icon>${this._t("stop")}</button>
                </div>`:c`
                <label class="field">
                  <span>${this._t("program")}</span>
                  <select ?disabled=${s==="delayed"||!h.length}
                          @change=${_=>this._call("selected_program","select_option",{option:_.target.value})}>
                    ${h.map(_=>c`<option value=${_} ?selected=${_===l}>${this._program(_)}</option>`)}
                  </select>
                </label>
                ${s!=="delayed"?this._renderForecast():d}
                ${this._renderStart(s)}`}
              ${this._renderOptions(s)}
            </div>
          </div>

          ${this._renderStatus()}
          ${this._renderDetails()}
        </div>
      </ha-card>`}};y(j,"properties",{hass:{attribute:!1},config:{attribute:!1},_open:{state:!0},_delayDraft:{state:!0},_tick:{state:!0}}),y(j,"styles",H`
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
    .phases { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); }
    .phases li {
      position: relative; display: flex; flex-direction: column; align-items: center; gap: 7px;
      font-size: 11.5px; line-height: 1.2; text-align: center; color: var(--bd-muted); min-width: 0;
    }
    .phases .lbl { overflow-wrap: anywhere; }
    .phases li::before {   /* line from the previous step's dot to this one */
      content: ''; position: absolute; top: 5px; right: 50%; width: 100%; height: 2px; background: var(--bd-line);
    }
    .phases li:first-child::before { display: none; }
    .phases .dot {
      position: relative; z-index: 1; width: 12px; height: 12px; border-radius: 50%; box-sizing: border-box;
      background: var(--bd-bg); border: 2px solid var(--bd-line);
    }
    .phases li.done::before, .phases li.now::before { background: var(--bd-water); }
    .phases li.done .dot { background: var(--bd-water); border-color: var(--bd-water); }
    .phases li.now { color: var(--bd-text); font-weight: 500; }
    .phases li.now .dot {
      border-color: var(--bd-water); animation: phase-pulse 2.2s ease-in-out infinite;
    }
    @keyframes phase-pulse {
      0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--bd-water) 45%, transparent); }
      50%      { box-shadow: 0 0 0 5px color-mix(in srgb, var(--bd-water) 0%, transparent); }
    }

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
      .phases li.now .dot { animation: none; }
    }
  `);var R=a=>`show_${a}`,L=class extends g{constructor(){super(...arguments);y(this,"_label",t=>{if(t.name==="device")return this._t("ed_device");if(t.name==="name")return this._t("ed_name");let s=T.find(i=>R(i.key)===t.name);return s?this._t(s.label??`hide_${s.key}`):t.title??t.name});y(this,"_help",t=>{if(t.name==="device")return this._t("ed_device_help");if(t.name==="name")return this._t("ed_name_help");let s=T.find(i=>R(i.key)===t.name);return s&&!s.label?this._t(`hide_${s.key}_help`):void 0})}setConfig(t){this._config={...t}}_t(t){let s=Ee(this.hass);return V[s][t]??V.en[t]??t}_hasDevices(){return Object.values(this.hass?.entities??{}).some(t=>t.platform==="bosch_dishwasher"&&t.device_id)}_schema(){let t=s=>T.filter(i=>i.group===s).map(i=>({name:R(i.key),selector:{boolean:{}}}));return[{name:"device",required:!0,selector:{device:{integration:"bosch_dishwasher"}}},{name:"name",selector:{text:{}}},{type:"expandable",name:"",title:this._t("ed_group_info"),icon:"mdi:eye-outline",expanded:!0,schema:t("info")},{type:"expandable",name:"",title:this._t("ed_group_controls"),icon:"mdi:gesture-tap-button",expanded:!0,schema:t("controls")}]}_data(){let t=Pe(this._config),s={device:this._config.device??"",name:this._config.name??""};for(let i of T)s[R(i.key)]=!t.has(i.key);return s}_changed(t){t.stopPropagation();let s=t.detail.value,i={...this._config,device:s.device};s.name?i.name=s.name:delete i.name,i.hide=T.filter(r=>s[R(r.key)]===!1).map(r=>r.key),delete i.sensors,delete i.controls,this._config=i,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0}))}render(){return!this.hass||!this._config?d:c`
      ${this._hasDevices()?d:c`<ha-alert alert-type="info">${this._t("ed_none")}</ha-alert>`}
      <ha-form .hass=${this.hass} .data=${this._data()} .schema=${this._schema()}
               .computeLabel=${this._label} .computeHelper=${this._help}
               @value-changed=${this._changed}></ha-form>`}};y(L,"properties",{hass:{attribute:!1},_config:{state:!0}}),y(L,"styles",H`
    :host { display: block; }
    ha-alert { display: block; margin-bottom: 16px; }
  `);customElements.define("bosch-dishwasher-card",j);customElements.define("bosch-dishwasher-card-editor",L);window.customCards=window.customCards||[];window.customCards.push({type:"bosch-dishwasher-card",name:"Bosch Dishwasher",description:"Bosch / Siemens / Neff / Balay dishwasher: live spray-arm dial, delayed start, maintenance.",preview:!0,documentationURL:"https://github.com/iskael/bosch-dishwasher"});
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
