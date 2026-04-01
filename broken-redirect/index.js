const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => res.status(302).send('BAD REDIRECT - NO LOCATION HEADER'));
app.get('/health', (req, res) => res.status(404).send('NOT FOUND'));

app.listen(PORT, () => console.log(`broken-redirect running on port ${PORT}`));
