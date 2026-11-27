const mongoose=require('mongoose')

const mongoDB=()=>{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("database connected");
    }).catch(()=>{
        console.log("db is not connected")
    })
}

module.exports=mongoDB;