import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { DetallesFacturaService } from './detalles_factura.service';
import { CreateDetallesFacturaDto } from './dto/create-detalles_factura.dto';
import { AuthGuard } from '../auth/auth.guard';

@Controller('detalles-factura')
@UseGuards(AuthGuard)
export class DetallesFacturaController {
  constructor(private readonly detallesFacturaService: DetallesFacturaService) {}

  @Post()
  async create(@Body() createDetallesFacturaDto: CreateDetallesFacturaDto) {
    return await this.detallesFacturaService.create(createDetallesFacturaDto);
  }

  @Get()
  async findDisponibles() {
    return await this.detallesFacturaService.findDisponibles();
  }

  @Get(':id')
  async findDisponibleById(@Param('id', ParseIntPipe) id: number) {
    return await this.detallesFacturaService.findDisponibleById(id);
  }

  @Delete(':id')
  async removeById(@Param('id', ParseIntPipe) id: number) {
    return await this.detallesFacturaService.removeById(id);
  }

  @Patch(":id/restore") 
  async restoreById(@Param("id", ParseIntPipe) id: number) {
    return await this.detallesFacturaService.restoreById(id)
  }
}
