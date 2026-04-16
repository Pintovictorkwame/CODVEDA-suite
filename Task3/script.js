const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    } else {
        let li = document.createElement("li");

        // Structure: 
        // <li>
        //   <div class="task-content">
        //     <span class="task-text">Text</span>
        //   </div>
        //   <div class="actions">
        //     <span class="action-btn edit-btn">...</span>
        //     <span class="action-btn delete-btn">...</span>
        //   </div>
        // </li>

        let contentDiv = document.createElement("div");
        contentDiv.className = "task-content";

        let textSpan = document.createElement("span");
        textSpan.className = "task-text";
        textSpan.innerText = inputBox.value; // innerText to prevent XSS if manually typing HTML
        contentDiv.appendChild(textSpan);

        let actionsDiv = document.createElement("div");
        actionsDiv.className = "actions";

        // Edit Button
        let editBtn = document.createElement("span");
        editBtn.className = "action-btn edit-btn";
        editBtn.innerHTML = '<ion-icon name="create-outline"></ion-icon>';
        
        // Delete Button
        let deleteBtn = document.createElement("span");
        deleteBtn.className = "action-btn delete-btn";
        deleteBtn.innerHTML = "\u00d7"; // Cross icon

        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);

        li.appendChild(contentDiv);
        li.appendChild(actionsDiv);
        
        listContainer.appendChild(li);
        
        // Auto-scroll to bottom
        listContainer.scrollTop = listContainer.scrollHeight;
    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function (e) {
    const target = e.target;
    
    // Check if clicked element is or is inside a delete button
    if (target.closest(".delete-btn")) {
        target.closest("li").remove();
        saveData();
    }
    // Check if clicked element is or is inside an edit button
    else if (target.closest(".edit-btn")) {
        let li = target.closest("li");
        let taskText = li.querySelector(".task-text");
        
        // Enable editing
        taskText.contentEditable = true;
        taskText.focus();
        
        // Select all text for easier replacement
        document.execCommand('selectAll', false, null);

        // Save on blur or Enter
        function handleBlur() {
            taskText.contentEditable = false;
            saveData();
            // Remove listeners to prevent memory leaks/multiple firings
            taskText.removeEventListener("blur", handleBlur);
            taskText.removeEventListener("keypress", handleKey);
        }

        function handleKey(event) {
            if (event.key === "Enter") {
                event.preventDefault(); // Prevent new line
                taskText.blur(); // Triggers handleBlur
            }
        }

        taskText.addEventListener("blur", handleBlur);
        taskText.addEventListener("keypress", handleKey);
    }
    // Legacy support: Check if clicked element is the old "x" span (direct child of LI)
    else if (target.tagName === "SPAN" && target.parentElement.tagName === "LI") {
        target.parentElement.remove();
        saveData();
    }
    // Toggle Checked (if clicking the content area, but not when editing)
    else if (target.closest(".task-content")) {
        let li = target.closest("li");
        let taskText = li.querySelector(".task-text");
        if (taskText.isContentEditable) return; // Don't toggle if editing
        li.classList.toggle("checked");
        saveData();
    }
}, false);

// Allow pressing "Enter" to add task
inputBox.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask();
