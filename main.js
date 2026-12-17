let habitListArray = [];
let nextId = Math.max(Number(localStorage.getItem("nextId")), ...habitListArray.map((habit) => habit.id));
const habitInputEl = document.getElementById("habit-name");
const habitListEl = document.getElementById("habit-list");
const habitFormEl = document.getElementById("habit-form");
const emptyStateMsg = document.getElementById("empty-state");
const errorMsg = document.getElementById("habit-error");
const progress = document.getElementById("progress");

// render function
function render() {
  habitListEl.textContent = "";
  habitListArray.forEach(({ id, habitName }) => {
    // create new element for each habit
    const newHabit = document.createElement("li");
    newHabit.classList.add("habit");
    newHabit.setAttribute("data-id", id);

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.classList.add("habit__check");
    checkBtn.ariaLabel = `Mark ${habitName} as done`;

    const nameEl = document.createElement("span");
    nameEl.classList.add("habit__name");
    nameEl.textContent = habitName;

    newHabit.append(checkBtn, nameEl);
    habitListEl.appendChild(newHabit);
  });
  progress.textContent = `${habitListArray.length} complete of ${habitListArray.length}`;
  emptyStateMsg.hidden = habitListArray.length > 0;
}

// form submit handler. add form input text to habit list
function formSubmitHandler(e) {
  e.preventDefault();
  const habitName = habitInputEl.value.trim();
  if (!validateInput(habitName)) return;
  habitListArray = [...habitListArray, { id: ++nextId, habitName, done: false }];
  habitFormEl.reset();
  render();
}

// handler function for full habit list
function habitListHandler(e) {
  const targetCheck = e.target;
  if (!targetCheck.classList.contains("habit__check")) return;

  const targetHabit = targetCheck.parentElement;
  const habitName = targetHabit.querySelector(".habit__name").textContent;
  const habitStatus = targetHabit.classList.toggle("is-done");
  targetCheck.ariaLabel = habitStatus ? `Mark ${habitName} as not done` : `Mark ${habitName} as done`;
}
// validate habit name for duplicates and length
function validateInput(habitName) {
  habitInputEl.focus();
  if (habitName === "") {
    errorMsg.hidden = false;
    errorMsg.textContent = "Input must not be empty or spaces";
    habitFormEl.reset();
    return false;
  }
  if (habitName.length > 40) {
    errorMsg.hidden = false;
    errorMsg.textContent = "Input over the 40 character limit";
    return false;
  }
  if (habitListArray.some((h) => h.habitName.toLowerCase() === habitName.toLowerCase())) {
    errorMsg.hidden = false;
    errorMsg.textContent = "Habit already exists";
    habitFormEl.reset();
    return false;
  }
  errorMsg.hidden = true;
  return true;
}

// event listeners
habitListEl.addEventListener("click", habitListHandler);
habitFormEl.addEventListener("submit", formSubmitHandler);
render();
