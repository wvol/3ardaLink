const $=s=>document.querySelector(s), main=$('main'),dialog=$('dialog')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const releaseVersion='2.0.39'
const siteLinks=`<a href="./#modeles">Invitations</a><a href="voeux">Cartes de vœux</a><a href="./#occasions">Occasions</a><a href="./#etapes">Comment ça marche</a><a href="./#tarif">Tarif</a>`
const header=`<header class="wrap site-header">${wordmark}
 <nav aria-label="Navigation principale">${siteLinks}</nav>
 <div class="site-actions">
 <a class="site-account" href="#espace" aria-label="Mon espace"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></svg><span>Mon espace</span></a>
 <a class="btn" href="#creation" aria-label="Créer une invitation"><span>Créer<span> une invitation</span></span></a>
 <button class="site-menu" popovertarget="site-links" aria-label="Menu principal"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18"/></svg></button>
 </div>
 <nav popover id="site-links" aria-label="Rubriques"><a href="#espace">Mon espace</a>${siteLinks}<a href="./#faq">Questions fréquentes</a></nav>
 </header>`
main.addEventListener('click',event=>{
 const menu=event.target.closest('#site-links a')
 if(menu)menu.closest('nav').hidePopover()
})
const seed={type:'Mariage',names:'Lina & Yacine',date:'2027-09-18T19:00',place:'Villa El Bahia, Alger',message:'Nous serions heureux de vous avoir à nos côtés pour célébrer notre union.',lang:'fr',theme:'rose'}
const themes={gala:'Major de promo',azur:'Bleu de minuit',lanterne:'Lumière du soir',nuage:'Petit nuage',citron:'Sous les orangers',jade:'Brocart jade',rose:'Lettres florales',arche:'Jardin blanc',table:'À table',sauge:'Herbier',nuit:'Clair de lune',sable:'Arches dorées',velours:'Nuit du henné',perle:'Premiers jours',fete:'Bougies & confettis'}
Object.assign(themes,{'sable': 'La Mecque', 'nuit': 'Médine', 'lanterne': 'Soir de Ramadan', 'minaret': 'Aux sources de Zamzam', 'velours': 'Henné royal', 'jade': 'Jasmin et safran', 'nuage': 'Nounours', 'perle': 'Petit ange', 'ange': 'Berceau de lune', 'fete': 'Les bougies', 'diplome': 'Parchemin', 'gala': 'Major de promo', 'chalet': 'Chalet sous la neige', 'camping': 'Feu de camp', 'plage': 'Les pieds dans l’eau', 'foyer': 'Au coin du feu', 'citron': 'Sous les orangers', 'cadeau': 'La fête surprise'})
let theme='rose',secret=''
const base=location.origin+location.pathname
const data=f=>Object.fromEntries(new FormData(f))
const ar=d=>d.lang==='ar'
function card(d,mini=false){
 const tr=(a,b)=>ar(d)?b:a
 const date=d.date?new Date(d.date+'+01:00').toLocaleString(ar(d)?'ar-DZ':d.lang==='en'?'en-GB':'fr-FR',{dateStyle:'long',timeStyle:'short',timeZone:'Africa/Algiers'}):'…'
 return `<div class="card stationery ${d.theme}" lang="${d.lang}" dir="${ar(d)?'rtl':'ltr'}"><div class="photo ${d.theme}"></div><div class="stationery-text"><div class="event-label">${esc(d.type)}</div><h2>${esc(d.names)||'…'}</h2>${mini?'':'<p>'+esc(d.message)+'</p>'}<time>${date}</time><p>${icon('pin')} ${esc(d.place)}</p>${mini?'<span class="btn small">Confirmer ma présence</span>':'<a class="ink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d.place)+'">'+tr('Voir sur la carte','عرض الخريطة')+' ↗</a>'}</div></div>`
}
function preview(d){
 $('dialog article').innerHTML=card(d)+'<section><p>Aperçu · Réponses désactivées</p><br>'+start+'</section>'
 dialog.showModal()
}
$('#close').onclick=()=>dialog.close()
let backdropPress=null
function isBackdrop(event){
 const panel=event.target
 if(!(panel instanceof HTMLDialogElement)||!panel.open)return false
 const box=panel.getBoundingClientRect()
 return event.clientX<box.left||event.clientX>=box.right||event.clientY<box.top||event.clientY>=box.bottom
}
document.addEventListener('pointerdown',event=>{
 backdropPress=event.isPrimary&&event.button===0&&isBackdrop(event)?event.target:null
})
document.addEventListener('click',event=>{
 if(backdropPress===event.target&&isBackdrop(event))event.target.close()
 backdropPress=null
})

function addPaperMotion(){
 const pointer=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
 const glint=document.createElement('span')
 glint.className='site-glint'
 glint.setAttribute('aria-hidden','true')
 main.append(glint)
 for(const section of main.querySelectorAll('.postal-section')){
  section.insertAdjacentHTML('afterbegin','<div class="postal-border" aria-hidden="true"><i class="stamp-primary"></i><i class="stamp-secondary"></i><i class="postal-envelope"></i></div>')
 }
 let frame=0,x=0,y=0
 function hide(){
  cancelAnimationFrame(frame)
  frame=0
  glint.classList.remove('visible')
 }
 main.onpointermove=event=>{
  if(!glint.isConnected||!pointer.matches||event.pointerType==='touch')return
  x=event.clientX
  y=event.clientY
  if(!frame)frame=requestAnimationFrame(()=>{
   frame=0
   glint.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`
   glint.classList.add('visible')
  })
 }
 main.onpointerleave=hide
}
function home(price){
 scaleCards.disconnect()
 collectionFilter=location.hash==='#modeles'?collectionFilter:'all'
 const ribbon=[occasionGroups.length+' catégories',catalogueIds.length+' univers illustrés',Object.keys(motionNames).length+' ouvertures animées','3 langues','1 lien à partager'].map((v,i)=>`<span>${icon(['logo','pin','play','check','arrow'][i])}${v}</span>`).join('')
 main.innerHTML=`<div class="storefront-header">${header}</div><div class="storefront">
 <div class="launch"><div class="wrap launch-layout">
 <div class="hero-copy"><h1>Le plaisir<br>de les inviter.</h1><p>${introduction}</p>
 <div class="controls"><a class="btn" href="#creation">Créer mon invitation ${icon('arrow')}</a><a class="text-action" href="#catalogue">Explorer le catalogue</a></div>
 <p class="hero-price"><strong>${money(price)}</strong> par événement, invités illimités</p></div>
 <div class="launch-display"><div class="deck">${['rose','zellige','taqbaylit'].map((id,index)=>`<button type="button" data-position="${index}" data-sample="${id}" aria-label="Découvrir ${themes[id]}">${modelPrint(id)}</button>`).join('')}</div><div class="launch-caption">
 <button type="button" data-turn="-1" aria-label="Modèle précédent">${icon('arrow')}</button>
 <button type="button" data-sample="zellige" aria-live="polite">Ouvrir · ${themes.zellige}</button>
 <button type="button" data-turn="1" aria-label="Modèle suivant">${icon('arrow')}</button></div></div></div></div>
 <div class="parade"><div class="ticker"><div>${ribbon}</div><div aria-hidden="true">${ribbon}</div></div></div>

 ${offerChoices(price)}
 <section class="catalogue postal-section" id="modeles"><div class="wrap"><div class="section-heading"><h2>${['#modeles','#catalogue'].includes(location.hash)?'Le catalogue':'Essayez les invitations'}</h2><p>Ouvrez une carte, comparez les animations et choisissez celle qui racontera votre fête.</p></div><div class="filter-list" id="catalogue-filter" aria-label="Filtrer les invitations"></div><div class="model-grid" id="model-list"></div><div id="catalog-more"><button type="button" data-shift="-1" aria-label="Cartes précédentes">←</button><a class="btn" href="#catalogue">Voir tout le catalogue ${icon('arrow')}</a><button type="button" data-shift="1" aria-label="Cartes suivantes">→</button></div></div></section>
 <section class="algeria"><div class="wrap"><div><div class="seal-art">${printMark('zellige')}</div><h2>L’Algérie en <br>faire-part</h2><p>Des fils d’or de la gandoura aux toits rouges de Kabylie, nos faire-part s’inspirent des paysages, des gestes et des traditions de chez nous.</p><button data-collection="dz" class="btn">Voir la collection Algérie ${icon('arrow')}</button></div>
 <div class="heritage-prints">${['kabylie','cirta','hoggar'].map(id=>`<button data-sample="${id}" aria-label="${themes[id]}">${modelPrint(id)}</button>`).join('')}</div></div></section>
 ${occasionSection()}

 ${eventGuide(price)}
 </div><footer class="wrap storefront-footer">${wordmark}<a href="voeux">Cartes de vœux gratuites</a><span class="footer-ownership">${ownership}</span></footer>`
 addPaperMotion()
 showCatalog()
 const deck=$('.launch-display .deck')
 watchCards(deck)
 const featured=$('.launch-caption [data-sample]')
 for(const arrow of main.querySelectorAll('[data-turn]')){
  arrow.onclick=()=>{
   for(const card of deck.children){
    const position=(Number(card.dataset.position)-Number(arrow.dataset.turn)+3)%3
    card.dataset.position=position
    if(position===1){
     featured.dataset.sample=card.dataset.sample
     featured.textContent='Ouvrir · '+themes[card.dataset.sample]
    }
   }
  }
 }
 watchCards($('.heritage-prints'))
 main.querySelectorAll('[data-shift]').forEach(btn=>btn.onclick=()=>{
  const rail=$('#model-list')
  rail.scrollBy({left:Number(btn.dataset.shift)*(rail.firstChild.offsetWidth+parseFloat(getComputedStyle(rail).columnGap)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 })
}
async function api(route,obj){
 const r=await fetch('api/'+route,obj?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(obj)}:{})
 const result=await r.json()
 if(!r.ok)throw Error(result.error)
 return result
}
function bind(f,fn){
 f.onsubmit=async e=>{
 e.preventDefault()
 const b=e.submitter||f.querySelector('button')
 b.disabled=true
 try{await fn(data(f),b)}catch(err){f.querySelector('[role=alert]').textContent=err.message}finally{b.disabled=false}
 }
}
const alertBox='<div role="alert"></div>'
async function create(){
 const {price}=await pApi('price')
 main.innerHTML=header+`<div class="wrap grid edit"><form class="panel"><h2>Votre invitation</h2><label>Style<select name="theme">${Object.entries(themes).filter(([id])=>!retiredModels.has(id)).map(([k,v])=>`<option value="${k}" ${k===theme?'selected':''}>${v}</option>`).join('')}</select></label>
<label>Langue de la page<select name="lang"><option value="fr">Français</option><option value="ar">العربية</option></select></label>
<label>Occasion<input required name="type" value="Mariage" maxlength="40" dir="auto"></label><label>Prénom(s)<input name="names" required maxlength="100" placeholder="Lina & Yacine" dir="auto"></label><label>Date et heure en Algérie<input type="datetime-local" name="date" required></label><label>Lieu et adresse<input name="place" maxlength="200" required dir="auto"></label><label>Message<textarea required name="message" maxlength="500" dir="auto">${seed.message}</textarea></label><label>Mobile pour le règlement avec ITsup<input type="tel" name="phone" required placeholder="0550123456" maxlength="20"></label><p>Votre téléphone reste privé. ITsup vous appellera pour finaliser la commande.</p>${alertBox}<button class="btn">Commander · ${money(price)}</button> <button type="button" class="ink" id="see">Aperçu</button></form><article></article></div>`
 const f=$('form')
 f.oninput=()=>$('.edit article').innerHTML=card(data(f))
 f.oninput()
 f.elements.lang.onchange=()=>{
 const a=ar(data(f))
 if(['Mariage','زفاف'].includes(f.elements.type.value))f.elements.type.value=a?'زفاف':'Mariage'
 const msg='يسعدنا حضوركم ومشاركتنا فرحة زفافنا'
 if([msg,seed.message].includes(f.elements.message.value))f.elements.message.value=a?msg:seed.message
 f.oninput()
 }
 $('#see').onclick=()=>{preview(data(f));$('dialog section').remove()}
 bind(f,async d=>location.hash='gestion/'+(await api('order',d)).owner)
}
async function manage(owner){
 const e=await api('manage',{owner}),link=base+'?i='+e.id
 main.innerHTML=header+`<div class="panel"><h2>${esc(e.details.names)}</h2><p>${e.active?'Invitation active':'Commande reçue · '+money(e.total??2900)+'. ITsup vous contactera pour le règlement avant activation.'}</p><label>Conservez ce lien privé pour gérer votre événement. Ne le partagez pas.<input readonly value="${esc(location.href)}"></label><button class="ink" id="copy">Copier le lien privé</button> <button class="ink" id="claim">Rattacher à mon compte</button>
${e.active?`<label>Lien des invités<input readonly value="${link}"></label><a href="${link}" class="ink">Ouvrir</a><h3>Présents · ${e.replies.filter(r=>r.answer).length}</h3>${e.replies.map(r=>'<div class="row line">'+esc(r.name)+'<strong>'+(r.answer?'Présent':'Absent')+'</strong></div>').join('')||'Aucune réponse'}`:''}
<div class="row"><button class="ink" id="remove">Supprimer l’événement</button></div>${alertBox}</div>`
 $('#copy').onclick=async function(){try{await navigator.clipboard.writeText(location.href);this.textContent='Lien copié'}catch{$('input').select();this.textContent='Copiez la sélection'}}
 $('#claim').onclick=async()=>{
  try{const result=await pApi('claim',{owner});location.replace(base+'#projet/'+result.id)}
  catch(error){$('[role=alert]').textContent=error.message}
 }
 $('#remove').onclick=async()=>{if(confirm('Supprimer définitivement la commande et toutes les réponses ?'))try{await api('delete',{owner});location.replace(base)}catch(e){$('[role=alert]').textContent=e.message}}
}
async function guest(id){
 const d=await api('invite?id='+encodeURIComponent(id)),tr=(f,a)=>ar(d)?a:f
 main.innerHTML=`<article class="only" lang="${d.lang}" dir="${ar(d)?'rtl':'ltr'}">${card(d)}<form><h3>${tr('Serez-vous là ?','هل ستحضرون؟')}</h3><label>${tr('Nom complet (visible par l’organisateur)','الاسم الكامل (يظهر للمنظم)')}<input required name="name" maxlength="100"></label><small>${tr('Le même nom remplace la réponse précédente.','نفس الاسم يغير الرد السابق.')}</small>${alertBox}<div class="row"><button class="btn" value="1">${tr('Je viens','سأحضر')}</button><button class="btn secondary" value="0">${tr('Je décline','أعتذر')}</button></div></form></article>`
 bind($('form'),async({name},b)=>{await api('reply',{id,name,answer:Number(b.value)});$('form').innerHTML='<p role="status">'+tr('Merci, votre réponse est enregistrée.','شكراً، تم تسجيل ردكم.')+'</p>'})
}
function admin(){
 main.innerHTML=header+'<form class="panel"><h3>Commandes ITsup</h3><label>Clé administrateur<input name="secret" type="password" required></label><button class="btn">Consulter</button>'+alertBox+'<div id="orders"></div></form>'
 bind($('form'),async d=>{
 secret=d.secret
 const rows=await api('list',{secret})
 $('#orders').innerHTML=rows.map(e=>`<div class="line">${esc(e.details.names)} · ${esc(e.phone)} · ${money(e.total??2900)}<br>${e.active?'Activée':'<button class="ink" type="button" data-id="'+e.id+'">Activer après paiement</button>'}</div>`).join('')||'Aucune commande'
 document.querySelectorAll('[data-id]').forEach(b=>b.onclick=async()=>{if(confirm('Règlement de cette commande reçu ?'))try{await api('activate',{secret,id:b.dataset.id});b.replaceWith('Activée')}catch(e){$('[role=alert]').textContent=e.message}})
 })
}
async function render(){
 scaleCards.disconnect()
 dialog.close()
 const [route,k,section]=location.hash.slice(1).split('/'),id=new URLSearchParams(location.search).get('i')
 main.classList.toggle('interior-page',!!id||['creation','espace','projet','connexion','inscription','admin','gestion','admin-historique'].includes(route))
 const initialPrice=main.querySelector('[data-initial-price]')?.dataset.initialPrice
 if(!initialPrice||main.classList.contains('interior-page'))main.innerHTML='<p role="status">Chargement…</p>'
 try{
 if(id)await publicInvite(id)
 else if(['creation','espace','projet','connexion','inscription','admin'].includes(route))await workspace(route,k,section)
 else if(route==='gestion')await manage(k)
 else if(route==='admin-historique')admin()
 else {const hash=location.hash;const price=initialPrice?Number(initialPrice):(await pApi('price')).price;if(hash!==location.hash)return;home(price);if(route==='demo')showDemo()}
 if(['occasions','modeles','catalogue','tarif','faq','etapes'].includes(route))document.getElementById(route==='catalogue'?'modeles':route).scrollIntoView()
 else scrollTo(0,0)
 }catch(e){main.innerHTML=header+'<p class="panel" role="alert">'+esc(e.message)+'</p>'}
}

