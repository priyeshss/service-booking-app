<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ServiceController as PublicServiceController;
use App\Http\Controllers\Api\Provider\ServiceController as ProviderServiceController;
use App\Http\Controllers\Api\Customer\ServiceController as CustomerServiceController;
use App\Http\Controllers\Api\ProviderController;
use App\Http\Controllers\Api\Admin\ProviderApprovalController;
use App\Http\Controllers\Api\Admin\AdminDashboardController;
use App\Http\Controllers\Api\BookingController as BookingCreateController;
use App\Http\Controllers\Api\Provider\BookingController as ProviderBookingController;
use App\Http\Controllers\Api\Customer\BookingController as CustomerBookingController;



/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Routes (Auth Required)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    Route::get('/me', fn (Request $request) => $request->user());

    Route::post('/logout', function (Request $request) {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully'
        ]);
    });

});

/*
|--------------------------------------------------------------------------
| Role Based Routes
|--------------------------------------------------------------------------
*/
Route::middleware(['auth:sanctum', 'role:admin'])->get('/admin', function () {
    return response()->json(['message' => 'Admin access only']);
});

/*
|---------------------------------
| Services (Role Based)
|---------------------------------
*/

// Admin + Customer → View services
Route::middleware(['auth:sanctum', 'role:admin,customer'])
    ->get('/services', [PublicServiceController::class, 'index']);


// Admin only → Create service
Route::middleware(['auth:sanctum', 'role:admin'])
    ->post('/services', [PublicServiceController::class, 'store']);

Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/admin/dashboard', [AdminDashboardController::class, 'stats']);
});
Route::get('/admin/providers/approved', [AdminProviderController::class, 'approved']);


Route::middleware(['auth:sanctum', 'role:admin'])
->prefix('admin')
->group(function () {
    // Route::post('/provider/apply', [ProviderApprovalController::class, 'apply']);
    Route::get('/providers/pending', [ProviderApprovalController::class, 'pending']);
    Route::post('/providers/{id}/approve', [ProviderApprovalController::class, 'approve']);
});

/*
|---------------------------------
| Provider
|---------------------------------
*/

// Route::middleware(['auth:sanctum', 'role:provider'])
//     ->prefix('provider')
//     ->group(function () {
//         Route::post('/services', [\App\Http\Controllers\Api\Provider\ServiceController::class, 'store']);
//         Route::get('/services', [\App\Http\Controllers\Api\Provider\ServiceController::class, 'index']);
//     });


Route::middleware(['auth:sanctum', 'role:provider'])
    ->prefix('provider')
    ->group(function () {
        Route::post('/services', [ProviderServiceController::class, 'store']);
        Route::get('/services', [ProviderServiceController::class, 'index']);
        Route::get('/bookings', [ProviderBookingController::class, 'index']);
        Route::post('/bookings/{id}/accept', [ProviderBookingController::class, 'accept']);
        Route::post('/bookings/{id}/reject', [ProviderBookingController::class, 'reject']);
    Route::post('/bookings/{booking}/complete', [ProviderBookingController::class, 'complete']);
    });

Route::middleware(['auth:sanctum', 'role:provider'])->group(function () {
    Route::put('/services/{id}', [ProviderServiceController::class, 'update']);
    Route::patch('/services/{id}/toggle', [ProviderServiceController::class, 'toggleStatus']);
    Route::delete('/services/{id}', [ProviderServiceController::class, 'destroy']);
});
    /*
|---------------------------------
| Customer
|---------------------------------
*/
Route::middleware(['auth:sanctum', 'role:customer'])
->post('/bookings', [BookingCreateController::class, 'store']);
Route::middleware(['auth:sanctum', 'role:customer'])
->get('/services', [CustomerServiceController::class, 'index']);
Route::middleware(['auth:sanctum', 'role:customer'])
    ->get('/my-bookings', [CustomerBookingController::class, 'index']);
Route::middleware(['auth:sanctum', 'role:customer'])
    ->get('/customer/bookings/status', [CustomerBookingController::class, 'statusList']);
Route::middleware(['auth:sanctum', 'role:customer'])
    ->post('/bookings/{id}/cancel', [CustomerBookingController::class, 'cancel']);
Route::middleware('auth:sanctum')->post('/provider/apply', [ProviderController::class, 'apply']);
