import citaMedica from "../models/citasMedicas.js"

import citaMedicaModel from "../models/citasMedicas.js"

const citaMedicaController = {};

citaMedicaController.getCita = async (req, res) => {
    const cita = await citaMedicaModel.find();
    res.json(cita);
}

citaMedicaController.insertCita = async (req, res) => {
    const{
        patient_id,
        specialty,
        appointmentDate,
        reason,
        status,
        observations,
      
    }= req.body;

    const citaMedica = new citaMedicaModel({
        patient_id,
        specialty,
        appointmentDate,
        reason,
        status,
        observations
    })

    await citaMedica.save();
    res.json({message: "Especialidad guardada"})
}

citaMedicaController.deleteCita = async (req, res) => {
    try {
        await citaMedicaController.findByIdAndDelete(req.params.id)
        res.json({message: "Especialidad eliminada"})
    } catch (error) {
       console.log("error"+error)
       return res.status(500).json({message: "Internal server error"}) 
    }
}

citaMedicaController.updateCita = async (req, res) => {
    try {
        const{
            specialityName,
            description,
            isAvailable
        }= req.body

        const updateData = {
            specialityName,
            description,
            isAvailable
        }
        await especialidadMedica.findByIdAndUpdate(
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

export default citaMedicaController;