
const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/add-expense', verifyToken, expenseController.addExpense);
router.get('/get-expenses', verifyToken, expenseController.getExpenses);
router.delete('/delete-expense/:id', verifyToken, expenseController.deleteExpense);

module.exports = router;
