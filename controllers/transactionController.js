const Transaction = require('../models/Transaction');

exports.getSummary = async (req, res) => {

   try {

      const transactions = await Transaction.find({
         user: req.user.id
      });

      let totalIncome = 0;
      let totalExpense = 0;

      transactions.forEach((transaction) => {

         if (transaction.type === 'income') {
            totalIncome += transaction.amount;
         } else {
            totalExpense += transaction.amount;
         }

      });

      const balance = totalIncome - totalExpense;

      res.status(200).json({
         totalIncome,
         totalExpense,
         balance
      });

   } catch (error) {

      res.status(500).json({
         message: error.message
      });

   }

};

exports.addTransaction = async (req, res) => {

   try {

      const {
         type,
         title,
         amount,
         category,
         notes
      } = req.body;

      const transaction = await Transaction.create({

         user: req.user.id,
         type,
         title,
         amount,
         category,
         notes

      });

      res.status(201).json(transaction);

   } catch (error) {

      res.status(500).json({
         message: error.message
      });

   }

};

exports.getTransactions = async (req, res) => {

   try {

      const transactions = await Transaction.find({
         user: req.user.id
      }).sort({ createdAt: -1 });

      res.status(200).json(transactions);

   } catch (error) {

      res.status(500).json({
         message: error.message
      });

   }

};

exports.updateTransaction = async (req, res) => {

   try {

      const transaction = await Transaction.findById(req.params.id);

      if (!transaction) {

         return res.status(404).json({
            message: 'Transaction not found'
         });

      }

      // Ownership check
      if (transaction.user.toString() !== req.user.id) {

         return res.status(401).json({
            message: 'Not authorized'
         });

      }

      const updatedTransaction = await Transaction.findByIdAndUpdate(

         req.params.id,

         req.body,

         {
            new: true
         }

      );

      res.status(200).json(updatedTransaction);

   } catch (error) {

      res.status(500).json({
         message: error.message
      });

   }

};

exports.deleteTransaction = async (req, res) => {

   try {

      const transaction = await Transaction.findById(req.params.id);

      if (!transaction) {

         return res.status(404).json({
            message: 'Transaction not found'
         });

      }

      // Ownership validation
      if (transaction.user.toString() !== req.user.id) {

         return res.status(401).json({
            message: 'Not authorized'
         });

      }

      await transaction.deleteOne();

      res.status(200).json({
         message: 'Transaction deleted successfully'
      });

   } catch (error) {

      res.status(500).json({
         message: error.message
      });

   }

};