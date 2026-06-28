<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('forums', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->string('title');
            $table->enum('type', ['discussion', 'qa']);
            $table->text('body');
            $table->integer('post_count')->default(0);
            $table->timestamp('last_activity')->nullable();
            $table->foreignId('created_by')->constrained('users')->onDelete('cascade');
            $table->timestamps();
        });

        DB::schema()->create('forum_posts', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->foreignId('forum_id')->constrained()->onDelete('cascade');
            $table->foreignId('parent_post_id')->nullable()->constrained('forum_posts')->onDelete('cascade');
            $table->foreignId('author_id')->constrained('users')->onDelete('cascade');
            $table->text('body');
            $table->integer('likes_count')->default(0);
            $table->integer('reply_count')->default(0);
            $table->boolean('is_pinned')->default(false);
            $table->boolean('is_closed')->default(false);
            $table->timestamps();
        });

        DB::schema()->create('forum_likes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('post_id')->constrained('forum_posts')->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->timestamp('created_at')->useCurrent();
            $table->unique(['post_id', 'user_id']);
        });

        DB::schema()->create('groups', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->string('name');
            $table->enum('type', ['subject', 'school', 'region']);
            $table->text('description')->nullable();
            $table->enum('visibility', ['public', 'private']);
            $table->integer('member_count')->default(0);
            $table->foreignId('created_by')->constrained('users')->onDelete('cascade');
            $table->timestamps();
        });

        DB::schema()->create('group_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('group_id')->constrained()->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('role', ['member', 'moderator'])->default('member');
            $table->timestamp('joined_at')->useCurrent();
            $table->unique(['group_id', 'user_id']);
        });

        DB::schema()->create('messages', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->foreignId('sender_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('recipient_id')->nullable()->constrained('users')->onDelete('cascade');
            $table->foreignId('group_id')->nullable()->constrained()->onDelete('cascade');
            $table->text('body');
            $table->enum('message_type', ['text', 'image', 'file']);
            $table->string('file_url')->nullable();
            $table->timestamp('sent_at')->useCurrent();
            $table->timestamp('read_at')->nullable();
        });

        DB::schema()->create('announcements', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->string('title');
            $table->text('body');
            $table->string('audience')->default('all');
            $table->string('priority')->default('normal');
            $table->foreignId('published_by')->constrained('users')->onDelete('cascade');
            $table->timestamp('published_at')->useCurrent();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('announcements');
        DB::schema()->dropIfExists('messages');
        DB::schema()->dropIfExists('group_members');
        DB::schema()->dropIfExists('groups');
        DB::schema()->dropIfExists('forum_likes');
        DB::schema()->dropIfExists('forum_posts');
        DB::schema()->dropIfExists('forums');
    }
};
