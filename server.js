const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/list', (req, res) => {
    res.send({ message: "Listing created successfully" });
});

app.get('/api/search', (req, res) => {
    const loc = req.query.location;
    res.send({ location: loc, vehicles: [] });
});

app.listen(3000, () => console.log('Server running on port 3000'));
