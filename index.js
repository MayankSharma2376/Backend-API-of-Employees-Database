const express = require("express")
const dotenv = require("dotenv")
const mongoose = require("mongoose")

const app = require("./app")


dotenv.config({
    path: "./.env"
})

const connectDB = require("./src/config/database")


const startServer = async()=>{
    try{
        await connectDB();

        app.use(express.json())

        app.get("/", (req, res)=>{
           res.send("API is Working")
        })


        app.listen(process.env.PORT || 8000, ()=>{
            console.log(`Server is running on port ${process.env.PORT}`)
        })

    }catch(err){

        console.log("Server not Connected ", err)

    }
}


startServer();


