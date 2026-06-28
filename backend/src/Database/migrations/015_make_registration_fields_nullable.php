<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->table('users', function (Blueprint $table) {
            $table->string('country')->nullable()->change();
            $table->string('state')->nullable()->change();
            $table->string('city')->nullable()->change();
            $table->string('mobile')->nullable()->change();
        });

        DB::table('users')->whereNull('profile_visibility')->orWhere('profile_visibility', 'private')->update(['profile_visibility' => 'published']);
    }

    public function down()
    {
        DB::schema()->table('users', function (Blueprint $table) {
            $table->string('country')->nullable(false)->change();
            $table->string('state')->nullable(false)->change();
            $table->string('city')->nullable(false)->change();
            $table->string('mobile')->nullable(false)->change();
        });
    }
};
