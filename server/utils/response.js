const sendSuccess = (res, data, message = 'Success', status = 200) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

const sendError = (res, message = 'Error', status = 400, errors = []) => {
  return res.status(status).json({
    success: false,
    message,
    errors,
  });
};

module.exports = { sendSuccess, sendError };

