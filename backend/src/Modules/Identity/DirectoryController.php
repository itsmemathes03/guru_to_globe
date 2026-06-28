<?php

declare(strict_types=1);

namespace App\Modules\Identity;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;

class DirectoryController
{
    public function search(Request $request, Response $response): Response
    {
        $params = $request->getQueryParams();
        $query = trim($params['query'] ?? '');
        $subject = trim($params['subject'] ?? '');
        $country = trim($params['country'] ?? '');
        $page = max(1, (int)($params['page'] ?? 1));
        $perPage = max(1, min(100, (int)($params['perPage'] ?? 10)));

        $baseQuery = DB::table('users')
            ->leftJoin('professional_info', 'users.id', '=', 'professional_info.user_id')
            ->where('users.profile_visibility', 'published')
            ->where('users.status', 'active');

        if ($query !== '') {
            $baseQuery->where(function ($q) use ($query) {
                $q->where('users.full_name', 'LIKE', '%' . $query . '%')
                  ->orWhere('users.bio', 'LIKE', '%' . $query . '%')
                  ->orWhere('users.country', 'LIKE', '%' . $query . '%')
                  ->orWhere('users.city', 'LIKE', '%' . $query . '%');
            });
        }

        if ($country !== '') {
            $baseQuery->where('users.country', $country);
        }

        if ($subject !== '') {
            $baseQuery->where('professional_info.subjects_taught', 'LIKE', '%"' . $subject . '"%');
        }

        $totalQuery = clone $baseQuery;
        $total = $totalQuery->count(DB::raw('DISTINCT users.id'));

        $users = $baseQuery
            ->select(
                'users.id',
                'users.username',
                'users.full_name',
                'users.profile_photo',
                'users.country',
                'users.state',
                'users.city',
                'users.bio',
                'users.profile_visibility',
                'users.created_at as joined_at',
                'professional_info.designation',
                'professional_info.institution',
                'professional_info.subjects_taught',
                'professional_info.areas_of_expertise'
            )
            ->orderBy('users.full_name')
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        $items = $users->map(function ($row) {
            $subjects = null;
            if ($row->subjects_taught) {
                $decoded = json_decode($row->subjects_taught, true);
                $subjects = is_array($decoded) ? $decoded : null;
            }

            $expertise = null;
            if ($row->areas_of_expertise) {
                $decoded = json_decode($row->areas_of_expertise, true);
                $expertise = is_array($decoded) ? $decoded : null;
            }

            return [
                'id' => $row->id,
                'username' => $row->username,
                'full_name' => $row->full_name,
                'profile_photo_url' => $row->profile_photo,
                'country' => $row->country,
                'state' => $row->state,
                'city' => $row->city,
                'bio' => $row->bio,
                'designation' => $row->designation,
                'institution' => $row->institution,
                'subjects_taught' => $subjects,
                'areas_of_expertise' => $expertise,
                'joined_at' => $row->joined_at,
            ];
        })->toArray();

        return ResponseHelpers::paginated($response, $items, $total, $page, $perPage);
    }
}
