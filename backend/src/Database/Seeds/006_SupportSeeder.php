<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

return new class
{
    public function run()
    {
        $users = DB::table('users')->pluck('id')->all();

        $tickets = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'user_id' => $users[1],
                'subject' => 'Unable to upload resource file',
                'body' => 'I have been trying to upload a PDF worksheet but it keeps failing with a "file too large" error. The file is only 8MB.',
                'status' => 'open',
                'priority' => 'high',
                'assigned_to' => $users[0],
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'user_id' => $users[3],
                'subject' => 'Profile photo not displaying',
                'body' => 'I uploaded my profile photo but it is not showing up on my profile page. I have tried uploading it twice.',
                'status' => 'open',
                'priority' => 'medium',
                'assigned_to' => null,
            ],
        ];

        $ticketIds = [];
        foreach ($tickets as $ticket) {
            $ticketIds[] = DB::table('support_tickets')->insertGetId([
                'uuid' => $ticket['uuid'],
                'user_id' => $ticket['user_id'],
                'subject' => $ticket['subject'],
                'body' => $ticket['body'],
                'status' => $ticket['status'],
                'priority' => $ticket['priority'],
                'assigned_to' => $ticket['assigned_to'],
                'created_at' => date('Y-m-d H:i:s', strtotime('-2 days')),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $ticketMessages = [
            [
                'ticket_id' => $ticketIds[0],
                'author_id' => $users[1],
                'body' => 'It is an 8MB PDF file. I have tried both drag-and-drop and the file picker.',
                'created_at' => date('Y-m-d H:i:s', strtotime('-2 days')),
            ],
            [
                'ticket_id' => $ticketIds[0],
                'author_id' => $users[0],
                'body' => 'We will look into this. The current upload limit is 10MB. Could you try compressing the file?',
                'created_at' => date('Y-m-d H:i:s', strtotime('-1 day')),
            ],
            [
                'ticket_id' => $ticketIds[1],
                'author_id' => $users[3],
                'body' => 'I have tried with a JPEG and a PNG file, both under 1MB.',
                'created_at' => date('Y-m-d H:i:s', strtotime('-1 day')),
            ],
        ];

        foreach ($ticketMessages as $msg) {
            DB::table('ticket_messages')->insert([
                'ticket_id' => $msg['ticket_id'],
                'author_id' => $msg['author_id'],
                'body' => $msg['body'],
                'created_at' => $msg['created_at'],
                'updated_at' => $msg['created_at'],
            ]);
        }

        echo "  Seeded support data: 2 tickets with messages\n";
    }
};
