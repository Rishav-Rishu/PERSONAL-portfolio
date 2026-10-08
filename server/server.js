import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  tech: [String],
  github: String,
  live: String,
  featured: { type: Boolean, default: false }
}, { timestamps: true });

const messageSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true }
}, { timestamps: true });

const Project = mongoose.model('Project', projectSchema);
const Message = mongoose.model('Message', messageSchema);

const fallbackProjects = [
  {
    title: 'AI Customer Support Chatbot',
    description: 'An AI-powered support system designed to understand customer intent, answer common questions and route complex issues to a human agent.',
    tech: ['Python', 'NLP', 'Machine Learning', 'React'],
    github: '#', live: '#', featured: true
  },
  {
    title: 'Heart Disease Prediction',
    description: 'A machine-learning project that demonstrates data preprocessing, model training and prediction through a simple user interface.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
    github: '#', live: '#', featured: true
  },
  {
    title: 'Personal Portfolio Website',
    description: 'A responsive full-stack portfolio that showcases projects, technical skills and a working contact API backed by MongoDB.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: '#', live: '#', featured: true
  }
];

app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Portfolio API is running.' }));

app.get('/api/projects', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.json(fallbackProjects);
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    res.json(projects.length ? projects : fallbackProjects);
  } catch {
    res.json(fallbackProjects);
  }
});

app.post('/api/messages', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: 'All fields are required.' });
  try {
    if (mongoose.connection.readyState === 1) await Message.create({ name, email, message });
    res.status(201).json({ message: 'Thanks! Your message has been received.' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to send message right now.' });
  }
});

mongoose.connect(process.env.MONGODB_URI || '')
  .then(() => console.log('MongoDB connected'))
  .catch(() => console.log('MongoDB not configured; using fallback project data.'));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
