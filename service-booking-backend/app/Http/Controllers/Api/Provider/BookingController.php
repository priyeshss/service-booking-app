<?php

namespace App\Http\Controllers\Api\Provider;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Booking;

class BookingController extends Controller
{
    // Provider sees own bookings (already done)
    public function index(Request $request)
{
    return Booking::where('provider_id', $request->user()->provider->id)
        ->with([
            'customer:id,name',
            'service:id,name'
        ])
        ->latest()
        ->paginate(10);
}


    // ✅ ACCEPT booking
    public function accept($id, Request $request)
    {
        $booking = Booking::where('id', $id)
            ->where('provider_id', $request->user()->provider->id)
            ->where('status', 'pending')
            ->firstOrFail();

        $booking->update([
            'status' => 'accepted'
        ]);

        return response()->json([
            'message' => 'Booking accepted successfully',
            'booking' => $booking
        ]);
    }

    // ❌ REJECT booking
    public function reject($id, Request $request)
    {
        $booking = Booking::where('id', $id)
            ->where('provider_id', $request->user()->provider->id)
            ->where('status', 'pending')
            ->firstOrFail();

        $booking->update([
            'status' => 'rejected'
        ]);

        return response()->json([
            'message' => 'Booking rejected successfully',
            'booking' => $booking
        ]);
    }

     public function complete(Request $request, Booking $booking)
    {
        // Ensure booking belongs to provider
        if ($booking->provider_id !== $request->user()->provider->id) {
            return response()->json([
                'message' => 'Unauthorized access'
            ], 403);
        }

        // Only accepted bookings can be completed
        if ($booking->status !== 'accepted') {
            return response()->json([
                'message' => 'Only accepted bookings can be completed'
            ], 422);
        }

        $booking->update([
            'status' => 'completed'
        ]);

        return response()->json([
            'message' => 'Booking marked as completed',
            'booking' => $booking
        ]);
    }

}
