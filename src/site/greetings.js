const form = document.querySelector('#greeting-form')
const storageKey = '3ardalink-greetings'
const localCards = (() => {
 try { return JSON.parse(localStorage.getItem(storageKey)) || [] } catch { return [] }
})()

const save = () => {
 try { localStorage.setItem(storageKey,JSON.stringify(localCards));return true } catch { return false }
}
const requestCard = async fields => {
 const response = await fetch('/3ardaLink/voeux',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(fields)})
 const result = await response.json()
 if(!response.ok)throw new Error(result.error)
 return result
}

async function share(url,status) {
 try {
  if(navigator.share)await navigator.share({title:'Une carte pour vous',url})
  else {await navigator.clipboard.writeText(url);status.textContent='Lien copié.'}
 } catch(error){
  if(error.name!=='AbortError')status.textContent='Tu peux copier le lien depuis la barre d’adresse ou le champ de partage.'
 }
}

const received = document.querySelector('[data-card]')

if(form){
 const samples = [...document.querySelectorAll('.sample')]
 const preview = document.querySelector('.preview .postcard')
 const status = document.querySelector('#status')
 const submit = form.querySelector('[type=submit]')
 const fields = form.elements
 const saved = document.querySelector('#saved')
 const list = saved.querySelector('ul')
 let showing = samples[0]
 let defaults = showing.dataset
 const button = (caption,action) => {
  const node = document.createElement('button')
  node.type='button'
  node.textContent=caption
  node.onclick=action
  return node
 }
 function refreshList(){
  list.replaceChildren()
  for(const row of localCards.filter(row=>row.expires>Date.now())){
   const item=document.createElement('li')
   const link=document.createElement('a')
   link.href=row.url
   link.target="_top"
   link.textContent=row.title
   item.append(link,button('Partager',()=>share(row.url,status)),button('Retirer',async event=>{
    if(!confirm('Désactiver définitivement ce lien ?'))return
    const control=event.currentTarget
    control.disabled=true
    try{
     await requestCard({action:'delete',id:row.id,key:row.key})
     localCards.splice(localCards.indexOf(row),1)
     save()
     refreshList()
     status.textContent='Lien désactivé.'
    }catch(error){control.disabled=false;status.textContent=error.message}
   }))
   list.append(item)
  }
  saved.hidden=!list.childElementCount
 }
 function render(){
  preview.querySelector('h2').textContent=fields.title.value.trim()||defaults.title
  preview.querySelector('.card-copy p').textContent=fields.message.value.trim()||defaults.message
  preview.querySelector('.card-signature').textContent=fields.signature.value
 }
 for(const sample of samples)sample.onclick=()=>{
  if(sample===showing)return
  showing.setAttribute('aria-pressed','false')
  sample.setAttribute('aria-pressed','true')
  if(fields.title.value===defaults.title)fields.title.value=sample.dataset.title
  if(fields.message.value===defaults.message)fields.message.value=sample.dataset.message
  showing=sample
  defaults=sample.dataset
  fields.model.value=defaults.model
  preview.className='postcard '+defaults.model
  preview.querySelector('img').src=sample.querySelector('img').src
  render()
 }
 form.oninput=render
 form.onsubmit=async event=>{
  event.preventDefault()
  if(submit.disabled)return
  submit.disabled=true
  status.textContent='Création du lien…'
  const data=Object.fromEntries(new FormData(form))
  try{
   const row=await requestCard(data)
   localCards.unshift({...row,title:data.title})
   const stored=save()
   refreshList()
   status.textContent=stored?'Ta carte est prête.':'Ta carte est prête. Cet appareil ne peut pas conserver sa clé de retrait.'
   const link=document.createElement('input')
   link.value=row.url
   link.readOnly=true
   link.setAttribute('aria-label','Lien de la carte')
   link.onclick=()=>link.select()
   const actions=document.createElement('div')
   actions.className='share-tools'
   const open=document.createElement('a')
   open.href=row.url
   open.target="_blank"
   open.rel="noopener"
   open.textContent='Ouvrir la carte'
   actions.append(link,button('Partager',()=>share(row.url,status)),open)
   form.querySelector('.share-tools')?.remove()
   status.after(actions)
   link.focus()
  }catch(error){status.textContent=error.message||'Impossible de créer la carte.'}
  finally{submit.disabled=false}
 }
 refreshList()
}

const animated = document.querySelector('.postcard')
if(animated){
 const play = () => {
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  animated.classList.remove('playing')
  requestAnimationFrame(()=>requestAnimationFrame(()=>animated.classList.add('playing')))
 }
 document.querySelector('.replay')?.addEventListener('click',play)
 document.querySelectorAll('.sample').forEach(sample=>sample.addEventListener('click',play))
 play()
}
