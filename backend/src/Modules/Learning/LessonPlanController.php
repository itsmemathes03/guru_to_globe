<?php

declare(strict_types=1);

namespace App\Modules\Learning;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;
use Ramsey\Uuid\Uuid;

class LessonPlanController
{
    public function list(Request $request, Response $response): Response
    {
        $params = $request->getQueryParams();
        $page = max(1, (int)($params['page'] ?? 1));
        $perPage = min(50, max(1, (int)($params['perPage'] ?? 20)));

        $query = DB::table('lesson_plans')
            ->leftJoin('users', 'lesson_plans.owner_id', '=', 'users.id')
            ->select('lesson_plans.*', 'users.full_name as owner_name');

        $total = $query->count();
        $items = $query->orderBy('lesson_plans.created_at', 'desc')
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        return ResponseHelpers::paginated($response, $items->toArray(), $total, $page, $perPage);
    }

    public function create(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $data = $request->getParsedBody();

        $id = DB::table('lesson_plans')->insertGetId([
            'uuid' => Uuid::uuid4()->toString(),
            'title' => $data['title'],
            'subject' => $data['subject'] ?? '',
            'grade_level' => $data['grade_level'] ?? '',
            'curriculum_mappings' => is_array($data['curriculum_mappings'] ?? null)
                ? json_encode($data['curriculum_mappings'])
                : ($data['curriculum_mappings'] ?? '[]'),
            'body' => $data['body'] ?? '',
            'owner_id' => $userId,
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $plan = DB::table('lesson_plans')->find($id);

        return ResponseHelpers::success($response, $plan, 'Lesson plan created');
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $userId = $request->getAttribute('userId');
        $id = $args['id'];

        $plan = DB::table('lesson_plans')->find($id);
        if (!$plan) {
            return ResponseHelpers::error($response, 'Lesson plan not found', 404);
        }

        if ((int)$plan->owner_id !== (int)$userId) {
            return ResponseHelpers::error($response, 'Forbidden: you are not the owner', 403);
        }

        $data = $request->getParsedBody();

        $update = [];
        foreach (['title', 'subject', 'grade_level', 'body'] as $field) {
            if (isset($data[$field])) {
                $update[$field] = $data[$field];
            }
        }

        if (isset($data['curriculum_mappings'])) {
            $update['curriculum_mappings'] = is_array($data['curriculum_mappings'])
                ? json_encode($data['curriculum_mappings'])
                : $data['curriculum_mappings'];
        }

        $update['updated_at'] = date('Y-m-d H:i:s');

        DB::table('lesson_plans')->where('id', $id)->update($update);

        $plan = DB::table('lesson_plans')->find($id);

        return ResponseHelpers::success($response, $plan, 'Lesson plan updated');
    }
}
