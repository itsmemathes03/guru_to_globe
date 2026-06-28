<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

return new class
{
    public function run()
    {
        $users = DB::table('users')->pluck('id')->all();
        $firstUserId = $users[0];

        $badges = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'Resource Pioneer',
                'description' => 'Uploaded first 10 teaching resources to the platform',
                'category' => 'Contributor',
                'icon_url' => null,
                'criteria_type' => 'resources_uploaded',
                'criteria_value' => '10',
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'Discussion Starter',
                'description' => 'Started 5 forum discussions that received significant engagement',
                'category' => 'Community',
                'icon_url' => null,
                'criteria_type' => 'discussions_started',
                'criteria_value' => '5',
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'Helping Hand',
                'description' => 'Answered 20 questions in the Q&A forums',
                'category' => 'Community',
                'icon_url' => null,
                'criteria_type' => 'qa_answers',
                'criteria_value' => '20',
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'Event Enthusiast',
                'description' => 'Attended 10 professional development events',
                'category' => 'Professional Development',
                'icon_url' => null,
                'criteria_type' => 'events_attended',
                'criteria_value' => '10',
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'Top Collaborator',
                'description' => 'Collaborated on 15 group projects or shared resources',
                'category' => 'Collaboration',
                'icon_url' => null,
                'criteria_type' => 'collaborations',
                'criteria_value' => '15',
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'name' => 'Mentor Badge',
                'description' => 'Mentored 5 new teachers on the platform',
                'category' => 'Leadership',
                'icon_url' => null,
                'criteria_type' => 'mentees',
                'criteria_value' => '5',
            ],
        ];

        $badgeIds = [];
        foreach ($badges as $badge) {
            $badgeIds[] = DB::table('badges')->insertGetId([
                'uuid' => $badge['uuid'],
                'name' => $badge['name'],
                'description' => $badge['description'],
                'category' => $badge['category'],
                'icon_url' => $badge['icon_url'],
                'criteria_type' => $badge['criteria_type'],
                'criteria_value' => $badge['criteria_value'],
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $awardedBadges = [
            ['user_id' => $firstUserId, 'badge_id' => $badgeIds[0]],
            ['user_id' => $firstUserId, 'badge_id' => $badgeIds[1]],
            ['user_id' => $firstUserId, 'badge_id' => $badgeIds[3]],
            ['user_id' => $firstUserId, 'badge_id' => $badgeIds[4]],
            ['user_id' => $users[1], 'badge_id' => $badgeIds[2]],
            ['user_id' => $users[2], 'badge_id' => $badgeIds[0]],
            ['user_id' => $users[4], 'badge_id' => $badgeIds[3]],
            ['user_id' => $users[4], 'badge_id' => $badgeIds[5]],
        ];

        foreach ($awardedBadges as $ab) {
            DB::table('user_badges')->insert([
                'user_id' => $ab['user_id'],
                'badge_id' => $ab['badge_id'],
                'awarded_at' => date('Y-m-d H:i:s', strtotime('-7 days')),
            ]);
        }

        $pointsActions = [
            ['user_id' => $firstUserId, 'action_type' => 'resource_upload', 'points' => 50],
            ['user_id' => $firstUserId, 'action_type' => 'forum_post', 'points' => 10],
            ['user_id' => $firstUserId, 'action_type' => 'forum_post', 'points' => 10],
            ['user_id' => $firstUserId, 'action_type' => 'event_attendance', 'points' => 30],
            ['user_id' => $firstUserId, 'action_type' => 'resource_download', 'points' => 5],
            ['user_id' => $firstUserId, 'action_type' => 'daily_login', 'points' => 2],
            ['user_id' => $firstUserId, 'action_type' => 'daily_login', 'points' => 2],
            ['user_id' => $firstUserId, 'action_type' => 'daily_login', 'points' => 2],
            ['user_id' => $users[1], 'action_type' => 'resource_upload', 'points' => 50],
            ['user_id' => $users[1], 'action_type' => 'forum_answer', 'points' => 20],
            ['user_id' => $users[2], 'action_type' => 'resource_upload', 'points' => 50],
            ['user_id' => $users[3], 'action_type' => 'forum_post', 'points' => 10],
            ['user_id' => $users[3], 'action_type' => 'resource_upload', 'points' => 50],
            ['user_id' => $users[4], 'action_type' => 'event_attendance', 'points' => 30],
            ['user_id' => $users[4], 'action_type' => 'resource_upload', 'points' => 50],
            ['user_id' => $users[4], 'action_type' => 'daily_login', 'points' => 2],
        ];

        foreach ($pointsActions as $pa) {
            DB::table('points_ledger')->insert([
                'uuid' => Uuid::uuid4()->toString(),
                'user_id' => $pa['user_id'],
                'action_type' => $pa['action_type'],
                'points' => $pa['points'],
                'created_at' => date('Y-m-d H:i:s', strtotime('-' . random_int(1, 30) . ' days')),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        DB::table('leaderboard_config')->insert([
            'period' => 'monthly',
            'metric' => 'points',
            'max_entries' => 20,
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ]);

        echo "  Seeded recognition data: 6 badges, points, leaderboard config\n";
    }
};
