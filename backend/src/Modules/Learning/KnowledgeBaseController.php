<?php

declare(strict_types=1);

namespace App\Modules\Learning;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class KnowledgeBaseController
{
    public function list(Request $request, Response $response): Response
    {
        $params = $request->getQueryParams();
        $page = max(1, (int)($params['page'] ?? 1));
        $perPage = min(50, max(1, (int)($params['perPage'] ?? 20)));

        $query = DB::table('kb_articles');

        if (!empty($params['search'])) {
            $s = '%' . $params['search'] . '%';
            $query->where(function ($q) use ($s) {
                $q->where('title', 'LIKE', $s)
                  ->orWhere('tags', 'LIKE', $s);
            });
        }

        if (!empty($params['category'])) {
            $query->where('category', $params['category']);
        }

        $total = $query->count();
        $items = $query->orderBy('created_at', 'desc')
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        return ResponseHelpers::paginated($response, $items->toArray(), $total, $page, $perPage);
    }
}
