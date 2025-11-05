const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Endpoint GET data
app.get('/api/data', (req, res) => {
  fs.readFile('data.json', 'utf8', (err, data) => {
    if (err) return res.status(500).json({ error: 'Gagal membaca data' });
    res.json(JSON.parse(data || '[]'));
  });
});

// Endpoint POST data
app.post('/api/data', (req, res) => {
  const newData = req.body;
  fs.readFile('data.json', 'utf8', (err, data) => {
    const json = data ? JSON.parse(data) : [];
    json.push(newData);
    fs.writeFile('data.json', JSON.stringify(json, null, 2), (err) => {
      if (err) return res.status(500).json({ error: 'Gagal menyimpan data' });
      res.json({ message: 'Data berhasil ditambahkan', data: newData });
    });
  });
});

// Jalankan server
app.listen(PORT, () => console.log(`✅ Server berjalan di http://localhost:${PORT}`));
