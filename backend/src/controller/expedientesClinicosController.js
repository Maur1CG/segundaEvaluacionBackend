import ExpedienteMedico from "../models/citasMedicas.js"


const ExpedienteMedicoController = {};

ExpedienteMedicoController.getExpediente = async (req, res) => {
    const cita = await ExpedienteMedico.find();
    res.json(cita);
}

ExpedienteMedicoController.insertExpediente = async (req, res) => {
    const{
        patient_id,
        diagnosis,
        medications:{medicineName},
        MedicalNotes
    
    }= req.body;

    const expedienteMedico = new expedienteMedicaModel({
       patient_id,
        diagnosis,
        medications:{medicineName},
        MedicalNotes
    })

    await expedienteMedico.save();
    res.json({message: "Expediente guardada"})
}

ExpedienteMedicoController.deleteCita = async (req, res) => {
    try {
        await ExpedienteMedicoController.findByIdAndDelete(req.params.id)
        res.json({message: "Expediente eliminada"})
    } catch (error) {
       console.log("error"+error)
       return res.status(500).json({message: "Internal server error"}) 
    }
}

ExpedienteMedicoController.updateExpediente = async (req, res) => {
    try {
        const{
        patient_id,
        diagnosis,
        medications:{medicineName},
        MedicalNotes
        }= req.body

        const updateData = {
        patient_id,
        diagnosis,
        medications:{medicineName},
        MedicalNotes
        }
        await ExpedienteMedico.findByIdAndUpdate(
            req.params.id,
            updatedData,
            {new:true}
        )
        return res.status(200).json({message: "Especialidad actualizada"})
    } catch (error) {
        console.log("error"+error)
        return res.status(500).json({message: "Internal server error"})
    }
}

export default ExpedienteMedicoController;