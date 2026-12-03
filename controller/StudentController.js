const Student = require("../models/studentModel");

const getStudents = async (req, res) => {
  try {
    const result = await Student.find();
    return res.status(200).json({
      data: result,
      message: "message sent"
    });
  } catch (err) {
    return res.status(500).json({
      message: "Error fetching students",
      error: err.message
    });
  }
};


const addStudent = async(req,res)=>{
  try{

    let datas = req.body 
    const result = new Student(datas)
    await result.save()

    res.send({
      data:result,
      message:"data added"
    })

  }catch(err){
    res.send(err)
  }

}

const updateStudent = async(req,res)=>{
  try{
    let id = req.params.id
    let data = req.body
    let stud = await Student.findByIdAndUpdate(id,data,{new:true})
     
    res.send({
      data:stud,
      message: "updated successfully"
    })
  }catch(err){
    res.send(err)
  }
}

const deleteStudent = async(req,res)=>{
  try{
    let id = req.query.id
   
    let stud = await Student.findByIdAndDelete(id)
     
    res.send({
      message: "deleted successfully"
    })
  }catch(err){
    res.send(err)
  }
}

module.exports = { getStudents,addStudent,updateStudent,deleteStudent };
