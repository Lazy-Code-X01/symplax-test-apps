const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => res.redirect('/login'));
app.get('/login', (req, res) => res.send('APP: redirect-root - LOGIN OK'));

app.listen(PORT, () => console.log(`redirect-root running on port ${PORT}`));
