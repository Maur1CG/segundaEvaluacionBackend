 import pacienteModel from "../models/paciente.js"

 const pacienteController = {};

 //SELECT
 pacienteController.getAllPaciente = async (req, res) => {
    try {
        const pacientes = await pacienteModel.findAll();
        return res.status(200).json(pacientes);
    } catch (error) {
       res.status(500).json({message: "Internal server error"}); 
    }
 };

 //UPDATE
pacienteController.updatePaciente = async (req, res) => {
    try {
        let {name, lastName,email, password, birthdate, adress, isVerified } = req.body;
         
        name = name?.trim();
        email = email?.trim();

        if(!name || !email || !password){
            return res.status(400).json({message: "Fields required"});
        }

        if(name.length < 3 || name.length > 15){
            return res.status(400).json({message: "Please insert a valid name"});
        }

        const pacienteUpdate = await pacienteModel.findByIdAndUpdate(
            req.params.id,
            {
                name,
                lastName,
                email,
                password,
                birthdate,
                isVerified,
            },
            {new : true},
        );

        if(!pacienteUpdate){
            return res.status(404).json({message: "Paciente not found"})
        }
        return res.status(200).json({message: "Paciente update"});
    } catch (error) {
       console.log("error"+error);
       return res.status(500).json({message: "Internal server error"}) ;
    }
};

//DELETE

pacienteController.deletePaciente = async (req, res) => {
    try {
        const pacienteDeleted = await pacienteModel.findByIdAndDelete(req.params.id);

        if(!pacienteDeleted){
            return res.status(404).json({message: "Paciente not found"});
        }
        return res.status(200).json({message: "Paciente deleted succesfully"});

    } catch (error) {
        console.log("Error"+error);
        res.status(500).json({message: "Internal server error"})
    }
}; 

export default pacienteController;