<?php

namespace Database\Seeders;

use App\Models\Subject;
use Illuminate\Database\Seeder;

class SubjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $subjects = [
            [
                'code' => 'MTK',
                'name' => 'Matematika',
                'description' => 'Mata pelajaran matematika umum mencakup aljabar, geometri, dan statistika.',
            ],
            [
                'code' => 'BIN',
                'name' => 'Bahasa Indonesia',
                'description' => 'Pelajaran bahasa dan sastra Indonesia sesuai dengan standar bahasa yang baik dan benar.',
            ],
            [
                'code' => 'BIG',
                'name' => 'Bahasa Inggris',
                'description' => 'Materi difokuskan pada keterampilan berbicara, menulis, membaca, dan mendengarkan.',
            ],
            [
                'code' => 'PAI',
                'name' => 'Pendidikan Agama Islam',
                'description' => 'Studi tentang akidah, ibadah, akhlak, dan sejarah peradaban Islam.',
            ],
            [
                'code' => 'PPKN',
                'name' => 'Pendidikan Pancasila dan Kewarganegaraan',
                'description' => 'Studi tentang dasar negara, hukum, demokrasi, dan hak asasi manusia.',
            ],
            [
                'code' => 'IPA',
                'name' => 'Ilmu Pengetahuan Alam',
                'description' => 'Pelajaran terpadu tentang sains fisika, biologi, dan kimia dasar.',
            ],
            [
                'code' => 'IPS',
                'name' => 'Ilmu Pengetahuan Sosial',
                'description' => 'Studi tentang sejarah, geografi, ekonomi, dan sosiologi.',
            ],
            [
                'code' => 'SBK',
                'name' => 'Seni Budaya dan Keterampilan',
                'description' => 'Meliputi apresiasi seni rupa, musik, tari, dan teater.',
            ],
            [
                'code' => 'PJOK',
                'name' => 'Pendidikan Jasmani, Olahraga, dan Kesehatan',
                'description' => 'Fokus pada kesehatan fisik, teknik olahraga dasar, dan pola hidup sehat.',
            ],
            [
                'code' => 'INFO',
                'name' => 'Informatika',
                'description' => 'Pengetahuan dasar tentang perangkat keras, perangkat lunak, algoritma, dan pemrograman.',
            ],
        ];

        foreach ($subjects as $subject) {
            Subject::firstOrCreate(['code' => $subject['code']], $subject);
        }
    }
}
