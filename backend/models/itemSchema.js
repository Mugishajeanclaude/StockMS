const mongoose = require("mongoose");

const itemSchema = mongoose.Schema({
    itemName: String,
    category: String,
    unit: String,
    quantity: {type:Number, default: 0},
    description: String
}, {timestamps: true});

const model = mongoose.model("Item", itemSchema);

module.exports = model;