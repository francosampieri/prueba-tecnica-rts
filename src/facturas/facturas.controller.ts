import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { FacturasService } from './facturas.service';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { AuthGuard } from '../auth/auth.guard';
import type { AuthRequest } from '../auth/interfaces/auth-request.interface';

@Controller('facturas')
@UseGuards(AuthGuard)
export class FacturasController {
  constructor(private readonly facturasService: FacturasService) {}

  @Post()
  async create(@Body() createFacturaDto: CreateFacturaDto, @Req() req: AuthRequest) {
    const idUsuario = req.user.id
    
    return await this.facturasService.create(createFacturaDto, idUsuario);
  }

  @Get()
  async findDisponibles() {
    return await this.facturasService.findDisponibles();
  }

  @Get(':id')
  async findDisponibleById(@Param('id', ParseIntPipe) id: number) {
    return await this.facturasService.findDisponibleById(id);
  }

  @Patch(':id')
  async updateDisponibleById(@Param('id') id: string, @Body() updateFacturaDto: UpdateFacturaDto) {
    return await this.facturasService.updateDisponibleById(+id, updateFacturaDto);
  }

  @Delete(':id')
  async removeById(@Param('id', ParseIntPipe) id: number) {
    return await this.facturasService.removeById(id);
  }

  @Patch(':id/restore')
  async restoreById(@Param('id', ParseIntPipe) id: number) {
    return await this.facturasService.restoreById(id)
  }
}
