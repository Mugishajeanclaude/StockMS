const StockOut = require("../models/stockoutSchema");
const Item = require("../models/itemSchema"); // your Item model

// Create StockOut
exports.createStockOut = async (req, res) => {
  try {
    const { itemId, quantity, receiver, reason, recordedBy } = req.body;

    // Find the item
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found!" });

    // Check if enough stock
    if ((item.quantity || 0) < req.body.quantity) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    item.quantity = item.quantity - Number(req.body.quantity);
    await item.save();

    // Create StockOut record
    const stockOut = await StockOut.create({
      itemId,
      quantity,
      receiver,
      reason,
      recordedBy,
      date: new Date()
    });

    res.json(stockOut);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create StockOut" });
  }
};

// Get all StockOut
exports.getStockOut = async (req, res) => {
  try {
    const data = await StockOut.find().populate("itemId recordedBy");
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch StockOut records" });
  }
};

// Delete StockOut
exports.deleteStockOut = async (req, res) => {
  try {
    const stock = await StockOut.findByIdAndDelete(req.params.id);
    if (!stock) return res.status(404).json({ message: "StockOut not found!" });

    // Optionally, add back the stock if needed
    const item = await Item.findById(stock.itemId);
    if (item) {
      item.quantity += stock.quantity;
      await item.save();
    }

    res.json({ message: "StockOut deleted and stock updated!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete StockOut" });
  }
};