<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    protected $fillable = [
        'slug', 'code', 'name', 'duration', 'seats', 'summary', 'overview',
        'eligibility', 'age_limit', 'careers', 'syllabus_url', 'highlights',
        'syllabus', 'fees', 'sort',
    ];

    protected function casts(): array
    {
        return [
            'highlights' => 'array',
            'syllabus' => 'array',
            'fees' => 'array',
        ];
    }
}
