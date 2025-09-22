import { ApiProperty } from '@nestjs/swagger';

export class ProdutoDto {
  @ApiProperty({ example: 10, description: 'Altura em cm' })
  altura: number;

  @ApiProperty({ example: 20, description: 'Largura em cm' })
  largura: number;

  @ApiProperty({ example: 30, description: 'Comprimento em cm' })
  comprimento: number;
}

export class PedidoDto {
  @ApiProperty({
    type: [ProdutoDto],
    description: 'Lista de produtos do pedido',
  })
  produtos: ProdutoDto[];
}
