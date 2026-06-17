<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('viagens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('caminhao_id')->constrained('caminhoes')->cascadeOnDelete();
            $table->foreignId('motorista_id')->constrained('motoristas')->cascadeOnDelete();
            $table->string('origem');
            $table->foreignId('destino_posto_id')->constrained('postos')->cascadeOnDelete();
            $table->unsignedInteger('litros_saida');
            $table->unsignedInteger('litros_chegada')->nullable();
            $table->integer('litros_diferenca')->nullable();
            $table->dateTime('data_saida');
            $table->dateTime('data_chegada')->nullable();
            $table->string('estado_viagem')->default('pendente');
            $table->text('observacoes')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('viagens');
    }
};
