<?php

declare(strict_types=1);

namespace App\Modules\Recognition;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class PointsController
{
    public function ledger(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');

        $params = $request->getQueryParams();
        $page = max(1, (int)($params['page'] ?? 1));
        $perPage = min(50, max(1, (int)($params['perPage'] ?? 20)));

        $query = DB::table('points_ledger')
            ->where('user_id', $userId);

        $total = $query->count();
        $items = $query->orderBy('created_at', 'desc')
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        return ResponseHelpers::paginated($response, $items->toArray(), $total, $page, $perPage);
    }

    public function total(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');

        $total = DB::table('points_ledger')
            ->where('user_id', $userId)
            ->sum('points');

        return ResponseHelpers::success($response, ['total' => (int)$total]);
    }
}
