import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs"

import {config} from "../../config.js"
import {register} from "module"

import pacienteModel from "../models/paciente.js"


const registerPacienteController = {}

registerPacienteController.register = async (req, res) => {
    try {
        let {name, lastName, email, password, birthdate, phone, adress, phoneEmergencyContacts, isVerified, loginAttemps, timeOut}= req.body;

        const existPaciente = await pacienteModel.findOne({email});
        if(existPaciente){
            return res.status(400).json({message: "Paciente already exist"});
        }
        const passwordHashed = await bcryptjs.hash(password,10);

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign(
            {
                randomCode,
                name,
                lastName,
                birthdate,
                phone,
                adress,
                phoneEmergencyContacts,
                isVerified,
                loginAttemps,
                timeOut
            },

            config.JWT.secret,
            {expiresIn : "15m"}
        );

        res.cookie("registrationCookie", token, {maxAge: 15*60*100})

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth:{
                user:config.email.user_email,
                pass:config.email.user_password,
            },
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email ,
            subject: "Email Verification",
            text: "Para verificar tu correo ingresa el siguiente codigo" + randomCode +"expira en 15 minutos",
        };

        transporter.sendMail(mailOptions,(error, info)=> {
            if(error){
                console.log("Error")
                return res.status(500).json({message: "Error sending email"});
            }
            return res.status(200).json({message:"Email sent succesfully"});
        })
    } catch (error) {
        console.log("error"+error)
        res.status(500).json({message: "Internal server error"});
    };
}
    registerPacienteController.verifyCode = async (req, res) => {
        try {
            const {verificationCodeRequest}= req.body

            const token = req.cookies.registrationCookie

            const decoded = jsonwebtoken.verify(token, config.JWT.secret);
            const{
                randomCode : storedCode,
                name,
                lastName,
                email,
                password,
                birthdate,
                phone,
                address,
                phoneEmergencyContacts,
                isVerified,
                loginAttemps,
                timeOut
            } = decoded

            if(verificationCodeRequest !== storedCode){
                return res.status(400).json({message: "Invalid code"});
            }

            const newPaciente = new pacienteModel({
                name,
                lastName,
                email,
                password,
                birthdate,
                phone,
                address,
                phoneEmergencyContacts,
                isVerified: true
            });

            await newPaciente();

            res.clearCookie("registrationCookie");
            return res.status(200).json({message: "Paciente registered succesfully"});

        } catch (error) {
           console.log("error"+error)
           res.status(500).json({message: "Internal server error"}) 
        }
    }


export default registerPacienteController;