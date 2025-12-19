let tasks = [];


function addTask(){
    const input = document.getElementById("new_task");
    const newtask = input.value.trim();

    if(newtask === ""){
        alert("Task cannot be Empty!");
        return;
    }

    const task = {
        id:Date.now(),
        text:newtask,
        completed:false
    }

    tasks.push(task);
    input.value = "";
    renderTasks();
}



function renderTasks(){
    const list = document.getElementById("task_list");
    list.innerHTML = "";

    tasks.forEach(task =>{
        const li = document.createElement("li");
        li.innerHTML = `
        <span class = "${task.completed ? 'done' : ''}">
            ${task.text}
        </span>
        <button class="edits" onclick="toggleTask(${task.id})">✔</button>
        <button class="edits" onclick="deleteTask(${task.id})">✖</button>
        `;

        list.appendChild(li);
    })
}

 
function toggleTask(id){
    tasks = tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task);
    renderTasks();
}


function deleteTask(id){
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

