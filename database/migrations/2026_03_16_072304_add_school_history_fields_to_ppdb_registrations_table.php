<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('ppdb_registrations', function (Blueprint $table) {
            $table->string('npsn_sekolah_asal', 8)->nullable()->after('asal_sekolah');
            $table->string('email_orang_tua')->nullable()->after('pekerjaan_orang_tua');
            $table->integer('tahun_lulus')->nullable()->after('npsn_sekolah_asal');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('ppdb_registrations', function (Blueprint $table) {
            $table->dropColumn(['npsn_sekolah_asal', 'email_orang_tua', 'tahun_lulus']);
        });
    }
};
