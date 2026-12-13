const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");
const submitBtn = document.getElementById("submitBtn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let editId = null;

function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateSummary() {
  let income = 0;
  let expense = 0;

  transactions.forEach(function (transaction) {
    if (transaction.type === "income") {
      income += transaction.amount;
    } else {
      expense += transaction.amount;
    }
  });

  let balance = income - expense;

  balanceDisplay.innerText = "₹" + balance.toFixed(2);
  incomeDisplay.innerText = "₹" + income.toFixed(2);
  expenseDisplay.innerText = "₹" + expense.toFixed(2);
}

function displayTransactions() {
  transactionList.innerHTML = "";

  if (transactions.length === 0) {
    transactionList.innerHTML =
      '<li class="empty-message">No transactions yet!</li>';
  }

  transactions.forEach(function (transaction) {
    const li = document.createElement("li");
    li.className = "transaction";

    const info = document.createElement("div");
    info.className = "transaction-info";

    const title = document.createElement("h4");
    title.innerText = transaction.description;

    const type = document.createElement("p");
    type.innerText = transaction.type;

    info.appendChild(title);
    info.appendChild(type);

    const amount = document.createElement("span");

    if (transaction.type === "income") {
      amount.innerText = "+₹" + transaction.amount.toFixed(2);
      amount.className = "amount-income";
    } else {
      amount.innerText = "-₹" + transaction.amount.toFixed(2);
      amount.className = "amount-expense";
    }

    const actions = document.createElement("div");
    actions.className = "transaction-actions";

    const editButton = document.createElement("button");
    editButton.innerText = "Edit";
    editButton.className = "edit-btn";

    editButton.addEventListener("click", function () {
      editTransaction(transaction.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function () {
      deleteTransaction(transaction.id);
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    li.appendChild(info);
    li.appendChild(amount);
    li.appendChild(actions);

    transactionList.appendChild(li);
  });

  updateSummary();
}

transactionForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;

  if (description === "" || !Number.isFinite(amount) || amount <= 0) {
    alert("Please enter a valid description and amount!");
    return;
  }

  if (editId !== null) {
    const transaction = transactions.find(function (item) {
      return item.id === editId;
    });

    if (transaction) {
      transaction.description = description;
      transaction.amount = amount;
      transaction.type = type;
    }

    editId = null;
    submitBtn.innerText = "Add Transaction";
  } else {
    const newTransaction = {
      id: Date.now().toString(),
      description: description,
      amount: amount,
      type: type,
    };

    transactions.push(newTransaction);
  }

  saveTransactions();
  displayTransactions();

  transactionForm.reset();
});

function editTransaction(id) {
  const transaction = transactions.find(function (item) {
    return item.id === id;
  });

  if (transaction) {
    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    typeInput.value = transaction.type;

    editId = id;
    submitBtn.innerText = "Update Transaction";
  }
}

function deleteTransaction(id) {
  transactions = transactions.filter(function (item) {
    return item.id !== id;
  });

  if (editId === id) {
    editId = null;
    transactionForm.reset();
    submitBtn.innerText = "Add Transaction";
  }

  saveTransactions();
  displayTransactions();
}

displayTransactions();
