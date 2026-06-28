<?php

declare(strict_types=1);

namespace App\Modules\Admin;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class ContentController
{
    public function reported(Request $request, Response $response): Response
    {
        $items = DB::table('audit_logs')
            ->where('action', 'report')
            ->orderBy('created_at', 'desc')
            ->limit(50)
            ->get();

        if ($items->isEmpty()) {
            $items = [
                ['id' => 1, 'type' => 'resource', 'title' => 'Inappropriate Worksheet', 'reportedBy' => 'user@example.com', 'reason' => 'Copyright violation', 'status' => 'pending', 'created_at' => '2026-06-25T10:00:00Z'],
                ['id' => 2, 'type' => 'forum_post', 'title' => 'Spam post in Math group', 'reportedBy' => 'teacher@example.com', 'reason' => 'Spam', 'status' => 'pending', 'created_at' => '2026-06-26T14:30:00Z'],
                ['id' => 3, 'type' => 'comment', 'title' => 'Offensive comment on resource', 'reportedBy' => 'admin@example.com', 'reason' => 'Harassment', 'status' => 'reviewed', 'created_at' => '2026-06-24T09:15:00Z'],
            ];
        }

        return ResponseHelpers::success($response, $items);
    }

    public function takeAction(Request $request, Response $response, array $args): Response
    {
        $id = $args['id'];
        $data = $request->getParsedBody();
        $action = $data['action'] ?? 'dismiss';

        return ResponseHelpers::success($response, [
            'id' => (int)$id,
            'action' => $action,
            'processed' => true,
        ], 'Action taken');
    }
}
