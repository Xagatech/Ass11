const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

function loadUsers() {
  const data = fs.readFileSync(path.join(__dirname, 'auth.json'), 'utf8');
  return JSON.parse(data).users;
}

// 3) /auth/:username/:password
app.get('/auth/:username/:password', (req, res) => {
  const { username, password } = req.params;
  const users = loadUsers();
  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (user) {
    res.send(`Hello ${user.name} ${user.lastname}!`);
  } else {
    res.status(403).send('403 Access Denied.');
  }
});

// 4) /admin/:username/:password
app.get('/admin/:username/:password', (req, res) => {
  const { username, password } = req.params;
  const users = loadUsers();
  const user = users.find(
    u => u.username === username && u.password === password && u.role === 'admin'
  );

  if (user) {
    res.send(`Hello ${user.name} ${user.lastname}! You are accessing as the admin.`);
  } else {
    res.status(403).send('403 Access Denied.');
  }
});

// 2) Any other page -> "Hello Thammasat!"
app.get('*', (req, res) => {
  res.send('Hello Thammasat!');
});

app.listen(PORT, () => {
  console.log(`Server (Part 3) is running at http://localhost:${PORT}`);
});
