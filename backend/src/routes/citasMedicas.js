import express from "express"
import citasMedicaController from "../controller/citasMedicasController.js"

const router = express.Router();

router.get("/", citasMedicaController.getCita)
router.post("/", citasMedicaController.insertCita)
router.delete("/:id", citasMedicaController.deleteCita)
router.put("/:id", citasMedicaController.updateCita)

export default router