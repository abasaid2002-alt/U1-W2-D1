/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
 Elenca e descrivi i principali datatype in JavaScript. Prova a spiegarli come se volessi farli comprendere a un bambino.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

// string: testo tra virgolette. È come una parola o una frase scritta. Esempio: "ciao", "Abanob".
// number: numeri con cui posso fare i conti. Esempio: 10, -5, 3.14.
// boolean: può essere solo vero o falso (true / false). Come un interruttore acceso/spento.
// undefined: variabile creata ma senza valore dentro (scatola vuota per errore).
// null: variabile che decidiamo noi di lasciare vuota apposta (scatola vuota di proposito).

/* ESERCIZIO 2
 Crea una variable chiamata "myName" e assegna ad essa il tuo nome, sotto forma di stringa.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let myName = "Abanob";
console.log("ESERCIZIO 2 - myName:", myName);

/* ESERCIZIO 3
 Scrivi il codice necessario ad effettuare un addizione (una somma) dei numeri 12 e 20.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let somma = 12 + 20;
console.log(somma);

/* ESERCIZIO 4
 Crea una variable di nome "x" e assegna ad essa il numero 12.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let x = 12;
console.log(x);

/* ESERCIZIO 5
  Riassegna un nuovo valore alla variabile "myName" già esistente: il tuo cognome.
  Dimostra l'impossibilità di riassegnare un valore ad una variabile dichiarata con il costrutto const.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

myName = "Said";
console.log(myName);

const testConst = 10;
// testConst = 20;
// Se togli il commento ↑ e ricarichi la pagina vedrai un errore in console:
// "Uncaught TypeError: Assignment to constant variable."
// Questo dimostra che una variabile dichiarata con const NON può essere riassegnata.

/* ESERCIZIO 6
 Esegui una sottrazione tra i numeri 4 e la variable "x" appena dichiarata (che contiene il numero 12).
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let risultatoSottrazione = 4 - x;
console.log(risultatoSottrazione);

/* ESERCIZIO 7
 Crea due variabili: "name1" e "name2". Assegna a name1 la stringa "john", e assegna a name2 la stringa "John" (con la J maiuscola!).
 Verifica che name1 sia diversa da name2 (suggerimento: è la stessa cosa di verificare che la loro uguaglianza sia falsa).
 EXTRA: verifica che la loro uguaglianza diventi true se entrambe vengono trasformate in lowercase (senza cambiare il valore di name2!).
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let name1 = "john";
let name2 = "John";

console.log(name1);
console.log(name2);

// verifico che siano diversi
console.log(name1 === name2); // false
console.log(name1 !== name2); // true

// EXTRA (usando Google)
// trasformo entrambi in minuscolo e poi li confronto
let areEqualLowercase = name1.toLowerCase() === name2.toLowerCase();
console.log(areEqualLowercase); // true
