
const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Add click event listener
addBtn.addEventListener('click', function() {
  const taskText = taskInput.value.trim(); // remove extra spaces

  if (taskText === "") {
    alert("Please enter a task before adding!");
    return;
  }

  // Ask for confirmation before adding
  const confirmAdd = confirm(`Are you sure you want to add this task?\n"${taskText}"`);
  
  if (confirmAdd) {
    // Create a new <li> for the task
    const li = document.createElement('li');
    li.textContent = taskText;
    taskList.appendChild(li);

    // Show success message
    alert("✅ Task added successfully!");

    // Clear input field
    taskInput.value = "";
  } else {
    alert("❌ Task not added.");
  }
});
