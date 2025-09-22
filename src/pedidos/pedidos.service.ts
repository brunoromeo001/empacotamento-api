// src/pedidos/pedidos.service.ts
import { Injectable } from '@nestjs/common';
import { PedidoDto, ProdutoDto } from './dto/create-pedido.dto';
import { CAIXAS, volume } from './caixas';

@Injectable()
export class PedidosService {
  processar(pedidos: PedidoDto[]) {
    return pedidos.map((pedido, idx) => {
      const caixasUsadas = this.empacotar(pedido.produtos);
      return { pedido: idx + 1, caixas: caixasUsadas };
    });
  }

  private empacotar(produtos: ProdutoDto[]) {
    const caixas: any[] = [];

    for (const produto of produtos) {
      const prodVol = produto.altura * produto.largura * produto.comprimento;

      let colocado = false;
      for (const caixa of caixas) {
        if (caixa.volumeRestante >= prodVol) {
          caixa.produtos.push(produto);
          caixa.volumeRestante -= prodVol;
          colocado = true;
          break;
        }
      }

      if (!colocado) {
        const caixaEscolhida = [...CAIXAS]
          .sort((a, b) => volume(a) - volume(b))
          .find((c) => volume(c) >= prodVol);

        if (!caixaEscolhida) {
          throw new Error(`Produto não cabe em nenhuma caixa disponível`);
        }

        caixas.push({
          tipo: caixaEscolhida.id,
          produtos: [produto],
          volumeRestante: volume(caixaEscolhida) - prodVol,
        });
      }
    }

    return caixas.map((c) => ({ tipo: c.tipo, produtos: c.produtos }));
  }
}
