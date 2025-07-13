import express from "express";
import ReturnModel from "../models/ReturnModel.js";
import { ManagerAuth } from "../middlewares/ManagerAuth.js";
import { AdminAuth } from "../middlewares/AdminAuth.js";
import { StaffAuth } from "../middlewares/StaffAuth.js";

const router = express.Router();

router.post("/create", ManagerAuth, async (req, res) => {
  try {
    const returnRequest = new ReturnModel({
      item: req.body.item,
      reason: req.body.reason,
      quantity: req.body.quantity,
      date: req.body.date,
      category: req.body.category,
      managerId: req.manager._id,
    });

    await returnRequest.save();
    res.status(201).json(returnRequest);
  } catch (err) {
    console.error("❌ Return create error:", err);
    res.status(500).json({ error: "Failed to create return request" });
  }
});

router.post("/create/staff", StaffAuth, async (req, res) => {
  try {
    const returnRequest = new ReturnModel({
      item: req.body.item,
      reason: req.body.reason,
      quantity: req.body.quantity,
      date: req.body.date,
      category: req.body.category,
      staffId: req.staff._id,
    });

    await returnRequest.save();
    res.status(201).json(returnRequest);
  } catch (err) {
    console.error("❌ Staff return create error:", err);
    res.status(500).json({ error: "Failed to create return request" });
  }
});

router.get("/my-returns", ManagerAuth, async (req, res) => {
  try {
    const myReturns = await ReturnModel.find({ managerId: req.manager._id }).sort({ date: -1 });
    res.status(200).json(myReturns);
  } catch (err) {
    console.error("❌ Error fetching manager returns:", err);
    res.status(500).json({ error: "Failed to fetch return history" });
  }
});

router.get("/my-returns/staff", StaffAuth, async (req, res) => {
  try {
    const returns = await ReturnModel.find({ staffId: req.staff._id }).sort({ date: -1 });
    res.status(200).json(returns);
  } catch (err) {
    console.error("❌ Error fetching staff returns:", err);
    res.status(500).json({ error: "Failed to fetch your return requests" });
  }
});
  
router.get("/all", AdminAuth, async (req, res) => {
  try {
    const returns = await ReturnModel.find()
      .populate("managerId", "name email")
      .populate("staffId", "name email");

    res.status(200).json(returns);
  } catch (err) {
    console.error("❌ Error fetching all returns:", err);
    res.status(500).json({ error: "Failed to fetch returns" });
  }
});

router.patch("/status/:id", AdminAuth, async (req, res) => {
  try {
    const updated = await ReturnModel.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.status(200).json(updated);
  } catch (err) {
    console.error("❌ Error updating return status:", err);
    res.status(500).json({ error: "Failed to update return status" });
  }
});

export default router;
