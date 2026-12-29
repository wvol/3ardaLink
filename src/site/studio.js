async function mailStudio(root){
 const items=await pApi('templates')
 const skins={zellige:'Balcon d’Alger',casbah:'Casbah',gandoura:'Fergani',cirta:'Constantine',bebe:'Clair de lune'}
 const tools=[
 ['undo','↶','Annuler'],['redo','↷','Rétablir'],['removeFormat','Tx','Effacer le format'],
 ['bold','<b>G</b>','Gras'],['italic','<i>I</i>','Italique'],['underline','<u>S</u>','Souligner'],['strikeThrough','<s>S</s>','Barrer'],
 ['justifyLeft','☰','À gauche'],['justifyCenter','≡','Centrer'],['justifyRight','☷','À droite'],['insertUnorderedList','• ≡','Liste à puces'],['insertOrderedList','1.','Liste numérotée'],['outdent','⇤','Réduire le retrait'],['indent','⇥','Retrait'],['createLink','Lien','Insérer un lien'],['insertImage','Image','Insérer une image'],['table','▦','Tableau'],['insertHorizontalRule','―','Séparateur']]
 const options=map=>Object.entries(map).map(([v,l])=>`<option value="${v}">${l}</option>`).join('')
 let serial=0,timer
 async function show(i,notice='',version){
  const t=version||items[i], token=++serial
  clearTimeout(timer)
  root.innerHTML=`<div class="letters"><aside><a href="#admin/mail">Historique des envois ↗</a>
   ${items.map((m,j)=>`<button data-kind="${j}" aria-pressed="${i===j}">${esc(m.label)}<small>${m.custom?'Personnalisé':'Par défaut'}</small></button>`).join('')}</aside>
   <section class="composer"><div class="letter-edit"><h2>${esc(t.label)}</h2>
   <div class="letter-fields">${[['subject','Objet'],['preheader','Texte d’aperçu'],['header','En-tête'],['footer','Pied de page']].map(([k,l])=>`<label>${l}<input name="${k}" maxlength="180" value="${esc(t[k])}"></label>`).join('')}</div>
   <div class="skins">${Object.entries(skins).map(([id,l])=>`<button data-skin="${id}" aria-pressed="${id===t.style}"><img src="editorial/mail-${id}.jpg" alt="">${l}</button>`).join('')}</div>
   <div class="letter-line"><strong>Contenu de l’e-mail</strong><select aria-label="Insérer une variable" id="varpick"><option value="">Insérer une variable</option>${t.variables.map(v=>`<option>${v}</option>`).join('')}</select></div>
   <div class="editbox"><div class="tools">
    <select aria-label="Format" data-fmt="formatBlock"><option value="">Format</option>${options({h2:'Titre',h3:'Sous-titre',p:'Paragraphe',blockquote:'Citation'})}</select>
    <select aria-label="Police" data-fmt="fontName"><option value="">Police</option>${options({Arial:'Arial',Georgia:'Georgia',Verdana:'Verdana',Tahoma:'Tahoma'})}</select>
    <select aria-label="Taille" data-fmt="fontSize"><option value="">Taille</option>${options({2:'Petite',3:'Normale',4:'Moyenne',5:'Grande',6:'Titre'})}</select>
    ${tools.map(([cmd,s,l])=>`<button title="${l}" aria-label="${l}" data-cmd="${cmd}">${s}</button>`).join('')}
    <input type="color" aria-label="Couleur du texte" title="Couleur du texte" data-fmt="foreColor" value="#722043">
    <input type="color" aria-label="Surligner" title="Surligner" data-fmt="hiliteColor" value="#ffe5a4">
   </div><div class="rich" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Corps du message"></div><textarea class="code" hidden aria-label="Code HTML"></textarea></div>
   <div class="letter-line"><small>Variables disponibles · ${t.variables.join(' · ')}</small><button id="source">Code HTML</button></div>
   <p role="status">${esc(notice)}</p>
   <div class="letter-actions"><button id="see">Voir l’aperçu</button><button id="testmail">Envoyer un test</button><button id="cancelmail">Annuler</button><button id="savemail">Enregistrer</button></div>
   <details><summary>Versions précédentes</summary><div class="versions"></div></details>
   <button id="resetmail">Rétablir le modèle par défaut</button></div>
   <section class="proof" aria-labelledby="proof-title"><div class="proof-heading"><h2 id="proof-title" tabindex="-1">Aperçu en direct</h2><p>Données d’exemple</p></div>
   <h3></h3><p class="proof-status" role="status">Chargement de l’aperçu…</p><iframe sandbox="" title="Rendu de l’e-mail" hidden></iframe><details><summary>Version texte</summary><pre></pre></details></section></section></div>`
  const find=s=>root.querySelector(s),all=s=>root.querySelectorAll(s)
  const editor=find('.rich'),code=find('.code'),status=find('.letter-edit [role=status]'),proof=find('.proof')
  const frame=proof.querySelector('iframe'),previewStatus=proof.querySelector('[role=status]')
  const rail=find('.letters aside')
  const activeTemplate=rail.querySelector('[aria-pressed=true]')
  if(rail.scrollWidth>rail.clientWidth){
   rail.scrollLeft=activeTemplate.offsetLeft-rail.offsetLeft-(rail.clientWidth-activeTemplate.offsetWidth)/2
  }
  editor.innerHTML=t.html
  let range,skin=t.style,revision=0,dirty=!!version
  const read=()=>({kind:t.kind,style:skin,...Object.fromEntries([...all('.letter-fields input')].map(n=>[n.name,n.value])),html:code.hidden?editor.innerHTML:code.value})
  const preview=async()=>{
   if(!proof.isConnected)return
   clearTimeout(timer)
   const n=++revision
   try{
    const p=await pApi('templatePreview',read())
    if(n!==revision||serial!==token||!proof.isConnected)return
    frame.srcdoc=p.html
    previewStatus.textContent=''
    proof.querySelector('h3').textContent=p.subject
    proof.querySelector('pre').textContent=p.body
    frame.hidden=false
    return p
   }catch(e){
    if(n===revision&&serial===token&&proof.isConnected){
     previewStatus.textContent=frame.hidden?e.message:'Dernier aperçu valide. '+e.message
    }
   }
  }
  function update(){
   dirty=true;revision++;clearTimeout(timer);status.textContent=''
   timer=setTimeout(preview,320)
  }
  find('.composer').oninput=update
  all('[data-kind]').forEach(b=>b.onclick=()=>{if(!dirty||confirm('Quitter sans enregistrer les modifications ?'))show(+b.dataset.kind)})
  all('[data-skin]').forEach(b=>b.onclick=()=>{
   skin=b.dataset.skin
   all('[data-skin]').forEach(n=>n.setAttribute('aria-pressed',n===b))
   update()
  })
  function remember(){
   const s=getSelection()
   if(s.rangeCount&&editor.contains(s.anchorNode)&&editor.contains(s.focusNode))range=s.getRangeAt(0).cloneRange()
  }
  editor.onkeyup=editor.onmouseup=editor.onblur=editor.oninput=remember
  editor.ondrop=e=>e.preventDefault()
  editor.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}
  function command(cmd,v){
   const s=getSelection()
   editor.focus()
   if(!range){range=document.createRange();range.selectNodeContents(editor);range.collapse(false)}
   s.removeAllRanges();s.addRange(range)
   if(cmd==='table'){cmd='insertHTML';v='<table border="1" cellpadding="8"><tr><td>Intitulé</td><td>Valeur</td></tr><tr><td>Lieu</td><td>Alger</td></tr></table><p><br></p>'}
   if(cmd==='insertImage'||cmd==='createLink'){
    v=prompt('Adresse HTTPS','https://')
    if(!v||!/^https:\/\/[^\s]+$/i.test(v))return
    if(cmd==='createLink'&&s.isCollapsed){cmd='insertHTML';v='<a href="'+esc(v)+'">'+esc(v)+'</a>'}
   }
   document.execCommand(cmd,false,v);remember();update()
  }
  all('[data-cmd]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>command(b.dataset.cmd)})
  all('[data-fmt]').forEach(n=>n.onchange=()=>{if(n.value)command(n.dataset.fmt,n.value);if(n.tagName==='SELECT')n.selectedIndex=0})
  find('#varpick').onchange=e=>{
   const v=e.target.value
   if(code.hidden)command('insertText',v)
   else{code.setRangeText(v,code.selectionStart,code.selectionEnd,'end');update()}
   e.target.selectedIndex=0
  }
  find('#source').onclick=async e=>{
   if(code.hidden)code.value=editor.innerHTML
   else{const p=await preview();if(!p)return;editor.innerHTML=p.source;range=null}
   editor.hidden=find('.tools').hidden=code.hidden
   code.hidden=!editor.hidden
   e.target.textContent=code.hidden?'Code HTML':'Éditeur visuel'
  }
  find('#see').onclick=()=>proof.querySelector('h2').focus()
  preview()
  find('#cancelmail').onclick=()=>show(i)
  for(const action of ['savemail','resetmail','testmail'])find('#'+action).onclick=async e=>{
   const reset=action==='resetmail',test=action==='testmail'
   if(reset&&!confirm('Rétablir le modèle par défaut ? La version enregistrée restera dans l’historique.'))return
   e.target.disabled=true
   try{
    const result=await pApi(test?'templateTest':'templateSave',{...read(),reset})
    if(test)status.textContent='Test mis en file d’envoi pour '+result.recipient+'.'
    else{items[i]=result;if(serial===token)show(i,reset?'Modèle rétabli.':'Modèle enregistré.')}
   }catch(err){status.textContent=err.message}finally{e.target.disabled=false}
  }
  const versions=await pApi('templateHistory',{kind:t.kind})
  if(token!==serial)return
  find('.versions').innerHTML=versions.map((v,j)=>`<button data-v="${j}">${esc(v.created)} UTC · ${esc(v.subject)} — Restaurer</button>`).join('')||'Aucune version antérieure.'
  all('[data-v]').forEach(b=>b.onclick=()=>show(i,'Version chargée. Enregistrez pour la rétablir.',versions[b.dataset.v]))
 }
 return show(0)
}
