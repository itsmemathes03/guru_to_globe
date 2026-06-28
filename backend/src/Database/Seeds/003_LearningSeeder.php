<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

return new class
{
    public function run()
    {
        $users = DB::table('users')->pluck('id')->all();

        $resources = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[0],
                'title' => 'Cell Structure and Function — PPT',
                'description' => 'A comprehensive PowerPoint presentation covering cell organelles, their structure, and functions for SS1 Biology.',
                'file_url' => '/resources/biology/cell-structure.pptx',
                'thumbnail_url' => null,
                'type' => 'ppt',
                'subject' => 'Biology',
                'grade_level' => 'SS1',
                'tags' => json_encode(['cells', 'biology', 'organelles', 'microscopy']),
                'downloads_count' => 45,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[1],
                'title' => 'Algebraic Expressions Worksheet',
                'description' => 'Practice worksheet on simplifying algebraic expressions, solving equations, and factorization.',
                'file_url' => '/resources/mathematics/algebra-worksheet.pdf',
                'thumbnail_url' => null,
                'type' => 'pdf',
                'subject' => 'Mathematics',
                'grade_level' => 'SS1',
                'tags' => json_encode(['algebra', 'equations', 'factorization']),
                'downloads_count' => 78,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[2],
                'title' => 'Essay Writing Guide for SHS Students',
                'description' => 'Step-by-step guide to writing excellent essays with examples and exercises.',
                'file_url' => '/resources/english/essay-guide.pdf',
                'thumbnail_url' => null,
                'type' => 'pdf',
                'subject' => 'English',
                'grade_level' => 'SHS1-SHS3',
                'tags' => json_encode(['essay', 'writing', 'composition', 'grammar']),
                'downloads_count' => 112,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[3],
                'title' => 'Periodic Table Interactive Worksheet',
                'description' => 'An interactive worksheet to help students learn the periodic table, element groups, and periodic trends.',
                'file_url' => '/resources/chemistry/periodic-table-worksheet.pdf',
                'thumbnail_url' => null,
                'type' => 'worksheet',
                'subject' => 'Chemistry',
                'grade_level' => 'SHS2',
                'tags' => json_encode(['periodic table', 'elements', 'chemistry', 'worksheet']),
                'downloads_count' => 63,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[4],
                'title' => 'Newton\'s Laws of Motion — Video Lesson',
                'description' => 'Recorded video lesson demonstrating Newton\'s three laws with real-world experiments and animations.',
                'file_url' => '/resources/physics/newtons-laws.mp4',
                'thumbnail_url' => null,
                'type' => 'video',
                'subject' => 'Physics',
                'grade_level' => 'Form 3',
                'tags' => json_encode(['newton', 'motion', 'forces', 'physics', 'video']),
                'downloads_count' => 89,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[0],
                'title' => 'Photosynthesis Lesson Plan',
                'description' => 'Complete lesson plan on photosynthesis including objectives, activities, and assessment.',
                'file_url' => '/resources/biology/photosynthesis-lesson.docx',
                'thumbnail_url' => null,
                'type' => 'doc',
                'subject' => 'Biology',
                'grade_level' => 'SS2',
                'tags' => json_encode(['photosynthesis', 'plants', 'biology', 'lesson-plan']),
                'downloads_count' => 34,
            ],
        ];

        foreach ($resources as $r) {
            DB::table('resources')->insert([
                'uuid' => $r['uuid'],
                'owner_id' => $r['owner_id'],
                'title' => $r['title'],
                'description' => $r['description'],
                'file_url' => $r['file_url'],
                'thumbnail_url' => $r['thumbnail_url'],
                'type' => $r['type'],
                'subject' => $r['subject'],
                'grade_level' => $r['grade_level'],
                'tags' => $r['tags'],
                'downloads_count' => $r['downloads_count'],
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $lessonPlans = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[0],
                'title' => 'Understanding DNA Replication',
                'subject' => 'Biology',
                'grade_level' => 'SS3',
                'curriculum_mappings' => json_encode([
                    ['curriculum' => 'WAEC', 'topic' => 'Genetics'],
                    ['curriculum' => 'NECO', 'topic' => 'DNA and RNA'],
                ]),
                'body' => 'This lesson covers DNA replication including the semi-conservative model, enzymes involved (helicase, DNA polymerase, ligase), and the replication fork. Activities include a paper model exercise and a quiz.',
                'status' => 'published',
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[1],
                'title' => 'Introduction to Quadratic Equations',
                'subject' => 'Mathematics',
                'grade_level' => 'SS2',
                'curriculum_mappings' => json_encode([
                    ['curriculum' => 'WAEC', 'topic' => 'Quadratic Equations'],
                    ['curriculum' => 'CAMBRIDGE', 'topic' => 'Algebra'],
                ]),
                'body' => 'Students will learn to solve quadratic equations using factorization, completing the square, and the quadratic formula. Includes real-world applications and group problem-solving activities.',
                'status' => 'published',
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'owner_id' => $users[2],
                'title' => 'Poetry Analysis: Themes and Devices',
                'subject' => 'English',
                'grade_level' => 'SHS2',
                'curriculum_mappings' => json_encode([
                    ['curriculum' => 'WAEC', 'topic' => 'Poetry'],
                    ['curriculum' => 'GES', 'topic' => 'Literary Devices'],
                ]),
                'body' => 'This lesson plan guides students through analyzing poems including identifying themes, literary devices (metaphor, simile, alliteration, personification), and writing analytical essays.',
                'status' => 'draft',
            ],
        ];

        foreach ($lessonPlans as $lp) {
            DB::table('lesson_plans')->insert([
                'uuid' => $lp['uuid'],
                'owner_id' => $lp['owner_id'],
                'title' => $lp['title'],
                'subject' => $lp['subject'],
                'grade_level' => $lp['grade_level'],
                'curriculum_mappings' => $lp['curriculum_mappings'],
                'body' => $lp['body'],
                'status' => $lp['status'],
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        DB::table('certificate_templates')->insert([
            ['name' => 'Event Attendance', 'body_html' => '<h1>Certificate of Attendance</h1><p>This certifies that {{name}} attended {{event}} on {{date}}.</p>', 'orientation' => 'landscape'],
        ]);

        $events = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'AI in the African Classroom',
                'type' => 'webinar',
                'description' => 'An interactive webinar exploring how African teachers can leverage AI tools to enhance teaching and learning outcomes.',
                'starts_at' => date('Y-m-d H:i:s', strtotime('+14 days 15:00')),
                'ends_at' => date('Y-m-d H:i:s', strtotime('+14 days 17:00')),
                'recording_url' => null,
                'host_id' => $users[0],
                'capacity' => 200,
                'certificate_template_id' => 1,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'STEM Lab Workshop for Teachers',
                'type' => 'workshop',
                'description' => 'Hands-on workshop on setting up and running a STEM lab with limited resources.',
                'starts_at' => date('Y-m-d H:i:s', strtotime('+30 days 09:00')),
                'ends_at' => date('Y-m-d H:i:s', strtotime('+30 days 16:00')),
                'recording_url' => null,
                'host_id' => $users[4],
                'capacity' => 50,
                'certificate_template_id' => 1,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'West Africa Education Summit 2026',
                'type' => 'conference',
                'description' => 'Annual education summit bringing together teachers, policymakers, and EdTech innovators from across West Africa.',
                'starts_at' => date('Y-m-d H:i:s', strtotime('+60 days 08:00')),
                'ends_at' => date('Y-m-d H:i:s', strtotime('+62 days 18:00')),
                'recording_url' => null,
                'host_id' => $users[2],
                'capacity' => 500,
                'certificate_template_id' => 1,
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Blended Learning Best Practices',
                'type' => 'webinar',
                'description' => 'Learn effective strategies for combining online and in-person teaching methods.',
                'starts_at' => date('Y-m-d H:i:s', strtotime('+7 days 14:00')),
                'ends_at' => date('Y-m-d H:i:s', strtotime('+7 days 15:30')),
                'recording_url' => null,
                'host_id' => $users[1],
                'capacity' => 150,
                'certificate_template_id' => 1,
            ],
        ];

        $eventIds = [];
        foreach ($events as $event) {
            $eventIds[] = DB::table('events')->insertGetId([
                'uuid' => $event['uuid'],
                'title' => $event['title'],
                'type' => $event['type'],
                'description' => $event['description'],
                'starts_at' => $event['starts_at'],
                'ends_at' => $event['ends_at'],
                'recording_url' => $event['recording_url'],
                'host_id' => $event['host_id'],
                'capacity' => $event['capacity'],
                'certificate_template_id' => $event['certificate_template_id'],
                'created_at' => date('Y-m-d H:i:s'),
            ]);
        }

        $registrations = [
            ['event_id' => $eventIds[0], 'user_id' => $users[1]],
            ['event_id' => $eventIds[0], 'user_id' => $users[3]],
            ['event_id' => $eventIds[0], 'user_id' => $users[4]],
            ['event_id' => $eventIds[1], 'user_id' => $users[0]],
            ['event_id' => $eventIds[1], 'user_id' => $users[2]],
            ['event_id' => $eventIds[2], 'user_id' => $users[1]],
            ['event_id' => $eventIds[3], 'user_id' => $users[0]],
            ['event_id' => $eventIds[3], 'user_id' => $users[2]],
            ['event_id' => $eventIds[3], 'user_id' => $users[4]],
        ];

        foreach ($registrations as $reg) {
            DB::table('event_registrations')->insert([
                'event_id' => $reg['event_id'],
                'user_id' => $reg['user_id'],
                'registered_at' => date('Y-m-d H:i:s'),
                'attended' => false,
                'certificate_issued_at' => null,
            ]);
        }

        $kbArticles = [
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Getting Started with Guru To Globe',
                'body' => 'Learn how to create your profile, join groups, and start connecting with fellow educators across Africa.',
                'category' => 'Onboarding',
                'tags' => json_encode(['getting started', 'profile', 'onboarding']),
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'How to Create and Share Resources',
                'body' => 'Step-by-step guide on uploading teaching resources, setting permissions, and organizing them by subject and grade level.',
                'category' => 'Resources',
                'tags' => json_encode(['resources', 'upload', 'sharing']),
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Understanding the Points and Badges System',
                'body' => 'Learn how you earn points for contributions, what badges are available, and how the leaderboard works.',
                'category' => 'Recognition',
                'tags' => json_encode(['points', 'badges', 'leaderboard', 'gamification']),
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Hosting a Webinar on the Platform',
                'body' => 'A guide for teachers who want to host professional development webinars, including setup, promotion, and follow-up.',
                'category' => 'Events',
                'tags' => json_encode(['webinar', 'events', 'hosting', 'guide']),
            ],
            [
                'uuid' => Uuid::uuid4()->toString(),
                'title' => 'Privacy and Profile Visibility Settings',
                'body' => 'Manage who can see your profile, contact you, and view your shared resources.',
                'category' => 'Account',
                'tags' => json_encode(['privacy', 'profile', 'settings', 'visibility']),
            ],
        ];

        foreach ($kbArticles as $article) {
            DB::table('kb_articles')->insert([
                'uuid' => $article['uuid'],
                'title' => $article['title'],
                'body' => $article['body'],
                'category' => $article['category'],
                'tags' => $article['tags'],
                'published_at' => date('Y-m-d H:i:s'),
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        echo "  Seeded learning data: 6 resources, 3 lesson plans, 4 events, 5 kb_articles\n";
    }
};
