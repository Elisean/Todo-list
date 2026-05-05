import {Input} from './modules/input/input.js';
import {Button} from './modules/buttons/button.js';
import {Todo} from '../scripts/modules/todo/todo.js'

const inputBtn = Button({
  label: 'Publish',
  className: 'input_btn',
});


const loadTodosFromStorage = () => {
  const saved = localStorage.getItem('todos');
  if (saved) {
    try {
      return JSON.parse(saved); 
    } catch(error) {
      console.error('Ошибка парсинга:', error);
      return [];
    }
  }
  return [];
};

let todos = loadTodosFromStorage(); 

const form_wrapper = document.querySelector('.form_wrapper');
form_wrapper.insertAdjacentElement('afterbegin', inputBtn);
form_wrapper.insertAdjacentElement('afterbegin', Input);

const Board = document.querySelector('.board');

const renderAllTodos = () => {
  todos.forEach(todoText => {
    const todo = Todo({
      class: 'paper',
      textContent: todoText 
    });
    Board.appendChild(todo);
  });
};

const AddCard = (event) => {
  event.preventDefault();
  let inputValue = Input.value;
  
  if (!inputValue.trim()) {
    alert('Введите текст задачи!');
    return;
  }

  todos.push(inputValue);
  

  localStorage.setItem('todos', JSON.stringify(todos));
  

  const todo = Todo({
    class: 'paper',
    textContent: inputValue 
  });
  
  Board.appendChild(todo);
  Input.value = ''; 
};


if (todos.length > 0) {
  renderAllTodos();
}

inputBtn.addEventListener('click', AddCard);