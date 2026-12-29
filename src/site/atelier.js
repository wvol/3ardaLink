const dies={
zellige:'M30 2 38 12 50 10 48 22 58 30 48 38 50 50 38 48 30 58 22 48 10 50 12 38 2 30 12 22 10 10 22 12Z M30 12 48 30 30 48 12 30Z M30 21 39 30 30 39 21 30Z',
casbah:'M10 55V27Q10 12 30 4Q50 12 50 27V55ZM15 55V28Q15 17 30 10Q45 17 45 28V55M30 10V55M21 37h4m10 0h4',
gandoura:'M6 8Q30 40 54 8M6 16Q30 48 54 16M30 29Q11 47 30 56Q49 47 30 29ZM30 37 35 45 30 50Z',
kabylie:'M30 3 52 25 30 47 8 25ZM30 12 42 25 30 38 18 25ZM8 25V43M52 25V43M30 47V58M19 37V50M41 37V50',
hoggar:'M1 49Q22 30 40 40L59 50M5 40 22 18 36 36M30 28 39 12 57 38M8 52q25-9 42 1',
cirta:'M2 28H58M8 50V10H12V50M48 50V10H52V50M12 12Q30 40 48 12M20 21V28M30 26V28M40 21V28M12 45Q30 15 48 45',
noces:'M34 30a15 15 0 1 1-30 0 15 15 0 1 1 30 0M56 30a15 15 0 1 1-30 0 15 15 0 1 1 30 0M30 1V12M25 6H35',
iftar:'M40 6A25 25 0 1 0 54 39A22 22 0 0 1 40 6ZM44 14 46 21 53 23 46 25 44 32 42 25 35 23 42 21Z',
pelerin:'M8 17 34 8 53 17V46L30 54 8 45ZM8 17 30 25 53 17M30 25V54M8 23 30 31 53 23M39 32V46H45V30Z',
laureat:'M2 22 30 10 58 22 30 35ZM12 27V40Q30 50 48 40V27M55 24V44M52 48 55 42 58 48',
bougies:'M7 48H53V26H7ZM7 35Q13 43 19 35T31 35T43 35T53 35M19 26V16M30 26V11M41 26V16M17 10 19 6 21 10ZM28 6 30 2 32 6ZM39 10 41 6 43 10Z',
henna:'M30 55Q0 30 30 6Q60 30 30 55ZM30 50Q9 33 6 15Q26 18 30 50Q34 18 54 15Q51 33 30 50Z',
rivage:'M3 40Q12 33 21 40T39 40T57 40M3 49Q12 42 21 49T39 49T57 49M17 32A13 13 0 0 1 43 32M30 2V12M10 12 16 18M50 12 44 18',
bivouac:'M3 49 29 9 57 49ZM29 9 20 49M29 9 40 49M24 3 34 16M35 2 25 15M3 54H57',
refuge:'M30 4V56M7 17 53 43M7 43 53 17M23 9 30 16 37 9M23 51 30 44 37 51M9 26 18 23 16 13M44 47 42 37 51 34',
trophee:'M15 8H45Q45 37 30 38Q15 37 15 8ZM15 14H6Q6 31 21 31M45 14H54Q54 31 39 31M30 38V50M19 50H41V55H19Z',
vip:'M3 13H57V24Q46 30 57 36V47H3V36Q14 30 3 24ZM40 13V47M23 20 26 27 33 28 28 33 30 40 23 36 16 40 18 33 13 28 20 27Z',
galaor:'M3 46H57M8 42V28H17V42M21 42V17H29V42M33 42V9H40V42M44 42V22H53V42M3 53H57',
bebe:'M40 6A25 25 0 1 0 54 39A22 22 0 0 1 40 6ZM43 13 45 20 52 22 45 24 43 31 41 24 34 22 41 20Z',
cigogne:'M30 50C-10 23 17 2 30 19C43 2 70 23 30 50ZM30 40C10 26 23 20 30 28C37 20 50 26 30 40Z',
elephant:'M8 45 3 14 18 27 30 7 42 27 57 14 52 45ZM10 52H50M30 26 35 33 30 40 25 33Z'}
function printMark(id){return dies[id]?'<svg class="die" aria-hidden="true" viewBox="0 0 60 60"><path d="'+dies[id]+'"/></svg>':'✧ ❦ ✧'}
const regionalStyles=['taqbaylit','aures','fergani','wahran','karakou']
function regionalTrim(id){
 const mirror=art=>art+'<g transform="translate(360 0) scale(-1 1)">'+art+'</g>'
 const row=(n,step,start,art)=>Array.from({length:n},(_,i)=>'<g transform="translate('+(start+i*step)+' 0)">'+art+'</g>').join('')
 const star='<path d="M0 -10 3 -6 8 -7 7 -2 11 1 6 4 6 9 0 7 -6 9 -6 4 -11 1 -7 -2 -8 -7 -3 -6Z"/><circle r="4"/>'
 const sprig='<path d="M14 14Q48 45 81 23T153 26M28 23Q49 18 43 12T35 20M60 30Q78 38 88 32T80 28M99 16Q128 3 131 14T122 14M140 21Q135 32 121 31Q128 25 140 21M80 24Q72 10 57 12Q64 23 80 24M45 30Q37 40 28 35Z"/><g transform="translate(99 18)">'+star+'</g>'
 const art={
 taqbaylit:'<path d="M0 4H360M0 25H360" stroke-width="3"/>'+row(12,30,15,'<path d="M-15 15 0 5 15 15 0 25Z" fill="#006661"/><path d="M-9 15 0 8 9 15 0 22Z" fill="#edb541"/><circle cy="15" r="4" fill="#a4211b"/>')+'<path d="M151 4H209L180 38Z" fill="#fff1c8"/><path d="M161 9H199L180 31Z" fill="#ac3021"/><circle cx="180" cy="16" r="5" fill="#f5c642"/><circle cx="180" cy="41" r="4" fill="#05665e"/>',
 aures:mirror('<path d="M0 4Q95 37 158 12M0 9Q102 52 158 14" stroke-dasharray="2 2"/><path d="M0 4Q92 48 158 13"/>')+row(7,47,39,'<circle cy="24" r="4" fill="#bd9273"/><path d="M0 28v6"/>')+'<path d="M153 7H207L180 41Z" fill="#361916"/><path d="M160 11H200L180 35Z"/><circle cx="180" cy="19" r="6" fill="#be5735"/><circle cx="180" cy="42" r="3"/>',
 fergani:mirror(sprig)+'<g transform="translate(180 23) scale(1.8)">'+star+'</g>',
 wahran:row(12,30,15,'<path d="M-15 9C-15 44 15 44 15 9M-15 9Q0 44 15 9M0 36v4"/><circle cy="37" r="2.4" fill="currentColor"/><g transform="translate(0 14) scale(.72)">'+star+'</g>'),
 karakou:row(10,36,18,'<path d="M-18 22 -8 12V4H8V12L18 22 8 32V40H-8V32Z"/><path d="M0 4 18 22 0 40 -18 22Z"/><g transform="translate(0 22)">'+star+'</g>')
 }
 return '<svg class="regional-trim" aria-hidden="true" viewBox="0 0 360 46" fill="none" stroke="currentColor" stroke-width="1.4">'+art[id]+'</svg>'
}
function weddingNames(names,lang){
 const pair=lang==='ar'?[]:names.split(/\s*&\s*/)
 const content=pair.length===2&&pair.every(Boolean)?'<span>'+esc(pair[0])+'</span><em>&amp;</em><span>'+esc(pair[1])+'</span>':esc(names)
 return '<h2 class="pair'+(names.length>23?' extended':'')+'" tabindex="-1">'+content+'</h2>'
}
const fullDates = new Set([
 'rose','arche','sauge','or','wahran','pistache','couffin','perle','nuage','ange','elephant',
 'cigogne','henna','gandoura','velours','jade','bivouac','refuge','laureat','trophee','rentree',
 'diplome','mawlid','kabylie','hoggar','cle','plage','chalet','foyer','camping','citron'
])
function coutureFront(d,lang){
 const id=d.theme
 const date=d.date ? new Date(d.date+'+01:00') : null
 const fmt=options=>date.toLocaleString(lang,{timeZone:'Africa/Algiers',...options})
 let when=''
 if(date){
  when=fullDates.has(id)
   ? '<time class="date-line">'+fmt({day:'numeric',month:'long',year:'numeric'})+'</time>'
   : '<time class="stamps"><span>'+fmt({weekday:'long'})+'</span><strong>'+fmt({day:'numeric'})+'</strong><span>'+fmt({month:'short',year:'numeric'})+'</span></time>'
 }
 const wedding=modelSpecs[id]?.family===0
 const title=wedding ? weddingNames(d.names,lang)
  : '<h2 class="'+(d.names.length>22?'long':'')+'">'+esc(d.names)+'</h2>'
 const portrait=d.onCover&&d.portrait?'<img class="cameo" alt="" src="'+esc(d.portrait)+'">':''
 const guest=d.guest?'<p class="salutation">'+esc(guestText[lang].welcome)+' '+esc(d.guest)+'</p>':''
 return `<div class="front folio f-${id}${wedding?' nuptial':''}" dir="${lang==='ar'?'rtl':'ltr'}" lang="${lang}">
  <div class="inscription">
   ${guest}${portrait}
   <b class="kind">${printText(d.type,lang)}</b>
   ${title}${when}
   <button type="button" data-open>${guestText[lang].open}</button>
  </div>
 </div>`
}

const editions={
 safran:["Soie safran", 0, "Mariage", "Amel & Yanis", "آمال ويانيس"],
 fontaine:["Le patio bleu", 0, "Mariage", "Lyna & Karim", "لينا وكريم"],
 brocart:["Brocart émeraude", 0, "Mariage", "Nadia & Adel", "نادية وعادل"],
 pistache:["À petits pas", 3, "Naissance et aqiqa", "Bienvenue, Anis", "أهلًا بأنيس"],
 couffin:["Le couffin de roseau", 3, "Naissance et aqiqa", "Petite Selma", "سلمى الصغيرة"],
 griotte:["Rouge cerise", 1, "Anniversaire", "Les 25 ans de Lila", "عيد ميلاد ليلى الخامس والعشرون"],
 objectif:["Sur pellicule", 1, "Anniversaire", "Les 30 ans de Sami", "عيد ميلاد سامي الثلاثون"],
 terrasse:["Minuit sur la terrasse", 1, "Anniversaire", "La soirée de Maya", "سهرة مايا"],

 taqbaylit:['Noces kabyles',0,'Mariage','Tiziri & Massinissa','تيزيري وماسينيسا'],
 aures:['Noces chaouies des Aurès',0,'Mariage','Dihya & Aksel','ديهيا وأكسل'],
 fergani:['Les ors de Constantine',0,'Mariage','Inès & Adel','إيناس وعادل'],
 wahran:['Bal à l’Oranaise',0,'Mariage','Nesrine & Amine','نسرين وأمين'],
 karakou:['Mariés de la Casbah',0,'Mariage','Lamia & Nadir','لمياء ونذير'],
 cle:['La clé du patio',7,'Crémaillère','Chez Lina & Samir','دار لينا وسمير'],
 chaabi:['Les cordes de la Casbah',8,'Concert','Nuit de chaâbi','ليلة شعبي'],
 hilal:['Sous le croissant sacré',2,'Retour du Hajj','Hadj Abdelkader','الحاج عبد القادر'],
 maghreb:['À l’heure du maghreb',2,'Iftar','Chez les Belkacem','دار بلقاسم'],
 yennayer:['Les fruits de Yennayer',4,'Yennayer','Aseggas ameggaz','أسقاس أمقاز'],
 mawlid:['Les cierges de Tlemcen',2,'Mawlid','Famille Bensaïd','عائلة بن سعيد'],
 or:['Cinquante printemps',0,'Noces d’or','Leïla & Omar','ليلى وعمر'],
 rentree:['Premier cartable',1,'Première rentrée','Le grand jour de Lina','أول يوم للينا']
}
const newOccasions={
 'Yennayer':['Au pied du Djurdjura, on dit la nouvelle année autour d’un plat que chacun partage. Venez fêter Yennayer avec nous, des premières figues aux dernières histoires de la veillée.','أسقاس أمقاز! نَفتتح ينّاير بما ورثناه عن الجدّات، حفنةٍ من ثمار الأرض ومائدةٍ تتّسع لكلّ الأحبّة.\n\nتعالوا نتقاسم خبز الدار وحكايات الشتاء، ونسأل الله أن يجعل عامنا خصبًا وبيوتنا عامرةً بالمودّة.','Aseggas ameggaz! Celebrate Yennayer with us over a family meal, dried figs and stories passed down through generations.','ينّاير','Amazigh New Year'],
 'Mawlid':['À la lumière des cierges, nos voix se réuniront pour dire notre amour du Prophète ﷺ. Partageons en famille les chants et les douceurs du Mawlid.','اللهمّ صلِّ وسلِّم على سيّدنا محمّد، رحمةِ الله للعالمين.\n\nفي ذكرى مولده الشريف، ندعوكم إلى ليلةٍ تضيئها الشموع وتَندى فيها القلوب بذكر شمائله والصلاة عليه. بكم يطيب المجلس وتحلو اللّمة.','In remembrance of the birth of the Prophet Muhammad ﷺ, join our family for a candlelit evening of prayers, songs and sweets.','المولد النبوي الشريف','Mawlid'],
 'Noces d’or':["Il y a cinquante ans, nous fondions notre foyer. Depuis, la table s’est agrandie et les souvenirs se sont multipliés.\n\nPour nos noces d’or, nous serions heureux de vous réunir à nouveau autour de cette table.","مرّت خمسون سنة على زواجنا، وأجمل ما فيها هذه العائلة التي كبرت معنا. ندعوكم للاحتفال معنا بذكرى زواجنا الخمسين.","Fifty years ago, we made a home together. Since then, our table has grown longer and our memories richer. We would love to gather around that table with you to celebrate our golden anniversary.",'اليوبيل الذهبي لزواجنا','Golden anniversary'],
 'Première rentrée':['Un cartable tout neuf, des crayons bien taillés et mille questions sur l’école. Venez partager en famille le goûter de cette toute première rentrée.','حقيبةٌ صغيرة وأحلامٌ أكبر منها، وقلمٌ ينتظر أن يخطّ أوّل حرف.\n\nندعوكم إلى لقاءٍ عائليّ احتفالًا بأوّل خطوة في درب العلم. شاركونا الفرحة ودعوةً صادقةً بالتوفيق.','A new backpack, sharpened pencils and a thousand questions. Join our family for an afternoon treat to celebrate the very first day of school.','أوّل يوم في المدرسة','First day of school']
}
const arabicExamples={
 chalet:'عائلة بن علي في الشريعة',camping:'ليلة تحت النجوم',plage:'عطلة في بجاية',foyer:'في بيت المنصوري',cadeau:'نور تُتمّ عامها السادس',diplome:'هنيئًا يا آمال',ange:'أهلًا بسامي',minaret:'عمرة مباركة',gala:'يانيس',azur:'ليلى في الثلاثين',lanterne:'إفطار عائلي',nuage:'إلياس الصغير',citron:'في دار عمراني',jade:'مريم',rose:'لينا وياسين',arche:'نور وأمير',sauge:'ياسمين ومهدي',fete:'سلمى في الثامنة',nuit:'أهلًا بالحاجّة عائشة',sable:'الحاج إسماعيل',perle:'مرحبًا بآدم',table:'مائدة عائلة بن علي',velours:'ليلة كنزة',noces:'إيناس وريّان',iftar:'مائدة آل عمراني',pelerin:'الحاج محمد',laureat:'الدكتورة آمال بن علي',bougies:'داليا في الخامسة والعشرين',henna:'ليلة نسرين',rivage:'صيف في جيجل',refuge:'شتاء في الشريعة',bivouac:'ليلة تحت النجوم',trophee:'ثلاثون عامًا من عطاء سمير',vip:'السيّدة عائشة منصوري',galaor:'أمسية الشركاء',zellige:'كنزة وإلياس',casbah:'نور ووسيم',gandoura:'ريم',kabylie:'أسقاس أمقاز',hoggar:'ليالي الهقّار',cirta:'مائدة عائلة منصوري',bebe:'لينا',cigogne:'نيليا',elephant:'سامي'
}
const commonNames={mohamed:'محمد',mohammed:'محمد',muhammad:'محمد',ahmed:'أحمد',amine:'أمين',amina:'أمينة',ali:'علي',yasmine:'ياسمين',yasmina:'ياسمينة',yassine:'ياسين',yacine:'ياسين',lina:'لينا',nour:'نور',meriem:'مريم',meryem:'مريم',mariam:'مريم',kenza:'كنزة',ilyes:'إلياس',ilyas:'إلياس',mehdi:'مهدي',salima:'سليمة',salma:'سلمى',selma:'سلمى',sarah:'سارة',sara:'سارة',amel:'آمال',asma:'أسماء',leila:'ليلى',omar:'عمر',aicha:'عائشة',benali:'بن علي',merabet:'مرابط',ben:'بن',abdelkader:'عبد القادر',abderrahmane:'عبد الرحمن',abdallah:'عبد الله',islam:'إسلام',houssem:'حسام',mounir:'منير',rachid:'رشيد',amir:'أمير',amira:'أميرة',nadia:'نادية',fatima:'فاطمة',zahra:'زهراء',zohra:'زهرة',khaled:'خالد',riad:'رياض',karim:'كريم',farah:'فرح',hajar:'هاجر',hadjer:'هاجر',rayan:'ريان',rayane:'ريان',sami:'سامي',lamia:'لمياء',salim:'سليم',samir:'سمير',ines:'إيناس',walid:'وليد',wassim:'وسيم',hana:'هناء',hicham:'هشام',anissa:'أنيسة',malak:'ملاك',bilal:'بلال',adam:'آدم',brahim:'إبراهيم',bensaid:'بن سعيد',aissa:'عيسى',adel:'عادل',hassan:'حسن',mourad:'مراد',zineb:'زينب',mansouri:'منصوري',famille:'عائلة',familles:'عائلات',chez:'دار',hadj:'الحاج',hadja:'الحاجة',mr:'السيّد',mme:'السيّدة',dr:'الدكتور',mariage:'زفاف',anniversaire:'عيد ميلاد',de:'',et:'و',and:'و'}
const phonemes={ch:'ش',sh:'ش',kh:'خ',gh:'غ',th:'ث',dj:'ج',ou:'و',ph:'ف',a:'ا',b:'ب',c:'ك',d:'د',e:'ي',f:'ف',g:'ڨ',h:'ه',i:'ي',j:'ج',k:'ك',l:'ل',m:'م',n:'ن',o:'و',p:'ب',q:'ق',r:'ر',s:'س',t:'ت',u:'و',v:'ف',w:'و',x:'كس',y:'ي',z:'ز'}
function arabicName(value){
 const name=(value||'').trim()
 const demo=Object.keys(modelSpecs).find(id=>modelSpecs[id].names===name)
 if(demo)return arabicExamples[demo]
 return name.replaceAll('&',' و ').replace(/[a-zÀ-ž]+/gi,word=>{
  const k=word.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  if(Object.hasOwn(commonNames,k))return commonNames[k]
  return k.replace(/(.)\1+/g,'$1').replace(/e$/,'').replace(/ch|sh|kh|gh|th|dj|ou|ph|[a-z]/g,c=>phonemes[c])
 }).replace(/\s+/g,' ').replace(/ و /g,' و').trim()
}
function arabicCard(d){
 return {...d,names:d.namesAr?.trim()||arabicName(d.names),guest:arabicName(d.guest)}
}
const specialProgram={kabylie:'Dîner de Yennayer\nVeillée en famille',cirta:'Rupture du jeûne\nVeillée de ramadan',cle:'',chaabi:'',hilal:'Accueil des pèlerins\nRepas en famille',maghreb:'Rupture du jeûne\nVeillée de ramadan',mawlid:'Prières et chants\nThé et douceurs',or:'Photos de famille\nDîner anniversaire',yennayer:'Dîner de Yennayer\nVeillée en famille',rentree:'Accueil et goûter\nPhotos de famille'}
