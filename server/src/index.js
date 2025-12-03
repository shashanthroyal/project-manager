import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import workspaceRoutes from './routes/workspaceRoutes.js';
import projectRoutes from './routes/projectRoutes.js';

dotenv.config()

const app = express();

app.use(cors());
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Database Connected"))
.catch((error) => console.log(error))


app.get('/' , (req,res) => {
    res.json("Server is running")
});

const PORT = process.env.PORT || 5000;

app.use('/api/auth', authRoutes)
app.use('/api/workspaces', workspaceRoutes)
app.use('/api/projects', projectRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
});


