import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config({ path: ".env" });

import app from "./app.js";

const DB: string = process.env.DATABASE_URL || "";

async function main(DB: string) {
  try {
    await mongoose.connect(DB);
    console.log("Database Connection Successfully!");
  } catch (err: any) {
    console.error("ERROR 💣💣", err.message);
  }
}
main(DB);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
