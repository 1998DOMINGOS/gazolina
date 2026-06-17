<?php

namespace App\Http\Controllers;

use App\Models\Abastecimento;
use App\Models\Posto;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AbastecimentoController extends Controller
{
    public function index()
    {
        $abastecimentos = Abastecimento::with(['posto', 'operador'])
            ->latest()
            ->paginate(20);

        return Inertia::render('abastecimentos/index', [
            'abastecimentos' => $abastecimentos,
        ]);
    }

    public function create()
    {
        return Inertia::render('abastecimentos/create', [
            'postos' => Posto::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'posto_id' => 'required|exists:postos,id',
            'viatura_placa' => 'required|string|max:20',
            'cliente_nome' => 'required|string|max:255',
            'cliente_documento' => 'nullable|string|max:50',
            'litros' => 'required|integer|min:1',
            'valor' => 'required|numeric|min:0',
            'data' => 'required|date',
            'estado' => 'required|string|in:confirmado,cancelado',
        ]);

        $validated['operador_id'] = auth()->id();
        $validated['qr_code'] = uniqid('ABST-', true);

        Abastecimento::create($validated);

        return redirect()->route('abastecimentos.index')->with('success', 'Abastecimento registrado com sucesso.');
    }

    public function show(Abastecimento $abastecimento)
    {
        return Inertia::render('abastecimentos/show', [
            'abastecimento' => $abastecimento->load(['posto', 'operador']),
        ]);
    }

    public function edit(Abastecimento $abastecimento)
    {
        return Inertia::render('abastecimentos/edit', [
            'abastecimento' => $abastecimento,
            'postos' => Posto::all(),
        ]);
    }

    public function update(Request $request, Abastecimento $abastecimento)
    {
        $validated = $request->validate([
            'posto_id' => 'required|exists:postos,id',
            'viatura_placa' => 'required|string|max:20',
            'cliente_nome' => 'required|string|max:255',
            'cliente_documento' => 'nullable|string|max:50',
            'litros' => 'required|integer|min:1',
            'valor' => 'required|numeric|min:0',
            'data' => 'required|date',
            'estado' => 'required|string|in:confirmado,cancelado',
        ]);

        $abastecimento->update($validated);

        return redirect()->route('abastecimentos.index')->with('success', 'Abastecimento atualizado com sucesso.');
    }

    public function destroy(Abastecimento $abastecimento)
    {
        $abastecimento->delete();

        return redirect()->route('abastecimentos.index')->with('success', 'Abastecimento removido com sucesso.');
    }
}
