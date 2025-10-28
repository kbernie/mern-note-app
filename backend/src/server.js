import express from "express";
//const express = require("express");
import dotenv from "dotenv";
import cors from 'cors';

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001


// middleware
app.use(cors({
    origin: "http://localhost:5173",  
}));
app.use(express.json());

/*   middleware example:
app.use((req, res, next) => {
    console.log("after request, before response");
    next();
});
*/

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on port: ", PORT);
    });
}); 







