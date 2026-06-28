<?php
require __DIR__.'/vendor/autoload.php';
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();
use Illuminate\Database\Capsule\Manager as DB;
$c = new DB;
$c->addConnection([
    'driver'=>'mysql',
    'host'=>$_ENV['DB_HOST'],
    'port'=>$_ENV['DB_PORT'],
    'database'=>$_ENV['DB_DATABASE'],
    'username'=>$_ENV['DB_USERNAME'],
    'password'=>$_ENV['DB_PASSWORD'],
    'charset'=>'utf8mb4',
    'collation'=>'utf8mb4_unicode_ci',
]);
$c->setAsGlobal();
$c->bootEloquent();
$user = DB::table('users')->where('email','admin@gmail.com')->first();
var_dump($user);
?>