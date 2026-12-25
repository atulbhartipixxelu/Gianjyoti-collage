<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\NewEnquiry;
use App\Models\Enquiry;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Throwable;

class EnquiryController extends Controller
{
    public function store(Request $request)
    {
        if ($request->filled('website')) {
            return response()->json(['message' => 'Thank you. The college office will read your message.']);
        }

        $notice = $request->input('type') === 'notice';

        $data = $request->validate([
            'type' => ['required', 'in:contact,admission,visit,notice'],
            'name' => [$notice ? 'nullable' : 'required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:160'],
            'phone' => [$notice ? 'nullable' : 'required', 'string', 'max:20'],
            'course' => ['nullable', 'string', 'max:80'],
            'message' => [$notice ? 'nullable' : 'required', 'string', 'max:2000'],
        ]);

        if ($notice) {
            $data['name'] = filled($data['name'] ?? null) ? $data['name'] : 'Notice request';
            $data['phone'] = filled($data['phone'] ?? null) ? $data['phone'] : '—';
            $data['message'] = filled($data['message'] ?? null) ? $data['message'] : 'Please send college notices to this email address.';
        }

        $enquiry = Enquiry::query()->create($data);

        try {
            $recipient = (string) config('mail.to.address', 'info@gianjyoti.com');
            if ($recipient !== '') {
                Mail::to($recipient)->send(new NewEnquiry($enquiry));
            }
        } catch (Throwable $exception) {
            report($exception);
        }

        return response()->json([
            'message' => $notice
                ? 'Thank you. The office will use this address for college notices.'
                : 'Thank you. Your message is with the Gian Jyoti office.',
        ], 201);
    }
}
