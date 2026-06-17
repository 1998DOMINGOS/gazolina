<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('abastecimentos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('posto_id')->constrained('postos')->cascadeOnDelete();
            $table->string('viatura_placa');
            $table->string('cliente_nome');
            $table->string('cliente_documento')->nullable();
            $table->unsignedInteger('litros');
            $table->decimal('valor', 12, 2);
            $table->dateTime('data');
            $table->foreignId('operador_id')->constrained('users')->cascadeOnDelete();
            $table->string('qr_code')->nullable();
            $table->string('estado')->default('confirmado');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('abastecimentos');
    }
};
