import type { NextFunction, Request, Response } from "express";

function errorDev(err: any, res: Response) {
  res.status(err.statusCode || 500).json({
    success: false,
    status: err.status || "error",
    error: err,
    message: err.message,
    stack: err.stack,
  });
}

function errorProd(err: any, res: Response) {
  // Operational Errors.
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      success: false,
      status: err.status,
      message: err.message,
    });
  } else {
    // Programming or other unknown errors: don't leak error details to the client.
    return res.status(500).json({
      success: false,
      message: "Something went very wrong!",
    });
  }
}

export default function globalErrorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (process.env.NODE_ENV === "development") {
    console.error("ERROR 💣💣", err);
    errorDev(err, res);
  } else if (process.env.NODE_ENV === "production") {
    let error = { ...err };
    errorProd(err, res);
  }
}
