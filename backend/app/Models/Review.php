<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'name', 'email', 'course', 'academic_year', 'title', 'body', 'rating', 'status',
    ];

    protected $hidden = ['email'];
}
