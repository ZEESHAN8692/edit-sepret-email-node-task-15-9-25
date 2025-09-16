import express from 'express';
import dotenv from 'dotenv';
import router from './app/routes/routes.js';
import Database from './app/config/Database.js';
import ejs  from 'ejs';
import path from 'path';

dotenv.config();

// Database connection
Database();
const app = express();
const port = process.env.PORT || 5000;

// make static folder /uploads
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.use(router);

app.listen(port, () => console.log(`Server running on port ${port}`));
