// SERVER App requirements
const express = require('express');
const app = express();
const morgan = require('morgan');
const mongoose = require('mongoose');
const cookieSession = require('cookie-session');
const passport = require('passport');
const cors = require('cors');
const path = require('path');

// MODULE requirements
const Oauth = require('./routes/Oauth.login');
const isAuths = require('./routes/isauths');
const passportConfig = require('./config/passport.setup');
const keys = require('./config/keys');
const logout = require('./routes/logout');

// Mongoose connection
// Mongoose 7+ no longer takes a callback, and the old parser options are defaults now
mongoose.connect(keys.mongodb.dbURI)
    .then((result) => console.log('Database server connected Successfully' + result))
    .catch((err) => console.log('Database server not connected Successfully' + err));

// SERVER App usages
app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

// Cookie configuration (must run before passport so the session exists)
app.use(cookieSession({
    maxAge : 60 * 1000,
    keys : [keys.session.sessionSecretKey]
}));

// Passport 0.6+ calls req.session.regenerate() and save(), which cookie-session does not provide
app.use((req, res, next) => {
    if (req.session && !req.session.regenerate) {
        req.session.regenerate = (cb) => cb();
    }
    if (req.session && !req.session.save) {
        req.session.save = (cb) => cb();
    }
    next();
});

app.use(passport.initialize());
app.use(passport.session());

// Passport initialization

// SERVER app routes
app.use('/auth', Oauth);
app.use('/isauth', isAuths);
app.use('/logout', logout);

const port = process.env.port || 3001;

app.listen(port, () => console.log(`API running in the port ==> ${port}`));