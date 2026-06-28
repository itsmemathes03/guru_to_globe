<?php

declare(strict_types=1);

namespace App\Modules\Community;

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;
use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

class AnnouncementController
{
    public function list(Request $request, Response $response): Response
    {
        $announcements = DB::table('announcements')
            ->selectRaw('
                announcements.*,
                u.full_name as published_by_name,
                 u.profile_photo as published_by_photo
            ')
            ->leftJoin('users as u', 'u.id', '=', 'announcements.published_by')
            ->orderBy('announcements.published_at', 'desc')
            ->get();

        return ResponseHelpers::success($response, $announcements);
    }

    public function create(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $body = $request->getParsedBody();

        $title = trim($body['title'] ?? '');
        $content = trim($body['body'] ?? '');
        $audience = trim($body['audience'] ?? 'all');
        $priority = trim($body['priority'] ?? 'normal');

        if ($title === '' || $content === '') {
            return ResponseHelpers::error($response, 'Title and body are required');
        }

        $validAudiences = ['all', 'group', 'role'];
        if (!in_array($audience, $validAudiences)) {
            return ResponseHelpers::error($response, 'Invalid audience. Must be all, group, or role');
        }

        $validPriorities = ['low', 'normal', 'high'];
        if (!in_array($priority, $validPriorities)) {
            return ResponseHelpers::error($response, 'Invalid priority. Must be low, normal, or high');
        }

        $now = date('Y-m-d H:i:s');

        $announcementId = DB::table('announcements')->insertGetId([
            'title' => $title,
            'body' => $content,
            'audience' => $audience,
            'priority' => $priority,
            'published_by' => $userId,
            'published_at' => $now,
        ]);

        $announcement = DB::table('announcements')
            ->selectRaw('
                announcements.*,
                u.full_name as published_by_name,
                 u.profile_photo as published_by_photo
            ')
            ->leftJoin('users as u', 'u.id', '=', 'announcements.published_by')
            ->where('announcements.id', $announcementId)
            ->first();

        return ResponseHelpers::success($response, $announcement, 'Announcement created successfully');
    }
}
