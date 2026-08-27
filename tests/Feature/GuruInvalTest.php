<?php

use App\Models\Guru;
use App\Models\GuruInval;
use App\Models\Schedule;
use App\Models\User;
use Spatie\Permission\Models\Role;

use function Pest\Laravel\actingAs;

beforeEach(function () {
    Role::firstOrCreate(['name' => 'Staf Akademik']);
    Role::firstOrCreate(['name' => 'Guru']);

    $this->staf = User::factory()->create()->assignRole('Staf Akademik');
    $this->guruUtama = Guru::factory()->create(['user_id' => User::factory()->create()->id]);
    $this->guruInval = Guru::factory()->create(['user_id' => User::factory()->create()->id]);
    $this->guruUtama->user->assignRole('Guru');
    $this->guruInval->user->assignRole('Guru');

    $this->schedule = Schedule::factory()->create([
        'guru_id' => $this->guruUtama->id,
        'day' => 'Senin',
        'start_time' => '08:00',
        'end_time' => '09:30',
    ]);
});

test('staf akademik can assign guru inval', function () {
    $response = actingAs($this->staf)->post('/admin/academic/guru-inval', [
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guruInval->id,
        'date' => '2026-03-23', // Assuming a Monday
        'reason' => 'Guru sakit',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertRedirect();

    $this->assertDatabaseHas('guru_invals', [
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guruInval->id,
        'date' => '2026-03-23 00:00:00',
    ]);
});

test('cannot assign guru inval if surrogate already has regular schedule at same time', function () {
    // Give the inval teacher a regular schedule at the exact same time
    Schedule::factory()->create([
        'guru_id' => $this->guruInval->id,
        'day' => 'Senin', // Same day of week
        'start_time' => '09:00', // Overlaps 08:00 - 09:30
        'end_time' => '10:30',
    ]);

    $response = actingAs($this->staf)->post('/admin/academic/guru-inval', [
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guruInval->id,
        'date' => '2026-03-23',
    ]);

    $response->assertSessionHasErrors('guru_id');
});

test('cannot assign guru inval if already substitute teaching elsewhere at same time on that date', function () {
    $otherSchedule = Schedule::factory()->create([
        'guru_id' => Guru::factory()->create(['user_id' => User::factory()->create()->id])->id,
        'day' => 'Senin',
        'start_time' => '08:30', // Overlaps
        'end_time' => '10:00',
    ]);

    // Already assigned as inval for otherSchedule
    GuruInval::create([
        'schedule_id' => $otherSchedule->id,
        'guru_id' => $this->guruInval->id,
        'date' => '2026-03-23',
        'reason' => 'Test',
    ]);

    $response = actingAs($this->staf)->post('/admin/academic/guru-inval', [
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guruInval->id,
        'date' => '2026-03-23',
    ]);

    $response->assertSessionHasErrors('guru_id');
});

test('staf akademik can delete guru inval', function () {
    $inval = GuruInval::create([
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guruInval->id,
        'date' => '2026-03-23',
        'reason' => 'Test',
    ]);

    $response = actingAs($this->staf)->delete("/admin/academic/guru-inval/{$inval->id}");

    $response->assertRedirect();
    $this->assertDatabaseMissing('guru_invals', [
        'id' => $inval->id,
    ]);
});

test('cannot assign guru as inval for their own schedule', function () {
    $response = actingAs($this->staf)->post('/admin/academic/guru-inval', [
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guruUtama->id, // owner of the schedule
        'date' => '2026-03-23',
        'reason' => 'Attempt self-inval',
    ]);

    $response->assertSessionHasErrors('guru_id');
    $this->assertDatabaseMissing('guru_invals', [
        'schedule_id' => $this->schedule->id,
        'guru_id' => $this->guruUtama->id,
    ]);
});
