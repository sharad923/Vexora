const User = require("../models/user")
const validate=require("../utils/validator")
require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require('jsonwebtoken')
const register=async (req,res)=>{

    try{
        validate(req.body)

        const { firstName,emailId,password}=req.body

        req.body.password=await bcrypt.hash(password,10);

        const user=await User.create(req.body);

        const token=jwt.sign({_id:user._id,emailID:emailId},process.env.JWT_KEY,{expiresIn:3600})
        res.cookie('token',token,{maxAge:60*60*1000})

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

        const user=await User.findOne({emailID});

        const match=bcrypt.compare(password,user.password);

        if(!match)
            throw new Error("password is wrong")

        const token=jwt.sign({_id:user._id,emailID:emailId},process.env.JWT_KEY,{expiresIn:3600})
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
        

    }
    catch(err)
    {

    }
}