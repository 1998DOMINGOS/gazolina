<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Caminhao extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'caminhoes';

    protected $fillable = [
        'placa',
        'modelo',
        'capacidade_litros',
        'motorista_id',
        'gps_imei',
        'estado',
        'foto',
    ];

    protected function casts(): array
    {
        return [
            'estado' => \App\Enums\EstadoEntidade::class,
        ];
    }

    public function motorista(): BelongsTo
    {
        return $this->belongsTo(Motorista::class);
    }

    public function viagens(): HasMany
    {
        return $this->hasMany(Viagem::class);
    }

    public function rastreamentos(): HasMany
    {
        return $this->hasMany(Rastreamento::class);
    }
}
