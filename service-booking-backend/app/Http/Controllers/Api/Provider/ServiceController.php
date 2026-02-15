<?php

namespace App\Http\Controllers\Api\Provider;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Service;

class ServiceController extends Controller
{

public function index(Request $request)
{
    $provider = $request->user()->provider;

    $query = Service::where('provider_id', $provider->id);

    // Optional filter by active/inactive
    if ($request->has('status')) {
        if ($request->status === 'active') {
            $query->where('is_active', true);
        } elseif ($request->status === 'inactive') {
            $query->where('is_active', false);
        }
    }

    $services = $query->latest()->paginate(
        $request->get('per_page', 10)
    );

    return response()->json($services);
}

    // public function store(Request $request)
    // {
    //     $request->validate([
    //         'name' => 'required|string|max:255',
    //         'description' => 'nullable|string',
    //         'price' => 'required|numeric|min:0',
    //     ]);

    //     $service = Service::create([
    //         'provider_id' => $request->user()->provider->id,
    //         'name' => $request->name,
    //         'description' => $request->description,
    //         'price' => $request->price,
    //     ]);

    //     return response()->json([
    //         'message' => 'Service created successfully',
    //         'service' => $service
    //     ], 201);
    // }

    public function store(Request $request)
{
    $provider = auth()->user()->provider; // approved provider

    Service::create([
        'provider_id' => $provider->id,
        'name'        => $request->name,
        'description' => $request->description,
        'price'       => $request->price,
    ]);

    return response()->json(['message' => 'Service created']);
}

public function update(Request $request, $id)
{
    $provider = auth()->user()->provider;

    $service = Service::where('id', $id)
        ->where('provider_id', $provider->id)
        ->firstOrFail();

    $request->validate([
        'name'        => 'required|string|max:255',
        'description' => 'nullable|string',
        'price'       => 'required|numeric|min:0',
    ]);

    $service->update($request->only([
        'name',
        'description',
        'price'
    ]));

    return response()->json([
        'message' => 'Service updated successfully',
        'service' => $service
    ]);
}

// public function toggleStatus($id)
// {
//     $provider = auth()->user()->provider;

//     $service = Service::where('id', $id)
//         ->where('provider_id', $provider->id)
//         ->firstOrFail();

//     $service->is_active = ! $service->is_active;
//     $service->save();

//     return response()->json([
//         'message' => 'Service status updated',
//         'is_active' => $service->is_active
//     ]);
// }

public function toggleStatus($id, Request $request)
{
    $service = Service::where('id', $id)
        ->where('provider_id', $request->user()->provider->id)
        ->firstOrFail();

    $service->update([
        'is_active' => !$service->is_active
    ]);

    return response()->json([
        'message' => 'Service status updated',
        'data' => $service
    ]);
}


public function destroy($id)
{
    $provider = auth()->user()->provider;

//     $service = Service::where('id', $id)
//         ->where('provider_id', $provider->id)
//         ->firstOrFail();


// $service->is_active = false;
// $service->save();


$service = Service::where('id', $id)
        ->where('provider_id', $provider->id)
        ->firstOrFail();

    $service->delete(); // 👈 soft delete


    return response()->json([
        'message' => 'Service deleted successfully'
    ]);
}



}

