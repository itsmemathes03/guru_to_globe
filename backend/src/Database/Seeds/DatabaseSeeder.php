<?php

declare(strict_types=1);

return new class
{
    public function run()
    {
        $seeders = [
            '001_UserSeeder.php',
            '002_CommunitySeeder.php',
            '003_LearningSeeder.php',
            '004_RecognitionSeeder.php',
            '005_AdminSeeder.php',
            '006_SupportSeeder.php',
        ];

        foreach ($seeders as $seeder) {
            $file = __DIR__ . '/' . $seeder;
            if (file_exists($file)) {
                $instance = require $file;
                $instance->run();
                echo "  Ran: {$seeder}\n";
            }
        }
    }
};
