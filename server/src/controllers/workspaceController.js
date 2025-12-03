import Workspace from "../models/Workspace.js";

const createWorkspace = async (req, res) => {
  try {
    const { name, description } = req.body;

    const workspace = await Workspace.create({
      name,
      description,
      owner: req.user.id,
      members: [{ userId: req.user.id, role: "admin" }],
    });

    res.status(201).json({ workspace });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


const getWorkspace = async (req, res) => {
  try {
    const { id } = req.params;

    const workspace = await Workspace.findById(id).populate("members.userId");

    if (!workspace) return res.status(404).json({ message: "Not found" });

    res.json({ workspace });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export {createWorkspace , getWorkspace}
