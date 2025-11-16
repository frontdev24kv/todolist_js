'use strict';

const inputField = document.getElementById('input-box');
const addBtn = document.getElementById('add-btn');
const listContainer = document.getElementById('list-container');

const addTodo = () => {
  if (!inputField.value.trim()) {
    alert('You must add something');
    return;
  }
  const li = document.createElement('li');
  li.innerHTML = inputField.value.trim();
  listContainer.appendChild(li);
  const span = document.createElement('span');
  span.innerHTML = '&#10060';
  li.appendChild(span);
  inputField.value = '';
  saveData();
};

const saveData = () => {
  localStorage.setItem('data', listContainer.innerHTML);
};

const getData = () => {
  return (listContainer.innerHTML = localStorage.getItem('data'));
};

addBtn.addEventListener('click', addTodo);

inputField.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

listContainer.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('selected');
    saveData();
  } else if (e.target.tagName === 'SPAN') {
    e.target.parentElement.remove();
    saveData();
  }
});

getData();
