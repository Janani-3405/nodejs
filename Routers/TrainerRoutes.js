const express = require("express")
const TrainerRouter = express.Router()

const {getTrainer,addTrainer,updateTrainer,deleteTrainer} = require("../controller/TrainerController")

TrainerRouter.get("/",getTrainer)

TrainerRouter.post("/",addTrainer)

TrainerRouter.put("/:id",updateTrainer)

 TrainerRouter.delete("/:id",deleteTrainer)

module.exports = TrainerRouter