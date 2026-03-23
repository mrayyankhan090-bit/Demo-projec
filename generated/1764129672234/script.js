// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    // Get references to the DOM elements
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');
    const clearAllBtn = document.getElementById('clear-all-btn');

    // Load todos from local storage, or initialize an empty array if none exist
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    /**
     * Saves the current todos array to local storage.
     */
    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    /**
     * Renders all todos from the 'todos' array into the DOM.
     * Clears the existing list and rebuilds it.
     */
    const renderTodos = () => {
        todoList.innerHTML = ''; // Clear current list to prevent duplicates

        // Display a message if there are no tasks
        if (todos.length === 0) {
            todoList.innerHTML = '<li class="empty-list-message">No tasks found. Enter a new directive to get started!</li>';
            clearAllBtn.style.display = 'none'; // Hide clear all button if no tasks
            return;
        } else {
            clearAllBtn.style.display = 'block'; // Show clear all button if tasks exist
        }

        // Iterate over the todos array and create a list item for each todo
        todos.forEach((todo, index) => {
            const listItem = document.createElement('li');
            listItem.classList.add('todo-item');
            // Add 'completed' class if the todo is marked as completed
            if (todo.completed) {
                listItem.classList.add('completed');
            }

            // Set the inner HTML for the list item, including checkbox, text, and delete button
            // Using a unique ID for each checkbox/label pair for accessibility
            listItem.innerHTML = `
                <input type="checkbox" id="todo-${index}" ${todo.completed ? 'checked' : ''}>
                <label for="todo-${index}" class="todo-text">${todo.text}</label>
                <button class="delete-btn" data-index="${index}">&#x2715;</button> <!-- Unicode 'X' symbol -->
            `;

            // Event listener for the checkbox to toggle completion status
            const checkbox = listItem.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', () => {
                todos[index].completed = checkbox.checked; // Update todo status in array
                listItem.classList.toggle('completed', checkbox.checked); // Toggle CSS class
                saveTodos(); // Save updated todos to local storage
            });

            // Event listener for the delete button
            const deleteBtn = listItem.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', (e) => {
                const itemIndex = parseInt(e.target.dataset.index); // Get index from data attribute
                
                // Animate removal: fade out and slide left
                listItem.style.opacity = '0';
                listItem.style.transform = 'translateX(-100%)';
                listItem.style.transition = 'all 0.4s ease-out';

                // Remove from array and re-render after animation completes
                setTimeout(() => {
                    todos.splice(itemIndex, 1); // Remove todo from array
                    saveTodos(); // Save updated array
                    renderTodos(); // Re-render the list to reflect changes
                }, 400); 
            });

            todoList.appendChild(listItem); // Add the new list item to the todo list
        });
    };

    /**
     * Adds a new todo item based on the input field's value.
     */
    addTodoBtn.addEventListener('click', () => {
        const todoText = todoInput.value.trim(); // Get input value and remove whitespace
        if (todoText !== '') {
            // Add new todo object to the array
            todos.push({ text: todoText, completed: false });
            saveTodos(); // Save the updated array
            renderTodos(); // Re-render the list
            todoInput.value = ''; // Clear the input field
            todoInput.focus(); // Keep focus on input for quick entry
        } else {
            // If input is empty, provide visual feedback
            todoInput.style.borderColor = 'var(--danger-neon)';
            todoInput.style.boxShadow = 'inset 0 0 8px rgba(255, 82, 82, 0.4), 0 0 5px var(--danger-neon)';
            setTimeout(() => {
                todoInput.style.borderColor = 'var(--border-color)';
                todoInput.style.boxShadow = 'inset 0 0 5px rgba(0, 176, 255, 0.1)';
            }, 700);
        }
    });

    // Allow adding a todo item by pressing the 'Enter' key in the input field
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodoBtn.click(); // Programmatically click the add button
        }
    });

    /**
     * Clears all todo items after user confirmation.
     */
    clearAllBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all tasks? This action cannot be undone.')) {
            // Animate all existing items before clearing
            const items = todoList.querySelectorAll('.todo-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateX(-100%)';
                }, index * 50); // Stagger the animation for a cool effect
            });

            // Clear array and re-render after all animations complete
            setTimeout(() => {
                todos = []; // Empty the todos array
                saveTodos(); // Save the empty array
                renderTodos(); // Re-render (will show empty message)
            }, items.length * 50 + 500); // Adjust delay based on number of items and animation duration
        }
    });

    // Initial render of todos when the page loads
    renderTodos();
});