import freelancerModel from "../models/Freelancer.js";
import userModel from "../models/User.js";
async function activeFreelancer(req,res) {
    const {  bio, skills,hourlyRate,experience,projects,location} = req.body;
    const { userId} = req.user;
    const { profilePic, resume} = req.files;
    const newFreelancer = new freelancerModel({
        user: userId,
        bio,
        skills: JSON.parse(skills),
        hourlyRate,
        experience,
        projects: JSON.parse(projects),
        profilePic: profilePic[0].filename,
        resume: resume[0].filename,
        location,
    });
    const newFreelancerData = await newFreelancer.save();
    await userModel.findByIdAndUpdate(userId,{ role: " freelancer"});
    return res.send({
        success: true,
        message: " freelancer Account Created successfully",
        data: newFreelancerData,
    });
}
async function getFreelancerProfile(req,res) {
    const freelancerId = req.parms.id;
    const freelancerData = await freelancerModel.findById(freelancerId);
    return res.send({ sucess: true, message: "sucess", data: freelancerData});
}
async function getAllFreelancers(req,res) {
    const allFreelancers =  await freelancerModel.find().populate("user");
    return res.send({ success: true, message: "success", data: allFreelancers})
    
}

export{activeFreelancer,getFreelancerProfile, getAllFreelancers};