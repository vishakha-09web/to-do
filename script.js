function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") return;

    const li = document.createElement("li");

    const date = new Date();
    const timeStamp = date.toLocaleString();

    li.innerHTML = `
        <div>
            ${taskText}<br>
            <span>Added: ${timeStamp}</span>
        </div>
        <div>
            <button class="complete-btn" onclick="completeTask(this)">✔</button>
            <button class="delete-btn" onclick="deleteTask(this)">✖</button>
        </div>
    `;

    document.getElementById("pendingTasks").appendChild(li);
    input.value = "";
}

function completeTask(button) {
    const task = button.parentElement.parentElement;
    const date = new Date();
    const completedTime = date.toLocaleString();

    task.querySelector("span").innerText = "Completed: " + completedTime;
    task.querySelector(".complete-btn").remove();

    document.getElementById("completedTasks").appendChild(task);
}

function deleteTask(button) {
    button.parentElement.parentElement.remove();
}
