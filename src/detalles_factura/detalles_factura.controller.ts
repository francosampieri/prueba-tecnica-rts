import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DetallesFacturaService } from './detalles_factura.service';
import { CreateDetallesFacturaDto } from './dto/create-detalles_factura.dto';
import { UpdateDetallesFacturaDto } from './dto/update-detalles_factura.dto';
import { AuthGuard } from '../auth/auth.guard';

@ApiTags('Detalles de Factura')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'No autorizado (token ausente, inválido o usuario no disponible)' })
@Controller('detalles-factura')
@UseGuards(AuthGuard)
export class DetallesFacturaController {
  constructor(private readonly detallesFacturaService: DetallesFacturaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un detalle de factura' })
  @ApiResponse({ status: 201, description: 'Detalle de factura creado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o stock insuficiente' })
  @ApiResponse({ status: 404, description: 'Producto o factura no encontrados' })
  async create(@Body() createDetallesFacturaDto: CreateDetallesFacturaDto) {
    return await this.detallesFacturaService.create(createDetallesFacturaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar detalles de factura activos' })
  @ApiResponse({ status: 200, description: 'Lista de detalles de factura activos' })
  async findDisponibles() {
    return await this.detallesFacturaService.findDisponibles();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un detalle de factura activo por ID' })
  @ApiParam({ name: 'id', description: 'ID del detalle de factura', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Detalle de factura encontrado' })
  @ApiResponse({ status: 404, description: 'Detalle de factura no encontrado' })
  async findDisponibleById(@Param('id', ParseIntPipe) id: number) {
    return await this.detallesFacturaService.findDisponibleById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar la cantidad de un detalle de factura' })
  @ApiParam({ name: 'id', description: 'ID del detalle de factura', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Detalle de factura actualizado correctamente' })
  @ApiResponse({ status: 404, description: 'Detalle de factura, producto o factura no encontrados' })
  @ApiResponse({ status: 409, description: 'Stock insuficiente' })
  async updateById(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateDetallesFacturaDto) {
    return await this.detallesFacturaService.updateById(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Desactivar un detalle de factura (soft delete)' })
  @ApiParam({ name: 'id', description: 'ID del detalle de factura', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Detalle de factura desactivado' })
  @ApiResponse({ status: 404, description: 'Detalle de factura no encontrado' })
  async removeById(@Param('id', ParseIntPipe) id: number) {
    return await this.detallesFacturaService.removeById(id);
  }

  @Patch(":id/restore")
  @ApiOperation({ summary: 'Restaurar un detalle de factura desactivado' })
  @ApiParam({ name: 'id', description: 'ID del detalle de factura', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Detalle de factura restaurado' })
  @ApiResponse({ status: 404, description: 'Detalle de factura desactivado no encontrado' })
  async restoreById(@Param("id", ParseIntPipe) id: number) {
    return await this.detallesFacturaService.restoreById(id)
  }
}
