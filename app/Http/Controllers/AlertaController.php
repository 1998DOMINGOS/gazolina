<?php

namespace App\Http\Controllers;

use App\Models\Alerta;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AlertaController extends Controller
{
    public function index()
    {
        $alertas = Alerta::with(['caminhao', 'posto', 'viagem', 'resolvedor'])
            ->latest()
            ->paginate(20);

        return Inertia::render('alertas/index', [
            'alertas' => $alertas,
        ]);
    }

    public function show(Alerta $alerta)
    {
        return Inertia::render('alertas/show', [
            'alerta' => $alerta->load(['caminhao', 'posto', 'viagem', 'abastecimento', 'resolvedor']),
        ]);
    }

    public function resolve(Request $request, Alerta $alerta)
    {
        $alerta->update([
            'resolvido' => true,
            'resolvido_em' => now(),
            'resolvido_por' => auth()->id(),
        ]);

        return redirect()->route('alertas.index')->with('success', 'Alerta resolvido com sucesso.');
    }
}
