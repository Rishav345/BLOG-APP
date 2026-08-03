const jwt = require("jsonwebtoken");

const secret = "$uperHunMain";

function createToken(user) {
  const payload = {
    _id: user._id,
    fullname: user.fullname,
    role: user.role,
    profileImg: user.prfileImg,
  };

  const token = jwt.sign(payload, secret);
  return token;
}

function validateUser(token) {
  const payload = jwt.verify(token, secret);
  return payload;
}

module.exports = {
  createToken,
  validateUser,
};
