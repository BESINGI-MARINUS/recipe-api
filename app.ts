import express from "express";
import morgan from "morgan";
import type { Application, NextFunction, Request, Response } from "express";

import recipeRoutes from "./Routes/recipeRoutes.js";
import globalErrorHandler from "./utils/globalErrorHandler.js";
import AppError from "./utils/appError.js";

const app: Application = express();

// Middleware for logging HTTP requests in development mode
console.log("Current Environment: ", process.env.NODE_ENV);
console.log("PORT: ", process.env.NODE_ENV);
console.log("DB: ", process.env.NODE_ENV);
if (process.env.NODE_ENV === "development") app.use(morgan("dev"));

// Middleware to parse request body as JSON
app.use(express.json());

// Mount the recipe routes
app.use("/api/v1/recipes", recipeRoutes);

// Handle undefined routes
app.use((req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global error handling middleware
app.use(globalErrorHandler);

export default app;
