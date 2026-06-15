import express from "express"
import especialidadMedicaController from "../controller/especialidadController.js"

const router = express.Router();

router.get("/", especialidadMedicaController.getEspecialidad)
router.post("/", especialidadMedicaController.insertEspecialidad)
router.delete("/:id", especialidadMedicaController.deleteEspecialidad)
router.put("/:id", especialidadMedicaController.updateEspecialidad)

export default router