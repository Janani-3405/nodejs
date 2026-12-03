const express = require("express")
require('dotenv').config();
const connectdb = require("./config/db.config")
const StudentRoutes = require("./Routers/StudentRoutes");
const TrainerRoutes=require("./Routers/TrainerRoutes")
const app = express()
app.use(express.json())


app.use("/students", StudentRoutes);
app.use("/Trainer",TrainerRoutes);

const startServer = async()=>{
    await connectdb()
    app.listen(process.env.port, ()=>{
    console.log("server startedd")
})
}

startServer() 






