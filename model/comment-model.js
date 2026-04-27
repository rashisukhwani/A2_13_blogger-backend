const Comment = require("../schemas/comment-schema");

const getCommentDetails = async () => {
  try {
    const comments = await Comment.find();
    console.log("All Comments:", comments);
    return comments;
  } catch (error) {
    console.error("Error in getCommentDetails:", error);
    throw error;
  }
};

const insertComment = async (commentData) => {
  try {
    console.log("Incoming Comment Data:", commentData);

    const newComment = new Comment({
      comment: commentData.comment,
      subject: commentData.subject,
      status: commentData.status,
      created: commentData.created,
      post_id: commentData.post_id,
    });

    const savedComment = await newComment.save();

    console.log("Saved Comment:", savedComment);

    return savedComment;
  } catch (err) {
    console.error("Error in insertComment:", err);
    throw err;
  }
};

const updateComment = async (id, commentsData) => {
  try {
    console.log("Updating Comment ID:", id);
    console.log("Update Data:", commentsData);

    const updatedComment = await Comment.findByIdAndUpdate(
      id,
      {
        comment: commentsData.comment,
        subject: commentsData.subject,
        status: commentsData.status,
        created: commentsData.created,
        post_id: commentsData.post_id,
      },
      { new: true },
    );

    console.log("Updated Comment:", updatedComment);

    return updatedComment;
  } catch (err) {
    console.error("Error in updateComment:", err);
    throw err;
  }
};

const deleteComment = async (id) => {
  try {
    console.log("Deleting Comment ID:", id);

    const deleteResult = await Comment.findByIdAndDelete(id);

    console.log("Delete Result:", deleteResult);

    return deleteResult;
  } catch (err) {
    console.error("Error in deleteComment:", err);
    throw err;
  }
};

module.exports = {
  getCommentDetails,
  insertComment,
  updateComment,
  deleteComment,
};
