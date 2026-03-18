import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "data");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error("Error creating data directory:", err);
  }
}

async function readData(file) {
  try {
    const filePath = path.join(DATA_DIR, file);
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

async function writeData(file, data) {
  const filePath = path.join(DATA_DIR, file);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

// Routes
app.get("/api/feedback", async (req, res) => {
  const data = await readData("feedback.json");
  res.json(data);
});

app.post("/api/feedback", async (req, res) => {
  const list = await readData("feedback.json");
  const newEntry = {
    ...req.body,
    id: nanoid(),
    timestamp: new Date().toISOString(),
  };
  list.push(newEntry);
  await writeData("feedback.json", list);
  res.status(201).json(newEntry);
});

app.delete("/api/feedback/:id", async (req, res) => {
  const list = await readData("feedback.json");
  const filtered = list.filter((e) => e.id !== req.params.id);
  await writeData("feedback.json", filtered);
  res.status(204).send();
});

app.get("/api/contact", async (req, res) => {
  const data = await readData("contact.json");
  res.json(data);
});

app.post("/api/contact", async (req, res) => {
  const list = await readData("contact.json");
  const newEntry = {
    ...req.body,
    id: nanoid(),
    timestamp: new Date().toISOString(),
  };
  list.push(newEntry);
  await writeData("contact.json", list);
  res.status(201).json(newEntry);
});

app.delete("/api/contact/:id", async (req, res) => {
  const list = await readData("contact.json");
  const filtered = list.filter((e) => e.id !== req.params.id);
  await writeData("contact.json", filtered);
  res.status(204).send();
});

app.get("/api/users", async (req, res) => {
  const data = await readData("users.json");
  res.json(data);
});

app.post("/api/users", async (req, res) => {
  const list = await readData("users.json");
  const newEntry = {
    ...req.body,
    id: nanoid(),
    timestamp: new Date().toISOString(),
  };
  list.push(newEntry);
  await writeData("users.json", list);
  res.status(201).json(newEntry);
});

app.delete("/api/users/:id", async (req, res) => {
  const list = await readData("users.json");
  const filtered = list.filter((e) => e.id !== req.params.id);
  await writeData("users.json", filtered);
  res.status(204).send();
});

app.get("/api/login-history", async (req, res) => {
  const data = await readData("login.json");
  res.json(data);
});

app.post("/api/login-history", async (req, res) => {
  const list = await readData("login.json");
  const newEntry = {
    ...req.body,
    id: nanoid(),
    timestamp: new Date().toISOString(),
  };
  list.push(newEntry);
  await writeData("login.json", list);
  res.status(201).json(newEntry);
});

app.delete("/api/login-history/:id", async (req, res) => {
  const list = await readData("login.json");
  const filtered = list.filter((e) => e.id !== req.params.id);
  await writeData("login.json", filtered);
  res.status(204).send();
});

app.listen(PORT, async () => {
  await ensureDataDir();
  console.log(`Server running on port ${PORT}`);
});
