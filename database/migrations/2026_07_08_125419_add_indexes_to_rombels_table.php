<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('rombels', function (Blueprint $table) {
            $table->index('tahun_ajaran_id', 'rombels_tahun_ajaran_id_index');
            $table->index('guru_id', 'rombels_guru_id_index');
        });
    }

    public function down(): void
    {
        Schema::table('rombels', function (Blueprint $table) {
            $table->dropIndex('rombels_tahun_ajaran_id_index');
            $table->dropIndex('rombels_guru_id_index');
        });
    }
};
