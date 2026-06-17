<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Caminhao;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CaminhaoController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Caminhao::with('motorista')->paginate(50));
    }

    public function show(Caminhao $caminhao): JsonResponse
    {
        return response()->json($caminhao->load(['motorista', 'viagens']));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'placa' => 'required|string|max:20|unique:caminhoes',
            'modelo' => 'required|string|max:100',
            'capacidade_litros' => 'required|integer|min:1',
            'motorista_id' => 'nullable|exists:motoristas,id',
            'gps_imei' => 'nullable|string|max:50|unique:caminhoes',
            'estado' => 'required|string|in:ativo,inativo,manutencao,suspenso',
        ]);

        $caminhao = Caminhao::create($validated);

        return response()->json($caminhao, 201);
    }

    public function update(Request $request, Caminhao $caminhao): JsonResponse
    {
        $validated = $request->validate([
            'placa' => 'required|string|max:20|unique:caminhoes,placa,' . $caminhao->id,
            'modelo' => 'required|string|max:100',
            'capacidade_litros' => 'required|integer|min:1',
            'motorista_id' => 'nullable|exists:motoristas,id',
            'gps_imei' => 'nullable|string|max:50|unique:caminhoes,gps_imei,' . $caminhao->id,
            'estado' => 'required|string|in:ativo,inativo,manutencao,suspenso',
        ]);

        $caminhao->update($validated);

        return response()->json($caminhao);
    }

    public function destroy(Caminhao $caminhao): JsonResponse
    {
        $caminhao->delete();

        return response()->json(['message' => 'Caminhão removido com sucesso.']);
    }
}
