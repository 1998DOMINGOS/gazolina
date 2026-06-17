<?php

namespace App\Services;

use App\Enums\NivelAlerta;
use App\Enums\TipoAlerta;
use App\Models\Alerta;
use App\Models\Posto;
use App\Models\Viagem;

class AnomalyDetector
{
    /**
     * Detecta anomalias em viagens e gera alertas automaticamente.
     */
    public function detectarAnomaliasViagem(Viagem $viagem): void
    {
        if ($viagem->litros_diferenca !== null && $viagem->litros_diferenca > 200) {
            $this->criarAlerta(
                TipoAlerta::PerdaCombustivel,
                NivelAlerta::Critico,
                'Perda significativa de combustível',
                "A viagem #{$viagem->id} registrou uma perda de {$viagem->litros_diferenca} litros.",
                caminhaoId: $viagem->caminhao_id,
                viagemId: $viagem->id
            );
        }

        $duracao = $viagem->duracaoHoras();
        if ($duracao !== null && $duracao > 24) {
            $this->criarAlerta(
                TipoAlerta::CaminhaoParado,
                NivelAlerta::Medio,
                'Caminhão em viagem por muito tempo',
                "A viagem #{$viagem->id} durou {$duracao} horas.",
                caminhaoId: $viagem->caminhao_id,
                viagemId: $viagem->id
            );
        }
    }

    /**
     * Detecta anomalias de stock em postos.
     */
    public function detectarAnomaliasPosto(Posto $posto): void
    {
        $percentual = $posto->percentualStock();

        if ($percentual < 15) {
            $this->criarAlerta(
                TipoAlerta::StockBaixo,
                NivelAlerta::Critico,
                'Stock crítico no posto',
                "O posto {$posto->nome} está com apenas {$percentual}% de stock.",
                postoId: $posto->id
            );
        } elseif ($percentual < 30) {
            $this->criarAlerta(
                TipoAlerta::StockBaixo,
                NivelAlerta::Medio,
                'Stock baixo no posto',
                "O posto {$posto->nome} está com {$percentual}% de stock.",
                postoId: $posto->id
            );
        }
    }

    /**
     * Calcula score de risco para um posto (0-100).
     */
    public function calcularScoreRiscoPosto(Posto $posto): int
    {
        $score = 0;

        // Stock baixo aumenta risco
        $percentualStock = $posto->percentualStock();
        if ($percentualStock < 10) {
            $score += 40;
        } elseif ($percentualStock < 25) {
            $score += 25;
        }

        // Alertas recentes aumentam risco
        $alertasRecentes = $posto->alertas()
            ->where('created_at', '>=', now()->subDays(7))
            ->count();
        $score += min($alertasRecentes * 10, 30);

        // Vendas anormais (comparar com média)
        $mediaVendas = $posto->abastecimentos()
            ->where('data', '>=', now()->subDays(30))
            ->avg('litros') ?? 0;

        $vendasHoje = $posto->abastecimentos()
            ->whereDate('data', today())
            ->sum('litros');

        if ($mediaVendas > 0 && $vendasHoje > $mediaVendas * 3) {
            $score += 20;
        }

        return min($score, 100);
    }

    /**
     * Calcula score de risco para um caminhão (0-100).
     */
    public function calcularScoreRiscoCaminhao(int $caminhaoId): int
    {
        $score = 0;

        // Viagens com perda aumentam risco
        $viagensComPerda = Viagem::where('caminhao_id', $caminhaoId)
            ->where('litros_diferenca', '>', 100)
            ->where('created_at', '>=', now()->subDays(30))
            ->count();
        $score += min($viagensComPerda * 15, 45);

        // Alertas recentes
        $alertasRecentes = Alerta::where('caminhao_id', $caminhaoId)
            ->where('created_at', '>=', now()->subDays(7))
            ->count();
        $score += min($alertasRecentes * 10, 30);

        return min($score, 100);
    }

    private function criarAlerta(
        TipoAlerta $tipo,
        NivelAlerta $nivel,
        string $titulo,
        string $mensagem,
        ?int $caminhaoId = null,
        ?int $postoId = null,
        ?int $viagemId = null,
        ?int $abastecimentoId = null
    ): void {
        // Evitar duplicados nas últimas 24h
        $existe = Alerta::where('tipo', $tipo)
            ->where('caminhao_id', $caminhaoId)
            ->where('posto_id', $postoId)
            ->where('viagem_id', $viagemId)
            ->where('created_at', '>=', now()->subDay())
            ->exists();

        if ($existe) {
            return;
        }

        Alerta::create([
            'tipo' => $tipo,
            'nivel' => $nivel,
            'titulo' => $titulo,
            'mensagem' => $mensagem,
            'caminhao_id' => $caminhaoId,
            'posto_id' => $postoId,
            'viagem_id' => $viagemId,
            'abastecimento_id' => $abastecimentoId,
        ]);
    }
}
