const errorHandler = (err, _req, res, _next) => {
  console.error(err.stack || err.message || err);
  const status = Number.isInteger(err.status) ? err.status : 500;
  res.status(status).json({ error: { message: err.message || 'Internal Server Error' } });
};

module.exports = errorHandler;
