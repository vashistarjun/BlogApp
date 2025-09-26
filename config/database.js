const mongoose=require('mongoose')
require("dotenv").config();
const connectDB=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("database connected successfully")})
    .catch((err)=>{
        console.log("failed to connect Database")
    })
}
module.exports=connectDB