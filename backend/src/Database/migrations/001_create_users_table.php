<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('users', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->string('full_name');
            $table->string('email')->unique();
            $table->string('password');
            $table->string('profile_photo')->nullable();
            $table->string('gender')->nullable();
            $table->date('dob')->nullable();
            $table->string('country')->nullable();
            $table->string('state')->nullable();
            $table->string('city')->nullable();
            $table->string('nationality')->nullable();
            $table->json('languages')->nullable();
            $table->string('mobile')->nullable();
            $table->string('linkedin_url')->nullable();
            $table->string('personal_website')->nullable();
            $table->json('social_links')->nullable();
            $table->string('username')->unique();
            $table->string('role')->default('teacher');
            $table->string('status')->default('active');
            $table->text('bio')->nullable();
            $table->integer('completed_sections')->default(0);
            $table->integer('total_sections')->default(10);
            $table->string('profile_visibility')->default('published');
            $table->timestamps();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('users');
    }
};
