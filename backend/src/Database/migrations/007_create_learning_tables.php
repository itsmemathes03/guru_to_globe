<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('resources', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->foreignId('owner_id')->constrained('users')->onDelete('cascade');
            $table->string('title');
            $table->text('description');
            $table->string('file_url');
            $table->string('thumbnail_url')->nullable();
            $table->enum('type', ['ppt', 'pdf', 'worksheet', 'video', 'doc']);
            $table->string('subject');
            $table->string('grade_level');
            $table->json('tags')->nullable();
            $table->integer('downloads_count')->default(0);
            $table->timestamps();
        });

        DB::schema()->create('lesson_plans', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->foreignId('owner_id')->constrained('users')->onDelete('cascade');
            $table->string('title');
            $table->string('subject');
            $table->string('grade_level');
            $table->json('curriculum_mappings');
            $table->text('body');
            $table->enum('status', ['draft', 'published'])->default('draft');
            $table->timestamps();
        });

        DB::schema()->create('certificate_templates', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('body_html');
            $table->enum('orientation', ['landscape', 'portrait']);
            $table->timestamps();
        });

        DB::schema()->create('events', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->string('title');
            $table->enum('type', ['webinar', 'workshop', 'conference']);
            $table->text('description');
            $table->datetime('starts_at');
            $table->datetime('ends_at');
            $table->string('recording_url')->nullable();
            $table->foreignId('host_id')->constrained('users')->onDelete('cascade');
            $table->integer('capacity');
            $table->integer('registered_count')->default(0);
            $table->foreignId('certificate_template_id')->nullable()->constrained('certificate_templates')->nullOnDelete();
            $table->timestamps();
        });

        DB::schema()->create('event_registrations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('event_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->timestamp('registered_at')->useCurrent();
            $table->boolean('attended')->default(false);
            $table->datetime('certificate_issued_at')->nullable();
            $table->unique(['event_id', 'user_id']);
        });

        DB::schema()->create('pd_courses', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('provider');
            $table->integer('duration_hours');
            $table->json('tags')->nullable();
            $table->timestamps();
        });

        DB::schema()->create('pd_enrollments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_id')->constrained('pd_courses')->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('status', ['enrolled', 'in_progress', 'completed'])->default('enrolled');
            $table->datetime('completed_at')->nullable();
            $table->unique(['course_id', 'user_id']);
        });

        DB::schema()->create('kb_articles', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->string('title');
            $table->text('body');
            $table->string('category');
            $table->json('tags')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('kb_articles');
        DB::schema()->dropIfExists('pd_enrollments');
        DB::schema()->dropIfExists('pd_courses');
        DB::schema()->dropIfExists('event_registrations');
        DB::schema()->dropIfExists('certificate_templates');
        DB::schema()->dropIfExists('events');
        DB::schema()->dropIfExists('lesson_plans');
        DB::schema()->dropIfExists('resources');
    }
};
