import { Router } from "express";
import * as noteController from "./notes.controller.js";
import { auth } from "../../middlewares/auth.middleware.js";

const router = Router();

/*  CREATE  */
router.post("/", auth, noteController.createNote);

/*  STATIC ROUTES  */
router.get("/paginate-sort", auth, noteController.paginateNotes);
router.get("/note-by-content", auth, noteController.noteByContent);
router.get("/note-with-user", auth, noteController.noteWithUser);
router.get("/aggregate", auth, noteController.aggregateNotes);

/*  UPDATE  */
router.patch("/all", auth, noteController.updateAllTitles);
router.put("/replace/:noteId", auth, noteController.replaceNote);
router.patch("/:noteId", auth, noteController.updateNote);

/*  READ BY ID  */
router.get("/:noteId", auth, noteController.getNoteById);

/*  DELETE  */
router.delete("/:noteId", auth, noteController.deleteNote);
router.delete("/", auth, noteController.deleteAllNotes); // 

export { router as noteRouter };