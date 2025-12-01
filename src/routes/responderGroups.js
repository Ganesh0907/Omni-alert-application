const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authMiddleware");

const {
  createGroup,
  getGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
} = require("../controllers/responderGroupController");   // FIXED NAME

router.post("/", authenticate, createGroup);
router.get("/", authenticate, getGroups);
router.get("/:id", authenticate, getGroupById);
router.put("/:id", authenticate, updateGroup);
router.delete("/:id", authenticate, deleteGroup);

module.exports = router;
