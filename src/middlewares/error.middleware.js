const errorMiddleware = (err, req, res, next) => {
  // If response has already started, pass the error forward
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    status: false,
    message: err.message || "Internal server error",
  });
};

export default errorMiddleware;
