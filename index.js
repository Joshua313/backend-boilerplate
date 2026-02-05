// Library
import express from "express";
import dotEnv from "dotenv";
import session from "express-session";
import mongoStore from "connect-mongo";
import cors from "cors";    // will bypass and connect to other database/server
import helmet from "helmet"; // this will remove the "Powered by under console and network in chrome browser when inspecting"



dotEnv.config();

// File Import
import UserRoute from "./routes/userRoute.js";
import connectDB from "./configs/db.js";
import limiterConfig from "./configs/limiter.js";

const port = process.env.PORT
const app = express();

// Middleware
app.use(limiterConfig);
app.use(helmet());
app.use(cors());
app.use(express.json());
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


// Routes
app.use("/api/auth", UserRoute);
// Database Connection
connectDB();

app.listen(port, () => {
    console.log(`App is running at http://localhost:${port}`);
})