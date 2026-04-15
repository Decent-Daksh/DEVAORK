require("dotenv").config();
const express = require("express");
const router = express.Router();
const User = require("../models/Users.js");
const fetchuser = require("../middleware/fetchuser.js");
const { sendWelcomeEmail } = require("../emails/account.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { body, validationResult } = require("express-validator");

// Route 1: Register a new user using POST "/api/auth/register". No login required
router.post(
  "/register",
  [
    body("name", "Enter a valid name").escape().isLength({ min: 3 }),
    body("email", "Enter a valid email").escape().isEmail(),
    body("password", "Password must be at least 6 characters")
      .escape()
      .isLength({ min: 6 }),
  ],
  async (req, res) => {
    // If there are errors, return Bad request and the errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    try {
      const userExist = await User.findOne({ email: req.body.email });
      if (userExist) {
        return res.status(422).json({ error: "User already exists" });
      }

      // Hash the password
      const salt = await bcrypt.genSalt(10);
      const hashpassword = await bcrypt.hash(req.body.password, salt);

      const user = new User();
      user.name = req.body.name;
      user.email = req.body.email;
      user.password = hashpassword;
      user.sessions = [
        {
          deviceName: req.body.deviceName,
          ip: req.ip,
        },
      ];

      await user.save();
      sendWelcomeEmail(user.email, user.name);

      const data = {
        user: {
          id: user._id,
          role: user.role,
        },
      };

      const token = jwt.sign(data, process.env.JWT_SIGNATURE, {
        expiresIn: "1h",
      });
      res.status(201).json({ token });
    } catch (error) {
      console.error("Error during registration:", error);
      // Send an error response
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
);

// Route 2: loggin a user using POST "/api/auth/loggin". No login required
router.post(
  "/loggin",
  [
    body("email", "Enter a valid email").escape().isEmail(),
    body("password", "Password can`t be blank").exists(),
  ],
  async (req, res) => {
    let success = false;
    // If there are errors, return Bad request and the errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }

    try {
      const userExist = await User.findOne({ email: req.body.email });
      if (!userExist) {
        return res
          .status(422)
          .json({ error: "Please try to login with correct credentials" });
      }

      const passwordCompare = await bcrypt.compare(
        req.body.password,
        userExist.password
      );
      if (!passwordCompare) {
        return res.status(422).json({ error: "Please try to login with correct credentials" });
      }

      userExist.sessions.push({
        deviceName: req.body.deviceName,
        ip: req.ip,
      });
      userExist.save();
      const data = {
        user: {
          id: userExist._id,
          role: userExist.role,
        },
      };

      const authtoken = jwt.sign(data, process.env.JWT_SIGNATURE);
      success = true;
      res.status(200).json({ success, authtoken });
    } catch (error) {
      console.error("Error during Loggin:", error);
      // Send an error response
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
);

//Route 3: Get a User details using: POST "/api/auth/getuser". login required
router.post("/getuser", fetchuser, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select("name email addresses");
    res.send(user);
  } catch (error) {
    console.error(error.massage);
    res.status(500).send("Internal server error");
  }
});

//Route 4: add a User address using: POST "/api/auth/address". login required
router.post("/addNewAddress", fetchuser, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);
    if (!user) return res.status(401).send("User not found");
    user.addresses.push({
      country: req.body.country,
      state: req.body.state,
      city: req.body.city,
      postalCode: req.body.postalCode,
      mobileNumber: req.body.mobileNumber,
      name: req.body.fullname,
      street: req.body.street,
      landmark: req.body.landmark,
      label: req.body.label,
      isDefault: "true",
    });
    for (i = 0; i < user.addresses.length - 2; i++) {
      user.addresses[i].isDefault = "false";
    }
    await user.save();
    res.status(201).send("success");
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal server error");
  }
});

//Route 5: Update a User address using: PUT "/api/auth/address". login required
router.put("/updateAddress", fetchuser, async (req, res) => {
  try {
    const userId = req.user.id;
    const addressId = req.body.addressId; // Assuming the addressId is sent in the request body
    const user = await User.findById(userId);

    if (!user) return res.status(401).send("User not found");

    // Find the address by its _id
    const address = user.addresses.id(addressId);

    if (!address) return res.status(404).send("Address not found");

    // Update the address fields
    address.country = req.body.country || address.country;
    address.state = req.body.state || address.state;
    address.city = req.body.city || address.city;
    address.postalCode = req.body.postalCode || address.postalCode;
    address.mobileNumber = req.body.mobileNumber || address.mobileNumber;
    address.name = req.body.fullname || address.name;
    address.street = req.body.street || address.street;
    address.landmark = req.body.landmark || address.landmark;
    address.label = req.body.label || address.label;
    address.isDefault = req.body.isDefault || address.isDefault;

    if (req.body.isDefault) {
      user.addresses.forEach((element) => {
        if (element._id == addressId) element.isDefault = "true";
        else element.isDefault = "false";
      });
    }

    await user.save();
    res.status(200).send("Address updated successfully");
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal server error");
  }
});

//Route 6: Delete an address using: Delete "/api/auth/address". login required
router.delete("/delete", fetchuser, async (req, res) => {
  try {
    const userId = req.user.id;
    const addressId = req.body.addressId; // Assuming the addressId is sent in the request body
    const user = await User.findById(userId);

    if (!user) return res.status(401).send("User not found");

    // Find the address by its _id
    const address = user.addresses.id(addressId);

    if (!address) return res.status(404).send("Address not found");

    // If the address was the default one, set the first address in the list as the default
    if (address.isDefault && user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }
    // Delete the address fields
    await user.save();
    res.status(200).send("Address Deleted successfully");
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal server error");
  }
});

module.exports = router;
