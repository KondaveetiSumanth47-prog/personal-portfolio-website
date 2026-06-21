import dotenv from "dotenv";
import connectDB from "../config/db.js";
import ContactMessage from "../models/ContactMessage.js";
import Project from "../models/Project.js";

dotenv.config();

const projects = [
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

const seed = async () => {
  await connectDB();
  await Promise.all([Project.deleteMany(), ContactMessage.deleteMany()]);

  await Project.insertMany(projects);

  console.log("Portfolio seed data inserted");
  console.log("Projects available at GET /api/projects");
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
