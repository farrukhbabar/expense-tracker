const form = document.getElementById("form");
const inputText = document.getElementById("inputText");
const inputAmount = document.getElementById("inputAmount");
const totalMoney = document.getElementById("totalMoney");
const income = document.querySelector(".income");
const expense = document.querySelector(".expense");
const transactionList = document.getElementById("list");

// Initialize transactions array
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Update UI
function updateUI() {
  // Update total balance
  const total = transactions.reduce((acc, curr) => acc + curr.amount, 0);
  totalMoney.textContent = `$${total}`;

  // Calculate income and expense
  const incomeAmount = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, curr) => acc + curr.amount, 0);
  const expenseAmount = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, curr) => acc + curr.amount, 0);

  income.textContent = `$${incomeAmount}`;
  expense.textContent = `$${Math.abs(expenseAmount)}`;

  // Clear the list and add updated transactions
  transactionList.innerHTML = "";
  transactions.forEach((transaction, index) => {
    const li = document.createElement("li");
    li.classList.add("itemList");

    li.innerHTML = `
            <p class="items">${transaction.category} <span>$${transaction.amount}</span></p>
            <button class="dlt-Btn" onclick="deleteTransaction(${index})">x</button>
        `;
    transactionList.appendChild(li);
  });
}

// Handle form submission
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const category = inputText.value.trim();
  const amount = parseFloat(inputAmount.value.trim());

  if (category && !isNaN(amount)) {
    // Add new transaction
    const transaction = {
      category,
      amount,
    };
    transactions.push(transaction);

    // Save to local storage
    localStorage.setItem("transactions", JSON.stringify(transactions));

    // Reset form inputs
    inputText.value = "";
    inputAmount.value = "";

    // Update UI
    updateUI();
  } else {
    alert("Please enter valid category and amount");
  }
});

// Delete transaction
function deleteTransaction(index) {
  transactions.splice(index, 1);

  // Save updated transactions to local storage
  localStorage.setItem("transactions", JSON.stringify(transactions));

  // Update UI
  updateUI();
}

// Initial UI update
updateUI();
