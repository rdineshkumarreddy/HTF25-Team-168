import Bill from "../models/Bill.js";
import Group from "../models/Group.js";

export const addBill = async (req, res) => {
  const { groupId, description, amount, paidBy } = req.body;

  const group = await Group.findById(groupId).populate("members");
  if (!group) return res.status(404).json({ message: "Group not found" });

  const bill = await Bill.create({ group: groupId, description, amount, paidBy });
  const splitAmount = amount / group.members.length;

  res.json({ bill, splitAmount });
};

export const getBills = async (req, res) => {
  const bills = await Bill.find({}).populate("group").populate("paidBy", "name");
  res.json(bills);
};
