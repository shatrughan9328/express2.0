const express=require('express');
const mongoDB=require('./config/db');
const app=express();
const dotenv=require('dotenv')
dotenv.config();
mongoDB();
app.use(express.json());

// apis started
app.use('/api/user',require('./routes/userRoute'))
//apis ended
app.listen(process.env.PORT,()=>{
    console.log("server is running");
})