const express=require('express')
const problemRouter=express.Router();
//create
//admin
problemRouter.post("/create",problemCreate)
problemRouter.patch("/:id",problemUpdate)
problemRouter.delete("/:id",problemDelete)

//user
problemRouter.get("/:id",problemFetch)
problemRouter.get("/",getAllProblem)

//user
problemRouter.get("/user",solvedProblem)


//fetch
//update
//delete