const express= require('express')
const PORT=process.env.PORT || 3000
const app=express()
app.use(express.json())
const router=require("./routes/router")
app.use("/api/v1",router)



const dbConnect= require("./config/database")
dbConnect()

app.listen(PORT,()=>{
    console.log(`app is successfully running on port number ${PORT}`)
})
