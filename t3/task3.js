const button = document.querySelector('#myButton');
const paragraph = document.querySelector('#myText');

button.addEventListener('click', function() {
    paragraph.textContent = 'кнопка нажата';
});