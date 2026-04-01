const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => res.send('APP: no-health - HOME OK (Fallback Test)'));

app.listen(PORT, () => console.log(`no-health running on port ${PORT}`));
