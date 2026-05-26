const mongoose = require("mongoose");

const stockinSchema = new mongoose.Schema({
    itemId: {type: mongoose.Schema.Types.ObjectId, ref:"Item"},
    quantity: Number,
    unitPrice: Number,
    totalPrice: Number,
    supplier: String,
    recordedBy: {type: mongoose.Schema.Types.ObjectId, ref:"Users"},
    date: Date
}, {timestamps: true});

const model = mongoose.model("StockIn", stockinSchema);

module.exports = model;