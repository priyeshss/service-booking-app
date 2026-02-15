<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Provider;
use Illuminate\Http\Request;

class ProviderApprovalController extends Controller
{
    // 🔍 View pending providers
    public function pending()
    {
        return response()->json(
            Provider::where('status', 'pending')->with('user')->get()
        );
    }

    // ✅ Approve provider
    public function approve($id)
    {
        $provider = Provider::findOrFail($id);

        if ($provider->status === 'approved') {
            return response()->json([
                'message' => 'Provider already approved'
            ], 400);
        }

        // Update provider status
        $provider->update(['status' => 'approved']);

        // Update user role
        $provider->user->update(['role' => 'provider']);

        return response()->json([
            'message' => 'Provider approved successfully'
        ]);
    }
}
