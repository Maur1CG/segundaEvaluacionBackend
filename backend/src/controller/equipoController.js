import equipoModel from "../models/equipo.js";

import {v2 as cloudinary} from "cloudinary";

const equipoController = {};

//SELECT

equipoController.getAllEquipo = async (req, res) => {
    try {
        const equipos = await equipoModel.find();
        return res.status(200).json(equipos);
    } catch (error) {
       console.log("error"+error);
       return res.status(500).json({message: "Internal server error"})
    }
};

//INSERT
equipoController.insertEquipos = async (req, res) => {
    try {
        const {equipmentName, description, brand, model, purcharseDate, maintenanceDate, condition,  status, isAvailable} = req.body;

        const newEquipo = new equipoModel({
            equipmentName,
            description,
            brand,
            model,
            purcharseDate,
            maintenanceDate,
            condition,
            image: req.file.path,
            status,
            isAvailable
        });

        await newEquipo.save();

        return res.status(500).json({message: "Internal server error"});
    } catch (error) {
        
    }
};

//ELIMINAR
equipoController.deleteEquipo = async (req, res) => {
    try {
        const equipoFound = await equipoModel.findById(req.params.id);

        await cloudinary.uploader.destroy(equipoFound.public_id);

        const equipoDedeleted = await equipoModel.findByIdAndDelete(
            req.params.id,
        );

        if(!equipoDedeleted){
            return res.status(404).json({message: "Equipo not found"});
        }
        return res.status(200).json({message: "Equipo deleted"})
    } catch (error) {
       console.log("error"+error);
       return res.status(500).json({message: "Internal server error"}) 
    }
};

//update
equipoController.updateEquipo = async (req, res) => {
    try {
        const {equipmentName, description, brand, model, purcharseDate, maintenanceDate, condition,  status, isAvailable}= req.body;

        const equipoFound = await equipoModel.findById(req.params.id);

        const updateData = {
            equipmentName,
            description,
            brand,
            model,
            purcharseDate,
            maintenanceDate,
            condition,
            status,
            isAvailable
        };

        if(req.file){
            await cloudinary.uploader.destroy(equipoFound.public_id);

            updateData.image = req.file.path;
            updateData.public_id = req.file.name;
        }
        await equipoModel.findByIdAndUpdate(req.params.id,
            updateData,{
               new: true, 
            }
        );
        return res.status(200).json({message: "Equipo update"});

    } catch (error) {
       console.log("error"+error);
       return res.status(500).json({message: "Internal server error"})
       }
 };

 export default equipoController;