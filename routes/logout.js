const logoutRoute = require('express').Router();

logoutRoute.get('/', (req, res, next) => {
    // Passport 0.6+ requires a callback for logout
    req.logout((err) => {
        if (err) return next(err);
        res.end();
    });
});

module.exports = logoutRoute;