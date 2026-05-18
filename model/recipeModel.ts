import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      minlength: [3, "Recipe title must be at least 3 characters long"],
      maxlength: [100, "Recipe title must be less than 100 characters long"],
      required: [true, "Please enter a recipe title"],
    },
    ingredients: {
      type: [String],
      required: [
        true,
        "Please enter the ingredients required to make this recipe",
      ],
    },
    instructions: {
      type: String,
      required: [
        true,
        "Please enter the instructions on how to prepare this recipe",
      ],
    },
    cookingTime: {
      type: Number,
      min: [1, "Cooking time must be at least 1 minute"],
      required: [true, "Please enter the cooking time for this recipe"],
    },
    difficulty: {
      type: String,
      enum: {
        values: ["Easy", "Medium", "Hard"],
        message: "Difficulty level must be one of Easy, Medium, or Hard",
      },
      required: [true, "Please select the difficulty level for this recipe"],
    },
    category: {
      type: String,
      enum: {
        values: ["Breakfast", "Lunch", "Dinner", "Dessert"],
        message: "Category must be one of Breakfast, Lunch, Dinner, or Dessert",
      },
      required: [true, "Please select a category for this recipe"],
    },
  },
  {
    timestamps: true,
  },
);

recipeSchema.index({ title: 1 });

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;
