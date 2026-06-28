<?php

declare(strict_types=1);

namespace App\Modules\Admin;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class AdminController
{
    public function dashboard(Request $request, Response $response): Response
    {
        $stats = [
            'total_users' => DB::table('users')->count(),
            'total_resources' => DB::table('resources')->count(),
            'total_forums' => DB::table('forums')->count(),
            'total_events' => DB::table('events')->count(),
            'active_today' => DB::table('users')
                ->whereDate('updated_at', date('Y-m-d'))
                ->count(),
            'reported_content' => DB::table('audit_logs')
                ->where('action', 'report')
                ->count(),
        ];

        return ResponseHelpers::success($response, $stats);
    }
}
