const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// 1) Home page
app.get('/', (req, res) => {
  res.send('This is my home page');
});

// 2) /members_text -> read members.html, respond as text/plain
app.get('/members_text', (req, res) => {
  fs.readFile(path.join(__dirname, 'members.html'), 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading members.html');
      return;
    }
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(data);
  });
});

// 3) /members_html -> read members.html, respond as text/html
app.get('/members_html', (req, res) => {
  fs.readFile(path.join(__dirname, 'members.html'), 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading members.html');
      return;
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(data);
  });
});

// 4) /item/:id -> read it-gadgets.json, return item info as HTML
app.get('/item/:id', (req, res) => {
  const id = req.params.id;
  fs.readFile(path.join(__dirname, 'it-gadgets.json'), 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading it-gadgets.json');
      return;
    }
    const jsonData = JSON.parse(data);
    const item = jsonData.items.find(it => it.id === id);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (!item) {
      res.status(404).send(`<h1>Item not found</h1><p>No item with id "${id}"</p>`);
      return;
    }

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Item ${item.id}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          table { border-collapse: collapse; }
          th, td { border: 1px solid #333; padding: 8px 16px; text-align: left; }
          th { background: #eee; }
        </style>
      </head>
      <body>
        <h1>Item Detail: ${item.name}</h1>
        <table>
          <tr><th>ID</th><td>${item.id}</td></tr>
          <tr><th>Name</th><td>${item.name}</td></tr>
          <tr><th>Type</th><td>${item.type}</td></tr>
          <tr><th>Brand</th><td>${item.brand}</td></tr>
          <tr><th>Price (USD)</th><td>$${item.priceUSD}</td></tr>
          <tr><th>In Stock</th><td>${item.inStock ? 'Yes' : 'No'}</td></tr>
        </table>
      </body>
      </html>
    `;
    res.send(html);
  });
});

app.listen(PORT, () => {
  console.log(`Server (Part 1) is running at http://localhost:${PORT}`);
});
