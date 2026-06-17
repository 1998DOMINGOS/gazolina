<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Abastecimento extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'posto_id',
        'viatura_placa',
        'cliente_nome',
        'cliente_documento',
        'litros',
        'valor',
        'data',
        'operador_id',
        'qr_code',
        'estado',
    ];

    protected function casts(): array
    {
        return [
            'data' => 'datetime',
            'valor' => 'decimal:2',
        ];
    }

    public function posto(): BelongsTo
    {
        return $this->belongsTo(Posto::class);
    }

    public function operador(): BelongsTo
    {
        return $this->belongsTo(User::class, 'operador_id');
    }

    public function alertas(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(Alerta::class);
    }
}
