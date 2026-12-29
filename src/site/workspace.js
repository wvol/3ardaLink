const languages=['fr','ar','en']
const occasionCopy={
 "Mariage": [
  "Nos deux familles ont la joie de vous convier à la célébration de notre mariage.\n\nQue Dieu bénisse notre union et nous accorde, au fil des années, le bonheur de vous réunir souvent à notre table.",
  "يسرّنا أن ندعوكم إلى حفل زفافنا. حضوركم فرحة لنا، ودعاؤكم أجمل هديّة. نسأل الله أن يبارك لنا ويجمع بيننا في خير.",
  "Our families are delighted to invite you to celebrate our marriage.\n\nMay God bless our union and grant us the joy of welcoming you to our table for many years to come."
 ],
 "Fiançailles": [
  "Nous nous sommes fait une promesse. Aujourd’hui, nous aimerions la fêter avec vous. Rejoignez-nous pour nos fiançailles.",
  "يسرّنا أن ندعوكم إلى حفل خطوبتنا. نبدأ هذه الخطوة بفرح، ونسعد بقربكم ودعائكم لنا بالخير.",
  "We’re engaged! Come celebrate with us and our families."
 ],
 "Fatiha": [
  "Nos deux familles vous invitent à la lecture de la Fatiha. Nous serons heureux de vous avoir à nos côtés et de recevoir vos prières.",
  "تتشرف عائلتانا بدعوتكم لحضور قراءة الفاتحة. نسأل الله أن يتمّم لنا بالخير، ويسعدنا حضوركم ودعاؤكم.",
  "Our families invite you to the recitation of Al-Fatiha. Your presence and prayers would mean so much to us."
 ],
 "Noces d’or": [
  "Il y a cinquante ans, nous fondions notre foyer. Depuis, la table s’est agrandie et les souvenirs se sont multipliés.\n\nPour nos noces d’or, nous serions heureux de vous réunir à nouveau autour de cette table.",
  "مرّت خمسون سنة على زواجنا، وأجمل ما فيها هذه العائلة التي كبرت معنا. ندعوكم للاحتفال معنا بذكرى زواجنا الخمسين.",
  "Fifty years ago, we made a home together. Since then, our table has grown longer and our memories richer. We would love to gather around that table with you to celebrate our golden anniversary."
 ],
 "Anniversaire": [
  "Voici venu le jour de souffler les bougies ! On vous attend pour le gâteau, et surtout pour le plaisir d’être ensemble.",
  "ندعوكم للاحتفال معنا بعيد الميلاد. نطفئ الشموع معًا ونتقاسم الحلوى والضحكات.",
  "Before I blow out the candles, I already have a wish. I want to gather the people who lit up my year around one table.\n\nCome share a slice of cake and the first evening of another trip around the sun."
 ],
 "Anniversaire d’enfant": [
  "Viens faire la fête avec nous ! On a préparé des jeux et des surprises. On t’attend pour souffler les bougies.",
  "تعال نحتفل معًا بعيد الميلاد! حضّرنا لك ألعابًا ومفاجآت، وننتظرك لنطفئ الشموع معًا.",
  "Come play, share some cake and discover the surprises we’ve planned for this birthday party!"
 ],
 "Diplôme": [
  "Ce diplôme porte un seul nom, mais il doit beaucoup à vos encouragements. Je vous invite à fêter avec moi la fin de mes études.",
  "لكم في فرحة تخرّجي نصيب، فقد رافقني تشجيعكم طوال سنوات الدراسة. يسعدني أن أدعوكم إلى حفل تخرّجي.",
  "Behind this diploma are late nights, quiet prayers and countless words of encouragement.\n\nTo those who believed in me, I have saved a special place for you at my graduation celebration."
 ],
 "Réussite": [
  "La bonne nouvelle est arrivée ! Vous avez cru en moi et j’aimerais partager avec vous la joie de cette réussite.",
  "الحمد لله على فرحة النجاح. شكرًا لكل من شجّعني ودعا لي. أدعوكم لنحتفل معًا بهذه الفرحة.",
  "Your encouragement helped make this achievement possible. Come celebrate with us!"
 ],
 "Première rentrée": [
  "Un cartable neuf, des crayons bien taillés et tant de choses à découvrir ! Venez fêter cette première rentrée autour d’un goûter.",
  "حقيبة جديدة وأقلام ملوّنة وأول يوم في المدرسة! ندعوكم لمشاركتنا فرحة هذه البداية الجميلة.",
  "A new backpack, sharpened pencils and a thousand questions. Join our family for an afternoon treat to celebrate the very first day of school."
 ],
 "Retour de Omra": [
  "Dieu nous a accordé la joie d’accomplir la Omra. À notre retour, nous vous invitons à partager un repas et les souvenirs de ce voyage.",
  "الحمد لله الذي يسّر لنا أداء العمرة وأعادنا سالمين. ندعوكم إلى مائدتنا فرحًا بلقائكم، ونسأل الله أن يرزقكم زيارة بيته الحرام.",
  "Some journeys leave more room in the heart.\n\nOur door is open as we welcome our loved ones home from Umrah. May Allah accept their prayers and bring us together in goodness."
 ],
 "Retour du Hajj": [
  "De retour des lieux saints, nous rendons grâce à Dieu. Nous serons heureux de vous retrouver autour d’un repas et de vous raconter notre pèlerinage.",
  "الحمد لله الذي منّ علينا بالحجّ وردّنا إلى أهلنا سالمين. يسرّنا أن ندعوكم إلى وليمة العودة، سائلين الله حجًّا مبرورًا وسعيًا مشكورًا.",
  "Our pilgrims return from the holy places with memories and prayers whispered for those they love.\n\nJoin us in welcoming them home. May Allah accept their Hajj and grant us all the blessing of this journey."
 ],
 "Iftar": [
  "Au coucher du soleil, nous aimerions rompre le jeûne avec vous. Venez partager l’iftar à la maison et prolonger la soirée autour d’un thé.",
  "ندعوكم لمشاركتنا إفطار رمضان في بيتنا. يحلو اللقاء بكم على مائدة واحدة. تقبّل الله منّا ومنكم الصيام والقيام.",
  "As the sun sets, a date, a glass of water and a place at our table await you.\n\nJoin us for iftar on this Ramadan evening. May Allah accept our fasting and prayers."
 ],
 "Mawlid": [
  "À l’occasion du Mawlid, nous vous invitons à une veillée en famille, entre chants et prières sur le Prophète ﷺ.",
  "بمناسبة المولد النبوي الشريف، ندعوكم إلى سهرة عائلية نُحييها بالمدائح والصلاة على نبيّنا محمد ﷺ.",
  "In remembrance of the birth of the Prophet Muhammad ﷺ, join our family for a candlelit evening of prayers, songs and sweets."
 ],
 "Naissance et aqiqa": [
  "Notre famille s’agrandit. Pour rendre grâce à Dieu, nous vous invitons à partager le repas de l’aqiqa et à faire connaissance avec notre bébé.",
  "الحمد لله الذي رزقنا مولودًا أضاء بيتنا فرحًا. ندعوكم إلى وليمة العقيقة، ونسأل الله أن يبارك لنا فيه ويحفظه.",
  "Our family has grown! Meet our little one as we celebrate the aqiqah."
 ],
 "Sbou3": [
  "Une semaine déjà que notre bébé est là. Nous vous attendons à la maison pour le sbou3, le temps des premières rencontres et des premières photos.",
  "مضى أسبوع على ولادة صغيرنا، وحان وقت السبوع. ننتظركم في بيتنا لتشاركوا العائلة فرحتها.",
  "Seven days of joy! Join us for our baby’s seventh-day celebration."
 ],
 "Réunion de famille": [
  "Cela fait longtemps que nous n’avons pas été tous réunis. Venez partager un repas à la maison.",
  "اشتقنا إلى لمّة العائلة وأحاديثكم حول المائدة. ندعوكم إلى بيتنا لنقضي معًا يومًا كما نحبّ.",
  "It’s been too long since we were all together. Let’s gather the family around one table!"
 ],
 "Vacances en famille": [
  "Et si nous partions quelques jours ensemble ? On vous propose une escapade en famille, avec du temps pour se promener et des soirées pour refaire le monde.",
  "ندعوكم لقضاء عطلة عائلية معنا، نتنزّه في النهار ونسهر على حكاياتنا في المساء.",
  "Leave your watch in your suitcase. There will be trails to explore, long meals and stories late into the evening. Join us for a few days together."
 ],
 "Yennayer": [
  "Assegas ameggaz ! Pour Yennayer, nous vous invitons à partager le repas du nouvel an amazigh. Que l’année soit généreuse pour chacun de vous.",
  "أسقاس أمقاز! ندعوكم إلى عشاء ينّاير احتفالًا برأس السنة الأمازيغية. كل عام وأنتم بخير.",
  "Aseggas ameggaz! Celebrate Yennayer with us over a family meal, dried figs and stories passed down through generations."
 ],
 "Henné": [
  "Le soir de mon henné, j’aimerais entendre vos voix reprendre les chansons de nos mères. Je vous invite à partager cette fête avec moi.",
  "في ليلة حنّائي، أتمنّى أن يجتمع حولي الأحبّة وتعلو أغانينا وزغاريدنا. أدعوكم من القلب لمشاركتي فرحة هذه الليلة.",
  "Join us for a henna night filled with music, laughter and family traditions."
 ],
 "Anniversaire de carrière": [
  "Derrière les années de travail, il y a des rencontres et des projets menés ensemble. Retrouvons-nous pour célébrer ce parcours et remercier celles et ceux qui l’ont accompagné.",
  "ندعوكم للاحتفال بذكرى بداية هذه المسيرة المهنية، وتكريم كل من أسهم في نجاحها على مرّ السنين.",
  "A career lives on in the people it inspires and the knowledge passed along. Join us to celebrate this milestone and share the memories that made it possible."
 ],
 "Invité d’honneur": [
  "Nous serions honorés de vous accueillir à cette cérémonie en qualité d’invité d’honneur. Nous nous réjouissons de vous y retrouver.",
  "يسرّنا أن ندعوكم لحضور حفلنا بصفتكم ضيف الشرف. نتطلّع إلى استقبالكم والترحيب بكم.",
  "Your example inspires those who will carry our work forward. We would be honoured to welcome you as our guest of honour and invite you to open the evening."
 ],
 "Gala d’entreprise": [
  "Nous avons le plaisir de vous convier à notre soirée de gala. Autour d’un dîner, nous célébrerons les projets accomplis ensemble.",
  "ندعوكم إلى حفلنا السنوي وعشاء يجمع زملاءنا وشركاءنا لنحتفل بما أنجزناه معًا.",
  "Every achievement has a team and trusted partners behind it. Join us for a gala celebrating what we have built together and the road ahead."
 ],
 "Crémaillère": [
  "Nous avons les clés ! Pour notre premier dîner à la maison, il ne manque plus que vous. Venez fêter avec nous cette nouvelle adresse.",
  "فتحنا باب بيتنا الجديد، وأول من نحبّ أن نستقبله فيه أنتم. ندعوكم إلى العشاء معنا. أهلًا وسهلًا بكم في داركم.",
  "We have the keys! Come over for our first dinner in the new house and help us make it feel like home."
 ],
 "Concert": [
  "Quand les premières notes du oud résonneront, nous aimerions vous savoir dans la salle. Nous vous invitons à une soirée de chaâbi algérois.",
  "ندعوكم إلى سهرة من الطرب الشعبي العاصمي، نستعيد فيها على أنغام العود قصائد وأغاني نحبّها. ننتظركم بكل محبّة.",
  "Join us for an evening of Algerian chaâbi, with the warm sound of the oud and songs passed down through generations."
 ],
 "Autre événement": [
  "Nous serions heureux de vous retrouver pour cette occasion qui nous tient à cœur.",
  "يسرّنا أن تشاركونا هذه المناسبة الغالية على قلوبنا.",
  "We would love to have you with us on this special day."
 ]
}
function suggestions(type){
 const lines=Object.hasOwn(occasionCopy,type)?occasionCopy[type]:occasionCopy['Autre événement']
 return Object.fromEntries(languages.map((key,index)=>[key,lines[index]]))
}
const pApi=(route,body={})=>api('p/'+route,body)
for(const [id,[title,family,type,names,namesAr]] of Object.entries(editions)){
 themes[id]=title
 arabicExamples[id]=namesAr

}
const modelSpecs={
 chalet:{family:4,names:'Les Benali à Chréa',type:'Réunion de famille'},
 camping:{family:4,names:'Un soir sous les étoiles',type:'Réunion de famille'},
 plage:{family:4,names:'Vacances à Béjaïa',type:'Réunion de famille'},
 foyer:{family:4,names:'Chez les Mansouri',type:'Réunion de famille'},
 cadeau:{family:1,names:'Les 6 ans de Nour',type:'Anniversaire d’enfant'},
 diplome:{family:1,names:'Bravo Amel !',type:'Réussite'},
 ange:{family:3,names:'Bienvenue, Sami',type:'Naissance et aqiqa'},
 minaret:{family:2,names:'Omra Moubaraka',type:'Retour de Omra'},
 gala:{family:1,names:'Yanis',type:'Diplôme'},
 azur:{family:1,names:'Les 30 ans de Lila',type:'Anniversaire'},
 lanterne:{family:2,names:'Iftar en famille',type:'Iftar'},
 nuage:{family:3,names:'Petit Ilyes',type:'Sbou3'},
 citron:{family:4,names:'Chez les Amrani',type:'Réunion de famille'},
 jade:{family:5,names:'Meriem',type:'Henné'},
 rose:{family:0,names:'Lina & Yacine',type:'Mariage',copy:'Retrouvez-nous pour une soirée au milieu des fleurs.'},
 arche:{family:0,names:'Nour & Amir',type:'Fiançailles',copy:'Nous vous invitons à célébrer nos fiançailles.'},
 sauge:{family:0,names:'Yasmine & Mehdi',type:'Fatiha',copy:'Nos familles ont le plaisir de vous inviter à notre Fatiha.'},
 fete:{family:1,names:'Les 8 ans de Selma',type:'Anniversaire',copy:'On souffle les bougies, on danse et on partage le gâteau !'},
 nuit:{family:2,names:'Bienvenue, Hadja Aïcha',type:'Retour de Omra',copy:'Retrouvons-nous pour un repas en famille à son retour de Omra.'},
 sable:{family:2,names:'Hadj Ismaïl',type:'Retour du Hajj',copy:'Retrouvons-nous pour accueillir nos pèlerins de retour du Hajj.'},
 perle:{family:3,names:'Bienvenue, Adam',type:'Naissance et aqiqa',copy:'Nous sommes heureux de vous présenter Adam et de célébrer son aqiqa.'},
 table:{family:4,names:'À la table des Benali',type:'Réunion de famille',copy:'Retrouvons-nous autour d’une longue table et d’un bon repas.'},
 velours:{family:5,names:'La soirée de Kenza',type:'Henné',copy:'Rejoignez-nous pour la soirée du henné de Kenza.'}
}
const photoModels=['camping','cadeau','gala','minaret','diplome','rose','arche','sauge','or','azur','rentree','safran','fontaine','brocart','pistache','couffin','griotte','objectif','terrasse','taqbaylit','aures','fergani','wahran','karakou',"cle","chaabi","noces", "iftar", "pelerin", "laureat", "bougies", "henna", "rivage", "refuge", "bivouac", "trophee", "vip", "galaor"]
Object.assign(themes,{"noces": "Valse au clair de lune", "iftar": "À la lueur du fanous", "pelerin": "À l’aube de La Mecque", "laureat": "Les lauriers", "bougies": "Un vœu de plus", "bebe": "Petits chaussons", "henna": "Soie et or", "rivage": "La belle saison", "refuge": "L’heure bleue", "bivouac": "Veillée au lac", "trophee": "Héritage", "vip": "Fauteuil d’honneur", "galaor": "Panorama"})
Object.assign(modelSpecs,{"noces": {"family": 0, "type": "Mariage", "names": "Inès & Rayan"}, "iftar": {"family": 2, "type": "Iftar", "names": "La table des Amrani"}, "pelerin": {"family": 2, "type": "Retour du Hajj", "names": "Hadj Mohamed"}, "laureat": {"family": 1, "type": "Diplôme", "names": "Dr Amel Benali"}, "bougies": {"family": 1, "type": "Anniversaire", "names": "Les 25 ans de Dalia"}, "bebe": {"family": 3, "type": "Naissance et aqiqa", "names": "Bienvenue, Lyna"}, "henna": {"family": 5, "type": "Henné", "names": "La nuit de Nesrine"}, "rivage": {"family": 4, "type": "Vacances en famille", "names": "Un été à Jijel"}, "refuge": {"family": 4, "type": "Vacances en famille", "names": "Un hiver à Chréa"}, "bivouac": {"family": 4, "type": "Vacances en famille", "names": "Nuit sous les étoiles"}, "trophee": {"family": 6, "type": "Anniversaire de carrière", "names": "Les 30 ans de carrière de Samir"}, "vip": {"family": 6, "type": "Invité d’honneur", "names": "Mme Aïcha Mansouri"}, "galaor": {"family": 6, "type": "Gala d’entreprise", "names": "La soirée des partenaires"}})
const heritage=['safran','fontaine','brocart','taqbaylit','aures','fergani','wahran','karakou',"zellige", "casbah", "gandoura", "kabylie", "hoggar", "cirta"]
Object.assign(themes,{"zellige": "Noces en zellige", "casbah": "Les portes de la Casbah", "gandoura": "Fergani", "kabylie": "Tizi et ses oliviers", "hoggar": "Crépuscule au Hoggar", "cirta": "Les ponts de Cirta", "bebe": "Dors, petit ourson", "cigogne": "Le vol de la cigogne", "elephant": "La fanfare de Sami"})
Object.assign(modelSpecs,{"zellige": {"family": 0, "names": "Kenza & Ilyes", "type": "Mariage"}, "casbah": {"family": 0, "names": "Nour & Wassim", "type": "Mariage"}, "gandoura": {"family": 5, "names": "Rym", "type": "Henné"}, "kabylie": {"family": 4, "names": "Aseggas ameggaz", "type": "Yennayer"}, "hoggar": {"family": 4, "names": "Les nuits du Hoggar", "type": "Vacances en famille"}, "cirta": {"family": 2, "names": "La table des Mansouri", "type": "Iftar"}, "bebe": {"family": 3, "names": "Lyna", "type": "Naissance et aqiqa"}, "cigogne": {"family": 3, "names": "Nélya", "type": "Sbou3"}, "elephant": {"family": 3, "names": "Sami", "type": "Naissance et aqiqa"}})
for(const [id,[title,family,type,names]] of Object.entries(editions))modelSpecs[id]={family,type,names}
const guestFeatures={rsvp:'Réponses des invités',book:'Livre d’or privé',countdown:'Compte à rebours',map:'Itinéraire sur la carte',calendar:'Ajout au calendrier'}
const labels={ready:'Prête à publier',draft:'En création',review:'À commander',changes:'Retouches demandées',approved:'Règlement attendu',payment:'Règlement à vérifier',live:'Publiée'}
const catalogueIds=Object.keys(modelSpecs).filter(id=>!retiredModels.has(id))
const savedIntent=JSON.parse(sessionStorage.getItem('invitation-intent')||'null')
const intent=catalogueIds.includes(savedIntent?.theme)?savedIntent:null
let selectedMotion=['ribbons','cascade'].includes(intent?.animation)?'curtain':intent?.animation||'fireworks'
let occasion=intent?.occasion||'Mariage'
if(intent?.theme&&Object.hasOwn(themes,intent.theme))theme=intent.theme
function occasionSection(){
 return `<section class="wrap occasions" id="occasions"><div class="section-heading"><h2>Chaque occasion a son invitation.</h2><p>Touchez une occasion pour essayer ses invitations animées.</p></div>
 <div class="occasion-grid">${occasionGroups.map((group,index)=>`<button class="occasion-photo" data-collection="${index}">
 <img src="editorial/${group.img}.webp" alt="" width="540" height="360" loading="lazy">
 <span class="occasion-caption"><strong>${group.caption}</strong><span>${group.description}</span></span></button>`).join('')}</div></section>`
}
let collectionFilter='all'
const scaleCards=new ResizeObserver(entries=>{
 for(const entry of entries){
  const sheet=entry.target.firstElementChild
  if(sheet)sheet.style.transform='scale('+entry.contentRect.width/360+')'
 }
})
function watchCards(root){
 root.querySelectorAll('.mini-paper').forEach(node=>scaleCards.observe(node))
}
function exampleCard(id){
 const model=modelSpecs[id],type=model.type
 const place=({taqbaylit:'Tizi Ouzou',aures:'Batna',fergani:'Constantine',wahran:'Oran',karakou:'Casbah d’Alger',cle:'Hydra, Alger',chaabi:'Palais de la Culture, Alger',hoggar:'Tamanrasset',cirta:'Constantine',kabylie:'Tizi Ouzou',rivage:'Jijel',refuge:'Chréa',bivouac:'Lac Agoulmime, Djurdjura'})[id]||['Le Jardin des Oliviers, Alger','Maison des fêtes, Oran','Maison familiale, Tlemcen','Maison familiale, Alger','Dar Benali, Constantine','Maison familiale, Blida','Palais des congrès, Alger'][model.family]
 const wedding=model.family===0&&id!=='or'
 return {...seed,date:type==='Yennayer'?'2027-01-12T19:00':type==='Iftar'?'2027-02-20T18:00':seed.date,theme:id,type,names:model.names,message:suggestions(type).fr,texts:suggestions(type),place,animation:selectedMotion,
  host:wedding?'Les familles Benali et Rahmani':'',
  note:'',
  ceremonies:wedding?[{title:'Soirée du henné',date:'2027-09-17T19:30',place:place}]:[],
  program:specialProgram[id]??(model.family===6?'Accueil des invités\nAllocution et hommage\nRéception':type==='Vacances en famille'?'Arrivée et installation\nPromenade en famille\nDîner partagé':wedding?'19 h · Accueil des familles\n20 h · Entrée des mariés\n21 h · Dîner et musique':['Diplôme','Réussite'].includes(type)?'Accueil des proches\nRemise du diplôme et photos\nBuffet de fête':model.family===1?'19 h · Accueil des invités\n20 h · Photos et gâteau':'19 h · Accueil des proches\n20 h · Repas en famille')}
}
function modelPrint(id,custom){
 const d=custom||exampleCard(id)
 const front=invitationFront(d,d.lang).replace('<button type="button" data-open>','<span data-open>').replace('</button>','</span>')
 return `<div class="mini-paper" aria-hidden="true"><div class="paper-scale palette-${id}">${front}</div></div>`
}
function showCatalog(){
 const filters=$('#catalogue-filter'),list=$('#model-list')
 if(!filters||!list)return
 const menu=[['all','Tout voir'],['dz','Algérie'],['photo','Collection photo'],...occasionGroups.map((group,index)=>[String(index),['Mariage','Anniversaire et diplôme','Hajj, Omra et fêtes','Naissance','En famille','Henné','Professionnel','Crémaillère','Concert'][index]])]
 filters.innerHTML=menu.map(([id,label])=>`<button type="button" class="chip" aria-pressed="${id===collectionFilter}" data-filter="${id}">${label}</button>`).join('')
 list.querySelectorAll('.mini-paper').forEach(node=>scaleCards.unobserve(node))
 const ids=[...new Set(['safran','griotte','couffin','zellige','taqbaylit','noces','hilal','maghreb','bebe','yennayer','mawlid','or','rentree','bougies','iftar','gandoura','rivage','casbah','laureat','cigogne','kabylie','hoggar','cirta','elephant','rose','trophee',...photoModels,'nuit','nuage','citron','lanterne','perle','table','chalet',...catalogueIds])].filter(id=>catalogueIds.includes(id))
 const expanded=location.hash==='#catalogue'||location.hash==='#modeles'
 list.classList.toggle('shelf',!expanded)
 filters.hidden=!expanded
 if(expanded){
  const picker=document.createElement('select')
  picker.setAttribute('aria-label','Filtrer les invitations')
  for(const [value,label] of menu)picker.add(new Option(label,value,false,value===collectionFilter))
  picker.onchange=()=>{
   collectionFilter=picker.value
   showCatalog()
   filters.querySelector('select').focus({preventScroll:true})
  }
  filters.append(picker)
 }
 $('#catalog-more').hidden=expanded
 list.innerHTML=ids.filter(id=>collectionFilter==='all'||collectionFilter==='dz'&&heritage.includes(id)||collectionFilter==='photo'&&photoModels.includes(id)||String(modelSpecs[id].family)===collectionFilter).map(id=>`<article class="model-sample">
 <button class="sample-print" data-sample="${id}" aria-label="Ouvrir ${themes[id]}">${modelPrint(id)}</button>
 <div class="sample-info"><div><h3>${themes[id]}</h3><p>${modelSpecs[id].type}</p></div><button class="chip" data-select-model="${id}">Choisir</button></div></article>`).join('')
 watchCards(list)
 list.scrollLeft=0
}
function chooseModel(id){
 if(!catalogueIds.includes(id))return
 theme=id
 occasion=modelSpecs[id].type
 sessionStorage.setItem('invitation-intent',JSON.stringify({occasion,theme,animation:selectedMotion}))
 if(location.hash==='#creation')render();else location.hash='creation'
}
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-collection],[data-filter],[data-sample],[data-select-model]')
 if(!b)return
 if(b.dataset.collection!==undefined){
  collectionFilter=b.dataset.collection
  if(location.hash!=='#modeles')location.hash='modeles'
  else {showCatalog();$('#modeles').scrollIntoView()}
 }else if(b.dataset.filter!==undefined){
  collectionFilter=b.dataset.filter
  showCatalog()
  document.querySelector('[data-filter="'+collectionFilter+'"]').focus()
 }else if(b.dataset.sample){
  const id=b.dataset.sample
  openPreview(exampleCard(id),id)
 }else chooseModel(b.dataset.selectModel)
})
function submit(form,run){
 form.onsubmit=async event=>{
  event.preventDefault()
  const buttons=[...form.querySelectorAll('button[type=submit],button:not([type])')]
  const status=form.querySelector('[role=alert]')
  status.textContent=''
  buttons.forEach(button=>button.disabled=true)
  try{await run(data(form),event.submitter)}
  catch(error){status.textContent=error.message}
  finally{buttons.forEach(button=>button.disabled=false)}
 }
}
const appIcons={
 pricing:'M3 4h10l9 9-9 9L3 12z M7 8h2v2H7z',templates:'M5 3h14v18H5z M8 8h8M8 12h8M8 16h5',
 invitations:'M3 5h18v14H3z M3 6l9 7 9-7',
 overview:'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',
 orders:'M6 3H18V21H6Z M9 8H15 M9 12H15 M9 16H12',
 accounts:'M16 21V18A4 4 0 0 0 12 14H8A4 4 0 0 0 4 18V21 M10 11A4 4 0 1 0 10 3A4 4 0 0 0 10 11 M20 21V18Q20 15 17 14',
 mail:'M3 5H21V19H3Z M3 5L12 13L21 5'
}
const clientTabs={home:'Vue d’ensemble',cards:'Mes invitations',answers:'Confirmations',messages:'Livre d’or',profile:'Mon profil'}
const adminNavigation={overview:'Vue d’ensemble',invitations:'Invitations',orders:'Commandes',accounts:'Comptes',pricing:'Tarifs et promos',mail:'Historique des envois',templates:'Modèles d’e-mails'}
const workspaceIcons={home:'overview',cards:'invitations',answers:'orders',messages:'mail',profile:'accounts'}
const releases=[
 [releaseVersion,'Collection d’invitations','Cinq compositions revisitées et sept modèles retirés du catalogue. Les invitations déjà créées restent accessibles.'],
 ['2.0.38','Scènes de fête','Couvertures redessinées, textes centrés et accueil allégé.'],
 ['2.0.37','Huit nouvelles invitations','Trois mariages, deux naissances et trois anniversaires en photographie.'],
 ['2.0.36','Cartes en mouvement','Des compositions de faire-part tournent au fil du défilement sur l’accueil.'],
 ['2.0.35','Vœux de Ramadan et de l’Aïd','Neuf couvertures photographiques, quatre cartes avec invocations et une lecture animée en plein écran.'],
 ['2.0.34','Cartes reçues en grand format','Le lien ouvre directement la carte avec un seul accès à la création.'],
 ['2.0.33','Nouvelles illustrations de vœux','Deux nouveaux décors et un aperçu au format intégral sur téléphone.'],
 ['2.0.32','Vœux animés','Les cartes s’ouvrent dans le tableau de bord et disposent d’animations rejouables.'],
 ['2.0.31','Vœux de fin d’année','Cinq modèles pour les fêtes, le Nouvel An et Yennayer.'],
 ['2.0.30','Les vœux sur la vitrine','L’accueil et le menu distinguent les invitations interactives des cartes gratuites.'],
 ['2.0.29','Cartes et faire-part gratuits','Cinq modèles à personnaliser et partager sans commande.'],
 ['2.0.28','Signature des invitations','La signature des invitations affiche uniquement 3ardaLink.'],
 ['2.0.27','Henné Fergani','Le collier doré apparaît en entier dans l’invitation ouverte.'],
 ['2.0.26','Un patio sur Alger','Feuilletez les invitations dès l’accueil. Les tableaux de bord et les couvertures des cartes ont été retravaillés.'],
 ['2.0.25','Référencement','Présentation, tarif et questions fréquentes accessibles dès le chargement de la page.'],
 ['2.0.24','Navigation mobile','Menu de la vitrine, filtres, tableaux et commandes des invitations adaptés aux écrans tactiles.'],
 ['2.0.23','Pied de page mobile','Logo et mention ITsup DZ centrés sur la vitrine.'],
 ['2.0.22','Interface mobile','Navigation en bas, tableaux défilants, actions alignées et connexion adaptée aux petits écrans.'],
 ['2.0.21','En-tête de la vitrine','Navigation visible pendant le défilement et nouveau titre d’accueil.'],
 ['2.0.20','Aperçu dans l’éditeur','Le téléphone suit le défilement et s’adapte à la hauteur disponible.'],
 ['2.0.19','Nuit de chaâbi','Retrait du timbre qui chevauchait le bouton d’ouverture.'],
 ['2.0.18','Aperçu et décors','Écran rétabli dans le cadre du téléphone, motifs latéraux et pied de page ajustés.'],
 ['2.0.17','Timbres gravés','Série illustrée du Maqam Echahid, du pont Sidi M’Cid et du fort de Santa Cruz.'],
 ['2.0.16','Fenêtres et e-mails','Aperçu e-mail en direct, fenêtres qui se ferment au clic extérieur et contenu interne centré.'],
 ['2.0.15','Accueil et administration','Changelog en fenêtre dédiée, historique des envois dans le menu et accueil retravaillé.'],
 ['2.0.14','Liens et création','Liens ciblés dans les e-mails, bouton de création et choix du modèle à la première étape.'],
 ['2.0.13','Commandes et crédits','Notifications administrateur, annulations et crédits d’invitation.'],
 ['2.0.12','Messages de mariage','Textes de mariage et de noces d’or revus.'],
 ['2.0.11','Retouches après validation','Photos, animations, lieux et fonctionnalités de nouveau modifiables.'],
 ['2.0.10','Identité de la carte','Modèle, titre et prénoms protégés après validation.'],
 ['2.0.9','Statistiques des invitations','Indicateurs toujours visibles, mise à jour automatique et export CSV.'],
 ['2.0.8','Portrait chaoui','Rapprochement du couple avec un léger espace entre les visages.'],
 ['2.0.7','Portrait des Aurès','Nouvelle photographie et nouvelle image de partage.'],
 ['2.0.6','Faire-part régionaux','Compositions, typographies et motifs des cinq cartes de mariage retravaillés.'],
 ['2.0.5','Mariages algériens','Cinq modèles régionaux, Tizi reclassé dans Yennayer et Cirta dans Iftar.'],
 ['2.0.4','Crémaillère et concert','Deux catégories dédiées, nouveaux textes et animation Envol.'],
 ['2.0.3','Catalogue','Audit graphique et six nouveaux visuels.'],
 ['2.0.2','Partage','Images de partage et nouvelle fresque du modèle Noces en zellige.'],
 ['2.0.1','Suivi de la plateforme','Version de maintenance archivée.'],
 ['2.0.0','Paiement et publication','Publication après validation du règlement ou commande gratuite.'],
 ['1.9.0','Parcours de création','Animation Rideau, réglages par invitation et justificatifs de paiement.'],
 ['1.8.0','Édition pour N0C','Archive d’installation et guide de mise en ligne.']
]
function mobileDock(admin,active){
 const prefix=admin?'#admin/':'#espace/'
 const links=admin?[
  ['overview','Accueil','overview'],['invitations','Cartes','invitations'],['voeux','Vœux','mail'],['orders','Commandes','orders']
 ]:[
  ['home','Accueil','overview'],['cards','Invitations','invitations'],['voeux','Vœux','mail'],['answers','Réponses','orders']
 ]
 const svg=path=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
 return `<nav class="mobile-dock" aria-label="Raccourcis de l’espace">
 ${links.map(([id,label,icon])=>`<a href="${prefix+id}" ${active===id?'aria-current="page"':''}>${svg(appIcons[icon])}<span>${label}</span></a>`).join('')}
 <button type="button" class="dock-more" aria-expanded="false">${svg('M4 12h1m6 0h1m6 0h1')}<span>Plus</span></button></nav>`
}
const tableScrollStart='<div class="table-scroll" role="region" aria-label="Tableau défilant horizontalement" tabindex="0">'
function workspacePage(title,body,actor){
 const admin=actor?.role==='admin'
 const [route,tab]=location.hash.slice(1).split('/')
 const active=admin?(route==='projet'?sessionStorage.getItem('admin-tab')||'invitations':tab||'overview'):['projet','creation'].includes(route)?'cards':tab||'home'
 const label=admin?'Administration ITsup':'Espace client'
 const sections=Object.entries(admin?adminNavigation:clientTabs)
 sections.splice(sections.findIndex(([id])=>id===(admin?'invitations':'cards'))+1,0,['voeux','Cartes de vœux'])
 const navigation=sections.map(([id,name])=>`<a href="${(admin?'#admin/':'#espace/')+id}" data-tab="${id}"  ${active===id?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${appIcons[id==='voeux'?'mail':workspaceIcons[id]||id]}"/></svg>${name}</a>`).join('')
 const signout=actor?`<div class="profile"><span class="avatar" aria-hidden="true">${esc(actor.name.trim().charAt(0).toUpperCase())}</span><div class="profile-identity"><strong>${esc(actor.name)}</strong><button id="logout">Déconnexion</button></div></div>`:''
 main.innerHTML=`<div class="admin-shell unified-workspace"><aside class="admin-sidebar">
 <div class="workspace-brand">${wordmark}<button class="workspace-menu" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="workspace-nav">Menu</button></div>
 <p class="sidebar-caption">${label}</p><div id="workspace-nav"><nav aria-label="${label}">${navigation}</nav></div>
 <div class="sidebar-bottom"><a href="./">Voir la vitrine</a>${signout}</div></aside>
 <div class="admin-main studio ${admin?'':'client-studio'}">
 <header class="admin-top"><span>${label}</span>${actor&&(admin||route==='espace'&&(!tab||tab==='home'))?'<div id="notice-slot"></div>':''}</header>
 <div class="admin-content"><div class="studio-title"><h1>${title}</h1></div>${body}
 <footer class="workspace-footer"><span>${ownership}</span>${admin?`<button type="button" class="release-trigger" aria-haspopup="dialog">Version ${releaseVersion} · Nouveautés</button>
 <dialog class="release-dialog" aria-labelledby="release-title">
 <div class="release-heading"><div><p>Version ${releaseVersion}</p><h2 id="release-title">Nouveautés de 3ardaLink</h2></div>
 <form method="dialog"><button type="submit" class="chip" aria-label="Fermer les nouveautés" autofocus>Fermer</button></form></div>
 <ul class="release-history">${releases.map(([version,topic,copy])=>`<li><div><small>${version}</small><strong>${topic}</strong></div><span>${copy}</span></li>`).join('')}</ul></dialog>`:''}</footer></div></div>${mobileDock(admin,active)}</div>`
 if(admin){
  const trigger=$('.release-trigger'),release=$('.release-dialog')
  trigger.onclick=()=>release.showModal()
 }
 const menu=$('.workspace-menu')
 const sidebar=$('.admin-sidebar'),nav=$('#workspace-nav'),footer=sidebar.querySelector('.sidebar-bottom')
 const drawer=document.createElement('dialog')
 drawer.className='workspace-drawer'
 drawer.setAttribute('aria-label','Navigation de '+label)
 drawer.innerHTML='<div class="drawer-header"><strong>'+label+'</strong><button type="button" aria-label="Fermer le menu">Fermer</button></div>'
 sidebar.after(drawer)
 const more=$('.dock-more')
 let drawerTrigger=menu
 function openDrawer(event){
  drawerTrigger=event.currentTarget
  drawer.append(nav,footer)
  drawer.showModal()
  menu.setAttribute('aria-expanded','true')
  more.setAttribute('aria-expanded','true')
 }
 menu.onclick=more.onclick=openDrawer
 drawer.querySelector('button').onclick=()=>drawer.close()
 drawer.onclick=e=>{if(e.target.closest('a'))drawer.close()}
 drawer.addEventListener('close',()=>{
  if(!sidebar.isConnected)return
  sidebar.append(nav,footer)
  menu.setAttribute('aria-expanded','false')
  more.setAttribute('aria-expanded','false')
  drawerTrigger.focus()
 })
 if($('#notice-slot'))notifyClient($('#notice-slot'))
 if(actor)$('#logout').onclick=async()=>{
  try{await pApi('logout');location.hash='connexion'}catch(error){$('#logout').textContent=error.message}
 }
}
function authentication(register,destination){
 const suffix=destination==='creation'?'/creation':''
 main.innerHTML=header+`<div class="wrap auth-layout"><div class="auth-content"><h1>${register?'Créer un compte':destination==='admin'?'Administration ITsup':'Connexion'}</h1><p>${register?'Enregistrez votre invitation et retrouvez les réponses de vos invités.':destination==='admin'?'Connectez-vous pour accéder aux commandes, aux comptes et aux e-mails.':'Retrouvez vos invitations, vos commandes et les réponses de vos invités.'}</p><form class="auth-form">
 ${register?'<label>Nom<input name="name" required maxlength="100" autocomplete="name"></label><label>Téléphone mobile<input type="tel" name="phone" required maxlength="25" autocomplete="tel" placeholder="05 00 00 00 00"></label>':''}
 <label>E-mail<input type="email" name="email" required autocomplete="email"></label>
 <label>Mot de passe<input type="password" name="password" required ${register?'minlength="8"':''} maxlength="128" autocomplete="${register?'new-password':'current-password'}"></label>
 ${register?'<p>Choisissez un mot de passe d’au moins 8 caractères.</p>':''}
 ${alertBox}<button class="btn">${register?'Créer mon compte':'Se connecter'}</button>
 <a href="${(register?'#connexion':'#inscription')+suffix}" class="ink">${register?'J’ai déjà un compte':'Créer un compte client'}</a></form></div><div class="auth-print"><div class="deck">${['minaret','cadeau','rose'].map(id=>`<button type="button" data-sample="${id}" aria-label="Aperçu ${themes[id]}">${modelPrint(id)}</button>`).join('')}</div></div></div>`
 watchCards(main)
 submit($('form'),async fields=>{
  const result=await pApi(register?'register':'login',fields)
  const target=(location.hash.startsWith('#admin/')&&result.role==='admin')||location.hash.startsWith('#projet/')?location.hash.slice(1):destination==='creation'?'creation':result.role==='admin'?'admin':'espace'
  if(location.hash==='#'+target)await render()
  else location.hash=target
 })
}
async function workspace(route,id,section){
 const actor=await pApi('me')
 if(!actor){authentication(route==='inscription',id==='creation'?'creation':route);return}
 if(id==='voeux'&&(route==='admin'||route==='espace')){
  workspacePage('Cartes de vœux','<iframe class="greeting-studio-frame" src="voeux?studio=1" title="Atelier des cartes de vœux" allow="web-share; clipboard-write"></iframe>',actor)
  const frame=$('.greeting-studio-frame')
  frame.addEventListener('load',()=>{
   const content=frame.contentDocument?.querySelector('main')
   if(!content)return
   const observer=new ResizeObserver(()=>{frame.style.height=Math.ceil(content.getBoundingClientRect().height + 2)+'px'})
   observer.observe(content)
  })
  return
 }
 if(route==='creation'){editor(actor);return}
 if(route==='projet'){const item=await pApi('project',{id});
  if(section==='modifier'&&(actor.role==='admin'||['draft','changes','live','ready','approved','review'].includes(item.status))){editor(actor,item);return}
  showProject(actor,item,['rsvp','messages','guests'].includes(section)?section:'summary');return}
 await dashboard(actor,id)
}
const statusesView=status=>`<span class="status status-${esc(status)}">${esc(labels[status]||status)}</span>`
const adminTitles={pricing:'Tarifs et codes promo',templates:'Modèles d’e-mails',invitations:'Toutes les invitations',overview:'Vue d’ensemble',orders:'Commandes',accounts:'Comptes',mail:'Historique des envois'}
function orderTable(projects,admin,sales=false){
 if(!projects.length)return '<div class="table-empty"><strong>Aucune invitation à afficher</strong><p>Les invitations correspondant à votre recherche apparaîtront ici.</p></div>'
 return `${tableScrollStart}<table class="data-table"><thead><tr><th scope="col">Invitation</th>${admin?'<th scope="col">Client</th>':''}<th scope="col">État</th><th scope="col">${sales?'Montant':'Ouvertures'}</th><th scope="col">Actions</th></tr></thead><tbody>${projects.map(e=>`<tr><td><a href="#projet/${e.id}">${esc(e.details.names)}</a><small>${esc(e.details.type)}</small></td>${admin?`<td>${esc(e.email)}</td>`:''}<td>${statusesView(e.status)}${sales&&e.status==='payment'?'<small>'+(e.hasProof?'Justificatif reçu':'Sans justificatif')+'</small>':''}</td><td class="amount">${sales?money(e.bill.total):e.views}</td><td><a class="chip" href="#projet/${e.id}/modifier">Modifier</a></td></tr>`).join('')}</tbody></table></div>`
}
async function dashboard(actor,requestedTab){
 const admin=actor.role==='admin'
 const tab=admin&&Object.hasOwn(adminTitles,requestedTab)?requestedTab:admin?'overview':'orders'
 if(!admin)return clientSpace(actor,requestedTab)
 if(['orders','invitations'].includes(tab))sessionStorage.setItem('admin-tab',tab)
 const all=await pApi('dashboard')
 const projects=tab==='orders'?all.filter(e=>['payment','ready','live'].includes(e.status)||e.ordered):all
 workspacePage(admin?adminTitles[tab]:'Mes invitations',`<div id="studio-content"></div>`,actor)
 const content=$('#studio-content')
 if(tab==='pricing'||tab==='templates')return settingsPage(tab,content)
 if(admin&&['overview','invitations'].includes(tab))$('.admin-content .studio-title').insertAdjacentHTML('beforeend','<a class="btn small" href="#creation">Créer une invitation</a>')
 if(tab==='overview'){
  const stats=[['Invitations',projects.length,''],['Prêtes à publier',projects.filter(e=>e.status==='ready').length,'ready'],['Règlements à vérifier',projects.filter(e=>e.status==='payment').length,'payment'],['Publiées',projects.filter(e=>e.status==='live').length,'live']]
  content.innerHTML=`<div class="admin-stats">${stats.map(([title,count,filter])=>`<a href="#admin/${filter?'orders':'invitations'}${filter?'/'+filter:''}"><span>${title}</span><strong>${count}</strong></a>`).join('')}</div>
  <div class="row table-heading"><h2>Dernières invitations</h2><a class="chip" href="#admin/orders">Toutes les commandes</a></div><div class="table-surface">${orderTable(projects.slice(0,6),true)}</div>`
 }
 if(tab==='orders'||tab==='invitations'){
  content.innerHTML=`${admin?'':'<a class="btn" href="#creation">Nouvelle invitation</a>'}<div class="table-surface"><div class="table-controls"><label>Rechercher<input id="order-search" type="search" placeholder="Invitation, occasion ou client"></label><label>Statut<select id="status-filter"><option value="">Tous les statuts</option>${Object.entries(labels).filter(([key])=>tab!=='orders'||['payment','ready','live','approved'].includes(key)).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><span id="order-count" role="status"></span></div><div id="project-list"></div></div>`
  const list=$('#project-list'),filter=$('#status-filter'),search=$('#order-search')
  const status=location.hash.split('/')[2]
  if(Object.hasOwn(labels,status))filter.value=status
  const update=()=>{
   const term=search.value.trim().toLocaleLowerCase('fr')
   const matching=projects.filter(e=>(!filter.value||e.status===filter.value)&&[e.details.names,e.details.type,admin?e.email:''].some(v=>v?.toLocaleLowerCase('fr').includes(term)))
   list.innerHTML=orderTable(matching,admin,tab==='orders')
   $('#order-count').textContent=matching.length+' invitation'+(matching.length===1?'':'s')
  }
  filter.onchange=search.oninput=update
  update()
 }
 if(tab==='accounts'){
  const accounts=await pApi('accounts')
  content.innerHTML=`<details class="account-create"><summary class="btn small">Créer un compte</summary><form class="sheet">${input('Nom','name')}${input('E-mail','email','','email',254)}${input('Mot de passe initial','password','','password',128)}
  <label>Rôle<select name="role"><option value="client">Client</option><option value="admin">Administrateur</option></select></label>${alertBox}<button class="btn small">Créer</button></form></details>
  ${alertBox}<div class="table-surface">${tableScrollStart}<table class="data-table"><thead><tr><th scope="col">Nom / E-mail</th><th scope="col">Rôle</th><th scope="col">État</th><th scope="col">Action</th></tr></thead><tbody>${accounts.map(a=>`<tr><td><strong>${esc(a.name)}</strong><small>${esc(a.email)}</small></td><td>${a.role==='admin'?'Administrateur':'Client'}</td><td><span class="status status-${a.enabled?'live':'draft'}">${a.enabled?'Actif':'Désactivé'}</span></td><td>${a.id!==actor.id?`<button class="chip" data-account="${a.id}">${a.enabled?'Désactiver':'Réactiver'}</button>`:'Votre compte'}</td></tr>`).join('')}</tbody></table></div></div>`
  submit(content.querySelector('form'),async fields=>{await pApi('accountCreate',fields);await dashboard(actor,'accounts')})
  content.querySelectorAll('[data-account]').forEach(button=>button.onclick=async()=>{
   button.disabled=true
   try{await pApi('accountStatus',{id:button.dataset.account});await dashboard(actor,'accounts')}
   catch(error){content.querySelector(':scope > [role=alert]').textContent=error.message;button.disabled=false}
  })
 }
 if(tab==='mail'){
  const messages=await pApi('mail')
  const states={queued:'En attente',sent:'Envoyé',failed:'Échec',sending:'En cours'}
  content.innerHTML=`<p class="mail-intro">Suivez les envois automatiques des commandes, des réponses et du livre d’or. Relancez les envois en attente si nécessaire.</p>${alertBox}<div class="table-surface">${messages.length?`${tableScrollStart}<table class="data-table"><thead><tr><th scope="col">Message</th><th scope="col">État</th><th scope="col">Action</th></tr></thead><tbody>${messages.map(m=>`<tr><td><details><summary>${esc(m.subject)}</summary><p>${esc(m.body)}</p></details><small>${esc(m.recipient)}</small></td><td><span class="status status-${m.status==='sent'?'live':m.status==='failed'?'changes':'review'}">${states[m.status]||esc(m.status)}</span></td><td>${['queued','failed'].includes(m.status)?`<button class="chip" data-send="${m.id}">Envoyer</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:'<div class="table-empty"><strong>Aucun e-mail pour le moment</strong><p>Les notifications de commande apparaîtront ici.</p></div>'}</div>`
  content.querySelectorAll('[data-send]').forEach(button=>button.onclick=async()=>{
   button.disabled=true
   try{await pApi('send',{id:button.dataset.send});await dashboard(actor,'mail')}
   catch(error){content.querySelector('[role=alert]').textContent=error.message;button.disabled=false}
  })
 }
}
const input=(label,name,value='',type='text',max=100)=>`<label>${label}<input type="${type}" name="${name}" value="${esc(value)}" maxlength="${max}" required></label>`
const area=(label,name,value,max)=>`<label>${label}<textarea name="${name}" maxlength="${max}" dir="auto">${esc(value)}</textarea></label>`
const options=(map,selected)=>Object.entries(map).map(([k,v])=>`<option value="${esc(k)}" ${k===selected?'selected':''}>${esc(v)}</option>`).join('')
function scheduleFields(name,value=''){
 const [day='',time='']=value.split('T')
 const slots=Array.from({length:48},(_,i)=>String(Math.floor(i/2)).padStart(2,'0')+':'+(i%2?'30':'00'))
 const old=time&&!slots.includes(time)?`<option value="${esc(time)}" selected>${esc(time)} · heure actuelle</option>`:''
 return `<div class="schedule-fields"><label>Date en Algérie<input name="${name}Day" type="date" required value="${esc(day)}"></label><label>Heure<select name="${name}Time" required><option value="">Choisir</option>${old}${slots.map(slot=>`<option ${slot===time?'selected':''}>${slot}</option>`).join('')}</select></label></div>`
}
function scheduledDate(fields,name){
 const day=fields[name+'Day'].value,time=fields[name+'Time'].value
 return day&&time?day+'T'+time:''
}
function editor(actor,item){
 const validated=item&&(item.validated||['live','ready'].includes(item.status))
 const d=item?.details||{...exampleCard(theme),type:occasion,names:'',date:'',place:'',host:'',ceremonies:[],texts:suggestions(occasion)}
 let portrait=d.portrait||''
 const original=suggestions(modelSpecs[d.theme].type)
 let gallery=[...(d.gallery||[])]
 const textLabels={fr:'Français',ar:'العربية',en:'English'}
 workspacePage(item?'Modifier l’invitation':'Créer une invitation',`<div class="studio-edit composer"><form class="sheet">
 <div class="edit-block"><h2>Votre occasion</h2><p class="sample-help">Les champs vides reprennent les exemples du visuel dans l’aperçu. Indiquez vos propres noms, date et adresse avant d’enregistrer.</p>
 <label class="event-selector">Catégorie<select id="category">${options(occasionGroups.map(g=>g.caption),String(modelSpecs[d.theme].family))}</select></label>
 <label>Titre de l’occasion sur la carte<input name="type" required dir="auto" maxlength="60" value="${esc(d.type)}"><small>Modifiez cet intitulé librement. Votre modèle reste le même.</small></label>
 <input type="hidden" name="theme" value="${esc(d.theme)}">
 <div id="editor-models" class="editor-models" role="group" aria-label="Choisir le visuel"></div>
 ${input('Prénoms ou titre en français','names',d.names)}${scheduleFields('date',d.date)}${input('Lieu et adresse','place',d.place,'text',200)}
 </div>
 <div class="edit-block"><h2>Vos mots</h2>
 <label>Langue à l’ouverture<select name="lang">${options(textLabels,d.lang)}</select></label>
 <label class="arabic-names">Prénoms ou titre en arabe
 <input name="namesAr" pattern="[^A-Za-zÀ-ž]*" title="Utilisez les caractères arabes pour cette version." lang="ar" dir="rtl" maxlength="180" value="${esc(validated?(d.namesAr||''):(d.namesAr||arabicName(d.names)))}">
 <small>Vérifiez l’écriture proposée ou saisissez votre propre version.</small></label>
 <button type="button" class="text-action" id="auto-ar">Reprendre la transcription proposée</button>
 <div class="language-tabs">${languages.map(key=>`<button type="button" data-copy="${key}">${textLabels[key]}</button>`).join('')}</div>
 ${languages.map(key=>`<label class="copy-panel" data-panel="${key}"><span>Message · ${textLabels[key]}</span><textarea name="text_${key}" maxlength="700" lang="${key}" dir="${key==='ar'?'rtl':'ltr'}">${esc(d.texts?.[key]||(d.lang===key&&d.message)||(validated?'':original[key]))}</textarea></label>`).join('')}
 <button type="button" class="text-action" id="reset-copy">Rétablir le texte proposé</button>
 ${area('Programme · une étape par ligne','program',d.program,1200)}
 </div>
 <div class="edit-block"><h2>La cérémonie</h2>
 <div class="feature-choices">${Object.entries(guestFeatures).map(([key,name])=>`<label><input type="checkbox" name="opt_${key}" ${d.features?.[key]===false?'':'checked'}>${name}</label>`).join('')}</div>
 <label>Familles ou hôtes (facultatif)<input name="host" maxlength="150" value="${esc(d.host)}" dir="auto"></label>
 ${area('Message de clôture (facultatif)','note',d.note,600)}
 <label>Téléphone à afficher aux invités (facultatif)<input name="contact" type="tel" maxlength="25" value="${esc(d.contact)}"></label>
 <div id="ceremonies"></div><button type="button" class="chip" id="extra-date">Ajouter une cérémonie</button>
 </div>
 <div class="edit-block"><h2>L’ouverture</h2>
 <input type="hidden" name="animation" value="${esc(normalMotion(d.animation))}">
 <div class="effects" role="group" aria-label="Animation d’ouverture">${Object.entries(motionNames).map(([key,name])=>`<button type="button" data-motion-choice="${key}">${name}</button>`).join('')}</div>
 <label class="checkbox"><input type="checkbox" name="chime" ${d.chime?'checked':''}> Jouer un carillon à l’ouverture</label>
 <label>Photo ou illustration principale <small>Facultatif. Elle apparaît dans l’invitation ouverte.</small><input type="file" id="portrait" accept="image/jpeg,image/png,image/webp"></label>
 <label class="checkbox" id="portrait-option"><input type="checkbox" name="onCover" ${d.onCover?'checked':''}> Afficher aussi la photo en médaillon sur la couverture</label>
 <button class="chip" type="button" id="clear-picture">Rétablir l’illustration du thème</button>
 <label>Photos supplémentaires <small>Facultatif. Jusqu’à 4 photos en bas de l’invitation.</small><input type="file" id="photos" accept="image/jpeg,image/png,image/webp" multiple></label><div id="photo-list"></div>
 ${actor.phone||item?.phone?'':`<label>Téléphone mobile <small>À renseigner une fois pour votre compte.</small><input type="tel" name="phone" required maxlength="25" autocomplete="tel"></label>`}
 </div>
 <div class="save-bar">${alertBox}<button class="btn" type="submit">Enregistrer</button><button class="chip" type="button" id="preview-full">Voir l’aperçu</button></div>
 </form><div class="editor-device"><article id="editor-preview" aria-label="Aperçu de l’invitation"></article></div></div>`,actor)
 const form=$('.composer form')

 const fields=form.elements
 function addCeremony(c={}){
  const block=document.createElement('fieldset')
  block.innerHTML='<legend>Autre rendez-vous</legend>'+input('Intitulé','eventTitle',c.title)+scheduleFields('event',c.date)+input('Adresse','eventPlace',c.place,'text',200)+'<button class="chip" type="button">Retirer</button>'
  $('#ceremonies').append(block)
  $('#extra-date').disabled=$('#ceremonies').childElementCount>=4
  block.querySelector('button').onclick=()=>{block.remove();$('#extra-date').disabled=false;repaint()}
 }
 for(const c of d.ceremonies||[])addCeremony(c)
 $('#extra-date').onclick=()=>{addCeremony();$('#ceremonies fieldset:last-child input').focus()}
 let autoAr=!d.namesAr||d.namesAr===arabicName(d.names)
 fields.names.oninput=()=>{if(autoAr)fields.namesAr.value=arabicName(fields.names.value)}
 fields.namesAr.oninput=()=>{autoAr=false}
 $('#auto-ar').onclick=()=>{autoAr=true;fields.names.oninput();repaint()}
 let activeLang=d.lang
 const current=()=>{
  const value=data(form)
  const texts=Object.fromEntries(languages.map(l=>[l,value['text_'+l]]))
  const ceremonies=Array.from(form.querySelectorAll('fieldset'),block=>{
   const fields=Object.fromEntries([...block.querySelectorAll('[name]')].map(field=>[field.name,field]))
   return {title:fields.eventTitle.value,date:scheduledDate(fields,'event'),place:fields.eventPlace.value}
  })
  return {...value,date:scheduledDate(fields,'date'),features:Object.fromEntries(Object.keys(guestFeatures).map(k=>[k,fields["opt_"+k].checked])),texts,portrait,onCover:!!portrait&&fields.onCover.checked,gallery,ceremonies,message:texts[value.lang],chime:fields.chime.checked}
 }
 function repaint(){
  const value=current()
  const sample=exampleCard(value.theme)
  const display={...value,names:value.names||sample.names,place:value.place||sample.place,date:value.date||sample.date,lang:activeLang}
  const preview=$('#editor-preview')
  const scroll=preview.scrollTop
  const open=!!preview.querySelector('.story')&&preview.dataset.theme===value.theme
  preview.dataset.theme=value.theme
  renderInvite(preview,display,null,open)
  if(open)preview.scrollTop=scroll
  else preview.querySelectorAll('.inscription>*').forEach(el=>el.getAnimations().forEach(a=>a.finish()))
  const selected=$('.image-check')
  if(selected)selected.innerHTML=portrait?'<img alt="Image principale" src="'+esc(portrait)+'">':'<span>Illustration · '+esc(themes[value.theme])+'</span>'
  $('#clear-picture').hidden=!portrait
  $('#portrait-option').hidden=!portrait
  $('#photo-list').innerHTML=gallery.map((src,i)=>`<button type="button" data-photo="${i}" aria-label="Retirer la photo ${i+1}"><img src="${esc(src)}" alt="">×</button>`).join('')
  $('#photo-list').querySelectorAll('button').forEach(b=>b.onclick=()=>{gallery.splice(Number(b.dataset.photo),1);$('#photos').closest('label').querySelector('.file-drop-status').textContent='';repaint()})
  form.querySelectorAll('[data-motion-choice]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.motionChoice===value.animation))
 }
 function switchLanguage(key){
  activeLang=key
  form.querySelectorAll('[data-panel]').forEach(panel=>panel.hidden=panel.dataset.panel!==key)
  form.querySelectorAll('[data-copy]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.copy===key))
  repaint()
 }
 form.querySelectorAll('[data-copy]').forEach(button=>button.onclick=()=>switchLanguage(button.dataset.copy))
 fields.lang.onchange=()=>switchLanguage(fields.lang.value)
 $('#reset-copy').onclick=()=>{
  const field=fields['text_'+activeLang]
  const suggested=suggestions(modelSpecs[fields.theme.value].type)[activeLang]
  if(!field.value.trim()||field.value===suggested||confirm('Remplacer le message dans cette langue ?')){
   field.value=suggested
   repaint()
  }
 }
 const category=$('#category')
 function selectModel(id){
  const before=exampleCard(fields.theme.value),after=exampleCard(id)
  fields.theme.value=id
  if(!fields.type.value.trim()||fields.type.value===before.type)fields.type.value=after.type
  for(const key of languages){
   const field=fields['text_'+key]
   if(field.value===before.texts[key])field.value=after.texts[key]
  }
  if(fields.program.value===before.program)fields.program.value=after.program
  repaint()
 }
 function related(){
  const ids=catalogueIds.filter(k=>modelSpecs[k].family===Number(category.value))
  const grid=$('#editor-models')
  grid.querySelectorAll('.mini-paper').forEach(node=>scaleCards.unobserve(node))
  grid.innerHTML=ids.map(id=>`<button type="button" data-editor-model="${id}" aria-pressed="${id===fields.theme.value}">${modelPrint(id)}<span>${themes[id]}</span></button>`).join('')
  watchCards(grid)
  grid.querySelectorAll('button').forEach(button=>button.onclick=()=>{
   selectModel(button.dataset.editorModel)
   grid.querySelectorAll('button').forEach(other=>other.setAttribute('aria-pressed',other===button))
  })
 }
 if(!validated){
  category.onchange=()=>{selectModel(occasionGroups[category.value].model);related()}
  related()
 }
 switchLanguage(d.lang)
 form.oninput=repaint
 $('#clear-picture').onclick=()=>{portrait='';$('#portrait').closest('label').querySelector('.file-drop-status').textContent='';repaint()}
 $('#portrait').onchange=$('#photos').onchange=async event=>{
  const primary=event.target.id==='portrait'
  const files=[...event.target.files]
  const save=form.querySelector('[type=submit]')
  save.disabled=true
  try{
   const limit=primary?1:4-gallery.length
   if(files.length>limit)throw Error(primary?'Choisissez une seule photo.':limit?'Vous pouvez encore ajouter '+limit+' photo(s).':'La galerie contient déjà 4 photos.')
   const images=[]
   for(const file of files){
    if(file.size>12000000)throw Error('Choisissez des photos de moins de 12 Mo')
    const bitmap=await createImageBitmap(file)
    const scale=Math.min(1,900/Math.max(bitmap.width,bitmap.height))
    const canvas=document.createElement('canvas')
    canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale)
    canvas.getContext('2d',{alpha:false}).drawImage(bitmap,0,0,canvas.width,canvas.height)
    bitmap.close()
    let photo=canvas.toDataURL('image/jpeg',.78)
    for(const q of [.65,.5,.35])if(photo.length>350000)photo=canvas.toDataURL('image/jpeg',q)
    if(photo.length>350000)throw Error('Photo trop lourde, choisissez une autre image')
    images.push(photo)
   }
   if(primary)portrait=images[0]||portrait;else gallery.push(...images)
   repaint()
  }catch(e){event.target.closest('.file-drop').querySelector('.file-drop-status').textContent=e.message}
  finally{save.disabled=false;event.target.value=''}
 }
 $('#preview-full').onclick=()=>{
  const v=current(),sample=exampleCard(v.theme)
  openPreview({...v,lang:activeLang,names:v.names||sample.names,date:v.date||sample.date,place:v.place||sample.place})
 }
 setupJourney(form,item,current,repaint,validated)
 submit(form,async value=>{
  if(!value['text_'+value.lang].trim()){
   
   switchLanguage(value.lang)
   fields['text_'+value.lang].closest('details').open=true
   fields['text_'+value.lang].focus()
   throw Error('Complétez le message dans la langue à l’ouverture.')
  }
  const result=await pApi('save',{id:item?.id,phone:value.phone,details:current()})
  sessionStorage.removeItem('invitation-intent')
  if(location.hash==='#projet/'+result.id)await render();else location.hash='projet/'+result.id
 })
 repaint()
}
function shareLink(e,guest){return base+'?i='+(e.token||e.id)+(guest?'&g='+guest:'')}
function sharedActions(link){return `<a class="chip" href="${esc(link)}" target="_blank" rel="noopener">Ouvrir</a> <a class="chip" href="${esc(link)}" data-share-link>Partager</a>`}
function activityTotals(e){
 const yes=e.responses.filter(r=>r.attending)
 return [e.views,yes.reduce((n,r)=>n+r.seats,0),e.guests.filter(g=>g.attending===null).length,e.responses.length-yes.length,e.wishes.length+e.responses.filter(r=>r.message).length]
}
function showProject(actor,e,tab='summary'){
 const admin=actor.role==='admin',live=e.status==='live',item=e.details
 const paid=e.status==='payment'
 const cta=(action,label)=>`<button class="btn small" data-action="${action}" type="submit">${label}</button>`
 const phases=['Création','Commande','Publication']
 const currentPhase={draft:0,review:1,changes:0,approved:1,payment:1,ready:2,live:2}[e.status]
 const timeline=`<ol class="order-timeline" aria-label="Progression de la commande">${phases.map((label,index)=>`<li class="${index<currentPhase?'done':''}" ${index===currentPhase?'aria-current="step"':''}>${label}</li>`).join('')}</ol>`
 const mine=e.account===actor.id
 let bill=e.bill
 let workflow=''
 if(!e.account&&admin){
  workflow='<p>Invitation historique sans compte. Le lien initial reste inchangé.</p>'+cta(live?'unpublish':'activateLegacy',live?'Suspendre le lien':'Activer après vérification du règlement')
 }else if(paid){
  workflow=admin?cta('confirm','Valider et publier · '+money(bill.total))+area('Motif en cas de refus','note','',500)+cta('retry','Signaler un paiement à revoir'):
   (bill.total?paymentForm(e,true)+cta('receipt',e.payment?.proof?'Remplacer le justificatif':'Envoyer le justificatif'):'<p>Commande gratuite en attente de validation.</p>')
 }else if(e.status==='ready'||live){
  const link=shareLink(e)
  workflow=`<label>${live?'Votre lien public':'Lien réservé · actif dès la publication'}<input readonly value="${esc(link)}"></label>`+
   (live?sharedActions(link)+cta('unpublish','Suspendre le lien'):mine?cta('publish','Publier mon invitation'):'<p>Le client peut maintenant publier sa carte.</p>')
 }else if(mine){
  workflow=(e.locked?'':'<div class="redeem"><label>Code promo<input name="code" maxlength="32" autocomplete="off"></label><button type="button" class="chip" id="apply-code">Appliquer</button></div><p id="discount" role="status"></p>')+'<p>Une carte pour cet événement, tous vos invités inclus.</p>'+paymentForm(e)+'<details class="payment-reference optional-fields"><summary>Ajouter une référence de virement</summary><label>Référence<input name="reference" maxlength="160"></label></details>'+cta('order','Commander · '+money(e.bill.total))
 }
 workspacePage(esc(item.names),`<div class="row project-actions">${statusesView(e.status)}<div><button class="chip" id="project-preview">Aperçu invité</button> ${admin||['draft','changes','live','ready','approved','review'].includes(e.status)?'<button class="chip" id="edit-project">Modifier</button>':''}</div></div>
 <div class="studio-tabs">${Object.entries({summary:'Commande',guests:'Invités et partage',rsvp:'Confirmations',messages:'Messages'}).map(([k,v])=>`<button class="chip ${tab===k?'chosen':''}" aria-pressed="${tab===k}" data-project-tab="${k}">${v}</button>`).join('')}</div><div id="project-content"></div>`,actor)
 document.querySelectorAll('[data-project-tab]').forEach(button=>button.onclick=async()=>{
  const tabName=button.dataset.projectTab
  if(['guests','rsvp','messages'].includes(tabName)){
   const url=location.href
   try{
    const latest=await pApi('project',{id:e.id})
    if(location.href===url&&button.isConnected)showProject(actor,latest,tabName)
   }catch(err){if(button.isConnected)$('#project-content').textContent=err.message}
  }else showProject(actor,e,tabName)
 })
 $('#project-preview').onclick=()=>openPreview(item)
 if($('#edit-project'))$('#edit-project').onclick=()=>{editor(actor,e);scrollTo(0,0)}
 const content=$('#project-content')
 content.addEventListener('click',async event=>{
  const link=event.target.closest('[data-share-link]')
  if(!link)return
  event.preventDefault()
  try{
   if(navigator.share)await navigator.share({url:link.href})
   else {await navigator.clipboard.writeText(link.href);link.textContent='Lien copié'}
  }catch(error){if(error.name!=='AbortError')link.closest('div')?.querySelector('input[readonly]')?.select()}
 })
 const metricLabels=['Ouvertures','Personnes attendues','Liens sans réponse','Refus','Messages']
 content.insertAdjacentHTML('beforebegin',`<section class="project-activity" aria-label="Activité de l’invitation"><div class="guest-totals">${activityTotals(e).map((n,i)=>`<span><b>${n}</b> ${metricLabels[i]}</span>`).join('')}</div></section>`)
 if(tab==='summary'){
  content.innerHTML=`${timeline}${paid&&!admin?`<div class="payment-wait" role="status"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14"/><path d="m9 16 5 5 9-10" pathLength="1"/></svg><div><strong>En attente de validation</strong><p>Votre commande est enregistrée. Vous pouvez ajouter un justificatif plus tard.</p></div></div>`:''}<div class="sheet"><h2>Commande · <span id="due">${money(bill.total)}</span></h2>${e.usedCredit?'<p>Règlement par crédit · 1 crédit utilisé</p>':e.locked&&bill.original>bill.total?`<p>${bill.code?'Code '+esc(bill.code):'Remise fidélité'} · Économie de ${money(bill.original-bill.total)}</p>`:''}<p>${esc(item.type)} · ${esc(item.place)}</p>${admin?`<p>${esc(e.email)} · ${esc(e.phone)}</p>`:''}${e.note?`<p>${esc(e.note)}</p>`:''}${e.reference?`<p>Référence du règlement · ${esc(e.reference)}</p>`:''}
  ${paid&&e.payment&&bill.total?receiptInfo(e):''}${workflow?'<form>'+alertBox+workflow+'</form>':''}</div>`
  const canCancel=(e.account||admin)&&e.locked&&!e.validated&&['payment','approved','review','changes'].includes(e.status)
  const canDelete=admin&&e.account&&e.validated
  const canSpend=mine&&!e.locked&&!e.validated&&actor.credits>0&&bill.total>0
  if(canCancel||canDelete||canSpend){
   const label=canSpend?'Publier avec 1 crédit':canDelete?'Supprimer et rendre 1 crédit':'Annuler la commande'
   const info=canSpend?creditLabel(actor.credits)+' · Publication immédiate sans paiement.':canDelete?'Le lien, les réponses et les photos seront supprimés. Le client récupérera un crédit.':!e.account?'Cette commande sans compte et sa carte seront supprimées définitivement. Aucun crédit ne sera émis.':'La carte restera dans les brouillons. Un virement déjà effectué ne sera pas remboursé automatiquement.'
   const block=document.createElement('section')
   block.className='order-choice'
   block.innerHTML=`<p>${info}</p><button type="button" class="${canSpend?'btn small':'chip'}">${label}</button><span role="alert"></span>`
   if(canSpend)content.querySelector('.sheet form').before(block)
   else content.append(block)
   const button=block.querySelector('button')
   button.onclick=async()=>{
    if(!confirm(label+' ?\n\n'+item.names+'\n'+info))return
    button.disabled=true
    try{
     if(canSpend)await pApi('transition',{id:e.id,action:'order',useCredit:true,total:0})
     else await pApi(canDelete?'deleteInvitation':'cancelOrder',{id:e.id})
     if(canDelete)location.hash='admin/invitations'
     else if(canCancel)location.hash=admin?'admin/orders':'espace'
     else await render()
    }catch(err){block.querySelector('[role=alert]').textContent=err.message;button.disabled=false}
   }
  }
  wirePayment(content,e)
  if(!live&&e.status!=='ready'&&mine&&!admin){
   $('.studio-tabs').hidden=true
   if(tab==='summary'&&e.status!=='payment')content.scrollIntoView({block:'start'})
  }
  if(paid&&!admin){
   async function watch(){
    if(!content.isConnected)return
    if(!document.hidden){
     try{
      const state=await pApi('orderState',{id:e.id})
      if(content.isConnected&&state.status!==e.status){await render();return}
     }catch{}
    }
    setTimeout(watch,12000)
   }
   setTimeout(watch,12000)
  }
  const form=content.querySelector('form')
  if($('#apply-code')){
   const code=form.elements.code,order=form.querySelector('[data-action=order]')
   function display(next){
    bill=next
    const pay=form.querySelector('.pay-box');if(pay)pay.hidden=!bill.total
    if(canSpend)content.querySelector('.order-choice').hidden=!bill.total
    const reference=form.querySelector(".payment-reference");if(reference)reference.hidden=!bill.total
    $('#discount').textContent=bill.original>bill.total?(bill.code?'Code '+bill.code:'Remise fidélité')+' · Économie de '+money(bill.original-bill.total):''
    $('#due').textContent=money(bill.total)
    order.textContent=bill.total===0?'Publier gratuitement':'Commander · '+money(bill.total)
   }
   display(e.bill)
   code.oninput=()=>{display(e.bill);order.disabled=!!code.value.trim()}
   code.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();$('#apply-code').click()}}
   $('#apply-code').onclick=async()=>{
    const value=code.value
    try{
     const result=await pApi('quote',{id:e.id,code:value})
     if(value===code.value){display(result);order.disabled=false;form.querySelector('[role=alert]').textContent=''}
    }catch(err){form.querySelector('[role=alert]').textContent=err.message}
   }
  }
  if(form)submit(form,async(fields,button)=>{
   if(button.dataset.action==='activateLegacy'&&!confirm('Confirmer la réception de '+money(bill.total)+' ?'))return
   if(button.dataset.action==='unpublish'&&!confirm('Suspendre les liens déjà envoyés ?'))return
   const proof=bill.total?await readDocument(form.querySelector('#proof')):''
   if(button.dataset.action==='receipt'){
    if(!proof)throw Error('Sélectionnez le justificatif à envoyer.')
    await pApi('receipt',{id:e.id,proof})
   }else await pApi('transition',{...fields,proof,total:bill.total,id:e.id,action:button.dataset.action})
   await render()
   if(button.dataset.action==='receipt')$('#project-content').scrollIntoView({block:'start'})
  })
 }
 if(tab==='guests'){
  content.innerHTML=`<div class="sheet"><h2>Liens des invités</h2>${live?'<p>Lien commun</p><input aria-label="Lien commun" readonly value="'+esc(shareLink(e))+'">'+sharedActions(shareLink(e)):'<p>Les liens deviendront utilisables à la publication.</p>'}
  <form>${input('Nom de l’invité','name')}${alertBox}<button class="btn small">Créer un lien nominatif</button></form>
  ${e.guests.map(g=>`<div class="record"><div>${esc(g.name)} <small>${g.attending===null?'En attente':g.attending?'Présent':'Absent'}</small>${live?`<input aria-label="Lien de ${esc(g.name)}" readonly value="${esc(shareLink(e,g.id))}">`:''}</div><div>${live?sharedActions(shareLink(e,g.id)):''}</div></div>`).join('')}</div>`
  submit(content.querySelector('form'),async fields=>{await pApi('guestLink',{...fields,id:e.id});showProject(actor,await pApi('project',{id:e.id}),tab)})
 }
 const refreshButton=admin?'<button class="chip" id="reload-project">Actualiser</button>':''
 if(tab==='rsvp'){
  content.innerHTML=`<div class="studio-tabs">${refreshButton}</div>
  ${responseList(e.responses)}`
 }
 if(tab==='messages'){
  content.innerHTML=refreshButton+ ([...e.wishes,...e.responses.filter(r=>r.message)].sort((a,b)=>b.updated.localeCompare(a.updated)).map(r=>`<div class="record message"><strong>${esc(r.name)}</strong><p>${esc(r.message)}</p></div>`).join('')||'<p class="empty">Le livre d’or est vide.</p>')
 }
 if(tab==='rsvp'&&e.responses.length){
  const download=document.createElement('button')
  download.className='chip'
  download.textContent='Exporter en CSV'
  download.onclick=()=>{
   const cell=value=>'"'+String(value).replace(/^(?=\s*[=+@-])/,"'").replaceAll('"','""')+'"'
   const lines=[['Invité','Présence','Places','Message'],...e.responses.map(r=>[r.name,r.attending?'Oui':'Non',r.seats,r.message])]
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob(['\ufeff'+lines.map(row=>row.map(cell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
   link.download='invites.csv'
   link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  }
  content.querySelector('.studio-tabs').append(download)
 }
 if(!admin&&live){
  const counters=document.querySelectorAll('.project-activity b')
  async function syncActivity(){
   if(!content.isConnected)return
   if(!document.hidden){
    try{
     const data=await pApi('activity',{id:e.id})
     if(!content.isConnected)return
     const changed=JSON.stringify(data.responses)!==JSON.stringify(e.responses)||JSON.stringify(data.wishes)!==JSON.stringify(e.wishes)
     Object.assign(e,data)
     if(changed&&['rsvp','messages'].includes(tab)){
      showProject(actor,e,tab)
      return
     }
     activityTotals(e).forEach((value,i)=>{counters[i].textContent=value})
    }catch{}
   }
   setTimeout(syncActivity,30000)
  }
  setTimeout(syncActivity,30000)
 }
 if($('#reload-project'))$('#reload-project').onclick=async()=>showProject(actor,await pApi('project',{id:e.id}),tab)
}
const guestText={
 fr:{open:'Ouvrir l’invitation',date:'Ajouter au calendrier',program:'Déroulement',photos:'Galerie',heading:'Serez-vous là ?',name:'Nom et prénom',seats:'Nombre de personnes',message:'Un mot pour les hôtes (facultatif)',yes:'Je viens',no:'Je décline',thanks:'Votre réponse a été enregistrée.',remaining:'Avant la fête',units:['j','h','min'],welcome:'Invitation pour',map:'Voir sur la carte'},
 ar:{open:'فتح الدعوة',date:'إضافة إلى التقويم',program:'برنامج الحفل',photos:'الصور',heading:'هل ستحضرون؟',name:'الاسم الكامل',seats:'عدد الأشخاص',message:'رسالة للمضيفين (اختيارية)',yes:'سأحضر',no:'أعتذر',thanks:'تم تسجيل ردكم.',remaining:'الوقت المتبقي',units:['يوم','ساعة','دقيقة'],welcome:'دعوة إلى',map:'عرض الخريطة'},
 en:{open:'Open the invitation',date:'Add to calendar',program:'Schedule',photos:'Photo gallery',heading:'Will you join us?',name:'Full name',seats:'Number of guests',message:'A note for the hosts (optional)',yes:'I’ll attend',no:'I can’t attend',thanks:'Your response has been saved.',remaining:'Until the celebration',units:['d','h','min'],welcome:'Invitation for',map:'Open map'}
}
const motionNames={lift:'Envol',fireworks:'Feu d’artifice',curtain:'Rideau',envelope:'Battants',fade:'Brume',iris:'Rosace'}
const sceneWords={
 fr:['Vous êtes invités','Le rendez-vous','Revoir l’ouverture','Découvrir la suite'],
 ar:['أنتم مدعوون','الموعد والمكان','إعادة العرض','المزيد'],
 en:['You’re invited','When and where','Replay opening','Discover more']
}
const printedWords={
 'Batna':['باتنة','Batna'],'Oran':['وهران','Oran'],'Casbah d’Alger':['قصبة الجزائر','Casbah of Algiers'],
 'Crémaillère':['دعوة إلى بيتنا الجديد','Housewarming'],'Concert':['حفل موسيقي','Concert'],
 'Hydra, Alger':['حيدرة، الجزائر العاصمة','Hydra, Algiers'],'Palais de la Culture, Alger':['قصر الثقافة، الجزائر العاصمة','Palace of Culture, Algiers'],
 ...Object.fromEntries(Object.entries(newOccasions).map(([k,a])=>[k,a.slice(3)])),
 'Le Jardin des Oliviers, Alger':['حديقة الزيتون، الجزائر العاصمة','Olive Garden, Algiers'],'Maison des fêtes, Oran':['قاعة الأفراح، وهران','Reception hall, Oran'],'Maison familiale, Tlemcen':['بيت العائلة، تلمسان','Family home, Tlemcen'],'Maison familiale, Alger':['بيت العائلة، الجزائر العاصمة','Family home, Algiers'],'Dar Benali, Constantine':['دار بن علي، قسنطينة','Dar Benali, Constantine'],'Maison familiale, Blida':['بيت العائلة، البليدة','Family home, Blida'],'Palais des congrès, Alger':['قصر المؤتمرات، الجزائر العاصمة','Conference centre, Algiers'],'Dar El Bahdja, Alger':['دار البهجة، الجزائر العاصمة','Dar El Bahdja, Algiers'],'Tamanrasset':['تمنراست','Tamanrasset'],'Constantine':['قسنطينة','Constantine'],'Tizi Ouzou':['تيزي وزو','Tizi Ouzou'],'Jijel':['جيجل','Jijel'],'Chréa':['الشريعة','Chréa'],'Lac Agoulmime, Djurdjura':['بحيرة أغولميم، جرجرة','Agoulmime Lake, Djurdjura'],
 'Accueil et goûter':['استقبال ووجبة خفيفة','Welcome and snacks'],'Photos de famille':['صور عائلية','Family photos'],'Rupture du jeûne':['الإفطار','Breaking the fast'],'Veillée de ramadan':['سهرة رمضانية','Ramadan gathering'],'Prières et chants':['صلاة على النبي ومدائح','Prayers and songs'],'Thé et douceurs':['شاي وحلويات','Tea and sweets'],'Dîner de Yennayer':['عشاء ينّاير','Yennayer dinner'],'Veillée en famille':['سهرة عائلية','Family evening'],'Accueil des pèlerins':['استقبال الحجّاج','Welcoming the pilgrims'],'Repas en famille':['وجبة عائلية','Family meal'],'Dîner anniversaire':['عشاء الذكرى','Anniversary dinner'],

 'Anniversaire de carrière':['ذكرى مهنية','Career anniversary'],'Invité d’honneur':['ضيف الشرف','Guest of honour'],'Gala d’entreprise':['حفل المؤسسة','Corporate gala'],'Départ à la retraite':['حفل التقاعد','Retirement'],'Inauguration':['افتتاح','Grand opening'],'Remise de prix':['توزيع الجوائز','Awards ceremony'],'Vacances en famille':['عطلة عائلية','Family holiday'],
 'Accueil des invités':['استقبال الضيوف','Welcome'],'Allocution et hommage':['كلمة وتكريم','Speech and tribute'],'Réception':['حفل استقبال','Reception'],'Arrivée et installation':['الوصول والاستقرار','Arrival'],'Promenade en famille':['نزهة عائلية','Family walk'],'Dîner partagé':['عشاء جماعي','Dinner together'],
 'Mariage':['زفاف','Wedding'],'Fiançailles':['خطوبة','Engagement'],'Fatiha':['الفاتحة','Fatiha'],
 'Anniversaire':['عيد ميلاد','Birthday'],'Anniversaire d’enfant':['عيد ميلاد','Birthday party'],'Diplôme':['تخرّج','Graduation'],'Réussite':['نجاح','Celebrating success'],
 'Retour de Omra':['عودة من العمرة','Home from Umrah'],'Retour du Hajj':['عودة من الحج','Home from Hajj'],'Khatm du Coran':['ختم القرآن','Quran completion'],'Iftar':['إفطار','Iftar'],'Aïd':['العيد','Eid'],
 'Naissance et aqiqa':['ولادة وعقيقة','Birth and Aqiqah'],'Sbou3':['السبوع','Baby celebration'],'Circoncision':['ختان','Circumcision'],
 'Réunion de famille':['لقاء عائلي','Family gathering'],'Dîner officiel':['عشاء رسمي','Formal dinner'],'Hommage':['تكريم','Tribute'],'Pendaison de crémaillère':['بيت جديد','Housewarming'],'Autre événement':['دعوة','Invitation'],'Henné':['ليلة الحناء','Henna night'],
 'Soirée du henné':['ليلة الحناء','Henna night'],'Les familles Benali et Rahmani':['عائلتا بن علي ورحماني','The Benali and Rahmani families'],
 'Merci de partager ce jour avec nous. Votre présence nous fera très plaisir.':['شكراً لمشاركتنا هذا اليوم. حضوركم يسعدنا كثيراً.','Thank you for sharing this day with us. We look forward to seeing you.'],
 'Nous avons hâte de vous retrouver, de rire ensemble et de garder de cette soirée mille souvenirs.':['نتطلع للقائكم لنضحك سوياً ونصنع أجمل الذكريات.','We can’t wait to laugh, celebrate and make memories together.'],
 '19 h · Accueil des familles':['19:00 · استقبال العائلات','7 pm · Welcome'],
 '20 h · Entrée des mariés':['20:00 · دخول العروسين','8 pm · Entrance of the newlyweds'],
 '21 h · Dîner et musique':['21:00 · العشاء والموسيقى','9 pm · Dinner and music'],
 'Accueil des proches':['استقبال الأحبة','Welcome'],
 'Remise du diplôme et photos':['تسليم الشهادة والتصوير','Diploma ceremony and photos'],
 'Buffet de fête':['بوفيه الاحتفال','Reception'],
 '19 h · Accueil des invités':['19:00 · استقبال الضيوف','7 pm · Welcome'],
 '20 h · Photos et gâteau':['20:00 · الصور والكعكة','8 pm · Photos and cake'],
 '19 h · Accueil des proches':['19:00 · استقبال الأحبة','7 pm · Welcome'],
 '20 h · Repas en famille':['20:00 · وجبة عائلية','8 pm · Family dinner']
}
function printText(value,lang){
 if(lang==='fr'&&value==='Retour de Omra')return 'Retour d’Omra'
 return esc(lang==='fr'||!Object.hasOwn(printedWords,value)?value:printedWords[value][lang==='ar'?0:1])
}
function invitationFront(d,lang){
 return coutureFront(lang==='ar'?arabicCard(d):d,lang)
}
const storyWords={
 fr:['Merci','Livre d’or','Laissez un souvenir, une anecdote ou vos vœux aux hôtes. Ce mot privé est facultatif et indépendant de votre réponse.','Envoyer mes vœux','Merci pour votre petit mot !','Appeler les hôtes','Partager','Votre présence nous fera très plaisir.','jours','heures','min','sec','Le jour est arrivé','Aperçu · Les réponses ne sont pas envoyées.','Mettre les animations en pause','Relancer les animations'],
 ar:['كلمة منا','دفتر التهاني','اتركوا ذكرى أو تهنئة خاصة لأصحاب الدعوة. هذه الرسالة اختيارية ومستقلة عن تأكيد الحضور.','إرسال التهاني','شكرًا لكلماتكم الطيبة','اتصل بالمضيف','مشاركة عبر ','حضوركم يسعدنا.','يوم','ساعة','دقيقة','ثانية','حان الموعد','معاينة فقط، لن يتم إرسال الردود.','إيقاف الحركة','تشغيل الحركة'],
 en:['A note from us','Guest book','Leave a memory or your best wishes. This optional note is private to the hosts and separate from your RSVP.','Send wishes','Thank you for your wishes!','Call the hosts','Share','We’d love to have you with us.','days','hours','min','sec','The day is here','Preview only. Responses are not sent.','Pause motion','Resume motion']
}
function countdown(ms,lang){
 const w=storyWords[lang]
 if(ms<=0)return w[12]
 const s=Math.floor(ms/1000)
 return [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map((n,i)=>`<span><b>${String(n).padStart(2,'0')}</b>${w[8+i]}</span>`).join('')
}
function atmosphere(theme,type){
 const mode=theme==='noces'?'stars':type==='Mariage'?'petals':['plage','rivage'].includes(theme)?'sea':['refuge','chalet'].includes(theme)?'snow':['bivouac','camping','foyer'].includes(theme)?'fireflies':['Anniversaire','Anniversaire d’enfant','Réussite','Diplôme'].includes(type)?'party':'stars'
 const boat='<svg class="sail" viewBox="0 0 60 50" aria-hidden="true"><path d="M3 36h54l-9 10H15Z M27 3V33H5Z M31 10V33H50Z" fill="currentColor"/></svg>'
 return `<div class="ambience ${mode}" aria-hidden="true">${mode==='sea'?boat:'<i></i>'.repeat(mode==='stars'?22:14)}</div>`
}
function invitationContent(d,lang){
 const local=regionalStyles.includes(d.theme)
 const trim=local?regionalTrim(d.theme):''
 const heading=local?trim+'<div class="occasion-name">'+printText(d.type,lang)+'</div>'+weddingNames(d.names,lang):'<div class="diamond" aria-hidden="true">✦</div>' 
 if(['Nous avons hâte de vous retrouver, de rire ensemble et de garder de cette soirée mille souvenirs.','Merci de partager ce jour avec nous. Votre présence nous fera très plaisir.'].includes(d.note))d={...d,note:''}
 const t=guestText[lang],w=storyWords[lang]
 const available=languages.filter(key=>key===d.lang||d.texts?.[key])
 const media=(d.gallery||[]).map((src,index)=>`<button type="button" data-gallery="${index}" aria-label="${t.photos} ${index+1}"><img src="${esc(src)}" alt="" loading="lazy"></button>`).join('')
 const events=[{title:d.type,date:d.date,place:d.place,main:true},...(d.ceremonies||[]).filter(c=>c.date)].sort((a,b)=>(a.date||'').localeCompare(b.date||''))
 const agenda=events.map((event,i)=>{
  const date=event.date?new Date(event.date+'+01:00'):null
  const format=options=>date?.toLocaleString(lang,{...options,timeZone:'Africa/Algiers'})||''
  return `<div class="event-stop"><h4>${printText(event.title,lang)}</h4>
  ${date?`<time><b>${format({day:'numeric'})}</b>${format({month:'long',year:'numeric'})}<br>${format({weekday:'long',hour:'2-digit',minute:'2-digit'})}</time>`:''}
  <p>${printText(event.place,lang)}</p>
  <a class="map-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.place)}">${icon('pin')} ${t.map}</a>
  ${date?`<button type="button" data-calendar="${i}">${t.date}</button>`:''}</div>`
 }).join('')
 return `<div class="invite-body story palette-${d.theme}${photoModels.includes(d.theme)?' photographic':''}" lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}">
 ${available.length>1?`<div class="lang-switch" dir="ltr" role="group" aria-label="Language / Langue / اللغة">${available.map(key=>`<button class="chip" type="button" data-lang="${key}" aria-pressed="${key===lang}">${({fr:'Français',ar:'العربية',en:'English'})[key]}</button>`).join('')}</div>`:''}
 ${d.portrait?`<img class="portrait-photo" src="${esc(d.portrait)}" alt="">`:`<div class="photo story-image ${d.theme}" aria-hidden="true"></div>`}
 <div class="dedication">${heading}
 ${d.guest?`<p>${t.welcome} <strong>${esc(d.guest)}</strong></p>`:''}
 ${d.host?`<p class="hosts" dir="auto">${printText(d.host,lang)}</p>`:''}
 ${(d.texts?.[lang]||d.message||'').split(/\n\s*\n/).map(txt=>`<p class="letter-text">${esc(txt)}</p>`).join('<div class="diamond">✧</div>')}
 ${local?'':` <div class="ornate" aria-hidden="true">${printMark(d.theme)}</div><div class="occasion-name">${printText(d.type,lang)}</div><h2 tabindex="-1">${esc(d.names)}</h2>`}
 <button type="button" data-next aria-label="${sceneWords[lang][3]}">↓</button></div>
 <section class="rendezvous" tabindex="-1">${trim||'<div class="diamond">✦</div>'}<h3>${sceneWords[lang][1]}</h3>${agenda}</section>
 ${d.date?`<div class="countdown" data-countdown="${esc(d.date)}" aria-label="${t.remaining}">${countdown(Date.parse(d.date+'+01:00')-Date.now(),lang)}</div>`:''}
 ${d.program?`<section class="invite-section agenda"><h3>${t.program}</h3><ol>${d.program.split('\n').filter(x=>x.trim()).map(x=>{
  const line=printText(x,lang)
  const parts=local&&line.match(/^(\d{1,2}(?:\s*h(?:\s*\d{2})?|:\d{2}|\s*[ap]m))\s*(?:·|–|-)?\s+(.+)$/i)
  return parts?'<li class="timed"><bdi>'+parts[1]+'</bdi><span>'+parts[2]+'</span></li>':'<li>'+line+'</li>'
 }).join('')}</ol></section>`:''}
 ${media?`<section class="invite-section"><h3>${t.photos}</h3><div class="gallery">${media}</div></section>`:''}
 ${d.note?.trim()?`<section class="personal"><p dir="auto">${printText(d.note,lang)}</p></section>`:''}
 </div>`
}
function wireCalendars(root,d){
 const events=[{...d,main:true},...(d.ceremonies||[]).filter(c=>c.date)].sort((a,b)=>(a.date||'').localeCompare(b.date||''))
 root.querySelectorAll('[data-calendar]').forEach(button=>button.onclick=()=>{
  const event=events[Number(button.dataset.calendar)]
  saveCalendar({...event,names:event.main?d.names:event.title,uid:event.main?'main':event.date})
 })
}
function scatter(stage,theme){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const canvas=document.createElement('canvas')
 canvas.className='flakes'
 canvas.setAttribute('aria-hidden','true')
 stage.append(canvas)
 const w=canvas.width=stage.clientWidth*2,h=canvas.height=stage.clientHeight*2
 const ctx=canvas.getContext('2d'),style=getComputedStyle(stage)
 const colors=theme==='fete'?['#e26171','#5ac5ba','#9557ba','#eab02c']:['--bud','--leaf','--foil'].map(key=>style.getPropertyValue(key))
 const glints=!stage.querySelector('.ambience.petals')
 const pieces=Array.from({length:42},(_,i)=>({x:Math.random()*w,phase:i*2.4,speed:.55+Math.random()*.65}))
 const start=performance.now()
 function frame(now){
  const t=(now-start)/3300
  if(t>=1||!canvas.isConnected){canvas.remove();return}
  ctx.clearRect(0,0,w,h)
  pieces.forEach(({x,phase,speed},i)=>{
   ctx.save()
   ctx.translate(x+55*Math.sin(phase+t*7),h*(t*speed-.2+.2*Math.sin(phase)))
   ctx.rotate(phase+t*8)
   ctx.globalAlpha=Math.min(.75,3*(1-t))
   ctx.fillStyle=colors[i%colors.length]
   if(theme==='fete')ctx.fillRect(-5,-10,10,20)
   else if(glints){ctx.fillRect(-8,-1,16,2);ctx.fillRect(-1,-8,2,16)}
   else{ctx.beginPath();ctx.ellipse(0,0,11,2+4*Math.abs(Math.sin(phase+t*12)),0,0,2*Math.PI);ctx.fill()}
   ctx.restore()
  })
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
function playChime(){
 if(!window.AudioContext)return
 const audio=new AudioContext()
 for(const [i,f] of [523.25,659.25,783.99].entries()){
  const oscillator=audio.createOscillator(), volume=audio.createGain(),start=audio.currentTime+i*.12
  oscillator.frequency.value=f
  volume.gain.setValueAtTime(.09,start)
  volume.gain.exponentialRampToValueAtTime(.001,start+.55)
  oscillator.connect(volume).connect(audio.destination)
  oscillator.start(start);oscillator.stop(start+.55)
 }
 setTimeout(()=>audio.close(),1000)
}
async function saveCalendar(d){
 const date=Date.parse(d.date+'+01:00')
 if(!Number.isFinite(date))return
 const stamp=value=>new Date(value).toISOString().replace(/[-:]|\.\d{3}/g,'')
 const clean=value=>String(value).replaceAll('\\','\\\\').replaceAll(';','\\;').replaceAll(',','\\,').replace(/\r?\n/g,'\\n').replaceAll('\r','')
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ITsup//3ardaLink//FR','BEGIN:VEVENT',
  'UID:'+clean(new URLSearchParams(location.search).get('i')||crypto.randomUUID())+'-'+clean(d.uid||'main')+'@3ardalink',
  'DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(date),'SUMMARY:'+clean(d.names),'LOCATION:'+clean(d.place),'END:VEVENT','END:VCALENDAR']
 const file=new File([lines.join('\r\n')+'\r\n'],'invitation.ics',{type:'text/calendar'})
 if(navigator.canShare?.({files:[file]})){
  try{await navigator.share({files:[file]});return}catch(error){if(error.name==='AbortError')return}
 }
 const url=URL.createObjectURL(file)
 const anchor=document.createElement('a');anchor.href=url;anchor.download='invitation.ics';anchor.click()
 setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function celebration(stage,effect){
 const canvas=document.createElement('canvas')
 canvas.className='flakes'
 canvas.setAttribute('aria-hidden','true')
 stage.append(canvas)
 const ctx=canvas.getContext('2d')
 const w=canvas.width=stage.clientWidth*2,h=canvas.height=stage.clientHeight*2
 const colors=['#fff0a1','#f2963e','#f56791','#80dfc8','#c692f4','#ffd5d8']
 const start=performance.now()
 const showers=effect==='fireworks'
 const particles=Array.from({length:showers?320:150},(_,i)=>{
  const group=i%5,angle=Math.random()*Math.PI*2
  const speed=w*(.13+Math.random()*.41)
  return {delay:showers ? .16+group*.32 : Math.random()*.85,x:showers?[.5,.16,.88,.3,.76][group]*w:Math.random()*w,
   y:showers?[.48,.22,.3,.63,.72][group]*h:-30,
   dx:showers?Math.cos(angle)*speed:w*(Math.random()-.5)*.23,
   dy:showers?Math.sin(angle)*speed:h*(.4+Math.random()*.35),color:colors[i%colors.length],spin:Math.random()*7}
 })
 function frame(now){
  const time=(now-start)/1000
  if(time>3.6||!canvas.isConnected){canvas.remove();return}
  ctx.clearRect(0,0,w,h)
  for(const p of particles){
   const age=time-p.delay
   if(age<0||age>2.3)continue
   const travel=showers?1-Math.exp(-2.7*age):age
   const x=p.x+p.dx*travel,y=p.y+p.dy*travel+age*age*h*.12
   ctx.save()
   ctx.translate(x,y)
   ctx.rotate(p.spin+age*6)
   ctx.globalAlpha=Math.max(0,1-age/(showers?1.52:2.3))
   ctx.fillStyle=p.color
   if(showers){
    ctx.fillRect(-11,-2,22,4)
    ctx.fillRect(-2,-11,4,22)
    ctx.fillStyle='#fff'
    ctx.fillRect(-3,-3,6,6)
   }else ctx.fillRect(-7,-13,14,26*Math.cos(age*8+p.spin))
   ctx.restore()
  }
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
function grandOpening(layer,front,effect,motions){
 if(effect==='fireworks'){
  layer.append(front)
  motions.push(front.animate([{transform:'scale(1)'},{transform:'scale(.78) rotate(-6deg)',offset:.34},{transform:'scale(2.25) rotate(7deg)',opacity:0}],{duration:1250,easing:'ease-in-out',fill:'both'}))
  return
 }
}
function rosette(radius){
 const points=Array.from({length:96},(_,i)=>{
  const angle=Math.PI*i/48
  const length=radius*(.88+.12*Math.cos(12*angle))
  return (50+length*Math.cos(angle))+'% '+(50+length*Math.sin(angle))+'%'
 })
 return 'polygon(evenodd,0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,'+points.join(',')+','+points[0]+',0% 0%)'
}
function normalMotion(effect){return ['ribbons','cascade'].includes(effect)?'curtain':Object.hasOwn(motionNames,effect)?effect:'lift'}
function renderInvite(container,d,respond,alreadyOpen=false){
 d={...d,animation:normalMotion(d.animation)}
 const defaultLang=d.lang||'fr'
 let lang=defaultLang,opened=alreadyOpen||!Object.hasOwn(motionNames,d.animation), photo=null
 let counted=false
 function countOpen(){
  if(respond&&!counted){counted=true;respond({},'open').catch(()=>{})}
 }
 if(opened)countOpen()
 let wishFields={name:d.guest||'',message:''},wished=false,paused=false
 const originalCard=d
 let responseFields={name:d.guest||'',seats:'1',message:''},confirmed=false
 function draw(){
  const d=lang==='ar'?arabicCard(originalCard):originalCard
  if(respond)document.title=d.names+' · 3ardaLink'
  const t=guestText[lang]
  for(const fields of [responseFields,wishFields]){
   if(originalCard.guest&&[originalCard.guest,arabicName(originalCard.guest)].includes(fields.name))fields.name=d.guest
  }
  container.lang=lang
  container.dataset.family=modelSpecs[d.theme]?.family??''
  container.className='stage palette-'+d.theme
  container.innerHTML=opened?invitationContent(d,lang):invitationFront(d,lang)
  container.scrollTop=0
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  container.insertAdjacentHTML('beforeend',atmosphere(d.theme,d.type))
  const ambient=container.querySelector('.ambience')
  ambient.querySelectorAll('i').forEach((node,index)=>{
   // La zone de lecture reste dégagée pendant l’ouverture.
   const edge=index%2===0 ? 3 : 87
   node.style.left=(opened ? 4+Math.random()*90 : edge+Math.random()*8)+'%'
   const stars=ambient.classList.contains('stars')||ambient.classList.contains('fireflies')
   if(stars)node.style.top=Math.random()*94+'cqh'
   node.style.animationDuration=(stars?1.4+Math.random()*4:7+Math.random()*8)+'s'
   node.style.animationDelay=(-Math.random()*15)+'s'
  })
  if(!reduced){
   const pause=document.createElement('button')
   pause.className='still'
   const updateMotion=()=>{
    ambient.classList.toggle('paused',paused)
    pause.setAttribute('aria-label',sceneWords[lang]&&storyWords[lang][paused?15:14])
    pause.setAttribute('aria-pressed',paused)
    pause.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12M16 6v12"/></svg>'
   }
   pause.onclick=()=>{paused=!paused;updateMotion()}
   updateMotion()
   ambient.append(pause)
   ambient.removeAttribute('aria-hidden')
  }
  const open=container.querySelector('[data-open]')
  if(open)open.onclick=()=>{
   if(opened)return
   opened=true
   countOpen()
   if(d.chime)try{playChime()}catch{}
   const front=container.firstElementChild
   const originalScroll=container.scrollTop
   draw()
   const story=container.firstElementChild
   story.querySelector('h2').focus({preventScroll:true})
   if(reduced||paused)return
   const timing={duration:d.animation==='iris'?900:1150,easing:'cubic-bezier(.45,0,.15,1)',fill:'both'}
   const layer=document.createElement('div')
   layer.className='opening-layer'
   layer.inert=true
   container.append(layer)
   const motions=[]
   if(d.animation==='fireworks')grandOpening(layer,front,d.animation,motions)
   else if(d.animation==='curtain')openCurtain(front,layer,motions)
   else if(d.animation==='envelope'){
    for(const side of ['left','right']){
     const half=document.createElement('div')
     half.className='door '+side
     half.append(front.cloneNode(true))
     layer.append(half)
     motions.push(half.animate([{transform:'rotateY(0)'},{transform:'rotateY('+(side==='left'?-105:105)+'deg)'}],timing))
    }
   }else{
    layer.append(front)
    const frames=d.animation==='lift'?[{transform:'translateY(0)'},{transform:'translateY(-8%) rotate(-2deg)',offset:.34,boxShadow:'0 12px 32px #0004'},{transform:'translateY(-115%) rotate(-6deg)'}]:d.animation==='iris'?[{clipPath:rosette(0)},{clipPath:rosette(50),offset:.58},{clipPath:rosette(100)}]:[{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(16px)'}]
    motions.push(front.animate(frames,timing))
   }
   if(originalScroll)layer.scrollTop=originalScroll
   story.querySelector('.dedication').animate([{opacity:.15,transform:'translateY(32px)'},{opacity:1,transform:'none'}],{...timing,delay:280})
   Promise.allSettled(motions.map(a=>a.finished)).then(()=>layer.remove())
   if(d.animation==='fireworks')celebration(container,d.animation)
   else scatter(container,d.theme)
  }
  if(!opened&&open&&d.animation==='curtain')curtainControls(container,open,reduced,lang)
  if(!opened)return
  const story=container.querySelector('.story')
  story.querySelector('[data-next]').onclick=()=>{
   const section=story.querySelector('.rendezvous')
   section.focus({preventScroll:true})
   container.scrollTo({top:section.offsetTop,behavior:reduced?'instant':'smooth'})
  }
  if(d.animation!=='none'){
   const replay=document.createElement('button')
   replay.className='replay'
   replay.textContent='↻ '+sceneWords[lang][2]
   replay.onclick=()=>{opened=false;draw();container.querySelector('[data-open]').focus({preventScroll:true})}
   container.insertBefore(replay,ambient)
  }
  container.querySelectorAll('[data-lang]').forEach(button=>button.onclick=()=>{
   lang=button.dataset.lang
   draw();container.querySelector('[aria-pressed=true]').focus()
  })
  wireCalendars(container,d)
  container.querySelectorAll('[data-gallery]').forEach(button=>button.onclick=()=>{
   if(photo){photo.remove();photo=null}
   photo=document.createElement('div')
   photo.className='photo-full'
   photo.innerHTML=`<button type="button" aria-label="×">×</button><img alt="" src="${esc(d.gallery[Number(button.dataset.gallery)])}">`
   photo.querySelector('button').onclick=()=>{photo.remove();photo=null;button.focus()}
   photo.onkeydown=event=>{if(event.key==='Escape'){event.stopPropagation();photo.querySelector('button').click()}}
   container.append(photo)
   photo.querySelector('button').focus()
  })
  const wrapper=container.querySelector('.invite-body')
  const w=storyWords[lang]
  const example=!respond
  const notice=example?`<p class="preview-note">${w[13]}</p>`:''
  wrapper.insertAdjacentHTML('beforeend',`
  <div class="guest-interactions">
   ${notice}
   ${confirmed?`<p class="empty" role="status">${t.thanks}</p>`:`<form class="sheet guest-form"><h3>${t.heading}</h3>${input(t.name,'name',responseFields.name)}
    <label>${t.seats}<input type="number" name="seats" min="1" max="20" value="${esc(responseFields.seats)}" required></label>
    ${alertBox}<div class="row"><button class="btn small" value="1">${t.yes}</button><button class="btn secondary small" value="0">${t.no}</button></div></form>`}
   <div class="diamond">✦</div>
   ${wished?`<p class="wish-status" role="status">${w[4]}</p>`:`<form class="sheet wish-form"><h3>${w[1]}</h3><p>${w[2]}</p>${input(t.name,'name',wishFields.name)}
    <label>${w[1]}<textarea name="message" required maxlength="700" dir="auto">${esc(wishFields.message)}</textarea></label>${alertBox}<button class="btn small">${w[3]}</button></form>`}
  </div>
  <footer class="signature"><div class="diamond">✦</div><h2>${esc(d.names)}</h2><p>${w[7]}</p>
  ${d.contact?`<a href="tel:${esc(d.contact.replace(/[^+0-9]/g,''))}">${w[5]}</a>`:''}
  <button class="share-device" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V2m-5 5 5-5 5 5M6 10H3v12h18V10h-3"/></svg>${({fr:'Partager l’invitation',ar:'مشاركة الدعوة',en:'Share invitation'})[lang]}</button>
  <div class="share-result" role="status"></div>
  <small><a class="brand-sign" href="https://itsup-dz.com/3ardaLink/">3ardaLink</a></small></footer>`)
  const features=d.features||{}
  for(const [k,selector] of Object.entries({rsvp:'.guest-form',book:'.wish-form',map:'.map-link',calendar:'[data-calendar]',countdown:'.countdown'})){
   if(features[k]===false)wrapper.querySelectorAll(selector).forEach(node=>node.remove())
  }
  if(features.rsvp===false||features.book===false)wrapper.querySelector('.guest-interactions .diamond')?.remove()
  if(features.rsvp===false&&features.book===false)wrapper.querySelector('.guest-interactions')?.remove()
  wrapper.querySelector('.share-device').onclick=async()=>{
   const result=wrapper.querySelector('.share-result')
   if(example){result.textContent=({fr:'Le partage sera disponible après publication.',ar:'المشاركة متاحة بعد النشر.',en:'Sharing is available after publication.'})[lang];return}
   const url=base+'?i='+encodeURIComponent(new URLSearchParams(location.search).get('i'))
   try{if(navigator.share){await navigator.share({title:d.names,url});return}}catch(err){if(err.name==='AbortError')return}
   try{await navigator.clipboard.writeText(url);result.textContent=({fr:'Lien copié',ar:'تم نسخ الرابط',en:'Link copied'})[lang]}
   catch{result.innerHTML='<input readonly aria-label="URL">';result.firstChild.value=url;result.firstChild.select()}
  }
  for(const form of wrapper.querySelectorAll('form')){
   const book=form.classList.contains('wish-form')
   if(d.guest)form.elements.name.readOnly=true
   if(!book)form.querySelector('[value="0"]').formNoValidate=true
   form.oninput=()=>{if(book)wishFields=data(form);else responseFields=data(form)}
   submit(form,async(fields,button)=>{
    if(!fields.name.trim()){form.elements.name.focus();form.querySelector('[role=alert]').textContent=t.name;return}
    if(example){form.querySelector('[role=alert]').textContent=w[13];return}
    if(book){
     await respond(fields,'wish')
     wished=true
    }else{
     await respond({...fields,seats:button.value==='0'?1:Number(fields.seats),attending:Number(button.value)},'respond')
     confirmed=true
    }
    draw()
    container.querySelector(book?'.wish-status':'.guest-interactions .empty').scrollIntoView({block:'center'})
   })
  }

 }
 draw()
}
function openPreview(d,modelId){
 const article=$('dialog article')
 const demo={...d,names:d.names||'Votre invitation'}
 demo.animation=normalMotion(demo.animation)
 const picker=Object.hasOwn(motionNames,demo.animation)
 article.innerHTML=`<div class="motion-tools">${picker?Object.entries(motionNames).map(([key,name])=>`<button type="button" data-effect="${key}">${name}</button>`).join(''):''}</div><div class="handset"><div class="preview-stage"></div></div>`
 const previewStage=article.querySelector('.preview-stage')
 const paint=()=>{
  article.querySelectorAll('[data-effect]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.effect===demo.animation))
  renderInvite(previewStage,demo,null)
 }
 article.querySelectorAll('[data-effect]').forEach(btn=>btn.onclick=()=>{
  demo.lang=previewStage.lang||demo.lang;demo.animation=btn.dataset.effect
  if(modelId)selectedMotion=demo.animation
  const input=main.querySelector('.composer [name=animation]')
  if(input){input.value=demo.animation;input.dispatchEvent(new Event("input",{bubbles:true}))}
  paint()
  previewStage.querySelector('[data-open]')?.click()
 })
 if(modelId){
  const ids=collectionFilter==='dz'?heritage:catalogueIds.filter(id=>modelSpecs[id].family===modelSpecs[modelId].family&&(collectionFilter!=='photo'||photoModels.includes(id)))
  const idx=ids.indexOf(modelId)
  article.insertAdjacentHTML('beforeend',`<div class="dialog-action"><button class="flip" data-turn="-1" aria-label="Précédente">‹</button><strong>${themes[modelId]}</strong><button type="button" class="btn small" data-select-model="${modelId}">Choisir</button><button class="flip" data-turn="1" aria-label="Suivante">›</button></div>`)
  article.querySelectorAll('[data-turn]').forEach(button=>{
   button.hidden=ids.length<2
   button.onclick=()=>{
    const next=ids[(idx+Number(button.dataset.turn)+ids.length)%ids.length]
    if(location.hash.startsWith('#demo/'))history.replaceState(null,'','#demo/'+next+(previewStage.lang==='fr'?'':'/'+previewStage.lang))
    openPreview({...exampleCard(next),lang:previewStage.lang},next)
    article.querySelector('[data-turn="'+button.dataset.turn+'"]').focus()
   }
  })
 }
 dialog.onkeydown=event=>{
  if(modelId&&['ArrowRight','ArrowLeft'].includes(event.key)&&!event.target.closest('input,textarea,select')){
   event.preventDefault()
   article.querySelector('[data-turn="'+(event.key==='ArrowRight'?1:-1)+'"]')?.click()
  }
 }
 if(!dialog.open)dialog.showModal()
 paint()
}
async function publicInvite(id){
 const guestId=new URLSearchParams(location.search).get('g')
 const d=await pApi('public',{id,guest:guestId})
 if(!d.animation)d.animation='envelope'
 document.title=(d.lang==='ar'?arabicCard(d):d).names+' · 3ardaLink'
 main.innerHTML='<article class="only" id="invitation"></article>'
 renderInvite($('#invitation'),d,(values,route)=>pApi(route,{...values,id,guest:guestId}))
}
setInterval(()=>{
 document.querySelectorAll('[data-countdown]').forEach(node=>{
  const language=node.closest('[lang]').lang
  node.innerHTML=countdown(Date.parse(node.dataset.countdown+'+01:00')-Date.now(),language)
 })
},1000)
function showDemo(){
 const id=location.hash.split('/')[1]||'rose'
 if(!catalogueIds.includes(id)){location.replace('#catalogue');return}
 selectedMotion=['nuit','noces','minaret'].includes(id)?'iris':id==='cadeau'?'fireworks':'envelope'
 if(collectionFilter!=='all'){collectionFilter='all';showCatalog()}
 const language=location.hash.split('/')[2]
 openPreview({...exampleCard(id),lang:languages.includes(language)?language:'fr'},id)
}
onhashchange=render
render()

function responseList(answers,withEvent=false){
 const count=answers.filter(answer=>answer.attending).length
 const fmt=new Intl.DateTimeFormat('fr-DZ',{dateStyle:'medium',timeStyle:'short',timeZone:'Africa/Algiers'})
 return `<div class="answer-totals"><span><b>${count}</b> Confirmations</span><span><b>${answers.length-count}</b> Refus</span></div>
 ${answers.length?`<ul class="answer-list">${answers.map(answer=>{
  const stamp=Date.parse(answer.updated.replace(' ','T')+'Z')
  const date=Number.isFinite(stamp)?fmt.format(stamp):''
  return `<li>${withEvent?`<a href="#projet/${esc(answer.id)}">${esc(answer.title)}</a> · `:''}${esc(answer.name)} ${answer.attending?'sera présent'+(answer.seats>1?' ('+answer.seats+' places)':''):'ne pourra pas venir'}${date?' — Réponse le '+esc(date):''}</li>`
 }).join('')}</ul>`:'<p class="empty">Aucune réponse pour le moment.</p>'}`
}
const creditLabel=n=>n+' crédit'+(n>1?'s disponibles':' disponible')
async function clientSpace(actor,tab){
 const tabs=clientTabs
 if(!Object.hasOwn(tabs,tab))tab='home'
 const projects=['home','cards'].includes(tab)?await pApi('dashboard'):[]
 const total=key=>projects.reduce((sum,e)=>sum+Number(e[key]),0)
 const stats=[['Ouvertures',total('views')],['Confirmations',total('accepted')],['Mots reçus',total('wishes')],['Cartes publiées',projects.filter(e=>e.status==='live').length]]
 const cards=projects.map(e=>`<article class="client-card">
 <div>${modelPrint(e.details.theme,e.details)}</div>
 <div>${statusesView(e.status)}<h3>${esc(e.details.names)}</h3>
 <p>${esc(e.details.type)} · ${esc(e.details.date.slice(0,10).split('-').reverse().join('/'))}</p>
 <p>${e.views} ouvertures · ${e.accepted} confirmations · ${e.wishes} mots</p>
 </div><div class="controls"><a class="btn small" href="#projet/${e.id}">${['draft','review','approved','changes'].includes(e.status)?'Commander · '+money(e.bill.total):e.status==='ready'?'Publier':e.status==='payment'?'Suivre le règlement':'Gérer'}</a>
 ${e.status!=='payment'?`<button class="chip" data-edit="${e.id}">Modifier</button>`:''}</div></article>`).join('')
 let body=''
 if(tab==='profile')body=`<form class="sheet profile-edit">${input('Nom et prénom','name',actor.name)}<label>Adresse du compte<input readonly value="${esc(actor.email)}"></label><label>Mobile<input type="tel" name="phone" maxlength="25" value="${esc(actor.phone)}"></label>${alertBox}<button class="btn">Enregistrer mon profil</button></form>`
 else if(tab==='answers'){
  const answers=await pApi('answers')
  body=responseList(answers,true)
 }
 else if(tab==='messages'){
  const messages=await pApi('inbox')
  body=`<div class="inbox">${messages.map(m=>`<article><a href="#projet/${m.id}">${esc(m.title)}</a><h3>${esc(m.name)}</h3><p dir="auto">${esc(m.message)}</p><small>${esc(m.updated)} UTC</small></article>`).join('')||'<p>Les mots privés de vos invités apparaîtront ici.</p>'}</div>`
 }else body=`${tab==='home'?`<div class="client-numbers">${stats.map(([title,n])=>`<div><strong>${n}</strong><span>${title}</span></div>`).join('')}</div><p class="sample-help">Les ouvertures incluent les visites répétées. Les aperçus dans l’éditeur sont exclus.</p>`:''}
 <div class="row table-heading">${tab==='home'?'<h2>Mes invitations</h2>':''}<a class="btn" href="#creation">Nouvelle invitation</a></div>
 <div class="client-grid">${cards||'<p>Choisissez une occasion et créez votre première carte. Vous pourrez la modifier avant de commander.</p>'}</div>`
 if(actor.credits&&['home','cards'].includes(tab))body=`<div class="order-choice"><strong>${creditLabel(actor.credits)}</strong><p>Un crédit permet de publier une invitation sans paiement. Choisissez « Publier avec 1 crédit » lors de la commande.</p></div>`+body
 workspacePage(tabs[tab],body,actor)
 if($('.client-grid'))watchCards($('.client-grid'))
 if(tab==='profile')submit($('.profile-edit'),async fields=>{
  await pApi('profile',fields)
  await clientSpace(await pApi('me'),'profile')
  $('.profile-edit [role=alert]').textContent='Profil enregistré'
 })
 main.querySelectorAll('[data-edit]').forEach(b=>b.onclick=async()=>{editor(actor,await pApi('project',{id:b.dataset.edit}));scrollTo(0,0)})
}

async function settingsPage(tab,root,notice=''){
 if(tab!=='pricing')return mailStudio(root)
 const {price,promos,today,loyalty}=await pApi('pricing')
 const reload=msg=>settingsPage(tab,root,msg)
 const state=p=>!p.enabled?'Désactivé':p.expires&&p.expires<today?'Expiré':p.maxUses&&p.uses>=p.maxUses?'Épuisé':p.starts>today?'Programmé':'Actif'
 const date=s=>s.split('-').reverse().join('/')
 root.innerHTML=`<p role="status">${esc(notice)}</p>
 <form id="tariff" class="sheet"><h2>Tarif par événement</h2>
 <p>Une carte couvre tous les invités. Les commandes déjà enregistrées gardent leur montant.</p>
 <div class="price-fields">
 <label>Prix en DA<input name="price" type="number" required min="1" max="1000000" value="${price}"></label>
 <label>Remise fidélité en %<input name="discount" type="number" required min="0" max="100" value="${loyalty.discount}"></label>
 <label>À partir de la commande n°<input name="threshold" type="number" required min="2" max="10000" value="${loyalty.threshold}"></label></div>
 <small>La remise automatique compte les événements déjà validés sur le même compte et la commande en cours. Saisissez 0 % pour la désactiver.</small>
 ${alertBox}<button class="btn small">Enregistrer le tarif</button></form>
 <section class="promo-list"><div class="row"><h2>Codes promo</h2><button class="btn small" id="new-promo">＋ Créer un code promo</button></div>
 <div class="promo-search"><input type="search" aria-label="Rechercher un code" placeholder="Rechercher un code"><select aria-label="État du code"><option value="">Tous les états</option>${['Actif','Programmé','Épuisé','Expiré','Désactivé'].map(k=>'<option>'+k+'</option>').join('')}</select></div>
 <div id="offers"></div></section><dialog id="promo-dialog" aria-labelledby="promo-title"></dialog>`
 giftSettings(root)
 submit($('#tariff'),async f=>{await pApi('priceSave',{price:+f.price,threshold:+f.threshold,discount:+f.discount});await reload('Tarif enregistré')})
 const search=root.querySelector('[type=search]'),filter=root.querySelector('.promo-search select')
 function list(){
  $('#offers').innerHTML=promos.map((p,i)=>{
   const status=state(p)
   if(!p.code.includes(search.value.trim().toUpperCase())||filter.value&&filter.value!==status)return ''
   return `<div class="promo-entry"><div><strong>${esc(p.code)}</strong> <small data-state="${status}">${status}</small>
   <p>−${p.fixed?money(p.fixed):p.percent+' %'} · ${p.starts?'Dès le '+date(p.starts):'Sans date de début'} · ${p.expires?'Fin le '+date(p.expires):'Sans échéance'}</p>
   <p>${p.uses} / ${p.maxUses||'∞'} utilisations${p.onceOnly?' · Une par compte':''}${p.minimum>1?' · Dès la commande n° '+p.minimum:''}${p.stack?' · Cumulable':''}</p></div>
   <div><button class="chip" data-adjust="${i}">Modifier</button> <button class="chip" data-toggle="${i}">${p.enabled?'Désactiver':'Activer'}</button></div></div>`
  }).join('')||'<p class="sheet">'+(promos.length?'Aucun résultat.':'Créez votre premier code pour proposer une réduction.')+'</p>'
 }
 search.oninput=filter.onchange=list
 list()
 $('#offers').onclick=async event=>{
  const b=event.target.closest('button')
  if(!b)return
  if(b.dataset.adjust!==undefined)return edit(promos[b.dataset.adjust])
  b.disabled=true
  try{await pApi('promoToggle',{code:promos[b.dataset.toggle].code});await reload('Statut du code modifié')}
  catch(err){b.disabled=false;root.querySelector('[role=status]').textContent=err.message}
 }
 $('#new-promo').onclick=()=>edit()
 function edit(p={enabled:1,minimum:1,maxUses:0,percent:10}){
  const pop=$('#promo-dialog')
  const check=(name,label)=>`<label class="offer-check"><input type="checkbox" name="${name}" ${p[name]?'checked':''}>${label}</label>`
  pop.innerHTML=`<form id="promo"><div class="row"><h2 id="promo-title">${p.code?'Modifier le code promo':'Créer un code promo'}</h2><button type="button" data-cancel aria-label="Fermer">×</button></div>
  <div class="offer-fields">
   <label>Code<input name="code" required minlength="3" maxlength="32" pattern="[A-Za-z0-9_\\-]{3,32}" placeholder="FETE20" value="${esc(p.code)}" ${p.code?'readonly':'autofocus'}></label>
   <label>Type d’offre<select name="kind"><option value="percent">Pourcentage</option><option value="fixed" ${p.fixed?'selected':''}>Montant fixe en DA</option></select></label>
   <label><span id="offer-label"></span><input name="amount" type="number" min="1" value="${p.fixed||p.percent}" required></label>
   <label>Nombre maximal d’utilisations<input name="maxUses" type="number" min="0" max="1000000" value="${p.maxUses}" required><small>0 = illimité · ${p.uses||0} déjà utilisée(s)</small></label>
   <label>Début facultatif<input name="starts" type="date" value="${esc(p.starts)}"></label>
   <label>Fin incluse, heure d’Alger<input name="expires" type="date" value="${esc(p.expires)}"></label>
   <label>Quantité minimale d’événements<input name="minimum" type="number" min="1" max="10000" value="${p.minimum}" required></label>
   <output id="estimate"></output>
  </div>
  <p id="eligibility"></p>
  ${check('onceOnly','Limiter à une utilisation par compte')}
  ${check('stack','Cumuler avec la remise fidélité')}
  ${check('enabled','Offre active')}
  ${alertBox}<div class="promo-actions"><button type="button" data-cancel class="chip">Annuler</button><button class="btn small">Enregistrer</button></div></form>`
  const f=$('#promo'),n=f.elements
  const preview=()=>{
   const fixed=n.kind.value==='fixed',amt=+n.amount.value
   n.amount.max=fixed?1000000:100
   $('#offer-label').textContent=fixed?'Réduction en DA':'Réduction en %'
   n.expires.min=n.starts.value
   const base=n.stack.checked&&+n.minimum.value>=loyalty.threshold?Math.round(price*(100-loyalty.discount)/100):price
   const result=fixed?Math.max(0,base-amt):Math.round(base*(100-amt)/100)
   $('#estimate').textContent='Au seuil indiqué · '+(n.amount.validity.valid?money(result):'—')
   $('#eligibility').textContent=+n.minimum.value>1?'Le compte doit avoir '+(+n.minimum.value-1)+' événement(s) déjà validé(s).':'Valable dès la première commande.'
  }
  f.oninput=preview
  preview()
  pop.querySelectorAll('[data-cancel]').forEach(b=>b.onclick=()=>pop.close())
  submit(f,async v=>{
   const fixed=v.kind==='fixed'
   await pApi('promoSave',{edit:!!p.code,code:v.code,percent:fixed?0:+v.amount,fixed:fixed?+v.amount:0,
    maxUses:+v.maxUses,minimum:+v.minimum,starts:v.starts,expires:v.expires,stack:n.stack.checked,onceOnly:n.onceOnly.checked,enabled:n.enabled.checked})
   pop.close()
   await reload('Code '+v.code.trim().toUpperCase()+' enregistré.')
  })
  pop.showModal()
 }
}
