import { Router, Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AppDataSource } from "../config/db";
import { User } from "../entities/user";

const userRepo = AppDataSource.getRepository(User);
const router = Router();


// Signup
router.post("/register", async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const existing = await userRepo.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = userRepo.create({ email, password: hashed });
    await userRepo.save(user);

    res.status(201).json({
      
      message: "User created",
      user:{
        "id":user.id,
        "email":user.email,
        
      }
      
      });


  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Login
router.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await userRepo.findOne({ where: { email } });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, "secret123", { expiresIn: "1h" });
    res.json({
        "email":user.email,
      "access_token": token 
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// Authentication Middleware
export const auth = (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers["authorization"];
  if (!header) return res.status(401).json({ message: "No token provided" });

  const token = header.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Invalid token" });

  try {
    const decoded = jwt.verify(token, "secret123");
    (req as any).user = decoded; 
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export default router;
