const { Schema, model,} = require("mongoose");

const userschema = new Schema({
  name: {
    type: String,
    required: true,
    minlength: 3,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  addresses: [
    {
      country: { type: String, required:true },
      state: { type: String, required:true },
      city: { type: String, required:true },
      postalCode: { type: String, required:true },
      street: { type: String, required:true },
      landmark: { type: String, required:true },
      mobileNumber: { type: Number, required:true },
      name:{ type: String, required:true },
      label: { type: String, default: 'Home' }, // e.g., "Home", "Work"
      isDefault: { type: Boolean, default: false }, // Indicates default address
    },
  ],
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  sessions: [
    {
      // deviceId: { type: String, required: true }, // Unique ID for the device (e.g., UUID)
      deviceName: { type: String }, // Optional, e.g., "Chrome on Windows 10"
      ip: { type: String }, // User's IP address
      loggedInAt: { type: Date, default: Date.now }, // Login timestamp
      lastActiveAt: { type: Date, default: Date.now }, // Last activity timestamp
    },
  ],
});

module.exports = model("userschema", userschema);