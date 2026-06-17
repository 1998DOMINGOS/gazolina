<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Alerta extends Model
{
    use HasFactory;

    protected $fillable = [
        'tipo',
        'nivel',
        'titulo',
        'mensagem',
        'caminhao_id',
        'posto_id',
        'viagem_id',
        'abastecimento_id',
        'resolvido',
        'resolvido_em',
        'resolvido_por',
    ];

    protected function casts(): array
    {
        return [
            'resolvido' => 'boolean',
            'resolvido_em' => 'datetime',
            'tipo' => \App\Enums\TipoAlerta::class,
            'nivel' => \App\Enums\NivelAlerta::class,
        ];
    }

    public function caminhao(): BelongsTo
    {
        return $this->belongsTo(Caminhao::class);
    }

    public function posto(): BelongsTo
    {
        return $this->belongsTo(Posto::class);
    }

    public function viagem(): BelongsTo
    {
        return $this->belongsTo(Viagem::class);
    }

    public function abastecimento(): BelongsTo
    {
        return $this->belongsTo(Abastecimento::class);
    }

    public function resolvedor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'resolvido_por');
    }
}
