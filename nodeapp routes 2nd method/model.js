const mongoose = require('mongoose');

const UserDataSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
})

module.exports = mongoose.model('Users', UserDataSchema)