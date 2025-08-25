const express= require('express');
const session = require('express-session');
const filestore = require('session-file-store')(session);
const body_parser = require('body-parser');
const path = require('path');

const app = express();

app.use(body_parser.urlencoded({extended:true}));

app.use(session({
    store: new filestore({
        path:'./session', // folder where session files will be stored
        logFn:function(){} // disable logging
    }),
    secret: 'your_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 3600000 // 1 hour
    }
}))

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Dummy user for demo
const USER = {
  username: 'user',
  password: 'pass'
};

// Middleware to protect routes
function checkAuth(req, res, next) {
  if (req.session.loggedIn) {
    next();
  } else {
    res.redirect('/login');
  }
}

// Routes

app.get('/', (req, res) => {
  res.render('index', { loggedIn: req.session.loggedIn });
});

app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    req.session.loggedIn = true;
    req.session.username = username;
    res.redirect('/dashboard');
  } else {
    res.render('login', { error: 'Invalid username or password' });
  }
});

app.get('/dashboard', checkAuth, (req, res) => {
  res.render('dashboard', { username: req.session.username });
});

app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.send('Error logging out');
    }
    res.redirect('/');
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});