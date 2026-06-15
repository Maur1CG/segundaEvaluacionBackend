import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/littleCaesarDB")

const connection = mongoose.connection;

connection.once("open", ()=>{
    console.log("DB is connected")
})

connection.on("disconnected", ()=>{
    console.log("Error found"+error)
})