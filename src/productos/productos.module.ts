import { Module } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';
import { PrismaClient } from '../generated/prisma/client';

@Module({
  imports: [PrismaClient],
  controllers: [ProductosController],
  providers: [ProductosService],
})
export class ProductosModule {}
