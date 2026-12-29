import {createGreetings} from './greetings.mjs'
import storefront from './storefront.js'
import {createPlatform} from './platform.mjs'
import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {randomBytes,createHash} from 'node:crypto'
import {existsSync, readFileSync, statSync} from 'node:fs'
process.chdir(import.meta.dirname)
const db=new DatabaseSync(process.env.DB||'data.sqlite')
db.exec('PRAGMA busy_timeout=5000')
db.exec(readFileSync('schema.sql','utf8'))
const q=s=>db.prepare(s), key=()=>randomBytes(24).toString('hex'), hash=s=>createHash('sha256').update(String(s)).digest('hex')
const check=(ok,m='Données invalides')=>{if(!ok)throw new Error(m)}
const platform=createPlatform(db)
if(process.env.N0C_APP==='1'&&!q("SELECT id FROM accounts WHERE role='admin' AND enabled=1 LIMIT 1").get())throw Error('Configurez ADMIN_EMAIL et ADMIN_PASSWORD dans N0C avant le premier démarrage.')
function api(route,b){
 const str=(k,n=100)=>{
 check(typeof b[k]==='string'&&b[k].trim()&&b[k].length<=n)
 return b[k].trim()
 }
 const {id,owner}=b
 switch(route){
 case 'order':{
 const phone=str('phone',20),token=key()
 check(/^(0|\+213)[567]\d{8}$/.test(phone),'Numéro mobile algérien invalide')
 const details={names:str('names'),place:str('place',200),date:str('date',16),type:str('type',40),message:str('message',500),theme:str('theme',10),lang:str('lang',2)}
 check(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(details.date)&&Date.parse(details.date+'+01:00')>Date.now(),'Choisissez une date future')
 check(['rose','arche','table'].includes(details.theme)&&['fr','ar'].includes(details.lang))
 const legacyId=key()
 return platform.atom(()=>{
 q('INSERT INTO events(id,owner,phone,details) VALUES(?,?,?,?)').run(legacyId,hash(token),phone,JSON.stringify(details))
 q("INSERT INTO billing SELECT ?,price,price,'' FROM tariff").run(legacyId)
 platform.alertAdmins({id:legacyId,details:JSON.stringify(details)},'Nouvelle commande')
 return {owner:token}
 })
 }
 case 'manage':
 case 'delete':{
 const e=q('SELECT id,details,active,(SELECT total FROM billing WHERE event=events.id) total FROM events WHERE owner=?').get(hash(owner))
 check(e,'Lien privé invalide')
 if(route==='delete'){check(!q('SELECT 1 FROM workspaces WHERE event=?').get(e.id),'Gérez cette carte dans votre espace.');return q('DELETE FROM events WHERE owner=?').run(hash(owner))}
 return {...e,details:JSON.parse(e.details),replies:q('SELECT name,answer FROM replies WHERE event=?').all(e.id)}
 }
 case 'list':
 case 'activate':
 check(process.env.ADMIN_KEY?.length>=16&&b.secret===process.env.ADMIN_KEY,'Accès refusé')
 if(route==='activate')return platform.atom(()=>{
  const e=q('SELECT id,details FROM events WHERE id=? AND active=0 AND id NOT IN (SELECT event FROM workspaces)').get(id)
  check(e,'Invitation indisponible')
  platform.alertAdmins(e,'Invitation validée et publiée')
  return q('UPDATE events SET active=1,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(id)
 })
 return q('SELECT id,phone,details,active,(SELECT total FROM billing WHERE event=events.id) total FROM events WHERE id NOT IN (SELECT event FROM workspaces) ORDER BY created_at DESC').all().map(e=>({...e,details:JSON.parse(e.details)}))
 case 'invite':
 case 'reply':{
 const e=q('SELECT details FROM events WHERE id=COALESCE((SELECT event FROM publication_links WHERE token=?),?) AND active=1 AND NOT EXISTS(SELECT 1 FROM publication_links WHERE event=events.id AND token<>?)').get(id,id,id)
 check(e,'Invitation indisponible')
 if(route==='invite')return JSON.parse(e.details)
 check(JSON.parse(e.details).features?.rsvp!==false)
 check([0,1].includes(b.answer))
 return q('INSERT INTO replies(id,event,name,answer) VALUES(?,?,?,?) ON CONFLICT(event,name) DO UPDATE SET answer=excluded.answer,updated_at=CURRENT_TIMESTAMP').run(key(),id,str('name'),b.answer)
 }
 default:throw Error()
 }
}
const htmlEscape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char])
const shareRoot = new URL((process.env.PUBLIC_URL||'https://itsup-dz.com/3ardaLink/').replace(/\/?$/, '/'))
const greetings=createGreetings(db,shareRoot)
const brandTitle='Invitations animées et faire-part en Algérie | 3ardaLink'
const brandDescription='Créez votre faire-part de mariage, de naissance ou d’anniversaire en Algérie. Partagez votre invitation par lien et suivez les confirmations en ligne.'
function publicHome(price){
 const {wordmark,ownership,occasionGroups,introduction,eventGuide,offerChoices}=storefront
 const occasions=occasionGroups.map(group=>`<li><strong>${group.caption}</strong> — ${group.description}</li>`).join('')
 return `<div class="storefront" data-initial-price="${price}">
  <header class="wrap">${wordmark}<a href="voeux">Cartes de vœux gratuites</a></header>
  <div class="launch"><div class="wrap launch-layout">
   <div class="hero-copy"><h1>Le plaisir<br>de les inviter.</h1><p>${introduction}</p></div>
   <img src="editorial/share-brand.jpg" width="1200" height="630" loading="lazy" alt="Sélection de faire-part 3ardaLink">
  </div></div>
  <section class="wrap occasions" id="occasions"><h2>Chaque occasion a son invitation.</h2><ul>${occasions}</ul></section>
  ${offerChoices(price)}
  ${eventGuide(price)}
  <footer class="wrap storefront-footer">${ownership}</footer>
 </div>`
}
function serviceData(price,image){
 const service={
  '@context':'https://schema.org','@type':'Service',name:'3ardaLink',
  serviceType:'Création de faire-part et d’invitations numériques',
  url:shareRoot.href,description:brandDescription,image:image.href,
  areaServed:{'@type':'Country',name:'Algérie'},
  provider:{'@type':'Organization',name:'ITsup DZ',url:'https://itsup-dz.com/'},
  offers:{'@type':'Offer',price,priceCurrency:'DZD',url:shareRoot.href+'#tarif'}
 }
 return `<script type="application/ld+json">${JSON.stringify(service).replaceAll('<','\\u003c')}</script>`
}
const shareLocales={fr:'fr_DZ',ar:'ar_DZ',en:'en_GB'}
function shareDate(details,lang){
 const date=new Date(String(details.date)+'+01:00')
 return Number.isFinite(date.getTime())?new Intl.DateTimeFormat(lang==='ar'?'ar-DZ':lang==='en'?'en-GB':'fr-DZ',{dateStyle:'long',timeZone:'Africa/Algiers'}).format(date):''
}
function sharePage(id){
 let page=readFileSync('index.html','utf8')
 const event=id&&q(`SELECT details FROM events WHERE id=COALESCE((SELECT event FROM publication_links WHERE token=?),?) AND active=1 AND NOT EXISTS(SELECT 1 FROM publication_links WHERE event=events.id AND token<>?)`).get(id,id,id)
 const details=event?JSON.parse(event.details):null
 const lang=details&&Object.hasOwn(shareLocales,details.lang)?details.lang:'fr'
 const title=details?(lang==='ar'&&details.namesAr||details.names)+' · 3ardaLink':brandTitle
 const description=details?[({ar:'دعوة',en:'Invitation'})[lang]||(details.type||'Invitation'),shareDate(details,lang),details.place].filter(Boolean).join(' · '):brandDescription
 const theme=details?.theme
 const themedImage=theme==='aures'?'editorial/preview-aures-duo.jpg':typeof theme==='string'&&/^[a-z-]+$/.test(theme)?'editorial/'+(['nuit','minaret','ange','azur','table','rentree'].includes(theme)?'preview-':'share-')+theme+'.jpg':''
 const image=themedImage&&existsSync(themedImage)?themedImage:'editorial/share-brand.jpg'
 const imageUrl=new URL(image,shareRoot)
 const canonical=new URL(shareRoot)
 if(details)canonical.searchParams.set('i',id)
 const alt=details?({ar:'رسم من الدعوة',en:'Illustration from the invitation',fr:'Illustration de l’invitation'})[lang]:'Sélection de cartes d’invitation 3ardaLink'
 const values={
  'og:title':title,'og:description':description,'og:site_name':'3ardaLink','og:type':'website','og:locale':shareLocales[lang],
  'og:url':canonical,'og:image':imageUrl,'og:image:type':'image/jpeg','og:image:width':1200,'og:image:height':630,'og:image:alt':alt
 }
 if(imageUrl.protocol==='https:')values['og:image:secure_url']=imageUrl
 const twitter={'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':imageUrl,'twitter:image:alt':alt}
 const tags=[`<title>${htmlEscape(title)}</title>`,`<meta name="description" content="${htmlEscape(description)}">`,
  `<link rel="canonical" href="${htmlEscape(canonical)}">`,
  `<meta name="robots" content="${id?'noindex, noarchive':'max-image-preview:large'}">`,
  ...Object.entries(values).map(([key,value])=>`<meta property="${key}" content="${htmlEscape(value)}">`),
  ...Object.entries(twitter).map(([key,value])=>`<meta name="${key}" content="${htmlEscape(value)}">`)]
 if(!id){
  const {price}=q('SELECT price FROM tariff').get()
  tags.push(serviceData(price,imageUrl))
  page=page.replace('<main></main>',()=>`<main>${publicHome(price)}</main>`)
 }
 return page.replace(/<title>.*?<\/title>/,()=>tags.join('\n')).replace('<html lang="fr">',`<html lang="${lang}">`)
}
const uPlatform=req=>req.url.startsWith('/3ardaLink/api/p/')
const safePlatformError=e=>e.code||e instanceof SyntaxError||e instanceof TypeError?'Requête impossible':e.message
createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Referrer-Policy','no-referrer')
 res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; style-src-attr 'unsafe-inline'; img-src 'self' data: blob: https:")
 res.setHeader('Cache-Control','no-store')
 try{
 const u=new URL(req.url,'http://localhost')
 // Certains montages Passenger retirent le préfixe avant de transmettre la requête.
 if(process.env.N0C_APP==='1'&&!/^\/3ardalink(?:\/|$)/i.test(u.pathname)){
  u.pathname='/3ardaLink'+u.pathname
  req.url=u.pathname+u.search
 }
 if(u.pathname==='/'||/^\/3ardalink(?:\/|$)/i.test(u.pathname)&&!u.pathname.startsWith('/3ardaLink/')){
  const dest=u.pathname.replace(/^\/3ardalink\/?/i,'/3ardaLink/')
  return res.writeHead(308,{Location:(dest==='/'?'/3ardaLink/':dest)+u.search}).end()
 }
 check(u.pathname.startsWith('/3ardaLink/'))
 if(u.pathname==='/3ardaLink/index.html')return res.writeHead(308,{Location:'/3ardaLink/'+u.search}).end()
 const file=u.pathname.slice(11)||'index.html'
 if(file==='voeux')return await greetings(req,res,u)
 if(file==='voeux/')return res.writeHead(308,{Location:'/3ardaLink/voeux'+u.search}).end()
 if(file==='sitemap.xml'){
  res.setHeader('Content-Type','application/xml; charset=utf-8')
  return res.end(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${htmlEscape(shareRoot.href)}</loc></url><url><loc>${htmlEscape(new URL('voeux',shareRoot))}</loc></url></urlset>`)
 }
 if(file.startsWith('api/')||u.searchParams.has('i')||u.searchParams.has('g')){
  res.setHeader('X-Robots-Tag','noindex, noarchive')
 }
 if(/^editorial\/[a-z-]+\.(webp|woff2|svg|jpg|png)$/.test(file)){
  const info=statSync(file,{throwIfNoEntry:false})
  if(!info)return res.writeHead(404).end()
  const etag='W/"'+info.size.toString(16)+'-'+Math.trunc(info.mtimeMs).toString(16)+'"'
  res.setHeader('Cache-Control','public, max-age=86400')
  res.setHeader('ETag',etag)
  if(req.headers['if-none-match']?.split(',').some(tag=>tag.trim()===etag||tag.trim()==='*')){
   return res.writeHead(304).end()
  }
  const asset=readFileSync(file)
  res.setHeader('Content-Type',file.endsWith('.png')?'image/png':file.endsWith('.jpg')?'image/jpeg':file.endsWith('.svg')?'image/svg+xml':file.endsWith('.webp')?'image/webp':'font/woff2')
  return res.end(asset)
 }
 if(['index.html','greetings.css','greetings.js','storefront.js','journey.css','journey.js','editorial.css','style.css','tokens.css','app.js','atelier.js','atelier.css','studio.js','studio.css','workspace.js','workspace.css','script.ttf','rose.jpg','arche.jpg','table.jpg','fleurs.jpg'].includes(file)){
 res.setHeader('Content-Type',({html:'text/html',css:'text/css',js:'text/javascript',jpg:'image/jpeg',ttf:'font/ttf'})[file.split('.')[1]])
 if(file==='index.html')return res.end(sharePage(u.searchParams.get('i')))
 return res.end(readFileSync(file))
 }
 if(!file.startsWith('api/'))return res.writeHead(404).end()
 const route=file.slice(4)
 check(route==='invite'?req.method==='GET':req.method==='POST'&&req.headers['content-type']==='application/json')
 let body=''
 req.setEncoding('utf8')
 for await(const chunk of req){body+=chunk;check(body.length<(['p/transition','p/receipt','p/setGifty'].includes(route)?4300000:route.startsWith('p/')?1900000:10000))}
 res.setHeader('Content-Type','application/json')
 const payload=body?JSON.parse(body):{id:u.searchParams.get('id')}
 const result=route.startsWith('p/')?await platform(route.slice(2),payload,req,res):api(route,payload)
 res.end(JSON.stringify(result))
 }catch(e){res.setHeader('Cache-Control','no-store');res.writeHead(400).end(JSON.stringify({error:/^(Accès|Données|Lien|Invitation|Numéro|Choisissez)/.test(e.message)?e.message:uPlatform(req)?safePlatformError(e):'Requête impossible'}))}
}).listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1')
