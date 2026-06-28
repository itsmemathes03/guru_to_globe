<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        if (!DB::schema()->hasTable('roles')) {
            DB::schema()->create('roles', function (Blueprint $table) {
                $table->id();
                $table->string('name')->unique();
                $table->json('permissions')->nullable();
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

        $teacherExists = DB::table('roles')->where('name', 'teacher')->exists();
        if (!$teacherExists) {
            $now = date('Y-m-d H:i:s');
            DB::table('roles')->insert([
                ['name' => 'teacher', 'permissions' => json_encode([]), 'created_at' => $now, 'updated_at' => $now],
                ['name' => 'moderator', 'permissions' => json_encode([]), 'created_at' => $now, 'updated_at' => $now],
                ['name' => 'admin', 'permissions' => json_encode([]), 'created_at' => $now, 'updated_at' => $now],
                ['name' => 'super_admin', 'permissions' => json_encode([]), 'created_at' => $now, 'updated_at' => $now],
            ]);
        }
    }

    public function down()
    {
        DB::schema()->dropIfExists('user_roles');
        DB::schema()->dropIfExists('roles');
    }
};
