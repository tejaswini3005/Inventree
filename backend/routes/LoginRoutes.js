import express from 'express';
import AdminModel from '../models/AdminModel.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { AdminAuth } from '../middlewares/AdminAuth.js';
import ProductModel from '../models/ProductModel.js';
import InventoryModel from '../models/InventoryModel.js';

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await AdminModel.findOne({ username });

    if (!admin) {
      return res.status(401).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { user: admin.username, role : "admin" },
      process.env.JWT_SECRET,
      { expiresIn: '20h' }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // set true if HTTPS in production
      sameSite: 'lax',
    });

    return res.status(200).json({ message: "Login Successful" });
  } catch (e) {
    console.error("Login error:", e);
    return res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/changepassword", AdminAuth, async (req, res) => {
  try {
    const { oldpassword, newpassword } = req.body;

    const admin = await AdminModel.findOne({ username: req.admin.user });
    console.log(admin);

    const isPasswordValid = await bcrypt.compare(oldpassword, admin.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Please make sure your old password matches" });
    }

    const hashedPassword = await bcrypt.hash(newpassword, 10);
    admin.password = hashedPassword;
    await admin.save();

    res.status(201).json({ message: "Password changed successfully" });
  }

  catch (e) {
    res.status(404).json({ message: "Internal server error " });
  }
});

router.get("/categories", AdminAuth, async (req, res) => {
  try {
    const categories = await ProductModel.distinct("category");

    const inventory = await InventoryModel.findOne();

    const products = await Promise.all(
      categories.map(async (cat) => {
        const prodDocs = await ProductModel.find({ category: cat });

        const productsWithQuantity = prodDocs.map(prod => {
          const invEntry = inventory.products.find(item =>
            item.modelName.toString() === prod._id.toString()
          );

          return {
            ...prod.toObject(),
            quantity: invEntry ? invEntry.quantity : 0,
            stockStatus: invEntry ? invEntry.status : "UNKNOWN"
          };
        });

        return {
          category: cat,
          products: productsWithQuantity
        };
      })
    );

    res.status(201).json({ products });

  } catch (e) {
    console.error(e);
    res.status(404).json({ message: "Internal server error" });
  }
});

router.get("/getcategories", AdminAuth, async (req, res) => {
  try {
    const categories = await ProductModel.distinct("category");

    res.status(201).json({ categories });
  }

  catch (e) {
    res.status(400).json({ message: "Internal server Error" });
  }
});

router.post("/products/add-or-update", AdminAuth, async (req, res) => {
  try {
    const {
      companyName,
      modelName,
      category,
      quantity,
      costPrice,
      manufacturingDate,
      dimensions
    } = req.body;

    console.log(req.body);

    const parsedQuantity = parseInt(quantity);
    const parsedCostPrice = parseFloat(costPrice);

    if (!companyName || !modelName || !category || isNaN(parsedQuantity) || isNaN(parsedCostPrice)) {
      return res.status(400).json({ message: "Invalid input data" });
    }

    const existingProduct = await ProductModel.findOne({
      companyName,
      modelName,
      category,
    });

    console.log(existingProduct);

    let inventory = await InventoryModel.findOne();
    if (!inventory) {
      inventory = await InventoryModel.create({ name: "Default Inventory", products: [] });
    }

    console.log(inventory);

    if (existingProduct) {
      if (existingProduct.costPrice != 0) { existingProduct.costPrice = parsedCostPrice; }
      if (manufacturingDate) existingProduct.manufacturingDate = new Date(manufacturingDate);
      if (dimensions) existingProduct.dimensions = dimensions;
      await existingProduct.save();

      const invProd = inventory.products.find(
        (p) => p.modelName && p.modelName.equals(existingProduct._id)
      );

      if (invProd) {
        invProd.quantity += parsedQuantity;
      }
      await inventory.save();

      return res.status(200).json({ message: "Product updated successfully" });

    } else {
      const newProduct = await ProductModel.create({
        companyName,
        modelName,
        category,
        costPrice: parsedCostPrice,
        manufacturingDate: manufacturingDate ? new Date(manufacturingDate) : null,
        dimensions: dimensions || '',
      });

      inventory.products.push({
        modelName: newProduct._id,
        quantity: parsedQuantity,
        category,
      });

      await inventory.save();

      return res.status(201).json({ message: "New product added successfully" });
    }

  } catch (err) {
    console.error("Error adding/updating product:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

router.get("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
  });

  res.status(200).json({ message: "Logged out successfully." });
});

export default router;
