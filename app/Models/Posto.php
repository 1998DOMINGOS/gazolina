<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Posto extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'nome',
        'localizacao',
        'municipio',
        'responsavel',
        'capacidade_stock',
        'stock_atual',
        'latitude',
        'longitude',
        'estado',
    ];

    protected function casts(): array
    {
        return [
            'latitude' => 'decimal:8',
            'longitude' => 'decimal:8',
            'estado' => \App\Enums\EstadoEntidade::class,
        ];
    }

    public function viagens(): HasMany
    {
        return $this->hasMany(Viagem::class, 'destino_posto_id');
    }

    public function abastecimentos(): HasMany
    {
        return $this->hasMany(Abastecimento::class);
    }

    public function alertas(): HasMany
    {
        return $this->hasMany(Alerta::class);
    }

    public function percentualStock(): float
    {
        if ($this->capacidade_stock === 0) {
            return 0;
        }

        return round(($this->stock_atual / $this->capacidade_stock) * 100, 2);
    }
}
