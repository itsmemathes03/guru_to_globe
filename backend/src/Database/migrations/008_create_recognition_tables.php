<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('badges', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->string('name');
            $table->text('description');
            $table->string('category');
            $table->string('icon_url')->nullable();
            $table->string('criteria_type');
            $table->string('criteria_value');
            $table->timestamps();
        });

        DB::schema()->create('user_badges', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('badge_id')->constrained()->onDelete('cascade');
            $table->timestamp('awarded_at')->useCurrent();
            $table->unique(['user_id', 'badge_id']);
        });

        DB::schema()->create('points_ledger', function (Blueprint $table) {
            $table->id();
            $table->string('uuid')->unique();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('action_type');
            $table->integer('points');
            $table->timestamps();
        });

        DB::schema()->create('leaderboard_config', function (Blueprint $table) {
            $table->id();
            $table->enum('period', ['weekly', 'monthly', 'all_time']);
            $table->enum('metric', ['points', 'contributions']);
            $table->integer('max_entries');
            $table->timestamps();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('leaderboard_config');
        DB::schema()->dropIfExists('points_ledger');
        DB::schema()->dropIfExists('user_badges');
        DB::schema()->dropIfExists('badges');
    }
};
