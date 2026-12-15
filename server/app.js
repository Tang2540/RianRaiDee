const express = require('express');
const session = require('express-session');
const cors = require('cors');
const passport = require('./config/passport');
const routes = require('./routes/index.route');
const { GetObjectCommand } = require('@aws-sdk/client-s3');
const { s3 } = require('./config/multer');

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.static('public'));
app.get('/images/profiles/:key', async (req, res, next) => {
  try {
    const object = await s3.send(new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: `profiles/${req.params.key}`
    }));
    if (object.ContentType) res.type(object.ContentType);
    object.Body.on('error', next).pipe(res);
  } catch (error) {
    if (error.name === 'NoSuchKey') return res.sendStatus(404);
    next(error);
  }
});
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
app.use(routes);

module.exports = app;
