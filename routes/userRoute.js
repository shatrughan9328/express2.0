const express=require('express')
const routes=express.Router();
const User=require('../models/User')
const transporter=require('../utils/sendMail');

//POST api
routes.post('/register',async(req,res)=>{

    try{

        const data=await new User(req.body);
        await data.save();

        await transporter.sendMail({

            from:process.env.SMTP_USER,
            to:data.email,
            subject:"Registration Successful",

            html:`
                <h2>Welcome ${data.name}</h2>
                <p>Your registration is successful</p>
            `

        });

        res.json("Registration Successfully")

    }catch(error){

    console.log("ERROR:", error);

    res.status(500).json({
        message: "Server crashed",
        error: error.message
    });

}
})

module.exports=routes;