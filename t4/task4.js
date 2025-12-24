const input = document.querySelector('#input');
const button = document.querySelector('#button');
const list = document.querySelector('#list');

function addTodoItem() {
    const taskText = input.value.trim();
    
    if (taskText === '') {
        alert('введите текст');
        return;
    }
    
    const newItem = document.createElement('li');
    newItem.textContent = taskText;
    
    list.appendChild(newItem);
    
    input.value = '';
    input.focus();
}

button.addEventListener('click', addTodoItem);

input.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTodoItem();
    }
});