import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{ type: String,required: true},
    email:{ type : String, unique: true,required: true},
    password:{ type: String,required:true},
    role:{type: string,enum: [ "client","freelancer","admin"],required: true  },
  
    isActive:{ type:Boolean, default: true},
},
{timestamps: true},
);
const userModel = mongoose.Model("users",userSchema);
export default userModel;