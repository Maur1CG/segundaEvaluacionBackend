import express from "express"
import pacienteController from "../controller/pacienteController.js"

const router = express.Router();

router.route("/")
.get(pacienteController.getAllPaciente);

router.route("/:id")
.put(pacienteController.updatePaciente)
.delete(pacienteController.deletePaciente)

export default router;