import cookieParser from "cookie-parser";
import express from "express"
import registerPacienteRoutes from "./src/routes/registerPaciente.js"
import pacienteRoutes from "./src/routes/paciente.js"
import equipoRoutes from "./src/routes/equipo.js"
import especialidadMedicaRoutes from "./src/routes/especialidad.js"

const app = express();


app.use(cookieParser());
app.use(express.json());

app.use("/api/registerPaciente", registerPacienteRoutes)
app.use("/api/paciente", pacienteRoutes)
app.use("/api/equipo", equipoRoutes)
app.use("/api/especialidadMedica", especialidadMedicaRoutes)



export default app;