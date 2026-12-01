import { Router } from "express";
import { recibirInscripcion } from "../controllers/inscripcion.controller.js";
import {rateLimit} from "express-rate-limit";

const router = Router();
const limitadorForm = rateLimit({
windowMs: 10*60*1000,  // valor seria 10mi para que cierre seccion
limit: 300,
standardHeaders: true,
legacyHeaders: false,
message:"Demaciodos intentos, vuelva mas tarde.",
});
router.post("/",limitadorForm , recibirInscripcion);

export default router;