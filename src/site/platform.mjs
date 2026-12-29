import storefront from './storefront.js'
import nodemailer from './nodemailer.cjs'
import {offers} from './promos.mjs'
import {compose,design,paragraphs} from './mail.mjs'
import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto'

const key=()=>randomBytes(24).toString('hex')
const digest=value=>createHash('sha256').update(value).digest('hex')
const requireValue=(valid,message='Données invalides')=>{if(!valid)throw Error(message)}
function field(value,max,optional=false){
 requireValue(typeof value==='string'&&value.length<=max&&(optional||value.trim()))
 return value.trim()
}
const emailAddress=value=>{
 const email=field(value,254).toLowerCase()
 requireValue(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),'Adresse e-mail invalide')
 return email
}
function passwordRecord(password){
 const salt=key()
 return salt+':'+scryptSync(password,salt,64).toString('hex')
}
function matches(password,record){
 const [salt,value]=record.split(':')
 return timingSafeEqual(scryptSync(password,salt,64),Buffer.from(value,'hex'))
}
const transitions={
 order:[['draft','changes','review','approved'],'payment'],
 confirm:[['payment'],'live'], retry:[['payment'],'approved'],
 publish:[['ready'],'live'], unpublish:[['live'],'ready']
}
const templateKeys=['safran','fontaine','brocart','pistache','couffin','griotte','objectif','terrasse','taqbaylit','aures','fergani','wahran','karakou','cle','chaabi','hilal','maghreb','yennayer','mawlid','or','rentree','zellige','casbah','gandoura','kabylie','hoggar','cirta','cigogne','elephant','noces','iftar','pelerin','laureat','bougies','bebe','henna','rivage','bivouac','refuge','trophee','vip','galaor','minaret','ange','diplome','chalet','camping','plage','foyer','cadeau','gala','azur','lanterne','nuage','citron','jade','rose','arche','table','sauge','nuit','sable','velours','perle','fete']
function contactPhone(value){
 const phone=field(value,25).replace(/[ .()-]/g,'')
 requireValue(/^(0|\+213)[567]\d{8}$/.test(phone),'Saisissez un numéro de mobile algérien valide.')
 return phone
}
function revisedInvitation(old,patch){
 const allowed=['text_fr','text_ar','text_en','program','note','date','dates']
 requireValue(patch&&typeof patch==='object'&&!Array.isArray(patch)&&Object.keys(patch).every(k=>allowed.includes(k)),
  'Carte validée. Le modèle, la catégorie, le titre et les prénoms sont définitifs.')
 const next={...old}
 const schedule=(value,previous)=>{
  if(value===previous)return previous
  requireValue(typeof value==='string'&&/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):(00|30)$/.test(value)&&Number.isFinite(Date.parse(value+'Z'))&&new Date(value+'Z').toISOString().slice(0,16)===value,'Vérifiez la date et choisissez une heure par tranche de 30 minutes.')
  return value
 }
 if('date' in patch)next.date=schedule(patch.date,old.date)
 if('dates' in patch){
  const events=old.ceremonies||[]
  requireValue(Array.isArray(patch.dates)&&patch.dates.length===events.length,'Les rendez-vous ont changé. Rouvrez la carte.')
  if(events.length)next.ceremonies=events.map((event,i)=>({...event,date:schedule(patch.dates[i],event.date)}))
 }
 for(const [key,limit] of [['program',1200],['note',600]])if(key in patch)next[key]=field(patch[key],limit,true)
 const texts={...old.texts}
 for(const lang of ['fr','ar','en']){
  const key='text_'+lang
  if(key in patch){
   texts[lang]=field(patch[key],700,lang!==old.lang)
   if(lang===old.lang)next.message=texts[lang]
   next.texts=texts
  }
 }
 return next
}
function details(d,previous){
 const onSlot=(date,old)=>date===old||/T\d\d:(00|30)$/.test(date)
 requireValue(onSlot(d.date,previous?.date),'Choisissez une heure à :00 ou :30.')
 requireValue((d.ceremonies??[]).every(c=>onSlot(c.date,c.date&&previous?.ceremonies?.find(old=>old.date===c.date)?.date)),'Choisissez un créneau de 30 minutes pour chaque rendez-vous.')
 const namesAr=field(d.namesAr??'',180,true)
 requireValue(!/[A-Za-zÀ-ž]/.test(namesAr),'Vérifiez les prénoms en arabe.')
 const names=field(d.names,100),type=field(d.type,60),date=field(d.date,16),place=field(d.place,200)
 requireValue(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(date)&&Number.isFinite(Date.parse(date+'+01:00')),'Date invalide')
 requireValue(!storefront.retiredModels.has(d.theme)||previous?.theme===d.theme,'Ce modèle a été retiré du catalogue.')
 requireValue(templateKeys.includes(d.theme)&&['fr','ar','en'].includes(d.lang))
 requireValue(['lift','none','fade','envelope','iris','fireworks','curtain','ribbons','cascade'].includes(d.animation))
 const texts=Object.fromEntries(['fr','ar','en'].map(lang=>[lang,field(d['text_'+lang]??'',700,true)]))
 const message=texts[d.lang]
 requireValue(message,'Rédigez le message dans la langue principale')
 const program=field(d.program??'',1200,true)
 const gallery=Array.isArray(d.gallery)?d.gallery:[]
 requireValue(gallery.length<=4&&gallery.every(x=>typeof x==='string'&&x.length<=350000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(x)),'Galerie invalide')
 const host=field(d.host??'',150,true)
 const note=field(d.note??'',600,true)
 const contact=field(d.contact??'',25,true)
 requireValue(!contact||/^\+?[0-9 ()-]{7,25}$/.test(contact),'Vérifiez le numéro public')
 const ceremonies=(d.ceremonies??[]).map(entry=>({
  title:field(entry.title,100),place:field(entry.place,200),date:field(entry.date,16)
 }))
 requireValue(ceremonies.length<=4&&ceremonies.every(c=>/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(c.date)&&Number.isFinite(Date.parse(c.date+'+01:00'))),'Vérifiez les horaires des cérémonies')
 const portrait=d.portrait||''
 requireValue(!portrait||typeof portrait==='string'&&portrait.length<=350000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(portrait),'Image principale invalide')
 return {features:Object.fromEntries(['rsvp','book','countdown','map','calendar'].map(k=>[k,d.features?.[k]!==false])),onCover:!!d.onCover,portrait,names,namesAr,type,date,place,texts,message,program,gallery,host,note,contact,ceremonies,theme:d.theme,lang:d.lang,animation:d.animation,chime:!!d.chime}
}
const templates={
 management:['Gestion des commandes','{motif}\nInvitation « {titre} »\n\n{espace}'],
 accountUpdate:['Suivi de votre invitation','Invitation « {titre} »\n{motif}\n\n{espace}'],
 payment:['Commande reçue','Merci pour votre commande « {titre} ». Le montant à régler est de {montant}. Notre équipe vérifiera votre règlement.\n\n{espace}'],
 approved:['Règlement à revoir','Nous avons besoin de votre aide pour finaliser la commande « {titre} ».\n{motif}\n\n{espace}'],
 confirm:['Votre invitation est prête','Merci pour votre commande et félicitations pour votre événement « {titre} » ! Votre règlement de {montant} a été validé.\n\nVotre invitation est publiée. Retrouvez-la dans votre espace personnel\n{espace}\n\nVoici votre lien à partager\n{lien}\n\nAvec tous nos vœux,\nL’équipe ITsup'],
 live:['Invitation publiée','« {titre} » est en ligne ! Partagez votre invitation avec vos proches.\n{lien}\n\nSuivez les réponses dans votre espace\n{espace}'],
 ready:['Invitation suspendue','Le lien de votre invitation « {titre} » est suspendu. Vous pouvez la republier depuis votre espace.\n{espace}'],
 wish:['Votre livre d’or','{titre}\n{invite} vous a laissé un mot privé. Retrouvez-le dans votre espace.\n{espace}'],
 respond:['Réponse à votre invitation','{titre}\n{invite} {reponse}\n{espace}']
}
function attachment(value,qr=false){
 requireValue(typeof value==='string'&&value.length<=4250000,'Fichier trop volumineux')
 const match=value.match(/^data:(image\/jpeg|image\/png|application\/pdf);base64,([a-zA-Z0-9+/]+={0,2})$/)
 requireValue(match&&(!qr||match[1]!=='application/pdf'),'Joignez une image JPG, PNG ou un justificatif PDF.')
 const raw=Buffer.from(match[2],'base64')
 const magic={'image/jpeg':'ffd8ff','image/png':'89504e470d0a1a0a','application/pdf':'255044462d'}[match[1]]
 requireValue(raw.length>32&&raw.length<=3145728&&raw.toString('hex',0,magic.length/2)===magic,'Fichier invalide ou supérieur à 3 Mo')
 return value
}
export function createPlatform(db){
 const q=sql=>db.prepare(sql)
 const adminEmail=process.env.ADMIN_EMAIL?.toLowerCase()
 if(adminEmail&&process.env.ADMIN_PASSWORD?.length>=8)
  q('INSERT OR IGNORE INTO accounts(id,email,name,password,role) VALUES(?,?,?,?,?)').run(key(),adminEmail,'Administration ITsup',passwordRecord(process.env.ADMIN_PASSWORD),'admin')
 const row=(id,actor)=>q(`SELECT e.id,e.phone,e.details,e.active,w.account,COALESCE(w.status,CASE WHEN e.active THEN 'live' ELSE 'review' END) status,w.reference,w.note,a.email
 FROM events e LEFT JOIN workspaces w ON e.id=w.event LEFT JOIN accounts a ON a.id=w.account
 WHERE e.id=? AND (w.account=? OR ?='admin')`).get(id,actor.id,actor.role)
 const price=()=>q('SELECT price FROM tariff').get().price
 const invoice=id=>q('SELECT original,total,code FROM billing WHERE event=?').get(id)
 const quote=(id,input)=>{
  const locked=invoice(id)
  if(locked)return locked
  const original=price(),code=field(input??'',32,true).toUpperCase()
  return promotions.calculate(id,original,code)
 }
 const validated=e=>!!(e.active||['live','ready'].includes(e.status)||q('SELECT 1 FROM publication_links WHERE event=?').get(e.id))
 const expand=e=>e&&({...e,validated:validated(e),bill:quote(e.id),locked:!!invoice(e.id),details:JSON.parse(e.details)})
 const host=process.env.SMTP_HOST?.trim()
 const port=Number(process.env.SMTP_PORT||465)
 const user=process.env.SMTP_USER
 const pass=process.env.SMTP_PASSWORD
 const smtp=host&&user&&pass&&Number.isInteger(port)&&port>=1&&port<=65535
  ?nodemailer.createTransport({
   host,port,secure:port===465,requireTLS:port!==465,auth:{user,pass},
   connectionTimeout:10000,greetingTimeout:10000,socketTimeout:20000
  }):null
 const mailReady=host?!!smtp:!!(process.env.RESEND_API_KEY&&process.env.MAIL_FROM)
 const deliver=async id=>{
   const message=q("SELECT * FROM mail WHERE id=? AND status IN ('queued','failed')").get(id)
   requireValue(message,'E-mail indisponible')
   requireValue(mailReady,host?'Vérifiez SMTP_PORT, SMTP_USER et SMTP_PASSWORD.':'Configurez le service e-mail avant l’envoi')
   q("UPDATE mail SET status='sending' WHERE id=?").run(message.id)
   try{
    const html=q("SELECT html FROM mail_html WHERE id=?").get(id)?.html
    if(smtp){
     await smtp.sendMail({from:process.env.MAIL_FROM||user,to:message.recipient,subject:message.subject,text:message.body,html,disableFileAccess:true,disableUrlAccess:true})
    }else{
     const response=await fetch('https://api.resend.com/emails',{
      method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':message.id},
      body:JSON.stringify({from:process.env.MAIL_FROM,to:[message.recipient],subject:message.subject,text:message.body,html}),
      signal:AbortSignal.timeout(10000)
     })
     requireValue(response.ok,'Service e-mail indisponible')
    }
    return q("UPDATE mail SET status='sent' WHERE id=?").run(message.id)
   }catch{
    q("UPDATE mail SET status='failed' WHERE id=?").run(message.id)
    throw Error('Envoi impossible. Réessayez depuis la boîte d’envoi.')
   }
 }
 const base=(process.env.PUBLIC_URL||'').replace(/\/?$/,'/')
 const queue=(recipient,subject,body,html)=>{
  const id=key()
  q('INSERT INTO mail(id,recipient,subject,body) VALUES(?,?,?,?)').run(id,recipient,subject,body)
  if(html)q("INSERT INTO mail_html VALUES(?,?)").run(id,html)
  if(mailReady)setImmediate(()=>deliver(id).catch(()=>{}))
 }
 const atom=fn=>{
  db.exec('BEGIN IMMEDIATE')
  try{const result=fn();db.exec('COMMIT');return result}
  catch(error){db.exec('ROLLBACK');throw error}
 }
 const promotions=offers(q,atom)
 const getTemplate=kind=>{
  const [subject,body]=templates[kind]
  const legacy=q('SELECT * FROM templates WHERE kind=?').get(kind)
  const message=legacy?.body||body
  const saved=JSON.parse(q('SELECT data FROM mail_design WHERE kind=?').get(kind)?.data||'{}')
  return {kind,subject:legacy?.subject||'3ardaLink · '+subject,body:message,html:paragraphs(message),header:'3ardaLink',footer:'Avec toute notre attention, l’équipe ITsup',preheader:subject,style:({payment:'cirta',confirm:'gandoura',wish:'casbah',respond:'bebe'})[kind]||'zellige',custom:!!legacy,...saved,variables:[...new Set(body.match(/\{\w+\}/g))],label:subject}
 }
 const emailFor=(kind,email,id,values)=>{
  if(!email)return
  const t=getTemplate(kind)
  const target={wish:['/messages','Lire le message'],respond:['/rsvp','Voir les confirmations'],live:['','Gérer l’invitation'],ready:['','Gérer l’invitation']}[kind]||['','Voir la commande']
  const fields={...values,espace:base+'#projet/'+id+target[0],actionLabel:target[1]}
  queue(email,...compose(t,fields,base))
 }
 const credits=account=>q('SELECT COUNT(*) n FROM invitation_credits WHERE account=? AND spent_on IS NULL').get(account).n
 function managementNotice(recipient,e,message,kind,removed=false){
  const title=JSON.parse(e.details).names
  q('INSERT INTO management_notices(id,account,event,title,message) VALUES(?,?,?,?,?)').run(key(),recipient.id,removed?null:e.id,title,message)
  const espace=base+(removed?(recipient.role==='admin'?'#admin/invitations':'#espace'):'#projet/'+e.id)
  const template=getTemplate(kind)
  if(kind==='management'&&!template.custom)template.subject='3ardaLink · '+message.split(' · ')[0]+' · {titre}'
  queue(recipient.email,...compose(template,{titre:title,motif:message,espace,actionLabel:removed?(recipient.role==='admin'?'Voir les invitations':'Consulter mes invitations'):'Voir la commande'},base))
 }
 function alertAdmins(e,message,removed=false){
  for(const admin of q("SELECT id,email,role FROM accounts WHERE enabled=1 AND role='admin'").all()){
   managementNotice(admin,e,message+' · '+(e.email||'Sans compte'),'management',removed)
  }
 }
 const gifty=()=>q('SELECT qr FROM payment_config WHERE id=1').get()?.qr||''
 function storePayment(id,method,proof){
  requireValue(['baridi','gifty'].includes(method),'Choisissez un moyen de règlement.')
  requireValue(method!=='gifty'||gifty()||q("SELECT event FROM payment_files WHERE event=? AND method='gifty'").get(id),'Gifty est indisponible.')
  q("INSERT INTO payment_files(event,method,proof) VALUES(?,?,?) ON CONFLICT(event) DO UPDATE SET method=excluded.method,proof=excluded.proof,updated=CURRENT_TIMESTAMP").run(id,method,proof?attachment(proof):'')
 }
 const attempts=new Map()
 async function platform(route,b,req,res){
  const token=req.headers.cookie?.match(/(?:^|;\s*)link_session=([a-f0-9]{48})(?:;|$)/)?.[1]
  const actor=token&&q(`SELECT a.id,a.name,a.email,a.role FROM sessions s JOIN accounts a ON a.id=s.account
  WHERE s.token=? AND s.expires>? AND a.enabled=1`).get(digest(token),Date.now())
  if(route==='price')return {price:price()}
  if(route==='me')return actor?{...actor,credits:credits(actor.id),phone:q('SELECT phone FROM profiles WHERE account=?').get(actor.id)?.phone||''}:null
  if(route==='login'||route==='register'){
   const now=Date.now()
   for(const [ip,count] of attempts)if(now-count.since>600000)attempts.delete(ip)
   const ip=process.env.TRUST_PROXY==='1'&&req.headers['x-forwarded-for']?.split(',').at(-1).trim()||req.socket.remoteAddress
   const count=attempts.get(ip)||{since:now,total:0}
   requireValue(count.total++<30,'Réessayez dans quelques minutes')
   attempts.set(ip,count)
   const email=emailAddress(b.email),password=field(b.password,128)
   let account=q('SELECT * FROM accounts WHERE email=?').get(email)
   if(route==='register'){
    requireValue(!account&&password.length>=8,'Inscription impossible. Vérifiez votre e-mail et utilisez au moins 8 caractères.')
    account={id:key(),name:field(b.name,100),email,role:'client',enabled:1}
    const phone=contactPhone(b.phone)
    atom(()=>{
     q('INSERT INTO accounts(id,email,name,password,role) VALUES(?,?,?,?,?)').run(account.id,email,account.name,passwordRecord(password),'client')
     q('INSERT INTO profiles VALUES(?,?)').run(account.id,phone)
    })
   }else requireValue(account?.enabled&&matches(password,account.password),'Identifiants incorrects')
   const session=key()
   q('DELETE FROM sessions WHERE expires<=?').run(now)
   if(token)q('DELETE FROM sessions WHERE token=?').run(digest(token))
   q('INSERT INTO sessions VALUES(?,?,?)').run(digest(session),account.id,now+604800000)
   res.setHeader('Set-Cookie',`link_session=${session}; Path=/3ardaLink/; HttpOnly; SameSite=Strict; Max-Age=604800${process.env.COOKIE_SECURE==='1'?'; Secure':''}`)
   return {role:account.role}
  }
  if(['public','respond','wish','open'].includes(route)){
   const event=q('SELECT id,details FROM events WHERE id=COALESCE((SELECT event FROM publication_links WHERE token=?),?) AND active=1 AND NOT EXISTS(SELECT 1 FROM publication_links WHERE event=events.id AND token<>?)').get(b.id,b.id,b.id)
   requireValue(event,'Invitation indisponible')
   const guest=b.guest&&q('SELECT id,name FROM guest_links WHERE id=? AND event=?').get(b.guest,event.id)
   requireValue(!b.guest||guest,'Lien nominatif invalide')
   if(route==='public')return {...JSON.parse(event.details),guest:guest?.name}
   if(route==='open'){
    q('INSERT INTO opens VALUES(?,1) ON CONFLICT(event) DO UPDATE SET total=total+1').run(event.id)
    return {ok:true}
   }
   requireValue(JSON.parse(event.details).features?.[route==='wish'?'book':'rsvp']!==false,'Cette fonction est désactivée.')
   const owner=q('SELECT email FROM accounts JOIN workspaces ON account=id WHERE event=?').get(event.id)
   const name=guest?.name||field(b.name,100),message=field(b.message??'',700,true)
   if(route==='wish'){
    requireValue(message,'Message vide')
    return atom(()=>{
    q('INSERT INTO wishes(id,event,name,message) VALUES(?,?,?,?)').run(key(),event.id,name,message)
    emailFor('wish',owner?.email,event.id,{titre:JSON.parse(event.details).names,invite:name})
    return {ok:true}})
   }
   requireValue([0,1].includes(b.attending)&&Number.isInteger(b.seats)&&b.seats>=1&&b.seats<=20)
   return atom(()=>{
   q(`INSERT INTO guest_responses(id,event,name,attending,seats,message) VALUES(?,?,?,?,?,?)
    ON CONFLICT(id) DO UPDATE SET attending=excluded.attending,seats=excluded.seats,message=excluded.message,updated=CURRENT_TIMESTAMP`)
    .run(guest?.id||key(),event.id,name,b.attending,b.attending?b.seats:0,'')
   emailFor('respond',owner?.email,event.id,{titre:JSON.parse(event.details).names,invite:name,reponse:b.attending?'confirme sa présence pour '+b.seats+' personne(s).':'ne pourra pas venir.'})
   return {ok:true}})
  }
  requireValue(actor,'Connectez-vous pour continuer')
  if(route==='logout'){
   q('DELETE FROM sessions WHERE token=?').run(digest(token))
   res.setHeader('Set-Cookie','link_session=; Path=/3ardaLink/; HttpOnly; SameSite=Strict; Max-Age=0')
   return {ok:true}
  }
  const isAdmin=actor.role==='admin'
  if(['pricing','priceSave','promoSave','promoToggle','templates','templateSave','templatePreview','templateHistory','templateTest'].includes(route)){
   requireValue(isAdmin,'Accès administrateur requis')
   if(route==='templates')return Object.keys(templates).map(getTemplate)
   if(route.startsWith('template')){
    requireValue(Object.hasOwn(templates,b.kind))
    const t=getTemplate(b.kind)
    if(route==='templateHistory')return q('SELECT created,data FROM mail_versions WHERE kind=? ORDER BY rowid DESC LIMIT 12').all(t.kind).map(r=>({...JSON.parse(r.data),created:r.created}))
    if(route==='templateSave')return atom(()=>{
     const next=b.reset===true?null:design(b,t)
     q('INSERT INTO mail_versions(id,kind,data) VALUES(?,?,?)').run(key(),t.kind,JSON.stringify(t))
     q('DELETE FROM templates WHERE kind=?').run(t.kind)
     if(next)q('INSERT OR REPLACE INTO mail_design VALUES(?,?)').run(t.kind,JSON.stringify(next))
     else q('DELETE FROM mail_design WHERE kind=?').run(t.kind)
     return getTemplate(t.kind)
    })
    const draft={...t,...design(b,t)}
    const [subject,body,html]=compose(draft,{titre:'Kenza & Ilyes',invite:'Nadia',montant:price()+' DA',motif:'Merci de joindre un reçu lisible.',reponse:'confirme sa présence pour deux personnes.',lien:base+'#demo/zellige',espace:base+'#admin'},base)
    if(route==='templatePreview')return {subject,body,html,source:draft.html}
    queue(actor.email,'[Test] '+subject,body,html)
    return {recipient:actor.email}
   }
   return promotions.admin(route,b)
  }
  if(route==='profile'){
   const phone=field(b.phone??'',25,true),name=field(b.name,100)
   requireValue(!phone||/^\+?[0-9 ()-]{7,25}$/.test(phone),'Vérifiez le numéro de téléphone')
   return atom(()=>{
    q('UPDATE accounts SET name=? WHERE id=?').run(name,actor.id)
    q('INSERT OR REPLACE INTO profiles VALUES(?,?)').run(actor.id,phone)
    return {ok:true}
   })
  }
  if(route==='gifty')return {qr:gifty()}
  if(route==='setGifty'){
   requireValue(isAdmin,'Accès administrateur requis')
   return q('INSERT OR REPLACE INTO payment_config VALUES(1,?)').run(b.qr===''?'':attachment(b.qr,true))
  }
  if(route==='notifications')return q(`SELECT n.id,n.event,n.message,n.created,n.seen,json_extract(e.details,'$.names') title FROM notices n JOIN events e ON e.id=n.event WHERE n.account=?
   UNION ALL SELECT id,event,message,created,seen,title FROM management_notices WHERE account=? ORDER BY created DESC LIMIT 80`).all(actor.id,actor.id)
  if(route==='readNotice')return atom(()=>{
   for(const table of ['notices','management_notices']){
    if(b.all===true)q('UPDATE '+table+' SET seen=1 WHERE account=? AND seen=0').run(actor.id)
    else q('UPDATE '+table+' SET seen=1 WHERE account=? AND id=?').run(actor.id,b.id)
   }
   return {ok:true}
  })
  if(route==='answers')return q(`SELECT e.id,json_extract(e.details,'$.names') AS title,m.* FROM workspaces w JOIN events e ON w.event=e.id JOIN
   (SELECT event,name,attending,seats,updated FROM guest_responses UNION ALL SELECT event,name,answer,answer,updated_at FROM replies) m ON e.id=m.event WHERE w.account=? ORDER BY updated DESC`).all(actor.id)
  if(route==='inbox')return q(`SELECT e.id,json_extract(e.details,'$.names') AS title,m.* FROM workspaces w JOIN events e ON w.event=e.id JOIN
   (SELECT event,name,message,updated FROM wishes UNION ALL SELECT event,name,message,updated FROM guest_responses WHERE message<>'') m ON e.id=m.event WHERE w.account=? ORDER BY updated DESC`).all(actor.id)
  if(route==='dashboard'){
   return q(`SELECT e.id,COALESCE((SELECT total FROM opens WHERE event=e.id),0) AS views,
    (SELECT count(*) FROM guest_responses WHERE event=e.id AND attending=1)+(SELECT count(*) FROM replies WHERE event=e.id AND answer=1) AS accepted,
    (SELECT count(*) FROM wishes WHERE event=e.id) AS wishes,
    EXISTS(SELECT 1 FROM billing WHERE event=e.id) AS ordered,
    EXISTS(SELECT 1 FROM payment_files WHERE event=e.id AND proof<>'') AS hasProof,
    CASE WHEN json_extract(e.details,'$.onCover') THEN json_remove(e.details,'$.gallery') ELSE json_remove(e.details,'$.gallery','$.portrait') END AS details,COALESCE(w.status,CASE WHEN e.active THEN 'live' ELSE 'review' END) status,w.note,COALESCE(a.email,'Sans compte') email,a.role FROM events e LEFT JOIN workspaces w ON w.event=e.id
    LEFT JOIN accounts a ON a.id=w.account WHERE w.account=? OR ?='admin' ORDER BY e.created_at DESC`)
    .all(actor.id,actor.role).map(expand)
  }
  if(route==='accounts'||route==='accountCreate'||route==='accountStatus'||route==='mail'||route==='send'){
   requireValue(isAdmin,'Accès administrateur requis')
   if(route==='accounts')return q('SELECT id,email,name,role,enabled FROM accounts ORDER BY role,email').all()
   if(route==='accountCreate'){
    const email=emailAddress(b.email),name=field(b.name,100),password=field(b.password,128)
    requireValue(password.length>=8&&['admin','client'].includes(b.role),'Renseignez un rôle et un mot de passe d’au moins 8 caractères')
    requireValue(!q('SELECT 1 FROM accounts WHERE email=?').get(email),'Adresse e-mail déjà utilisée')
    return q('INSERT INTO accounts(id,email,name,password,role) VALUES(?,?,?,?,?)').run(key(),email,name,passwordRecord(password),b.role)
   }
   if(route==='accountStatus')return q("UPDATE accounts SET enabled=1-enabled WHERE id=? AND id<>?").run(b.id,actor.id)
   if(route==='mail')return q('SELECT * FROM mail ORDER BY created DESC').all()
   return deliver(b.id)
  }
  if(route==='claim'){
   const owner=field(b.owner,96)
   const event=q('SELECT e.id,e.active FROM events e LEFT JOIN workspaces w ON w.event=e.id WHERE e.owner=? AND w.event IS NULL').get(digest(owner))
   requireValue(event,'Lien privé invalide ou invitation déjà rattachée')
   q('INSERT INTO workspaces(event,account,status) VALUES(?,?,?)').run(event.id,actor.id,event.active?'live':'review')
   return {id:event.id}
  }
  const existing=b.id?row(b.id,actor):null
  if(route==='save')return atom(()=>{
   const existing=b.id?row(b.id,actor):null
   requireValue(!b.id||existing,'Accès refusé')
   requireValue(!existing||isAdmin||['draft','changes','live','ready','approved','review'].includes(existing.status),'Cette commande est en cours de traitement')
   if(existing&&validated(existing)){
    const old=JSON.parse(existing.details)
    let revised
    if(b.details){
     const protectedKeys=['theme','type','names','namesAr']
     requireValue(protectedKeys.every(k=>(b.details[k]??'')===(old[k]??'')),'Carte validée. Le modèle, la catégorie, le titre et les prénoms sont définitifs.')
     revised=details(b.details,old)
     revisedInvitation(old,{date:revised.date})
     for(const k of protectedKeys)revised[k]=old[k]
    }else revised=revisedInvitation(old,b.edits)
    q('UPDATE events SET details=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(JSON.stringify(revised),existing.id)
    return {id:existing.id}
   }
   requireValue(!b.edits&&b.details,'Rouvrez la carte pour la modifier.')
   const d=details(b.details,existing?JSON.parse(existing.details):null)
   const savedPhone=q('SELECT phone FROM profiles WHERE account=?').get(actor.id)?.phone
   const phone=contactPhone(existing&&isAdmin?existing.phone:savedPhone||existing?.phone||b.phone)
   const id=existing?.id||key()
    if(!isAdmin&&!savedPhone)q('INSERT OR REPLACE INTO profiles VALUES(?,?)').run(actor.id,phone)
    if(existing)q('UPDATE events SET phone=?,details=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(phone,JSON.stringify(d),id)
    else{
     q('INSERT INTO events(id,owner,phone,details) VALUES(?,?,?,?)').run(id,digest(key()),phone,JSON.stringify(d))
     q('INSERT INTO workspaces(event,account) VALUES(?,?)').run(id,actor.id)
    }
    return {id}
  })
  requireValue(existing,'Commande inaccessible')
  if(route==='cancelOrder'||route==='deleteInvitation')return atom(()=>{
   const e=row(b.id,actor)
   requireValue(e,'Invitation indisponible')
   if(!e.account){
    requireValue(isAdmin&&route==='cancelOrder'&&!validated(e)&&invoice(e.id),'Rattachez cette invitation à un compte client.')
    alertAdmins(e,'Commande sans compte annulée',true)
    q('DELETE FROM events WHERE id=?').run(e.id)
    return {status:'cancelled'}
   }
   const client={id:e.account,email:e.email}
   if(route==='cancelOrder'){
    requireValue((isAdmin||e.account===actor.id)&&!validated(e)&&['payment','approved','review','changes'].includes(e.status)&&invoice(e.id),'Cette commande ne peut plus être annulée.')
    q('DELETE FROM payment_files WHERE event=?').run(e.id)
    q('DELETE FROM billing WHERE event=?').run(e.id)
    q("UPDATE workspaces SET status='draft',reference='',note='' WHERE event=?").run(e.id)
    alertAdmins(e,'Commande annulée par '+(isAdmin?'l’administration':'le client'))
    managementNotice(client,e,'Commande annulée. Votre carte est conservée en brouillon. Si vous avez déjà effectué un virement, contactez l’administration.','accountUpdate')
    return {status:'draft'}
   }
   requireValue(isAdmin&&validated(e),'Seule l’administration peut supprimer une invitation validée.')
   q('INSERT INTO invitation_credits(source,account,code) VALUES(?,?,?)').run(e.id,e.account,invoice(e.id)?.code||'')
   const balance=credits(e.account)
   alertAdmins(e,'Invitation supprimée. Un crédit a été rendu au client',true)
   managementNotice(client,e,'Invitation supprimée. Un crédit a été ajouté à votre compte. Vous pourrez l’utiliser pour publier une nouvelle invitation.','accountUpdate',true)
   requireValue(q('DELETE FROM events WHERE id=?').run(e.id).changes===1,'Suppression impossible')
   return {credits:balance}
  })
  if(route==='orderState')return {status:existing.status}
  if(route==='receipt'){
   requireValue(existing.account===actor.id&&existing.status==='payment'&&b.proof,'Dépôt indisponible pour cette commande')
   return atom(()=>{
    const method=q('SELECT method FROM payment_files WHERE event=?').get(existing.id)?.method||b.method||'baridi'
    requireValue(row(existing.id,actor)?.status==='payment','Commande déjà traitée.')
    storePayment(existing.id,method,b.proof)
    alertAdmins(existing,'Justificatif de paiement reçu')
    return {ok:true}
   })
  }
  if(route==='quote')return quote(existing.id,b.code)
  if(route==='project'||route==='activity'){
   const activity={views:q("SELECT total FROM opens WHERE event=?").get(existing.id)?.total||0,
   wishes:existing.account===actor.id?q('SELECT name,message,updated FROM wishes WHERE event=? ORDER BY updated DESC').all(existing.id):[],
   responses:q(`SELECT name,attending,seats,CASE WHEN ? THEN message ELSE '' END AS message,updated FROM guest_responses WHERE event=?
   UNION ALL SELECT name,answer,answer,'',updated_at FROM replies WHERE event=? ORDER BY updated DESC`).all(Number(existing.account===actor.id),existing.id,existing.id),
   guests:q('SELECT g.id,g.name,r.attending FROM guest_links g LEFT JOIN guest_responses r ON r.id=g.id WHERE g.event=?').all(existing.id)}
   if(route==='activity')return activity
   return {...expand(existing),...activity,usedCredit:!!q("SELECT 1 FROM invitation_credits WHERE spent_on=?").get(existing.id),
   payment:q('SELECT method,proof,updated FROM payment_files WHERE event=?').get(existing.id),
   token:['ready','live'].includes(existing.status)?q('SELECT token FROM publication_links WHERE event=?').get(existing.id)?.token:undefined,
   }
  }
  if(route==='guestLink'){
   const id=key(),name=field(b.name,100)
   q('INSERT INTO guest_links VALUES(?,?,?)').run(id,existing.id,name)
   return {id}
  }
  if(route==='transition'&&b.action==='activateLegacy'){
   requireValue(isAdmin&&!existing.account&&!existing.active,'Action indisponible')
   return atom(()=>{
    requireValue(q('UPDATE events SET active=1 WHERE id=? AND active=0 AND id NOT IN (SELECT event FROM workspaces)').run(existing.id).changes,'Déjà traitée')
    q('INSERT OR IGNORE INTO publication_links(event,token) VALUES(?,?)').run(existing.id,existing.id)
    alertAdmins(existing,'Invitation validée et publiée')
    return {status:'live'}
   })
  }
  if(route==='transition'){
   const transition=Object.hasOwn(transitions,b.action)&&transitions[b.action]
   requireValue(transition&&transition[0].includes(existing.status),'Cette action ne correspond pas au statut de la commande')
   const adminAction=['confirm','retry'].includes(b.action)
   requireValue(adminAction?isAdmin:existing.account===actor.id||(isAdmin&&b.action==='unpublish'),'Accès refusé')
   let next=transition[1]
   const note=['revise','retry'].includes(b.action)?field(b.note,500):''
   const reference=b.action==='order'?field(b.reference??'',160,true):existing.reference
   return atom(()=>{
    requireValue(q('SELECT status FROM workspaces WHERE event=?').get(existing.id)?.status===existing.status||!existing.account,'La commande a changé, actualisez la page.')
    if(b.action==='order')requireValue(!validated(row(existing.id,actor)),'Invitation déjà validée.')
    const useCredit=b.action==='order'&&b.useCredit===true
    if(useCredit){
     requireValue(!invoice(existing.id)&&!b.code&&b.total===0,'Utilisez le crédit seul sur une nouvelle commande.')
     const spent=q('UPDATE invitation_credits SET spent_on=?,spent_at=CURRENT_TIMESTAMP WHERE source=(SELECT source FROM invitation_credits WHERE account=? AND spent_on IS NULL ORDER BY rowid LIMIT 1) AND spent_on IS NULL').run(existing.id,actor.id)
     requireValue(spent.changes===1,'Aucun crédit disponible.')
     q("INSERT INTO billing VALUES(?,?,0,'')").run(existing.id,price())
     next='live'
    }else if(next==='payment'){
     const bill=quote(existing.id,b.code)
     requireValue(b.total===bill.total,'Tarif modifié. Actualisez le montant avant de commander.')
     q('INSERT OR IGNORE INTO billing VALUES(?,?,?,?)').run(existing.id,bill.original,bill.total,bill.code)
     if(bill.total===0)next='live'
    }
    if(!existing.account&&isAdmin&&b.action==='unpublish'){
     q('INSERT OR IGNORE INTO publication_links(event,token) VALUES(?,?)').run(existing.id,existing.id)
     alertAdmins(existing,'Invitation suspendue')
     return q('UPDATE events SET active=0 WHERE id=?').run(existing.id)
    }
    if(next==='payment'){
     const old=q('SELECT * FROM payment_files WHERE event=?').get(existing.id)
     const method=b.total===0?'baridi':b.method||old?.method||'baridi'
     storePayment(existing.id,method,b.proof||'')
    }
    if(['confirm','retry'].includes(b.action)||b.action==='order'&&next==='live'){
     const message=b.action==='retry'?'Règlement à revoir. '+note:'Votre invitation est publiée. Le lien est disponible dans votre espace.'
     q('INSERT INTO notices(id,account,event,message) VALUES(?,?,?,?)').run(key(),existing.account,existing.id,message)
    }
    if(b.action==='confirm'||b.action==='order'&&next==='live')q('INSERT INTO publication_links(event,token) VALUES(?,?) ON CONFLICT(event) DO UPDATE SET token=excluded.token').run(existing.id,key())
    if(b.action==='unpublish')q('INSERT OR IGNORE INTO publication_links(event,token) VALUES(?,?)').run(existing.id,existing.id)
    q('UPDATE workspaces SET status=?,reference=?,note=? WHERE event=?').run(next,reference,note,existing.id)
    q('UPDATE events SET active=? WHERE id=?').run(Number(next==='live'),existing.id)
    const token=q('SELECT token FROM publication_links WHERE event=?').get(existing.id)?.token
    const amount=quote(existing.id).total.toLocaleString('fr-FR')+' DA'
    const actionMessage={
     order:next==='live'?'Commande validée et publiée automatiquement · '+(useCredit?'1 crédit utilisé':'gratuite'):'Nouvelle commande · '+amount+(b.proof?' · justificatif joint':' · sans justificatif'),
     confirm:'Commande validée et invitation publiée · '+amount,
     retry:'Paiement à revoir',publish:'Invitation republiée',unpublish:'Invitation suspendue'
    }[b.action]
    if(actionMessage)alertAdmins(existing,actionMessage)
    emailFor(next,existing.email,existing.id,{titre:JSON.parse(existing.details).names,montant:quote(existing.id).total.toLocaleString('fr-FR')+' DA',motif:note,lien:base+'?i='+token})
    return {status:next}
   })
  }
  throw Error('Action inconnue')
 }
 return Object.assign(platform,{alertAdmins,atom})
}
