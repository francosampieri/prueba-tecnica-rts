import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { FacturasService } from './facturas.service';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/interfaces/auth-request.interface';

@ApiTags('Facturas')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'No autorizado (token ausente, inválido o usuario no disponible)' })
@Controller('facturas')
@UseGuards(AuthGuard)
export class FacturasController {
  constructor(private readonly facturasService: FacturasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una factura para el usuario autenticado' })
  @ApiResponse({ status: 201, description: 'Factura creada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos o fecha de fundación futura' })
  @ApiResponse({ status: 409, description: 'Usuario no disponible' })
  async create(@Body() createFacturaDto: CreateFacturaDto, @Req() req: AuthRequest) {
    const idUsuario = req.user.id

    return await this.facturasService.create(createFacturaDto, idUsuario);
  }

  @Get()
  @ApiOperation({ summary: 'Listar facturas activas' })
  @ApiResponse({ status: 200, description: 'Lista de facturas activas' })
  async findDisponibles() {
    return await this.facturasService.findDisponibles();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una factura activa por ID' })
  @ApiParam({ name: 'id', description: 'ID de la factura', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Factura encontrada' })
  @ApiResponse({ status: 404, description: 'Factura no encontrada' })
  async findDisponibleById(@Param('id', ParseIntPipe) id: number) {
    return await this.facturasService.findDisponibleById(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una factura activa' })
  @ApiParam({ name: 'id', description: 'ID de la factura', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Factura actualizada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Factura no encontrada' })
  async updateDisponibleById(@Param('id') id: string, @Body() updateFacturaDto: UpdateFacturaDto) {
    return await this.facturasService.updateDisponibleById(+id, updateFacturaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Desactivar una factura (soft delete)' })
  @ApiParam({ name: 'id', description: 'ID de la factura', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Factura desactivada' })
  @ApiResponse({ status: 404, description: 'Factura no encontrada' })
  async removeById(@Param('id', ParseIntPipe) id: number) {
    return await this.facturasService.removeById(id);
  }

  @Patch(':id/restore')
  @ApiOperation({ summary: 'Restaurar una factura desactivada' })
  @ApiParam({ name: 'id', description: 'ID de la factura', type: Number, example: 1 })
  @ApiResponse({ status: 200, description: 'Factura restaurada' })
  @ApiResponse({ status: 404, description: 'Factura desactivada no encontrada' })
  async restoreById(@Param('id', ParseIntPipe) id: number) {
    return await this.facturasService.restoreById(id)
  }
}
