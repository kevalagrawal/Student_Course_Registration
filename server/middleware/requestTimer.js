const requestTimer = (req, res, next) => {
  const start = process.hrtime.bigint();

  res.on('finish', () => {
    const end = process.hrtime.bigint();
    const durationMs = Number(end - start) / 1_000_000;
    if (process.env.NODE_ENV !== 'test') {
      console.log(`${req.method} ${req.originalUrl} - ${durationMs.toFixed(1)}ms`);
    }
  });

  next();
};

module.exports = requestTimer;

