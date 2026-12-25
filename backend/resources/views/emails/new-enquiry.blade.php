<h2>New Gian Jyoti enquiry</h2>
<p><strong>Type:</strong> {{ $enquiry->type }}</p>
<p><strong>Name:</strong> {{ $enquiry->name }}</p>
<p><strong>Email:</strong> {{ $enquiry->email }}</p>
<p><strong>Phone:</strong> {{ $enquiry->phone }}</p>
<p><strong>Course:</strong> {{ $enquiry->course ?: '—' }}</p>
<p><strong>Message:</strong></p>
<p>{!! nl2br(e($enquiry->message)) !!}</p>
<p><small>Submitted: {{ $enquiry->created_at }}</small></p>
