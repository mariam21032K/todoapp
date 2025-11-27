
console.log(">>> THIS SERVER.JS IS RUNNING <<<");
console.log("MONGO_URI =>", process.env.MONGO_URI);
const MONGO_URI="mongodb://localhost:27017/todolist"

// backend/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const tasksRouter = require('./routes/tasks');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors()); // restreint au frontend local
app.use(express.json());

// Connexion MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connecté'))
.catch(err => {
  console.error('Erreur de connexion à MongoDB:', err);
  process.exit(1);
});

// Routes
app.use('/api/tasks', tasksRouter);

// Route de test simple
app.get('/', (req, res) => res.send('API todo-app is running'));

// Démarrage
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
