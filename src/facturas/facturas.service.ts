import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { PrismaService } from '../prisma/prisma.service';
import { FacturaCreateInput } from '../generated/prisma/models';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class FacturasService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateFacturaDto, id: number) {
    const fechaFundacion = new Date(dto.fechaFundacion)
    if(fechaFundacion > new Date()) { throw new BadRequestException("La fecha de nacimiento no puede ser futura") }

    const data: FacturaCreateInput = {
      fechaFundacion: fechaFundacion,
      nombreFantasia: dto.nombreFantasia,
      usuario: {
        connect: {
          id: id
        }
      }
    }

    try{
      return await this.prisma.factura.create({
        data: data
      })
    } catch(error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        throw new ConflictException("Usuario no disponible")
      }
      throw error
    }
    

  }

  async findDisponibles() {
    return await this.prisma.factura.findMany({
      where: {
        disponible: true
      }
    })
  }

  async findDisponibleById(id: number) {
    try {
      return await this.prisma.factura.findUniqueOrThrow({
        where: {
          disponible: true,
          id: id
        }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Factura no encontrada");
      }
      throw error
    } 
  }

  async updateDisponibleById(id: number, dto: UpdateFacturaDto) {
    return await this.prisma.factura.update({
      where: {
        disponible: true,
        id: id
      },
      data: dto
    })
  }

  async removeById(id: number) {
    try {
      return await this.prisma.factura.update({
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
          throw new NotFoundException("Factura no encontrada");
      }
      throw error
    } 
  }

  async restoreById(id: number) {
    try {
      return await this.prisma.factura.update({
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
          throw new NotFoundException("Factura eliminada no encontrada");
      }
      throw error
    } 
  }
}
