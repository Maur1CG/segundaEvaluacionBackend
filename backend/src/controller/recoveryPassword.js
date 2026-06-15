import jsonwebtoken from "jsonwebtoken"; 
import bcrypt from "bcryptjs"; 
import crypto from "crypto"; 
import nodemailer from "nodemailer"; 
import { config } from "../../config.js";
import pacienteModel from "../models/paciente.js";

const recoveryPasswordController = {};

recoveryPasswordController.requestCode = async (req, res) => {

  try {
    const { email } = req.body;

    const userFound = await pacienteModel.findOne({ email });

    if (!userFound) {

      return res.status(404).json({ message: "User not found" });
    }
  
    const randomCode = crypto.randomBytes(3).toString("hex");

    const token = jsonwebtoken.sign(

     

      { email, randomCode, userType: "customer", verified: false },

      

      config.JWT.secret,

      //#3- ¿cuando expira?

      { expiresIn: "15m" },

    );

    res.cookie("recoveryCookie", token, { maxAge: 15 * 60 * 1000 });

    

    const transporter = nodemailer.createTransport({

      service: "gmail",

      auth: {

        user: config.email.user_email,

        pass: config.email.user_password,

      },

    });

    

    const mailOptions = {

      from: config.email.user_email,

      to: email,

      subject: "Recuperación de contraseña",

      body: "El código vence en 15 minutos",

      html: HTMLRecoveryEmail(randomCode),

    };

    

    transporter.sendMail(mailOptions, (error, info) => {

      if (error) {

        console.log("error" + error);

        return res.status(500).json({ message: "Error sending mail" });

      }

      return res.status(200).json({ message: "email sent" });

    });

  } catch (error) {

    console.log("error" + error);

    return res.status(500).json({ message: "Internal server error" });

  }

};

recoveryPasswordController.verifyCode = async (req, res) => {

  try {

 

    const { code } = req.body;

    

    const token = req.cookies.recoveryCookie;

    const decoded = jsonwebtoken.verify(token, config.JWT.secret);

    //Ahora, comparar el código que el usuario escribió

    //con el que está guardado en el token

    if (code !== decoded.randomCode) {

      return res.status(400).json({ message: "Invalid code" });

    }

   

    const newToken = jsonwebtoken.sign(

      

      { email: decoded.email, userType: "customer", verified: true },

     

      config.JWT.secret,

      

      { expiresIn: "15m" },

    );

    res.cookie("recoveryCookie", newToken, { maxAge: 15 * 60 * 1000 });

    return res.status(200).json({ message: "Code verified successfully" });

  } catch (error) {

    console.log("error" + error);

    return res.status(500).json({ message: "Internal server error" });

  }

};

recoveryPasswordController.newPassword = async (req, res) => {

  try {

    const { newPassword, confirmNewPassword } = req.body;

   

    if (newPassword !== confirmNewPassword) {

      return res.status(400).json({ message: "Password doesnt match" });

    }

    //Vamos a comprobar que la constante verified que está en el token

    //ya esté en true (O sea qu haya pasado por el paso 2)

    const token = req.cookies.recoveryCookie;

    const decoded = jsonwebtoken.verify(token, config.JWT.secret);

    if (!decoded.verified) {

      return res.status(400).json({ message: "Code not verified" });

    }

    

    const passwordHash = await bcrypt.hash(newPassword, 10);

  

    await customerModel.findOneAndUpdate(

      { email: decoded.email },

      { password: passwordHash },

      { new: true },

    );

    res.clearCookie("recoveryCookie");

    return res.status(200).json({ message: "Password updated" });

  } catch (error) {

    console.log("error" + error);

    return res.status(500).json({ message: "Internal server error" });

  }

};

export default recoveryPasswordController;
 