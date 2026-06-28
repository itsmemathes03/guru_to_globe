<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('actor_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('action');
            $table->string('target_type');
            $table->string('target_id');
            $table->json('metadata_json')->nullable();
            $table->timestamps();
        });

        DB::schema()->create('reports_snapshots', function (Blueprint $table) {
            $table->id();
            $table->string('report_type');
            $table->date('period_start');
            $table->date('period_end');
            $table->json('data_json');
            $table->timestamp('generated_at')->useCurrent();
        });

        if (!DB::schema()->hasTable('roles')) {
            DB::schema()->create('roles', function (Blueprint $table) {
                $table->id();
                $table->string('name');
                $table->json('permissions');
                $table->timestamps();
            });
        }

        if (!DB::schema()->hasTable('user_roles')) {
            DB::schema()->create('user_roles', function (Blueprint $table) {
                $table->foreignId('user_id')->constrained()->onDelete('cascade');
                $table->foreignId('role_id')->constrained()->onDelete('cascade');
                $table->primary(['user_id', 'role_id']);
            });
        }

        DB::schema()->create('system_settings', function (Blueprint $table) {
            $table->string('key')->primary();
            $table->text('value');
            $table->timestamps();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('system_settings');
        DB::schema()->dropIfExists('reports_snapshots');
        DB::schema()->dropIfExists('audit_logs');
        DB::schema()->dropIfExists('user_roles');
        DB::schema()->dropIfExists('roles');
    }
};
