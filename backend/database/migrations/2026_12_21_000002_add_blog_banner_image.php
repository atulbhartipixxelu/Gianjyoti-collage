<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('blog_posts', function (Blueprint $table) {
            $table->string('banner_image')->nullable()->after('image');
            $table->string('banner_alt')->nullable()->after('banner_image');
        });

        $banners = [
            'seminar-nep-2022' => '/banner/campus.jpg',
            'seminar-leadership-2025' => '/banner/class.jpg',
            'csca-2017' => '/banner/excellence.jpg',
        ];

        foreach ($banners as $slug => $banner) {
            DB::table('blog_posts')->where('slug', $slug)->update([
                'banner_image' => $banner,
                'banner_alt' => 'Banner photo',
            ]);
        }

        DB::table('blog_posts')
            ->whereNull('banner_image')
            ->update([
                'banner_image' => DB::raw('image'),
                'banner_alt' => DB::raw('alt'),
            ]);
    }

    public function down(): void
    {
        Schema::table('blog_posts', function (Blueprint $table) {
            $table->dropColumn(['banner_image', 'banner_alt']);
        });
    }
};
