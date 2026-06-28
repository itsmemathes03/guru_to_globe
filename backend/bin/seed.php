<?php

declare(strict_types=1);

require __DIR__ . '/../vendor/autoload.php';

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__ . '/..');
$dotenv->load();

use Illuminate\Database\Capsule\Manager as DB;

$capsule = new DB;
$capsule->addConnection([
    'driver' => 'mysql',
    'host' => $_ENV['DB_HOST'],
    'database' => $_ENV['DB_DATABASE'],
    'username' => $_ENV['DB_USERNAME'],
    'password' => $_ENV['DB_PASSWORD'],
    'charset' => 'utf8mb4',
    'collation' => 'utf8mb4_unicode_ci',
]);
$capsule->setAsGlobal();
$capsule->bootEloquent();

if (!DB::schema()->hasTable('seeds')) {
    DB::schema()->create('seeds', function ($table) {
        $table->id();
        $table->string('seeder');
        $table->timestamp('created_at')->useCurrent();
    });
}

$seedsDir = __DIR__ . '/../src/Database/Seeds';
$files = glob($seedsDir . '/*.php');
sort($files);

$ran = DB::table('seeds')->pluck('seeder')->all();

foreach ($files as $file) {
    $name = basename($file);
    if (in_array($name, $ran) || $name === 'DatabaseSeeder.php') {
        echo $name === 'DatabaseSeeder.php' ? "Skipped: {$name} (use individual seeders)\n" : "Skipped: {$name}\n";
        continue;
    }

    $seeder = require $file;
    $seeder->run();

    DB::table('seeds')->insert(['seeder' => $name]);

    echo "Seeded: {$name}\n";
}

echo "Seeding complete.\n";
