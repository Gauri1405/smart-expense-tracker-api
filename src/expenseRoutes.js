/**
 * @swagger
 * /expenses:
 *   get:
 *     summary: Get all expenses
 *     responses:
 *       200:
 *         description: List of expenses
 */

/**
 * @swagger
 * /expenses:
 *   post:
 *     summary: Add a new expense
 *     responses:
 *       201:
 *         description: Expense created
 */

/**
 * @swagger
 * /expenses/total:
 *   get:
 *     summary: Get total expenses
 *     responses:
 *       200:
 *         description: Total amount
 */

/**
 * @swagger
 * /expenses/{id}:
 *   delete:
 *     summary: Delete an expense
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Expense deleted
 */


const express = require("express");

const router = express.Router();

const expenseController = require("./expenseController");

router.get("/total", expenseController.getTotal);

router.get("/", expenseController.getExpenses);

router.post("/", expenseController.createExpense);

router.delete("/:id", expenseController.deleteExpense);

module.exports = router;