let TaskInput = document.getElementById('TaskInput');
let AddTaskBtn = document.getElementById('AddTaskButton');
let TasksDiv = document.querySelector('.Tasks');
let Tasks = JSON.parse(localStorage.getItem('Tasks')) || [];

// Initialize if no tasks exist
if (Tasks.length === 0) {
    Tasks = [{
        TaskName: "Quran",
        CheckTask: false
    }];
    localStorage.setItem('Tasks', JSON.stringify(Tasks));
}

function AddItemsToLocalStorage() {
    localStorage.setItem('Tasks', JSON.stringify(Tasks));
    location.reload();
}

function AddItemsToDiv() {
    TasksDiv.innerHTML = ''; 

    Tasks.forEach((Task, Index) => {
        // Create task container
        let Item = document.createElement('div');
        Item.className = 'Task';
        if (Task.CheckTask) {
            Item.classList.add('completed');
        }
        
        // Add animation for visual feedback
        Item.classList.add('new-task');
        
        // Create checkbox
        let Checkbox = document.createElement('input');
        Checkbox.type = 'checkbox';
        Checkbox.name = 'CheckTask';
        Checkbox.id = `CheckTask${Index}`;
        Checkbox.checked = Task.CheckTask;
        
        // Create label for task
        let Label = document.createElement('label');
        Label.htmlFor = `CheckTask${Index}`;
        Label.textContent = Task.TaskName;
        
        // Create delete button
        let DeleteBtn = document.createElement('button');
        DeleteBtn.className = 'delete-btn';
        DeleteBtn.innerHTML = '×';
        DeleteBtn.style.cssText = `
            background: #ff4757;
            color: white;
            border: none;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        `;
        
        DeleteBtn.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.1)';
            this.style.background = '#ff3742';
        });
        
        DeleteBtn.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
            this.style.background = '#ff4757';
        });
        
        DeleteBtn.addEventListener('click', function() {
            DeleteTask(Index);
        });

        // Add event listener to checkbox
        Checkbox.addEventListener('change', function() {
            UpdateCheckbox(Index, Checkbox.checked);
        });
        
        // Append elements
        Item.appendChild(Checkbox);
        Item.appendChild(Label);
        Item.appendChild(DeleteBtn);
        TasksDiv.appendChild(Item);
    });
}

function UpdateCheckbox(Index, IsChecked) {
    Tasks[Index].CheckTask = IsChecked;
    localStorage.setItem('Tasks', JSON.stringify(Tasks));
    
    // Update UI immediately without reload
    let taskElement = TasksDiv.children[Index];
    if (IsChecked) {
        taskElement.classList.add('completed');
    } else {
        taskElement.classList.remove('completed');
    }
}

function DeleteTask(Index) {
    if (confirm('Are you sure you want to delete this task?')) {
        Tasks.splice(Index, 1);
        localStorage.setItem('Tasks', JSON.stringify(Tasks));
        AddItemsToDiv(); // Refresh the display
    }
}

// Add task when Add button is clicked
AddTaskBtn.addEventListener('click', function() {
    let CurrentTask = TaskInput.value.trim();

    if (CurrentTask !== '') {
        Tasks.push({
            TaskName: CurrentTask,
            CheckTask: false
        });
        
        TaskInput.value = '';
        AddItemsToLocalStorage(); // This will reload
    } else {
        TaskInput.focus();
        TaskInput.style.borderColor = '#ff4757';
        setTimeout(() => {
            TaskInput.style.borderColor = '#e0e0e0';
        }, 1000);
    }
});

// Add task when Enter key is pressed
TaskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        AddTaskBtn.click();
    }
});

// Add clear all tasks button functionality
function createClearAllButton() {
    if (Tasks.length > 1) { // More than just the default task
        let clearBtn = document.createElement('button');
        clearBtn.id = 'clearAllBtn';
        clearBtn.textContent = 'Clear All Tasks';
        clearBtn.style.cssText = `
            background: #ff4757;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
            margin-top: 20px;
            width: 100%;
            transition: all 0.3s ease;
        `;
        
        clearBtn.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 5px 15px rgba(255, 71, 87, 0.4)';
        });
        
        clearBtn.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
        
        clearBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to delete ALL tasks?')) {
                Tasks = [{
                    TaskName: "Quran",
                    CheckTask: false
                }];
                localStorage.setItem('Tasks', JSON.stringify(Tasks));
                location.reload();
            }
        });
        
        TasksDiv.parentNode.appendChild(clearBtn);
    }
}

// Initialize the app
AddItemsToDiv();
createClearAllButton();

// Add input focus animation
TaskInput.addEventListener('focus', function() {
    this.style.transform = 'scale(1.02)';
});

TaskInput.addEventListener('blur', function() {
    this.style.transform = 'scale(1)';
});