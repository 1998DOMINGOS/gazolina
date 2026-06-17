<?php

use App\Models\Caminhao;
use App\Models\Motorista;
use App\Models\User;

test('usuário autenticado pode listar caminhões', function () {
    $user = User::factory()->create();
    Caminhao::factory(3)->create();

    $this->actingAs($user)
        ->get('/caminhoes')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('caminhoes/index'));
});

test('usuário autenticado pode criar caminhão', function () {
    $user = User::factory()->create();
    $motorista = Motorista::factory()->create();

    $this->actingAs($user)
        ->post('/caminhoes', [
            'placa' => 'LD-12-34-AA',
            'modelo' => 'Mercedes Actros',
            'capacidade_litros' => 40000,
            'motorista_id' => $motorista->id,
            'gps_imei' => '123456789012345',
            'estado' => 'ativo',
        ])
        ->assertRedirect('/caminhoes');

    $this->assertDatabaseHas('caminhoes', [
        'placa' => 'LD-12-34-AA',
        'modelo' => 'Mercedes Actros',
    ]);
});
