const mongoose = require('mongoose');

const connectDb = mongoose.connect("mongodb://127.0.0.1:27017/user-data").then(()=>{
  console.log("connected to the data base");
}).catch((err)=>{
  console.log("connection failed",err);
});


module.exports = connectDb;