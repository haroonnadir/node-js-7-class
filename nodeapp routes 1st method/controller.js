const express = require('express');
const router = express.Router();
const User = require('./model');

// create => post => req.body
exports.createuser = async (req,res) => {
    const Users = await User.create(req.body);
    res.json(Users)
}

// read => find() => req.params.id
exports.readUsers = async (req,res) => {
    const Users = await User.find(req.params.id);
    res.json(Users)
}

// update => findByIdAndUpdate => req.params.id
exports.updateUsers = async (req,res) => {
    const Users = await User.findByIdAndUpdate(req.params.id);
    res.json(Users)
}

// delete users => findByIdAndDeleted => req.params.id
exports.deleteuser = async (req,res) => {
    const Users = await User.findByIdAndDelete(req.params.id);
    res.json(Users)
}