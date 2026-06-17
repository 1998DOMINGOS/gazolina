<?php

use App\Http\Controllers\Api\V1\CaminhaoController;
use App\Http\Controllers\Api\V1\PostoController;
use App\Http\Controllers\Api\V1\ViagemController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->middleware('auth:sanctum')->name('api.')->group(function () {
    Route::apiResource('caminhoes', CaminhaoController::class)->names([
        'index' => 'api.caminhoes.index',
        'store' => 'api.caminhoes.store',
        'show' => 'api.caminhoes.show',
        'update' => 'api.caminhoes.update',
        'destroy' => 'api.caminhoes.destroy',
    ]);
    Route::apiResource('postos', PostoController::class)->names([
        'index' => 'api.postos.index',
        'store' => 'api.postos.store',
        'show' => 'api.postos.show',
        'update' => 'api.postos.update',
        'destroy' => 'api.postos.destroy',
    ]);
    Route::apiResource('viagens', ViagemController::class)->names([
        'index' => 'api.viagens.index',
        'store' => 'api.viagens.store',
        'show' => 'api.viagens.show',
        'update' => 'api.viagens.update',
        'destroy' => 'api.viagens.destroy',
    ]);

    Route::get('dashboard/stats', function () {
        return response()->json([
            'total_recebido' => \App\Models\Viagem::sum('litros_saida'),
            'total_distribuido' => \App\Models\Viagem::whereIn('estado_viagem', ['concluida', 'com_perda', 'com_desvio'])->sum('litros_chegada'),
            'stock_atual' => \App\Models\Posto::sum('stock_atual'),
            'caminhoes_ativos' => \App\Models\Caminhao::where('estado', 'ativo')->count(),
            'postos_ativos' => \App\Models\Posto::where('estado', 'ativo')->count(),
            'alertas_pendentes' => \App\Models\Alerta::where('resolvido', false)->count(),
        ]);
    });
});
