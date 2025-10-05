import { Router } from "express";
import { deleteData, getAllData, getDatafromId, InsertData, patchData, putData, run } from "./controller";

const router = Router();
router.get("/", run);
router.get("/alkatreszek", getAllData)
router.get("/alkatreszek/:id", getDatafromId)
router.post("/alkatreszek", InsertData)
router.delete("/alkatreszek/:id", deleteData)
router.put("/alkatreszek/:id", putData)
router.patch("/alkatreszek/:id", patchData)
export default router;
