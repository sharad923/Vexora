const jwt=require("jsonwebtoken")
const redisClient=require("../config/redis")
const User = require("../models/user");
const adminMiddleware=async(req,res,next)=>{
    try{
        const {token}=req.cookies;
        if(!token)
            throw new Error("token is not present")

        const payload=jwt.verify(token,process.env.JWT_KEY)

        console.log("1. JWT verified");

        const{_id}=payload

        if(!_id)
            throw new Error("invalid token")

        console.log("2. ID:", _id);

        const result=await User.findById(_id)

        console.log("Complete Payload:", payload);
        console.log("Role received:", payload.role);

        if(payload.role!='admin')
            throw new Error("Invalid Token")

        if(!result)
            throw new Error("user doesn't exist")

        console.log("3. User found");

        //redis ke bloacklist mae present toh nhi hai

        const IsBlocked=await redisClient.exists(`token:${token}`);

        console.log("4. Redis status:", IsBlocked);

        console.log("Redis blocked status:", IsBlocked);
        console.log("Token received:", !!token);

        if(IsBlocked)
            throw new Error("token is blocked")

        console.log("5. Middleware completed");

        req.result=result;

        next();
    }
    catch(err)
    {
        console.log("Error"+err)
    }
}

module.exports=adminMiddleware