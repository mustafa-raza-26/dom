//  Task 1: Live Character Counter
let inp = document.getElementById('field');
let display = document.getElementById('show');

inp.addEventListener('input', function(){
    display.innerText = inp.value.length
});


// Task 2: Dynamic To-Do List
let input = document.getElementById('inp');
let list = document.getElementById('list');
let array = [];

function Add() {
  if (input.value !== '') {
    array.push(input.value)
    input.value = ''
    render();
  }else{
    console.error('plz fill this field');
  }
};

function render() {
  list.innerHTML = ''
  for (let i = 0; i < array.length; i++) {
      list.innerHTML += `
        <li> ${array[i]} <button onclick="Del(${i})">Delete</button> </li><br>
      `
    }
};
render()

function Del(num) {
  console.log(num);
  array.splice(num,1)
  render()
};


// Theme Switcher (Light / Dark Mode)
let theme = document.getElementById('body');
let button = document.getElementById('theme');
let darkMode = false;

button.addEventListener('click', function(){
if (darkMode) {
        theme.style.backgroundColor = 'white';
        theme.style.color = 'black';
        button.textContent = 'Switch to Dark Mode';
        darkMode = false;
}
else{
        theme.style.backgroundColor = 'black';
        theme.style.color = 'white';
        button.textContent = 'Switch to Light Mode';
        darkMode = true;
}
});


// Task 4: Live Search Filter
let data = ['hassan', 'ammad', 'zakir', 'hamza', 'murtaza'];
let search = document.getElementById('search');
let itemList = document.getElementById('itemlist');

search.addEventListener('input', function(){
  let word = search.value.toLowerCase(); 
  let result = data.filter(name => name.toLowerCase().includes(word));
  itemList.innerHTML = result.length ? result.join('<br>') : '';
});