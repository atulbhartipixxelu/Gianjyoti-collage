<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Teacher extends Model
{
    protected $fillable = [
        'name',
        'designation',
        'department',
        'subject',
        'qualification',
        'experience',
        'photo',
        'photo_focus',
        'sort',
    ];
}
