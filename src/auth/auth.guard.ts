import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { UsuariosService } from '../usuarios/usuarios.service';
import { AuthRequest } from './interfaces/auth-request.interface';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService, private readonly usuariosService: UsuariosService) {}


  extractTokenFromHeader(req: AuthRequest) {
    const [type, token] = req.get("authorization")?.split(" ") ?? []

    return type?.toLowerCase() === "bearer" ? token : undefined
  }

  async canActivate(context: ExecutionContext,): Promise<boolean> {
    const req = context.switchToHttp().getRequest<AuthRequest>()

    const token = this.extractTokenFromHeader(req)
    if(!token) {throw new UnauthorizedException("Token no proporcionado")}

    let payload: JwtPayload

    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(token)
    } catch {
      throw new UnauthorizedException("Token invalido o expirado")
    }

    const idUsuario = Number(payload.sub)
    const usuarioEncontrado = await this.usuariosService.findDisponibleById(idUsuario)
    if(!usuarioEncontrado) { throw new UnauthorizedException("Usuario no disponible") }

    req.user = usuarioEncontrado
    
    return true;
  }
}
