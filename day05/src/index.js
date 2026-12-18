const express=require('express')
const app=express()
require('dotenv').config()
const main=require('./config/db')
const cookieparser=require('cookie-parser')
const authRouter=require("./routes/userAuth")
const redisClient = require("./config/redis");
const problemRouter=require("./routes/problemCreator")
app.use(express.json());
app.use(cookieparser())
 
app.use((req, res, next) => {
    console.log("Incoming Request:", req.method, req.url);
    next();
});

app.use('/user',authRouter)
app.use('/problem',problemRouter)

const InitializeConnection=async()=>{
    try{
        await Promise.all([main(),redisClient.connect()])
        console.log("db connected")

        app.listen(process.env.port_number,()=>{
        console.log("server listening at port number:"+process.env.port_number)
        })

    }
    catch(err)
    {
        console.log("Error:"+err)

    }

}

InitializeConnection()


 

