 const submitCode=async(req,res)=>{

    try{
        const userId=req.result._id;
        const problemId=req.params.id;
        const {code,language}=req.body;

        if(!userId ||!problemId||!code||!language)
        return res.status(400).send("some fields are missing");
    }
    catch(err)
    {
        res.status(400).send("Error"+err)
    }

 }
 module.exports=submitCode