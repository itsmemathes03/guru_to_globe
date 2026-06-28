<?php

declare(strict_types=1);

namespace App\Modules\Recognition;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class LeaderboardController
{
    public function list(Request $request, Response $response): Response
    {
        $items = DB::table('users')
            ->leftJoin('points_ledger', 'users.id', '=', 'points_ledger.user_id')
            ->select(
                'users.id',
                'users.full_name',
                DB::raw('COALESCE(SUM(points_ledger.points), 0) as points'),
                DB::raw('(SELECT COUNT(*) FROM user_badges WHERE user_badges.user_id = users.id) as badge_count')
            )
            ->groupBy('users.id', 'users.full_name')
            ->orderBy('points', 'desc')
            ->limit(20)
            ->get();

        $rank = 1;
        foreach ($items as $item) {
            $item->rank = $rank++;
        }

        return ResponseHelpers::success($response, $items);
    }
}
