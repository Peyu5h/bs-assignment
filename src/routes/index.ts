import { Router } from "express";
import browserRouter from "./browser"

const router = Router();

router.get("/", (req, res) => {
    res.send({
        message: "working",
    });
});

router.use(browserRouter);


export default router;

