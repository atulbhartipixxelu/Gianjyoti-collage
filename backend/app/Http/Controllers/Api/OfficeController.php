<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Enquiry;
use App\Models\Facility;
use App\Models\GalleryItem;
use App\Models\Leader;
use App\Models\Review;
use App\Models\Teacher;
use App\Models\Video;
use Illuminate\Http\Request;

class OfficeController extends Controller
{
    public function summary()
    {
        $enquiries = Enquiry::query()->latest()->get();
        $reviews = Review::query()->latest()->get()->makeVisible('email');
        $courses = Course::query()->orderBy('sort')->get(['id', 'slug', 'code', 'name', 'seats', 'duration']);
        $months = collect(range(5, 0))->map(function (int $ago) {
            $start = now()->startOfMonth()->subMonths($ago);
            $end = $start->copy()->endOfMonth();

            return [
                'label' => $start->format('M'),
                'count' => Enquiry::query()->whereBetween('created_at', [$start, $end])->count(),
            ];
        })->values();

        return response()->json([
            'enquiries' => $enquiries,
            'reviews' => $reviews,
            'courses' => $courses,
            'gallery' => GalleryItem::query()->orderBy('sort')->latest('id')->get(),
            'videos' => Video::query()->orderBy('sort')->latest('id')->get(),
            'teachers' => Teacher::query()->orderBy('sort')->orderBy('id')->get(),
            'months' => $months,
            'counts' => [
                'enquiries' => $enquiries->count(),
                'enquiries_month' => $enquiries->filter(fn ($row) => $row->created_at && $row->created_at->isSameMonth(now()))->count(),
                'reviews' => $reviews->count(),
                'approved' => $reviews->where('status', 'approved')->count(),
                'pending' => $reviews->where('status', 'pending')->count(),
                'hidden' => $reviews->where('status', 'hidden')->count(),
                'courses' => $courses->count(),
                'gallery' => GalleryItem::query()->count(),
                'videos' => Video::query()->count(),
                'teachers' => Teacher::query()->count(),
                'leaders' => Leader::query()->count(),
                'facilities' => Facility::query()->count(),
            ],
        ]);
    }

    public function enquiries()
    {
        return Enquiry::query()->latest()->get();
    }

    public function reviews()
    {
        return Review::query()->latest()->get()->makeVisible('email');
    }

    public function approve(Review $review)
    {
        $review->update(['status' => 'approved']);

        return response()->json(['message' => 'Review published.', 'review' => $review]);
    }

    public function hide(Review $review)
    {
        $review->update(['status' => 'hidden']);

        return response()->json(['message' => 'Review hidden.']);
    }

    public function storeEnquiry(Request $request)
    {
        $data = $request->validate([
            'type' => ['required', 'in:contact,admission,visit,notice'],
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'phone' => ['required', 'string', 'max:20'],
            'course' => ['nullable', 'string', 'max:80'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $enquiry = Enquiry::query()->create($data);

        return response()->json($enquiry, 201);
    }

    public function storeReview(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'course' => ['required', 'string', 'max:80'],
            'academic_year' => ['nullable', 'string', 'max:20'],
            'title' => ['required', 'string', 'max:140'],
            'body' => ['required', 'string', 'max:2000'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
        ]);

        $data['academic_year'] = $data['academic_year'] ?? '';
        $data['status'] = 'approved';
        $review = Review::query()->create($data);

        return response()->json($review->makeVisible('email'), 201);
    }

    public function storeGallery(Request $request)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:140'],
            'category' => ['required', 'string', 'max:80'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
        ]);

        $path = $request->file('image')->store('gallery', 'public');
        $item = GalleryItem::query()->create([
            'title' => $data['title'],
            'category' => $data['category'],
            'image' => '/storage/'.$path,
            'sort' => (int) GalleryItem::query()->max('sort') + 1,
        ]);

        return response()->json($item, 201);
    }

    public function storeVideo(Request $request)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:140'],
            'url' => ['nullable', 'url', 'max:500'],
            'video' => ['nullable', 'file', 'mimetypes:video/mp4,video/webm,video/quicktime', 'max:51200'],
        ]);

        if (! $request->hasFile('video') && empty($data['url'])) {
            return response()->json(['message' => 'Add a video file or a link.'], 422);
        }

        $src = $request->hasFile('video')
            ? '/storage/'.$request->file('video')->store('videos', 'public')
            : $data['url'];

        $video = Video::query()->create([
            'title' => $data['title'],
            'src' => $src,
            'sort' => (int) Video::query()->max('sort') + 1,
        ]);

        return response()->json($video, 201);
    }

    public function storeTeacher(Request $request)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'designation' => ['required', 'string', 'max:120'],
            'department' => ['required', 'in:bba,bca,bed,jbt,teaching,office'],
            'subject' => ['nullable', 'string', 'max:120'],
            'qualification' => ['nullable', 'string', 'max:160'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
        ]);

        $teacher = Teacher::query()->create([
            'name' => $data['name'],
            'designation' => $data['designation'],
            'department' => $data['department'],
            'subject' => $data['subject'] ?? null,
            'qualification' => $data['qualification'] ?? null,
            'photo' => $request->hasFile('photo')
                ? '/storage/'.$request->file('photo')->store('teachers', 'public')
                : null,
            'sort' => (int) Teacher::query()->max('sort') + 1,
        ]);

        return response()->json($teacher, 201);
    }
}
