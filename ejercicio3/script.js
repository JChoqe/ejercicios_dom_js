//3.1
const countriess = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ul = document.createElement('ul');
countriess.forEach(country => {
    const li = document.createElement('li');
    li.textContent = country;
    ul.appendChild(li);
});
document.body.appendChild(ul);
//3.2
const deleteElements = document.querySelectorAll('.fn-remove-me');
deleteElements.forEach(element => {
    element.remove();
});
//3.3
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const containerDiv = document.querySelector(`[data-function="printHere"]`);
const ul3 = document.createElement('ul');
cars.forEach(car => {
    const li3 = document.createElement('li');
    li3.textContent = car;
    ul3.appendChild(li3);
});
containerDiv.appendChild(ul3);
//3.4
const countries = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'}, 
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];
const countriesContainer = document.createElement('div');
countries.forEach(country => {
    const countryDiv = document.createElement('div');
    const h4 = document.createElement('h4');
    h4.textContent = country.title;
    const img = document.createElement('img');
    img.src = country.imgUrl;
    countryDiv.appendChild(h4);
    countryDiv.appendChild(img);
    countriesContainer.appendChild(countryDiv);
});
document.body.appendChild(countriesContainer);
//3.5
const btn5 = document.createElement('button');
btn5.textContent = 'Eliminar el último elemento';
document.body.appendChild(btn5);
btn5.addEventListener('click', () => {
    if (countriesContainer.lastChild) {
        countriesContainer.removeChild(countriesContainer.lastChild);
    }
    if (!countriesContainer.lastChild) {
        btn5.disabled = true; // Deshabilitar el botón si no hay más elementos
    }
});
console.log(countriesContainer);
//3.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los  divs que elimine ese mismo elemento del html.
const divs = countriesContainer.querySelectorAll('div');
divs.forEach(div => {
    const btn6 = document.createElement('button');
    btn6.textContent = 'Eliminar este elemento';
    div.appendChild(btn6);
    btn6.addEventListener('click', () => {
        countriesContainer.removeChild(div);
    });
});