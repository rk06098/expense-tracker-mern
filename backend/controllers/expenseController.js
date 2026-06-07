const Expense = require("../models/Expense");

// Add Expense
const addExpense = async (req, res) => {
    try {

        const expense = await Expense.create({

            ...req.body,

            user: req.user.id

        });

        res.status(201).json(expense);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get All Expenses
const getExpenses = async (req, res) => {

    try {

        const expenses = await Expense
            .find({
                user: req.user.id
            })
            .sort({
                createdAt: -1
            });

        res.json(expenses);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Expense
const deleteExpense = async (req, res) => {

    try {

        const expense = await Expense.findOneAndDelete({

            _id: req.params.id,

            user: req.user.id

        });

        if (!expense) {

            return res.status(404).json({
                message: "Expense Not Found"
            });

        }

        res.json({
            message: "Expense Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Update Expense
const updateExpense = async (req, res) => {

    try {

        const expense = await Expense.findOneAndUpdate(

            {

                _id: req.params.id,

                user: req.user.id

            },

            req.body,

            {

                new: true

            }

        );

        if (!expense) {

            return res.status(404).json({

                message: "Expense Not Found"

            });

        }

        res.json(expense);

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

module.exports = {

    addExpense,

    getExpenses,

    deleteExpense,

    updateExpense

};