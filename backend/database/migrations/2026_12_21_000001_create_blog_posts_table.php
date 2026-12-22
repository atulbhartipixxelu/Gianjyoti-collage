<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blog_posts', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->string('category', 80);
            $table->string('excerpt', 400);
            $table->text('body');
            $table->string('image');
            $table->string('alt')->nullable();
            $table->date('published_on');
            $table->string('link_url', 500)->nullable();
            $table->string('link_label', 80)->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        $now = now();
        $posts = [
            [
                'slug' => 'seminar-nep-2022',
                'title' => 'National Seminar on 18th November 2022 regarding “NEP 2020: Implementing strategies in Teacher Education”',
                'category' => 'Seminar',
                'excerpt' => 'The college published the brochure for the national seminar held on 18 November 2022 on implementing NEP 2020 in teacher education.',
                'body' => "The college published the brochure for the national seminar held on 18 November 2022.\n\nThe seminar title is “NEP 2020: Implementing strategies in Teacher Education”.",
                'image' => '/gallery/07.jpg',
                'alt' => 'College steps at Rajol',
                'published_on' => '2022-11-18',
                'link_url' => 'https://gianjyoti.com/wp-content/uploads/2022/11/seminar.docx',
                'link_label' => 'Download brochure',
                'sort' => 1,
            ],
            [
                'slug' => 'seminar-leadership-2025',
                'title' => 'National Seminar on 19th April 2025 regarding “Preparing Students for Leadership and Social Responsibilities in Concern to Higher Education”',
                'category' => 'Seminar',
                'excerpt' => 'The college notice lists the national seminar on 19 April 2025 about preparing students for leadership and social responsibility in higher education.',
                'body' => "The college notice lists the national seminar held on 19 April 2025.\n\nThe seminar title is “Preparing Students for Leadership and Social Responsibilities in Concern to Higher Education”.",
                'image' => '/gallery/02.jpeg',
                'alt' => 'Grounds of the campus',
                'published_on' => '2025-04-19',
                'link_url' => null,
                'link_label' => null,
                'sort' => 2,
            ],
            [
                'slug' => 'csca-2017',
                'title' => 'C.S.C.A. formed on 1 September 2017 under Principal Vijayata Chaudhary',
                'category' => 'Campus',
                'excerpt' => 'C.S.C.A. was formed on 1 September 2017 under Principal Vijayata Chaudhary. Sh. Gopal Dass is the head of the student council.',
                'body' => "C.S.C.A. was formed on 1 September 2017 under Principal Vijayata Chaudhary.\n\nSh. Gopal Dass is the head of the student council.",
                'image' => '/gallery/10.jpg',
                'alt' => 'Poster work in the library',
                'published_on' => '2017-09-01',
                'link_url' => '/community#csca',
                'link_label' => 'Open C.S.C.A.',
                'sort' => 3,
            ],
        ];

        foreach ($posts as $post) {
            DB::table('blog_posts')->insert([
                ...$post,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('blog_posts');
    }
};
