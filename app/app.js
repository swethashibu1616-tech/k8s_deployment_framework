const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Kubernetes Deployment Framework Running ----- Swetha');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});