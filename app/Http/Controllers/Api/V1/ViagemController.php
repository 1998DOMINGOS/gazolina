<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Viagem;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ViagemController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Viagem::with(['caminhao', 'motorista', 'destinoPosto'])->paginate(50));
    }

    public function show(Viagem $viagem): JsonResponse
    {
        return response()->json($viagem->load(['caminhao', 'motorista', 'destinoPosto', 'rastreamentos']));
    }

    public function store(Request $request): JsonResponse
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
        ]);

        $viagem = Viagem::create($validated);

        return response()->json($viagem, 201);
    }

    public function update(Request $request, Viagem $viagem): JsonResponse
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
        ]);

        $viagem->update($validated);

        return response()->json($viagem);
    }

    public function destroy(Viagem $viagem): JsonResponse
    {
        $viagem->delete();

        return response()->json(['message' => 'Viagem removida com sucesso.']);
    }
}
