import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./DB/connection.db.js";
import { userRouter } from "./modules/user/user.routes.js";
import { noteRouter } from "./modules/notes/notes.routes.js";
dotenv.config();

function bootstrap() {
  const app = express();

  /* ================= Middleware ================= */
  // Parse JSON body
  app.use(express.json());

  /* ================= Routes ================= */
  app.get("/", (req, res) => {
    res.send("Sticky Notes API is running 🚀");
  });

  // Users APIs
app.use('/users' , userRouter);


  // Notes APIs
app.use('/notes', noteRouter);
  /* ================= Invalid Routes ================= */
app.use('{/*dummy}', (req, res) => {
    return res.status(404).json({ message: "Invalid application routing" })
})
  /* ================= Global Error Handler ================= */
  app.use((error, req, res, next) => {
    const status = error.cause?.status || 500;

    res.status(status).json({
      message:
        status === 500
          ? "Something went wrong"
          : error.message || "Something went wrong",
      stack:
        process.env.NODE_ENV === "development"
          ? error.stack
          : undefined
    });
  });

  /* ================= DB & Server ================= */
  connectDB();

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () =>
    console.log(`Server running on port ${PORT}`)
  );
}

export default bootstrap;