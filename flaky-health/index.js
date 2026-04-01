const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

let count = 0;
app.get('/health', (req, res) => {
  count++;
  if (count % 2 === 0) res.status(200).send('OK');
  else res.status(500).send('FAIL');
});

app.listen(PORT, () => console.log(`flaky-health running on port ${PORT}`));
