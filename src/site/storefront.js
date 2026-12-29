const paths={calendar:'M3 5H21V21H3Z M7 2V8 M17 2V8 M3 11H21 M8 15L11 18 16 13',book:'M12 6Q6 2 2 5V20Q6 17 12 21Q18 17 22 20V5Q18 2 12 6V21',guests:'M9 12A4 4 0 1 0 9 4A4 4 0 1 0 9 12 M2 21Q2 14 9 14Q16 14 16 21 M16 5Q22 9 16 12M18 15Q22 16 22 21',logo:'M2 8L12 1 22 8V21H2Z M2 8L12 15 22 8 M2 21L10 14 M22 21L14 14 M9 8Q9 5 12 7Q16 5 15 9L12 12Z',arrow:'M3 12H21M14 5L21 12 14 19',play:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12 M10 8L16 12 10 16Z',check:'M4 12L10 18 21 6',pin:'M12 22Q4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22 M15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9'}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const start='<a class="btn" href="#creation">Créer mon invitation '+icon('arrow')+'</a>'
const wordmark=`<a class="logo" href="./">${icon('logo')}<span>3ardaLink</span></a>`
const ownership='3ardaLink est une propriété de <a href="https://itsup-dz.com/">ITsup DZ</a>.'
const money=n=>Number(n).toLocaleString('fr-FR').replace(/\s/g,' ')+' DA'
// Les modèles archivés restent lisibles via les liens déjà distribués.
const retiredModels=new Set(['ange','plage','foyer','jade','velours','sable','fete'])
const occasionGroups=[
 {title:'Mariages et fiançailles',img:'wedding',caption:'Mariage',description:'Fiançailles, Fatiha, mariage et noces d’or',model:'rose'},
 {title:'Anniversaires et réussites',img:'birthday',caption:'Anniversaire et diplôme',description:'Première rentrée, anniversaires et diplômes',model:'griotte'},
 {title:'Fêtes et retours de pèlerinage',img:'omra',caption:'Hajj, Omra et fêtes',description:'Omra, Hajj, Iftar, Mawlid',model:'nuit'},
 {title:'Naissances et enfants',img:'baby',caption:'Naissance & aqiqa',description:'Naissance, aqiqa et sbou3',model:'perle'},
 {title:'Réunions et repas',img:'family',caption:'Réunion de famille',description:'Yennayer, repas, vacances et camping',model:'table'},
 {title:'Henné',img:'henna',caption:'Henné',description:'Une soirée de tradition et de fête',model:'henna'},
 {title:'Occasions professionnelles',img:'art-galaor',caption:'Professionnel',description:'Carrières, invités d’honneur, galas',model:'trophee'},
 {title:'Crémaillère',img:'cle',caption:'Crémaillère',description:'Un premier dîner chez vous',model:'cle'},
 {title:'Concert',img:'chaabi',caption:'Concert',description:'Une soirée de chaâbi algérois',model:'chaabi'},
]

const introduction='Créez votre invitation de mariage, de naissance ou d’anniversaire en français, en arabe ou en anglais. Partagez le lien et suivez les réponses de vos invités.'

function eventGuide(price){
 return `<section class="postal-section postal-steps" id="etapes"><div class="wrap steps"><div class="section-heading"><h2>Du premier mot à la fête</h2></div><ol><li><h3>Créez votre carte</h3><p>Ajoutez vos photos, les horaires et les adresses. Rejouez l’aperçu et ajustez chaque détail avant de commander.</p></li><li><h3>Commandez</h3><p>Une carte pour tous vos invités, à ${money(price)} avant remise. Réglez avec BaridiMob ou Gifty. ITsup vérifie le paiement et génère votre lien.</p></li><li><h3>Partagez</h3><p>La carte est publiée dès validation du règlement, ou immédiatement si la commande est gratuite. Partagez le lien et suivez les réponses.</p></li></ol></div></section>
 <section class="offer" id="tarif"><div class="wrap price-layout"><div><h2>${money(price)} pour votre événement</h2><p>Vous payez une seule fois pour votre carte. Partagez-la avec tous vos invités, sans frais par personne.</p>${start}</div>
 <ul>${[['calendar','Le jour J','Jusqu’à cinq rendez-vous, avec itinéraire et ajout au calendrier.'],['guests','La liste des invités','Liens nominatifs, réponses et nombre de places à prévoir.'],['book','Les souvenirs','Quatre photos en galerie et un livre d’or privé pour vos proches.']].map(([i,title,copy])=>`<li>${icon(i)}<div><strong>${title}</strong><p>${copy}</p></div></li>`).join('')}</ul></div></section>
 <section id="faq" class="postal-section postal-faq"><div class="wrap faq"><h2>Questions fréquentes</h2><details><summary>Le prix dépend-il du nombre d’invités ?</summary><p>Pour 20 ou 200 invités, votre carte coûte ${money(price)} avant remise. Les liens personnalisés et les réponses sont inclus. Chaque nouvelle carte fait l’objet d’une commande distincte.</p></details><details><summary>Mes invités doivent-ils créer un compte ?</summary><p>Un simple lien suffit pour consulter la carte, répondre et signer le livre d’or.</p></details><details><summary>Comment vérifier le résultat avant de payer ?</summary><p>Ouvrez l’aperçu depuis votre espace. Vous pouvez tester chaque animation et relire les messages dans les trois langues avant la commande.</p></details><details><summary>Puis-je modifier la date après publication ?</summary><p>Oui. Les liens partagés restent valables.</p></details></div></section>`
}

// Le serveur et la vitrine utilisent les mêmes textes et le même tarif.
function offerChoices(price){
 return `<section class="wrap offer-choices" aria-labelledby="offer-choices-title">
 <h2 id="offer-choices-title">Deux façons de partager un moment</h2>
 <div class="offer-pair">
 <article class="offer-invite"><img src="editorial/share-zellige.jpg" alt="" width="1200" height="630" loading="lazy">
 <div><p class="offer-rate">${money(price)} par événement, avant remise</p><h3>Invitations interactives</h3><p>Invitez vos proches avec un faire-part animé, un programme et le suivi des réponses.</p><a href="./#modeles">Voir les invitations</a></div></article>
 <article class="offer-greetings"><img src="editorial/voeu-aube.webp" alt="" width="820" height="1673" loading="lazy">
 <div><p class="offer-rate">Gratuit, sans compte</p><h3>Cartes de vœux</h3><p>Partagez vos vœux pour le Nouvel An, Yennayer, Ramadan et l’Aïd.</p><a href="voeux">Créer ma carte</a></div></article>
 </div></section>`
}

if(typeof module!=='undefined')module.exports={retiredModels,wordmark,ownership,occasionGroups,introduction,eventGuide,offerChoices}
