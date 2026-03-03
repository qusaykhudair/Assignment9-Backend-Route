import Note from "../../DB/model/note.model.js";
import mongoose from "mongoose";


/* Create */
export const createNoteService = (userId, data) => {
  return Note.create({
    ...data,
    userId
  });
};

/* Update */
export const updateNoteService = async (userId, noteId, data) => {
  const updateData = {};

  if (data.title !== undefined) updateData.title = data.title;
  if (data.content !== undefined) updateData.content = data.content;

  return Note.findOneAndUpdate(
    { _id: noteId, userId },
    updateData,
    { returnDocument : "after" }
  );
};

/* Replace */
export const replaceNoteService = (userId, noteId, data) => {
  return Note.findOneAndReplace(
    { _id: noteId, userId },
    { ...data, userId },
    { new: true }
  );
};

/* Update all titles */
export const updateAllTitlesService = (userId, title) => {
  return Note.updateMany(
    { userId },
    { title }
  );
};

/* Delete one */
export const deleteNoteService = (userId, noteId) => {
  return Note.findOneAndDelete({
    _id: noteId,
    userId
  });
};

/* Pagination */
export const paginateNotesService = (userId, page, limit) => {
  return Note.find({ userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
};

/* Get Note by ID (Owner only) */
export const getNoteByIdService = async (noteId, userId) => {
  const note = await Note.findOne({ _id: noteId, userId });

  if (!note) {
    throw new Error("Note not found or you are not the owner");
  }

  return note;
};

/* Get by content */
export const noteByContentService = (userId, content) => {
  return Note.findOne({
    userId,
    content
  });
};

/* Populate */
export const noteWithUserService = (userId) => {
  return Note.find({ userId })
    .select("title userId createdAt")
    .populate("userId", "email");
};

/* Aggregation */
export const aggregateNotesService = (userId, title) => {
  return Note.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId) 
      }
    },
    {
      $match: {
        title: { $regex: title || "", $options: "i" }
      }
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: "$user" },
    {
      $project: {
        title: 1,
        createdAt: 1,
        "user.name": 1,
        "user.email": 1
      }
    }
  ]);
};
/* Delete all */
export const deleteAllNotesService = (userId) => {
  return Note.deleteMany({ userId });
};