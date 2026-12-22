<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BlogPost extends Model
{
    protected $fillable = [
        'slug',
        'title',
        'category',
        'excerpt',
        'body',
        'image',
        'alt',
        'banner_image',
        'banner_alt',
        'published_on',
        'link_url',
        'link_label',
        'sort',
    ];

    protected function casts(): array
    {
        return [
            'published_on' => 'date:Y-m-d',
        ];
    }
}
