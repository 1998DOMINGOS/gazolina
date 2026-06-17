<?php

use App\Http\Controllers\AbastecimentoController;
use App\Http\Controllers\AlertaController;
use App\Http\Controllers\CaminhaoController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MotoristaController;
use App\Http\Controllers\PostoController;
use App\Http\Controllers\ViagemController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('dashboard');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('caminhoes', CaminhaoController::class);
    Route::resource('motoristas', MotoristaController::class);
    Route::resource('postos', PostoController::class);
    Route::resource('viagens', ViagemController::class);
    Route::resource('abastecimentos', AbastecimentoController::class);

    Route::get('alertas', [AlertaController::class, 'index'])->name('alertas.index');
    Route::get('alertas/{alerta}', [AlertaController::class, 'show'])->name('alertas.show');
    Route::post('alertas/{alerta}/resolve', [AlertaController::class, 'resolve'])->name('alertas.resolve');

    Route::get('mapa', function () {
        return inertia('mapa');
    })->name('mapa');

    Route::get('relatorios', function () {
        return inertia('relatorios');
    })->name('relatorios');

    Route::get('auditoria', function () {
        return inertia('auditoria');
    })->name('auditoria');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
