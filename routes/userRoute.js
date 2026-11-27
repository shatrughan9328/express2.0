const express=require('express')
const routes=express.Router();
const User=require('../models/User')

//POST api
routes.post('/register',async(req,res)=>{

    try{
        const data=await new User(req.body);
        data.save();
        res.json("Registartion Successfullly")
    }catch(a){
        console.log(a)
        res.json("server crashed")
    }
})

module.exports=routes;
