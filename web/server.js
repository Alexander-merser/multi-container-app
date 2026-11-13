const express = require('express');
const axios = require('axios');

const app = express();

// ─── Ключевое исправление ───────────────────────────────
// Парсим ЛЮБОЕ тело как текст (а не только application/json).
// Теперь req.body — это строка, которую прислал клиент.
app.use(express.text({ type: '*/*' }));
// ────────────────────────────────────────────────────────

const WRITER_URL = process.env.WRITER_URL || 'http://localhost:8083';
const READER_URL = process.env.READER_URL || 'http://localhost:8082';

app.post('/write', async (req, res) => {
    try {
        // Отправляем текст в Writer с явным Content-Type
        const response = await axios.post(`${WRITER_URL}/write`, req.body, {
            headers: { 'Content-Type': 'text/plain' }
        });
        res.status(response.status).send(response.data);
    } catch (error) {
        console.error('Write error:', error.message);
        res.status(500).send('Error writing data');
    }
});

app.get('/read', async (req, res) => {
    try {
        const response = await axios.get(`${READER_URL}/data`);
        res.send(response.data);
    } catch (error) {
        console.error('Read error:', error.message);
        res.status(500).send('Error reading data');
    }
});

app.get('/health', (req, res) => res.send('Web is up'));

app.listen(5000, () => console.log('Web service running on port 5000'));
