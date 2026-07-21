const jwt = require('jsonwebtoken');

const generateToken = (user, res) => {
  const payload = {
    id: user._id,
    email: user.email,
    role: user.role,
  };       
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    
  res.cookie('token', token, {
    sameSite: 'Strict',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
  return token;
};

module.exports = {
  generateToken,
};
