import express from "express"
import recoveryPassword from "../controller/recoveryPassword.js"

const router = express.Router();

router.route("/requestCode", recoveryPassword.requestCode)
router.route("/verifyCode", recoveryPassword.verifyCode)
router.route("/new", recoveryPassword.newPassword)

export default router;
