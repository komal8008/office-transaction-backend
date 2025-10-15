const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const transactionController = require('../controllers/transactionController');

// Validation middleware
const validateTransaction = [
  body('type')
    .isIn(['credit', 'debit'])
    .withMessage('Transaction type must be either credit or debit'),
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number'),
  body('description')
    .notEmpty()
    .withMessage('Description is required')
    .trim()
    .escape()
];

// Routes
router.get('/', transactionController.getAllTransactions);
router.post('/', validateTransaction, transactionController.createTransaction);

module.exports = router;