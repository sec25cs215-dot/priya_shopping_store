const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

function readFile(name) {
    return JSON.parse(fs.readFileSync(name, 'utf8'));
}

function writeFile(name, data) {
    fs.writeFileSync(name, JSON.stringify(data, null, 2));
}

app.post('/order', (req, res) => {
    const orders = readFile('orders.json');
    orders.push({ ...req.body, date: new Date().toLocaleString() });
    writeFile('orders.json', orders);
    res.json({ message: 'Order saved' });
});

app.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    const users = readFile('users.json');
    if (users.find(u => u.email === email)) {
        return res.json({ success: false, message: 'Email already registered' });
    }
    users.push({ name, email, password });
    writeFile('users.json', users);
    res.json({ success: true, message: 'Registration successful' });
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const users = readFile('users.json');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        res.json({ success: true, name: user.name });
    } else {
        res.json({ success: false, message: 'Wrong email or password' });
    }
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
