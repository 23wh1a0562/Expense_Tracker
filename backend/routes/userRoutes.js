const express = require("express");
const User = require("../models/User");
const upload = require("../middleware/upload");

const router = express.Router();

// UPDATE PROFILE
router.put("/update-profile/:id", upload.single("profilePic"), async (req, res) => {
  try {
    const { name, email } = req.body;

    const updatedData = {
      name,
      email,
    };

    if (req.file) {
      updatedData.profilePic = req.file.filename;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Profile update failed" });
  }
});
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // For now simple response (no email sending yet)
    res.json({ message: "Password reset link sent (demo mode)" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;