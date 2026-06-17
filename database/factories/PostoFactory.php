<?php

namespace Database\Factories;

use App\Enums\EstadoEntidade;
use App\Models\Posto;
use Illuminate\Database\Eloquent\Factories\Factory;

class PostoFactory extends Factory
{
    protected $model = Posto::class;

    public function definition(): array
    {
        $municipios = ['Mbanza Kongo', 'Soyo', 'N\'Zeto', 'Cuimba', 'Tomboco', 'Noqui'];
        $municipio = $this->faker->randomElement($municipios);

        $coordenadas = [
            'Mbanza Kongo' => ['lat' => -6.267, 'lng' => 14.233],
            'Soyo' => ['lat' => -6.133, 'lng' => 12.367],
            'N\'Zeto' => ['lat' => -7.233, 'lng' => 12.867],
            'Cuimba' => ['lat' => -6.667, 'lng' => 13.867],
            'Tomboco' => ['lat' => -6.533, 'lng' => 13.200],
            'Noqui' => ['lat' => -5.867, 'lng' => 13.433],
        ];

        $base = $coordenadas[$municipio];

        return [
            'nome' => 'Posto '.$this->faker->company(),
            'localizacao' => $this->faker->streetAddress().', '.$municipio,
            'municipio' => $municipio,
            'responsavel' => $this->faker->name(),
            'capacidade_stock' => $this->faker->randomElement([10000, 15000, 20000, 25000]),
            'stock_atual' => fn (array $attrs) => (int) ($attrs['capacidade_stock'] * $this->faker->randomFloat(2, 0.2, 0.9)),
            'latitude' => $base['lat'] + $this->faker->randomFloat(6, -0.05, 0.05),
            'longitude' => $base['lng'] + $this->faker->randomFloat(6, -0.05, 0.05),
            'estado' => EstadoEntidade::Ativo,
        ];
    }
}
