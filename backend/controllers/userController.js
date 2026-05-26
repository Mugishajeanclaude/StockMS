const User = require("../models/userSchema")

//Create
exports.createUser = async (req,res) => {
    const user = await User.create(req.body);
    res.json(user);
}


//Read
exports.getUsers =  async(req,res) => {
    const users = await User.find();
    res.json(users);
}

exports.getUser = async(req,res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
}

//Update 
exports.updateUser = async(req,res) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {returnDocument: "after"});
    res.json(user);
}

//Delete
exports.deleteUser = async(req,res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({message: "User Deleted!"});
}