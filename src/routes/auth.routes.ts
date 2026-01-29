import { Router } from "express";
import { db } from "../db/db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

const router = Router();

/* REGISTER */
router.post("/register", async (req, res) => {
  const { name, email, phone, gender, location, age, password } = req.body;

  await db.insert(users).values({
    name,
    email,
    phone,
    gender,
    location,
    age: Number(age),
    password
  });

  res.json({ message: "Registered successfully" });
});

/* LOGIN */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const result = await db.select().from(users).where(eq(users.email, email));

  if (result.length === 0 || result[0].password !== password) {
    return res.status(401).json({ error: "Invalid login" });
  }

  const user = result[0];

  res.json({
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
});

export default router;
