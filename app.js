const express = require('express');
const path = require('node:path');
const signUpRouter = require('./routes/signUpRouter');

const app = express();
const PORT = process.env.PORT || 3000;

// Set view engine template
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
// set path for static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', { title: 'Index' });
});

app.use(signUpRouter);

app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
  }

  console.log(`Server listening to PORT ${PORT}`);
});
