<?php

namespace App\Http\Controllers;

use App\Enums\EstadoEntidade;
use App\Models\Caminhao;
use App\Models\Motorista;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CaminhaoController extends Controller
{
    public function index()
    {
        $caminhoes = Caminhao::with('motorista')
            ->latest()
            ->paginate(20);

        return Inertia::render('caminhoes/index', [
            'caminhoes' => $caminhoes,
        ]);
    }

    public function create()
    {
        return Inertia::render('caminhoes/create', [
            'motoristas' => Motorista::where('estado', EstadoEntidade::Ativo)->get(),
            'estados' => EstadoEntidade::cases(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'placa' => 'required|string|max:20|unique:caminhoes',
            'modelo' => 'required|string|max:100',
            'capacidade_litros' => 'required|integer|min:1',
            'motorista_id' => 'nullable|exists:motoristas,id',
            'gps_imei' => 'nullable|string|max:50|unique:caminhoes',
            'estado' => 'required|string|in:ativo,inativo,manutencao,suspenso',
            'foto' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')->store('caminhoes', 'public');
        }

        Caminhao::create($validated);

        return redirect()->route('caminhoes.index')->with('success', 'Caminhão registrado com sucesso.');
    }

    public function show(Caminhao $caminhao)
    {
        return Inertia::render('caminhoes/show', [
            'caminhao' => $caminhao->load(['motorista', 'viagens.destinoPosto', 'rastreamentos']),
        ]);
    }

    public function edit(Caminhao $caminhao)
    {
        return Inertia::render('caminhoes/edit', [
            'caminhao' => $caminhao,
            'motoristas' => Motorista::where('estado', EstadoEntidade::Ativo)->get(),
            'estados' => EstadoEntidade::cases(),
        ]);
    }

    public function update(Request $request, Caminhao $caminhao)
    {
        $validated = $request->validate([
            'placa' => 'required|string|max:20|unique:caminhoes,placa,' . $caminhao->id,
            'modelo' => 'required|string|max:100',
            'capacidade_litros' => 'required|integer|min:1',
            'motorista_id' => 'nullable|exists:motoristas,id',
            'gps_imei' => 'nullable|string|max:50|unique:caminhoes,gps_imei,' . $caminhao->id,
            'estado' => 'required|string|in:ativo,inativo,manutencao,suspenso',
            'foto' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('foto')) {
            $validated['foto'] = $request->file('foto')->store('caminhoes', 'public');
        }

        $caminhao->update($validated);

        return redirect()->route('caminhoes.index')->with('success', 'Caminhão atualizado com sucesso.');
    }

    public function destroy(Caminhao $caminhao)
    {
        $caminhao->delete();

        return redirect()->route('caminhoes.index')->with('success', 'Caminhão removido com sucesso.');
    }
}
