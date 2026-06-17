<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Motorista extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'nome',
        'bi',
        'telefone',
        'morada',
        'fotografia',
        'estado',
    ];

    protected function casts(): array
    {
        return [
            'estado' => \App\Enums\EstadoEntidade::class,
        ];
    }

    public function caminhoes(): HasMany
    {
        return $this->hasMany(Caminhao::class);
    }

    public function viagens(): HasMany
    {
        return $this->hasMany(Viagem::class);
    }
}
