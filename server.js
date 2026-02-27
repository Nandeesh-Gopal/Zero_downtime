const express= require("express")

const app=express();

app.listen(3000,()=>{
    console.log("server is running on the port 3000")
})

app.get("/",(req,res)=>{
    console.log("this is get request rehman dakit v1")
    res.send("this is get request rehman dakit v1")

})

app.health("/health",(req,res)=>{
    res.status(200)
})