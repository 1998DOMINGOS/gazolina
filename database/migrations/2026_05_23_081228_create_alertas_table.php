<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('alertas', function (Blueprint $table) {
            $table->id();
            $table->string('tipo');
            $table->string('nivel');
            $table->string('titulo');
            $table->text('mensagem');
            $table->foreignId('caminhao_id')->nullable()->constrained('caminhoes')->nullOnDelete();
            $table->foreignId('posto_id')->nullable()->constrained('postos')->nullOnDelete();
            $table->foreignId('viagem_id')->nullable()->constrained('viagens')->nullOnDelete();
            $table->foreignId('abastecimento_id')->nullable()->constrained('abastecimentos')->nullOnDelete();
            $table->boolean('resolvido')->default(false);
            $table->timestamp('resolvido_em')->nullable();
            $table->foreignId('resolvido_por')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('alertas');
    }
};
