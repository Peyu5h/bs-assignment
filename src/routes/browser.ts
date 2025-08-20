import { Router } from "express";
import { clearBrowserHandler, closeBrowserHandler, getUrlHandler, openBrowserHandler } from "../controllers/browserController";


const router = Router();

router.get('/start', openBrowserHandler);
router.get('/stop', closeBrowserHandler);
router.get('/geturl', getUrlHandler);
router.get('/cleanup', clearBrowserHandler);

export default router;