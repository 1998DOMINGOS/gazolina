<?php

namespace App\Http\Controllers;

use App\Enums\EstadoEntidade;
use App\Models\Posto;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PostoController extends Controller
{
    public function index()
    {
        $postos = Posto::latest()->paginate(20);

        return Inertia::render('postos/index', [
            'postos' => $postos,
        ]);
    }

    public function create()
    {
        return Inertia::render('postos/create', [
            'municipios' => ['Mbanza Kongo', 'Soyo', 'N\'Zeto', 'Cuimba', 'Tomboco', 'Noqui'],
            'estados' => EstadoEntidade::cases(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nome' => 'required|string|max:255',
            'localizacao' => 'required|string|max:255',
            'municipio' => 'required|string|max:100',
            'responsavel' => 'required|string|max:255',
            'capacidade_stock' => 'required|integer|min:1',
            'stock_atual' => 'required|integer|min:0',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'estado' => 'required|string|in:ativo,inativo,manutencao,suspenso',
        ]);

        Posto::create($validated);

        return redirect()->route('postos.index')->with('success', 'Posto registrado com sucesso.');
    }

    public function show(Posto $posto)
    {
        return Inertia::render('postos/show', [
            'posto' => $posto->load(['viagens.caminhao', 'abastecimentos', 'alertas']),
        ]);
    }

    public function edit(Posto $posto)
    {
        return Inertia::render('postos/edit', [
            'posto' => $posto,
            'municipios' => ['Mbanza Kongo', 'Soyo', 'N\'Zeto', 'Cuimba', 'Tomboco', 'Noqui'],
            'estados' => EstadoEntidade::cases(),
        ]);
    }

    public function update(Request $request, Posto $posto)
    {
        $validated = $request->validate([
            'nome' => 'required|string|max:255',
            'localizacao' => 'required|string|max:255',
            'municipio' => 'required|string|max:100',
            'responsavel' => 'required|string|max:255',
            'capacidade_stock' => 'required|integer|min:1',
            'stock_atual' => 'required|integer|min:0',
            'latitude' => 'nullable|numeric',
            'longitude' => 'nullable|numeric',
            'estado' => 'required|string|in:ativo,inativo,manutencao,suspenso',
        ]);

        $posto->update($validated);

        return redirect()->route('postos.index')->with('success', 'Posto atualizado com sucesso.');
    }

    public function destroy(Posto $posto)
    {
        $posto->delete();

        return redirect()->route('postos.index')->with('success', 'Posto removido com sucesso.');
    }
}
