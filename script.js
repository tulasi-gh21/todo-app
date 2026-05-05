function addTask() {
    let taskText = document.getElementById("taskInput").value;

    if (taskText === "") return;

    let li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <button onclick="markDone(this)">Done</button>
        <button onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
}

function deleteTask(button) {
    let li = button.parentElement;
    li.remove();
}

function markDone(button) {
    let li = button.parentElement;
    li.classList.toggle("done");
}
