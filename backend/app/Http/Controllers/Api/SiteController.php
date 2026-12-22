<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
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
            'gallery' => GalleryItem::query()->orderBy('sort')->orderBy('id')->get(),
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
        return GalleryItem::query()->orderBy('sort')->orderBy('id')->get();
    }

    public function videos()
    {
        return Video::query()->orderBy('sort')->orderBy('id')->get();
    }

    public function reviews()
    {
        return Review::query()->where('status', 'approved')->latest()->get();
    }

    public function teachers()
    {
        return Teacher::query()
            ->whereNotIn('name', ['df', 'ds'])
            ->where(function ($query) {
                $query->where('name', '!=', 's')->orWhere('designation', '!=', 'ss');
            })
            ->orderBy('sort')
            ->orderBy('id')
            ->get();
    }

    public function blog()
    {
        return BlogPost::query()->orderBy('sort')->orderByDesc('published_on')->orderByDesc('id')->get();
    }

    public function blogPost(string $slug)
    {
        $post = BlogPost::query()->where('slug', $slug)->first();
        if (! $post) {
            return response()->json(['message' => 'Post not found.'], 404);
        }
        $more = BlogPost::query()
            ->where('id', '!=', $post->id)
            ->orderBy('sort')
            ->orderByDesc('published_on')
            ->orderByDesc('id')
            ->take(3)
            ->get();

        return response()->json([
            'post' => $post,
            'more' => $more,
        ]);
    }

    private function payload(string $key): array
    {
        return Content::query()->where('key', $key)->firstOrFail()->payload;
    }
}
