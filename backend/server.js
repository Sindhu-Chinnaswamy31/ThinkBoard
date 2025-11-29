import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import notesRoutes from "./src/routes/notesRoutes.js";
import { connectDB } from "./src/config/db.js";
import rateLimiter from "./src/middleware/rateLimiter.js";

dotenv.config();

const PORT = process.env.PORT || 3008;
const __dirname = path.resolve();
const app = express();

//middleware
if(process.env.NODE_ENV !== "production"){
    app.use(
        cors({
            origin: "http://localhost:5173"
        })
    );
}

app.use(express.json());//this is a middleware will parse json data to req.body
app.use(rateLimiter);


app.use('/api/notes',notesRoutes);

if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")));
    
     app.get(/.*/, (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend/dist", "index.html"));
    });

}

connectDB().then(()=>{
    app.listen(PORT, () => {
        console.log("Servere is running on port 3008")
    });
});
