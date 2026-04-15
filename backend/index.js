require("dotenv").config();
const connectToMongo = require("./db");
const express = require("express");
var cors = require('cors');

const startServer = async () => {
  await connectToMongo();
};
const app = express();
const port = process.env.PORT || 5000;

app.use(cors())
app.use(express.json());

//Avaliable Routes
app.use('/api/cart', require('./routes/cart'));
app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));

app.listen(port, () => {
  console.log(`Devaok backend listening at http://localhost:${port}`);
});
startServer();