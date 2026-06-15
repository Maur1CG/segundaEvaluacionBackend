import { Schema, model} from "mongoose";

const pacienteSchema = new Schema ({
    name: {type: String},
    lastName: {type: String},
    birthdate: {type: String},
    email: {type: String},
    password: {type: String},
    phone: {type: Number},
    phoneEmergency: [
        {
            phone: {type: Number},
            nameEmergencyContact: {type: Number}
        }
    ],
    isVerified: {type: Boolean},
    loginAttemps: {type: String},
    timeOut: {type: String}
}, {
    timestamps: true,
    strict: false
});

export default model ("pacientes", pacienteSchema);