const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const User = require('./models/User');

dotenv.config({path:"./config/.env"})

const app = express();

app.use(express.json());

mongoose.connect(process.env.MongoURI)
.then(()=>{
    console.log("MongoDB Connected")
})
.catch((err)=>{
    console.log(err)
})


app.get("/users",async(req,res)=>{
    try{
        const users = await User.find();

        res.status(200).json(users)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
})

app.post("/users",async(req,res)=>{
    try{
        const  newUser = new User(req.body) 

        const saveUser = await newUser.save();

        res.status(200).json(saveUser)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
})

app.put('/users/:id',async(req,res)=>{
    try{
        const updateUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        if(!updateUser){
            return res.status(404).json({message: "User not found"})
        }

        res.status(200).json(updateUser)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
})


app.delete('/users/:id',async(req,res)=>{
    try{
        const deleteUser =await User.findByIdAndDelete(req.params.id)
  

    if(!deleteUser){
        return res.status(404).json({message: "User not found"})
    }
    res.status(200).json({message: "User deleted successfully"})
      }catch(err){
        res.status(500).json({message: err.message})
      }
})


const Port  = process.env.Port;

app.listen(Port,()=>{
    console.log(`Server is running on port ${Port}`)    
})