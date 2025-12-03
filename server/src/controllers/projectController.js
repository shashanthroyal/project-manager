import Project from "../models/Project.js";
import Workspace from "../models/Workspace.js";


const createProject = async (req, res) => {
  try {
    const { name, description, workspaceId } = req.body;

    const workspace = await Workspace.findById(workspaceId);

    if (!workspace) return res.status(404).json({ message: "Workspace not found" });

    const isMember = workspace.members.some(
      (m) => m.userId.toString() === req.user.id
    );

    if (!isMember)
      return res.status(403).json({ message: "Not authorized inside this workspace" });

    const project = await Project.create({
      name,
      description,
      workspaceId,
      createdBy: req.user.id,
    });

    res.status(201).json({ project });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) return res.status(404).json({ message: "Project not found" });

    res.json({ project });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export { createProject , getProject}
