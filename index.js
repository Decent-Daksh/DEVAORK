const express = require('express');
const validateuser = require("./middleware/validateuser")
const path = require('path');
const app = express()
const port = 81;

app.use(express.static('public'));
app.use(express.static(path.join(__dirname)));

// Respond to the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/LandingPage/Homepage.html'));
});
app.get('/view', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth-user/viewItem/viewItem.html'));
});
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth-user/Homepage/Home.html'));
});
app.get('/blog', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth-User/blog/blog.html'));
});
app.get('/address', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth-User/Address/address.html'));
});
app.get('/profile', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth-User/Profile/profile.html'));
});
app.get('/returnAndOrders', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth-User/Return & Orders/return&orders.html'));
});
app.get('/cart', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth-User/cart/cart.html'));
});
app.get('/inventory', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth/Inventory/Home.html'));
});
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth/signin.html'));
});
app.get('/signup', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth/signup.html'));
});
app.get('/forgetpassword', (req, res) => {
  res.sendFile(path.join(__dirname, 'auth/forgetpassword/gettingEmail.html'));
});

app.listen(port ,()=>{
    console.log(`Inventory is listening at ${port}`);
})