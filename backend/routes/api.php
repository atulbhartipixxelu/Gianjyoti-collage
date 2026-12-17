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

Route::post('/enquiries', [EnquiryController::class, 'store'])->middleware('throttle:12,1');
Route::post('/reviews', [ReviewController::class, 'store'])->middleware('throttle:8,1');

Route::middleware('office')->prefix('office')->group(function () {
    Route::get('/summary', [OfficeController::class, 'summary']);
    Route::get('/enquiries', [OfficeController::class, 'enquiries']);
    Route::post('/enquiries', [OfficeController::class, 'storeEnquiry']);
    Route::get('/reviews', [OfficeController::class, 'reviews']);
    Route::post('/reviews', [OfficeController::class, 'storeReview']);
    Route::post('/gallery', [OfficeController::class, 'storeGallery']);
    Route::post('/videos', [OfficeController::class, 'storeVideo']);
    Route::post('/teachers', [OfficeController::class, 'storeTeacher']);
    Route::post('/reviews/{review}/approve', [OfficeController::class, 'approve']);
    Route::post('/reviews/{review}/hide', [OfficeController::class, 'hide']);
});
