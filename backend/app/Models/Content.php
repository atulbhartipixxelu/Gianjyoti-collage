<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Content extends Model
{
    protected $fillable = ['key', 'payload'];

    protected function casts(): array
    {
        return ['payload' => 'array'];
    }
}
