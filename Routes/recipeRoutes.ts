import express from "express";
import type { Router } from "express";

import {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
} from "../controller/recipeController.js";

const router: Router = express.Router();

router.route("/").get(getAllRecipes).post(createRecipe);

router
  .route("/:id")
  .get(getRecipeById)
  .patch(updateRecipe)
  .delete(deleteRecipe);

export default router;
