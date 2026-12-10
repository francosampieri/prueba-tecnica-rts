import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDetallesFacturaDto } from './dto/create-detalles_factura.dto';
import { UpdateDetallesFacturaDto } from './dto/update-detalles_factura.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class DetallesFacturaService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateDetallesFacturaDto) {
    return await this.prisma.$transaction(async (tx) => {
      
      //restar stock si es posible
      let productoActualizado
      try {
        productoActualizado = await tx.producto.update({
          where: {
            disponible: true,
            id: dto.idProducto,
            stock: {
              gte: dto.cantidad
            }
          },
          data: {
            stock: {
              decrement: dto.cantidad
            }
          }
        })
      } catch(error) {
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new ConflictException("Producto no encontrado o con stock insuficiente")
        }
        throw error
      }

      //crear detalle factura
      let detalleFacturaCreado
      const precioUnitario = productoActualizado.precioUnitario
      const subtotal = precioUnitario * dto.cantidad
      try {
        detalleFacturaCreado = await tx.detalleFactura.create({
          data: {
            cantidad: dto.cantidad,
            precioUnitario: precioUnitario,
            subtotal: subtotal,
            producto: {
              connect: {
                id: dto.idProducto
              }
            },
            factura: {
              connect: {
                id: dto.idFactura,
                disponible: true
              }
            }
          }
        })
      } catch(error) {
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Factura no existente")
        }
        throw error
      }

      //aumentar total de factura
      await tx.factura.update({
        where: {
          id: dto.idFactura
        }, 
        data: {
          total: {
            increment: subtotal
          }
        }
      })

      return detalleFacturaCreado
    })
  }

  async findDisponibles() {
    return await this.prisma.detalleFactura.findMany({
      where: {
        disponible: true
      }
    })
  }

  async findDisponibleById(id: number) {
    try {
      return await this.prisma.detalleFactura.findUniqueOrThrow({
        where: {
          disponible: true,
          id: id
        }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("DetalleFactura no encontrado");
      }
      throw error
    } 
  }

  async updateById(id: number, dto: UpdateDetallesFacturaDto) {
    return await this.prisma.$transaction(async (tx) => {
      //buscar detalle activo
      let detalleActual
      try {
        detalleActual = await tx.detalleFactura.findUniqueOrThrow({
          where: {
            disponible: true,
            id: id
          }
        })
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("DetalleFactura no encontrado")
        }
        throw error
      }

      const diferencia = dto.cantidad - detalleActual.cantidad
      if (diferencia === 0) {
        return detalleActual
      }

      //ajustar stock según la diferencia
      if (diferencia > 0) {
        try {
          await tx.producto.update({
            where: {
              disponible: true,
              id: detalleActual.idProducto,
              stock: {
                gte: diferencia
              }
            },
            data: {
              stock: {
                decrement: diferencia
              }
            }
          })
        } catch (error) {
          if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            throw new ConflictException("Stock insuficiente o producto no disponible")
          }
          throw error
        }
      } else {
        try {
          await tx.producto.update({
            where: {
              disponible: true,
              id: detalleActual.idProducto
            },
            data: {
              stock: {
                increment: -diferencia
              }
            }
          })
        } catch (error) {
          if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            throw new NotFoundException("Producto no disponible")
          }
          throw error
        }
      }

      //recalcular subtotal y actualizar detalle
      const nuevoSubtotal = detalleActual.precioUnitario * dto.cantidad
      let detalleActualizado
      try {
        detalleActualizado = await tx.detalleFactura.update({
          where: {
            disponible: true,
            id: id
          },
          data: {
            cantidad: dto.cantidad,
            subtotal: nuevoSubtotal
          }
        })
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("DetalleFactura no encontrado")
        }
        throw error
      }

      //ajustar total de la factura por la diferencia de subtotal
      try {
        await tx.factura.update({
          where: {
            disponible: true,
            id: detalleActualizado.idFactura
          },
          data: {
            total: {
              increment: nuevoSubtotal - detalleActual.subtotal
            }
          }
        })
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Factura no disponible")
        }
        throw error
      }

      return detalleActualizado
    })
  }

  async removeById(id: number) {
    return await this.prisma.$transaction(async (tx) => {   
      //eliminar detalle
      let detalleActualizado
      try {
        detalleActualizado = await tx.detalleFactura.update({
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
            throw new NotFoundException("Detalle Factura no encontrado");
        }
        throw error
      }

      //restar Total
      try {
        await tx.factura.update({
          where: {
            disponible: true,
            id: detalleActualizado.idFactura
          }, 
          data: {
            total: {
              decrement: detalleActualizado.subtotal
            }
          }
        })
      } catch(error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            throw new NotFoundException("Factura no disponible");
        }
        throw error
      }

      //sumar stock
      try {
          await tx.producto.update({
          where: {
            disponible: true,
            id: detalleActualizado.idProducto
          }, 
          data: {
            stock: {
              increment: detalleActualizado.cantidad
            }
          }
        })
      } catch(error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            throw new NotFoundException("Producto no disponible");
        }
        throw error
      }

      return detalleActualizado
    })
  }

  async restoreById(id: number) {
    return await this.prisma.$transaction(async (tx) => { 
      
      //encontrar detalle pedido para conseguir subtotal, cantidad y producto
      let detalleEncontrado
      try {
        detalleEncontrado = await tx.detalleFactura.findUniqueOrThrow({
          where: {
            disponible: false,
            id: id,
            },
          include: {
            producto: true
          }
        })
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            throw new NotFoundException("Detalle Factura eliminado no encontrado");
        }
        throw error
      }

      //restar stock si es posible
      const producto = detalleEncontrado.producto
      try {
        await tx.producto.update({
          where: {
            id: producto.id,
            stock: {
              gte: detalleEncontrado.cantidad
            }
          },
          data: {
            stock: {
              decrement: detalleEncontrado.cantidad
            }
          }
        })
      } catch(error) {
        if(error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
          throw new NotFoundException("Producto no encontrado o con stock insuficiente")
        }
        throw error
      }

      //activar detalle
      try {
        detalleEncontrado = await tx.detalleFactura.update({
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
            throw new ConflictException("Stock Insuficiente o Detalle Pedido no encontrado");
        }
        throw error
      } 

      //sumar Total
      try {
        await tx.factura.update({
          where: {
            id: detalleEncontrado.idFactura
          }, 
          data: {
            total: {
              increment: detalleEncontrado.subtotal
            }
          }
        })
      } catch(error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
            throw new NotFoundException("Factura no encontrada");
        }
        throw error
      }

      return detalleEncontrado
    })
  }
}
