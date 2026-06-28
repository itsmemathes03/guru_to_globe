<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

return new class
{
    public function run()
    {
        $users = DB::table('users')->pluck('id')->all();

        $forums = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Best practices for teaching Biology online',
                'type' => 'discussion',
                'body' => 'What strategies have you found most effective for teaching Biology in a virtual classroom? Share your experiences and resources.',
                'created_by' => $users[0],
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'How do you handle large class sizes in Mathematics?',
                'type' => 'qa',
                'body' => 'I have over 45 students in my Form 2 Math class. Any tips on classroom management and ensuring every student gets attention?',
                'created_by' => $users[1],
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Integrating AI tools in the English classroom',
                'type' => 'discussion',
                'body' => 'I have been experimenting with AI writing assistants in my English class. How are other teachers using AI tools ethically?',
                'created_by' => $users[2],
            ],
        ];

        $forumIds = [];
        foreach ($forums as $forum) {
            $forumIds[] = DB::table('forums')->insertGetId([
                'uuid' => $forum['uuid'],
                'title' => $forum['title'],
                'type' => $forum['type'],
                'body' => $forum['body'],
                'created_by' => $forum['created_by'],
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $posts = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'forum_id' => $forumIds[0],
                'parent_post_id' => null,
                'author_id' => $users[0],
                'body' => 'I use PhET simulations and virtual labs alongside Google Classroom. The key is to keep sessions interactive with polls and breakout discussions.',
                'is_pinned' => false,
                'is_closed' => false,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'forum_id' => $forumIds[0],
                'parent_post_id' => null,
                'author_id' => $users[4],
                'body' => 'I record my lab demonstrations in advance and use them during live sessions. Students can pause and re-watch complex parts.',
                'is_pinned' => false,
                'is_closed' => false,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'forum_id' => $forumIds[1],
                'parent_post_id' => null,
                'author_id' => $users[1],
                'body' => 'I find that using Google Forms for quick checks and peer-to-peer tutoring helps manage large classes effectively.',
                'is_pinned' => true,
                'is_closed' => false,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'forum_id' => $forumIds[1],
                'parent_post_id' => null,
                'author_id' => $users[3],
                'body' => 'Break them into smaller groups and assign group leaders. This has worked wonders for my class of 50.',
                'is_pinned' => false,
                'is_closed' => false,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'forum_id' => $forumIds[2],
                'parent_post_id' => null,
                'author_id' => $users[2],
                'body' => 'I use ChatGPT to generate writing prompts and then have students critique the AI output. It teaches critical thinking!',
                'is_pinned' => false,
                'is_closed' => false,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'forum_id' => $forumIds[2],
                'parent_post_id' => null,
                'author_id' => $users[0],
                'body' => 'Great idea! I also use Grammarly for teaching editing skills. Students love seeing their writing improve in real-time.',
                'is_pinned' => false,
                'is_closed' => false,
            ],
        ];

        $postIds = [];
        foreach ($posts as $post) {
            $postIds[] = DB::table('forum_posts')->insertGetId([
                'uuid' => $post['uuid'],
                'forum_id' => $post['forum_id'],
                'parent_post_id' => $post['parent_post_id'],
                'author_id' => $post['author_id'],
                'body' => $post['body'],
                'is_pinned' => $post['is_pinned'],
                'is_closed' => $post['is_closed'],
                'created_at' => date('Y-m-d H:i:s', strtotime('-1 hour')),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $replies = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'forum_id' => $forumIds[0],
                'parent_post_id' => $postIds[0],
                'author_id' => $users[3],
                'body' => 'Do you have a specific list of PhET simulations you recommend for Genetics?',
                'is_pinned' => false,
                'is_closed' => false,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'forum_id' => $forumIds[2],
                'parent_post_id' => $postIds[4],
                'author_id' => $users[1],
                'body' => 'Have you tried using Perplexity for research assignments? Students find it easier to verify sources.',
                'is_pinned' => false,
                'is_closed' => false,
            ],
        ];

        foreach ($replies as $reply) {
            DB::table('forum_posts')->insertGetId([
                'uuid' => $reply['uuid'],
                'forum_id' => $reply['forum_id'],
                'parent_post_id' => $reply['parent_post_id'],
                'author_id' => $reply['author_id'],
                'body' => $reply['body'],
                'is_pinned' => false,
                'is_closed' => false,
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $likes = [
            ['post_id' => $postIds[0], 'user_id' => $users[2]],
            ['post_id' => $postIds[0], 'user_id' => $users[3]],
            ['post_id' => $postIds[0], 'user_id' => $users[4]],
            ['post_id' => $postIds[1], 'user_id' => $users[0]],
            ['post_id' => $postIds[2], 'user_id' => $users[3]],
            ['post_id' => $postIds[2], 'user_id' => $users[4]],
            ['post_id' => $postIds[4], 'user_id' => $users[0]],
            ['post_id' => $postIds[4], 'user_id' => $users[1]],
        ];

        foreach ($likes as $like) {
            DB::table('forum_likes')->insert([
                'post_id' => $like['post_id'],
                'user_id' => $like['user_id'],
                'created_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $groups = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'African Science Teachers Network',
                'type' => 'subject',
                'description' => 'A community for science teachers across Africa to share resources, lesson plans, and best practices.',
                'visibility' => 'public',
                'created_by' => $users[0],
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'West African English Educators',
                'type' => 'region',
                'description' => 'English language and literature teachers from West Africa collaborating on curriculum development.',
                'visibility' => 'public',
                'created_by' => $users[2],
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'Lagos State Teachers Collaborative',
                'type' => 'school',
                'description' => 'Teachers based in Lagos state sharing local opportunities, workshops, and resources.',
                'visibility' => 'private',
                'created_by' => $users[1],
            ],
        ];

        $groupIds = [];
        foreach ($groups as $group) {
            $groupIds[] = DB::table('groups')->insertGetId([
                'uuid' => $group['uuid'],
                'name' => $group['name'],
                'type' => $group['type'],
                'description' => $group['description'],
                'visibility' => $group['visibility'],
                'created_by' => $group['created_by'],
                'created_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $memberships = [
            ['group_id' => $groupIds[0], 'user_id' => $users[0], 'role' => 'moderator'],
            ['group_id' => $groupIds[0], 'user_id' => $users[1], 'role' => 'member'],
            ['group_id' => $groupIds[0], 'user_id' => $users[3], 'role' => 'member'],
            ['group_id' => $groupIds[0], 'user_id' => $users[4], 'role' => 'member'],
            ['group_id' => $groupIds[1], 'user_id' => $users[2], 'role' => 'moderator'],
            ['group_id' => $groupIds[1], 'user_id' => $users[0], 'role' => 'member'],
            ['group_id' => $groupIds[1], 'user_id' => $users[1], 'role' => 'member'],
            ['group_id' => $groupIds[2], 'user_id' => $users[1], 'role' => 'moderator'],
            ['group_id' => $groupIds[2], 'user_id' => $users[0], 'role' => 'member'],
            ['group_id' => $groupIds[2], 'user_id' => $users[2], 'role' => 'member'],
        ];

        foreach ($memberships as $m) {
            DB::table('group_members')->insert([
                'group_id' => $m['group_id'],
                'user_id' => $m['user_id'],
                'role' => $m['role'],
                'joined_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $messages = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'sender_id' => $users[0],
                'recipient_id' => $users[1],
                'group_id' => null,
                'body' => 'Hi Emeka, are you attending the STEM workshop next week?',
                'message_type' => 'text',
                'file_url' => null,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'sender_id' => $users[1],
                'recipient_id' => $users[0],
                'group_id' => null,
                'body' => 'Yes, I registered yesterday! Looking forward to it.',
                'message_type' => 'text',
                'file_url' => null,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'sender_id' => $users[2],
                'recipient_id' => null,
                'group_id' => $groupIds[0],
                'body' => 'Check out this new Biology resource I uploaded in the shared drive!',
                'message_type' => 'text',
                'file_url' => null,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'sender_id' => $users[3],
                'recipient_id' => null,
                'group_id' => $groupIds[0],
                'body' => 'Thanks Aisha! The periodic table worksheet is excellent.',
                'message_type' => 'text',
                'file_url' => null,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'sender_id' => $users[4],
                'recipient_id' => $users[0],
                'group_id' => null,
                'body' => 'Jane, could you share your lesson plan on genetics? I would love to adapt it for my class.',
                'message_type' => 'text',
                'file_url' => null,
            ],
        ];

        foreach ($messages as $msg) {
            DB::table('messages')->insert([
                'uuid' => $msg['uuid'],
                'sender_id' => $msg['sender_id'],
                'recipient_id' => $msg['recipient_id'],
                'group_id' => $msg['group_id'],
                'body' => $msg['body'],
                'message_type' => $msg['message_type'],
                'file_url' => $msg['file_url'],
                'sent_at' => date('Y-m-d H:i:s'),
                'read_at' => null,
            ]);
        }

        $announcements = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Welcome to the Guru To Globe Community!',
                'body' => 'We are excited to have you on board. This platform connects teachers across Africa to share resources, collaborate, and grow professionally.',
                'audience' => 'all',
                'priority' => 'high',
                'published_by' => $users[0],
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Upcoming Webinar: AI in Education',
                'body' => 'Join us on March 15 for a webinar on leveraging AI tools in the classroom. Guest speaker: Dr. Kwame Asante.',
                'audience' => 'all',
                'priority' => 'normal',
                'published_by' => $users[2],
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Resource Sharing Drive — March 2026',
                'body' => 'Share your best lesson plans and worksheets this month. Top contributors will earn badges and recognition!',
                'audience' => 'all',
                'priority' => 'normal',
                'published_by' => $users[4],
            ],
        ];

        foreach ($announcements as $ann) {
            DB::table('announcements')->insert([
                'uuid' => $ann['uuid'],
                'title' => $ann['title'],
                'body' => $ann['body'],
                'audience' => $ann['audience'],
                'priority' => $ann['priority'],
                'published_by' => $ann['published_by'],
                'published_at' => date('Y-m-d H:i:s'),
            ]);
        }

        echo "  Seeded community data: 3 forums, 3 groups, 5 messages, 3 announcements\n";
    }
};
