// 2.1
const emptyDiv = document.createElement('div');
document.body.appendChild(emptyDiv);
// console.log(emptyDiv);
// 2.2
const DivWithP = document.createElement('div');
const emptyP = document.createElement('p');
DivWithP.appendChild(emptyP);
// console.log(DivWithP);
// 2.3
const DivWithSixP = document.createElement('div');
for (let i = 0; i < 6; i++) {
    const p = document.createElement('p');
    DivWithSixP.appendChild(p);
}
// console.log(DivWithSixP);
// 2.4
const pText = document.createElement('p');
pText.textContent = 'Soy dinámico!';
document.body.appendChild(pText);
// 2.5
const h2InsertHere = document.querySelector('h2.fn-insert-here');
h2InsertHere.textContent = 'Wubba Lubba dub dub';
// 2.6
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
// const printApps = (listApps) => {
//     const ul = document.createElement('ul');
//     ul.innerHTML = "";
//     for (let i = 0; i < listApps.length; i++) {
//         const app = listApps[i];
//         const li = document.createElement('li');
//         li.textContent = app;
//         ul.appendChild(li);
//     }
//     document.body.appendChild(ul);
// }
// printApps(apps);
const ul = document.createElement('ul');
apps.forEach(app => {
    const li = document.createElement('li');
    li.textContent = app;
    ul.appendChild(li);
});
document.body.appendChild(ul);
// 2.7
const removeMe = document.querySelectorAll('p.fn-remove-me');
// for (let i = 0; i < removeMe.length; i++) {
//     const p = removeMe[i];
//     p.remove();
// }
removeMe.forEach(p => {
    p.remove();
});
// 2.8
const textP = document.createElement('p');
textP.textContent = 'Voy en medio!';
const div = document.querySelector('div');
div.insertAdjacentElement("afterend",textP);
// 2.9
const divClassInsert = document.querySelectorAll(`div.fn-insert-here`);
divClassInsert.forEach(div => {
    const textP2 = document.createElement('p');
    textP2.textContent = 'Voy dentro!';
    div.appendChild(textP2);
});