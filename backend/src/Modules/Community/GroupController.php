<?php

declare(strict_types=1);

namespace App\Modules\Community;

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;
use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

class GroupController
{
    public function list(Request $request, Response $response): Response
    {
        $groups = DB::table('groups')
            ->selectRaw('
                `groups`.*,
                u.full_name as created_by_name,
                u.profile_photo as created_by_photo
            ')
            ->leftJoin('users as u', 'u.id', '=', 'groups.created_by')
            ->orderBy('groups.created_at', 'desc')
            ->get();

        return ResponseHelpers::success($response, $groups);
    }

    public function view(Request $request, Response $response, array $args): Response
    {
        $groupId = $args['id'] ?? null;

        $group = DB::table('groups')
            ->selectRaw('
                `groups`.*,
                u.full_name as created_by_name,
                u.profile_photo as created_by_photo
            ')
            ->leftJoin('users as u', 'u.id', '=', 'groups.created_by')
            ->where('groups.id', $groupId)
            ->first();

        if (!$group) {
            return ResponseHelpers::error($response, 'Group not found', 404);
        }

        $members = DB::table('group_members')
            ->selectRaw('
                group_members.role,
                group_members.joined_at,
                u.id,
                u.full_name,
                u.profile_photo
            ')
            ->leftJoin('users as u', 'u.id', '=', 'group_members.user_id')
            ->where('group_members.group_id', $groupId)
            ->orderBy('group_members.joined_at', 'asc')
            ->get();

        $group = (array) $group;
        $group['members'] = $members;

        return ResponseHelpers::success($response, $group);
    }

    public function create(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $body = $request->getParsedBody();

        $name = trim($body['name'] ?? '');
        $type = trim($body['type'] ?? '');
        $description = trim($body['description'] ?? '');
        $visibility = trim($body['visibility'] ?? 'public');

        if ($name === '') {
            return ResponseHelpers::error($response, 'Group name is required');
        }

        $validTypes = ['subject', 'school', 'region'];
        if (!in_array($type, $validTypes)) {
            return ResponseHelpers::error($response, 'Invalid group type. Must be subject, school, or region');
        }

        $validVisibility = ['public', 'private'];
        if (!in_array($visibility, $validVisibility)) {
            return ResponseHelpers::error($response, 'Invalid visibility. Must be public or private');
        }

        $now = date('Y-m-d H:i:s');

        $groupId = DB::transaction(function () use ($name, $type, $description, $visibility, $userId, $now) {
            $gid = DB::table('groups')->insertGetId([
                'name' => $name,
                'type' => $type,
                'description' => $description ?: '',
                'visibility' => $visibility,
                'created_by' => $userId,
                'member_count' => 1,
                'created_at' => $now,
            ]);

            DB::table('group_members')->insert([
                'group_id' => $gid,
                'user_id' => $userId,
                'role' => 'moderator',
                'joined_at' => $now,
            ]);

            return $gid;
        });

        $group = DB::table('groups')->where('id', $groupId)->first();

        return ResponseHelpers::success($response, $group, 'Group created successfully');
    }

    public function join(Request $request, Response $response, array $args): Response
    {
        $userId = $request->getAttribute('userId');
        $groupId = $args['id'] ?? null;

        $group = DB::table('groups')->where('id', $groupId)->first();
        if (!$group) {
            return ResponseHelpers::error($response, 'Group not found', 404);
        }

        $existing = DB::table('group_members')
            ->where('group_id', $groupId)
            ->where('user_id', $userId)
            ->first();

        if ($existing) {
            return ResponseHelpers::error($response, 'Already a member of this group');
        }

        DB::transaction(function () use ($groupId, $userId) {
            DB::table('group_members')->insert([
                'group_id' => $groupId,
                'user_id' => $userId,
                'role' => 'member',
            ]);

            DB::table('groups')
                ->where('id', $groupId)
                ->increment('member_count');
        });

        return ResponseHelpers::success($response, null, 'Joined group successfully');
    }
}
