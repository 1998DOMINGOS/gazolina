<?php

namespace App\Http\Controllers;

use App\Enums\EstadoViagem;
use App\Models\Caminhao;
use App\Models\Motorista;
use App\Models\Posto;
use App\Models\Viagem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ViagemController extends Controller
{
    public function index()
    {
        $viagens = Viagem::with(['caminhao', 'motorista', 'destinoPosto'])
            ->latest()
            ->paginate(20);

        return Inertia::render('viagens/index', [
            'viagens' => $viagens,
        ]);
    }

    public function create()
    {
        return Inertia::render('viagens/create', [
            'caminhoes' => Caminhao::with('motorista')->get(),
            'motoristas' => Motorista::all(),
            'postos' => Posto::all(),
            'estados' => EstadoViagem::cases(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'caminhao_id' => 'required|exists:caminhoes,id',
            'motorista_id' => 'required|exists:motoristas,id',
            'origem' => 'required|string|max:255',
            'destino_posto_id' => 'required|exists:postos,id',
            'litros_saida' => 'required|integer|min:1',
            'litros_chegada' => 'nullable|integer|min:0',
            'data_saida' => 'required|date',
            'data_chegada' => 'nullable|date|after_or_equal:data_saida',
            'estado_viagem' => 'required|string|in:pendente,em_rota,concluida,cancelada,com_desvio,com_perda',
            'observacoes' => 'nullable|string',
        ]);

        Viagem::create($validated);

        return redirect()->route('viagens.index')->with('success', 'Viagem registrada com sucesso.');
    }

    public function show(Viagem $viagem)
    {
        return Inertia::render('viagens/show', [
            'viagem' => $viagem->load(['caminhao', 'motorista', 'destinoPosto', 'rastreamentos', 'alertas']),
        ]);
    }

    public function edit(Viagem $viagem)
    {
        return Inertia::render('viagens/edit', [
            'viagem' => $viagem,
            'caminhoes' => Caminhao::with('motorista')->get(),
            'motoristas' => Motorista::all(),
            'postos' => Posto::all(),
            'estados' => EstadoViagem::cases(),
        ]);
    }

    public function update(Request $request, Viagem $viagem)
    {
        $validated = $request->validate([
            'caminhao_id' => 'required|exists:caminhoes,id',
            'motorista_id' => 'required|exists:motoristas,id',
            'origem' => 'required|string|max:255',
            'destino_posto_id' => 'required|exists:postos,id',
            'litros_saida' => 'required|integer|min:1',
            'litros_chegada' => 'nullable|integer|min:0',
            'data_saida' => 'required|date',
            'data_chegada' => 'nullable|date|after_or_equal:data_saida',
            'estado_viagem' => 'required|string|in:pendente,em_rota,concluida,cancelada,com_desvio,com_perda',
            'observacoes' => 'nullable|string',
        ]);

        $viagem->update($validated);

        return redirect()->route('viagens.index')->with('success', 'Viagem atualizada com sucesso.');
    }

    public function destroy(Viagem $viagem)
    {
        $viagem->delete();

        return redirect()->route('viagens.index')->with('success', 'Viagem removida com sucesso.');
    }
}
