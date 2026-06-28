<?php

declare(strict_types=1);

namespace App\Modules\Support;

use Illuminate\Database\Capsule\Manager as DB;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;
use Ramsey\Uuid\Uuid;

class TicketController
{
    public function list(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $userRole = $request->getAttribute('userRole');

        $params = $request->getQueryParams();
        $page = max(1, (int)($params['page'] ?? 1));
        $perPage = min(50, max(1, (int)($params['perPage'] ?? 20)));

        $query = DB::table('support_tickets')
            ->leftJoin('users', 'support_tickets.user_id', '=', 'users.id')
            ->select('support_tickets.*', 'users.full_name as user_name');

        if ($userRole !== 'admin') {
            $query->where('support_tickets.user_id', $userId);
        }

        $total = $query->count();
        $items = $query->orderBy('support_tickets.created_at', 'desc')
            ->skip(($page - 1) * $perPage)
            ->take($perPage)
            ->get();

        return ResponseHelpers::paginated($response, $items->toArray(), $total, $page, $perPage);
    }

    public function create(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $data = $request->getParsedBody();

        $id = DB::table('support_tickets')->insertGetId([
            'uuid' => Uuid::uuid4()->toString(),
            'user_id' => $userId,
            'subject' => $data['subject'],
            'body' => $data['body'] ?? '',
            'priority' => $data['priority'] ?? 'normal',
            'status' => 'open',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        $ticket = DB::table('support_tickets')->find($id);

        return ResponseHelpers::success($response, $ticket, 'Ticket created');
    }

    public function view(Request $request, Response $response, array $args): Response
    {
        $userId = $request->getAttribute('userId');
        $userRole = $request->getAttribute('userRole');
        $id = $args['id'];

        $ticket = DB::table('support_tickets')
            ->leftJoin('users', 'support_tickets.user_id', '=', 'users.id')
            ->select('support_tickets.*', 'users.full_name as user_name')
            ->where('support_tickets.id', $id)
            ->first();

        if (!$ticket) {
            return ResponseHelpers::error($response, 'Ticket not found', 404);
        }

        if ($userRole !== 'admin' && (int)$ticket->user_id !== (int)$userId) {
            return ResponseHelpers::error($response, 'Forbidden', 403);
        }

        $messages = DB::table('ticket_messages')
            ->leftJoin('users', 'ticket_messages.author_id', '=', 'users.id')
            ->select('ticket_messages.*', 'users.full_name as user_name')
            ->where('ticket_messages.ticket_id', $id)
            ->orderBy('ticket_messages.created_at', 'asc')
            ->get();

        $ticket->messages = $messages;

        return ResponseHelpers::success($response, $ticket);
    }

    public function reply(Request $request, Response $response, array $args): Response
    {
        $userId = $request->getAttribute('userId');
        $userRole = $request->getAttribute('userRole');
        $ticketId = $args['id'];

        $ticket = DB::table('support_tickets')->find($ticketId);
        if (!$ticket) {
            return ResponseHelpers::error($response, 'Ticket not found', 404);
        }

        if ($userRole !== 'admin' && (int)$ticket->user_id !== (int)$userId) {
            return ResponseHelpers::error($response, 'Forbidden', 403);
        }

        $data = $request->getParsedBody();

        DB::table('ticket_messages')->insert([
            'ticket_id' => $ticketId,
            'author_id' => $userId,
            'body' => $data['body'] ?? '',
            'created_at' => date('Y-m-d H:i:s'),
        ]);

        DB::table('support_tickets')->where('id', $ticketId)->update([
            'updated_at' => date('Y-m-d H:i:s'),
            'status' => DB::raw("IF('$userRole' = 'admin', 'answered', 'waiting')"),
        ]);

        return ResponseHelpers::success($response, null, 'Reply added');
    }
}
