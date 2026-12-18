import User from "../models/userModel.js";

const getDevelopers = async (req, res) => {
  try {
    const developers = await User.find({
      role: "developer"
    }).select("_id name role");

    res.status(200).json(developers);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch developers"
    });
  }
};

export { getDevelopers };