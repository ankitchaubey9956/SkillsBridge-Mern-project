import dotenv from "dotenv";
dotenv.config();
import express from "express"
const app = express();
app.get("/health",(req,res)=>{
    res.send({success:true,message:"server is Running Perfectly"});
})
const PORT =  process.env.PORT || 4400;
app.listen(PORT,()=>{
    console.log(`server started Access at : http://localhost:${PORT}/health`);
});