const Transaction = require('../models/Transaction');
const { logger } = require('../utils/logger');

const transactionController = {
  // Get all transactions sorted by date (latest first)
  getAllTransactions: async (req, res, next) => {
    try {
      const transactions = await Transaction.find()
        .sort({ date: -1 });
      res.json(transactions);
    } catch (error) {
      logger.error('Error fetching transactions:', error);
      next(error);
    }
  },

  // Create a new transaction
  createTransaction: async (req, res, next) => {
    try {
      const { type, amount, description } = req.body;
      
      if (!type || !['credit', 'debit'].includes(type)) {
        throw new Error('Invalid transaction type. Must be credit or debit.');
      }

      if (!amount || amount <= 0) {
        throw new Error('Amount must be greater than 0.');
      }

      if (!description || description.trim() === '') {
        throw new Error('Description is required.');
      }

      const transaction = new Transaction({
        type,
        amount: Number(amount),
        description: description.trim(),
        date: new Date()
      });

      const savedTransaction = await transaction.save();
      logger.info(`New ${type} transaction created: ${amount}`);
      res.status(201).json(savedTransaction);
    } catch (error) {
      logger.error('Error creating transaction:', error);
      res.status(400).json({ 
        error: true, 
        message: error.message || 'Failed to create transaction' 
      });
    }
  }
};

module.exports = transactionController;