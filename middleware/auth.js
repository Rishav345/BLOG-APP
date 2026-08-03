const { validateUser } = require("../services/auth");

function authenticateUser(token) {
  return (req, res, next) => {
    const tokenCookie = req.cookies[token];
    if (!tokenCookie) {
      return next();
    }
    try {
      const userPayload = validateUser(tokenCookie);
      req.user = userPayload;
    } catch (error) {}

    return next();
  };
}

module.exports = {
  authenticateUser,
};
