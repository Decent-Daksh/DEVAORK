const express = require('express');
const path = require('path');
const app = express()
const port = 81;

app.use(express.static(path.join(__dirname)));

// Respond to the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../Homepage/Homepage.html'));
});
app.get('/address', (req, res) => {
  res.sendFile(path.join(__dirname, '../auth-User/Address/address.html'));
});
app.get('/inventory', (req, res) => {
  res.sendFile(path.join(__dirname, 'Home.html'));
});
app.get('/additem', (req, res) => {
  res.sendFile(path.join(__dirname, 'additem.html'));
});
app.get('/signin', (req, res) => {
  res.sendFile(path.join(__dirname, '../Singnin-up/signin.html'));
});
app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, '../Singnin-up/signup.html'));
});

app.listen(port ,()=>{
    console.log(`Inventory is listening at ${port}`);
})