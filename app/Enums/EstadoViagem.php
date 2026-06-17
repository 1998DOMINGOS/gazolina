<?php

namespace App\Enums;

enum EstadoViagem: string
{
    case Pendente = 'pendente';
    case EmRota = 'em_rota';
    case Concluida = 'concluida';
    case Cancelada = 'cancelada';
    case ComDesvio = 'com_desvio';
    case ComPerda = 'com_perda';
}
