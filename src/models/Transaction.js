const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['credit', 'debit'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  runningBalance: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Pre-save middleware to calculate running balance
transactionSchema.pre('save', async function(next) {
  try {
    if (this.isNew) {
      const lastTransaction = await this.constructor.findOne({}, {}, { sort: { 'date': -1 } });
      let previousBalance = lastTransaction ? lastTransaction.runningBalance : 0;
      
      this.runningBalance = this.type === 'credit' 
        ? previousBalance + this.amount 
        : previousBalance - this.amount;
    }
    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model('Transaction', transactionSchema);