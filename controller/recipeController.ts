import type { NextFunction, Request, Response } from "express";

import Recipe from "../model/recipeModel.js";
import AppError from "../utils/appError.js";

const catchAsync = (fxn: any) => {
  return (req: Request, res: Response, next: NextFunction) => {
    console.log("catchAsync called");
    fxn(req, res, next).catch((error: Error) => {
      console.log("Handler Execute with an error");
      next(error);
    });
  };
};

// Create a new recipe
export const createRecipe = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {
      title,
      ingredients,
      instructions,
      cookingTime,
      difficulty,
      category,
    } = req.body;

    const recipe = await Recipe.create({
      title,
      ingredients,
      instructions,
      cookingTime,
      difficulty,
      category,
    });

    res.status(201).json({
      success: true,
      recipe,
    });
  },
);

// Get all recipes
export const getAllRecipes = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const recipes = await Recipe.find();
    res.status(200).json({ success: true, results: recipes.length, recipes });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get a recipe by ID
export const getRecipeById = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return next(new AppError("Recipe not found", 404));

    res.status(200).json({ success: true, recipe });
  },
);

// Update a recipe by ID
export const updateRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after", runValidators: true },
    );
    if (!updatedRecipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }
    res.status(200).json(updatedRecipe);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a recipe by ID
export const deleteRecipe = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!deletedRecipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }
    res.status(200).json({ message: "Recipe deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
