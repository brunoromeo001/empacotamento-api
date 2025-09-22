import { Controller, Post, Body } from '@nestjs/common';
import { ApiBody, ApiTags } from '@nestjs/swagger';
import { PedidosService } from './pedidos.service';
import { PedidoDto } from './dto/create-pedido.dto';

@ApiTags('Pedidos')
@Controller('pedidos')
export class PedidosController {
  constructor(private readonly service: PedidosService) {}

  @Post()
  @ApiBody({ type: [PedidoDto], description: 'Lista de pedidos a processar' })
  processar(@Body() pedidos: PedidoDto[]) {
    return this.service.processar(pedidos);
  }
}
