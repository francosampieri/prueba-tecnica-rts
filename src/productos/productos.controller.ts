import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('productos')
@UseGuards(AuthGuard)
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Post()
  async create(@Body() createProductoDto: CreateProductoDto) {
    return await this.productosService.create(createProductoDto);
  }

  @Get()
  async findActives() {
    return await this.productosService.findActives();
  }

  @Get(':id')
  async findactiveById(@Param('id', ParseIntPipe) id: number) {
    return await this.productosService.findActiveById(id);
  }

  @Patch(':id')
  async updateActiveById(@Param('id', ParseIntPipe) id: number, @Body() updateProductoDto: UpdateProductoDto) {
    return await this.productosService.updateActiveById(id, updateProductoDto);
  }

  @Patch(':id/stock')
  async updateStockById(@Param('id', ParseIntPipe) id: number, @Body() updateStockDto: UpdateStockDto) {
    return await this.productosService.updateStockById(id, updateStockDto)
  }

  @Delete(':id')
  async removeById(@Param('id', ParseIntPipe) id: number) {
    return await this.productosService.removeById(id);
  }

  @Patch(':id/restore')
  async restoreById(@Param('id', ParseIntPipe) id: number) {
    return await this.productosService.restoreById(id);
  }
}
