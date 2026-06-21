import ContactMessage from "../models/ContactMessage.js";
import Project from "../models/Project.js";

const defaultProjects = [
  {
    title: "Insight CRM Dashboard",
    category: "Full-stack app",
    summary: "Analytics workspace with role-based views, customer notes, and activity charts.",
    technologies: ["React", "Express", "MongoDB"],
    featured: true
  },
  {
    title: "TaskFlow Kanban",
    category: "Productivity",
    summary: "Drag-and-drop planning board with saved filters and deadline reminders.",
    technologies: ["React", "Node.js", "REST API"],
    featured: false
  },
  {
    title: "Shopfront Studio",
    category: "E-commerce",
    summary: "Responsive storefront prototype with product search, cart state, and admin-ready data.",
    technologies: ["Vite", "CSS", "MongoDB"],
    featured: false
  }
];

export const getProjects = async (_req, res, next) => {
  try {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    res.json(projects.length ? projects : defaultProjects);
  } catch (error) {
    next(error);
  }
};

export const createContactMessage = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      res.status(400);
      throw new Error("Name, email, and message are required");
    }

    const savedMessage = await ContactMessage.create({ name, email, message });
    res.status(201).json({
      id: savedMessage._id,
      message: "Contact message received"
    });
  } catch (error) {
    next(error);
  }
};
