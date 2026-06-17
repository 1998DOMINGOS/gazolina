<?php

use App\Models\Caminhao;
use App\Models\Motorista;
use App\Models\Posto;
use App\Models\User;
use App\Models\Viagem;

test('usuário autenticado pode listar viagens', function () {
    $user = User::factory()->create();
    Viagem::factory(3)->create();

    $this->actingAs($user)
        ->get('/viagens')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('viagens/index'));
});

test('usuário autenticado pode criar viagem', function () {
    $user = User::factory()->create();
    $caminhao = Caminhao::factory()->create();
    $motorista = Motorista::factory()->create();
    $posto = Posto::factory()->create();

    $this->actingAs($user)
        ->post('/viagens', [
            'caminhao_id' => $caminhao->id,
            'motorista_id' => $motorista->id,
            'origem' => 'Depósito Central',
            'destino_posto_id' => $posto->id,
            'litros_saida' => 30000,
            'data_saida' => now()->format('Y-m-d H:i:s'),
            'estado_viagem' => 'pendente',
        ])
        ->assertRedirect('/viagens');

    $this->assertDatabaseHas('viagens', [
        'caminhao_id' => $caminhao->id,
        'destino_posto_id' => $posto->id,
    ]);
});
