const inputClick = document.querySelector('.click');
const inputFocus = document.querySelector('.focus');
const inputValue = document.querySelector('.value');
// 4.1 
const btn1 = document.createElement('button');
btn1.id = 'btnToClick';
btn1.textContent = 'Boton 1';
document.body.appendChild(btn1);
btn1.addEventListener('click', (event) => {
    console.log(event);
});

// 4.2
inputFocus.addEventListener('focus', (event) => {
    console.log(event.target.value);
});

// 4.3 
inputValue.addEventListener('input', (event) => {
    console.log(event.target.value);
});