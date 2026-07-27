const oui = document.getElementById("oui");
const non = document.getElementById("non");

let compteur = 0;

const messages = [

"😅 Tu es sûre ?",

"🥺 Réfléchis encore...",

"❤️ Je suis certain que tu voulais cliquer sur Oui.",

"😂 Non n'est plus disponible.",

"😍 Bon... tu es obligée de dire Oui."

];

non.addEventListener("click",()=>{

if(compteur<messages.length){

alert(messages[compteur]);

compteur++;

}else{

alert("❤️ Décision enregistrée : OUI");

page2();

}

});

non.addEventListener("mouseover",()=>{

non.style.position="absolute";

non.style.left=Math.random()*80+"%";

non.style.top=Math.random()*80+"%";

});

oui.addEventListener("click",page2);

function page2(){

document.body.innerHTML=`

<div class="card">

<h2>❤️ Parfait mon bb ❤️</h2>

<h1>Je te laisse choisir ce qu'on fera</h1>

<br>

<button onclick="confirmation('Cinéma')">🎬 Cinéma</button>

<br><br>

<button onclick="confirmation('Restaurant')">🍽 Restaurant</button>

<br><br>

<button onclick="confirmation('Balade')">🌹 Balade entre amouereux loin de ouaga</button>

<br><br>

<button onclick="confirmation('Glace')">🍦 Glace</button>

<br><br>

<button onclick="confirmation('Journée tous les deux tout seul')">🌹 Une journée tout seule à la maison ou on fera ce que l'on veux</button>

</div>

`;

}

function confirmation(choix){

document.body.innerHTML=`

<div class="card">

<h2>🥰 C'est noté !</h2>

<h1>${choix}</h1>

<p>C'est noté jeune princesse,que Dieu nous donne ce jour 🤲🏽</p>

<br>

<h3>Bye bye je t'aime❤️❤️❤️</h3>

</div>

`;

}