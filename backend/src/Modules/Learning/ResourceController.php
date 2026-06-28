<?php

declare(strict_types=1);

namespace App\Modules\Learning;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;
use Ramsey\Uuid\Uuid;

class ResourceController
{
    public function list(Request $request, Response $response): Response
    {
        $params = $request->getQueryParams();
        $page = max(1, (int)($params['page'] ?? 1));
        $perPage = min(50, max(1, (int)($params['perPage'] ?? 20)));

        $query = DB::table('resources')
            ->leftJoin('users', 'resources.owner_id', '=', 'users.id')
            ->select('resources.*', 'users.full_name as owner_name');

        if (!empty($params['search'])) {
            $s = '%' . $params['search'] . '%';
            $query->where(function ($q) use ($s) {
                $q->where('resources.title', 'LIKE', $s)
                  ->orWhere('resources.tags', 'LIKE', $s);
            });
        }

        if (!empty($params['subject'])) {
            $query->where('resources.subject', $params['subject']);
        }

        if (!empty($params['type'])) {
            $query->where('resources.type', $params['type']);
        }

        $total = $query->count();
        $items = $query->orderBy('resources.created_at', 'desc')
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        return ResponseHelpers::paginated($response, $items->toArray(), $total, $page, $perPage);
    }

    public function create(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $data = $request->getParsedBody();

        $id = DB::table('resources')->insertGetId([
            'uuid' => Uuid::uuid4()->toString(),
            'title' => $data['title'],
            'description' => $data['description'] ?? '',
            'file_url' => $data['file_url'] ?? '',
            'type' => $data['type'] ?? '',
            'subject' => $data['subject'] ?? '',
            'grade_level' => $data['grade_level'] ?? '',
            'tags' => is_array($data['tags'] ?? null) ? json_encode($data['tags']) : ($data['tags'] ?? '[]'),
            'downloads_count' => 0,
            'owner_id' => $userId,
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $resource = DB::table('resources')->find($id);

        return ResponseHelpers::success($response, $resource, 'Resource created');
    }

    public function download(Request $request, Response $response, array $args): Response
    {
        $id = $args['id'];

        $resource = DB::table('resources')->find($id);
        if (!$resource) {
            return ResponseHelpers::error($response, 'Resource not found', 404);
        }

        DB::table('resources')->where('id', $id)->increment('downloads_count');

        $resource->downloads_count++;

        return ResponseHelpers::success($response, $resource);
    }
}
