const notFound = (req, res, next) => {
    const error = new Error(`Route not found - ${req.originalUrl}`);
    res.status(404);
    next(error);
  };
  
  const errorHandler = (err, req, res, next) => {
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    let message = err.message || "Server Error";
  
    if (err.name === "MulterError") {
      statusCode = 400;
  
      if (err.code === "LIMIT_FILE_SIZE") {
        message = "File size is too large. Maximum file size is 5MB.";
      }
    }
  
    return res.status(statusCode).json({
      success: false,
      message,
      stack: process.env.NODE_ENV === "production" ? null : err.stack
    });
  };
  
  module.exports = {
    notFound,
    errorHandler
  };