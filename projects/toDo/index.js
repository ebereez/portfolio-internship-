const addButton = document.getElementById("addButton");
const listBox = document.getElementById("listBox");
const submitButton = document.getElementById("submitButton");
const textInput = document.getElementById("textInput");
const deleteAllButton = document.getElementById("deleteAll");
const checkAllButton = document.getElementById("checkAll");
// We create an array of objects for each tasks
// Each task object would contain name, isCompleted, id.

let tasks = [];
let idValue = 0;
let allChecked = false;

const renderTasks = () => {
  const savedTasks = localStorage.getItem("tasks");
  tasks = savedTasks === null ? [] : JSON.parse(savedTasks);

  tasks.forEach((task) => {
    if (task.name.trim() !== "") {
      createTaskBox(task);
    }
  });
};

const addTask = () => {
  // submitButton.style.transform = "scale(1.1)";

  // setTimeout(() => {
  //   submitButton.style.transform = "scale(1)";
  // }, 300);

  const value = textInput.value;

  if (value.trim() !== "") {
    const task = {
      name: value.trim(),
      isCompleted: false,
      id: idValue++,
    };

    tasks.push(task);

    createTaskBox(task);

    textInput.value = "";
    console.log({ tasks });
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const createTaskBox = (task) => {
  const taskBox = document.createElement("div");
  taskBox.className = "taskBox";
  taskBox.innerHTML = `
      <div>${task.name.trim()}</div>
      <div class="lastRow">
      <input type="checkbox" class="checkbox" ${
        task.isCompleted ? "checked" : ""
      }/>
      <button class="delete"><i class="fa-solid fa-trash"></i></button>
      </div>
      `;

  const deleteButton = taskBox.querySelector(".delete");
  deleteButton.addEventListener("click", () => {
    const index = tasks.indexOf(task);
    if (index !== -1) {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      taskBox.remove();
    }
  });

  const checkbox = taskBox.querySelector(".checkbox");
  checkbox.addEventListener("change", () => {
    task.isCompleted = checkbox.checked;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });

  // Append to the listBox
  listBox.appendChild(taskBox);

  return taskBox;
};

submitButton.addEventListener("click", addTask);

deleteAllButton.addEventListener("click", () => {
  listBox.innerHTML = "";
  tasks = [];
  localStorage.setItem("tasks", JSON.stringify(tasks));
});

checkAllButton.addEventListener("click", () => {
  const checkboxes = document.querySelectorAll(".checkbox");
  checkboxes.forEach((checkbox, index) => {
    checkbox.checked = !allChecked;
    tasks[index].isCompleted = !allChecked;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  allChecked = !allChecked;
});

renderTasks();

// const addList = () => {
//   addButton.style.transform = "scale(1.3)";

//   setTimeout(() => {
//     addButton.style.transform = "scale(1)";
//   }, 300);

//   // Add new box
//   const box = document.createElement("div");
//   box.className = "box";
//   box.innerHTML = `
//       <input type="text" class="textBox" placeholder="Enter a task" />
//       <button class="submit">Submit</button>
//       <div class="lastRow">
//         <input type="checkbox" class="checkbox" disabled/>
//         <button class="delete"><i class="fa-solid fa-trash"></i></button>
//       </div>
//     `;

//   // Append to the listBox
//   listBox.appendChild(box);

//   // Add event listener to the new Submit button
//   const submitBtn = box.querySelector(".submit");
//   const textInput = box.querySelector(".textBox");
//   const delButton = box.querySelector(".delete");

//   submitBtn.addEventListener("click", () => {
//     const value = textInput.value;
//     if (value.trim() !== "") {
//       const div = document.createElement("div");
//       div.textContent = value;
//       box.replaceChild(div, textInput);
//       submitBtn.remove(); // Optional: remove the Submit button after submission
//     }

//     box.querySelector(".checkbox").disabled = false;
//   });

//   delButton.addEventListener("click", () => {
//     box.remove();
//   });
// }
// }
// addButton.addEventListener("click", addList);

