import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from "bcrypt"
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class UsuariosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateUsuarioDto) {
    const passwordHash = await bcrypt.hash(dto.password, 12)
    const fechaNacimiento = new Date(dto.fechaNacimiento)

    if (fechaNacimiento > new Date()) {
      throw new BadRequestException("La fecha de nacimiento no puede ser futura")
    }

    try {
      return await this.prisma.usuario.create({
        data: {
          dni: dto.dni,
          fechaNacimiento: fechaNacimiento,
          nombreCompleto: dto.nombreCompleto,
          passwordHash: passwordHash,
          estadoCivil: dto.estadoCivil,
          sexo: dto.sexo
        }
      })
    } catch(error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new ConflictException("Ya hay un usuario registrado con ese DNI")
      }
      throw error
    }
  }

  async findActives() {
    return await this.prisma.usuario.findMany({
      where: {
        disponible: true
      }
    })
  }

  async findDisponibleById(id: number) {
    try {
      return await this.prisma.usuario.findUniqueOrThrow({
        where: {
          disponible: true,
          id: id
        }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Usuario no encontrado");
      }
      throw error
    } 
  }

  async findByDniForAuth(dni: string) {
      return await this.prisma.usuario.findUnique({  //no orThrow para lanzar excepcion en register
        where: {
          disponible: true,
          dni: dni
        },
        omit: {
          passwordHash: false
        }
      })
  }

  async updateDisponibleById(id: number, dto: UpdateUsuarioDto) {
    if (dto.fechaNacimiento && new Date(dto.fechaNacimiento) > new Date()) {
      throw new BadRequestException("La fecha de nacimiento no puede ser futura")
    }
    
    try {
      return await this.prisma.usuario.update({
        where: {
          disponible: true,
          id: id
        },
        data: dto
      })
    } catch(error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
          if(error.code === "P2002") {
            throw new ConflictException("Ya hay un usuario registrado con ese DNI")
          }
          if (error.code === "P2025") {
            throw new NotFoundException("Usuario no encontrado")
          }
        }
        throw error
    }
  }

  async removeById(id: number) {
    try {
      return await this.prisma.usuario.update({
        where: {
          disponible: true,
          id: id
        },
        data: {
          disponible: false
        }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Usuario no encontrado");
      }
      throw error
    } 
  }

  async restoreById(id: number) {
    try {
      return await this.prisma.usuario.update({
        where: {
          disponible: false,
          id: id
        },
        data: {
          disponible: true
        }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Usuario no encontrado");
      }
      throw error
    } 
  }

}
