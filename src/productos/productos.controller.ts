import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { UpdateStockDto } from './dto/update-stock.dto';
import { AuthGuard } from '../auth/auth.guard';

@ApiTags('Productos')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'No autorizado (token ausente, inválido o usuario no disponible)' })
@Controller('productos')
@UseGuards(AuthGuard)
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un producto' })
  @ApiResponse({ status: 201, description: 'Producto creado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async create(@Body() createProductoDto: CreateProductoDto) {
    return await this.productosService.create(createProductoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar productos activos' })
  @ApiResponse({ status: 200, description: 'Lista de productos activos' })
  async findActives() {
    return await this.productosService.findActives();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un producto activo por ID' })
  @ApiParam({ name: 'id', description: 'ID del producto', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Producto encontrado' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  async findactiveById(@Param('id', ParseIntPipe) id: number) {
    return await this.productosService.findActiveById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un producto activo' })
  @ApiParam({ name: 'id', description: 'ID del producto', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Producto actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  async updateActiveById(@Param('id', ParseIntPipe) id: number, @Body() updateProductoDto: UpdateProductoDto) {
    return await this.productosService.updateActiveById(id, updateProductoDto);
  }

  @Patch(':id/stock')
  @ApiOperation({ summary: 'Actualizar el stock de un producto' })
  @ApiParam({ name: 'id', description: 'ID del producto', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Stock actualizado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  async updateStockById(@Param('id', ParseIntPipe) id: number, @Body() updateStockDto: UpdateStockDto) {
    return await this.productosService.updateStockById(id, updateStockDto)
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Desactivar un producto (soft delete)' })
  @ApiParam({ name: 'id', description: 'ID del producto', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Producto desactivado' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  async removeById(@Param('id', ParseIntPipe) id: number) {
    return await this.productosService.removeById(id);
  }

  @Patch(':id/restore')
  @ApiOperation({ summary: 'Restaurar un producto desactivado' })
  @ApiParam({ name: 'id', description: 'ID del producto', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Producto restaurado' })
  @ApiResponse({ status: 404, description: 'Producto desactivado no encontrado' })
  async restoreById(@Param('id', ParseIntPipe) id: number) {
    return await this.productosService.restoreById(id);
  }
}
