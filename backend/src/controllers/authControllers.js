import userModel from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

async function register(req,res) {
    const { name,email,password} = req.body;
    if(!name|| !email|| !password) {
        res.status(400).send({
            success: false ,
            message: "All fields are required"
        })
    }
     const userData = await userModel.findOne( {email:email})
    
    if(userData ){
         res.status(400).send({
            success: false ,
            message: "user Already Exits"})

    
}
const hashedPassword = await bcrypt.hash(password,10);
const newuser = new userModel({
    name:name,
    email:email,
    password: hashedPassword,
    role: "client"
})
 const newUserData = await newuser.save();
 return res.send({
    success: true,
    message: " user Registered successfully",
    data : newUserData,
 })
}
 async function login(req,res) {
    const { email,password} = req.body;

    
    const userData = await userModel.findOne({ email:email});
    if (!userData){
        return res.send({ success:false, message: " Email or password is Invalid"})

    }
    const dbUserpassword = userData.password;
    const ispasswordMatch = await bcrypt.compare(password,dbUserpassword);
    
    if(!ispasswordMatch){
        return res.status(400).send({success:false,message: "email or password is invalid"});
    }

    const jwtpayload = {name: userData.name,email: userData.email, userId: userData._id,role: userData.role};
    const token = jwt.sign(jwtpayload,process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_EXPIRY,
    })
    const isproduction = process.env.MODE == "production"
    res.cookie("token", token,{
        httpOnly: true,
        maxAge: 7* 24* 60 * 60 *1000,
        secure: isproduction,
        samesite: isproduction? "none":"lax",
    });
    return res.send({success:true, message: "login successfully", data: jwtpayload})
 
 }
// async function login(req,res) 
async function logout(req,res) {
    res.clearCookie("token");
    return res.send({success:true,message:"logout successfully"});
}
async function getMe(req,res) {
     return res.send({success: true, message: "success", data: req.user});
}


export { register,login,logout,getMe};