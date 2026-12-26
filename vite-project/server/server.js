import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import urlRoutes from './routes/urlRoutes.js';
import messageRoutes from './routes/messageRoutes.js';

const app = express(); //creates an express app

app.get('/', (req, res) => {
    res.send('TraceLens backend is running!');
});

app.use(cors());
app.use(express.json());


app.use('/api', urlRoutes);
app.use('/api', messageRoutes)

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});