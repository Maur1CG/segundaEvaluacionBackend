import express from "express";
import equipoController from "../controller/equipoController.js"
import upload from "../utils/CloudinaryConfig.js";

const router = express.Router();

router.route("/")
.get(equipoController.getAllEquipo)
.post(upload.single("image"), equipoController.insertEquipos)

router.route("/:id")
.put(upload.single("image"), equipoController.updateEquipo)
.delete(equipoController.deleteEquipo);

export default router;