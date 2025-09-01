const tableau =["a", "b","c", "d", "e", "f", "g", "h", "i", "j"];

for (let i = 0; i < tableau.length; i++) {
    console.log(`Index: ${i}, Valeur: ${tableau[i]}`);
  } // todo :  Index: 0, Valeur: a et à la ligne Index: 1, Valeur: b et ainsi de suite jusqu'à l'index 9

for (let i = 0; i < tableau.length; i++) {
    console.log(i, tableau[i]);
  } // todo :  0 a et à la ligne 1 b et ainsi de suite jusqu'à l'index 9


const panierFruit = ["pomme", "poire", "peche", "abricot"];

for (let i=0; i<panierFruit.length; i++) {
    console.log(i,panierFruit[i]);
} // todo :  0 pomme et à la ligne 1 poire et ainsi de suite jusqu'à l'index 3

// afficher les nombres pairs de 1 à 20 avec FOR

for (let i=0; i <= 20; i++) {
    console.log(i % 2 === 0);    // ça donne true pour les pair et false pour les impairs
}

// * i est utiliser pour index. On declare son début i=1, puis sa fin inferieur à 20, et on icremente de 1 l'index
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
      console.log(i);
    } else {
        console.log(i+" est impair.");
        
    }
  }

// afficher "tour n°" et l'indice
  for (let i=1; i<10; i++) {
    console.log("tour n° "+i);    
  }

// afficher les nombres de 1 à 10
for (let i=1; i<=10; i++) {
    console.log(i);    
}

// afficher les éléments d'un tableau

const Fruits = ["pomme", "poire", "peche"];
for (let i=0; i<3; i++) {
    if (i<3){
    console.log(Fruits[i]); // todo : pomme \n poire \n peche    
}};

for (let i=0; i<Fruits.length; i++) {
    if (i<3){
    console.log(Fruits[i]); // todo : pomme \n poire \n peche    
}};

// calculer la moyenne
let score = [85, 90, 78, 92, 88];
let total = 0;                           // todo : declarer le total pour le départ
for (let i=0; i<score.length; i++) {
    total += score[i]                    // todo : incrementer le total avec chaque valeur
    console.log(total);    
}
let moyenne = total/score.length         // todo : faire la moyenne
console.log(moyenne);

// ____________________________________________________________________________

// afficher les éléments d'un tableau
let animaux = ["chien", "chat", "elephant", "lapin", "renard"];
for (let i=0; i<animaux.length; i++) {
    console.log(animaux[i]);    
};

// afficher les nombres de 1 à 10
for (let i=1; i<=10; i++) {
    console.log(i);    
}