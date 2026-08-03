const { Schema, model } = require("mongoose");
const bcrypt = require("bcrypt");
const { createToken } = require('../services/auth')

const userSchema = Schema(
  {
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    prfileImg: {
      type: String,
      default: "/images/default.png",
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.static("matchPass", async function (email, password) {
  const user = await this.findOne({ email });

  if (!user)  throw new Error("User not Found");

  const isTrue = await bcrypt.compare(password, user.password);
  if (!isTrue) throw new Error("Incorrect password....");

  const token = createToken(user);
  return token;
});

const user = model("user", userSchema);

module.exports = user;
