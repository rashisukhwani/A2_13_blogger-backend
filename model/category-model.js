const Category = require("../schemas/category-schema");

const getCatDetails = async () => {
  try {
    const categories = await Category.find();
    console.log("All Categories:", categories);
    return categories;
  } catch (error) {
    console.error("Error in getCatDetails:", error);
    throw error;
  }
};

const addCategory = async (categoryData) => {
  try {
    console.log("Incoming Category Data:", categoryData);

    const newCategory = new Category({
      cat_name: categoryData.cat_name,
      cat_desc: categoryData.cat_desc,
      status: categoryData.status,
      created: categoryData.created,
    });

    const savedCategory = await newCategory.save();

    console.log("Saved Category:", savedCategory);

    return savedCategory;
  } catch (err) {
    console.error("Error in addCategory:", err);
    throw err;
  }
};

const updateCategory = async (catid, catPostData) => {
  try {
    console.log("Updating Category ID:", catid);
    console.log("Update Data:", catPostData);

    const updatedCategory = await Category.findByIdAndUpdate(
      catid,
      {
        cat_name: catPostData.cat_name,
        cat_desc: catPostData.cat_desc,
        status: catPostData.status,
        created: catPostData.created,
      },
      { new: true },
    );

    console.log("Updated Category:", updatedCategory);

    return updatedCategory;
  } catch (err) {
    console.error("Error in updateCategory:", err);
    throw err;
  }
};

const deleteCatData = async (catid) => {
  try {
    console.log("Deleting Category ID:", catid);

    const deleteResult = await Category.findByIdAndDelete(catid);

    console.log("Delete Result:", deleteResult);

    return deleteResult;
  } catch (err) {
    console.error("Error in deleteCatData:", err);
    throw err;
  }
};

module.exports = { getCatDetails, addCategory, updateCategory, deleteCatData };
