import * as noteService from "./notes.service.js";

/* Create */
export const createNote = async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }
  const note = await noteService.createNoteService(req.userId, {
    title,
    content,
  });
  res.status(201).json({ message: "Note created successfully", note });
};

/* Update */
export const updateNote = async (req, res) => {
  const { title, content } = req.body;

  if (!title && !content) {
    return res
      .status(400)
      .json({ message: "At least one of title or content is required" });
  }

  const note = await noteService.updateNoteService(
    req.userId,
    req.params.noteId,
    { title, content },
  );

  if (!note) {
    return res
      .status(404)
      .json({ message: "Note not found or not authorized" });
  }

  res.status(200).json({
    message: "Note updated successfully",
    note,
  });
};

/* Replace */
export const replaceNote = async (req, res) => {
  const { title, content, userId } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }
  const note = await noteService.replaceNoteService(
    req.userId,
    req.params.noteId,
    { title, content, userId },
  );
  res.status(200).json({ message: "Note replaced successfully", note });
};

/* Update all titles */
export const updateAllTitles = async (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }
  const result = await noteService.updateAllTitlesService(req.userId, {
    title,
  });
  res.status(200).json({ message: "All titles updated successfully", result });
};

/* Delete one */
export const deleteNote = async (req, res) => {
  const note = await noteService.deleteNoteService(
    req.userId,
    req.params.noteId,
  );

  if (!note) {
    return res.status(404).json({
      message: "Note not found or You are not the owner",
    });
  }

  res.status(200).json({
    message: "Note deleted successfully",
    note,
  });
};
/* Pagination */
export const paginateNotes = async (req, res) => {
  const { page = 1, limit = 5 } = req.query;
  const notes = await noteService.paginateNotesService(req.userId, page, limit);
  res.json(notes);
};

/* Get Note by ID (Owner only) */

export const getNoteById = async (req, res) => {
  try {
    const note = await noteService.getNoteByIdService(
      req.params.noteId,
      req.userId,
    );

    res.status(200).json(note);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

/* Get by content */
export const noteByContent = async (req, res) => {
  try {
    const { content } = req.query;

    if (!content) {
      return res.status(400).json({
        message: "content query parameter is required",
      });
    }

    const note = await noteService.noteByContentService(req.userId, content);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: "Something Eerrro" });
  }
};

/* Populate */
export const noteWithUser = async (req, res) => {
  const notes = await noteService.noteWithUserService(req.userId);
  res.status(200).json(notes);
};

/* Aggregation */
export const aggregateNotes = async (req, res) => {
  const notes = await noteService.aggregateNotesService(
    req.userId,
    req.query.title,
  );
  res.json(notes);
};

/* Delete all */
export const deleteAllNotes = async (req, res) => {
  const result = await noteService.deleteAllNotesService(req.userId);
  res.status(200).json({ message: "Deleted" });
};
