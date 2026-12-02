(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new URL(`hotel-bismi-logo-BMiHUG5h.png`,import.meta.url).href,t=`6380281343`,n=`tel:+91${t}`,r={name:{en:`Hotel Bismi`,ta:`ஹோட்டல் பிஸ்மி`},locality:{en:`Bahour, Puducherry`,ta:`பாகூர், புதுச்சேரி`},address:{en:`West St, Bahour, Puducherry 607402`,ta:`மேற்குத் தெரு, பாகூர், புதுச்சேரி 607402`},postalAddress:{streetAddress:`West St`,addressLocality:`Bahour`,addressRegion:`Puducherry`,postalCode:`607402`,addressCountry:`IN`},phone:t,call:n,orderContact:{name:{en:`Minkaz`,ta:`மின்காஸ்`},phone:t,call:n},services:[{icon:`utensils`,en:`Dine-in`,ta:`உள்ளே சாப்பிட`},{icon:`bag`,en:`Takeaway`,ta:`பார்சல்`}],maps:`https://www.google.com/maps/place/HOTEL+BISMI/@11.8096479,79.7017439,13z/data=!4m10!1m2!2m1!1sHOTEL+BISMI!3m6!1s0x3a549fe651e3bde7:0x9e38215b82c9d46c!8m2!3d11.8095564!4d79.7429441!15sCgtIT1RFTCBCSVNNSVoNIgtob3RlbCBiaXNtaZIBFGZhc3RfZm9vZF9yZXN0YXVyYW504AEA!16s%2Fg%2F11t9_6wy1t?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D`,directions:`https://www.google.com/maps/dir/?api=1&destination=11.8095564%2C79.7429441`,geo:{latitude:11.8095564,longitude:79.7429441},description:{en:`Hotel Bismi in Bahour, Puducherry. Chicken and egg biriyani for lunch, fried rice, noodles and Chicken 65 at night. Dine in or call for takeaway.`,ta:`புதுச்சேரி பாகூரில் ஹோட்டல் பிஸ்மி. மதியம் சிக்கன் மற்றும் முட்டை பிரியாணி. இரவில் ஃப்ரைட் ரைஸ், நூடுல்ஸ், சிக்கன் 65. இங்கே சாப்பிடலாம் அல்லது பார்சலுக்கு அழைக்கலாம்.`},hours:[],storefrontPhoto:``,model:`models/hotel-bismi.glb`,modelNote:{en:`Illustrative storefront model based on reference photos.`,ta:`குறிப்புப் படங்களின் அடிப்படையில் உருவாக்கிய கடைமுகப்பு மாதிரி.`},hotspots:[]},i={lunch:[{id:`chicken-biriyani`,category:`chicken`,price:100,en:`Chicken Biriyani`,ta:`சிக்கன் பிரியாணி`},{id:`egg-biriyani`,category:`egg`,price:100,en:`Egg Biriyani`,ta:`முட்டை பிரியாணி`}],night:[{id:`chicken-fried-rice`,category:`chicken`,price:90,en:`Chicken Fried Rice`,ta:`சிக்கன் ஃப்ரைட் ரைஸ்`},{id:`egg-fried-rice`,category:`egg`,price:70,en:`Egg Fried Rice`,ta:`முட்டை ஃப்ரைட் ரைஸ்`},{id:`veg-fried-rice`,category:`veg`,price:60,en:`Veg Fried Rice`,ta:`வெஜ் ஃப்ரைட் ரைஸ்`},{id:`chicken-fried-noodles`,category:`chicken`,price:90,en:`Chicken Fried Noodles`,ta:`சிக்கன் ஃப்ரைட் நூடுல்ஸ்`},{id:`egg-fried-noodles`,category:`egg`,price:70,en:`Egg Fried Noodles`,ta:`முட்டை ஃப்ரைட் நூடுல்ஸ்`},{id:`veg-fried-noodles`,category:`veg`,price:60,en:`Veg Fried Noodles`,ta:`வெஜ் ஃப்ரைட் நூடுல்ஸ்`},{id:`chicken-65`,category:`chicken`,price:90,en:`Chicken 65`,ta:`சிக்கன் 65`}]},a={en:{skip:`Skip to content`,nav:`Main navigation`,quick:`Quick actions`,language:`Language`,home:`Home`,menu:`Menu`,shop:`3D Shop`,contact:`Contact Us`,tagline:`Lunch biriyani. Night-time favourites.`,seeMenu:`See the Menu`,explore:`Explore the Shop`,directions:`Get Directions`,call:`Call`,shortDirections:`Directions`,lunch:`Lunch`,night:`Night`,menuTitle:`Explore the menu`,find:`Find My Dish`,all:`All`,chicken:`Chicken`,egg:`Egg`,veg:`Veg`,noDishes:`No matching dishes in this tab.`,showAll:`View all dishes`,add:`Add`,addDish:`Add {dish} to takeaway list`,list:`My Takeaway List`,listEmpty:`Your list is empty. Add a dish from the menu to get started.`,orderTotal:`Order total`,confirmPrice:`Call to confirm the total.`,confirmOrder:`Call to confirm availability and place your order.`,copyList:`Copy List`,callOrder:`Call to Order`,listCopied:`Takeaway list copied.`,added:`{dish} added to your list.`,removed:`{dish} removed from your list.`,quantity:`Quantity for {dish}`,less:`Decrease quantity of {dish}`,more:`Increase quantity of {dish}`,remove:`Remove {dish}`,storefront:`Hotel Bismi storefront`,shopTitle:`Explore the shop`,coming:`3D storefront coming soon.`,view:`View in 3D`,loading:`Loading the 3D storefront…`,modelFailed:`Could not load the 3D storefront. Tap View in 3D to try again.`,modelUnsupported:`3D is unavailable in this browser. Try a browser with WebGL 2 support.`,modelKeys:`Use the arrow keys to rotate and Page Up or Page Down to zoom.`,reset:`Reset View`,controls:`On a phone, drag to rotate and pinch to zoom. On desktop, drag to rotate and scroll to zoom.`,address:`Address`,phone:`Phone`,service:`Service options`,hours:`Opening hours`,callHotel:`Call Hotel Bismi`,copyAddress:`Copy Address`,addressCopied:`Address copied.`,copyFailed:`Could not copy automatically. You can select and copy the text below.`,copyText:`Text to copy`,done:`Done`,maps:`View on Google Maps`,back:`Back to top`},ta:{skip:`உள்ளடக்கத்திற்குச் செல்லவும்`,nav:`முதன்மை வழிசெலுத்தல்`,quick:`விரைவுச் செயல்கள்`,language:`மொழி`,home:`முகப்பு`,menu:`உணவுப் பட்டியல்`,shop:`3D கடை`,contact:`தொடர்புக்கு`,tagline:`மதியத்தில் பிரியாணி. இரவில் பிடித்த உணவுகள்.`,seeMenu:`உணவுப் பட்டியலைப் பாருங்கள்`,explore:`கடையைப் பாருங்கள்`,directions:`வழியைப் பார்க்க`,call:`அழைக்க`,shortDirections:`வழி`,lunch:`மதியம்`,night:`இரவு`,menuTitle:`உணவுப் பட்டியல்`,find:`உணவைத் தேர்ந்தெடுக்க`,all:`அனைத்தும்`,chicken:`சிக்கன்`,egg:`முட்டை`,veg:`சைவம்`,noDishes:`இந்தப் பிரிவில் பொருந்தும் உணவுகள் இல்லை.`,showAll:`எல்லா உணவுகளையும் பார்க்க`,add:`சேர்`,addDish:`பார்சல் பட்டியலில் {dish} சேர்க்க`,list:`எனது பார்சல் பட்டியல்`,listEmpty:`உங்கள் பட்டியல் காலியாக உள்ளது. உணவுப் பட்டியலிலிருந்து ஓர் உணவைச் சேர்க்கவும்.`,orderTotal:`மொத்தத் தொகை`,confirmPrice:`மொத்தத் தொகையை உறுதிசெய்ய அழைக்கவும்.`,confirmOrder:`உணவு கிடைக்கிறதா என்று உறுதிசெய்து ஆர்டர் செய்ய அழைக்கவும்.`,copyList:`பட்டியலை நகலெடுக்க`,callOrder:`ஆர்டர் செய்ய அழைக்க`,listCopied:`பார்சல் பட்டியல் நகலெடுக்கப்பட்டது.`,added:`{dish} உங்கள் பட்டியலில் சேர்க்கப்பட்டது.`,removed:`{dish} உங்கள் பட்டியலிலிருந்து நீக்கப்பட்டது.`,quantity:`{dish} அளவு`,less:`{dish} அளவைக் குறைக்க`,more:`{dish} அளவைக் கூட்ட`,remove:`{dish} நீக்க`,storefront:`ஹோட்டல் பிஸ்மி கடைமுகப்பு`,shopTitle:`கடையைப் பாருங்கள்`,coming:`கடைமுகப்பின் 3D காட்சி விரைவில் வரும்.`,view:`3D காட்சியைப் பார்க்க`,loading:`கடைமுகப்பின் 3D காட்சி ஏற்றப்படுகிறது…`,modelFailed:`3D கடைமுகப்பை ஏற்ற முடியவில்லை. மீண்டும் முயல 3D காட்சியைப் பார்க்க என்பதைத் தட்டவும்.`,modelUnsupported:`இந்த உலாவியில் 3D கிடைக்கவில்லை. WebGL 2 ஆதரவுள்ள உலாவியைப் பயன்படுத்தவும்.`,modelA11y:{"interaction-prompt":`சுழற்ற அம்புக்குறி விசைகளையும், பெரிதாக்க அல்லது சிறிதாக்க Page Up அல்லது Page Down விசையையும் பயன்படுத்தவும்.`,left:`இடப்பக்கக் காட்சி`,right:`வலப்பக்கக் காட்சி`,front:`முன்பக்கக் காட்சி`,back:`பின்பக்கக் காட்சி`,"upper-left":`மேலிருந்து இடப்பக்கக் காட்சி`,"upper-right":`மேலிருந்து வலப்பக்கக் காட்சி`,"upper-front":`மேலிருந்து முன்பக்கக் காட்சி`,"upper-back":`மேலிருந்து பின்பக்கக் காட்சி`,"lower-left":`கீழிருந்து இடப்பக்கக் காட்சி`,"lower-right":`கீழிருந்து வலப்பக்கக் காட்சி`,"lower-front":`கீழிருந்து முன்பக்கக் காட்சி`,"lower-back":`கீழிருந்து பின்பக்கக் காட்சி`},reset:`காட்சியை மீட்டமைக்க`,controls:`கைப்பேசியில் சுழற்ற இழுக்கவும், பெரிதாக்க இரு விரல்களைப் பிரிக்கவும். கணினியில் சுழற்ற இழுக்கவும், பெரிதாக்க உருளையைச் சுழற்றவும்.`,address:`முகவரி`,phone:`தொலைபேசி`,service:`சேவை வகைகள்`,hours:`திறந்திருக்கும் நேரம்`,callHotel:`ஹோட்டல் பிஸ்மியை அழைக்க`,copyAddress:`முகவரியை நகலெடுக்க`,addressCopied:`முகவரி நகலெடுக்கப்பட்டது.`,copyFailed:`தானாக நகலெடுக்க முடியவில்லை. கீழே உள்ள உரையைத் தேர்ந்தெடுத்து நகலெடுக்கலாம்.`,copyText:`நகலெடுக்க வேண்டிய உரை`,done:`முடிந்தது`,maps:`Google Maps-இல் பார்க்க`,back:`மேலே செல்ல`}},o={arrow:`<path d="M4 12h15m-6-6 6 6-6 6"/>`,diagonal:`<path d="M6 18 18 6M8 6h10v10"/>`,up:`<path d="M12 20V5m-6 6 6-6 6 6"/>`,pin:`<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>`,phone:`<path d="M21 16.5v3a1.5 1.5 0 0 1-1.6 1.5A18 18 0 0 1 3 4.6 1.5 1.5 0 0 1 4.5 3h3A1.5 1.5 0 0 1 9 4.3l.5 3a1.5 1.5 0 0 1-.4 1.5l-1.6 1.6a14 14 0 0 0 6.1 6.1l1.6-1.6a1.5 1.5 0 0 1 1.5-.4l3 .5a1.5 1.5 0 0 1 1.3 1.5Z"/>`,cube:`<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10"/>`,globe:`<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>`,moon:`<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>`,bag:`<path d="M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 0 1 8 0v3"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,minus:`<path d="M5 12h14"/>`,close:`<path d="m6 6 12 12M18 6 6 18"/>`,copy:`<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>`,utensils:`<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18m13 0V3c-3 1-5 4-5 8v2h5"/>`,bowl:`<path d="M3 12h18a8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8Zm2 0h14M9 20v2h6v-2M8 8c-2-2 2-3 0-5m4 5c-2-2 2-3 0-5m4 5c-2-2 2-3 0-5"/>`,reset:`<path d="M4 11a8 8 0 1 1 1.5 6M4 5v6h6"/>`},s=e=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${o[e]}</svg>`,c=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),l=e=>`./${e}`;function u(e,t,n=!0){return`<img src="${c(l(e))}" alt="${c(t)}" ${n?`loading="lazy"`:`fetchpriority="high"`} decoding="async">`}var d=`modulepreload`,f=function(e,t){return new URL(e,t).href},p={},m={},h=function(e){return e.pathname.endsWith(`.css`)},g=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=f(t,n);let r=s(t),i=h(r);return g(p,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?m[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:d,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete m[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(m[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function v(e,t){let n=await fetch(e,{signal:t});if(n.status===404)return null;if(!n.ok)throw Error(`Model download failed`);let r=await n.arrayBuffer();return r.byteLength<12||new DataView(r).getUint32(0,!0)!==0x46546c67?null:r}function y(e,t,n){let i=e.querySelector(`#view-model`),a=e.querySelector(`#shop-fallback`),o=e.querySelector(`#viewer-stage`),s=e.querySelector(`#viewer-controls`),c=e.querySelector(`#shop-status`),u=e.querySelector(`#reset-view`),d;i.addEventListener(`click`,async()=>{if(i.getAttribute(`aria-disabled`)===`true`)return;let f=document.activeElement===i;i.setAttribute(`aria-disabled`,`true`),c.textContent=t.loading;let p,m,h=new AbortController,g=setTimeout(()=>b(),45e3),y=()=>{m&&URL.revokeObjectURL(m),m=void 0},b=(e=t.modelFailed)=>{clearTimeout(g),h.abort(),y();let n=document.activeElement===u||document.activeElement===p;o.hidden=!0,s.hidden=!0,a.hidden=!1,i.hidden=!1,i.removeAttribute(`aria-disabled`),n&&i.focus(),p?.remove(),c.textContent=e};try{if(!document.createElement(`canvas`).getContext(`webgl2`)){b(t.modelUnsupported);return}let x=await v(r.model.startsWith(`data:`)?r.model:l(r.model),h.signal);if(!x){b(t.coming);return}if(await _(()=>import(`./model-viewer-A_0EBOFm.js`),[],import.meta.url),!e.isConnected||h.signal.aborted){clearTimeout(g);return}p=document.createElement(`model-viewer`),p.setAttribute(`alt`,t.storefront),p.setAttribute(`aria-describedby`,`viewer-help`),p.setAttribute(`camera-controls`,``),p.setAttribute(`touch-action`,`pan-y`),p.setAttribute(`interaction-prompt`,`none`),p.setAttribute(`shadow-intensity`,`0.6`),p.setAttribute(`shadow-softness`,`0.85`),p.setAttribute(`camera-orbit`,`12deg 77deg 84%`),p.setAttribute(`field-of-view`,`32deg`),p.setAttribute(`loading`,`eager`),p.a11y=t.modelA11y??{"interaction-prompt":t.modelKeys};let S=document.createElement(`span`);S.slot=`pan-target`,S.className=`pan-marker`,p.append(S);for(let e of r.hotspots){let t=document.createElement(`span`);t.className=`hotspot`,t.slot=`hotspot-${e.id}`,t.dataset.position=e.position,t.dataset.normal=e.normal,t.textContent=e.label[n]||e.label.en,p.append(t)}p.addEventListener(`error`,e=>{b(e.detail?.type===`webglcontextlost`?t.modelUnsupported:t.modelFailed)},{once:!0}),p.addEventListener(`load`,()=>{clearTimeout(g),y(),p.isConnected&&(d={cameraOrbit:p.getCameraOrbit().toString(),cameraTarget:p.getCameraTarget().toString(),fieldOfView:`${p.getFieldOfView()}deg`},a.hidden=!0,s.hidden=!1,f&&document.activeElement===i&&u.focus({preventScroll:!0}),i.hidden=!0,c.textContent=r.modelNote?.[n]||r.modelNote?.en||``)},{once:!0}),o.hidden=!1,o.append(p),m=URL.createObjectURL(new Blob([x],{type:`model/gltf-binary`})),p.src=m}catch{b()}}),u.addEventListener(`click`,()=>{let e=o.querySelector(`model-viewer`);if(e&&d){for(let[t,n]of Object.entries(d))e[t]===n?e.requestUpdate(t,null):e[t]=n;e.jumpCameraToGoal()}})}var b=document.querySelector(`#app`),x=[...i.lunch,...i.night],S=[`all`,`chicken`,`egg`,`veg`],C=[`lunch`,`night`],w=99;function T(e){try{return localStorage.getItem(`hotel-bismi-${e}`)}catch{return null}}function E(e,t){try{localStorage.setItem(`hotel-bismi-${e}`,t)}catch{}}function D(){let e=new Map;try{for(let[t,n]of JSON.parse(T(`takeaway`)||`[]`))x.some(e=>e.id===t)&&Number.isInteger(n)&&n>0&&e.set(t,Math.min(n,w))}catch{}return e}var O=T(`language`)===`ta`?`ta`:`en`,k=`lunch`,A=`all`,j=D(),M=new Intl.NumberFormat(`en-IN`,{style:`currency`,currency:`INR`,maximumFractionDigits:2,minimumFractionDigits:0}),N=e=>e[O]||e.en,P=e=>a[O][e],F=(e,t)=>P(e).replace(`{dish}`,N(t)),I=e=>c(P(e)),L=e=>b.querySelector(e),R=`target="_blank" rel="noopener noreferrer"`,z=(e,t=`directions`)=>`<a class="${e}" href="${c(r.directions)}" ${R}>${s(`pin`)}${I(t)}</a>`,B=(e,t,n=r.call)=>`<a class="${e}" href="${c(n)}">${s(`phone`)}${I(t)}</a>`;function V(){return`<a class="brand" href="#home"><img class="brand-mark" src="${c(e)}" alt="" width="36" height="36"><span>${c(N(r.name))}</span></a>`}function H(){return`<div class="sign-art" aria-hidden="true">
    <div class="sign-grid"></div><i class="corner top-left"></i><i class="corner top-right"></i>
    <i class="corner bottom-left"></i><i class="corner bottom-right"></i>
    <div class="sign-plate"><span class="sign-star"></span><span class="sign-name" lang="ta">${c(r.name.ta)}</span><span class="sign-star"></span></div>
    <div class="sign-awning"></div><div class="sign-door"><b></b><b></b><b></b></div>
  </div>`}function U(){document.documentElement.lang=O,document.title=`${N(r.name)} · ${N(r.locality)}`,document.querySelector(`meta[name="description"]`).content=N(r.description);let e=N(r.name).split(` `),t=e.pop(),n=[[`home`,`home`],[`menu`,`menu`],[`shop`,`shop`],[`contact`,`contact`]],i=r.storefrontPhoto?u(r.storefrontPhoto,P(`storefront`)):``;b.innerHTML=`
    <a class="skip" href="#main">${I(`skip`)}</a>
    <header class="header">
      <div class="wrap header-inner">
        ${V()}
        <nav class="navigation" aria-label="${I(`nav`)}">${n.map(([e,t])=>`<a href="#${e}">${I(t)}</a>`).join(``)}</nav>
        <div class="language" role="group" aria-label="${I(`language`)}">
          ${s(`globe`)}
          <button type="button" lang="en" data-language="en" aria-pressed="${O===`en`}">English</button>
          <button type="button" lang="ta" data-language="ta" aria-pressed="${O===`ta`}">தமிழ்</button>
        </div>
      </div>
    </header>
    <main id="main" tabindex="-1">
      <section id="home" class="hero wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow locality"><span class="signal"></span>${c(N(r.locality))}</p>
          <h1 id="hero-title">${c(e.join(` `))} <span>${c(t)}</span></h1>
          <p class="tagline">${I(`tagline`)}</p>
          <div class="hero-actions">
            <a class="button primary" href="#menu">${I(`seeMenu`)}${s(`arrow`)}</a>
            <a class="button secondary" href="#shop">${s(`cube`)}${I(`explore`)}</a>
          </div>
          ${z(`text-link hero-directions`)}
        </div>
        <div class="hero-art${i?` has-photo`:``}">
          ${i?u(r.storefrontPhoto,P(`storefront`),!1):H()}
          <div class="art-footer"><span>${s(`pin`)}${c(N(r.locality))}</span><span class="art-dot"></span></div>
        </div>
      </section>

      <div class="service-strip">
        <div class="wrap service-inner">
          ${r.services.map(e=>`<span>${s(e.icon)}${c(N(e))}</span>`).join(`<span class="strip-dot"></span>`)}
        </div>
      </div>

      <section id="menu" class="wrap section" aria-labelledby="menu-title">
        <div class="section-heading">
          <span class="heading-line" aria-hidden="true"></span>
          <h2 id="menu-title">${I(`menuTitle`)}</h2>
        </div>
        <div class="menu-layout">
          <div class="menu-browser">
            <div class="tabs" role="tablist" aria-label="${I(`menu`)}">
              ${C.map(e=>`<button type="button" id="tab-${e}" role="tab" data-tab="${e}" aria-controls="menu-panel" aria-selected="${e===k}" tabindex="${e===k?`0`:`-1`}">${s(e===`lunch`?`sun`:`moon`)}${I(e)}</button>`).join(``)}
            </div>
            <div id="menu-panel" role="tabpanel" aria-labelledby="tab-${k}">
              <div class="filters" role="group" aria-labelledby="filter-label">
                <span id="filter-label">${I(`find`)}</span>
                <div class="filter-options">${S.map(e=>`<button type="button" data-filter="${e}" aria-pressed="${e===A}">${I(e)}</button>`).join(``)}</div>
              </div>
              <div id="dish-results"></div>
            </div>
          </div>
          <aside class="takeaway" aria-labelledby="list-title">
            <div class="takeaway-title"><span class="tile-icon">${s(`bag`)}</span><h3 id="list-title">${I(`list`)}</h3><span id="list-count" class="count"></span></div>
            <div id="order-items"></div>
            <p id="order-total" class="order-total" aria-live="polite" aria-atomic="true"></p>
            <p class="order-note">${I(`confirmOrder`)}</p>
            <p class="order-contact">${c(N(r.orderContact.name))} · <a href="${c(r.orderContact.call)}">${c(r.orderContact.phone)}</a></p>
            <div class="list-actions">
              <button id="copy-list" type="button" class="button secondary">${s(`copy`)}${I(`copyList`)}</button>
              ${B(`button primary`,`callOrder`,r.orderContact.call)}
            </div>
          </aside>
        </div>
      </section>

      <section id="shop" class="shop-band" aria-labelledby="shop-title">
        <div class="wrap section shop-layout">
          <div class="shop-copy">
            <p class="eyebrow"><span class="heading-line"></span>${I(`shop`)}</p>
            <h2 id="shop-title">${I(`shopTitle`)}</h2>
            <p id="shop-status" role="status">${r.modelNote?c(N(r.modelNote)):I(`coming`)}</p>
            <button id="view-model" class="button primary" type="button">${s(`cube`)}${I(`view`)}</button>
            <div id="viewer-controls" hidden>
              <p id="viewer-help">${I(`controls`)}</p>
              <button id="reset-view" class="button secondary" type="button">${s(`reset`)}${I(`reset`)}</button>
            </div>
          </div>
          <div class="shop-media">
            <div id="shop-fallback" class="shop-fallback">${i||H()}</div>
            <div id="viewer-stage" hidden></div>
          </div>
        </div>
      </section>

      <section id="contact" class="wrap section" aria-labelledby="contact-title">
        <div class="section-heading">
          <p class="eyebrow"><span class="heading-line"></span>${c(N(r.locality))}</p>
          <h2 id="contact-title">${I(`contact`)}</h2>
        </div>
        <div class="contact-grid">
          <div class="contact-card">
            <span class="tile-icon">${s(`pin`)}</span><h3>${I(`address`)}</h3>
            <address>${c(N(r.address))}</address>
            <a class="text-link" href="${c(r.maps)}" ${R}>${I(`maps`)}${s(`diagonal`)}</a>
          </div>
          <div class="contact-card">
            <span class="tile-icon">${s(`phone`)}</span><h3>${I(`phone`)}</h3>
            <a class="phone-number" href="${c(r.call)}">${c(r.phone)}</a>
          </div>
          <div class="contact-card">
            <span class="tile-icon">${s(`utensils`)}</span><h3>${I(`service`)}</h3>
            <p>${c(new Intl.ListFormat(O).format(r.services.map(N)))}</p>
            ${r.hours.length?`<h3>${I(`hours`)}</h3><ul>${r.hours.map(e=>`<li>${c(N(e))}</li>`).join(``)}</ul>`:``}
          </div>
        </div>
        <div class="contact-actions">
          ${B(`button primary`,`callHotel`)}
          ${z(`button secondary`)}
          <button id="copy-address" class="button secondary" type="button">${s(`copy`)}${I(`copyAddress`)}</button>
        </div>
      </section>
    </main>
    <footer class="footer"><div class="wrap footer-inner">
      ${V()}
      <a class="text-link" href="#home">${I(`back`)}${s(`up`)}</a>
    </div></footer>
    <nav class="quick-actions" aria-label="${I(`quick`)}">
      ${B(`button secondary`,`call`)}
      ${z(`button primary`,`shortDirections`)}
    </nav>
    <div id="announcer" class="sr-only" role="status" aria-atomic="true"></div>
    <div id="toast" class="toast" aria-hidden="true" hidden></div>
    <dialog id="copy-dialog" aria-labelledby="copy-dialog-title">
      <h3 id="copy-dialog-title">${I(`copyText`)}</h3><p>${I(`copyFailed`)}</p>
      <textarea aria-label="${I(`copyText`)}" readonly></textarea>
      <form method="dialog"><button type="submit" class="button secondary">${s(`close`)}${I(`done`)}</button></form>
    </dialog>`,W(),G(),y(L(`#shop`),a[O],O),L(`#copy-list`).addEventListener(`click`,()=>{if(!j.size)return;let e=[...j].map(([e,t])=>`${t} × ${N(x.find(t=>t.id===e))}`);J([N(r.name),P(`list`),...e].join(`
`),`listCopied`)}),L(`#copy-address`).addEventListener(`click`,()=>J(N(r.address),`addressCopied`)),X()}function W(){for(let e of b.querySelectorAll(`[data-tab]`)){let t=e.dataset.tab===k;e.setAttribute(`aria-selected`,t),e.tabIndex=t?0:-1}L(`#menu-panel`).setAttribute(`aria-labelledby`,`tab-${k}`);for(let e of b.querySelectorAll(`[data-filter]`))e.setAttribute(`aria-pressed`,e.dataset.filter===A);let e=i[k].filter(e=>A===`all`||e.category===A);L(`#dish-results`).innerHTML=e.length?`<ul class="dish-list">${e.map(e=>`<li class="dish">
        <span class="dish-icon">${e.photo?u(e.photo,N(e)):s(`bowl`)}</span>
        <div class="dish-info"><h3>${c(N(e))}</h3><p>${I(e.category)}</p></div>
        ${typeof e.price==`number`?`<span class="price">${c(M.format(e.price))}</span>`:``}
        <button class="add" type="button" data-add="${c(e.id)}" aria-label="${c(F(`addDish`,e))}">${s(`plus`)}<span>${I(`add`)}</span></button>
      </li>`).join(``)}</ul>`:`<div class="empty-results"><p>${I(`noDishes`)}</p><button type="button" class="button secondary" data-filter="all">${I(`showAll`)}</button></div>`}function G(){let e=[...j].map(([e,t])=>({dish:x.find(t=>t.id===e),amount:t}));L(`#list-count`).textContent=e.reduce((e,t)=>e+t.amount,0),L(`#copy-list`).disabled=j.size===0,L(`#order-items`).innerHTML=j.size?`<ul class="order-list">${e.map(({dish:e,amount:t})=>{let n=(t,n,r,i)=>`<button type="button" class="icon-button" data-item="${c(e.id)}" data-action="${t}" aria-label="${c(F(r,e))}" ${i?`aria-disabled="true"`:``}>${s(n)}</button>`;return`<li class="order-item"><span class="order-name">${c(N(e))}</span>
          <div class="quantity">
            ${n(`less`,`minus`,`less`,t===1)}
            <span aria-label="${c(F(`quantity`,e))}">${t}</span>
            ${n(`more`,`plus`,`more`,t===w)}
          </div>
          ${n(`remove`,`close`,`remove`)}
        </li>`}).join(``)}</ul>`:`<p class="list-empty">${I(`listEmpty`)}</p>`;let t=L(`#order-total`);if(t.replaceChildren(),!e.length)return;if(e.some(({dish:e})=>!Number.isFinite(e.price))){t.textContent=P(`confirmPrice`);return}let n=e.reduce((e,t)=>e+t.dish.price*t.amount,0);t.innerHTML=`<span>${I(`orderTotal`)}</span><strong>${c(M.format(n))}</strong>`}var K;function q(e,t=!1){if(L(`#announcer`).textContent=e,t){clearTimeout(K);let t=L(`#toast`);t.textContent=e,t.hidden=!1,K=setTimeout(()=>{t.hidden=!0},2500)}}async function J(e,t){try{await navigator.clipboard.writeText(e),q(P(t),!0)}catch{let t=L(`#copy-dialog`),n=t.querySelector(`textarea`);n.value=e,t.showModal(),n.focus(),n.select()}}function Y(e,t,n){let r=x.find(t=>t.id===e),i=j.get(e)||0;if(!r||n.getAttribute(`aria-disabled`)===`true`)return;let a=n===document.activeElement&&t!==`add`;t===`remove`?(j.delete(e),q(F(`removed`,r))):(j.set(e,t===`less`?i-1:Math.min(i+1,w)),t===`add`?q(F(`added`,r),!0):q(`${N(r)}: ${j.get(e)}`)),E(`takeaway`,JSON.stringify([...j])),G(),a&&(L(`[data-item="${e}"][data-action="${t}"]`)||L(`[data-item]`)||L(`[data-add="${e}"]`)||L(`#tab-${k}`)).focus()}function X(){let e=[`#home`,`#menu`,`#shop`,`#contact`].includes(location.hash)?location.hash:`#home`;for(let t of b.querySelectorAll(`.navigation a`))t.hash===e?t.setAttribute(`aria-current`,`location`):t.removeAttribute(`aria-current`)}b.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset;n.language&&n.language!==O?(O=n.language,E(`language`,O),U(),L(`[data-language="${O}"]`).focus({preventScroll:!0})):n.tab?(k=n.tab,W()):n.filter?(A=n.filter,W(),t.isConnected||L(`.filter-options [data-filter="all"]`).focus()):(n.add||n.item)&&Y(n.add||n.item,n.action||`add`,t)}),b.addEventListener(`keydown`,e=>{if(!e.target.matches(`[role="tab"]`))return;let t=e.key;[`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(t)&&(e.preventDefault(),k=t===`Home`?`lunch`:t===`End`?`night`:C[1-C.indexOf(k)],W(),L(`#tab-${k}`).focus())}),window.addEventListener(`hashchange`,X),U();