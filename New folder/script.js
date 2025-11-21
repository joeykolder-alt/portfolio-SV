const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

function addTask() {
  const taskText = taskInput.value.trim(); 

  if (taskText === "") return;

  const li = document.createElement('li');
  li.className = "flex justify-between items-center bg-gray-100 p-2 rounded";

  li.innerHTML = `
    <span>${taskText}</span>
    <button onclick="deleteTask(this)" class="text-red-500 hover:text-red-700">Delete</button>
  `;

  taskList.appendChild(li); 
  taskInput.value = "";     
}

function deleteTask(button) {
  button.parentElement.remove(); // 
}
