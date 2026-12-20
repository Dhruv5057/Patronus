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

const updateBug = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: "Invalid bug ID"
      });
    }

    const bug = await Bug.findById(id);

    if (!bug) {
      return res.status(404).json({
        message: "Bug not found"
      });
    }
    const isAdmin = req.user.role === "admin";

const isCreator =
  req.user.role === "tester" &&
  bug.createdBy.toString() === req.user._id.toString();

const isAssignedDeveloper =
  req.user.role === "developer" &&
  bug.assignedTo?.toString() === req.user._id.toString();

if (!isAdmin && !isCreator && !isAssignedDeveloper) {
  return res.status(403).json({
    message: "You are not authorized to update this bug"
  });
}

    const { status } = req.body;

const validStatuses = [
  "open",
  "in-progress",
  "resolved",
  "closed"
];

if (!validStatuses.includes(status)) {
  return res.status(400).json({
    message: "Invalid bug status"
  });
}

bug.status = status;

await bug.save();

res.status(200).json({
  message: "Bug updated successfully",
  bug
});

  } catch (error) {
    res.status(500).json({
      message: "Failed to update bug"
    });
  }
};
  


export { createBug, getBugs, updateBug };