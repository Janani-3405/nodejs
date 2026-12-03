const express = require("express")
const router = express.Router()

const {getStudents,addStudent,updateStudent,deleteStudent} = require("../controller/StudentController")

router.get("/",getStudents)

router.post("/",addStudent)

router.put("/:id",updateStudent)

router.delete("/",deleteStudent)

module.exports = router;