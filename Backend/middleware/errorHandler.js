const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Server Error";

  // 1️⃣ Mongoose Bad ObjectId
  if (err.name === "CastError") {
    message = "Resource not found";
    statusCode = 404;
  }

  // 2️⃣ Mongoose Duplicate Key Error
  if (err.code === 11000) {
    message = "Duplicate field value entered";
    statusCode = 400;
  }

  // 3️⃣ Mongoose Validation Error
  if (err.name === "ValidationError") {
    message = Object.values(err.errors)
      .map(val => val.message)
      .join(", ");
    statusCode = 400;
  }

  // 4️⃣ JWT Invalid Token
  if (err.name === "JsonWebTokenError") {
    message = "Invalid token";
    statusCode = 401;
  }

  // 5️⃣ JWT Expired Token
  if (err.name === "TokenExpiredError") {
    message = "Token expired";
    statusCode = 401;
  }

  // 6️⃣ Multer File Size Error
  if (err.code === "LIMIT_FILE_SIZE") {
    message = "File size too large";
    statusCode = 400;
  }

  // 7️⃣ Unauthorized Custom Error
  if (err.name === "UnauthorizedError") {
    message = "Not authorized to access this route";
    statusCode = 403;
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined
  });
};

export default errorHandler;
