<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Posto;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PostoController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Posto::paginate(50));
    }

    public function show(Posto $posto): JsonResponse
    {
        return response()->json($posto->load(['viagens', 'abastecimentos']));
    }

    public function store(Request $request): JsonResponse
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

        $posto = Posto::create($validated);

        return response()->json($posto, 201);
    }

    public function update(Request $request, Posto $posto): JsonResponse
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

        return response()->json($posto);
    }

    public function destroy(Posto $posto): JsonResponse
    {
        $posto->delete();

        return response()->json(['message' => 'Posto removido com sucesso.']);
    }
}
