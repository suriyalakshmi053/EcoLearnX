const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Dummy data
let users = [
  { id: "1", name: "You", ecoScore: 0, badge: "Beginner", completedTasks: 0 }
];

let tasks = [];

// API: Submit Task
app.post("/api/tasks/submit", (req, res) => {
  console.log("API HIT:", req.body);
  const { userId, taskType, description } = req.body;

  let points = 0;

  if (taskType === "Tree Planting") points = 50;
  else if (taskType === "Waste Segregation") points = 30;
  else if (taskType === "Water Saving") points = 20;
  else if (taskType === "Plastic-Free Day") points = 25;
  else if (taskType === "Community Clean-Up") points = 40;
  else if (taskType === "Reusable Bottle Usage") points = 10;

  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.ecoScore += points;
  user.completedTasks = (user.completedTasks || 0) + 1;

  if (user.ecoScore >= 150) user.badge = "Earth Champion";
  else if (user.ecoScore >= 100) user.badge = "Green Warrior";
  else if (user.ecoScore >= 50) user.badge = "Eco Starter";
  else user.badge = "Beginner";

  tasks.push({
    userId,
    taskType,
    description,
    points,
    timestamp: new Date()
  });

  res.json({
    message: "Task submitted!",
    ecoScore: user.ecoScore,
    badge: user.badge,
    completedTasks: user.completedTasks
  });
});

// API: Leaderboard
app.get("/api/users/leaderboard", (req, res) => {
  const sorted = [...users].sort((a, b) => b.ecoScore - a.ecoScore);
  res.json(sorted);
});

// API: Get user
app.get("/api/users/:id", (req, res) => {
  const user = users.find((u) => u.id === req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// API: Recent Tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});