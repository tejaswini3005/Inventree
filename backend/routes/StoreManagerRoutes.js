// import express from 'express';
// import StoreManagerModel from '../models/StoreManagerModel.js';
// import StoreModel from "../models/StoreModel.js";
// import jwt from 'jsonwebtoken';
// import bcrypt from 'bcryptjs'; 

// const router = express.Router();

// router.post("/login", async (req, res) => {
//   try {
//     const { username, password } = req.body;
//     const manager = await StoreManagerModel.findOne({ username });

//     if (!manager) {
//       return res.status(401).json({ message: "User not found" });
//     }

//     const isPasswordValid = await bcrypt.compare(password, manager.password);

//     if (!isPasswordValid) {
//       return res.status(401).json({ message: "Invalid password" });
//     }

//     const store = await StoreModel.findOne({_id : manager.storeid});
    
//     if(store.products.length === 0 ) {
//         res.status(300).json({message : "Please complete the details "});
//     }

//     const token = jwt.sign(
//       { user: manager.username },
//       process.env.JWT_SECRET,
//       { expiresIn: '20h' }
//     );

//     res.cookie("token", token, {
//       httpOnly: true,
//       secure: false, 
//       sameSite: 'lax',
//     });

//     return res.status(200).json({ message: "Login Successful" });
//   } catch (e) {
//     console.error("Login error:", e); 
//     return res.status(500).json({ message: "Internal server error" });
//   }
// });

// router.get("/logout", (req, res) => {
//   res.clearCookie("token", {
//     httpOnly: true,
//     secure: false,
//     sameSite: 'lax',
//   });

//   res.status(200).json({ message: "Logged out successfully." });
// });

// export default router;


// backend/routes/storeManager.js
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import StoreManagerModel from '../models/StoreManagerModel.js';
import StoreModel from "../models/StoreModel.js";

const router = express.Router();


router.post('/login', async (req, res) => {
  const { email, username, password } = req.body;

  try {
 
    const manager = await StoreManagerModel.findOne({
      $or: [{ email }, { username }]
    });

    if (!manager) {
      return res.status(404).json({ message: 'Manager not found' });
    }

    const isMatch = await bcrypt.compare(password, manager.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    const store = await StoreModel.findById(manager.storeid);
    if (store && store.products.length === 0) {
      return res.status(300).json({ message: 'Please complete the store details' });
    }

    const token = jwt.sign(
      { id: manager._id, role: 'store-manager' },
      process.env.JWT_SECRET,
      { expiresIn: '2d' }
    );
    
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });

    res.status(200).json({
      message: 'Login successful',
      token,
      manager: {
        id: manager._id,
        name: manager.name,
        email: manager.email,
        username: manager.username,
        storeid: manager.storeid
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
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
