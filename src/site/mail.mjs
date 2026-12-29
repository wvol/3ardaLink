import sanitize from './sanitizer.cjs'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const palette={zellige:['#123c58','#fff8ee'],gandoura:['#164638','#fff8de'],casbah:['#872b44','#fff7f2'],bebe:['#514c88','#f8f6ff'],cirta:['#92402a','#fff6e9']}
const color=[/^#[\da-f]{3,8}$/i,/^rgba?\([\d., %]+\)$/]
const options={
 allowedTags:'p div span h1 h2 h3 b strong em i u strike s br hr ol ul li blockquote a img table tbody tr td th font'.split(' '),
 allowedAttributes:{'*':['align','style','dir'],font:['size','color','face'],a:['href'],img:['src','alt','width'],table:['border','cellpadding']},
 allowedStyles:{'*':{color,'background-color':color,'text-align':[/^(left|right|center|justify)$/],'font-weight':[/^(bold|[1-9]00)$/],'font-style':[/^italic$/],'font-family':[/^[a-zA-Z ,"'-]+$/],'font-size':[/^\d{1,2}px$/],'text-decoration':[/^(underline|line-through)$/]}},
 allowedSchemes:['https','mailto'],allowProtocolRelative:false,
 transformTags:{'*':(tagName,attribs)=>{
  for(const [key,val] of Object.entries(attribs))if(/[{}]/.test(val)||key==='src'&&!/^https:\/\//i.test(val)||key==='href'&&!/^(https:\/\/|mailto:)/i.test(val))delete attribs[key]
  return {tagName,attribs}
 }}
}
export const clean=s=>sanitize(s,options)
const plain=s=>sanitize(s.replace(/<br\s*\/?>|<\/(p|div|li|h[1-3]|tr)>/gi,'\n'),{allowedTags:[],allowedAttributes:{}}).replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&amp;','&').trim()
export const paragraphs=s=>escape(s).split('\n\n').map(p=>'<p>'+p.replaceAll('\n','<br>')+'</p>').join('')
export function design(b,t){
 const {kind,variables}=t
 const html=clean(String(b.html??paragraphs(String(b.body||''))))
 const body=plain(html)
 const {subject,header=t.header,footer=t.footer,preheader=t.preheader,style=t.style}=b
 if(!Object.hasOwn(palette,style)||![header,footer,preheader,subject].every(v=>typeof v==='string'&&v.length<=180&&!/[\r\n]/.test(v))||!subject.trim()||!body||html.length>40000)throw Error('Vérifiez l’objet et le contenu du message (40 000 caractères HTML maximum).')
 if(/[{}]/.test([subject,header,footer,preheader,body].join(' ').replace(/\{\w+\}/g,m=>variables.includes(m)?'':m)))throw Error('Variable inconnue')
 for(const v of ['{lien}','{espace}'])if((v==='{lien}'&&variables.includes(v)||v==='{espace}'&&kind==='confirm')&&!body.includes(v))throw Error('Gardez '+v+' dans le message')
 return {subject,header,footer,preheader,style,html,body,custom:true}
}
export function compose(t,fields,base){
 const [ink,paper]=palette[t.style]
 const fill=s=>s.replace(/\{(\w+)\}/g,(_,k)=>fields[k]??'')
 const action=(url,label)=>url?'<a style="display:inline-block;margin:10px 0;background:'+ink+';color:white;padding:12px 20px;border-radius:6px;font:bold 15px Arial;text-decoration:none" href="'+escape(url)+'">'+escape(label)+'</a>':''
 const actionLabel=fields.actionLabel||'Ouvrir dans 3ardaLink'
 const content=t.html.replace(/\{(\w+)\}/g,(_,k)=>k==='espace'?action(fields.espace,actionLabel):k==='lien'?action(fields.lien,'Voir l’invitation'):escape(fields[k]??'')).replaceAll('<img ','<img style="max-width:100%;height:auto" ')
 const actionFooter=fields.espace&&!content.includes('href="'+escape(fields.espace)+'"')?'<p>'+action(fields.espace,actionLabel)+'</p>':''
 const body=fill(t.body)
 const textAction=fields.espace&&!body.includes(fields.espace)?'\n\n'+actionLabel+'\n'+fields.espace:''
 const text=s=>escape(fill(s))
 const html=`<!doctype html><html lang="fr"><body style="margin:0;background:${paper};padding:16px 0"><div style="display:none;max-height:0;overflow:hidden">${text(t.preheader)}</div>
 <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:auto;max-width:580px;background:white;color:${ink};font:16px/1.6 Arial,sans-serif"><tr><td align="center" style="padding:16px;background:${ink};color:white;letter-spacing:2px">${text(t.header)}</td></tr>
 <tr><td><img width="580" style="display:block;width:100%" alt="" src="${escape(base)}editorial/mail-${t.style}.jpg"></td></tr>
 <tr><td style="padding:24px;overflow-wrap:anywhere"><div style="text-align:center;color:${ink};font:30px/1.16 Georgia,serif">${escape(t.label)}</div><div style="text-align:center;margin:14px;color:#ab813d">── ✧ ──</div>${content}${actionFooter}</td></tr>
 <tr><td align="center" style="border-top:1px solid #eee;padding:20px;font-size:13px">${text(t.footer)}<br><a style="color:${ink}" href="https://itsup-dz.com/3ardalink"><img src="${escape(base)}editorial/logo.png" alt="3ardaLink" width="134" height="32" style="display:block;margin:14px auto 0;border:0"></a></td></tr></table></body></html>`
 return [fill(t.subject).replace(/[\r\n]+/g,' '),body+textAction,html]
}
