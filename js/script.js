const button = document.querySelector('.add-task__form-button');
const input = document.querySelector('.add-task__form-input');
const createdTaskCount = document.getElementById('createdTaskCount');
const completedTaskCount = document.getElementById('completedTaskCount');
const emptyBlock = document.querySelector('.tasks-list__empty');
const divider = document.querySelector('.divider');
const filterSelect = document.querySelector('.tasks-filter__select');

function getTasksFromStorage() {
    return JSON.parse(localStorage.getItem('tasks')) || [];
}

function saveTasksToStorage(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateLocalStorage() {
    const tasks = [];
    document.querySelectorAll('.task-item').forEach(task => {
        const text = task.querySelector('.task-text').textContent;
        const completed = task.classList.contains('completed');

        tasks.push({
            text,
            completed
        });
    })
    saveTasksToStorage(tasks);
}


function createTask(taskText, completed = false) {
    const task = document.createElement('div');
    task.classList.add('task-item');

    if (completed) {
        task.classList.add('completed');
    }

    task.innerHTML = `
        <div class='task-wrapper'>
            <input type="checkbox" class="task-checkbox" ${completed ? 'checked' : ''}>
            <p class="task-text">${taskText}</p>
        </div>
        <button class="task-delete-btn">
            <img src="./../images/delete.svg" alt="Удалить">
        </button>
    `

    const tasksListItems = document.querySelector('.tasks-list__items');
    tasksListItems.appendChild(task);
}

function stateChange() {
    const tasksCount = document.querySelectorAll('.task-item').length;
    const tasksListItems = document.querySelector('.tasks-list__items');

    if (tasksCount === 0) {
        emptyBlock.style.display = 'flex';
        divider.style.display = 'flex';
        tasksListItems.style.display = 'none';
    } else {
        emptyBlock.style.display = 'none';
        divider.style.display = 'none';
        tasksListItems.style.display = 'flex';
    }
}

function updateCounters() {
    const tasksCount = document.querySelectorAll('.task-item').length;
    const completedTask = document.querySelectorAll('.task-item.completed').length;

    createdTaskCount.textContent = tasksCount;
    completedTaskCount.textContent = `${completedTask} из ${tasksCount}`;
}

function filterTasks(filterValue) {
    const tasks = document.querySelectorAll('.task-item');
    tasks.forEach(task => {
        const isCompleted = task.classList.contains('completed');
        switch(filterValue) {
            case 'all':
                task.style.display = 'flex';
                break;
            case 'active':
                task.style.display = isCompleted ? 'none' : 'flex';
                break;
            case 'completed':
                task.style.display = isCompleted ? 'flex' : 'none';
                break;
        }
    })
}


button.addEventListener('click', function(event) {
    event.preventDefault();

    const taskText = input.value;
    
    if (taskText === '') {
        alert('Введите текст задачи');  
        return;
    }

    createTask(taskText);
    stateChange();
    updateCounters();
    updateLocalStorage();
    filterTasks(filterSelect.value);

    input.value = '';
})

const tasksListItems = document.querySelector('.tasks-list__items');
tasksListItems.addEventListener('click', function(event) {
    const target = event.target;
    const taskItem  = target.closest('.task-item');

    if (!taskItem) return;

    if (target.classList.contains('task-checkbox')) {
        taskItem.classList.toggle('completed');
        updateCounters();
        updateLocalStorage();
        filterTasks(filterSelect.value)
        return;
    }

    if (target.closest('.task-delete-btn')) {
        taskItem.remove();
        stateChange();
        updateCounters();
        updateLocalStorage();
        return;
    }
})

filterSelect.addEventListener('change', function(event) {
    filterTasks(event.target.value);
});

document.addEventListener('DOMContentLoaded', function() {
    const savedTasks = getTasksFromStorage();
    savedTasks.forEach(task => {
        createTask(task.text, task.completed);
    })
    stateChange();
    updateCounters();
    filterTasks(filterSelect.value)
});