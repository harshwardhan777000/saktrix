import Portfolio from "../models/Portfolio.js";

export const getProjects = async (req, res) => {
  try {
    const projects = await Portfolio.find();
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addProject = async (req, res) => {
  try {
    const { projectName, image, category, description, liveLink } = req.body;
    const newProject = new Portfolio({ projectName, image, category, description, liveLink });
    await newProject.save();
    res.status(201).json({ message: "Project added successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};