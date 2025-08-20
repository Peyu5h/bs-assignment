import express from "express";
import cors from "cors";
import router from "./routes";

const app = express();

app.use(cors({
    origin: "*",
    credentials: true,
}));

app.use(express.json());

app.use(router)

app.listen(3000, () => {
    console.log("http://localhost:3000");
});