<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class OfficeToken
{
    public function handle(Request $request, Closure $next): Response
    {
        $token = (string) config('services.office.token');
        $given = (string) $request->header('X-Office-Token', '');

        if ($token === '' || ! hash_equals($token, $given)) {
            return response()->json(['message' => 'Office access was refused.'], 401);
        }

        return $next($request);
    }
}
