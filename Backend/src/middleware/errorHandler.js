const mongoose = require('mongoose');

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  if (err.status) {
    return res.status(err.status).json({ error: err.message });
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed', details });
  }

  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ error: `Invalid ${err.path}: ${err.value}` });
  }

  if (err.code === 11000) {
    const keys = Object.keys(err.keyPattern || {});
    if (keys.includes('student') && keys.includes('timeHr')) {
      return res.status(409).json({ error: 'This student already has a booking at that hour' });
    }
    if (keys.includes('email')) {
      return res.status(409).json({ error: 'A student with that email already exists' });
    }
    return res.status(409).json({ error: `Duplicate value for ${keys.join(', ')}` });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body is not valid JSON' });
  }

  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server' });
}

module.exports = errorHandler;
