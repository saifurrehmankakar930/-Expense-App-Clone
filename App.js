const remarksInput = document.querySelector("#remarks");
const ol = document.querySelector("#ol");
const category = document.querySelector("#language");
const total = document.querySelector("#total");
const price = document.querySelector("#price");

// LocalStorage سے data لوڈ کرنا
let allTodos = JSON.parse(localStorage.getItem("expenses")) || [];

// ================= Render Function =================
function renderTodo() {
  ol.innerHTML = "";
  
  for (let i = 0; i < allTodos.length; i++) {
    ol.innerHTML += `
      <li>
        <strong>${allTodos[i].category}</strong>
        (${allTodos[i].remarks})
        - Rs ${allTodos[i].amount}
        <br>
        <small>${allTodos[i].date}</small>

        <div class="actions">
          <button onclick="deleteTodo(${i})">Delete</button>
          <button onclick="editTodo(${i})">Edit</button>
        </div>
      </li>
    `;
  }
}

// ================= Date =================
function getTodayDate() {
  const date = new Date();
  return `${date.getDate()} ${date.toLocaleString("default", {
    month: "short",
  })} ${date.getFullYear()}`;
}

// ================= Add Expense =================
function addTodo() {
  if (price.value === "" || remarksInput.value === "") {
    alert("براہِ کرم تمام خانے بھریں");
    return;
  }
  
  const expense = {
    category: category.value,
    remarks: remarksInput.value,
    amount: Number(price.value),
    date: getTodayDate(),
  };
  
  allTodos.push(expense);
  saveAndUpdate();
  
  price.value = "";
  remarksInput.value = "";
}

// ================= Delete =================
function deleteTodo(index) {
  allTodos.splice(index, 1);
  saveAndUpdate();
}

// ================= Edit =================
function editTodo(index) {
  const newAmount = prompt(
    "نیا Amount درج کریں",
    allTodos[index].amount
  );
  const newRemarks = prompt(
    "نئے Remarks درج کریں",
    allTodos[index].remarks
  );
  
  if (newAmount !== null && newRemarks !== null) {
    allTodos[index].amount = Number(newAmount);
    allTodos[index].remarks = newRemarks;
    saveAndUpdate();
  }
}

// ================= Total =================
function totalExpense() {
  let sum = 0;
  
  for (let i = 0; i < allTodos.length; i++) {
    sum += allTodos[i].amount;
  }
  
  total.innerHTML = "Total Expense: Rs " + sum;
}

// ================= LocalStorage Save =================
function saveAndUpdate() {
  localStorage.setItem("expenses", JSON.stringify(allTodos));
  renderTodo();
  totalExpense();
}

// Page load پر
renderTodo();
totalExpense();