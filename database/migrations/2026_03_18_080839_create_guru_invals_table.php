<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('guru_invals', function (Blueprint $table) {
            $table->id();
            $table->foreignId('schedule_id')->constrained()->cascadeOnDelete(); // The slot to be substituted
            $table->foreignId('guru_id')->constrained()->cascadeOnDelete();     // The substitute teacher
            $table->date('date');
            $table->string('reason')->nullable();
            $table->timestamps();

            $table->unique(['schedule_id', 'date']); // Only one substitute per schedule slot per date
            $table->index(['guru_id', 'date']); // For querying a teacher's substitution schedule
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('guru_invals');
    }
};
