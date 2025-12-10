import express from 'express';
import cors from 'cors';
import connectToMongo from './config/db.js';
import userRoutes from './routes/usersRoute.js';
const app = express();
const PORT = process.env.PORT || 8000;
connectToMongo();
//cors
app.use(cors());
//middleware
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running...');
});

//routes
app.use("/api/v1", userRoutes)

app.listen(PORT, () => {
  console.log(`API is running on http://localhost:${PORT}`);
});