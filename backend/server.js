import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import opportunityRoutes from './routes/opportunityRoutes.js';
import userRoutes from './routes/userRoutes.js';
import videoRoutes from './routes/videoRoutes.js';
import notesRoutes from './routes/notesRoutes.js';  
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// Serve files from uploads folder




dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// DB
connectDB();

// Routes
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/notes', notesRoutes);

app.use('/api/videos', videoRoutes);

app.use('/api/users', userRoutes);

app.use('/api/opportunities', opportunityRoutes);

app.get('/', (req, res) => {
  res.send('🎓 StudentHub API is running');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
