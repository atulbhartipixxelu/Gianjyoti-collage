<?php

use App\Http\Controllers\Api\EnquiryController;
use App\Http\Controllers\Api\OfficeController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\SiteController;
use Illuminate\Support\Facades\Route;

Route::get('/site', [SiteController::class, 'index']);
Route::get('/pages/{key}', [SiteController::class, 'page']);
Route::get('/courses', [SiteController::class, 'courses']);
Route::get('/courses/{slug}', [SiteController::class, 'course']);
Route::get('/gallery', [SiteController::class, 'gallery']);
Route::get('/videos', [SiteController::class, 'videos']);
Route::get('/reviews', [SiteController::class, 'reviews']);
Route::get('/teachers', [SiteController::class, 'teachers']);
Route::get('/blog', [SiteController::class, 'blog']);
Route::get('/blog/{slug}', [SiteController::class, 'blogPost']);

Route::post('/enquiries', [EnquiryController::class, 'store'])->middleware('throttle:12,1');
Route::post('/reviews', [ReviewController::class, 'store'])->middleware('throttle:8,1');

Route::middleware('office')->prefix('office')->group(function () {
    Route::get('/summary', [OfficeController::class, 'summary']);
    Route::get('/enquiries', [OfficeController::class, 'enquiries']);
    Route::post('/enquiries', [OfficeController::class, 'storeEnquiry']);
    Route::get('/reviews', [OfficeController::class, 'reviews']);
    Route::post('/reviews', [OfficeController::class, 'storeReview']);
    Route::post('/gallery', [OfficeController::class, 'storeGallery']);
    Route::post('/gallery/reorder', [OfficeController::class, 'reorderGallery']);
    Route::post('/gallery/{gallery}', [OfficeController::class, 'updateGallery']);
    Route::delete('/gallery/{gallery}', [OfficeController::class, 'destroyGallery']);
    Route::post('/videos', [OfficeController::class, 'storeVideo']);
    Route::post('/videos/reorder', [OfficeController::class, 'reorderVideos']);
    Route::post('/videos/{video}', [OfficeController::class, 'updateVideo']);
    Route::delete('/videos/{video}', [OfficeController::class, 'destroyVideo']);
    Route::post('/posts', [OfficeController::class, 'storePost']);
    Route::post('/posts/reorder', [OfficeController::class, 'reorderPosts']);
    Route::post('/posts/{blogPost}', [OfficeController::class, 'updatePost']);
    Route::delete('/posts/{blogPost}', [OfficeController::class, 'destroyPost']);
    Route::post('/teachers', [OfficeController::class, 'storeTeacher']);
    Route::post('/teachers/reorder', [OfficeController::class, 'reorderTeachers']);
    Route::post('/teachers/{teacher}', [OfficeController::class, 'updateTeacher']);
    Route::delete('/teachers/{teacher}', [OfficeController::class, 'destroyTeacher']);
    Route::post('/reviews/{review}/approve', [OfficeController::class, 'approve']);
    Route::post('/reviews/{review}/hide', [OfficeController::class, 'hide']);
});
