import User from "../models/User.js";
import Group from "../models/Group.js";

export const createGroup = async (req, res) => {
  try {
    const { name, members } = req.body; // members are emails from frontend

    // find users by email
    const memberUsers = await User.find({ email: { $in: members } });

    const group = await Group.create({
      name,
      members: memberUsers.map(u => u._id), // convert to ObjectIds
      createdBy: req.user._id,
    });

    res.status(201).json(group);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};
