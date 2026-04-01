const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => res.send('APP: slow-start - READY'));

setTimeout(() => {
  app.listen(PORT, () => console.log(`slow-start running on port ${PORT}`));
}, 15000);
