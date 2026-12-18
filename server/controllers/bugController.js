import Bug from "../models/bugModel.js";

const createBug = async (req, res) => {
  try {
    const { title, description, severity } = req.body;

    const bug = await Bug.create({
      title,
      description,
      severity,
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

    const bugs = await Bug.find(query);

    res.status(200).json(bugs);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bugs",
      error: error.message
    });
  }
};
  


export { createBug, getBugs };