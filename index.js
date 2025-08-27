const express = require('express');

const app = express();
app.use(express.json());

app.use('/categories', require('./routes/categoryRoute'))
app.use('/products', require('./routes/productRoute'))


app.listen(3100, () => {
  console.log('Server is running on port 3100');
});
