import express from "express";
import { getProjects, addProject } from "../controllers/portfolioController.js";
const router = express.Router();

router.get("/", getProjects);
router.post("/", addProject);
export default router;