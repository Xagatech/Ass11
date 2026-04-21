const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve all files inside the "public" folder as static assets.
// Any file placed in ./public will be accessible directly via URL.
// e.g. ./public/it-gadgets.json -> http://localhost:3000/it-gadgets.json
//      ./public/cstu-logo.png   -> http://localhost:3000/cstu-logo.png
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(`
    <h1>Part 2: Public folder</h1>
    <ul>
      <li><a href="/it-gadgets.json">/it-gadgets.json</a></li>
      <li><a href="/cstu-logo.png">/cstu-logo.png</a></li>
    </ul>
  `);
});

app.listen(PORT, () => {
  console.log(`Server (Part 2) is running at http://localhost:${PORT}`);
});
