let taskList = document.getElementById("taskList");

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let priority = document.getElementById("priority");

    if (taskInput.value === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.classList.add(priority.value.toLowerCase());

    li.innerHTML = `
        <span onclick="completeTask(this)">${taskInput.value}</span>
        <button onclick="deleteTask(this)">❌</button>
    `;

    taskList.appendChild(li);
    taskInput.value = "";
}

function deleteTask(btn) {
    btn.parentElement.remove();
}

function completeTask(task) {
    task.classList.toggle("completed");
}
