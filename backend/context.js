const mongoose=require('mongoose');

const text = require("./text.js")

const userSchema = new mongoose.Schema({
  name: String,
  age: Number
});
let text = mongoose.model('texts', userSchema);

module.exports=text;
