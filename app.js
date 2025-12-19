const express = require('express');
const path = require('node:path');
// Import required Router
const indexRouter = require('./routes/indexRouter');
const signUpRouter = require('./routes/signUpRouter');
const loginRouter = require('./routes/loginRouter');
const logoutRouter = require('./routes/logoutRouter');
const messageRouter = require('./routes/messageRouter');
const memberSubsRouter = require('./routes/memberSubsRouter');
const errorRouter = require('./routes/errorRouter');
// Import required library for user sessions
const { PrismaSessionStore } = require('@quixo3/prisma-session-store');
const { prisma } = require('./lib/prisma.js');
const expressSession = require('express-session');
const passport = require('passport');
require('dotenv').config();
require('./config/passport');

const app = express();
const PORT = process.env.PORT || 3000;
// Set view engine template
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
// set path for static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(
  //Configure required session options
  expressSession({
    store: new PrismaSessionStore(prisma, {
      checkPeriod: 2 * 60 * 1000, //ms
      dbRecordIdIsSessionId: true,
      dbRecordIdFunction: undefined,
    }),
    secret: process.env.COOKIE_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // Cookies will expire after 1 day
    },
  })
);
app.use(passport.session());

app.use(indexRouter);
app.use(signUpRouter);
app.use(loginRouter);
app.use(logoutRouter);
app.use(messageRouter);
app.use(memberSubsRouter);
app.use(errorRouter);

app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
  }

  console.log(`Server listening to PORT ${PORT}`);
});
