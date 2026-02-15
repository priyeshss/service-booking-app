<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Provider;

class ProviderController extends Controller
{
    public function apply(Request $request)
    {
        $user = $request->user();

        // 🔒 Already provider check
        if ($user->provider) {
            return response()->json([
                'message' => 'You have already applied or are a provider'
            ], 400);
        }

        // ✅ Validate input
        $request->validate([
            'company_name' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
        ]);

        // 📝 Create provider request
        Provider::create([
            'user_id' => $user->id,
            'company_name' => $request->company_name,
            'phone' => $request->phone,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Provider application submitted successfully'
        ], 201);
    }


}
