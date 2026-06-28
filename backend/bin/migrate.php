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

if (!DB::schema()->hasTable('migrations')) {
    DB::schema()->create('migrations', function ($table) {
        $table->id();
        $table->string('migration');
        $table->integer('batch');
        $table->timestamp('created_at')->useCurrent();
    });
}

$migrationsDir = __DIR__ . '/../src/Database/migrations';
$files = glob($migrationsDir . '/*.php');
sort($files);

$batch = DB::table('migrations')->max('batch') ?? 0;
$batch++;

$ran = DB::table('migrations')->pluck('migration')->all();

foreach ($files as $file) {
    $name = basename($file);
    if (in_array($name, $ran)) {
        echo "Skipped: {$name}\n";
        continue;
    }

    $migration = require $file;
    $migration->up();

    DB::table('migrations')->insert([
        'migration' => $name,
        'batch' => $batch,
    ]);

    echo "Migrated: {$name}\n";
}

echo "Migration complete.\n";
