import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRouter from "./routes/authRoute.js";
import mongoDbConnection from "./config/mongoDbConfig.js";
import fileRouter from "./routes/fileRoute.js";
import storageRouter from "./routes/storageRoute.js";
import folderRouter from "./routes/folderRoute.js";
import profileRouter from "./routes/profileRoute.js";
import activityRouter from "./routes/activityRoute.js";


dotenv.config();

//establish mongo db connection
mongoDbConnection();

const app = express();

const port = process.env.PORT || 5000;

//middleware
app.use(cors());
app.use(express.json());
// app.use(express.static("uploads"));


app.get("/test",(req,res) => {
    res.status(200).send("my router running");
    
});

//route
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/file", fileRouter);
app.use("/api/v1/storage", storageRouter);
app.use("/api/v1/folder", folderRouter);
app.use("/api/v1/profile", profileRouter);
app.use("/api/v1/activity", activityRouter);


app.listen(port,() => {
    console.log(`local server hitting port:${port}`);
    
})