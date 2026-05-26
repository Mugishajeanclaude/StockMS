const StockIn = require("../models/stockinSchema");
const Item = require("../models/itemSchema"); // import your Item model

// Create StockIn
exports.createStockIn = async (req, res) => {
  try {
    const { itemId, quantity, unitPrice, supplier } = req.body;

    // 1️⃣ Find the item
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    // 2️⃣ Update item stock
    item.quantity = (item.quantity || 0) + Number(quantity);
    await item.save();

    // 3️⃣ Create StockIn record
    const stock = await StockIn.create({
      itemId,
      quantity,
      unitPrice,
      totalPrice: quantity * unitPrice,
      supplier,
      recordedBy: req.user?.id || null,
      date: new Date()
    });

    res.status(201).json(stock);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "StockIn failed" });
  }
};

// Read all StockIn
exports.getStockIn = async (req, res) => {
  try {
    const data = await StockIn.find().populate("itemId recordedBy");
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch StockIn" });
  }
};

// Delete StockIn
exports.deleteStockIn = async (req, res) => {
  try {
    const stock = await StockIn.findByIdAndDelete(req.params.id);
    if (!stock) return res.status(404).json({ message: "Stock not found" });

    // Optionally reduce stock when deleting a StockIn
    const item = await Item.findById(stock.itemId);
    if (item) {
      item.quantity -= stock.quantity;
      if (item.quantity < 0) item.quantity = 0; // prevent negative stock
      await item.save();
    }

    res.json({ message: "Stock deleted!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
};