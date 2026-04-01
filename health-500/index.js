const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => res.send('APP: health-500 - HOME OK (Redirect Override Test)'));
app.get('/health', (req, res) => res.status(500).send('BROKEN'));

app.listen(PORT, () => console.log(`health-500 running on port ${PORT}`));
