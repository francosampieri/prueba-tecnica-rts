import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuariosService } from '../usuarios/usuarios.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from "bcrypt"
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly usuariosService: UsuariosService, private readonly jwtService: JwtService) {}

    async register(dto: RegisterDto) {
        return await this.usuariosService.create(dto)
    }

    async login(dto: LoginDto) {
        const usuarioEncontrado = await this.usuariosService.findByDniForAuth(dto.dni)

        if(!usuarioEncontrado) { throw new UnauthorizedException("Credenciales Invalidas")}

        if(!await bcrypt.compare(dto.password, usuarioEncontrado.passwordHash)) { 
            throw new UnauthorizedException("Credenciales Invalidas") 
        }

        const payload = {
            "sub": String(usuarioEncontrado.id)
        }
        return {"access_token": await this.jwtService.signAsync(payload)}
    }
}
