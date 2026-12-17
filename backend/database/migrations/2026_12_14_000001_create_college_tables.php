<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contents', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->json('payload');
            $table->timestamps();
        });

        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('code');
            $table->string('name');
            $table->string('duration');
            $table->string('seats')->nullable();
            $table->text('summary');
            $table->text('overview');
            $table->text('eligibility')->nullable();
            $table->text('age_limit')->nullable();
            $table->text('careers')->nullable();
            $table->string('syllabus_url')->nullable();
            $table->json('highlights')->nullable();
            $table->json('syllabus')->nullable();
            $table->json('fees')->nullable();
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        Schema::create('leaders', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('role');
            $table->string('designation');
            $table->text('message');
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        Schema::create('facilities', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        Schema::create('gallery_items', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category');
            $table->string('image');
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('course')->nullable();
            $table->string('academic_year')->nullable();
            $table->string('title');
            $table->text('body');
            $table->unsignedTinyInteger('rating');
            $table->string('status')->default('pending')->index();
            $table->timestamps();
        });

        Schema::create('enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('type');
            $table->string('name');
            $table->string('email');
            $table->string('phone');
            $table->string('course')->nullable();
            $table->text('message');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('enquiries');
        Schema::dropIfExists('reviews');
        Schema::dropIfExists('gallery_items');
        Schema::dropIfExists('facilities');
        Schema::dropIfExists('leaders');
        Schema::dropIfExists('courses');
        Schema::dropIfExists('contents');
    }
};
