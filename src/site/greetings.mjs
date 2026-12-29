import {createHash, randomBytes} from 'node:crypto'

const models = {
 'minuit': ['Minuit doré', 'voeu-minuit.webp', 'Bonne année !', 'Je te souhaite une année douce, lumineuse et pleine de belles surprises.'],
 'aube': ['Première aube', 'voeu-aube.webp', 'Une belle année commence', 'Que les jours qui viennent nous donnent mille bonnes raisons de nous retrouver.'],
 'revelillon': ['Minuit sur Alger', 'voeu-revelillon.webp', 'Bonne année !', 'Que cette nouvelle année soit pleine d’élan, de rires et de beaux projets.'],
 'hiver': ['Premières neiges en Kabylie', 'voeu-hiver.webp', 'Belles fêtes de fin d’année', 'Je te souhaite des fêtes chaleureuses et de doux moments avec tes proches.'],
 'yennayer': ['Yennayer en famille', 'voeu-yennayer.webp', 'Aseggas ameggaz', 'Que cette nouvelle année vous apporte la santé, la paix et de beaux moments en famille.'],
 'fitr': ["Le café de l’Aïd", "voeu-fitr.webp", "Aïd Moubarak", "تقبّل الله منّا ومنكم صالح الأعمال.\nQue ce matin de fête vous trouve en bonne santé, entourés de ceux que vous aimez."],
 'ramadan': ["La lanterne du soir", "voeu-ramadan.webp", "Ramadan Moubarak", "اللهمّ أعنّا على الصيام والقيام.\nQue ce mois apporte la paix à votre foyer et la joie de vous retrouver autour de la table."],
 'adha': ["La porte ouverte", "voeu-adha.webp", "Aïd el-Adha Moubarak", "بارك الله فيكم وفي أهلكم.\nQue votre maison soit pleine de rires et votre table, de visages aimés."],
 'qadr': ["La nuit du pardon", "voeu-qadr.webp", "Laylat al-Qadr", "اللهمّ إنّك عفوّ تحبّ العفو فاعفُ عنّا.\nEn cette nuit précieuse, que vos prières soient exaucées."]
}

const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char])
const token = () => randomBytes(24).toString('hex')
const digest = value => createHash('sha256').update(value).digest('hex')
const tokenPattern = /^[a-f0-9]{48}$/
const duration = 90 * 24 * 60 * 60 * 1000

// Preserve the illustration of cards already shared with an older model.
const legacyArt = {jasmin:'olive.webp',lune:'art-bebe.webp'}
const artFor = model => models[model]?.[1] || legacyArt[model]

function artwork(model) {
 return '<img src="/3ardaLink/editorial/'+artFor(model)+'" alt="" width="506" height="1024">'
}

function card(model, title, message, signature) {
 return `<article class="postcard ${model}">
  <div class="card-cover">${artwork(model)}<div class="card-motion" aria-hidden="true">${'<i></i>'.repeat(10)}</div></div>
  <div class="card-copy"><h2 dir="auto">${escape(title)}</h2><p dir="auto">${escape(message)}</p><p class="card-signature" dir="auto">${escape(signature)}</p></div>
 </article>`
}

function page(title, content, {image, description, url, studio, recipient} = {}) {
 return `<!doctype html><html lang="fr"${studio?' class="embedded-studio"':''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${escape(title)} · 3ardaLink</title>
 <meta name="description" content="${escape(description||'Créez une carte gratuite pour le Nouvel An, Yennayer, Ramadan ou l’Aïd.')}">
 ${url?`<link rel="canonical" href="${escape(url)}">`:''}
 ${image?`<meta property="og:type" content="website"><meta property="og:title" content="Une carte pour vous · 3ardaLink"><meta property="og:description" content="Ouvrez la carte que l’on vous a envoyée."><meta property="og:image" content="${escape(image)}"><meta name="twitter:card" content="summary_large_image">`:''}
 <link rel="stylesheet" href="/3ardaLink/greetings.css"><script src="/3ardaLink/greetings.js" defer></script></head>
 <body class="${recipient?'recipient-page':studio?'studio-embed':''}">${studio||recipient?'':'<header class="paper-nav"><a class="brand" href="/3ardaLink/">3ardaLink</a><a href="/3ardaLink/voeux">Cartes de vœux</a></header>'}<main>${content}</main></body></html>`
}

const gallery = () => Object.entries(models).map(([id,[label,,title,message]],i)=>`<button type="button" class="sample ${id}" aria-pressed="${i===0}" data-model="${id}" data-title="${escape(title)}" data-message="${escape(message)}">
 <div class="sample-art">${artwork(id)}<strong>${escape(title)}</strong></div><span>${escape(label)}</span></button>`).join('')

export function createGreetings(db, base) {
 const insert = db.prepare('INSERT INTO greeting_cards VALUES (?,?,?,?,?,?,?)')
 const read = db.prepare('SELECT model,title,message,signature FROM greeting_cards WHERE id=? AND expires>?')
 const remove = db.prepare('DELETE FROM greeting_cards WHERE id=? AND edit_key_hash=?')
 const expired = db.prepare('DELETE FROM greeting_cards WHERE expires<=?')
 const attempts = new Map()
 const respond = (res,status,type,body) => res.writeHead(status,{'Content-Type':type+'; charset=utf-8'}).end(body)
 const json = (res,status,data) => respond(res,status,'application/json',JSON.stringify(data))
 return async function greetings(req,res,url) {
  const id = url.searchParams.get('carte')
  if(req.method==='GET'){
   const studio = id===null && url.searchParams.get('studio')==='1'
   if(studio){
    res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'self'")
    res.setHeader('X-Robots-Tag','noindex, noarchive')
   }
   if(id===null)return respond(res,200,'text/html',page('Cartes de vœux gratuites',`
    <div class="greeting-heading"><h1>${studio?'Atelier des vœux':'Cartes de vœux'}</h1><p>Du Nouvel An à Yennayer, de Ramadan à l’Aïd. Personnalise tes vœux et partage-les gratuitement, sans compte.</p></div>
    <section class="pick" aria-labelledby="pick-title"><h2 id="pick-title">Choisir un modèle</h2><div class="gallery">${gallery()}</div></section>
    <section class="studio-greeting"><form id="greeting-form"><h2>Écrire la carte</h2>
    <input type="hidden" name="model" value="minuit">
    <label>Titre<input name="title" maxlength="64" required dir="auto" value="${escape(models.minuit[2])}"></label>
    <label>Message<textarea name="message" maxlength="500" required rows="5" dir="auto">${escape(models.minuit[3])}</textarea></label>
    <label>Signature <small>(facultative)</small><input name="signature" maxlength="60" dir="auto"></label>
    <p class="privacy">Toute personne disposant du lien peut lire ta carte. Le lien expire après 90 jours.</p>
    <button type="submit" class="action">Créer le lien gratuit</button><p id="status" role="status"></p>
    </form><div class="preview"><h2>Aperçu</h2>${card('minuit',models.minuit[2],models.minuit[3],'')}<button type="button" class="replay">Rejouer l’animation</button></div></section>
    <section id="saved" hidden><h2>Cartes créées sur cet appareil</h2><ul></ul></section>`,{url:new URL('voeux',base),studio}))
   res.setHeader('X-Robots-Tag','noindex, noarchive')
   const item = tokenPattern.test(id) && read.get(id,Date.now())
   if(!item)return respond(res,404,'text/html',page('Carte indisponible','<h1>Cette carte est indisponible.</h1><a href="/3ardaLink/voeux">Créer une carte</a>'))
   const image = new URL('editorial/'+artFor(item.model),base)
   return respond(res,200,'text/html',page('Une carte pour vous',`<a class="recipient-brand" href="/3ardaLink/voeux"><strong>3ardaLink</strong><span>Crée ta carte</span></a><div class="received" data-card>${card(item.model,item.title,item.message,item.signature)}</div>`,{image,recipient:true}))
  }
  res.setHeader('X-Robots-Tag','noindex')
  if(req.method!=='POST')return json(res,405,{error:'Méthode indisponible.'})
  if(req.headers['content-type']!=='application/json')return json(res,415,{error:'Format invalide.'})
  const now = Date.now()
  const ip = process.env.TRUST_PROXY==='1'&&req.headers['x-forwarded-for']?.split(',').at(-1).trim()||req.socket.remoteAddress
  for(const [address, entry] of attempts)if(entry.until<=now)attempts.delete(address)
  const entry = attempts.get(ip)||{until:now+600000,count:0}
  if(entry.count>=30)return json(res,429,{error:'Réessaie dans quelques minutes.'})
  entry.count++
  attempts.set(ip,entry)
  const chunks = []
  let size = 0
  for await (const chunk of req.iterator({destroyOnReturn:false})){
   size+=chunk.length
   if(size>6000){req.resume();return json(res,413,{error:'La carte est trop longue.'})}
   chunks.push(chunk)
  }
  let data
  try{data=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return json(res,400,{error:'Données invalides.'})}
  if(!data||typeof data!=='object')return json(res,400,{error:'Données invalides.'})
  if(data.action==='delete'){
   if(typeof data.id!=='string'||typeof data.key!=='string'||!tokenPattern.test(data.id)||!tokenPattern.test(data.key))return json(res,400,{error:'Données invalides.'})
   if(!remove.run(data.id,digest(data.key)).changes)return json(res,404,{error:'Carte indisponible ou accès refusé.'})
   return json(res,200,{deleted:true})
  }
  const {model,title,message,signature=''} = data
  const valid = (value,max) => typeof value==='string'&&value.length<=max
  if(typeof model!=='string'||!Object.hasOwn(models,model)||!valid(title,64)||!title.trim()||!valid(message,500)||!message.trim()||!valid(signature,60)){
   return json(res,400,{error:'Vérifie le titre, le message et le modèle.'})
  }
  const cardId=token(), key=token(), expires=now+duration
  expired.run(now)
  insert.run(cardId,digest(key),model,title.trim(),message.trim(),signature.trim(),expires)
  const link=new URL('voeux',base)
  link.searchParams.set('carte',cardId)
  return json(res,201,{id:cardId,key,url:link.href,expires})
 }
}
