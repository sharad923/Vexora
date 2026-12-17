const User = require("../models/user")
const validate=require("../utils/validator")
const bcrypt=require("bcrypt")
const jwt=require('jsonwebtoken')
const userMiddleware=require("../middleware/userMiddleware")
const redisClient = require("../config/redis")
const register=async (req,res)=>{

    try{
        validate(req.body)

        const { firstName,emailId,password}=req.body
        req.body.role='user'

         console.log("2. Request body received");


        req.body.password=await bcrypt.hash(password,10);

        const user=await User.create(req.body);

        const token=jwt.sign({_id:user._id,emailID:emailId,role:'user'},process.env.JWT_KEY,{expiresIn:3600})
        res.cookie('token',token,{maxAge:60*60*1000})

        console.log("3. Registration logic completed");


        res.status(201).send("user registered sucessfully")

    }
    catch(err){
        res.status(400).send("Error:"+err)

    }
}

const login=async (req,res)=>{
    try{
        const {emailId,password}=req.body;
        if(!emailId)
            throw new Error("EmailID is not defined")
        if(!password)
            throw new Error("password is missing")

        const user=await User.findOne({emailId});

        const match=await bcrypt.compare(password,user.password);

        if(!match)
            throw new Error("password is wrong")

        const token=jwt.sign({_id:user._id,emailID:emailId,role:user.role},process.env.JWT_KEY,{expiresIn:3600})
        res.cookie('token',token,{maxAge:60*60*1000})
        res.status(200).send("logged In Succefully")
    }
    catch(err)
    {
        res.status(401).send("Error"+err)
    }

}

const logout=async (req,res)=>{
    try{
        const {token}=req.cookies
        const payload=jwt.decode(token)
        await redisClient.set(`token:${token}`,'Blocked')
        await redisClient.expireAt(`token:${token}`,payload.exp)
        
        //token add kr dunga redis ke bloacklist mae
        //ccokies ko clear kar dena..

        res.cookie("token",null,{expires:new Date(Date.now())})
        res.send("logged out successfully")
    }
    catch(err)
    {
        res.status(503).send("Error"+err)
    }
}

const adminRegister=async(req,res)=>{

    try{
        validate(req.body)

        const { firstName,emailId,password}=req.body
        req.body.role='admin'

         console.log("2. Request body received");


        req.body.password=await bcrypt.hash(password,10);

        const user=await User.create(req.body);

        const token=jwt.sign({_id:user._id,emailID:emailId,role:'user'},process.env.JWT_KEY,{expiresIn:3600})
        res.cookie('token',token,{maxAge:60*60*1000})

        console.log("3. Registration logic completed");


        res.status(201).send("admin registered sucessfully")

    }
    catch(err){
        res.status(400).send("Error:"+err)

    }

}



module.exports={register,login,logout,adminRegister}