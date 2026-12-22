<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Course;
use App\Models\Enquiry;
use App\Models\Facility;
use App\Models\GalleryItem;
use App\Models\Leader;
use App\Models\Review;
use App\Models\Teacher;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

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
            'gallery' => GalleryItem::query()->orderBy('sort')->orderBy('id')->get(),
            'videos' => Video::query()->orderBy('sort')->orderBy('id')->get(),
            'teachers' => Teacher::query()->orderBy('sort')->orderBy('id')->get(),
            'posts' => BlogPost::query()->orderBy('sort')->orderByDesc('published_on')->orderByDesc('id')->get(),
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
                'posts' => BlogPost::query()->count(),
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
            'qualification' => ['nullable', 'string', 'max:255'],
            'experience' => ['nullable', 'string', 'max:40'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
        ]);

        $teacher = Teacher::query()->create([
            'name' => $data['name'],
            'designation' => $data['designation'],
            'department' => $data['department'],
            'subject' => $data['subject'] ?? null,
            'qualification' => $data['qualification'] ?? null,
            'experience' => $data['experience'] ?? null,
            'photo' => $request->hasFile('photo')
                ? '/storage/'.$request->file('photo')->store('teachers', 'public')
                : null,
            'sort' => (int) Teacher::query()->max('sort') + 1,
        ]);

        return response()->json($teacher, 201);
    }

    public function updateGallery(Request $request, GalleryItem $gallery)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:140'],
            'category' => ['required', 'string', 'max:80'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
        ]);

        $gallery->title = $data['title'];
        $gallery->category = $data['category'];
        if ($request->hasFile('image')) {
            $this->deleteStored($gallery->image);
            $gallery->image = '/storage/'.$request->file('image')->store('gallery', 'public');
        }
        $gallery->save();

        return response()->json($gallery);
    }

    public function destroyGallery(GalleryItem $gallery)
    {
        $this->deleteStored($gallery->image);
        $gallery->delete();

        return response()->json(['message' => 'Photo deleted.']);
    }

    public function reorderGallery(Request $request)
    {
        $this->reorder(GalleryItem::class, $request);

        return response()->json(['message' => 'Photo order saved.']);
    }

    public function updateVideo(Request $request, Video $video)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:140'],
            'url' => ['nullable', 'url', 'max:500'],
            'video' => ['nullable', 'file', 'mimetypes:video/mp4,video/webm,video/quicktime', 'max:51200'],
        ]);

        $video->title = $data['title'];
        if ($request->hasFile('video')) {
            $this->deleteStored($video->src);
            $video->src = '/storage/'.$request->file('video')->store('videos', 'public');
        } elseif (! empty($data['url'])) {
            $this->deleteStored($video->src);
            $video->src = $data['url'];
        }
        $video->save();

        return response()->json($video);
    }

    public function destroyVideo(Video $video)
    {
        $this->deleteStored($video->src);
        $video->delete();

        return response()->json(['message' => 'Video deleted.']);
    }

    public function reorderVideos(Request $request)
    {
        $this->reorder(Video::class, $request);

        return response()->json(['message' => 'Video order saved.']);
    }

    public function storePost(Request $request)
    {
        $data = $this->postData($request, true);
        $post = BlogPost::query()->create([
            ...$data,
            'slug' => $this->uniqueSlug($data['title']),
            'image' => '/storage/'.$request->file('image')->store('blog', 'public'),
            'banner_image' => '/storage/'.$request->file('banner_image')->store('blog', 'public'),
            'sort' => BlogPost::query()->min('sort') === null ? 1 : ((int) BlogPost::query()->min('sort') - 1),
        ]);

        return response()->json($post, 201);
    }

    public function updatePost(Request $request, BlogPost $blogPost)
    {
        $data = $this->postData($request, false);
        $blogPost->fill($data);
        if ($request->hasFile('image')) {
            $this->deleteStored($blogPost->image);
            $blogPost->image = '/storage/'.$request->file('image')->store('blog', 'public');
        }
        if ($request->hasFile('banner_image')) {
            $this->deleteStored($blogPost->banner_image);
            $blogPost->banner_image = '/storage/'.$request->file('banner_image')->store('blog', 'public');
        }
        $blogPost->save();

        return response()->json($blogPost);
    }

    public function destroyPost(BlogPost $blogPost)
    {
        $this->deleteStored($blogPost->image);
        $this->deleteStored($blogPost->banner_image);
        $blogPost->delete();

        return response()->json(['message' => 'Post deleted.']);
    }

    public function reorderPosts(Request $request)
    {
        $this->reorder(BlogPost::class, $request);

        return response()->json(['message' => 'Post order saved.']);
    }

    public function updateTeacher(Request $request, Teacher $teacher)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'designation' => ['required', 'string', 'max:120'],
            'department' => ['required', 'in:bba,bca,bed,jbt,teaching,office'],
            'subject' => ['nullable', 'string', 'max:120'],
            'qualification' => ['nullable', 'string', 'max:255'],
            'experience' => ['nullable', 'string', 'max:40'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
        ]);

        $teacher->fill([
            'name' => $data['name'],
            'designation' => $data['designation'],
            'department' => $data['department'],
            'subject' => $data['subject'] ?? null,
            'qualification' => $data['qualification'] ?? null,
            'experience' => $data['experience'] ?? null,
        ]);
        if ($request->hasFile('photo')) {
            $this->deleteStored($teacher->photo);
            $teacher->photo = '/storage/'.$request->file('photo')->store('teachers', 'public');
        }
        $teacher->save();

        return response()->json($teacher);
    }

    public function destroyTeacher(Teacher $teacher)
    {
        $this->deleteStored($teacher->photo);
        $teacher->delete();

        return response()->json(['message' => 'Teacher deleted.']);
    }

    public function reorderTeachers(Request $request)
    {
        $this->reorder(Teacher::class, $request);

        return response()->json(['message' => 'Teacher order saved.']);
    }

    private function postData(Request $request, bool $imageRequired): array
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:220'],
            'category' => ['required', 'string', 'max:80'],
            'excerpt' => ['required', 'string', 'max:400'],
            'body' => ['required', 'string', 'max:8000'],
            'alt' => ['nullable', 'string', 'max:160'],
            'banner_alt' => ['nullable', 'string', 'max:160'],
            'published_on' => ['required', 'date'],
            'link_url' => ['nullable', 'string', 'max:500'],
            'link_label' => ['nullable', 'string', 'max:80'],
            'image' => [$imageRequired ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
            'banner_image' => [$imageRequired ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:8192'],
        ]);

        unset($data['image'], $data['banner_image']);
        $data['alt'] = $data['alt'] ?? '';
        $data['banner_alt'] = $data['banner_alt'] ?? '';
        $data['link_url'] = $data['link_url'] ?: null;
        $data['link_label'] = $data['link_label'] ?: null;

        if ($data['link_url'] && ! preg_match('#^(https?://|/)#i', $data['link_url'])) {
            abort(response()->json(['message' => 'Use a full https link or a site path starting with /.'], 422));
        }

        return $data;
    }

    private function uniqueSlug(string $title): string
    {
        $base = str($title)->slug()->limit(80, '')->toString() ?: 'post';
        $slug = $base;
        $step = 2;
        while (BlogPost::query()->where('slug', $slug)->exists()) {
            $slug = $base.'-'.$step;
            $step += 1;
        }

        return $slug;
    }

    private function reorder(string $model, Request $request): void
    {
        $data = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer'],
        ]);

        foreach (array_values($data['ids']) as $index => $id) {
            $model::query()->where('id', $id)->update(['sort' => $index + 1]);
        }
    }

    private function deleteStored(?string $path): void
    {
        if (! is_string($path) || ! str_starts_with($path, '/storage/')) {
            return;
        }

        Storage::disk('public')->delete(substr($path, strlen('/storage/')));
    }
}
