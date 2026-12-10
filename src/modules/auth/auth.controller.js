import errorResponse from "../../shared/utils/errorResponse.js";
import successResponse from "../../shared/utils/successResponse.js";
import User from "../users/user.model.js";
import argon2 from "argon2";

const signup = async (req, res) => {
  const { fullName, email, password } = req.body;

  // Check required fields
  if (!fullName || !email || !password) {
    throw errorResponse(400, "All fields are required");
  }

  // Validate input types
  if (typeof fullName !== "string" || typeof email !== "string" || typeof password !== "string") {
    throw errorResponse(400, "Invalid input data");
  }

  // Normalize input
  const normalizedName = fullName.trim();
  const normalizedEmail = email.trim().toLowerCase();

  // Basic validation
  if (normalizedName.length < 3 || normalizedName.length > 50) {
    throw errorResponse(400, "Full name must be between 3 and 50 characters");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(normalizedEmail)) {
    throw errorResponse(400, "Please provide a valid email address");
  }

  if (password.length < 8) {
    throw errorResponse(400, "Password must be at least 8 characters");
  }

  // Check existing user
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw errorResponse(409, "Email is already registered");
  }

  // Hash password
  const hashedPassword = await argon2.hash(password);

  // Create user
  try {
    const newUser = await User.create({
      fullName: normalizedName,
      email: normalizedEmail,
      password: hashedPassword,
    });

    // Send success response
    return successResponse(res, {
      statusCode: 201,
      message: "Student registered successfully",
      data: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
        isEmailVerified: newUser.isEmailVerified,
      },
    });
  } catch (error) {
    // Handle duplicate email race condition
    if (error.code === 11000) {
      throw errorResponse(409, "Email is already registered");
    }
    throw error;
  }
};

export { signup };
