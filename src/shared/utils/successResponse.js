const successResponse = (res, { statusCode = 200, message, data = null }) => {
  return res.status(statusCode).json({
    status: true,
    message,
    data,
  });
};

export default successResponse;
