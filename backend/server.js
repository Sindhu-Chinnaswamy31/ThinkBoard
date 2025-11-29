import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoutes from "./src/routes/notesRoutes.js";
import { connectDB } from "./src/config/db.js";
import rateLimiter from "./src/middleware/rateLimiter.js";

dotenv.config();

const PORT = process.env.PORT || 3008;
const app = express();

//middleware
app.use(
    cors({
        origin: "http://localhost:5173"
    })
);
app.use(express.json());//this is a middleware will parse json data to req.body
app.use(rateLimiter);


app.use('/api/notes',notesRoutes);

connectDB().then(()=>{
    app.listen(PORT, () => {
        console.log("Servere is running on port 3008")
    });
});
