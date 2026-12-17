const validator=require('validator')
const validate=(data)=>{
    const mandatoryField=["firstName","emailId","password"]
    const isAllowed=mandatoryField.every((k)=>Object.keys(data).includes(k))

    if(!isAllowed)
        throw new Error("some field is missing")
    if(!validator.isEmail(data.emailId))
        throw new Error("Email ID is not correct")
    if(!validator.ispassword(data.password))
        throw new Error("password is not valid")
}
module.exports=validator;