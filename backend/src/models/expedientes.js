import {Schema, model} from "mongoose"

const expedienteMedicoSchema = new Schema({
    patient_id: {type: moongose.Schema.Types.ObjectId, resf: "Paciente"},
    diagnosis: {type: String},
    medications: [{
        medicineName: String
    }],
    medicalNotes: {type: String}
},{
    timestamps: true,
    strict: false

})

export default model("ExpedienteMedico", expedienteMedicoSchema)