// 1ier
// let btnChange = document.getElementById('fond');
// btnChange.addEventListener('click', function (){
//     document.body.style.backgroundColor = 'red'
// })
// 1er version pro
// const btnChangeColor = document.getElementById('change-color');
// const colors = ['lightblue', 'lightgreen', 'lightpink', 'lightyellow', '#f0f', 'red'];
// let current = 0;
// // Vérifie que le bouton existe bien dans la page avant d’ajouter un comportement 
// // (sécurité pour éviter les erreurs si le bouton est absent).
// if (btnChangeColor) {
//   btnChangeColor.addEventListener('click', function() {
//     // Change la couleur de fond du body avec 
//     // la couleur courante de la liste.
//     document.body.style.backgroundColor = colors[current];
//     // Avance l’index de couleur ; quand on arrive à la fin de la liste, 
//     // on revient sur la première couleur (% fait le “reste”, donc boucle).
//     current = (current + 1) % colors.length;
//   });
// }

// 2iem
// let myInput = document.getElementById('input');
// let myBtn = document.getElementById('btn');
// let ul1 = document.getElementById('liste');

// myBtn.addEventListener('click', function(){
//     // lire la valeur de la zone de texte
//     let texte = myInput.value;
//     // verifier si la zone de texte n'est pas vide
//     if (texte === '') return;
//     // creer un nouvel element li
//     let liste = document.createElement('li')
//     liste.textContent = texte;
//     // ajouter comme enfant
//     ul1.appendChild(liste);
//     // effacer la zone de texte
//     myInput.value = ''
// })

// rep 2iem
// let myInput = document.getElementById('input');
// let myBtn = document.getElementById('btn');
// let myUl = document.getElementById('liste');
// myBtn.addEventListener('click', function(){
//     let texte = myInput.value;
//     let li = document.createElement('li');
//     li.textContent = texte;
//     if(texte === '') return;
//     myUl.appendChild(li)
//     myInput.value = ''
// })
// 3iem CREER UNE PAGE AVEC UNE IMG ET DEUX BTN
let myImg = document.getElementById('image');
let myBtnMask = document.getElementById('btn-mask');
let myBtnSee = document.getElementById('btn-see');
myBtnMask.addEventListener('click', function(){
    myImg.style.display = 'none';
})
myBtnSee.addEventListener('click', function(){
    myImg.style.display = 'block'
})



// exo2 MODIFIER LE STYLE EN FONCTION D'UN SELECT
const select = document.getElementById("taille");
const texte = document.getElementById("texte");
let text0 = document.getElementById('texte1')
select.addEventListener("change", function() {

  const valeur = select.value;

//   permet de retourne en arriere
    // s'il atteint GRAND, il peut revenir faire PETIT
  texte.className = "";
  text0.className = "";

// remove() supprime la class
  texte.classList.remove(valeur);
//   add() ajout la nouvelle class
text0.classList.add(valeur)
})


// RECHERCHE/FILTARE DANS UNE LISTE
const search = document.getElementById("search");
const items = document.querySelectorAll("#liste li");

search.addEventListener("input", function () {

  const valeur = search.value.toLowerCase().trim();

  items.forEach(function(fils) {

    const texte = fils.textContent.toLowerCase();

    if (texte.includes(valeur)) {
        // list-item permet d'avoir 
      fils.style.display = "list-item";
    } else {
      fils.style.display = "none";
    }

  });

});

// exo1
// rep 1er
let color = ['red', 'blue', 'gray', 'green', 'yellow'];
let current = 0;
let changeFond = document.getElementById('change-fond');
changeFond.addEventListener('click', function(){
    document.body.style.backgroundColor = color[current];
    current = (current + 1) % color.length
})

// rep 2em
let myInput1 = document.getElementById('input');
let myBtn1 = document.getElementById('btn');
let myliste = document.getElementById('liste');

myBtn1.addEventListener('click', function(){
    let text = myInput1.value;
    if(text === '') return;

    let myLi = document.createElement('li');
    myLi.textContent = text
    myliste.appendChild(myLi)
    myInput1.value = ''
})


// EXO5 CHANGER LA COULEUR DE FOND AU HASARD
// let tableauColor = ['red', 'blue', 'gray', 'yellow', 'green', 'orange', 'white'];
// function afficheColor(color) {
//   let calculAlea = Math.floor(Math.random() * tableauColor.length)

//   color = tableauColor[calculAlea]
//   document.body.style.backgroundColor =  color
// }
// afficheColor()
// let btnChange = document.getElementById('btn-change');
// btnChange.addEventListener('click', function(){
//   afficheColor()
// })

// EXO6 PROGRESS BAR
const progressBtn = document.getElementById('progress-btn');
const progressBar = document.getElementById('progress-bar');
const progressMsg = document.getElementById('progress-message');
let progress = 0;

progressBtn.addEventListener('click', function() {
  if (progress < 100) {
    progress += 10;
// Math.min() renvoie la plus petite valeur parmi les arguments fournis.
// Dans ton code, progress = Math.min(progress, 100) 
// garantit que progress ne dépasse jamais 100, même si on ajoute trop.
    progress = Math.min(progress, 100);
    progressBar.style.width = progress + '%';
  }

  if (progress >= 100) {
    progress = 100;
    progressMsg.textContent = 'Terminé !';
  } else {
    progressMsg.textContent = 'Progression : ' + progress + '%';
  }
});













