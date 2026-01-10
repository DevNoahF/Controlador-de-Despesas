const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");


let transactions = JSON.parse(localStorage.getItem("transactions")) || []; //  faz com que os dados persistam mesmo após o reload da página

transactionFormEl.addEventListener("submit",addTransaction); // faz com que o formulário envie os dados

updateTransactions();
updateSummary();

function addTransaction(e) { 
    e.preventDefault();

    // validacao
    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value.trim());

    if (!description || Number.isNaN(amount)) {
        return; // evita inserir dados inválidos
    }

    console.log(typeof amount); // verificar o tipo de dado

    transactions.push({
        id:Date.now(),
        description:description,
        amount:amount
    })
    localStorage.setItem("transactions",JSON.stringify(transactions)); // atualiza o localStorage com a nova transação

    updateTransactions()
    updateSummary()

    transactionFormEl.reset() // limpa o formulário após o envio
}

function formatCurrency(value) {
    if (Number.isNaN(value)) return "R$ 0,00";
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function updateTransactions() {
    transactionListEl.innerHTML = ""; // limpa a lista antes de atualizar

    const sortedTransactions = [...transactions].reverse(); // mostra as transações mais recentes no topo

    sortedTransactions.forEach(transaction => {
        const transactionEl = createTransactionElement(transaction);
        transactionListEl.appendChild(transactionEl);
    })
    return transactionListEl;
}

function createTransactionElement(transaction) {
    const li = document.createElement("li");
    li.classList.add("transaction");
    const type = transaction.amount > 0 ? "income" : "expense";
    const sign = transaction.amount > 0 ? "+" : "-";
    const formattedAmount = `${sign} ${formatCurrency(Math.abs(transaction.amount))}`;
    li.classList.add(type);

    li.innerHTML = ` 
        <div class="transaction-content">
            <span class="description">${transaction.description}</span>
            <div class="amount-wrapper">
                <span class="amount">${formattedAmount}</span>
                <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
            </div>
        </div>
        `; // adiciona o botão de deletar com a função removeTransaction
    
    return li;
}

function updateSummary() {
    const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);
    const income = transactions.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => t.amount < 0).reduce((acc, t) => acc + t.amount, 0);

    balanceEl.textContent = formatCurrency(balance);
    incomeAmountEl.textContent = formatCurrency(income);
    expenseAmountEl.textContent = formatCurrency(Math.abs(expenses));
}

function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateTransactions();
    updateSummary();
}

// inicializa a página
updateTransactions();
updateSummary();