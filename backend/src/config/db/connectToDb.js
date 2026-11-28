import mongoose from "mongoose";

async function connectToDB() {
   
    try{
        const MONGODB_URL = process.env.MONGO_URL|| "mongodb://localhost:27017/freelancing-platform";
         await mongoose.connect(MONGODB_URL);
    console.log("Database Connected Succesfully!");

    }catch(error){
        console.log("Some Error Occured while connecting to db...");
        console.log("Error:", error.message);
    }
    
}
export default connectToDB;