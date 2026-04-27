const Author = require("../schemas/auther-schema");

const getAuthorData = async () => {
  try {
    const authors = await Author.find();
    console.log("All Authors:", authors);
    return authors;
  } catch (error) {
    console.error("Error in getAuthorData:", error);
    throw error;
  }
};

const addAuthor = async (authorData) => {
  try {
    console.log("Incoming Author Data:", authorData);

    const newAuthor = new Author(authorData);
    const savedAuthor = await newAuthor.save();

    console.log("Saved Author:", savedAuthor);

    return savedAuthor;
  } catch (err) {
    console.error("Error in addAuthor:", err);
    throw err;
  }
};

const updateAuthor = async (id, authorData) => {
  try {
    console.log("Updating Author ID:", id);
    console.log("Update Data:", authorData);

    const updatedAuthor = await Author.findByIdAndUpdate(
      id,
      { $set: authorData },
      { new: true },
    );

    console.log("Updated Author:", updatedAuthor);

    return updatedAuthor;
  } catch (err) {
    console.error("Error in updateAuthor:", err);
    throw err;
  }
};

const deleteAuthor = async (id) => {
  try {
    console.log("Deleting Author ID:", id);

    const deleteResult = await Author.findByIdAndDelete(id);

    console.log("Delete Result:", deleteResult);

    return deleteResult;
  } catch (err) {
    console.error("Error in deleteAuthor:", err);
    throw err;
  }
};

module.exports = { getAuthorData, addAuthor, updateAuthor, deleteAuthor };
