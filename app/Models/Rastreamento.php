<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Rastreamento extends Model
{
    use HasFactory;

    protected $fillable = [
        'caminhao_id',
        'viagem_id',
        'latitude',
        'longitude',
        'velocidade',
        'status',
        'registrado_em',
    ];

    protected function casts(): array
    {
        return [
            'latitude' => 'decimal:8',
            'longitude' => 'decimal:8',
            'velocidade' => 'decimal:2',
            'registrado_em' => 'datetime',
        ];
    }

    public function caminhao(): BelongsTo
    {
        return $this->belongsTo(Caminhao::class);
    }

    public function viagem(): BelongsTo
    {
        return $this->belongsTo(Viagem::class);
    }
}
