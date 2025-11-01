import { db } from "../db/index.js";
import { usersTable } from "../models/user.models.js";
import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import {
  signupPostRequestSchema,
  loginPostRequestSchema,
} from "../validation/request.validation.js";

// normal way of doing signup (manual validation)
// export const userSignup = async (req, res) => {
//     const { firstname, lastname, email, password } = req.body;

//     if (!req.body) {
//         return res.status(400).json({ message: "Request body is missing" });
//     }
//     try {
//         if (!firstname || !email || !password || firstname === "" || email === "" || password === "") {
//             return res.status(400).json({ message: "All fields are required" });
//         }

//         const existingUser = await db.select({ email: usersTable.email }).from(usersTable).where(eq(usersTable.email, email));
//         if (existingUser.length > 0) {
//             return res.status(400).json({ message: "User already exists" });
//         }

//         // Hash password with minimal salt rounds for maximum speed
//         const saltRounds = 6;
//         const hashedPassword = await bcrypt.hash(password, saltRounds);

//         const user = await db.insert(usersTable).values({
//             firstname,
//             lastname,
//             email,
//             password: hashedPassword,
//             salt, // Not used - bcrypt includes salt in hash
//         }).returning();

//         return res.status(201).json({
//             message: "User created successfully",
//             user: {
//                 id: user[0].id,
//                 firstname: user[0].firstname,
//                 lastname: user[0].lastname,
//                 email: user[0].email,
//                 createdAt: user[0].createdAt
//             }
//         });
//     } catch (error) {
//         console.error("Error creating user:", error);
//         return res.status(500).json({ message: "Internal server error" });
//     }
// }

/* using zod for signup validation */
export const userSignup = async (req, res) => {
  const validationResult = await signupPostRequestSchema.safeParseAsync(
    req.body
  );
  if (validationResult.error) {
    return res.status(400).json({ error: validationResult.error.format() });
  }

  const { firstname, lastname, email, password } = validationResult.data;

  try {
    const existingUser = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));
    if (existingUser.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    const saltRounds = 6; // Minimal salt rounds for speed
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = await db
      .insert(usersTable)
      .values({
        firstname,
        lastname,
        email,
        password: hashedPassword,
      })
      .returning();

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: user[0].id,
        firstname: user[0].firstname,
        lastname: user[0].lastname,
        email: user[0].email,
        createdAt: user[0].createdAt,
      },
    });
  } catch (error) {
    console.error("Error creating user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// nromral way of doing login (manual validation)
// export const userLogin = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         if (!email || !password || email === "" || password === "") {
//             return res.status(400).json({ message: "All fields are required" });
//         }

//         const existingUser = await db.select({
//             id: usersTable.id,
//             firstname: usersTable.firstname,
//             lastname: usersTable.lastname,
//             email: usersTable.email,
//             password: usersTable.password
//         }).from(usersTable).where(eq(usersTable.email, email));
//         if (existingUser.length === 0) {
//             return res.status(400).json({ message: "Invalid email or password" });
//         }

//         const user = existingUser[0];

//         // Check if password exists
//         if (!user.password) {
//             return res.status(400).json({ message: "Invalid email or password" });
//         }

//         const isPasswordValid = await bcrypt.compare(password, user.password);
//         if (!isPasswordValid) {
//             return res.status(400).json({ message: "Invalid email or password" });
//         }

//         const payload = {
//             id: user.id,
//             email: user.email,
//         };

//         const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

//         return res.status(200).json({
//             message: "Login successful",
//             token,
//             user: {
//                 id: user.id,
//                 firstname: user.firstname,
//                 lastname: user.lastname,
//                 email: user.email
//             }
//         });
//     } catch (error) {
//         console.error("Error logging in user:", error);
//         return res.status(500).json({ message: "Internal server error" });
//     }
// }

/* using zod for login validation */
export const userLogin = async (req, res) => {
  try {
    const validationResult = await loginPostRequestSchema.safeParseAsync(
      req.body
    );
    if (validationResult.error) {
      return res.status(400).json({ error: validationResult.error.format() });
    }

    const { email, password } = validationResult.data;

    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    if (!user.password) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const payload = {
      id: user.id,
      email: user.email,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error logging in user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
