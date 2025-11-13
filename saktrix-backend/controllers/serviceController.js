import Service from "../models/Service.js";

export const getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addService = async (req, res) => {
  try {
    const { title, description, icon } = req.body;
    const newService = new Service({ title, description, icon });
    await newService.save();
    res.status(201).json({ message: "Service added successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};