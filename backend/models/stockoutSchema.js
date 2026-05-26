const mongoose = require("mongoose");

const stockoutSchema = new mongoose.Schema({
    itemId: {type: mongoose.Schema.Types.ObjectId, ref:"Item"},
    quantity: Number,
    receiver: String,
    reason: String,
    recordedBy: {type: mongoose.Schema.Types.ObjectId, ref:"Users"},
    date: Date
}, {timestamps: true});

const model = mongoose.model("StockOut", stockoutSchema);

module.exports = model;