<?php

use App\Models\Posto;
use App\Models\User;

test('usuário autenticado pode listar postos', function () {
    $user = User::factory()->create();
    Posto::factory(3)->create();

    $this->actingAs($user)
        ->get('/postos')
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('postos/index'));
});

test('usuário autenticado pode criar posto', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post('/postos', [
            'nome' => 'Posto Central',
            'localizacao' => 'Rua Principal, Mbanza Kongo',
            'municipio' => 'Mbanza Kongo',
            'responsavel' => 'João Silva',
            'capacidade_stock' => 20000,
            'stock_atual' => 15000,
            'latitude' => -6.267,
            'longitude' => 14.233,
            'estado' => 'ativo',
        ])
        ->assertRedirect('/postos');

    $this->assertDatabaseHas('postos', [
        'nome' => 'Posto Central',
        'municipio' => 'Mbanza Kongo',
    ]);
});
