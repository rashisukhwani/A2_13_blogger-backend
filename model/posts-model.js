const Posts = require("../schemas/posts-schema");

const getPostDetails = async () => {
  try {
    const postData = await Posts.find()
      .populate("category", "_id cat_name cat_desc")
      .populate("author", "_id first_name last_name email phone");

    console.log("All Posts:", postData);
    return postData;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const addPostDetails = async (postData) => {
  try {
    console.log(postData);

    const newPost = new Posts(postData);
    const insertResult = await newPost.save();

    console.log("Inserted post:", insertResult);
    return insertResult;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

const updatePostDetails = async (idpost, data) => {
  try {
    console.log(idpost, data);

    const updateResult = await Posts.updateOne(
      { _id: idpost },
      { $set: { ...data } },
    );

    console.log("Update result:", updateResult);
    return updateResult;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

const deletePostDetails = async (idpost) => {
  try {
    console.log(idpost);

    const deleteResult = await Posts.deleteOne({ _id: idpost });

    console.log("Delete result:", deleteResult);
    return deleteResult;
  } catch (err) {
    console.error(err);
    throw err;
  }
};

module.exports = {
  getPostDetails,
  addPostDetails,
  updatePostDetails,
  deletePostDetails,
};
