
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./utils/db');
const userRoutes = require('./routes/userRoutes');
const expenseRoutes = require('./routes/expenseRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/user', userRoutes);
app.use('/api/expense', expenseRoutes);

sequelize.sync()
  .then(() => console.log(" Database synced"))
  .catch(err => console.error(" DB error:", err));

app.listen(4000, () => console.log(" Server running on port 4000"));
