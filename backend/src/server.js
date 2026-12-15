/** @format */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(
	cors({
		origin: "http://localhost:5173",
	})
);
app.use(rateLimter);

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
	app.listen(PORT, () => {
		console.log("server started on port:", PORT);
	});
});
