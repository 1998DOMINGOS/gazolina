<?php

namespace App\Http\Controllers;

use App\Enums\EstadoEntidade;
use App\Models\Motorista;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MotoristaController extends Controller
{
    public function index()
    {
        $motoristas = Motorista::latest()->paginate(20);

        return Inertia::render('motoristas/index', [
            'motoristas' => $motoristas,
        ]);
    }

    public function create()
    {
        return Inertia::render('motoristas/create', [
            'estados' => EstadoEntidade::cases(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nome' => 'required|string|max:255',
            'bi' => 'required|string|max:50|unique:motoristas',
            'telefone' => 'required|string|max:20',
            'morada' => 'nullable|string|max:255',
            'fotografia' => 'nullable|image|max:2048',
            'estado' => 'required|string|in:ativo,inativo,manutencao,suspenso',
        ]);

        if ($request->hasFile('fotografia')) {
            $validated['fotografia'] = $request->file('fotografia')->store('motoristas', 'public');
        }

        Motorista::create($validated);

        return redirect()->route('motoristas.index')->with('success', 'Motorista registrado com sucesso.');
    }

    public function show(Motorista $motorista)
    {
        return Inertia::render('motoristas/show', [
            'motorista' => $motorista->load(['caminhoes', 'viagens.destinoPosto']),
        ]);
    }

    public function edit(Motorista $motorista)
    {
        return Inertia::render('motoristas/edit', [
            'motorista' => $motorista,
            'estados' => EstadoEntidade::cases(),
        ]);
    }

    public function update(Request $request, Motorista $motorista)
    {
        $validated = $request->validate([
            'nome' => 'required|string|max:255',
            'bi' => 'required|string|max:50|unique:motoristas,bi,' . $motorista->id,
            'telefone' => 'required|string|max:20',
            'morada' => 'nullable|string|max:255',
            'fotografia' => 'nullable|image|max:2048',
            'estado' => 'required|string|in:ativo,inativo,manutencao,suspenso',
        ]);

        if ($request->hasFile('fotografia')) {
            $validated['fotografia'] = $request->file('fotografia')->store('motoristas', 'public');
        }

        $motorista->update($validated);

        return redirect()->route('motoristas.index')->with('success', 'Motorista atualizado com sucesso.');
    }

    public function destroy(Motorista $motorista)
    {
        $motorista->delete();

        return redirect()->route('motoristas.index')->with('success', 'Motorista removido com sucesso.');
    }
}
