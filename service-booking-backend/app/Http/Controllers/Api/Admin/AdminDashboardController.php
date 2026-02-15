<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Provider;
use App\Models\Booking;

class AdminDashboardController extends Controller
{
    public function stats()
    {
        return response()->json([
            'total_users'       => User::count(),
            // 'total_providers'   => Provider::count(),
            'total_providers' => Provider::where('status', 'approved')->count(),
            'pending_providers' => Provider::where('status', 'pending')->count(),
            'total_bookings'    => Booking::count(),
        ]);
    }

    public function approved()
{
    $providers = Provider::with('user')
        ->where('status', true)
        ->get();

    return response()->json($providers);
}

}
