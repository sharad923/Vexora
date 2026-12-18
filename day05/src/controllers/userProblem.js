const {getLanguageById,submitBatch,submitToken}=require("../utils/ProblemUtility")
const Problem=require("../models/problem")
const createProblem=async(req,res)=>{
    const{title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolution,problemCreator}=req.body;

    try{

        for(const {language,completeCode} of referenceSolution)
        {
            
         //source_code:
         //language_id:
         //stdin:
         //expectedOutput:
         const languageId=getLanguageById(language)
         const submissions=visibleTestCases.map((testcase)=>({
            source_code:completeCode,
            language_id:languageId,
            stdin:testcase.input,
            expected_output:testcase.output
        }));

        const submitResult=await submitBatch(submissions);
        console.log(submitResult)
        const resultToken=submitResult.map((value)=>value.token);
        const testResult=await submitToken(resultToken)
        console.log(testResult)

    for (const test of testResult) {
    console.log("Status:", test.status);
    console.log("Stderr:", test.stderr);
    console.log("Compile Output:", test.compile_output);

    if (test.status?.id !== 3) {
        return res.status(400).send(test);
    }
}
    }
    const userProblem=await Problem.create({
        ...req.body,
        problemCreator:req.result._id
    });
    res.status(201).send("problem saved successfully");
}
    catch(err)
    {
        res.status(400).send("Error :"+err);
    }
}
const updateProblem=async(req,res)=>{
    const {id}=req.params;
    const{title,description,difficulty,tags,visibleTestCases,hiddenTestCases,startCode,referenceSolution,problemCreator}=req.body;
    try{
        if(!id)
        {
            return res.status(400).send("missing id field")
        }
       const DsaProblem= await Problem.findById(id)
       if(!DsaProblem)
        return res.status(404).send("id doesn't exist in database")

        for(const {language,completeCode} of referenceSolution)
        {

         const languageId=getLanguageById(language)
         const submissions=visibleTestCases.map((testcase)=>({
            source_code:completeCode,
            language_id:languageId,
            stdin:testcase.input,
            expected_output:testcase.output
        }));

        const submitResult=await submitBatch(submissions);
        console.log(submitResult)
        const resultToken=submitResult.map((value)=>value.token);
        const testResult=await submitToken(resultToken)
        console.log(testResult)

    for (const test of testResult) {
    console.log("Status:", test.status);
    console.log("Stderr:", test.stderr);
    console.log("Compile Output:", test.compile_output);

    if (test.status?.id !== 3) {
        return res.status(400).send(test);
    }
}
    }

   const newProblem= await Problem.findByIdAndUpdate(id,{...req.body},{runValidators:true,new:true})

   res.status(200).send(newProblem);
    }
    catch(err)
    {
        res.status(404).send("Error: "+err)
    }



}

const deleteProblem=async(req,res)=>{
    const {id}=req.params
    try{
        if(!id)
            return res.status(400).send("id id missing");

   const deletedProblem=await Problem.findByIdAndDelete(id)
   if(!deletedProblem)
    return res.status(404).send("problem is missing")

   return res.status(200).send("successfully deleted")
    }
    catch(err)
    {
        res.status(500).send("Error"+err);
    }
}
const getProblemById=async(req,res)=>{
    const {id}=re.params
    try{

    if(!id)
        return res.send(404).send("ID is not valid");

    const getProblem=await Problem.findById(id).select('_id title description difficulty tags visibleTestCases startCode')

    if(!getProblem)
        res.status(500).send("problem is missing");

    res.status(200).send(getProblem)
}
catch(err)
{
    res.status(500).send("Error:"+err);
}

}
const getAllProblem=async(require,res)=>{
    try{

        const getAllProblem=await Problem.find({}).select('_id title difficulty tags ');

        if(getAllProblem.length==0)
            res.staus(404).send("problem is not present")

        res.status(200).send(getAllProblem)
    }
    catch(err)
    {
        res.send("Error"+err);
    }
    
}




module.exports={createProblem,updateProblem,deleteProblem,getProblemById,getAllProblem}