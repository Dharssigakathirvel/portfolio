const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// GET /api/projects
router.get("/", async (req, res) => {
  try {
    const { featured, category } = req.query;
    const filter = {};
    if (featured === "true") filter.featured = true;
    if (category) filter.category = category;

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/projects — create project (protect in production with auth middleware)
router.post("/", async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, data: project });
  } catch (err) {
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: errors.join(", ") });
    }
    res.status(500).json({ error: err.message });
  }
});

// Seed demo data (GET /api/projects/seed) — run once then remove
router.get("/seed", async (_req, res) => {
  try {
    await Project.deleteMany({});
    const demo = [
      {
        title: "E-Commerce Platform",
        description: "Full-stack MERN e-commerce with Stripe payments, JWT auth, and an admin dashboard.",
        techStack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true,
        order: 1,
        category: "fullstack",
      },
      {
        title: "Real-Time Chat App",
        description: "WebSocket-powered chat with rooms, typing indicators, and message history.",
        techStack: ["React", "Socket.io", "Node.js", "MongoDB"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        featured: true,
        order: 2,
        category: "fullstack",
      },
      {
        title: "3D Portfolio Scene",
        description: "Interactive Three.js scene with particle systems and post-processing effects.",
        techStack: ["Three.js", "React", "GLSL", "Vite"],
        githubUrl: "https://github.com",
        featured: false,
        order: 3,
        category: "frontend",
      },
    ];
    await Project.insertMany(demo);
    res.json({ success: true, message: "Seeded 3 demo projects" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
