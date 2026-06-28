<?php

declare(strict_types=1);

namespace App\Modules\Community;

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use App\Shared\ResponseHelpers;
use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

class MessageController
{
    public function list(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');

        $partnerIds = DB::table('messages')
            ->selectRaw('DISTINCT CASE WHEN messages.sender_id = ? THEN messages.recipient_id ELSE messages.sender_id END as partner_id')
            ->addBinding($userId, 'select')
            ->where(function ($q) use ($userId) {
                $q->where('messages.sender_id', $userId)
                  ->orWhere('messages.recipient_id', $userId);
            })
            ->whereNull('messages.group_id')
            ->pluck('partner_id');

        $directConversations = [];

        foreach ($partnerIds as $partnerId) {
            $lastMessage = DB::table('messages')
                ->selectRaw('
                    messages.id,
                    messages.body as last_message_body,
                    messages.message_type,
                    messages.sent_at as last_message_at,
                    messages.sender_id,
                    messages.recipient_id
                ')
                ->whereNull('messages.group_id')
                ->where(function ($q) use ($userId, $partnerId) {
                    $q->where(function ($sub) use ($userId, $partnerId) {
                        $sub->where('messages.sender_id', $userId)
                            ->where('messages.recipient_id', $partnerId);
                    })->orWhere(function ($sub) use ($userId, $partnerId) {
                        $sub->where('messages.sender_id', $partnerId)
                            ->where('messages.recipient_id', $userId);
                    });
                })
                ->orderBy('messages.sent_at', 'desc')
                ->first();

            if ($lastMessage) {
                $partner = DB::table('users')
                    ->select('id', 'full_name', 'profile_photo')
                    ->where('id', $partnerId)
                    ->first();

                $directConversations[] = [
                    'conversation_with' => $partnerId,
                    'full_name' => $partner->full_name ?? null,
                    'profile_photo_url' => $partner->profile_photo ?? null,
                    'last_message_at' => $lastMessage->last_message_at,
                    'last_message_body' => $lastMessage->last_message_body,
                    'message_type' => $lastMessage->message_type,
                ];
            }
        }

        usort($directConversations, function ($a, $b) {
            return strtotime($b['last_message_at']) - strtotime($a['last_message_at']);
        });

        $groupConversations = DB::table('messages')
            ->selectRaw('
                messages.group_id,
                MAX(messages.sent_at) as last_message_at,
                SUBSTRING_INDEX(GROUP_CONCAT(messages.body ORDER BY messages.sent_at DESC), \',\', 1) as last_message_body,
                SUBSTRING_INDEX(GROUP_CONCAT(messages.message_type ORDER BY messages.sent_at DESC), \',\', 1) as message_type,
                g.name as group_name
            ')
            ->leftJoin('groups as g', 'g.id', '=', 'messages.group_id')
            ->where(function ($q) use ($userId) {
                $q->where('messages.sender_id', $userId)
                  ->orWhere('messages.recipient_id', $userId);
            })
            ->whereNotNull('messages.group_id')
            ->groupBy('messages.group_id')
            ->orderBy('last_message_at', 'desc')
            ->get();

        $result = [
            'direct' => $directConversations,
            'group' => $groupConversations,
        ];

        return ResponseHelpers::success($response, $result);
    }

    public function send(Request $request, Response $response): Response
    {
        $userId = $request->getAttribute('userId');
        $body = $request->getParsedBody();

        $recipientId = $body['recipientId'] ?? null;
        $groupId = $body['groupId'] ?? null;
        $messageBody = trim($body['body'] ?? '');
        $messageType = trim($body['messageType'] ?? 'text');

        if ($messageBody === '') {
            return ResponseHelpers::error($response, 'Message body is required');
        }

        if (!$recipientId && !$groupId) {
            return ResponseHelpers::error($response, 'Either recipientId or groupId is required');
        }

        $validTypes = ['text', 'image', 'file'];
        if (!in_array($messageType, $validTypes)) {
            return ResponseHelpers::error($response, 'Invalid message type');
        }

        if ($recipientId) {
            $recipient = DB::table('users')->where('id', $recipientId)->first();
            if (!$recipient) {
                return ResponseHelpers::error($response, 'Recipient not found', 404);
            }
        }

        if ($groupId) {
            $group = DB::table('groups')->where('id', $groupId)->first();
            if (!$group) {
                return ResponseHelpers::error($response, 'Group not found', 404);
            }

            $isMember = DB::table('group_members')
                ->where('group_id', $groupId)
                ->where('user_id', $userId)
                ->first();

            if (!$isMember) {
                return ResponseHelpers::error($response, 'You are not a member of this group');
            }
        }

        $messageId = DB::table('messages')->insertGetId([
            'sender_id' => $userId,
            'recipient_id' => $recipientId,
            'group_id' => $groupId,
            'body' => $messageBody,
            'message_type' => $messageType,
            'sent_at' => date('Y-m-d H:i:s'),
        ]);

        $message = DB::table('messages')
            ->selectRaw('
                messages.*,
                sender.full_name as sender_name,
                sender.profile_photo as sender_photo
            ')
            ->leftJoin('users as sender', 'sender.id', '=', 'messages.sender_id')
            ->where('messages.id', $messageId)
            ->first();

        return ResponseHelpers::success($response, $message, 'Message sent successfully');
    }
}
