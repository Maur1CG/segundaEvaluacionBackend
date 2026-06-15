import express from "express"
import loginPacientesController from "../controller/loginController.js"

const router = express.Router();

router.route("/").post(loginPacientesController);

export default router;