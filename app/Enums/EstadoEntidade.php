<?php

namespace App\Enums;

enum EstadoEntidade: string
{
    case Ativo = 'ativo';
    case Inativo = 'inativo';
    case Manutencao = 'manutencao';
    case Suspenso = 'suspenso';
}
