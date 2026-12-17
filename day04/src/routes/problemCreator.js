const express=require('express')
const problemRouter=express.Router();
const adminMiddleware=require("../middleware/adminMiddleware")
//create
//admin
problemRouter.post("/create",adminMiddleware,createProblem)
problemRouter.patch("/:id",updateProblem)
problemRouter.delete("/:id",deleteProblem)

//user
problemRouter.get("/:id",getProblemById)
problemRouter.get("/",getAllProblem)

//user
problemRouter.get("/user",solvedAllProblembyUser)


//fetch
//update
//delete