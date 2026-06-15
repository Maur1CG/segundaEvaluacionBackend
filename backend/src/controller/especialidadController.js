import especialidadMedica from "../models/Especialidad.js"

import EspecialidadMedicaModel from "../models/Especialidad.js"

const especialidadMedicaController = {};

especialidadMedicaController.getEspecialidad = async (req, res) => {
    const especialidad = await EspecialidadMedicaModel.find();
    res.json(especialidad);
}

especialidadMedicaController.insertEspecialidad = async (req, res) => {
    const{
        specialityName,
        description,
        isAvailable,
    }= req.body;

    const especialidad = new EspecialidadMedicaModel({
        specialityName,
        description,
        isAvailable
    })

    await especialidad.save();
    res.json({message: "Especialidad guardada"})
}

especialidadMedicaController.deleteEspecialidad = async (req, res) => {
    try {
        await especialidadMedicaController.findByIdAndDelete(req.params.id)
        res.json({message: "Especialidad eliminada"})
    } catch (error) {
       console.log("error"+error)
       return res.status(500).json({message: "Internal server error"}) 
    }
}

especialidadMedicaController.updateEspecialidad = async (req, res) => {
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

export default especialidadMedicaController;