export const Button = (props) =>{
  const button = document.createElement('button');
    button.classList.add(props.className);
    button.textContent = props.label;

    return button;
  
}