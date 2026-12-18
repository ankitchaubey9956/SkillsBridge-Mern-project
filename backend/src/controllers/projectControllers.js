import projectModel from "../models/projects.js";
import proposalModel from "../models/proposals.js";
import ContractModel from "../models/Contract.js";
import contractModel from "../models/Contract.js";
async function createProject(req, res) {
  const { title, description, budget, requiredskills, deadline, category } =
    req.body;
  const { userId } = req.user;
  const newProject = new projectModel({
    client: userId,
    title,
    description,
    deadline,
    budget,
    requiredskills,
    category,
  });
  const newProjectData = await newProject.save();
  return res.send({
    success: true,
    message: " project Created successfully",
    data: newProjectData,
  });
}
async function updateProject(req, res) {
  const { title, description, budget, requiredskills, deadline } = req.body;
  const updateProjectData = await projectModel.findByIdAndUpdate(projectId, {
    title,
    description,
    budget,
    requiredskills,
    deadline,
  });
  return res.send({
    sucess: true,
    message: "project updated successfully",
    data: updateProjectData,
  });
}
async function deleteProject(req, res) {
  const { projectId } = req.body;
  await projectModel.findByIdAndDelete(projectId);
  return res.send({
    sucess: true,
    message: "project Deleted successfully",
  });
}
async function getClientProject(req, res) {
  const { userId } = req.user;
  const clientProjects = await projectModel.find({ client: userId }).lean();
  const data = [];
  for (let clientProject of clientProjects) {
    const projectId = clientProject._id;
    const allApplicants = await proposalModel
      .find({ project: projectId })
      .populate("freelancer")
      .lean();
    data.push({ ...clientProject, applicants: allApplicants });
  }
  return res.send({
    success: true,
    message: "success",
    data: data,
  });
}
async function getAllProject(req, res) {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit)|| 10;
  const skip = (page-1)*limit;
  const allProjects = await projectModel.find({status: "pending"})
  .sort({createdAt: -1})
  .skip(skip)
  .limit(limit);
  const totalProjects = await projectModel.countDocuments(
   {
     status:"pending"
   },
  );
  const hasMoreData = totalProjects > page*limit;
  return res.send({
    success: true,
    message: "success",
    data: allProjects,
    pagination:{hasMoreData},
  });
}
async function getProjectDetails(req, res) {
  const { projectId } = req.params;
  const projectDetails = await projectModel
    .findById(projectId)
    .populate("client");
  return res.send({ success: true, message: "success", data: projectDetails });
}

async function applyProject(req,res) {
  const{projectId, bidAmount,completeDays,proposalText} = req.body;
  const freelancerId = req.user.freelancer._id;
  // const{userId} = req.user;
  const proposal = new proposalModel({
    project: projectId,
    freelancer:freelancerId,
    bidAmount,
    completeDays,
    proposalText,
  })
  const newProposal = await proposal.save();
  return res.send({
    success:true,
    message:"Project Appplied Successfully",
    data: newProposal,
  });
  
}

async function acceptProposal(req,res) {
  const { proposalId,freelancerId} = req.body;
  const{ userId} = req.user;

  const proposalData = await proposalModel.findById(proposalId);

  const projectId = proposalData.project;

  await projectModel.findByIdAndUpdate(projectId,{status:"in-progress"});

  const newContract = new ContractModel({
    freelancer: freelancerId,
    client: userId,
    proposal:proposalId,
    status: "active",
    aggredAmount: proposalData.bidAmount
  })
  const newContractData = await newContract.save();
  proposalData.status = "accept";
  await proposalData.save();
  return res.send({
    success: true,
    message: " contract Created successfully",
    data: newContractData,
  })
  
}

async function markProjectComplete(req,res) {
  const {projectId} = req.body;
  const projectData = await projectModel.findById(projectId);
  const proposalData = await proposalModel.findOne({
    project: projectId,
    status: "accept",
  })
  const proposalId = proposalData._id;
  const contractData = await contractModel.findOne({proposal: projectId});
  contractData.status = "completed";
  projectData.status = "completed";
  await projectData.save();
  await contractData.save();
  return res.send({
    success: true,
    message: "project marked as completed Successfully",
  });
  
}

export {
  createProject,
  updateProject,
  deleteProject,
  getClientProject,
  getAllProject,
  getProjectDetails,
  applyProject,
  acceptProposal,
  markProjectComplete,
};
