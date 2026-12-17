<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Content;
use App\Models\Course;
use App\Models\Facility;
use App\Models\GalleryItem;
use App\Models\Leader;
use App\Models\Review;
use App\Models\Teacher;
use App\Models\Video;

class SiteController extends Controller
{
    public function index()
    {
        return response()->json([
            'college' => $this->payload('college'),
            'leaders' => Leader::query()->orderBy('sort')->get(),
            'facilities' => Facility::query()->orderBy('sort')->get(),
            'courses' => Course::query()->orderBy('sort')->get([
                'id', 'slug', 'code', 'name', 'duration', 'seats', 'summary', 'highlights', 'careers',
            ]),
            'gallery' => GalleryItem::query()->orderBy('sort')->get(),
            'reviews' => Review::query()->where('status', 'approved')->latest()->take(8)->get(),
        ]);
    }

    public function page(string $key)
    {
        abort_unless(in_array($key, ['admission', 'academics'], true), 404);

        return response()->json($this->payload($key));
    }

    public function courses()
    {
        return Course::query()->orderBy('sort')->get([
            'id', 'slug', 'code', 'name', 'duration', 'seats', 'summary', 'highlights', 'careers',
        ]);
    }

    public function course(string $slug)
    {
        return Course::query()->where('slug', $slug)->firstOrFail();
    }

    public function gallery()
    {
        return GalleryItem::query()->orderBy('sort')->get();
    }

    public function videos()
    {
        return Video::query()->orderBy('sort')->get();
    }

    public function reviews()
    {
        return Review::query()->where('status', 'approved')->latest()->get();
    }

    public function teachers()
    {
        return Teacher::query()->orderBy('sort')->orderBy('id')->get();
    }

    private function payload(string $key): array
    {
        return Content::query()->where('key', $key)->firstOrFail()->payload;
    }
}
