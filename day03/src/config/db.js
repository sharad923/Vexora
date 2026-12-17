const mongoose=require('mongoose')
async function main()
{
    await mongoose.connect(process.env.db_connect_string)
    console.log("MongoDB Connected Successfully");
}

module.exports=main;
