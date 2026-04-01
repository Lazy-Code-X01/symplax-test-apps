const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/health', async (req, res) => {
  // Wait 10s to force a health check timeout
  await new Promise(r => setTimeout(r, 10000));
  res.send('OK');
});

app.listen(PORT, () => console.log(`timeout-health running on port ${PORT}`));
