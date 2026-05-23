import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'db.json');

const app = express();
app.use(cors());
app.use(express.json());

// Helper to read DB
async function readDB() {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database", error);
    return null;
  }
}

// Helper to write DB
async function writeDB(data) {
  try {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error("Error writing database", error);
    return false;
  }
}

// ----------------------------------------------------
// AUTH ENDPOINTS
// ----------------------------------------------------
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const db = await readDB();
  
  if (!db) return res.status(500).json({ error: 'Database error' });

  const user = db.users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // In a real app, do NOT send password back and use JWT tokens
    const { password: _, ...userWithoutPassword } = user;
    res.json({ success: true, user: userWithoutPassword });
  } else {
    res.status(401).json({ success: false, error: 'Invalid credentials' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  const db = await readDB();
  
  if (!db) return res.status(500).json({ error: 'Database error' });

  if (db.users.find(u => u.email === email)) {
    return res.status(400).json({ success: false, error: 'Email already exists' });
  }

  const newUser = {
    id: db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1,
    name,
    email,
    password,
    role: 'user'
  };

  db.users.push(newUser);
  await writeDB(db);

  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json({ success: true, user: userWithoutPassword });
});

// ----------------------------------------------------
// POLLS ENDPOINTS
// ----------------------------------------------------
app.get('/api/polls', async (req, res) => {
  const db = await readDB();
  if (!db) return res.status(500).json({ error: 'Database error' });
  res.json(db.polls);
});

app.post('/api/polls', async (req, res) => {
  const { question, options } = req.body;
  const db = await readDB();
  if (!db) return res.status(500).json({ error: 'Database error' });

  const newPoll = {
    id: db.polls.length > 0 ? Math.max(...db.polls.map(p => p.id)) + 1 : 1,
    question,
    group: "Weekend Crew", // Mock group
    status: "active",
    options: options.map((opt, i) => ({ id: i + 1, text: opt, votes: 0 })),
    totalVotes: 0,
    timeLeft: "24H Left",
    leader: "None"
  };

  db.polls.unshift(newPoll); // Add to the top
  await writeDB(db);

  res.status(201).json({ success: true, poll: newPoll });
});

app.post('/api/polls/:pollId/vote/:optionId', async (req, res) => {
  const pollId = parseInt(req.params.pollId);
  const optionId = parseInt(req.params.optionId);
  
  const db = await readDB();
  if (!db) return res.status(500).json({ error: 'Database error' });

  const pollIndex = db.polls.findIndex(p => p.id === pollId);
  if (pollIndex === -1) return res.status(404).json({ error: 'Poll not found' });

  const poll = db.polls[pollIndex];
  if (poll.status !== 'active') {
    return res.status(400).json({ error: 'Poll is closed' });
  }

  const optionIndex = poll.options.findIndex(o => o.id === optionId);
  if (optionIndex === -1) return res.status(404).json({ error: 'Option not found' });

  // Update vote count
  poll.options[optionIndex].votes += 1;
  poll.totalVotes += 1;

  // Re-calculate leader
  let newLeader = poll.options[0];
  for (let opt of poll.options) {
    if (opt.votes > newLeader.votes) {
      newLeader = opt;
    }
  }
  poll.leader = newLeader.text;

  db.polls[pollIndex] = poll;
  await writeDB(db);

  res.json({ success: true, poll });
});

// ----------------------------------------------------
// VENUES ENDPOINTS
// ----------------------------------------------------
app.get('/api/venues', async (req, res) => {
  const db = await readDB();
  if (!db) return res.status(500).json({ error: 'Database error' });
  res.json(db.venues);
});

// ----------------------------------------------------
// CONNECTIONS ENDPOINTS
// ----------------------------------------------------
app.get('/api/connections', async (req, res) => {
  const db = await readDB();
  if (!db) return res.status(500).json({ error: 'Database error' });
  res.json(db.connections);
});

// Serve static assets in production
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback to index.html for Single Page Application routing (React Router)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next();
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
