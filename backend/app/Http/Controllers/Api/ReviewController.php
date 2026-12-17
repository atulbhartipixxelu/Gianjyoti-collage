<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        if ($request->filled('website')) {
            return response()->json(['message' => 'Thank you. Your review will be read before it is published.']);
        }

        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'course' => ['required', 'string', 'max:80'],
            'academic_year' => ['required', 'string', 'max:20'],
            'title' => ['required', 'string', 'max:140'],
            'body' => ['required', 'string', 'max:2000'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
        ]);

        $data['status'] = 'pending';
        Review::query()->create($data);

        return response()->json([
            'message' => 'Thank you. Your review will be published after the college checks it.',
        ], 201);
    }
}
