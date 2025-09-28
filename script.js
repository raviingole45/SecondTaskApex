// Contact Form Validation
const form = document.getElementById("contactForm");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const messageField = document.getElementById("message");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  // Name validation
  if (nameField.value.trim() === "") {
    document.getElementById("nameError").innerText = "Name is required";
    valid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailField.value.match(emailPattern)) {
    document.getElementById("emailError").innerText = "Enter a valid email";
    valid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Message validation
  if (messageField.value.trim().length < 10) {
    document.getElementById("messageError").innerText = "Message must be at least 10 characters";
    valid = false;
  } else {
    document.getElementById("messageError").innerText = "";
  }

  if (valid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});

// Dynamic To-Do List
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
  const task = taskInput.value.trim();
  if (task !== "") {
    const li = document.createElement("li");
    li.innerHTML = `${task} <button class="delete-btn">X</button>`;
    taskList.appendChild(li);
    taskInput.value = "";

    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
    });
  }
});
