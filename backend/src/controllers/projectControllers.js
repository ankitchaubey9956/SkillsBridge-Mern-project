import projectModel from "../models/projects.js";
import proposalModel from "../models/proposals.js";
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
  const allProjects = await projectModel.find();
  return res.send({
    success: true,
    message: "success",
    data: allProjects,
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

export {
  createProject,
  updateProject,
  deleteProject,
  getClientProject,
  getAllProject,
  getProjectDetails,
  applyProject,
};
