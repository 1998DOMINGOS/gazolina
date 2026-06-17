<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Viagem extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'viagens';

    protected $fillable = [
        'caminhao_id',
        'motorista_id',
        'origem',
        'destino_posto_id',
        'litros_saida',
        'litros_chegada',
        'litros_diferenca',
        'data_saida',
        'data_chegada',
        'estado_viagem',
        'observacoes',
    ];

    protected function casts(): array
    {
        return [
            'data_saida' => 'datetime',
            'data_chegada' => 'datetime',
            'estado_viagem' => \App\Enums\EstadoViagem::class,
        ];
    }

    protected static function booted(): void
    {
        static::saving(function (Viagem $viagem) {
            if ($viagem->litros_saida !== null && $viagem->litros_chegada !== null) {
                $viagem->litros_diferenca = $viagem->litros_saida - $viagem->litros_chegada;
            }
        });
    }

    public function caminhao(): BelongsTo
    {
        return $this->belongsTo(Caminhao::class);
    }

    public function motorista(): BelongsTo
    {
        return $this->belongsTo(Motorista::class);
    }

    public function destinoPosto(): BelongsTo
    {
        return $this->belongsTo(Posto::class, 'destino_posto_id');
    }

    public function rastreamentos(): HasMany
    {
        return $this->hasMany(Rastreamento::class);
    }

    public function alertas(): HasMany
    {
        return $this->hasMany(Alerta::class);
    }

    public function duracaoHoras(): ?float
    {
        if (! $this->data_chegada || ! $this->data_saida) {
            return null;
        }

        return round($this->data_saida->diffInHours($this->data_chegada), 2);
    }
}
