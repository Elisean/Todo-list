export const Todo = (props) =>{
    const todo = document.createElement('div');
    todo.classList.add(props.class)
    todo.insertAdjacentHTML('afterbegin', 
        `<p class="textContent">${props.textContent}</p>`
    )
    return todo;    
}


