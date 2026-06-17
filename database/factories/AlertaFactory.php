<?php

namespace Database\Factories;

use App\Enums\NivelAlerta;
use App\Enums\TipoAlerta;
use App\Models\Alerta;
use Illuminate\Database\Eloquent\Factories\Factory;

class AlertaFactory extends Factory
{
    protected $model = Alerta::class;

    public function definition(): array
    {
        $tipo = $this->faker->randomElement(TipoAlerta::cases());
        $nivel = $this->faker->randomElement(NivelAlerta::cases());

        $titulos = [
            'desvio_rota' => 'Desvio de rota detectado',
            'perda_combustivel' => 'Perda de combustível identificada',
            'stock_baixo' => 'Stock abaixo do limite',
            'vendas_anormais' => 'Vendas anormais detectadas',
            'abastecimento_excessivo' => 'Abastecimento excessivo',
            'posto_suspeito' => 'Atividade suspeita no posto',
            'caminhao_parado' => 'Caminhão parado por muito tempo',
            'fraude_detectada' => 'Fraude detectada',
        ];

        return [
            'tipo' => $tipo,
            'nivel' => $nivel,
            'titulo' => $titulos[$tipo->value],
            'mensagem' => $this->faker->sentence(12),
            'caminhao_id' => null,
            'posto_id' => null,
            'viagem_id' => null,
            'abastecimento_id' => null,
            'resolvido' => false,
            'resolvido_em' => null,
            'resolvido_por' => null,
        ];
    }
}
