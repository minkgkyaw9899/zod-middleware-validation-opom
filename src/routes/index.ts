import express from "express";
import { validator } from "../middleware/validator";
import { nameQuerySchema, nameBodySchema, idSchema } from "../schema";
import { getIdByParam, getNameByBody, getNameByQuery } from "../controller";

const router = express.Router();

router.get("/", validator(nameQuerySchema), getNameByQuery);

router.post("/", validator(nameBodySchema), getNameByBody);

router.get("/:id", validator(idSchema), getIdByParam);

export default router;
