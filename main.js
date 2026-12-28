let habitListArray = loadHabits();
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
  habitListArray.forEach(({ id, habitName, checkIns }) => {
    // create new element for each habit
    const newHabit = document.createElement("li");
    newHabit.classList.add("habit");
    newHabit.setAttribute("data-id", id);

    const checkBtn = document.createElement("button");
    checkBtn.type = "button";
    checkBtn.classList.add("habit__check");

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.classList.add("habit__delete");
    deleteBtn.textContent = "Delete";

    const nameEl = document.createElement("span");
    nameEl.classList.add("habit__name");
    nameEl.textContent = habitName;

    const currentStreak = getStreak(checkIns, new Date());
    const streakEl = document.createElement("span");
    streakEl.classList.add("habit__streak");
    streakEl.textContent = `${currentStreak} ${currentStreak === 1 ? "day" : "days"}`;

    if (checkIns.includes(getDayLabel(new Date()))) {
      newHabit.classList.add("is-done");
      checkBtn.ariaLabel = `Mark ${habitName} as not done`;
    } else {
      checkBtn.ariaLabel = `Mark ${habitName} as done`;
    }

    newHabit.append(checkBtn, nameEl, streakEl, deleteBtn);
    habitListEl.appendChild(newHabit);
  });
  const doneHabits = habitListArray.filter((habit) => habit.checkIns.includes(getDayLabel(new Date())));
  progress.textContent = habitListArray.length > 0 ? `${doneHabits.length} of ${habitListArray.length} done today` : "";
  emptyStateMsg.hidden = habitListArray.length > 0;
}

// form submit handler. add form input text to habit list
function formSubmitHandler(e) {
  e.preventDefault();
  const habitName = habitInputEl.value.trim();
  if (!validateInput(habitName)) return;
  habitListArray = [...habitListArray, { id: ++nextId, habitName, checkIns: [] }];
  habitFormEl.reset();
  saveHabits();
  render();
}

// handler function for full habit list
function updateHabitHandler(e) {
  const clicked = e.target;
  const isCheck = clicked.classList.contains("habit__check");
  const isDelete = clicked.classList.contains("habit__delete");

  // guard clause: ignore clicks that aren't on a button we handle
  if (!isCheck && !isDelete) return;

  const habitId = Number(clicked.closest(".habit").getAttribute("data-id"));

  if (isCheck) {
    completeHabit(habitId);
  } else {
    deleteHabit(habitId);
  }
  saveHabits();
  render();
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

// check off habit and toggle done state
function completeHabit(habitId) {
  const today = getDayLabel(new Date());
  const matchedObj = habitListArray.find((habit) => habitId === habit.id);
  if (!matchedObj.checkIns.includes(today)) {
    matchedObj.checkIns.push(today);
  } else {
    matchedObj.checkIns = matchedObj.checkIns.filter((label) => label !== today);
  }
}

// delete habit from aray
function deleteHabit(habitId) {
  habitListArray = habitListArray.filter((habit) => habitId !== habit.id);
}

//save array to local storage
function saveHabits() {
  localStorage.setItem("Habits", JSON.stringify(habitListArray));
}

// load habits from local storage
function loadHabits() {
  const savedHabits = localStorage.getItem("Habits");
  if (savedHabits) {
    try {
      const parsedArray = JSON.parse(savedHabits);
      if (Array.isArray(parsedArray)) {
        return parsedArray;
      } else {
        console.warn("Incorrect shape for saved habits. starting fresh");
        localStorage.removeItem("Habits");
        return [];
      }
    } catch {
      console.warn("Saved habits were corrupted. Starting fresh");
      return [];
    }
  }
  return [];
}

// get label for day of completed habit
function getDayLabel(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
}

function getStreak(dateList, currentDate) {
  let streak = 0;
  if (!dateList.includes(getDayLabel(currentDate))) {
    currentDate.setDate(currentDate.getDate() - 1);
  }
  while (dateList.includes(getDayLabel(currentDate))) {
    ++streak;
    currentDate.setDate(currentDate.getDate() - 1);
  }
  return streak;
}

// event listeners
habitListEl.addEventListener("click", updateHabitHandler);
habitFormEl.addEventListener("submit", formSubmitHandler);
render();
