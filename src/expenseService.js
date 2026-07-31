const { v4: uuidv4 } = require("uuid");
const { readExpenses, writeExpenses } = require("./fileHandler");

function getAllExpenses(category) {

    const expenses = readExpenses();

    if (category) {
        return expenses.filter(
            expense =>
                expense.category.toLowerCase() === category.toLowerCase()
        );
    }

    return expenses;
}

function addExpense(expense) {

    const expenses = readExpenses();

    const newExpense = {
        id: uuidv4(),
        title: expense.title,
        amount: Number(expense.amount),
        category: expense.category,
        date: expense.date
    };

    expenses.push(newExpense);

    writeExpenses(expenses);

    return newExpense;
}

function getTotal(category) {

    const expenses = readExpenses();

    let filtered = expenses;

    if (category) {
        filtered = expenses.filter(
            expense =>
                expense.category.toLowerCase() === category.toLowerCase()
        );
    }

    const total = filtered.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);

    return total;
}

function deleteExpense(id) {

    const expenses = readExpenses();

    const index = expenses.findIndex(expense => expense.id === id);

    if (index === -1) {
        return false;
    }

    expenses.splice(index, 1);

    writeExpenses(expenses);

    return true;
}

module.exports = {
    getAllExpenses,
    addExpense,
    getTotal,
    deleteExpense
};