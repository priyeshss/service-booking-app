<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Booking;

class BookingController extends Controller
{
    public function index(Request $request)
    {
        return Booking::where('customer_id', $request->user()->id)
            ->with(['service', 'provider.user'])
            ->latest()
            ->paginate(10);
    }

    public function statusList(Request $request)
{
    $bookings = Booking::where('customer_id', $request->user()->id)
        ->with([
            'service:id,name',
            'provider.user:id,name'
        ])
        ->latest()
        ->paginate(10);

    return response()->json([
        'data' => $bookings->getCollection()->transform(function ($booking) {
            return [
                'booking_id'   => $booking->id,
                'service'      => $booking->service?->name,
                'provider'     => $booking->provider?->user?->name,
                'date'         => $booking->booking_date,
                'time'         => $booking->booking_time,
                'status'       => $booking->status,
                'status_label' => ucfirst($booking->status),
                'can_cancel'   => $booking->status === 'pending',
            ];
        }),
        'meta' => [
            'current_page' => $bookings->currentPage(),
            'last_page'    => $bookings->lastPage(),
            'total'        => $bookings->total(),
        ]
    ]);
}

public function cancel($id, Request $request)
{
    $booking = Booking::where('id', $id)
        ->where('customer_id', $request->user()->id)
        ->first();

    if (!$booking) {
        return response()->json([
            'message' => 'Booking not found'
        ], 404);
    }

    if ($booking->status !== 'pending') {
        return response()->json([
            'message' => 'Only pending bookings can be cancelled'
        ], 422);
    }

    $booking->update([
        'status' => 'cancelled'
    ]);

    return response()->json([
        'message' => 'Booking cancelled successfully',
        'booking_id' => $booking->id,
        'status' => $booking->status
    ]);
}


}

