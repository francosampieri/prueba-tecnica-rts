import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';
import { UpdateStockDto } from './dto/update-stock.dto';

@Injectable()
export class ProductosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateProductoDto) {
    return await this.prisma.producto.create({
      data: dto
    })
  }

  async findActives() {
    return await this.prisma.producto.findMany({
      where: {
        disponible: true
      }
    })
  }

  async findActiveById(id: number) {
    try{
      return await this.prisma.producto.findUniqueOrThrow({
        where: {
          disponible: true,
          id: id
        }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
        throw new NotFoundException("Producto no encontrado");
      }
      throw error
    } 
  }

  async updateActiveById(id: number, dto: UpdateProductoDto) {
    try {
      return await this.prisma.producto.update({
        where: {
          disponible: true,
          id: id
        },
        data: dto
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Producto no encontrado");
      }
      throw error
    } 
  }

  async updateStockById(id: number, dto: UpdateStockDto) {
    try {
      return await this.prisma.producto.update({
        where: {
          disponible: true,
          id: id
        },
        data: {
          stock: dto.stock
        }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Producto no encontrado");
      }
      throw error
    } 
  }

  async removeById(id: number) {
    try {
      return await this.prisma.producto.update({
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
          throw new NotFoundException("Producto no encontrado");
      }
      throw error
    } 
  }

  async restoreById(id: number) {
    try {
      return await this.prisma.producto.update({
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
          throw new NotFoundException("Producto eliminado no encontrado");
      }
      throw error
    } 
  }

}
