(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={name:{en:`Hotel Bismi`,ta:`ஹோட்டல் பிஸ்மி`},locality:{en:`Bahour, Puducherry`,ta:`பாகூர், புதுச்சேரி`},address:{en:`West St, Bahour, Puducherry 607402`,ta:`மேற்குத் தெரு, பாகூர், புதுச்சேரி 607402`},postalAddress:{streetAddress:`West St`,addressLocality:`Bahour`,addressRegion:`Puducherry`,postalCode:`607402`,addressCountry:`IN`},phone:`085267 54902`,call:`tel:+918526754902`,orderContact:{name:{en:`Minkaz`,ta:`மின்காஸ்`},phone:`6380281343`,call:`tel:+916380281343`},services:[{icon:`utensils`,en:`Dine-in`,ta:`உள்ளே சாப்பிட`},{icon:`bag`,en:`Takeaway`,ta:`பார்சல்`}],maps:`https://www.google.com/maps/place/HOTEL+BISMI/@11.8095564,79.7429441,18z/data=!4m2!3m1!1s0x3a549fe651e3bde7:0x9e38215b82c9d46c`,directions:`https://www.google.com/maps/dir/?api=1&destination=11.8095564%2C79.7429441`,geo:{latitude:11.8095564,longitude:79.7429441},description:{en:`Hotel Bismi in Bahour, Puducherry. Chicken and egg biriyani for lunch, fried rice, noodles and Chicken 65 at night. Dine in or call for takeaway.`,ta:`புதுச்சேரி பாகூரில் ஹோட்டல் பிஸ்மி. மதியம் சிக்கன் மற்றும் முட்டை பிரியாணி. இரவில் ஃப்ரைட் ரைஸ், நூடுல்ஸ், சிக்கன் 65. இங்கே சாப்பிடலாம் அல்லது பார்சலுக்கு அழைக்கலாம்.`},hours:[],storefrontPhoto:``,model:`models/hotel-bismi.glb`,modelNote:{en:`Illustrative storefront model based on reference photos.`,ta:`குறிப்புப் படங்களின் அடிப்படையில் உருவாக்கிய கடைமுகப்பு மாதிரி.`},hotspots:[]},t={lunch:[{id:`chicken-biriyani`,category:`chicken`,en:`Chicken Biriyani`,ta:`சிக்கன் பிரியாணி`},{id:`egg-biriyani`,category:`egg`,en:`Egg Biriyani`,ta:`முட்டை பிரியாணி`}],night:[{id:`chicken-fried-rice`,category:`chicken`,en:`Chicken Fried Rice`,ta:`சிக்கன் ஃப்ரைட் ரைஸ்`},{id:`egg-fried-rice`,category:`egg`,en:`Egg Fried Rice`,ta:`முட்டை ஃப்ரைட் ரைஸ்`},{id:`veg-fried-rice`,category:`veg`,en:`Veg Fried Rice`,ta:`வெஜ் ஃப்ரைட் ரைஸ்`},{id:`chicken-fried-noodles`,category:`chicken`,en:`Chicken Fried Noodles`,ta:`சிக்கன் ஃப்ரைட் நூடுல்ஸ்`},{id:`egg-fried-noodles`,category:`egg`,en:`Egg Fried Noodles`,ta:`முட்டை ஃப்ரைட் நூடுல்ஸ்`},{id:`veg-fried-noodles`,category:`veg`,en:`Veg Fried Noodles`,ta:`வெஜ் ஃப்ரைட் நூடுல்ஸ்`},{id:`chicken-65`,category:`chicken`,en:`Chicken 65`,ta:`சிக்கன் 65`}]},n={en:{skip:`Skip to content`,nav:`Main navigation`,quick:`Quick actions`,language:`Language`,home:`Home`,menu:`Menu`,shop:`3D Shop`,contact:`Contact Us`,tagline:`Lunch biriyani. Night-time favourites.`,seeMenu:`See the Menu`,explore:`Explore the Shop`,directions:`Get Directions`,call:`Call`,shortDirections:`Directions`,lunch:`Lunch`,night:`Night`,menuTitle:`Explore the menu`,find:`Find My Dish`,all:`All`,chicken:`Chicken`,egg:`Egg`,veg:`Veg`,noDishes:`No matching dishes in this tab.`,showAll:`View all dishes`,add:`Add`,addDish:`Add {dish} to takeaway list`,list:`My Takeaway List`,listEmpty:`Your list is empty. Add a dish from the menu to get started.`,confirmOrder:`Call to confirm availability and place your order.`,copyList:`Copy List`,callOrder:`Call to Order`,listCopied:`Takeaway list copied.`,added:`{dish} added to your list.`,removed:`{dish} removed from your list.`,quantity:`Quantity for {dish}`,less:`Decrease quantity of {dish}`,more:`Increase quantity of {dish}`,remove:`Remove {dish}`,storefront:`Hotel Bismi storefront`,shopTitle:`Explore the shop`,coming:`3D storefront coming soon.`,view:`View in 3D`,loading:`Loading the 3D storefront…`,modelKeys:`Use the arrow keys to rotate and Page Up or Page Down to zoom.`,reset:`Reset View`,controls:`On a phone, drag to rotate and pinch to zoom. On desktop, drag to rotate and scroll to zoom.`,address:`Address`,phone:`Phone`,service:`Service options`,hours:`Opening hours`,callHotel:`Call Hotel Bismi`,copyAddress:`Copy Address`,addressCopied:`Address copied.`,copyFailed:`Could not copy automatically. You can select and copy the text below.`,copyText:`Text to copy`,done:`Done`,maps:`View on Google Maps`,back:`Back to top`},ta:{skip:`உள்ளடக்கத்திற்குச் செல்லவும்`,nav:`முதன்மை வழிசெலுத்தல்`,quick:`விரைவுச் செயல்கள்`,language:`மொழி`,home:`முகப்பு`,menu:`உணவுப் பட்டியல்`,shop:`3D கடை`,contact:`தொடர்புக்கு`,tagline:`மதியத்தில் பிரியாணி. இரவில் பிடித்த உணவுகள்.`,seeMenu:`உணவுப் பட்டியலைப் பாருங்கள்`,explore:`கடையைப் பாருங்கள்`,directions:`வழியைப் பார்க்க`,call:`அழைக்க`,shortDirections:`வழி`,lunch:`மதியம்`,night:`இரவு`,menuTitle:`உணவுப் பட்டியல்`,find:`உணவைத் தேர்ந்தெடுக்க`,all:`அனைத்தும்`,chicken:`சிக்கன்`,egg:`முட்டை`,veg:`சைவம்`,noDishes:`இந்தப் பிரிவில் பொருந்தும் உணவுகள் இல்லை.`,showAll:`எல்லா உணவுகளையும் பார்க்க`,add:`சேர்`,addDish:`பார்சல் பட்டியலில் {dish} சேர்க்க`,list:`எனது பார்சல் பட்டியல்`,listEmpty:`உங்கள் பட்டியல் காலியாக உள்ளது. உணவுப் பட்டியலிலிருந்து ஓர் உணவைச் சேர்க்கவும்.`,confirmOrder:`உணவு கிடைக்கிறதா என்று உறுதிசெய்து ஆர்டர் செய்ய அழைக்கவும்.`,copyList:`பட்டியலை நகலெடுக்க`,callOrder:`ஆர்டர் செய்ய அழைக்க`,listCopied:`பார்சல் பட்டியல் நகலெடுக்கப்பட்டது.`,added:`{dish} உங்கள் பட்டியலில் சேர்க்கப்பட்டது.`,removed:`{dish} உங்கள் பட்டியலிலிருந்து நீக்கப்பட்டது.`,quantity:`{dish} அளவு`,less:`{dish} அளவைக் குறைக்க`,more:`{dish} அளவைக் கூட்ட`,remove:`{dish} நீக்க`,storefront:`ஹோட்டல் பிஸ்மி கடைமுகப்பு`,shopTitle:`கடையைப் பாருங்கள்`,coming:`கடைமுகப்பின் 3D காட்சி விரைவில் வரும்.`,view:`3D காட்சியைப் பார்க்க`,loading:`கடைமுகப்பின் 3D காட்சி ஏற்றப்படுகிறது…`,modelA11y:{"interaction-prompt":`சுழற்ற அம்புக்குறி விசைகளையும், பெரிதாக்க அல்லது சிறிதாக்க Page Up அல்லது Page Down விசையையும் பயன்படுத்தவும்.`,left:`இடப்பக்கக் காட்சி`,right:`வலப்பக்கக் காட்சி`,front:`முன்பக்கக் காட்சி`,back:`பின்பக்கக் காட்சி`,"upper-left":`மேலிருந்து இடப்பக்கக் காட்சி`,"upper-right":`மேலிருந்து வலப்பக்கக் காட்சி`,"upper-front":`மேலிருந்து முன்பக்கக் காட்சி`,"upper-back":`மேலிருந்து பின்பக்கக் காட்சி`,"lower-left":`கீழிருந்து இடப்பக்கக் காட்சி`,"lower-right":`கீழிருந்து வலப்பக்கக் காட்சி`,"lower-front":`கீழிருந்து முன்பக்கக் காட்சி`,"lower-back":`கீழிருந்து பின்பக்கக் காட்சி`},reset:`காட்சியை மீட்டமைக்க`,controls:`கைப்பேசியில் சுழற்ற இழுக்கவும், பெரிதாக்க இரு விரல்களைப் பிரிக்கவும். கணினியில் சுழற்ற இழுக்கவும், பெரிதாக்க உருளையைச் சுழற்றவும்.`,address:`முகவரி`,phone:`தொலைபேசி`,service:`சேவை வகைகள்`,hours:`திறந்திருக்கும் நேரம்`,callHotel:`ஹோட்டல் பிஸ்மியை அழைக்க`,copyAddress:`முகவரியை நகலெடுக்க`,addressCopied:`முகவரி நகலெடுக்கப்பட்டது.`,copyFailed:`தானாக நகலெடுக்க முடியவில்லை. கீழே உள்ள உரையைத் தேர்ந்தெடுத்து நகலெடுக்கலாம்.`,copyText:`நகலெடுக்க வேண்டிய உரை`,done:`முடிந்தது`,maps:`Google Maps-இல் பார்க்க`,back:`மேலே செல்ல`}},r={arrow:`<path d="M4 12h15m-6-6 6 6-6 6"/>`,diagonal:`<path d="M6 18 18 6M8 6h10v10"/>`,up:`<path d="M12 20V5m-6 6 6-6 6 6"/>`,pin:`<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>`,phone:`<path d="M21 16.5v3a1.5 1.5 0 0 1-1.6 1.5A18 18 0 0 1 3 4.6 1.5 1.5 0 0 1 4.5 3h3A1.5 1.5 0 0 1 9 4.3l.5 3a1.5 1.5 0 0 1-.4 1.5l-1.6 1.6a14 14 0 0 0 6.1 6.1l1.6-1.6a1.5 1.5 0 0 1 1.5-.4l3 .5a1.5 1.5 0 0 1 1.3 1.5Z"/>`,cube:`<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10"/>`,globe:`<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>`,moon:`<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>`,bag:`<path d="M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 0 1 8 0v3"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,minus:`<path d="M5 12h14"/>`,close:`<path d="m6 6 12 12M18 6 6 18"/>`,copy:`<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>`,utensils:`<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18m13 0V3c-3 1-5 4-5 8v2h5"/>`,bowl:`<path d="M3 12h18a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8Zm2 0h14M9 20v2h6v-2M8 8c-2-2 2-3 0-5m4 5c-2-2 2-3 0-5m4 5c-2-2 2-3 0-5"/>`,reset:`<path d="M4 11a8 8 0 1 1 1.5 6M4 5v6h6"/>`},i=e=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${r[e]}</svg>`,a=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),o=e=>`./${e}`;function s(e,t,n=!0){return`<img src="${a(o(e))}" alt="${a(t)}" ${n?`loading="lazy"`:`fetchpriority="high"`} decoding="async">`}var c=`modulepreload`,l=function(e,t){return new URL(e,t).href},u={},d={},f=function(e){return e.pathname.endsWith(`.css`)},p=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},m=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=l(t,n);let r=s(t),i=f(r);return p(u,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?d[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:c,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete d[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(d[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function h(e,t){let n=e.startsWith(`data:`)?void 0:{Range:`bytes=0-11`},r=await fetch(e,{headers:n,signal:t});if(!r.ok||!r.body)return!1;let i=r.body.getReader(),a=[];try{for(;a.length<4;){let{value:e,done:t}=await i.read();if(t)break;a.push(...e.subarray(0,4-a.length))}return new TextDecoder().decode(Uint8Array.from(a))===`glTF`}finally{await i.cancel()}}function g(t,n,r){let i=t.querySelector(`#view-model`),a=t.querySelector(`#shop-fallback`),s=t.querySelector(`#viewer-stage`),c=t.querySelector(`#viewer-controls`),l=t.querySelector(`#shop-status`),u=t.querySelector(`#reset-view`),d;i.addEventListener(`click`,async()=>{if(i.getAttribute(`aria-disabled`)===`true`)return;let f=document.activeElement===i;i.setAttribute(`aria-disabled`,`true`),l.textContent=n.loading;let p,g,_=()=>{clearTimeout(g);let e=document.activeElement===u||document.activeElement===p;s.hidden=!0,c.hidden=!0,a.hidden=!1,i.hidden=!1,i.removeAttribute(`aria-disabled`),e&&i.focus(),p?.remove(),l.textContent=n.coming};try{let v=e.model.startsWith(`data:`)?e.model:o(e.model);if(!await h(v,AbortSignal.timeout(1e4))){_();return}let y=document.createElement(`canvas`).getContext(`webgl2`);if(!y){_();return}if(y.getExtension(`WEBGL_lose_context`)?.loseContext(),await m(()=>import(`./model-viewer-A_0EBOFm.js`),[],import.meta.url),!t.isConnected)return;p=document.createElement(`model-viewer`),p.setAttribute(`alt`,n.storefront),p.setAttribute(`aria-describedby`,`viewer-help`),p.setAttribute(`camera-controls`,``),p.setAttribute(`touch-action`,`pan-y`),p.setAttribute(`interaction-prompt`,`none`),p.setAttribute(`shadow-intensity`,`0.6`),p.setAttribute(`shadow-softness`,`0.85`),p.setAttribute(`camera-orbit`,`12deg 77deg 84%`),p.setAttribute(`field-of-view`,`32deg`),p.setAttribute(`loading`,`eager`),p.a11y=n.modelA11y??{"interaction-prompt":n.modelKeys};let b=document.createElement(`span`);b.slot=`pan-target`,b.className=`pan-marker`,p.append(b);for(let t of e.hotspots){let e=document.createElement(`span`);e.className=`hotspot`,e.slot=`hotspot-${t.id}`,e.dataset.position=t.position,e.dataset.normal=t.normal,e.textContent=t.label[r]||t.label.en,p.append(e)}p.addEventListener(`error`,_,{once:!0}),p.addEventListener(`load`,()=>{clearTimeout(g),p.isConnected&&(d={cameraOrbit:p.getCameraOrbit().toString(),cameraTarget:p.getCameraTarget().toString(),fieldOfView:`${p.getFieldOfView()}deg`},a.hidden=!0,c.hidden=!1,f&&document.activeElement===i&&u.focus({preventScroll:!0}),i.hidden=!0,l.textContent=e.modelNote?.[r]||e.modelNote?.en||``)},{once:!0}),s.hidden=!1,s.append(p),p.src=v,g=setTimeout(_,3e4)}catch{_()}}),u.addEventListener(`click`,()=>{let e=s.querySelector(`model-viewer`);if(e&&d){for(let[t,n]of Object.entries(d))e[t]===n?e.requestUpdate(t,null):e[t]=n;e.jumpCameraToGoal()}})}var _=document.querySelector(`#app`),v=[...t.lunch,...t.night],y=[`all`,`chicken`,`egg`,`veg`],b=[`lunch`,`night`],x=99;function S(e){try{return localStorage.getItem(`hotel-bismi-${e}`)}catch{return null}}function C(e,t){try{localStorage.setItem(`hotel-bismi-${e}`,t)}catch{}}function w(){let e=new Map;try{for(let[t,n]of JSON.parse(S(`takeaway`)||`[]`))v.some(e=>e.id===t)&&Number.isInteger(n)&&n>0&&e.set(t,Math.min(n,x))}catch{}return e}var T=S(`language`)===`ta`?`ta`:`en`,E=`lunch`,D=`all`,O=w(),k=new Intl.NumberFormat(`en-IN`,{style:`currency`,currency:`INR`,maximumFractionDigits:2,minimumFractionDigits:0}),A=e=>e[T]||e.en,j=e=>n[T][e],M=(e,t)=>j(e).replace(`{dish}`,A(t)),N=e=>a(j(e)),P=e=>_.querySelector(e),F=`target="_blank" rel="noopener noreferrer"`,I=(t,n=`directions`)=>`<a class="${t}" href="${a(e.directions)}" ${F}>${i(`pin`)}${N(n)}</a>`,L=(t,n,r=e.call)=>`<a class="${t}" href="${a(r)}">${i(`phone`)}${N(n)}</a>`;function R(){return`<a class="brand" href="#home"><span class="brand-mark">${i(`utensils`)}</span><span>${a(A(e.name))}</span></a>`}function z(){return`<div class="sign-art" aria-hidden="true">
    <div class="sign-grid"></div><i class="corner top-left"></i><i class="corner top-right"></i>
    <i class="corner bottom-left"></i><i class="corner bottom-right"></i>
    <div class="sign-plate"><span class="sign-star"></span><span class="sign-name" lang="ta">${a(e.name.ta)}</span><span class="sign-star"></span></div>
    <div class="sign-awning"></div><div class="sign-door"><b></b><b></b><b></b></div>
  </div>`}function B(){document.documentElement.lang=T,document.title=`${A(e.name)} · ${A(e.locality)}`,document.querySelector(`meta[name="description"]`).content=A(e.description);let t=A(e.name).split(` `),r=t.pop(),o=[[`home`,`home`],[`menu`,`menu`],[`shop`,`shop`],[`contact`,`contact`]],c=e.storefrontPhoto?s(e.storefrontPhoto,j(`storefront`)):``;_.innerHTML=`
    <a class="skip" href="#main">${N(`skip`)}</a>
    <header class="header">
      <div class="wrap header-inner">
        ${R()}
        <nav class="navigation" aria-label="${N(`nav`)}">${o.map(([e,t])=>`<a href="#${e}">${N(t)}</a>`).join(``)}</nav>
        <div class="language" role="group" aria-label="${N(`language`)}">
          ${i(`globe`)}
          <button type="button" lang="en" data-language="en" aria-pressed="${T===`en`}">English</button>
          <button type="button" lang="ta" data-language="ta" aria-pressed="${T===`ta`}">தமிழ்</button>
        </div>
      </div>
    </header>
    <main id="main" tabindex="-1">
      <section id="home" class="hero wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow locality"><span class="signal"></span>${a(A(e.locality))}</p>
          <h1 id="hero-title">${a(t.join(` `))} <span>${a(r)}</span></h1>
          <p class="tagline">${N(`tagline`)}</p>
          <div class="hero-actions">
            <a class="button primary" href="#menu">${N(`seeMenu`)}${i(`arrow`)}</a>
            <a class="button secondary" href="#shop">${i(`cube`)}${N(`explore`)}</a>
          </div>
          ${I(`text-link hero-directions`)}
        </div>
        <div class="hero-art${c?` has-photo`:``}">
          ${c?s(e.storefrontPhoto,j(`storefront`),!1):z()}
          <div class="art-footer"><span>${i(`pin`)}${a(A(e.locality))}</span><span class="art-dot"></span></div>
        </div>
      </section>

      <div class="service-strip">
        <div class="wrap service-inner">
          ${e.services.map(e=>`<span>${i(e.icon)}${a(A(e))}</span>`).join(`<span class="strip-dot"></span>`)}
        </div>
      </div>

      <section id="menu" class="wrap section" aria-labelledby="menu-title">
        <div class="section-heading">
          <span class="heading-line" aria-hidden="true"></span>
          <h2 id="menu-title">${N(`menuTitle`)}</h2>
        </div>
        <div class="menu-layout">
          <div class="menu-browser">
            <div class="tabs" role="tablist" aria-label="${N(`menu`)}">
              ${b.map(e=>`<button type="button" id="tab-${e}" role="tab" data-tab="${e}" aria-controls="menu-panel" aria-selected="${e===E}" tabindex="${e===E?`0`:`-1`}">${i(e===`lunch`?`sun`:`moon`)}${N(e)}</button>`).join(``)}
            </div>
            <div id="menu-panel" role="tabpanel" aria-labelledby="tab-${E}">
              <div class="filters" role="group" aria-labelledby="filter-label">
                <span id="filter-label">${N(`find`)}</span>
                <div class="filter-options">${y.map(e=>`<button type="button" data-filter="${e}" aria-pressed="${e===D}">${N(e)}</button>`).join(``)}</div>
              </div>
              <div id="dish-results"></div>
            </div>
          </div>
          <aside class="takeaway" aria-labelledby="list-title">
            <div class="takeaway-title"><span class="tile-icon">${i(`bag`)}</span><h3 id="list-title">${N(`list`)}</h3><span id="list-count" class="count"></span></div>
            <div id="order-items"></div>
            <p class="order-note">${N(`confirmOrder`)}</p>
            <p class="order-contact">${a(A(e.orderContact.name))} · <a href="${a(e.orderContact.call)}">${a(e.orderContact.phone)}</a></p>
            <div class="list-actions">
              <button id="copy-list" type="button" class="button secondary">${i(`copy`)}${N(`copyList`)}</button>
              ${L(`button primary`,`callOrder`,e.orderContact.call)}
            </div>
          </aside>
        </div>
      </section>

      <section id="shop" class="shop-band" aria-labelledby="shop-title">
        <div class="wrap section shop-layout">
          <div class="shop-copy">
            <p class="eyebrow"><span class="heading-line"></span>${N(`shop`)}</p>
            <h2 id="shop-title">${N(`shopTitle`)}</h2>
            <p id="shop-status" role="status">${e.modelNote?a(A(e.modelNote)):N(`coming`)}</p>
            <button id="view-model" class="button primary" type="button">${i(`cube`)}${N(`view`)}</button>
            <div id="viewer-controls" hidden>
              <p id="viewer-help">${N(`controls`)}</p>
              <button id="reset-view" class="button secondary" type="button">${i(`reset`)}${N(`reset`)}</button>
            </div>
          </div>
          <div class="shop-media">
            <div id="shop-fallback" class="shop-fallback">${c||z()}</div>
            <div id="viewer-stage" hidden></div>
          </div>
        </div>
      </section>

      <section id="contact" class="wrap section" aria-labelledby="contact-title">
        <div class="section-heading">
          <p class="eyebrow"><span class="heading-line"></span>${a(A(e.locality))}</p>
          <h2 id="contact-title">${N(`contact`)}</h2>
        </div>
        <div class="contact-grid">
          <div class="contact-card">
            <span class="tile-icon">${i(`pin`)}</span><h3>${N(`address`)}</h3>
            <address>${a(A(e.address))}</address>
            <a class="text-link" href="${a(e.maps)}" ${F}>${N(`maps`)}${i(`diagonal`)}</a>
          </div>
          <div class="contact-card">
            <span class="tile-icon">${i(`phone`)}</span><h3>${N(`phone`)}</h3>
            <a class="phone-number" href="${a(e.call)}">${a(e.phone)}</a>
          </div>
          <div class="contact-card">
            <span class="tile-icon">${i(`utensils`)}</span><h3>${N(`service`)}</h3>
            <p>${a(new Intl.ListFormat(T).format(e.services.map(A)))}</p>
            ${e.hours.length?`<h3>${N(`hours`)}</h3><ul>${e.hours.map(e=>`<li>${a(A(e))}</li>`).join(``)}</ul>`:``}
          </div>
        </div>
        <div class="contact-actions">
          ${L(`button primary`,`callHotel`)}
          ${I(`button secondary`)}
          <button id="copy-address" class="button secondary" type="button">${i(`copy`)}${N(`copyAddress`)}</button>
        </div>
      </section>
    </main>
    <footer class="footer"><div class="wrap footer-inner">
      ${R()}
      <a class="text-link" href="#home">${N(`back`)}${i(`up`)}</a>
    </div></footer>
    <nav class="quick-actions" aria-label="${N(`quick`)}">
      ${L(`button secondary`,`call`)}
      ${I(`button primary`,`shortDirections`)}
    </nav>
    <div id="announcer" class="sr-only" role="status" aria-atomic="true"></div>
    <div id="toast" class="toast" aria-hidden="true" hidden></div>
    <dialog id="copy-dialog" aria-labelledby="copy-dialog-title">
      <h3 id="copy-dialog-title">${N(`copyText`)}</h3><p>${N(`copyFailed`)}</p>
      <textarea aria-label="${N(`copyText`)}" readonly></textarea>
      <form method="dialog"><button type="submit" class="button secondary">${i(`close`)}${N(`done`)}</button></form>
    </dialog>`,V(),H(),g(P(`#shop`),n[T],T),P(`#copy-list`).addEventListener(`click`,()=>{if(!O.size)return;let t=[...O].map(([e,t])=>`${t} × ${A(v.find(t=>t.id===e))}`);G([A(e.name),j(`list`),...t].join(`
`),`listCopied`)}),P(`#copy-address`).addEventListener(`click`,()=>G(A(e.address),`addressCopied`)),q()}function V(){for(let e of _.querySelectorAll(`[data-tab]`)){let t=e.dataset.tab===E;e.setAttribute(`aria-selected`,t),e.tabIndex=t?0:-1}P(`#menu-panel`).setAttribute(`aria-labelledby`,`tab-${E}`);for(let e of _.querySelectorAll(`[data-filter]`))e.setAttribute(`aria-pressed`,e.dataset.filter===D);let e=t[E].filter(e=>D===`all`||e.category===D);P(`#dish-results`).innerHTML=e.length?`<ul class="dish-list">${e.map(e=>`<li class="dish">
        <span class="dish-icon">${e.photo?s(e.photo,A(e)):i(`bowl`)}</span>
        <div class="dish-info"><h3>${a(A(e))}</h3><p>${N(e.category)}</p></div>
        ${typeof e.price==`number`?`<span class="price">${a(k.format(e.price))}</span>`:``}
        <button class="add" type="button" data-add="${a(e.id)}" aria-label="${a(M(`addDish`,e))}">${i(`plus`)}<span>${N(`add`)}</span></button>
      </li>`).join(``)}</ul>`:`<div class="empty-results"><p>${N(`noDishes`)}</p><button type="button" class="button secondary" data-filter="all">${N(`showAll`)}</button></div>`}function H(){P(`#list-count`).textContent=[...O.values()].reduce((e,t)=>e+t,0),P(`#copy-list`).disabled=O.size===0,P(`#order-items`).innerHTML=O.size?`<ul class="order-list">${[...O].map(([e,t])=>{let n=v.find(t=>t.id===e),r=(t,r,o,s)=>`<button type="button" class="icon-button" data-item="${a(e)}" data-action="${t}" aria-label="${a(M(o,n))}" ${s?`aria-disabled="true"`:``}>${i(r)}</button>`;return`<li class="order-item"><span class="order-name">${a(A(n))}</span>
          <div class="quantity">
            ${r(`less`,`minus`,`less`,t===1)}
            <span aria-label="${a(M(`quantity`,n))}">${t}</span>
            ${r(`more`,`plus`,`more`,t===x)}
          </div>
          ${r(`remove`,`close`,`remove`)}
        </li>`}).join(``)}</ul>`:`<p class="list-empty">${N(`listEmpty`)}</p>`}var U;function W(e,t=!1){if(P(`#announcer`).textContent=e,t){clearTimeout(U);let t=P(`#toast`);t.textContent=e,t.hidden=!1,U=setTimeout(()=>{t.hidden=!0},2500)}}async function G(e,t){try{await navigator.clipboard.writeText(e),W(j(t),!0)}catch{let t=P(`#copy-dialog`),n=t.querySelector(`textarea`);n.value=e,t.showModal(),n.focus(),n.select()}}function K(e,t,n){let r=v.find(t=>t.id===e),i=O.get(e)||0;if(!r||n.getAttribute(`aria-disabled`)===`true`)return;let a=n===document.activeElement&&t!==`add`;t===`remove`?(O.delete(e),W(M(`removed`,r))):(O.set(e,t===`less`?i-1:Math.min(i+1,x)),t===`add`?W(M(`added`,r),!0):W(`${A(r)}: ${O.get(e)}`)),C(`takeaway`,JSON.stringify([...O])),H(),a&&(P(`[data-item="${e}"][data-action="${t}"]`)||P(`[data-item]`)||P(`[data-add="${e}"]`)||P(`#tab-${E}`)).focus()}function q(){let e=[`#home`,`#menu`,`#shop`,`#contact`].includes(location.hash)?location.hash:`#home`;for(let t of _.querySelectorAll(`.navigation a`))t.hash===e?t.setAttribute(`aria-current`,`location`):t.removeAttribute(`aria-current`)}_.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset;n.language&&n.language!==T?(T=n.language,C(`language`,T),B(),P(`[data-language="${T}"]`).focus({preventScroll:!0})):n.tab?(E=n.tab,V()):n.filter?(D=n.filter,V(),t.isConnected||P(`.filter-options [data-filter="all"]`).focus()):(n.add||n.item)&&K(n.add||n.item,n.action||`add`,t)}),_.addEventListener(`keydown`,e=>{if(!e.target.matches(`[role="tab"]`))return;let t=e.key;[`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(t)&&(e.preventDefault(),E=t===`Home`?`lunch`:t===`End`?`night`:b[1-b.indexOf(E)],V(),P(`#tab-${E}`).focus())}),window.addEventListener(`hashchange`,q),B();