import Bug from "../models/bugModel.js";
import User from "../models/userModel.js";




const createBug = async (req, res) => {
  try {
    const { title, description, severity, assignedTo } = req.body;

    if (assignedTo) {

      if (!mongoose.isObjectIdOrHexString(assignedTo)) {
        return res.status(400).json({
          message: "Invalid developer ID"
        });
      }

      const developer = await User.findOne({
        _id: assignedTo,
        role: "developer"
      });

      if (!developer) {
        return res.status(400).json({
          message: "Invalid developer assignment"
        });
      }
    }

    const bug = await Bug.create({
      title,
      description,
      severity,
      assignedTo: assignedTo || null,
      createdBy: req.user._id
    });

    res.status(201).json({
      message: "Bug created successfully",
      bug
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create bug",
      error: error.message
    });
  }
};

const getBugs = async (req, res) => {
  try {
    let query = {
      createdBy: req.user._id
    };

    if (req.user.role === "admin") {
      query = {};
    }
    else if (req.user.role === "developer") {
      query = {
        $or: [
          { assignedTo: req.user._id },
          { assignedTo: { $exists: false } },
          { assignedTo: null }
        ]
      }
    };

    const bugs = await Bug.find(query)
  .populate("createdBy", "_id name role")
  .populate("assignedTo", "_id name role");

    res.status(200).json(bugs);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bugs",
      error: error.message
    });
  }
};
  


export { createBug, getBugs };