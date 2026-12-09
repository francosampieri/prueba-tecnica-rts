import { Request } from "express"
import { EstadoCivil, Sexo } from "../../generated/prisma/enums";

export interface AuthRequest extends Request {
    user: {
        disponible: boolean,
        fechaNacimiento: Date,
        dni: string,
        sexo: Sexo,
        estadoCivil: EstadoCivil,
        id: number
    }
}