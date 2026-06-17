<?php

namespace App\Http\Controllers;

use App\Enums\EstadoEntidade;
use App\Enums\EstadoViagem;
use App\Enums\NivelAlerta;
use App\Models\Alerta;
use App\Models\Caminhao;
use App\Models\Posto;
use App\Models\Viagem;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $totalRecebido = Viagem::sum('litros_saida');
        $totalDistribuido = Viagem::whereIn('estado_viagem', [
            EstadoViagem::Concluida->value,
            EstadoViagem::ComPerda->value,
            EstadoViagem::ComDesvio->value,
        ])->sum('litros_chegada');

        $totalVendido = DB::table('abastecimentos')->sum('litros');
        $stockAtual = Posto::sum('stock_atual');
        $caminhoesEmRota = Caminhao::where('estado', EstadoEntidade::Ativo)->count();
        $postosAtivos = Posto::where('estado', EstadoEntidade::Ativo)->count();
        $alertasPendentes = Alerta::where('resolvido', false)->count();
        $alertasCriticos = Alerta::where('resolvido', false)->where('nivel', NivelAlerta::Critico->value)->count();

        $ultimasViagens = Viagem::with(['caminhao', 'destinoPosto'])
            ->latest()
            ->take(5)
            ->get();

        $ultimosAlertas = Alerta::with(['caminhao', 'posto'])
            ->where('resolvido', false)
            ->latest()
            ->take(5)
            ->get();

        $consumoPorMunicipio = Posto::select('municipio', DB::raw('SUM(stock_atual) as total'))
            ->groupBy('municipio')
            ->get();

        $consumoDiario = DB::table('abastecimentos')
            ->select(DB::raw('DATE(data) as dia'), DB::raw('SUM(litros) as total'))
            ->where('data', '>=', now()->subDays(30))
            ->groupBy('dia')
            ->orderBy('dia')
            ->get();

        return Inertia::render('dashboard', [
            'stats' => [
                'totalRecebido' => $totalRecebido,
                'totalDistribuido' => $totalDistribuido,
                'totalVendido' => $totalVendido,
                'stockAtual' => $stockAtual,
                'caminhoesEmRota' => $caminhoesEmRota,
                'postosAtivos' => $postosAtivos,
                'alertasPendentes' => $alertasPendentes,
                'alertasCriticos' => $alertasCriticos,
            ],
            'ultimasViagens' => $ultimasViagens,
            'ultimosAlertas' => $ultimosAlertas,
            'consumoPorMunicipio' => $consumoPorMunicipio,
            'consumoDiario' => $consumoDiario,
        ]);
    }
}
