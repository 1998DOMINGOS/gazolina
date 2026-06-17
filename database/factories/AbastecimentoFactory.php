<?php

namespace Database\Factories;

use App\Models\Abastecimento;
use App\Models\Posto;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class AbastecimentoFactory extends Factory
{
    protected $model = Abastecimento::class;

    public function definition(): array
    {
        $litros = $this->faker->numberBetween(20, 150);
        $precoLitro = 300; // Kz por litro aprox

        return [
            'posto_id' => Posto::factory(),
            'viatura_placa' => $this->faker->regexify('[A-Z]{2}[0-9]{2}-[0-9]{2}-[A-Z]{2}'),
            'cliente_nome' => $this->faker->name(),
            'cliente_documento' => $this->faker->numerify('###########'),
            'litros' => $litros,
            'valor' => $litros * $precoLitro,
            'data' => $this->faker->dateTimeBetween('-30 days', 'now'),
            'operador_id' => User::factory(),
            'qr_code' => null,
            'estado' => 'confirmado',
        ];
    }
}
