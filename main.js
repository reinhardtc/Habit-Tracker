let habitList = [];
// let nextId = Math.max(Number(localStorage.getItem("nextId")), ...habitList.map((habit) => habit.id));
const habitInputEl = document.getElementById("habit-name");
const habitListEl = document.getElementById("habit-list");
const habitFormEl = document.getElementById("habit-form");
const emptyStateMsg = document.getElementById("empty-state");
const errorMsg = document.getElementById("habit-error");

// render function
function render() {
  habitListEl.textContent = "";
  habitList.forEach(({ habitName }) => {
    const checkBtn = document.createElement("button");
    const newHabit = document.createElement("li");
    newHabit.classList.add("habit");
    checkBtn.classList.add("habit__check");
    newHabit.textContent = habitName;
    newHabit.appendChild(checkBtn);
    habitListEl.appendChild(newHabit);
  });
  emptyStateMsg.hidden = habitList.length > 0;
}

// form submit handler. add form input text to habit list
function formSubmitHandler(e) {
  e.preventDefault();
  const habitName = habitInputEl.value.trim();
  if (!validateInput(habitName)) return;
  habitList = [...habitList, { habitName }];
  habitFormEl.reset();
  render();
}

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
  if (habitList.some((h) => h.habitName.toLowerCase() === habitName.toLowerCase())) {
    errorMsg.hidden = false;
    errorMsg.textContent = "Habit already exists";
    habitFormEl.reset();
    return false;
  }
  errorMsg.hidden = true;
  return true;
}

// event listeners
habitFormEl.addEventListener("submit", formSubmitHandler);
