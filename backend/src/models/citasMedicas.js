import {Schema, model} from "mongoose"

const citaMedicaSchema = new Schema({
    patient_id: {type: String},
    specialty_id: {type: String},
    appointmentDate: {type: Date},
    reason: {type: String},
    status: {type: Boolean},
    observations: {type: String},
},{
    timestamps: true,
    strict: false

})

export default model("citaMedica", citaMedicaSchema)