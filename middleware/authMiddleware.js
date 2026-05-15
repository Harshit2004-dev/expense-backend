const jwt = require('jsonwebtoken');
const Userlogin = require('../models/Userlogin');

exports.protect = async (req, res, next) => {
  try {

    // Get token from header
    const authHeader = req.headers.authorization;

    // Check if token exists
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'No Token Found'
      });
    }

    // Extract token
    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Find user
    const user = await Userlogin
      .findById(decoded.id)
      .select('-password');

    // Check user
    if (!user) {
      return res.status(401).json({
        message: 'User not found'
      });
    }

    // Attach user to request
    req.user = user;

    next();

  } catch (error) {

    return res.status(401).json({
      message: 'Unauthorized'
    });

  }
};