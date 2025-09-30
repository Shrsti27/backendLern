import dotenv from "dotenv";

import connectDB from "./db/index.js";
import { app } from "./app.js";

dotenv.config({
  path: "./.env",
});

connectDB()
  .then(() => {
    app.on("ERROR LISTEN", (error) => {
      console.log("ERRR", error);
      throw error;
    });
    app.listen(process.env.PORT || 8080);
    console.log(`SERVER is Running ${process.env.PORT}`);
  })
  .catch((err) => console.log("MONGODB Connection failed", err));
