import {Schema, model} from "mongoose"

const equipoSchema = new Schema ({
    equipmentName: {type: String},
    description: {type: String},
    brand: {type: String},
    model: {type: String},
    purchaseDate: {type: String},
    maintenanceDate: {type: String},
    condition: {type: String},
    image: {type: String},
    status: {type: String},
    isAvailable: {type: Boolean}
},{
    timestamps:true,
    strict: false
})

export default model ("Equipo", equipoSchema)