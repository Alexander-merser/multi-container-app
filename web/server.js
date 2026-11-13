const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const WRITER_URL = process.env.WRITER_URL || 'http://localhost:8083';
const READER_URL = process.env.READER_URL || 'http://localhost:8082';

app.post('/write', async (req, res) => {
    try {
        const response = await axios.post(`${WRITER_URL}/write`, req.body);
        res.status(response.status).send(response.data);
    } catch (error) { res.status(500).send('Error writing data'); }
});

app.get('/read', async (req, res) => {
    try {
        const response = await axios.get(`${READER_URL}/data`);
        res.send(response.data);
    } catch (error) { res.status(500).send('Error reading data'); }
});

app.get('/health', (req, res) => res.send('Web is up'));
app.listen(5000, () => console.log('Web service running on port 5000'));
