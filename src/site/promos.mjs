function check(ok,message){if(!ok)throw Error(message)}
function integer(n,min,max){
 check(Number.isSafeInteger(n)&&n>=min&&n<=max,'Vérifiez les montants, seuils et plafonds.')
 return n
}
function date(s){
 check(s===''||typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s,'Date invalide')
 return s
}
const today=()=>new Date(Date.now()+3600000).toISOString().slice(0,10)
export function offers(q,atom){
 const list=`SELECT p.*,coalesce(r.fixed,0) fixed,coalesce(r.starts,'') starts,coalesce(r.minimum,1) minimum,
 coalesce(r.maxUses,0) maxUses,coalesce(r.stack,0) stack,coalesce(r.onceOnly,0) onceOnly,
 (SELECT count(*) FROM billing b WHERE b.code=p.code)+(SELECT count(*) FROM invitation_credits WHERE code=p.code) uses FROM promotions p LEFT JOIN promo_rules r USING(code)`
 const loyalty=()=>q('SELECT threshold,discount FROM loyalty').get()
 function admin(route,b){
  if(route==='pricing')return {price:q('SELECT price FROM tariff').get().price,today:today(),loyalty:loyalty(),promos:q(list+' ORDER BY p.code').all()}
  if(route==='priceSave')return atom(()=>{
   const price=integer(b.price,1,1000000)
   if(b.threshold!==undefined)q('UPDATE loyalty SET threshold=?,discount=?').run(integer(b.threshold,2,10000),integer(b.discount,0,100))
   return q('UPDATE tariff SET price=?').run(price)
  })
  const code=String(b.code??'').trim().toUpperCase()
  check(/^[A-Z0-9_-]{3,32}$/.test(code),'Utilisez 3 à 32 lettres, chiffres, tirets ou tirets bas.')
  return atom(()=>{
   const old=q(list+' WHERE p.code=?').get(code)
   if(route==='promoToggle'){
    check(old,'Code introuvable')
    return q('UPDATE promotions SET enabled=1-enabled WHERE code=?').run(code)
   }
   check(b.edit?old:!old,b.edit?'Code introuvable':'Ce code existe déjà. Utilisez Modifier.')
   const starts=date(b.starts??''),expires=date(b.expires??'')
   check(!expires||starts<=expires,'La fin doit être postérieure ou égale au début.')
   const fixed=integer(b.fixed??0,0,1000000)
   const percent=fixed?1:integer(b.percent,1,100)
   const minimum=integer(b.minimum??1,1,10000),max=integer(b.maxUses??0,0,1000000)
   check(!max||max>=(old?.uses||0),'Le plafond est inférieur au nombre de commandes déjà passées.')
   q('INSERT INTO promotions VALUES(?,?,?,?) ON CONFLICT(code) DO UPDATE SET percent=excluded.percent,expires=excluded.expires,enabled=excluded.enabled').run(code,percent,expires,Number(b.enabled!==false))
   q('INSERT OR REPLACE INTO promo_rules VALUES(?,?,?,?,?,?,?)').run(code,fixed,starts,minimum,max,Number(b.stack===true),Number(b.onceOnly===true))
   return {code}
  })
 }
 function calculate(id,original,code){
  const {threshold,discount}=loyalty()
  if(!code&&!discount)return {original,total:original,code}
  const account=q('SELECT account FROM workspaces WHERE event=?').get(id)?.account
  const count=account?1+q("SELECT count(*) n FROM workspaces WHERE account=? AND event<>? AND status IN ('ready','live')").get(account,id).n:1
  const loyal=count>=threshold?Math.round(original*(100-discount)/100):original
  if(!code)return {original,total:loyal,code}
  const p=q(list+' WHERE p.code=?').get(code),day=today()
  check(p?.enabled,'Code promo inconnu ou désactivé.')
  check(p.starts<=day,'Ce code n’est pas encore valable.')
  check(!p.expires||p.expires>=day,'Ce code a expiré.')
  check(!p.maxUses||p.uses<p.maxUses,'Ce code a atteint son plafond d’utilisations.')
  check(count>=p.minimum,'Il faut '+(p.minimum-1)+' événement(s) déjà validé(s) sur ce compte.')
  if(p.onceOnly)check(!q('SELECT 1 FROM billing b JOIN workspaces w USING(event) WHERE b.code=? AND w.account=? UNION ALL SELECT 1 FROM invitation_credits WHERE code=? AND account=?').get(code,account,code,account),'Vous avez déjà utilisé ce code.')
  const base=p.stack?loyal:original
  const total=p.fixed?Math.max(0,base-p.fixed):Math.round(base*(100-p.percent)/100)
  check(total<loyal,'Votre remise fidélité est déjà aussi avantageuse ou meilleure. Effacez le code pour la conserver.')
  return {original,total,code}
 }
 return {admin,calculate}
}
