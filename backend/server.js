const express = require('express');
const mongoose = require('mongoose');
const client = require('prom-client'); // Monitoring tool

const app = express();
const register = new client.Registry();
client.collectDefaultMetrics({ register });

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://db:27017/tasks')
  .then(() => console.log('DB Connected!'))
  .catch(err => console.log('DB Error:', err));

app.get('/', (req, res) => {
  res.send('Hello from Dockerized Backend!');
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(3000, () => console.log('Server running on port 3000'));
