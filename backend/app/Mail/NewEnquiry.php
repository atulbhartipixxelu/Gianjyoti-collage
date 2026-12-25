<?php

namespace App\Mail;

use App\Models\Enquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class NewEnquiry extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Enquiry $enquiry)
    {
    }

    public function build()
    {
        return $this
            ->subject("New {$this->enquiry->type} enquiry — {$this->enquiry->name}")
            ->replyTo($this->enquiry->email, $this->enquiry->name)
            ->view('emails.new-enquiry');
    }
}
