<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        $user = $request->user();

        // 1️⃣ Check user is authenticated (extra safety)
        if (!$user) {
            return response()->json(['message' => 'Unauthenticated'], 401);
        }

        // 2️⃣ Check user role is allowed
        if (!in_array($user->role, $roles)) {
            return response()->json(['message' => 'Unauthorized access'], 403);
        }

        // 3️⃣ Allow request to continue
        return $next($request);
    }
}
