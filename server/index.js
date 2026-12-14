const express = require("express");
const session = require("express-session");
const cors = require("cors");
const { connectDatabase } = require('./config/database');
const passport = require('./config/passport');

const routes = require('./routes/index.route');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'local-development-session-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
}));
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use(routes);

const PORT = process.env.PORT || 3000;
connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log('Listening on port ' + PORT);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MySQL:', error);
    process.exitCode = 1;
  });
