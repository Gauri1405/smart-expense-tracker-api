const expenseService = require("./expenseService");

function getExpenses(req, res) {

    const category = req.query.category;

    const expenses = expenseService.getAllExpenses(category);

    res.status(200).json(expenses);
}

function createExpense(req, res) {

    const { title, amount, category, date } = req.body;

    if (!title || !amount || !category || !date) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (Number(amount) <= 0) {
        return res.status(400).json({
            message: "Amount must be greater than 0"
        });
    }

    if (isNaN(Date.parse(date))) {
        return res.status(400).json({
            message: "Invalid date"
        });
    }

    const expense = expenseService.addExpense({
        title,
        amount,
        category,
        date
    });

    res.status(201).json(expense);
}

function getTotal(req, res) {

    const category = req.query.category;

    const total = expenseService.getTotal(category);

    if (category) {
        return res.json({
            category,
            total
        });
    }

    res.json({
        total
    });
}

function deleteExpense(req, res) {

    const id = req.params.id;

    const deleted = expenseService.deleteExpense(id);

    if (!deleted) {
        return res.status(404).json({
            message: "Expense not found"
        });
    }

    res.status(200).json({
        message: "Expense deleted successfully"
    });
}

module.exports = {
    getExpenses,
    createExpense,
    getTotal,
    deleteExpense
};