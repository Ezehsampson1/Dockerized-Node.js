const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send("🚀 Hello Guys, from Sampson's Dockerized Node.js App!");
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});