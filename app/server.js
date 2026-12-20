const express = require('express');
const client = require('prom-client');

const app = express();
const port = process.env.PORT || 8080;

client.collectDefaultMetrics();

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

app.get('/metrics', async (req, res) => {
    try {
        res.set('Content-Type', client.register.contentType);
        res.end(await client.register.metrics());
    } catch (err) {
        res.status(500).end(String(err));
    }
});

app.listen(port, '0.0.0.0', () => {
    console.log(`API listening on port ${port}`);
});
