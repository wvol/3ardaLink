function setupJourney(form,item,current,repaint,validated){
 const f=form.elements
 const [theme,text,extras,animation]=form.querySelectorAll('.edit-block')
 const bar=form.querySelector('.save-bar'),save=bar.querySelector('[type=submit]')
 const sections=[theme,text]
 const preview=$('#editor-preview'),box=form.parentElement
 text.querySelector('h2').textContent='Les détails de votre événement'
 const french=f.names.closest('label'),arabic=f.namesAr.closest('label')
 text.querySelector('h2').after(f.lang.closest('label'),french,arabic,
  text.querySelector('.schedule-fields')||form.querySelector('.schedule-fields'),f.place.closest('label'))
 const transcription=$('#auto-ar')
 transcription.classList.add('transcription-reset')
 const messages=document.createElement('details')
 messages.className='optional-fields'
 messages.innerHTML='<summary>Modifier les messages proposés</summary>'
 for(const node of [...text.children].slice(6))messages.append(node)
 text.append(messages)
 arabic.after(transcription)
 if(f.phone)text.insertBefore(f.phone.closest('label'),messages)
 f.place.closest('label').after(f.type.closest('label'))
 theme.querySelector('.sample-help')?.remove()

 theme.querySelector('h2').textContent='Choisissez un modèle'
 animation.querySelector('h2').textContent='Animation d’ouverture'
 const options=document.createElement('details')
 options.className='optional-fields'
 options.innerHTML='<summary>Personnaliser les photos, l’ouverture et les fonctions</summary>'
 const photos=document.createElement('section')
 photos.innerHTML='<h3>Photos (facultatif)</h3><div class="image-check"></div>'
 const photoStart=animation.querySelector('#portrait').closest('label')
 for(const node of [...animation.children].slice([...animation.children].indexOf(photoStart)))photos.append(node)
 extras.querySelector('h2').textContent='Fonctions et rendez-vous'
 const chime=f.chime.closest('label')
 chime.classList.remove('checkbox')
 f.chime.setAttribute('role','switch')
 const features=extras.querySelector('.feature-choices')
 features.prepend(chime)
 features.querySelectorAll('input').forEach(input=>input.setAttribute('role','switch'))
 photos.querySelectorAll('input[type=file]').forEach(enhanceUpload)
 animation.insertAdjacentHTML('beforeend','<button type="button" class="chip" id="try-again">Rejouer l’ouverture</button>')
 options.append(photos,animation,extras)
 theme.append(options)

 const progress=document.createElement('div')
 progress.className='journey-progress journey-stage'
 progress.tabIndex=-1
 form.prepend(progress)
 bar.before(...sections)
 bar.insertAdjacentHTML('afterbegin','<button type="button" id="back-step" class="chip">Retour</button>')
 bar.insertAdjacentHTML('beforeend','<button type="button" id="next-step" class="btn">Renseigner l’événement</button>')
 bar.append(save)
 const nextButton=$('#next-step'),backButton=$('#back-step')
 let index=0
 function play(){
  preview.dataset.theme=''
  repaint()
  preview.querySelector('[data-open]')?.click()
 }
 function go(next,scroll=true){
  index=next
  progress.textContent=next===0?'1 sur 2 · Modèle':'2 sur 2 · Événement'
  box.dataset.step=String(next)
  sections.forEach((section,i)=>{section.hidden=i!==next})
  nextButton.hidden=next!==0
  backButton.hidden=next===0
  save.hidden=next===0
  save.textContent=item&&item.locked?'Enregistrer les modifications':'Passer à la commande'
  preview.dataset.theme=''
  repaint()
  if(scroll){box.scrollIntoView({block:'start'});progress.focus({preventScroll:true})}
 }
 backButton.onclick=()=>go(0)
 nextButton.onclick=()=>go(1)
 $('#try-again').onclick=play
 form.addEventListener('invalid',e=>{
  const step=sections.findIndex(el=>el.contains(e.target))
  if(!validated&&step>=0&&step!==index)go(step)
  const details=e.target.closest('details')
  if(details)details.open=true
 },true)
 form.addEventListener('submit',e=>{
  if(index===0){e.preventDefault();e.stopImmediatePropagation();nextButton.click()}
 },true)
 form.querySelectorAll('[data-motion-choice]').forEach(button=>button.onclick=()=>{
  f.animation.value=button.dataset.motionChoice
  play()
 })
 if(validated){
  box.classList.add('validated-editor')
  const d=item.details
  for(const input of [f.names,f.namesAr,f.type]){
   input.readOnly=true
   input.closest('label').hidden=true
  }
  transcription.hidden=true
  progress.remove()
  nextButton.remove()
  backButton.remove()
  text.querySelector('h2').textContent=d.names
  text.querySelector('h2').insertAdjacentHTML('afterend',`<p class="revision-info">${esc(d.type)} · ${esc(themes[d.theme])}<br>Carte validée. Le modèle, la catégorie, le titre et les prénoms sont définitifs.</p>`)
  messages.querySelector('summary').textContent='Messages et programme'
  options.querySelector('summary').textContent='Photos, illustrations, animations et fonctions'
  text.append(options)
  theme.hidden=true
  index=1
  box.dataset.step='1'
  save.textContent='Enregistrer les modifications'
  bar.insertAdjacentHTML('beforeend','<button type="button" class="chip" id="cancel-revision">Annuler</button>')
  $('#cancel-revision').onclick=()=>render()
  repaint()
 }else go(0,false)
}
function curtainControls(container,open,reduced,lang){
 const front=container.firstElementChild
 front.classList.add('theatre')
 const hint=document.createElement('span')
 hint.className='pull-hint'
 hint.textContent=({fr:'↔  Tirez le rideau',ar:'اسحب الستارة  ↔',en:'↔  Pull the curtain'})[lang]
 open.after(hint)
 let down=null
 function move(progress,smooth){
  front.style.setProperty('--pleat',String(progress))
  front.classList.toggle('dragging',!smooth)
 }
 front.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||e.target.closest('button,a'))return
  down={x:e.clientX,w:front.clientWidth,id:e.pointerId}
  front.setPointerCapture(e.pointerId)
 }
 front.onpointermove=e=>{
  if(!down||e.pointerId!==down.id)return
  const p=Math.min(1,Math.abs(e.clientX-down.x)/(down.w*.46))
  move(p,false)
  if(p>.63){down=null;open.click()}
 }
 front.onlostpointercapture=front.onpointercancel=front.onpointerup=()=>{if(down){down=null;move(0,true)}}
}
// Les deux pans sont imprimés du motif de la carte elle-même.
function openCurtain(front,layer,motions){
 const opts={duration:980,easing:'cubic-bezier(.32,.04,.18,1)',fill:'both'}
 for(const side of ['left','right']){
  const wing=document.createElement('div')
  wing.className='door velvet '+side
  const paper=front.cloneNode(true)
  paper.classList.remove('dragging')
  wing.append(paper)
  layer.append(wing)
  motions.push(wing.animate([{transform:'scaleX(1)'},{transform:'scaleX(.88)',offset:.24},{transform:'scaleX(0)'}],opts))
  motions.push(paper.animate([{opacity:1,offset:.58},{opacity:0}],opts))
 }
}
function enhanceUpload(input){
 const label=input.closest('label')
 label.classList.add('file-drop')
 const affordance=document.createElement('span')
 affordance.className='file-drop-action'
 affordance.setAttribute('aria-hidden','true')
 affordance.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 16V4m-5 5 5-5 5 5M5 15v5h14v-5"/></svg><span>Choisir '+(input.multiple?'des fichiers':'un fichier')+'</span><small>ou glisser-déposer ici</small>'
 const status=document.createElement('span')
 status.className='file-drop-status'
 status.setAttribute('role','status')
 label.append(affordance,status)
 input.addEventListener('change',()=>{
  const files=[...input.files]
  status.textContent=files.length?files.map(file=>file.name).join(', '):''
 })
 label.addEventListener('dragover',event=>{
  if(!event.dataTransfer.types.includes('Files'))return
  event.preventDefault()
  event.dataTransfer.dropEffect='copy'
  label.classList.add('drag-over')
 })
 label.addEventListener('dragleave',event=>{
  if(!label.contains(event.relatedTarget))label.classList.remove('drag-over')
 })
 label.addEventListener('drop',event=>{
  event.preventDefault()
  label.classList.remove('drag-over')
  const files=[...event.dataTransfer.files]
  if(!files.length)return
  const accepted=input.accept.split(',')
  if(files.some(file=>!accepted.includes(file.type))){
   status.textContent='Format non accepté. Vérifiez les formats indiqués.'
   return
  }
  if(!input.multiple&&files.length!==1){
   status.textContent='Déposez un seul fichier.'
   return
  }
  const transfer=new DataTransfer()
  for(const file of files)transfer.items.add(file)
  input.files=transfer.files
  input.dispatchEvent(new Event('change',{bubbles:true}))
 })
 input.form?.addEventListener('reset',()=>{status.textContent=''})
}
const baridiNumber='00799999002735378769'
function readDocument(input){
 const file=input?.files[0]
 if(!file)return Promise.resolve('')
 if(file.size>3145728)throw Error('Choisissez un fichier de 3 Mo maximum.')
 return new Promise((resolve,reject)=>{
  const r=new FileReader()
  r.onload=()=>resolve(r.result)
  r.onerror=()=>reject(Error('Lecture impossible, choisissez un autre fichier.'))
  r.readAsDataURL(file)
 })
}
const proofField='<label>Justificatif de paiement (facultatif)<input id="proof" type="file" accept="image/jpeg,image/png,application/pdf"><small>JPG, PNG ou PDF · 3 Mo maximum. Visible par vous et l’administration.</small></label>'
function paymentForm(e,pending=false){
 const gifty=e.payment?.method==='gifty'
 return `<section class="pay-box">
 <h3>${pending?'Votre règlement':'Mode de règlement'}</h3>
 ${pending?'<strong>'+(gifty?'Gifty App':'BaridiMob')+'</strong>':`<div class="methods"><label><input type="radio" name="method" value="baridi" checked>BaridiMob</label><label><input type="radio" name="method" value="gifty" disabled>Gifty App</label></div>`}
 <div class="rib" ${gifty&&pending?'hidden':''}><span>Virement BaridiMob</span><strong>${baridiNumber}</strong><button type="button" class="chip" id="copy-rib">Copier le numéro</button></div>
 <div class="gift" ${gifty&&pending?'':'hidden'}><p>Scannez ce QR dans Gifty App et vérifiez le destinataire avant de payer.</p><img alt="QR de paiement Gifty" hidden><a download="Gifty" hidden>Enregistrer le QR</a></div>
 <small class="gift-status" role="status"></small>
 <p>${pending?'Ajoutez votre justificatif dès que le virement est effectué.':'Vous pouvez joindre votre justificatif maintenant ou revenir dans Mes invitations après la commande.'} Le lien sera généré après vérification par ITsup.</p>
 ${proofField}</section>`
}
function receiptInfo(e){
 const doc=e.payment?.proof
 return `<div class="receipt-info"><strong>${e.payment?.method==='gifty'?'Gifty App':'BaridiMob'}</strong> · ${doc?'Justificatif reçu':'Aucun justificatif joint'}${doc?'<button type="button" class="chip" id="see-proof">Télécharger le justificatif</button>':''}</div>`
}
async function wirePayment(root,e){
 const attachment=root.querySelector('#see-proof')
 if(attachment)attachment.onclick=async()=>{
  const proof=e.payment.proof
  const type=proof.startsWith('data:application/pdf')?'pdf':proof.startsWith('data:image/png')?'png':'jpg'
  const a=document.createElement('a')
  a.href=proof;a.download='justificatif-'+e.id.slice(0,6)+'.'+type;a.click()
 }
 const box=root.querySelector('.pay-box')
 if(!box)return
 enhanceUpload(box.querySelector('#proof'))
 const baridi=box.querySelector('.rib'),gift=box.querySelector('.gift'),status=box.querySelector('.gift-status')
 const copy=box.querySelector('#copy-rib'),radio=box.querySelector('[value=gifty]')
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(baridiNumber);copy.textContent='Numéro copié'}catch{status.textContent='Sélectionnez le numéro pour le copier.'}}
 box.querySelectorAll('[name=method]').forEach(r=>r.onchange=()=>{baridi.hidden=radio.checked;gift.hidden=!radio.checked})
 if(!radio&&gift.hidden)return
 try{
  const {qr}=await pApi('gifty')
  if(!qr){status.textContent='Gifty indisponible pour le moment.';return}
  if(radio)radio.disabled=false
  const img=gift.querySelector('img'),a=gift.querySelector('a')
  a.href=img.src=qr
  a.download='Gifty.'+(qr.startsWith('data:image/png')?'png':'jpg')
  img.hidden=a.hidden=false
 }catch{status.textContent='Impossible de charger le QR Gifty.'}
}
async function giftSettings(root){
 const block=document.createElement('details')
 block.className='gift-settings'
 block.innerHTML='<summary>Règlements · Gifty App et BaridiMob</summary><p>BaridiMob · '+baridiNumber+'</p><form class="sheet"><img alt="QR Gifty actuel" hidden><label>QR officiel Gifty · PNG ou JPG<input type="file" accept="image/png,image/jpeg" required></label><small>Vérifiez le destinataire dans Gifty avant de proposer ce QR aux clients. Maximum 3 Mo.</small>'+alertBox+'<button class="btn small">Enregistrer le QR</button><button type="button" class="chip" hidden>Retirer le QR</button><p role="status"></p></form>'
 root.querySelector('#tariff').after(block)
 const f=block.querySelector('form'),img=f.querySelector('img'),remove=f.querySelector('[type=button]'),status=f.querySelector('[role=status]')
 function show(qr){img.hidden=remove.hidden=!qr;if(qr)img.src=qr;status.textContent=qr?'Gifty activé.':'Gifty désactivé. Importez le QR pour l’activer.'}
 enhanceUpload(f.querySelector('input'))
 show((await pApi('gifty')).qr)
 f.querySelector('input').onchange=async e=>{try{const url=await readDocument(e.target);if(url){img.src=url;img.hidden=false;status.textContent='Aperçu · Enregistrez après vérification.'}}catch(err){status.textContent=err.message}}
 submit(f,async()=>{const qr=await readDocument(f.querySelector('input'));if(!qr||!confirm('Activer ce QR Gifty pour les règlements ?'))return;await pApi('setGifty',{qr});show(qr);f.reset()})
 remove.onclick=async()=>{if(confirm('Retirer ce QR des règlements ?')){await pApi('setGifty',{qr:''});show('');f.reset()}}
}
async function notifyClient(slot){
 let notices
 try { notices=await pApi('notifications') } catch { return }
 if(!slot.isConnected)return
 const panel=document.createElement('details')
 panel.className='workspace-notices'
 slot.append(panel)
 const draw=()=>{
  const count=notices.filter(n=>!n.seen).length
  panel.innerHTML=`<summary>Notifications${count?' <b>'+count+'</b>':''}</summary>
   <div class="notice-inbox"><div class="notice-heading"><strong>Notifications</strong>
   ${count?'<button class="chip" data-read-all type="button">Tout marquer comme lu</button>':''}</div>
   ${notices.map((n,i)=>`<a href="${n.event?'#projet/'+esc(n.event):location.hash.startsWith('#admin')?'#admin/invitations':'#espace'}" data-notice="${i}" class="${n.seen?'':'unread'}"><strong>${esc(n.title)}</strong><span>${esc(n.message)}</span></a>`).join('')||'<p>Aucune notification.</p>'}<p role="status"></p></div>`
 }
 draw()
 async function pollNotices(){
  if(!slot.isConnected)return
  if(!document.hidden&&!panel.open){
   try{
    const fresh=await pApi('notifications')
    if(!panel.open&&JSON.stringify(fresh)!==JSON.stringify(notices)){notices=fresh;draw()}
   }catch{}
  }
  setTimeout(pollNotices,30000)
 }
 setTimeout(pollNotices,30000)
 panel.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&panel.open){panel.open=false;panel.querySelector('summary').focus()}
 })
 panel.onclick=async e=>{
  const button=e.target.closest('[data-read-all]')
  const link=e.target.closest('[data-notice]')
  if(!button&&!link)return
  e.preventDefault()
  const href=link?.getAttribute('href')
  try{
   if(button){
    button.disabled=true
    await pApi('readNotice',{all:true})
    notices.forEach(n=>{n.seen=1})
    draw()
    panel.querySelector('summary').focus()
   }else{
    const notice=notices[link.dataset.notice]
    if(!notice.seen)await pApi('readNotice',{id:notice.id})
    notice.seen=1
    panel.open=false
    if(href!==location.hash)location.hash=href
    else draw()
   }
  }catch{
   if(button)button.disabled=false
   panel.querySelector('[role=status]').textContent='Impossible de marquer comme lu. Réessayez.'
  }
 }
}
