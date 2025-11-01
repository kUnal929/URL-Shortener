import 'dotenv/config';
import express from 'express';
import cors from 'cors';
const app = express();
const PORT = 3000;
import userRoutes from './routes/user.routes.js';
import urlRoutes from './routes/url.routes.js';

app.use(cors());
app.use(express.json());


app.use('/api/users', userRoutes);

// Protected routes (authentication required)
app.use('/api/url', urlRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})