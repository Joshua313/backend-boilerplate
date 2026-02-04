// Library
import express from "express";
import dotEnv from "dotenv";
import session from "express-session";
import mongoStore from "connect-mongo";

dotEnv.config();

// File Import
import UserRoute from "./routes/userRoute.js";
import connectDB from "./configs/db.js";

const port = process.env.PORT
const app = express();

// Middleware
app.use(express.json());

// Routes

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 *60 *60,
        },
        rolling: true,
        store: mongoStore.create({
            mongoUrl: process.env.MONGO_URI,
        }),
    }),
);

app.use("/api/auth", UserRoute);
// Database Connection
connectDB();

app.listen(port, () => {
    console.log(`App is running at http://localhost:${port}`);
})