const Trainer = require("../models/TrainerModel");

const getTrainer =async(req,res)=>{
    try{
     let result = {}
       result = await Trainer.find();
       res.send({
        data: result,
        message:"data sent"
       })
    }catch(err){
      res.send(err)
    }
}


const addTrainer = (req,res)=>{
    try{
       let datas = req.body
       const result = new Trainer(datas)
       result.save()
       res.send({
        data: result,
        message: "add successfully" 
       })
            }catch(err){
        res.send(err)
    }
}

const updateTrainer = async(req,res)=>{
     try{
        let id = req.params.id
     let datas= req.body 

     const uptrain = await Trainer.findByIdAndUpdate(id,datas,{new:true})
     res.send({
        data: uptrain,
        message:"update successfully"
     })}catch(err){
        res.send(err)
     }
}

const deleteTrainer = async (req,res)=>{
    try{
        let id = req.params.id
        const result = await Trainer.findByIdAndDelete(id)
        res.send({
            message:"message deleted"
        })
    }catch(err){
        res.send(err)
    }
}

module.exports = {getTrainer,addTrainer,updateTrainer,deleteTrainer} 