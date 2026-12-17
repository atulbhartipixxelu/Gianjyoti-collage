<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name' => 'Gian Jyoti Institute of Bachelor Education',
        'api' => url('/api/site'),
        'frontend' => 'http://localhost:5173',
    ]);
});
