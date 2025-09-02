const express = require('express');
const app = express();
const userModel = require("./models/user");
const connectDb = require('./config/db');
const morgan = require('morgan');
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));

app.set("view engine",'ejs');


app.get('/',(req,res)=>{
  res.render('index');
});

app.get('/register',(req,res)=>{
  res.render('register');
});

// CRUD:- CREATE
app.post('/register',async (req,res)=>{
  const {username,email,password} = req.body;
  const newUser = await userModel.create({
    username:username,
    email:email,
    password:password,
  });
  res.send(newUser);
});

// CRUD:- READ
app.get('/get-users',(req,res)=>{

  userModel.findOne({
    username:'b'
  }).then((user)=>{
    console.log(user);
    
    res.send(user);
    
  })
});

// CRUD:- UPDATE
app.get('/update',async (req,res)=>{
  
  await userModel.findOneAndUpdate(
    {username:'a'},
    {email:'d@gamil.com'});
    res.send('updated email');
});

app.get('/delete',async (req,res)=>{
  await userModel.findOneAndDelete({username:'a'});
  res.send("user deleted")
});

app.post('/get-form-data',(req,res)=>{
  console.log(req.body);
  res.send('data recieved');
});


const port = process.env.PORT || 1000
app.listen(port,()=> console.log(`server running on ${port}`));