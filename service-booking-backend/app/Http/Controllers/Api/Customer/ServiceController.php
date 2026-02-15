<?php

namespace App\Http\Controllers\Api\Customer;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Service;

class ServiceController extends Controller
{
    public function index(Request $request)
    {
        $services = Service::where('is_active', true)
            ->whereHas('provider', function ($q) {
                $q->where('status', 'approved');
            })
            ->with('provider:id,company_name')
            ->latest()
            ->paginate($request->get('per_page', 10));

        return response()->json($services);
    }
}
