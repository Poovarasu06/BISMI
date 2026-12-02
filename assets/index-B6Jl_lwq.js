(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new URL(`hotel-bismi-logo-BMiHUG5h.png`,import.meta.url).href,t={name:{en:`Hotel Bismi`,ta:`ஹோட்டல் பிஸ்மி`},locality:{en:`Bahour, Puducherry`,ta:`பாகூர், புதுச்சேரி`},address:{en:`West St, Bahour, Puducherry 607402`,ta:`மேற்குத் தெரு, பாகூர், புதுச்சேரி 607402`},postalAddress:{streetAddress:`West St`,addressLocality:`Bahour`,addressRegion:`Puducherry`,postalCode:`607402`,addressCountry:`IN`},phone:`085267 54902`,call:`tel:+918526754902`,orderContact:{name:{en:`Minkaz`,ta:`மின்காஸ்`},phone:`6380281343`,call:`tel:+916380281343`},services:[{icon:`utensils`,en:`Dine-in`,ta:`உள்ளே சாப்பிட`},{icon:`bag`,en:`Takeaway`,ta:`பார்சல்`}],maps:`https://www.google.com/maps/place/HOTEL+BISMI/@11.8096479,79.7017439,13z/data=!4m10!1m2!2m1!1sHOTEL+BISMI!3m6!1s0x3a549fe651e3bde7:0x9e38215b82c9d46c!8m2!3d11.8095564!4d79.7429441!15sCgtIT1RFTCBCSVNNSVoNIgtob3RlbCBiaXNtaZIBFGZhc3RfZm9vZF9yZXN0YXVyYW504AEA!16s%2Fg%2F11t9_6wy1t?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D`,directions:`https://www.google.com/maps/dir/?api=1&destination=11.8095564%2C79.7429441`,geo:{latitude:11.8095564,longitude:79.7429441},description:{en:`Hotel Bismi in Bahour, Puducherry. Chicken and egg biriyani for lunch, fried rice, noodles and Chicken 65 at night. Dine in or call for takeaway.`,ta:`புதுச்சேரி பாகூரில் ஹோட்டல் பிஸ்மி. மதியம் சிக்கன் மற்றும் முட்டை பிரியாணி. இரவில் ஃப்ரைட் ரைஸ், நூடுல்ஸ், சிக்கன் 65. இங்கே சாப்பிடலாம் அல்லது பார்சலுக்கு அழைக்கலாம்.`},hours:[],storefrontPhoto:``,model:`models/hotel-bismi.glb`,modelNote:{en:`Illustrative storefront model based on reference photos.`,ta:`குறிப்புப் படங்களின் அடிப்படையில் உருவாக்கிய கடைமுகப்பு மாதிரி.`},hotspots:[]},n={lunch:[{id:`chicken-biriyani`,category:`chicken`,price:100,en:`Chicken Biriyani`,ta:`சிக்கன் பிரியாணி`},{id:`egg-biriyani`,category:`egg`,price:100,en:`Egg Biriyani`,ta:`முட்டை பிரியாணி`}],night:[{id:`chicken-fried-rice`,category:`chicken`,price:90,en:`Chicken Fried Rice`,ta:`சிக்கன் ஃப்ரைட் ரைஸ்`},{id:`egg-fried-rice`,category:`egg`,price:70,en:`Egg Fried Rice`,ta:`முட்டை ஃப்ரைட் ரைஸ்`},{id:`veg-fried-rice`,category:`veg`,price:60,en:`Veg Fried Rice`,ta:`வெஜ் ஃப்ரைட் ரைஸ்`},{id:`chicken-fried-noodles`,category:`chicken`,price:90,en:`Chicken Fried Noodles`,ta:`சிக்கன் ஃப்ரைட் நூடுல்ஸ்`},{id:`egg-fried-noodles`,category:`egg`,price:70,en:`Egg Fried Noodles`,ta:`முட்டை ஃப்ரைட் நூடுல்ஸ்`},{id:`veg-fried-noodles`,category:`veg`,price:60,en:`Veg Fried Noodles`,ta:`வெஜ் ஃப்ரைட் நூடுல்ஸ்`},{id:`chicken-65`,category:`chicken`,price:90,en:`Chicken 65`,ta:`சிக்கன் 65`}]},r={en:{skip:`Skip to content`,nav:`Main navigation`,quick:`Quick actions`,language:`Language`,home:`Home`,menu:`Menu`,shop:`3D Shop`,contact:`Contact Us`,tagline:`Lunch biriyani. Night-time favourites.`,seeMenu:`See the Menu`,explore:`Explore the Shop`,directions:`Get Directions`,call:`Call`,shortDirections:`Directions`,lunch:`Lunch`,night:`Night`,menuTitle:`Explore the menu`,find:`Find My Dish`,all:`All`,chicken:`Chicken`,egg:`Egg`,veg:`Veg`,noDishes:`No matching dishes in this tab.`,showAll:`View all dishes`,add:`Add`,addDish:`Add {dish} to takeaway list`,list:`My Takeaway List`,listEmpty:`Your list is empty. Add a dish from the menu to get started.`,orderTotal:`Order total`,confirmPrice:`Call to confirm the total.`,confirmOrder:`Call to confirm availability and place your order.`,copyList:`Copy List`,callOrder:`Call to Order`,listCopied:`Takeaway list copied.`,added:`{dish} added to your list.`,removed:`{dish} removed from your list.`,quantity:`Quantity for {dish}`,less:`Decrease quantity of {dish}`,more:`Increase quantity of {dish}`,remove:`Remove {dish}`,storefront:`Hotel Bismi storefront`,shopTitle:`Explore the shop`,coming:`3D storefront coming soon.`,view:`View in 3D`,loading:`Loading the 3D storefront…`,modelFailed:`Could not load the 3D storefront. Tap View in 3D to try again.`,modelUnsupported:`3D is unavailable in this browser. Try a browser with WebGL 2 support.`,modelKeys:`Use the arrow keys to rotate and Page Up or Page Down to zoom.`,reset:`Reset View`,controls:`On a phone, drag to rotate and pinch to zoom. On desktop, drag to rotate and scroll to zoom.`,address:`Address`,phone:`Phone`,service:`Service options`,hours:`Opening hours`,callHotel:`Call Hotel Bismi`,copyAddress:`Copy Address`,addressCopied:`Address copied.`,copyFailed:`Could not copy automatically. You can select and copy the text below.`,copyText:`Text to copy`,done:`Done`,maps:`View on Google Maps`,back:`Back to top`},ta:{skip:`உள்ளடக்கத்திற்குச் செல்லவும்`,nav:`முதன்மை வழிசெலுத்தல்`,quick:`விரைவுச் செயல்கள்`,language:`மொழி`,home:`முகப்பு`,menu:`உணவுப் பட்டியல்`,shop:`3D கடை`,contact:`தொடர்புக்கு`,tagline:`மதியத்தில் பிரியாணி. இரவில் பிடித்த உணவுகள்.`,seeMenu:`உணவுப் பட்டியலைப் பாருங்கள்`,explore:`கடையைப் பாருங்கள்`,directions:`வழியைப் பார்க்க`,call:`அழைக்க`,shortDirections:`வழி`,lunch:`மதியம்`,night:`இரவு`,menuTitle:`உணவுப் பட்டியல்`,find:`உணவைத் தேர்ந்தெடுக்க`,all:`அனைத்தும்`,chicken:`சிக்கன்`,egg:`முட்டை`,veg:`சைவம்`,noDishes:`இந்தப் பிரிவில் பொருந்தும் உணவுகள் இல்லை.`,showAll:`எல்லா உணவுகளையும் பார்க்க`,add:`சேர்`,addDish:`பார்சல் பட்டியலில் {dish} சேர்க்க`,list:`எனது பார்சல் பட்டியல்`,listEmpty:`உங்கள் பட்டியல் காலியாக உள்ளது. உணவுப் பட்டியலிலிருந்து ஓர் உணவைச் சேர்க்கவும்.`,orderTotal:`மொத்தத் தொகை`,confirmPrice:`மொத்தத் தொகையை உறுதிசெய்ய அழைக்கவும்.`,confirmOrder:`உணவு கிடைக்கிறதா என்று உறுதிசெய்து ஆர்டர் செய்ய அழைக்கவும்.`,copyList:`பட்டியலை நகலெடுக்க`,callOrder:`ஆர்டர் செய்ய அழைக்க`,listCopied:`பார்சல் பட்டியல் நகலெடுக்கப்பட்டது.`,added:`{dish} உங்கள் பட்டியலில் சேர்க்கப்பட்டது.`,removed:`{dish} உங்கள் பட்டியலிலிருந்து நீக்கப்பட்டது.`,quantity:`{dish} அளவு`,less:`{dish} அளவைக் குறைக்க`,more:`{dish} அளவைக் கூட்ட`,remove:`{dish} நீக்க`,storefront:`ஹோட்டல் பிஸ்மி கடைமுகப்பு`,shopTitle:`கடையைப் பாருங்கள்`,coming:`கடைமுகப்பின் 3D காட்சி விரைவில் வரும்.`,view:`3D காட்சியைப் பார்க்க`,loading:`கடைமுகப்பின் 3D காட்சி ஏற்றப்படுகிறது…`,modelFailed:`3D கடைமுகப்பை ஏற்ற முடியவில்லை. மீண்டும் முயல 3D காட்சியைப் பார்க்க என்பதைத் தட்டவும்.`,modelUnsupported:`இந்த உலாவியில் 3D கிடைக்கவில்லை. WebGL 2 ஆதரவுள்ள உலாவியைப் பயன்படுத்தவும்.`,modelA11y:{"interaction-prompt":`சுழற்ற அம்புக்குறி விசைகளையும், பெரிதாக்க அல்லது சிறிதாக்க Page Up அல்லது Page Down விசையையும் பயன்படுத்தவும்.`,left:`இடப்பக்கக் காட்சி`,right:`வலப்பக்கக் காட்சி`,front:`முன்பக்கக் காட்சி`,back:`பின்பக்கக் காட்சி`,"upper-left":`மேலிருந்து இடப்பக்கக் காட்சி`,"upper-right":`மேலிருந்து வலப்பக்கக் காட்சி`,"upper-front":`மேலிருந்து முன்பக்கக் காட்சி`,"upper-back":`மேலிருந்து பின்பக்கக் காட்சி`,"lower-left":`கீழிருந்து இடப்பக்கக் காட்சி`,"lower-right":`கீழிருந்து வலப்பக்கக் காட்சி`,"lower-front":`கீழிருந்து முன்பக்கக் காட்சி`,"lower-back":`கீழிருந்து பின்பக்கக் காட்சி`},reset:`காட்சியை மீட்டமைக்க`,controls:`கைப்பேசியில் சுழற்ற இழுக்கவும், பெரிதாக்க இரு விரல்களைப் பிரிக்கவும். கணினியில் சுழற்ற இழுக்கவும், பெரிதாக்க உருளையைச் சுழற்றவும்.`,address:`முகவரி`,phone:`தொலைபேசி`,service:`சேவை வகைகள்`,hours:`திறந்திருக்கும் நேரம்`,callHotel:`ஹோட்டல் பிஸ்மியை அழைக்க`,copyAddress:`முகவரியை நகலெடுக்க`,addressCopied:`முகவரி நகலெடுக்கப்பட்டது.`,copyFailed:`தானாக நகலெடுக்க முடியவில்லை. கீழே உள்ள உரையைத் தேர்ந்தெடுத்து நகலெடுக்கலாம்.`,copyText:`நகலெடுக்க வேண்டிய உரை`,done:`முடிந்தது`,maps:`Google Maps-இல் பார்க்க`,back:`மேலே செல்ல`}},i={arrow:`<path d="M4 12h15m-6-6 6 6-6 6"/>`,diagonal:`<path d="M6 18 18 6M8 6h10v10"/>`,up:`<path d="M12 20V5m-6 6 6-6 6 6"/>`,pin:`<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>`,phone:`<path d="M21 16.5v3a1.5 1.5 0 0 1-1.6 1.5A18 18 0 0 1 3 4.6 1.5 1.5 0 0 1 4.5 3h3A1.5 1.5 0 0 1 9 4.3l.5 3a1.5 1.5 0 0 1-.4 1.5l-1.6 1.6a14 14 0 0 0 6.1 6.1l1.6-1.6a1.5 1.5 0 0 1 1.5-.4l3 .5a1.5 1.5 0 0 1 1.3 1.5Z"/>`,cube:`<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10"/>`,globe:`<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>`,moon:`<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>`,bag:`<path d="M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 0 1 8 0v3"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,minus:`<path d="M5 12h14"/>`,close:`<path d="m6 6 12 12M18 6 6 18"/>`,copy:`<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>`,utensils:`<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18m13 0V3c-3 1-5 4-5 8v2h5"/>`,bowl:`<path d="M3 12h18a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8Zm2 0h14M9 20v2h6v-2M8 8c-2-2 2-3 0-5m4 5c-2-2 2-3 0-5m4 5c-2-2 2-3 0-5"/>`,reset:`<path d="M4 11a8 8 0 1 1 1.5 6M4 5v6h6"/>`},a=e=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${i[e]}</svg>`,o=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),s=e=>`./${e}`;function c(e,t,n=!0){return`<img src="${o(s(e))}" alt="${o(t)}" ${n?`loading="lazy"`:`fetchpriority="high"`} decoding="async">`}var l=`modulepreload`,u=function(e,t){return new URL(e,t).href},d={},f={},p=function(e){return e.pathname.endsWith(`.css`)},m=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},h=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=u(t,n);let r=s(t),i=p(r);return m(d,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?f[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:l,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete f[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(f[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function g(e,t){let n=await fetch(e,{signal:t});if(n.status===404)return null;if(!n.ok)throw Error(`Model download failed`);let r=await n.arrayBuffer();return r.byteLength<12||new DataView(r).getUint32(0,!0)!==0x46546c67?null:r}function _(e,n,r){let i=e.querySelector(`#view-model`),a=e.querySelector(`#shop-fallback`),o=e.querySelector(`#viewer-stage`),c=e.querySelector(`#viewer-controls`),l=e.querySelector(`#shop-status`),u=e.querySelector(`#reset-view`),d;i.addEventListener(`click`,async()=>{if(i.getAttribute(`aria-disabled`)===`true`)return;let f=document.activeElement===i;i.setAttribute(`aria-disabled`,`true`),l.textContent=n.loading;let p,m,_=new AbortController,v=setTimeout(()=>b(),45e3),y=()=>{m&&URL.revokeObjectURL(m),m=void 0},b=(e=n.modelFailed)=>{clearTimeout(v),_.abort(),y();let t=document.activeElement===u||document.activeElement===p;o.hidden=!0,c.hidden=!0,a.hidden=!1,i.hidden=!1,i.removeAttribute(`aria-disabled`),t&&i.focus(),p?.remove(),l.textContent=e};try{if(!document.createElement(`canvas`).getContext(`webgl2`)){b(n.modelUnsupported);return}let x=await g(t.model.startsWith(`data:`)?t.model:s(t.model),_.signal);if(!x){b(n.coming);return}if(await h(()=>import(`./model-viewer-A_0EBOFm.js`),[],import.meta.url),!e.isConnected||_.signal.aborted){clearTimeout(v);return}p=document.createElement(`model-viewer`),p.setAttribute(`alt`,n.storefront),p.setAttribute(`aria-describedby`,`viewer-help`),p.setAttribute(`camera-controls`,``),p.setAttribute(`touch-action`,`pan-y`),p.setAttribute(`interaction-prompt`,`none`),p.setAttribute(`shadow-intensity`,`0.6`),p.setAttribute(`shadow-softness`,`0.85`),p.setAttribute(`camera-orbit`,`12deg 77deg 84%`),p.setAttribute(`field-of-view`,`32deg`),p.setAttribute(`loading`,`eager`),p.a11y=n.modelA11y??{"interaction-prompt":n.modelKeys};let S=document.createElement(`span`);S.slot=`pan-target`,S.className=`pan-marker`,p.append(S);for(let e of t.hotspots){let t=document.createElement(`span`);t.className=`hotspot`,t.slot=`hotspot-${e.id}`,t.dataset.position=e.position,t.dataset.normal=e.normal,t.textContent=e.label[r]||e.label.en,p.append(t)}p.addEventListener(`error`,e=>{b(e.detail?.type===`webglcontextlost`?n.modelUnsupported:n.modelFailed)},{once:!0}),p.addEventListener(`load`,()=>{clearTimeout(v),y(),p.isConnected&&(d={cameraOrbit:p.getCameraOrbit().toString(),cameraTarget:p.getCameraTarget().toString(),fieldOfView:`${p.getFieldOfView()}deg`},a.hidden=!0,c.hidden=!1,f&&document.activeElement===i&&u.focus({preventScroll:!0}),i.hidden=!0,l.textContent=t.modelNote?.[r]||t.modelNote?.en||``)},{once:!0}),o.hidden=!1,o.append(p),m=URL.createObjectURL(new Blob([x],{type:`model/gltf-binary`})),p.src=m}catch{b()}}),u.addEventListener(`click`,()=>{let e=o.querySelector(`model-viewer`);if(e&&d){for(let[t,n]of Object.entries(d))e[t]===n?e.requestUpdate(t,null):e[t]=n;e.jumpCameraToGoal()}})}var v=document.querySelector(`#app`),y=[...n.lunch,...n.night],b=[`all`,`chicken`,`egg`,`veg`],x=[`lunch`,`night`],S=99;function C(e){try{return localStorage.getItem(`hotel-bismi-${e}`)}catch{return null}}function w(e,t){try{localStorage.setItem(`hotel-bismi-${e}`,t)}catch{}}function T(){let e=new Map;try{for(let[t,n]of JSON.parse(C(`takeaway`)||`[]`))y.some(e=>e.id===t)&&Number.isInteger(n)&&n>0&&e.set(t,Math.min(n,S))}catch{}return e}var E=C(`language`)===`ta`?`ta`:`en`,D=`lunch`,O=`all`,k=T(),A=new Intl.NumberFormat(`en-IN`,{style:`currency`,currency:`INR`,maximumFractionDigits:2,minimumFractionDigits:0}),j=e=>e[E]||e.en,M=e=>r[E][e],N=(e,t)=>M(e).replace(`{dish}`,j(t)),P=e=>o(M(e)),F=e=>v.querySelector(e),I=`target="_blank" rel="noopener noreferrer"`,L=(e,n=`directions`)=>`<a class="${e}" href="${o(t.directions)}" ${I}>${a(`pin`)}${P(n)}</a>`,R=(e,n,r=t.call)=>`<a class="${e}" href="${o(r)}">${a(`phone`)}${P(n)}</a>`;function z(){return`<a class="brand" href="#home"><img class="brand-mark" src="${o(e)}" alt="" width="36" height="36"><span>${o(j(t.name))}</span></a>`}function B(){return`<div class="sign-art" aria-hidden="true">
    <div class="sign-grid"></div><i class="corner top-left"></i><i class="corner top-right"></i>
    <i class="corner bottom-left"></i><i class="corner bottom-right"></i>
    <div class="sign-plate"><span class="sign-star"></span><span class="sign-name" lang="ta">${o(t.name.ta)}</span><span class="sign-star"></span></div>
    <div class="sign-awning"></div><div class="sign-door"><b></b><b></b><b></b></div>
  </div>`}function V(){document.documentElement.lang=E,document.title=`${j(t.name)} · ${j(t.locality)}`,document.querySelector(`meta[name="description"]`).content=j(t.description);let e=j(t.name).split(` `),n=e.pop(),i=[[`home`,`home`],[`menu`,`menu`],[`shop`,`shop`],[`contact`,`contact`]],s=t.storefrontPhoto?c(t.storefrontPhoto,M(`storefront`)):``;v.innerHTML=`
    <a class="skip" href="#main">${P(`skip`)}</a>
    <header class="header">
      <div class="wrap header-inner">
        ${z()}
        <nav class="navigation" aria-label="${P(`nav`)}">${i.map(([e,t])=>`<a href="#${e}">${P(t)}</a>`).join(``)}</nav>
        <div class="language" role="group" aria-label="${P(`language`)}">
          ${a(`globe`)}
          <button type="button" lang="en" data-language="en" aria-pressed="${E===`en`}">English</button>
          <button type="button" lang="ta" data-language="ta" aria-pressed="${E===`ta`}">தமிழ்</button>
        </div>
      </div>
    </header>
    <main id="main" tabindex="-1">
      <section id="home" class="hero wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow locality"><span class="signal"></span>${o(j(t.locality))}</p>
          <h1 id="hero-title">${o(e.join(` `))} <span>${o(n)}</span></h1>
          <p class="tagline">${P(`tagline`)}</p>
          <div class="hero-actions">
            <a class="button primary" href="#menu">${P(`seeMenu`)}${a(`arrow`)}</a>
            <a class="button secondary" href="#shop">${a(`cube`)}${P(`explore`)}</a>
          </div>
          ${L(`text-link hero-directions`)}
        </div>
        <div class="hero-art${s?` has-photo`:``}">
          ${s?c(t.storefrontPhoto,M(`storefront`),!1):B()}
          <div class="art-footer"><span>${a(`pin`)}${o(j(t.locality))}</span><span class="art-dot"></span></div>
        </div>
      </section>

      <div class="service-strip">
        <div class="wrap service-inner">
          ${t.services.map(e=>`<span>${a(e.icon)}${o(j(e))}</span>`).join(`<span class="strip-dot"></span>`)}
        </div>
      </div>

      <section id="menu" class="wrap section" aria-labelledby="menu-title">
        <div class="section-heading">
          <span class="heading-line" aria-hidden="true"></span>
          <h2 id="menu-title">${P(`menuTitle`)}</h2>
        </div>
        <div class="menu-layout">
          <div class="menu-browser">
            <div class="tabs" role="tablist" aria-label="${P(`menu`)}">
              ${x.map(e=>`<button type="button" id="tab-${e}" role="tab" data-tab="${e}" aria-controls="menu-panel" aria-selected="${e===D}" tabindex="${e===D?`0`:`-1`}">${a(e===`lunch`?`sun`:`moon`)}${P(e)}</button>`).join(``)}
            </div>
            <div id="menu-panel" role="tabpanel" aria-labelledby="tab-${D}">
              <div class="filters" role="group" aria-labelledby="filter-label">
                <span id="filter-label">${P(`find`)}</span>
                <div class="filter-options">${b.map(e=>`<button type="button" data-filter="${e}" aria-pressed="${e===O}">${P(e)}</button>`).join(``)}</div>
              </div>
              <div id="dish-results"></div>
            </div>
          </div>
          <aside class="takeaway" aria-labelledby="list-title">
            <div class="takeaway-title"><span class="tile-icon">${a(`bag`)}</span><h3 id="list-title">${P(`list`)}</h3><span id="list-count" class="count"></span></div>
            <div id="order-items"></div>
            <p id="order-total" class="order-total" aria-live="polite" aria-atomic="true"></p>
            <p class="order-note">${P(`confirmOrder`)}</p>
            <p class="order-contact">${o(j(t.orderContact.name))} · <a href="${o(t.orderContact.call)}">${o(t.orderContact.phone)}</a></p>
            <div class="list-actions">
              <button id="copy-list" type="button" class="button secondary">${a(`copy`)}${P(`copyList`)}</button>
              ${R(`button primary`,`callOrder`,t.orderContact.call)}
            </div>
          </aside>
        </div>
      </section>

      <section id="shop" class="shop-band" aria-labelledby="shop-title">
        <div class="wrap section shop-layout">
          <div class="shop-copy">
            <p class="eyebrow"><span class="heading-line"></span>${P(`shop`)}</p>
            <h2 id="shop-title">${P(`shopTitle`)}</h2>
            <p id="shop-status" role="status">${t.modelNote?o(j(t.modelNote)):P(`coming`)}</p>
            <button id="view-model" class="button primary" type="button">${a(`cube`)}${P(`view`)}</button>
            <div id="viewer-controls" hidden>
              <p id="viewer-help">${P(`controls`)}</p>
              <button id="reset-view" class="button secondary" type="button">${a(`reset`)}${P(`reset`)}</button>
            </div>
          </div>
          <div class="shop-media">
            <div id="shop-fallback" class="shop-fallback">${s||B()}</div>
            <div id="viewer-stage" hidden></div>
          </div>
        </div>
      </section>

      <section id="contact" class="wrap section" aria-labelledby="contact-title">
        <div class="section-heading">
          <p class="eyebrow"><span class="heading-line"></span>${o(j(t.locality))}</p>
          <h2 id="contact-title">${P(`contact`)}</h2>
        </div>
        <div class="contact-grid">
          <div class="contact-card">
            <span class="tile-icon">${a(`pin`)}</span><h3>${P(`address`)}</h3>
            <address>${o(j(t.address))}</address>
            <a class="text-link" href="${o(t.maps)}" ${I}>${P(`maps`)}${a(`diagonal`)}</a>
          </div>
          <div class="contact-card">
            <span class="tile-icon">${a(`phone`)}</span><h3>${P(`phone`)}</h3>
            <a class="phone-number" href="${o(t.call)}">${o(t.phone)}</a>
          </div>
          <div class="contact-card">
            <span class="tile-icon">${a(`utensils`)}</span><h3>${P(`service`)}</h3>
            <p>${o(new Intl.ListFormat(E).format(t.services.map(j)))}</p>
            ${t.hours.length?`<h3>${P(`hours`)}</h3><ul>${t.hours.map(e=>`<li>${o(j(e))}</li>`).join(``)}</ul>`:``}
          </div>
        </div>
        <div class="contact-actions">
          ${R(`button primary`,`callHotel`)}
          ${L(`button secondary`)}
          <button id="copy-address" class="button secondary" type="button">${a(`copy`)}${P(`copyAddress`)}</button>
        </div>
      </section>
    </main>
    <footer class="footer"><div class="wrap footer-inner">
      ${z()}
      <a class="text-link" href="#home">${P(`back`)}${a(`up`)}</a>
    </div></footer>
    <nav class="quick-actions" aria-label="${P(`quick`)}">
      ${R(`button secondary`,`call`)}
      ${L(`button primary`,`shortDirections`)}
    </nav>
    <div id="announcer" class="sr-only" role="status" aria-atomic="true"></div>
    <div id="toast" class="toast" aria-hidden="true" hidden></div>
    <dialog id="copy-dialog" aria-labelledby="copy-dialog-title">
      <h3 id="copy-dialog-title">${P(`copyText`)}</h3><p>${P(`copyFailed`)}</p>
      <textarea aria-label="${P(`copyText`)}" readonly></textarea>
      <form method="dialog"><button type="submit" class="button secondary">${a(`close`)}${P(`done`)}</button></form>
    </dialog>`,H(),U(),_(F(`#shop`),r[E],E),F(`#copy-list`).addEventListener(`click`,()=>{if(!k.size)return;let e=[...k].map(([e,t])=>`${t} × ${j(y.find(t=>t.id===e))}`);K([j(t.name),M(`list`),...e].join(`
`),`listCopied`)}),F(`#copy-address`).addEventListener(`click`,()=>K(j(t.address),`addressCopied`)),J()}function H(){for(let e of v.querySelectorAll(`[data-tab]`)){let t=e.dataset.tab===D;e.setAttribute(`aria-selected`,t),e.tabIndex=t?0:-1}F(`#menu-panel`).setAttribute(`aria-labelledby`,`tab-${D}`);for(let e of v.querySelectorAll(`[data-filter]`))e.setAttribute(`aria-pressed`,e.dataset.filter===O);let e=n[D].filter(e=>O===`all`||e.category===O);F(`#dish-results`).innerHTML=e.length?`<ul class="dish-list">${e.map(e=>`<li class="dish">
        <span class="dish-icon">${e.photo?c(e.photo,j(e)):a(`bowl`)}</span>
        <div class="dish-info"><h3>${o(j(e))}</h3><p>${P(e.category)}</p></div>
        ${typeof e.price==`number`?`<span class="price">${o(A.format(e.price))}</span>`:``}
        <button class="add" type="button" data-add="${o(e.id)}" aria-label="${o(N(`addDish`,e))}">${a(`plus`)}<span>${P(`add`)}</span></button>
      </li>`).join(``)}</ul>`:`<div class="empty-results"><p>${P(`noDishes`)}</p><button type="button" class="button secondary" data-filter="all">${P(`showAll`)}</button></div>`}function U(){let e=[...k].map(([e,t])=>({dish:y.find(t=>t.id===e),amount:t}));F(`#list-count`).textContent=e.reduce((e,t)=>e+t.amount,0),F(`#copy-list`).disabled=k.size===0,F(`#order-items`).innerHTML=k.size?`<ul class="order-list">${e.map(({dish:e,amount:t})=>{let n=(t,n,r,i)=>`<button type="button" class="icon-button" data-item="${o(e.id)}" data-action="${t}" aria-label="${o(N(r,e))}" ${i?`aria-disabled="true"`:``}>${a(n)}</button>`;return`<li class="order-item"><span class="order-name">${o(j(e))}</span>
          <div class="quantity">
            ${n(`less`,`minus`,`less`,t===1)}
            <span aria-label="${o(N(`quantity`,e))}">${t}</span>
            ${n(`more`,`plus`,`more`,t===S)}
          </div>
          ${n(`remove`,`close`,`remove`)}
        </li>`}).join(``)}</ul>`:`<p class="list-empty">${P(`listEmpty`)}</p>`;let t=F(`#order-total`);if(t.replaceChildren(),!e.length)return;if(e.some(({dish:e})=>!Number.isFinite(e.price))){t.textContent=M(`confirmPrice`);return}let n=e.reduce((e,t)=>e+t.dish.price*t.amount,0);t.innerHTML=`<span>${P(`orderTotal`)}</span><strong>${o(A.format(n))}</strong>`}var W;function G(e,t=!1){if(F(`#announcer`).textContent=e,t){clearTimeout(W);let t=F(`#toast`);t.textContent=e,t.hidden=!1,W=setTimeout(()=>{t.hidden=!0},2500)}}async function K(e,t){try{await navigator.clipboard.writeText(e),G(M(t),!0)}catch{let t=F(`#copy-dialog`),n=t.querySelector(`textarea`);n.value=e,t.showModal(),n.focus(),n.select()}}function q(e,t,n){let r=y.find(t=>t.id===e),i=k.get(e)||0;if(!r||n.getAttribute(`aria-disabled`)===`true`)return;let a=n===document.activeElement&&t!==`add`;t===`remove`?(k.delete(e),G(N(`removed`,r))):(k.set(e,t===`less`?i-1:Math.min(i+1,S)),t===`add`?G(N(`added`,r),!0):G(`${j(r)}: ${k.get(e)}`)),w(`takeaway`,JSON.stringify([...k])),U(),a&&(F(`[data-item="${e}"][data-action="${t}"]`)||F(`[data-item]`)||F(`[data-add="${e}"]`)||F(`#tab-${D}`)).focus()}function J(){let e=[`#home`,`#menu`,`#shop`,`#contact`].includes(location.hash)?location.hash:`#home`;for(let t of v.querySelectorAll(`.navigation a`))t.hash===e?t.setAttribute(`aria-current`,`location`):t.removeAttribute(`aria-current`)}v.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset;n.language&&n.language!==E?(E=n.language,w(`language`,E),V(),F(`[data-language="${E}"]`).focus({preventScroll:!0})):n.tab?(D=n.tab,H()):n.filter?(O=n.filter,H(),t.isConnected||F(`.filter-options [data-filter="all"]`).focus()):(n.add||n.item)&&q(n.add||n.item,n.action||`add`,t)}),v.addEventListener(`keydown`,e=>{if(!e.target.matches(`[role="tab"]`))return;let t=e.key;[`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(t)&&(e.preventDefault(),D=t===`Home`?`lunch`:t===`End`?`night`:x[1-x.indexOf(D)],H(),F(`#tab-${D}`).focus())}),window.addEventListener(`hashchange`,J),V();