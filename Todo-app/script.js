const inputBox = document.getElementById("input-box");

const listContainer =
    document.getElementById("list-container");


// ==========================
// Add Task
// ==========================

function addTask() {

    const taskText = inputBox.value.trim();


    // Empty input
    if (taskText === "") {

        alert("Please enter a task!");

        return;
    }


    // Create li
    const li = document.createElement("li");


    // Create checkbox image
    const img = document.createElement("img");

    img.src = "images/unchecked.png.png";

    img.className = "task-icon";


    // Create task text
    const span = document.createElement("span");

    span.innerText = taskText;


    // Create delete button
    const deleteBtn = document.createElement("span");

    deleteBtn.innerHTML = "×";

    deleteBtn.className = "delete";


    // Add elements
    li.appendChild(img);

    li.appendChild(span);

    li.appendChild(deleteBtn);


    // Add task to list
    listContainer.appendChild(li);


    // Clear input
    inputBox.value = "";


    // Save
    saveData();
}


// ==========================
// Enter Key
// ==========================

inputBox.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// ==========================
// Task Click
// ==========================

listContainer.addEventListener("click", function (event) {

    const target = event.target;


    // Checkbox clicked
    if (target.classList.contains("task-icon")) {

        const li = target.parentElement;


        if (li.classList.contains("completed")) {

            // Uncheck
            target.src =
                "images/unchecked.png.png";

            li.classList.remove("completed");

        } else {

            // Check
            target.src =
                "images/checked.png.jpg";

            li.classList.add("completed");

        }


        saveData();
    }


    // Delete clicked
    else if (target.classList.contains("delete")) {

        target.parentElement.remove();

        saveData();

    }

});


// ==========================
// Save Tasks
// ==========================

function saveData() {

    localStorage.setItem(
        "todoTasks",
        listContainer.innerHTML
    );

}


// ==========================
// Load Tasks
// ==========================

function showTasks() {

    const savedTasks =
        localStorage.getItem("todoTasks");


    if (savedTasks) {

        listContainer.innerHTML =
            savedTasks;

    }

}


// Load saved tasks
showTasks();