const Item = require("../models/itemSchema");

//Create
exports.createItem = async (req,res) => {
    const item = await Item.create(req.body);
    res.json(item)
};

//Read all
exports.getItems = async (req,res) => {
    const items = await Item.find();
    res.json(items);
}

//Read one 
exports.getItem = async (req,res) => {
    const item = await Item.findById(req.params.id);
    res.json(item);
}

//Update
exports.updateItem = async (req,res) => {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {returnDocument: "after"});
    res.json(item);
}

//Delete
exports.deleteItem = async (req,res) => {
    await Item.findByIdAndDelete(req.params.id);
    res.json({message:"Item deleted!"});
}