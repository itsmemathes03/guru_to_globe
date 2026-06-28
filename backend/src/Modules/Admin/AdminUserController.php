<?php

declare(strict_types=1);

namespace App\Modules\Admin;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class AdminUserController
{
    public function list(Request $request, Response $response): Response
    {
        $params = $request->getQueryParams();
        $page = max(1, (int)($params['page'] ?? 1));
        $perPage = min(50, max(1, (int)($params['perPage'] ?? 20)));

        $query = DB::table('users')
            ->select('id', 'full_name', 'email', 'role', 'status', 'created_at as joined_at', 'updated_at as last_login');

        if (!empty($params['search'])) {
            $s = '%' . $params['search'] . '%';
            $query->where(function ($q) use ($s) {
                $q->where('full_name', 'LIKE', $s)
                  ->orWhere('email', 'LIKE', $s);
            });
        }

        $total = $query->count();
        $items = $query->orderBy('created_at', 'desc')
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        return ResponseHelpers::paginated($response, $items->toArray(), $total, $page, $perPage);
    }

    public function update(Request $request, Response $response, array $args): Response
    {
        $id = $args['id'];
        $data = $request->getParsedBody();

        $user = DB::table('users')->find($id);
        if (!$user) {
            return ResponseHelpers::error($response, 'User not found', 404);
        }

        $update = [];
        if (isset($data['role'])) {
            $update['role'] = $data['role'];
        }
        if (isset($data['status'])) {
            $update['status'] = $data['status'];
        }

        if (empty($update)) {
            return ResponseHelpers::error($response, 'No valid fields to update', 400);
        }

        DB::table('users')->where('id', $id)->update($update);

        $user = DB::table('users')->find($id);

        return ResponseHelpers::success($response, $user, 'User updated');
    }
}
