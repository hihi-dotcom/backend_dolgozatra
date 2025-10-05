import { Router } from "express";
import { getAllData, getDatafromId, run } from "./controller";
const router = Router();
router.get("/", run);
router.get("/alkatreszek", getAllData);
router.get("alkatreszek/:id", getDatafromId);
export default router;
