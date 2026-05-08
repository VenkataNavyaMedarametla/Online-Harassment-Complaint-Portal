import { Router } from "express";
import { db } from "../db/db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

const router = Router();

/* ================= REGISTER ================= */

router.post("/register", async (req, res) => {

  try {

    const {
      name,
      email,
      phone,
      gender,
      location,
      age,
      password
    } = req.body;

    console.log("REGISTER DATA:", req.body);

    // CHECK EXISTING USER
    const existingUser =
      await db.select()
      .from(users)
      .where(eq(users.email, String(email).trim()));

    if(existingUser.length > 0){

      return res.status(400).json({
        error: "Email already exists"
      });

    }

    // INSERT USER
    await db.insert(users).values({

      name: String(name).trim(),

      email: String(email).trim(),

      phone: String(phone).trim(),

      gender: String(gender).trim(),

      location: String(location).trim(),

      age: Number(age),

      password: String(password).trim()

    });

    console.log("USER REGISTERED SUCCESSFULLY");

    res.json({

      success: true,

      message: "Registered successfully"

    });

  } catch(error){

    console.log("REGISTER ERROR:", error);

    res.status(500).json({
      error: "Registration failed"
    });

  }

});

/* ================= LOGIN ================= */

router.post("/login", async (req, res) => {

  try {

    const email =
      String(req.body.email).trim();

    const password =
      String(req.body.password).trim();

    console.log("LOGIN EMAIL:", email);
    console.log("LOGIN PASSWORD:", password);

    // FIND USER
    const result =
      await db.select()
      .from(users)
      .where(eq(users.email, email));

    console.log("DATABASE RESULT:", result);

    // USER NOT FOUND
    if(result.length === 0){

      return res.status(401).json({
        error: "User not found"
      });

    }

    const user = result[0];

    console.log("DATABASE PASSWORD:", user.password);

    // PASSWORD CHECK
    if(
      String(user.password).trim() !== password
    ){

      return res.status(401).json({
        error: "Invalid password"
      });

    }

    console.log("LOGIN SUCCESS");

    // SUCCESS RESPONSE
    res.json({

      success: true,

      message: "Login success",

      user: {

        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        gender: user.gender,
        location: user.location,
        age: user.age

      }

    });

  } catch(error){

    console.log("LOGIN ERROR:", error);

    res.status(500).json({
      error: "Login failed"
    });

  }

});

export default router;