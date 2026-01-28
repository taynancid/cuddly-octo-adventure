const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const transactions = [
  {
    value: 100,
    description: 'initial value'
  }
];

app.use(cors());

app.get('/transactions', (req, res) => {
  res.json({ transactions });
});

app.post('/transaction', (req, res) => {
  console.log('get it')
  console.log(req)
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
