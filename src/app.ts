import videoRoutes from "./routes/video";
import express from "express";

import cors from "cors";
import "reflect-metadata";

import authRoutes from "./routes/auth";
import { setupSwagger } from "./docs/swagger";



const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/videos", videoRoutes); 


setupSwagger(app); 
console.log("Swagger documentation link: http://localhost:4000/api-docs");


export default app;







