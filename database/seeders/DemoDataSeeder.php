<?php

namespace Database\Seeders;

use App\Enums\EstadoEntidade;
use App\Enums\EstadoViagem;
use App\Enums\NivelAlerta;
use App\Enums\TipoAlerta;
use App\Models\Abastecimento;
use App\Models\Alerta;
use App\Models\Caminhao;
use App\Models\Motorista;
use App\Models\Posto;
use App\Models\Rastreamento;
use App\Models\Viagem;
use Illuminate\Database\Seeder;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        // Motoristas
        $motoristas = Motorista::factory(15)->create();

        // Caminhões
        $caminhoes = Caminhao::factory(10)->create([
            'motorista_id' => fn () => $motoristas->random()->id,
        ]);

        // Postos
        $postos = Posto::factory(12)->create();

        // Viagens
        $viagens = Viagem::factory(30)->create([
            'caminhao_id' => fn () => $caminhoes->random()->id,
            'motorista_id' => fn () => $motoristas->random()->id,
            'destino_posto_id' => fn () => $postos->random()->id,
        ]);

        // Abastecimentos
        Abastecimento::factory(100)->create([
            'posto_id' => fn () => $postos->random()->id,
        ]);

        // Rastreamentos para caminhões em rota
        $caminhoesEmRota = $caminhoes->where('estado', EstadoEntidade::Ativo)->take(5);
        foreach ($caminhoesEmRota as $caminhao) {
            $viagemAtual = $viagens->where('caminhao_id', $caminhao->id)
                ->where('estado_viagem', EstadoViagem::EmRota)
                ->first();

            if ($viagemAtual) {
                $lat = -6.2 + mt_rand(-500, 500) / 10000;
                $lng = 13.5 + mt_rand(-500, 500) / 10000;

                Rastreamento::factory(5)->create([
                    'caminhao_id' => $caminhao->id,
                    'viagem_id' => $viagemAtual->id,
                    'latitude' => $lat,
                    'longitude' => $lng,
                ]);
            }
        }

        // Alertas
        $tiposAlerta = TipoAlerta::cases();
        $niveis = NivelAlerta::cases();

        foreach (range(1, 15) as $i) {
            $tipo = fake()->randomElement($tiposAlerta);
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

            Alerta::create([
                'tipo' => $tipo,
                'nivel' => fake()->randomElement($niveis),
                'titulo' => $titulos[$tipo->value],
                'mensagem' => fake()->sentence(10),
                'caminhao_id' => fake()->boolean(60) ? $caminhoes->random()->id : null,
                'posto_id' => fake()->boolean(40) ? $postos->random()->id : null,
                'viagem_id' => fake()->boolean(30) ? $viagens->random()->id : null,
                'resolvido' => fake()->boolean(30),
                'resolvido_em' => fake()->boolean(30) ? now() : null,
            ]);
        }
    }
}
