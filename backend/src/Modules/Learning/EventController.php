<?php

declare(strict_types=1);

namespace App\Modules\Learning;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;
use Ramsey\Uuid\Uuid;

class EventController
{
    public function list(Request $request, Response $response): Response
    {
        $params = $request->getQueryParams();
        $page = max(1, (int)($params['page'] ?? 1));
        $perPage = min(50, max(1, (int)($params['perPage'] ?? 20)));

        $userId = $request->getAttribute('userId');

        $regCountSub = DB::table('event_registrations')
            ->whereColumn('event_registrations.event_id', 'events.id')
            ->selectRaw('COUNT(*)');

        $query = DB::table('events')
            ->leftJoin('users', 'events.host_id', '=', 'users.id')
            ->select('events.*', 'users.full_name as host_name')
            ->selectSub($regCountSub, 'registered_count');

        $countQuery = DB::table('events')->leftJoin('users', 'events.host_id', '=', 'users.id');
        $total = $countQuery->count();

        $items = $query->orderBy('events.created_at', 'desc')
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        if ($userId) {
            $eventIds = $items->pluck('id')->toArray();
            $registrations = [];
            if (!empty($eventIds)) {
                $registrations = DB::table('event_registrations')
                    ->whereIn('event_id', $eventIds)
                    ->where('user_id', $userId)
                    ->pluck('event_id')
                    ->toArray();
            }
            foreach ($items as $item) {
                $item->is_registered = in_array($item->id, $registrations);
            }
        }

        return ResponseHelpers::paginated($response, $items->toArray(), $total, $page, $perPage);
    }

    public function create(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $data = $request->getParsedBody();

        $id = DB::table('events')->insertGetId([
            'uuid' => Uuid::uuid4()->toString(),
            'title' => $data['title'],
            'type' => $data['type'] ?? '',
            'description' => $data['description'] ?? '',
            'starts_at' => $data['starts_at'],
            'ends_at' => $data['ends_at'] ?? null,
            'capacity' => $data['capacity'] ?? 0,
            'host_id' => $userId,
            'registered_count' => 0,
            'created_at' => date('Y-m-d H:i:s'),
        ]);

        $event = DB::table('events')->find($id);

        return ResponseHelpers::success($response, $event, 'Event created');
    }

    public function register(Request $request, Response $response, array $args): Response
    {
        $userId = $request->getAttribute('userId');
        $eventId = $args['id'];

        $event = DB::table('events')->find($eventId);
        if (!$event) {
            return ResponseHelpers::error($response, 'Event not found', 404);
        }

        $registeredCount = DB::table('event_registrations')
            ->where('event_id', $eventId)
            ->count();

        if ($event->capacity > 0 && $registeredCount >= $event->capacity) {
            return ResponseHelpers::error($response, 'Event is at full capacity', 400);
        }

        $already = DB::table('event_registrations')
            ->where('event_id', $eventId)
            ->where('user_id', $userId)
            ->exists();

        if ($already) {
            return ResponseHelpers::error($response, 'Already registered for this event', 400);
        }

        DB::table('event_registrations')->insert([
            'event_id' => $eventId,
            'user_id' => $userId,
            'registered_at' => date('Y-m-d H:i:s'),
        ]);

        return ResponseHelpers::success($response, null, 'Registered for event');
    }
}
