import bcrypt  from "bcryptjs";
import jsonwebtoken from "jsonwebtoken"

import {config} from "../../config.js"

import pacienteModel from "../models/paciente.js";

const loginPacientesController = {};

loginPacientesController = async (req, res) => {
    try {
        const {email, password} = req.body;

        const pacienteFound = await pacienteModel.findOne({email})

        if(!pacienteFound){
            return res.status(400).json({message: "Paciente not found"})
        }

        if(pacienteFound.timeOut && pacienteFound.timeOut > Datenow()){
            return res.status(403).json({message: "Blocked account"})
        }

        const isMatch = await bcrypt.compare(password, pacienteFound.password)

        if(!isMatch){
            pacienteFound.loginAttemps=(pacienteFound.loginAttemps || 0) +1

            if (pacienteFound.loginAttemps >=5){
                pacienteFound.timeOut = Date.now()+15*60*1000;
                pacienteFound.loginAttemps = 0;

                await pacienteFound.save();
                return res.status(403).json({message: "Blocked account from many attemps"})
            }
            await pacienteFound.save();
             return res.status(401).json({message: "wrong password"})
        }

        pacienteFound.loginAttemps = 0;
        pacienteFound.timeOut = null;

        const token = jsonwebtoken.sign (
            {id: pacienteFound._id, useType: "paciente"},
            config.JWT.secret,
            {expiresIn: "30d"}
        )

        res.cookie("authCookie", token);
        return res.status(200).json({message: "Login succesfull", token});
    } catch (error) {
      console.log("Error"+error)
      return res.status(500).json({message: "Internal server error"})
    }
};

export default loginPacientesController;