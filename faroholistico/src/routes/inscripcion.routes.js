import { Router } from "express";
import { recibirInscripcion } from "../controllers/inscripcion.controller.js";

const router = Router();

router.post("/", recibirInscripcion);

export default router;