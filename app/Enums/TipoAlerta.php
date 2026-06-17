<?php

namespace App\Enums;

enum TipoAlerta: string
{
    case DesvioRota = 'desvio_rota';
    case PerdaCombustivel = 'perda_combustivel';
    case StockBaixo = 'stock_baixo';
    case VendasAnormais = 'vendas_anormais';
    case AbastecimentoExcessivo = 'abastecimento_excessivo';
    case PostoSuspeito = 'posto_suspeito';
    case CaminhaoParado = 'caminhao_parado';
    case FraudeDetectada = 'fraude_detectada';
}
