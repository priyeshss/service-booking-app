<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Service;
use App\Models\Booking;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'service_id'   => 'required|exists:services,id',
            'booking_date' => 'required|date|after_or_equal:today',
            'booking_time' => 'nullable',
            'notes'        => 'nullable|string',
        ]);

        $service = Service::with('provider')
            ->where('is_active', true)
            ->findOrFail($request->service_id);

        // Ensure provider is approved
        if ($service->provider->status !== 'approved') {
            return response()->json([
                'message' => 'Provider not available'
            ], 403);
        }

        $booking = Booking::create([
            'customer_id'  => $request->user()->id,
            'provider_id'  => $service->provider_id,
            'service_id'   => $service->id,
            'booking_date' => $request->booking_date,
            'booking_time' => $request->booking_time,
            'notes'        => $request->notes,
        ]);

        return response()->json([
            'message' => 'Booking created successfully',
            'booking' => $booking
        ], 201);
    }
}
