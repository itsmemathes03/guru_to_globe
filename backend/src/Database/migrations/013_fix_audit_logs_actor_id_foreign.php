<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        if (DB::schema()->hasTable('audit_logs')) {
            DB::schema()->table('audit_logs', function (Blueprint $table) {
                $table->dropForeign(['actor_id']);
                $table->foreignId('actor_id')->nullable()->change();
                $table->foreign('actor_id')->references('id')->on('users')->nullOnDelete();
            });
        }
    }

    public function down()
    {
        if (DB::schema()->hasTable('audit_logs')) {
            DB::schema()->table('audit_logs', function (Blueprint $table) {
                $table->dropForeign(['actor_id']);
                $table->foreignId('actor_id')->nullable()->change();
                $table->foreign('actor_id')->references('id')->on('users')->onDelete('cascade');
            });
        }
    }
};
