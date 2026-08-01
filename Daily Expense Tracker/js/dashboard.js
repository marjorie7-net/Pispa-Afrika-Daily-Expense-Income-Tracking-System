// ==========================================
// PISPA AFRIKA DASHBOARD
// dashboard.js - PART 1
// ==========================================

// -----------------------------
// ELEMENTS
// -----------------------------

const currentDate = document.getElementById("currentDate");

const type = document.getElementById("type");
const category = document.getElementById("category");
const amount = document.getElementById("amount");
const date = document.getElementById("date");
const description = document.getElementById("description");

const saveButton = document.getElementById("saveRecord");
const cancelButton = document.getElementById("cancelRecord");

const tableBody = document.getElementById("recordsTable");

const toast = document.getElementById("toast");

// -----------------------------
// RECORD STORAGE
// -----------------------------

let records = JSON.parse(localStorage.getItem("pispaRecords")) || [];

// -----------------------------
// DISPLAY TODAY'S DATE
// -----------------------------

function showCurrentDate() {

    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    currentDate.textContent = today.toLocaleDateString("en-UG", options);

}

showCurrentDate();

// -----------------------------
// DEFAULT DATE
// -----------------------------

date.valueAsDate = new Date();

// -----------------------------
// SAVE RECORD
// -----------------------------

saveButton.addEventListener("click", saveRecord);

function saveRecord() {

    if (amount.value.trim() === "") {

        alert("Please enter an amount.");

        return;

    }

    const record = {

        id: Date.now(),

        type: type.value,

        category: category.value,

        amount: Number(amount.value),

        date: date.value,

        description: description.value

    };

    records.push(record);

    saveToStorage();

addRecordToTable(record);

updateTotals();

showToast();

clearForm();

}

// -----------------------------
// SAVE LOCAL STORAGE
// -----------------------------

function saveToStorage() {

    localStorage.setItem(
        "pispaRecords",
        JSON.stringify(records)
    );

}

// -----------------------------
// LOAD RECORDS
// -----------------------------

function loadRecords() {

    tableBody.innerHTML = "";

    records.forEach(record => {

        addRecordToTable(record);

    });

}

loadRecords();

updateTotals();

// -----------------------------
// ADD RECORD TO TABLE
// -----------------------------

function addRecordToTable(record) {

    const row = document.createElement("tr");

    row.innerHTML = `

        <td>${formatDate(record.date)}</td>

        <td>${record.type}</td>

        <td>${record.category}</td>

        <td>${formatMoney(record.amount)}</td>

    `;

    tableBody.prepend(row);

    // -----------------------------
// UPDATE TOTALS
// -----------------------------

function updateTotals() {

    let todayIncomeTotal = 0;
    let todayExpenseTotal = 0;

    let weekIncomeTotal = 0;
    let weekExpenseTotal = 0;

    const today = new Date();

    const todayString = today.toISOString().split("T")[0];

    // Beginning of current week (Monday)

    const firstDay = new Date(today);

    let day = firstDay.getDay();

    if(day === 0){
        day = 7;
    }

    firstDay.setDate(today.getDate() - day + 1);

    firstDay.setHours(0,0,0,0);

    records.forEach(record => {

        const recordDate = new Date(record.date);

        // --------------------
        // TODAY
        // --------------------

        if(record.date === todayString){

            if(record.type === "Income"){

                todayIncomeTotal += record.amount;

            }else{

                todayExpenseTotal += record.amount;

            }

        }

        // --------------------
        // THIS WEEK
        // --------------------

        if(recordDate >= firstDay){

            if(record.type === "Income"){

                weekIncomeTotal += record.amount;

            }else{

                weekExpenseTotal += record.amount;

            }

        }

    });

    // Today's totals

    todayIncome.textContent = formatMoney(todayIncomeTotal);

    todayExpense.textContent = formatMoney(todayExpenseTotal);

    todayNet.textContent = formatMoney(
        todayIncomeTotal - todayExpenseTotal
    );

    // Weekly totals

    weekIncome.textContent = formatMoney(weekIncomeTotal);

    weekExpense.textContent = formatMoney(weekExpenseTotal);

    weekNet.textContent = formatMoney(
        weekIncomeTotal - weekExpenseTotal
    );

}

}

// -----------------------------
// FORMAT MONEY
// -----------------------------

function formatMoney(value) {

    return "UGX " + value.toLocaleString();

}

// -----------------------------
// FORMAT DATE
// -----------------------------

function formatDate(dateString) {

    const d = new Date(dateString);

    return d.toLocaleDateString("en-GB");

}

// -----------------------------
// CLEAR FORM
// -----------------------------

function clearForm() {

    amount.value = "";

    description.value = "";

    type.selectedIndex = 0;

    category.selectedIndex = 0;

    date.valueAsDate = new Date();

}

// -----------------------------
// CANCEL BUTTON
// -----------------------------

cancelButton.addEventListener("click", clearForm);

// -----------------------------
// TOAST
// -----------------------------

function showToast() {

    toast.style.display = "block";

    setTimeout(() => {

        toast.style.display = "none";

    }, 3000);

    // -----------------------------
// SUMMARY CARDS
// -----------------------------

const todayIncome = document.getElementById("todayIncome");
const todayExpense = document.getElementById("todayExpense");
const todayNet = document.getElementById("todayNet");

const weekIncome = document.getElementById("weekIncome");
const weekExpense = document.getElementById("weekExpense");
const weekNet = document.getElementById("weekNet");
}