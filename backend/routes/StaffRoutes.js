import express from 'express';
import StaffModel from "../models/StaffModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import StoreModel from '../models/StoreModel.js';
import NotificationModel from '../models/NotificationModel.js';
import ProductModel from '../models/ProductModel.js';
import { StaffAuth } from '../middlewares/StaffAuth.js';

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { store, username, password, PhoneNo, name, email } = req.body;

    const emp = await StaffModel.findOne({ username: username });

    if (emp) {
      return res.status(400).json({ message: "Try with some other username" });
    }

    const hashedpassword = await bcrypt.hash(password, 10);

    const newEmp = await StaffModel.create({
      storeid: store,
      username,
      PhoneNo,
      name,
      email,
      password: hashedpassword,
      verified: false
    });

    const storeInventory = await StoreModel.findOne({ _id: store });
    storeInventory.staffs.push(newEmp._id);

    const notification = await NotificationModel.create({
      type: "New staff request",
      message: `name : ${name} has requested for approval `,
      createdAt: Date.now(),
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000
    });

    storeInventory.notifications.push(notification);

    await storeInventory.save();

    res.status(200).json({ message: "Awaiting manager approval " });
  }
  catch (e) {
    console.log(e);
    res.status(400).json({ message: "Internal server error " });
  }
});

router.get("/stores", async (req, res) => {
  try {
    const stores = await StoreModel.find({}, "_id name");
    res.json(stores);
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: "Failed to fetch stores" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const staff = await StaffModel.findOne({ username });

    if (!staff) {
      return res.status(401).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, staff.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { user: staff.username , role : "staff" },
      process.env.JWT_SECRET,
      { expiresIn: '20h' }
    );

    res.cookie("stafftoken", token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });

    return res.status(200).json({ message: "Login Successful" });
  } catch (e) {
    console.error("Login error:", e);
    return res.status(500).json({ message: "Internal server error" });
  }
});

router.get('/products', StaffAuth, async (req, res) => {
  try {

    const staff = req.staff;
    if (!staff || !staff.storeid) {
      return res.status(404).json({ message: "Staff or store not found" });
    }

    const store = await StoreModel.findById(staff.storeid).lean();

    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    const populatedProducts = await Promise.all(store.products.map(async (p) => {
      const modelData = await ProductModel.findById(p.modelName).lean();
      return {
        ...p,
        modelDetails: modelData,
        storeId: staff.storeid
      };
    }));

    return res.status(200).json(populatedProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    return res.status(500).json({ message: "Server error" });
  }
});


router.post('/product/sell', async (req, res) => {
  try {
    const { storeId, modelId, quantity } = req.body;

    if (!storeId || !modelId || !quantity) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const store = await StoreModel.findById(storeId).populate('products.modelName');
    if (!store) return res.status(404).json({ message: "Store not found" });

    const product = store.products.find(p => p.modelName._id.toString() === modelId);
    if (!product) return res.status(404).json({ message: "Product not found in store" });

    if (product.quantity < quantity) {
      return res.status(400).json({ message: "Not enough quantity in stock" });
    }

    product.quantity -= quantity;
    product.quantitySold += quantity;

    const masterProduct = product.modelName;

    // Handle stock status and notifications
    if (product.quantity === 0) {
      product.status = "OUT_OF_STOCK";
      const notification = await NotificationModel.create({
        message: `Product out of stock: ${masterProduct.modelName}`,
        type: "Out of Stock",
        createdAt: Date.now(),
        expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
      });
      store.notifications.push({ notification_id: notification._id });
    } else if (product.quantity <= product.lowerLimit) {
      product.status = "LOW_STOCK";
      const notification = await NotificationModel.create({
        message: `Low stock alert: ${masterProduct.modelName}`,
        type: "Low Stock Alert",
        createdAt: Date.now(),
        expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
      });
      store.notifications.push({ notification_id: notification._id });
    } else {
      product.status = "IN_STOCK";
    }

    await store.save();

    return res.status(200).json({ message: "Product sold and updated successfully" });
  } catch (error) {
    console.error("❌ Error selling product:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/assign-task", async (req, res) => {
  try {
    const { staffId, description, dueDate } = req.body;

    if (!staffId || !description || !dueDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const staff = await StaffModel.findById(staffId);
    if (!staff) return res.status(404).json({ message: "Staff not found" });

    const newTask = {
      description,
      assignedAt: new Date(),
      dueDate: new Date(dueDate),
      status: "pending"
    };

    staff.tasks.push(newTask);
    await staff.save();

    res.status(200).json({ message: "Task assigned successfully" });
  } catch (e) {
    console.error("Error assigning task:", e);
    res.status(500).json({ message: "Server error while assigning task" });
  }
});

// ✅ NEW: Get all tasks for a staff (protected route)
// router.get("/my-tasks", StaffAuth, async (req, res) => {
//   try {
//     const staff = await StaffModel.findOne({ username: req.staff.username });
//     if (!staff) return res.status(404).json({ message: "Staff not found" });

//     res.status(200).json(staff.tasks);
//   } catch (e) {
//     console.error("Error fetching tasks:", e);
//     res.status(500).json({ message: "Server error" });
//   }
// });

router.get("/my-tasks", StaffAuth, async (req, res) => {
  try {
    // Allow manager to pass staffId in query
    const staffId = req.query.staffId;

    let staff;
    if (staffId) {
      staff = await StaffModel.findById(staffId);
    } else {
      staff = await StaffModel.findOne({ username: req.staff.username });
    }

    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }

    res.status(200).json({ tasks: staff.tasks });
  } catch (e) {
    console.error("Error fetching tasks:", e);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/mark-task-complete", StaffAuth, async (req, res) => {
  try {
    const { description, dueDate } = req.body;

    const staff = await StaffModel.findOne({ username: req.staff.username });
    if (!staff) return res.status(404).json({ message: "Staff not found" });
    const task = staff.tasks.find(t =>
      t.description === description &&
      new Date(t.dueDate).toISOString() === new Date(dueDate).toISOString()
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.status = "completed";
    await staff.save();

    res.status(200).json({ message: "Task marked as completed" });
  } catch (e) {
    console.error("Error marking task done:", e);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/delete-task", StaffAuth, async (req, res) => {
  try {
    const { staffId, description, dueDate } = req.body;
    if (!staffId || !description || !dueDate)
      return res.status(400).json({ message: "Missing fields" });

    const staff = await StaffModel.findById(staffId);
    if (!staff) return res.status(404).json({ message: "Staff not found" });

    staff.tasks = staff.tasks.filter(
      t =>
        !(
          t.description === description &&
          new Date(t.dueDate).toISOString() === new Date(dueDate).toISOString()
        )
    );

    await staff.save();
    res.status(200).json({ message: "Task deleted" });
  } catch (e) {
    console.error("Error deleting task:", e);
    res.status(500).json({ message: "Server error" });
  }
});
router.post("/edit-task", StaffAuth, async (req, res) => {
  try {
    const { staffId, originalDescription, originalDueDate, newDescription, newDueDate, newPriority } = req.body;

    const staff = await StaffModel.findById(staffId);
    if (!staff) return res.status(404).json({ message: "Staff not found" });

    const task = staff.tasks.find(
      t =>
        t.description === originalDescription &&
        new Date(t.dueDate).toISOString() === new Date(originalDueDate).toISOString()
    );

    if (!task) return res.status(404).json({ message: "Task not found" });

    if (newDescription) task.description = newDescription;
    if (newDueDate) task.dueDate = new Date(newDueDate);
    if (newPriority) task.priority = newPriority;

    await staff.save();
    res.status(200).json({ message: "Task updated" });
  } catch (e) {
    console.error("Error editing task:", e);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/change-password", StaffAuth, async (req, res) => {
  const { oldpassword, newpassword } = req.body;

  const staff = req.staff;
  console.log(staff);

  const isPasswordValid = await bcrypt.compare(oldpassword, staff.password);

  if (!isPasswordValid) {
    return res.status(401).json({ message: "Please make sure your old password matches" });
  }

  const hashedPassword = await bcrypt.hash(newpassword, 10);
  staff.password = hashedPassword;
  await staff.save();

  res.status(201).json({ message: "Password changed successfully" });
});

router.get("/logout", (req, res) => {
  res.clearCookie("stafftoken", {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  });

  res.status(200).json({ message: "Logged out successfully." });
});

export default router;
