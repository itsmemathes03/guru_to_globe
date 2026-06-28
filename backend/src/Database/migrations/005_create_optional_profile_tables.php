<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('research_publications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->string('journal');
            $table->string('year');
            $table->string('doi')->nullable();
            $table->string('research_area')->nullable();
            $table->string('publication_url')->nullable();
            $table->timestamps();
        });

        DB::schema()->create('sponsored_projects', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->string('funding_agency');
            $table->string('amount')->nullable();
            $table->string('duration')->nullable();
            $table->string('role')->nullable();
            $table->text('description')->nullable();
            $table->string('status')->nullable();
            $table->timestamps();
        });

        DB::schema()->create('certifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->string('issuer');
            $table->date('issue_date');
            $table->date('expiry_date')->nullable();
            $table->string('certificate_file_url')->nullable();
            $table->timestamps();
        });

        DB::schema()->create('awards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->string('organization');
            $table->string('year');
            $table->text('description')->nullable();
            $table->timestamps();
        });

        DB::schema()->create('professional_memberships', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('org_name');
            $table->string('membership_no')->nullable();
            $table->string('type')->nullable();
            $table->string('validity')->nullable();
            $table->timestamps();
        });

        DB::schema()->create('intro_videos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('youtube_url')->nullable();
            $table->string('vimeo_url')->nullable();
            $table->string('direct_upload_url')->nullable();
            $table->timestamps();
        });

        DB::schema()->create('profile_drafts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('section');
            $table->json('data');
            $table->timestamps();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('profile_drafts');
        DB::schema()->dropIfExists('intro_videos');
        DB::schema()->dropIfExists('professional_memberships');
        DB::schema()->dropIfExists('awards');
        DB::schema()->dropIfExists('certifications');
        DB::schema()->dropIfExists('sponsored_projects');
        DB::schema()->dropIfExists('research_publications');
    }
};
