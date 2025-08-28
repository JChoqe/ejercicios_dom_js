// 1.1
const button = document.querySelector('.showme');
console.log(button);
// 1.2
const h1 = document.querySelector('#pillado');
console.log(h1);
// 1.3
const allp = document.querySelectorAll('p');
console.log(allp);
// 1.4 Usa querySelector para mostrar por consola todos los elementos con la clase.pokemon
const allpokemon = document.querySelectorAll(`.pokemon`);
console.log(allpokemon);
// 1.5
const elementsTestMe = document.querySelectorAll(`[data-function = "testMe"]`)
console.log(elementsTestMe);
// 1.6
const thirdElement = document.querySelectorAll(`[data-function = "testMe"]`)[2];
console.log(thirdElement);