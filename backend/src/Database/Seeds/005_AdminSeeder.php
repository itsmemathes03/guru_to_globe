<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Ramsey\Uuid\Uuid;

return new class
{
    public function run()
    {
        $roles = [
            [
                'name' => 'admin',
                'permissions' => json_encode([
                    'users.manage' => true,
                    'users.view' => true,
                    'content.manage' => true,
                    'content.view' => true,
                    'content.delete' => true,
                    'settings.manage' => true,
                    'settings.view' => true,
                    'reports.manage' => true,
                    'reports.view' => true,
                    'support.manage' => true,
                    'support.view' => true,
                    'community.moderate' => true,
                    'system.manage' => true,
                ]),
            ],
            [
                'name' => 'moderator',
                'permissions' => json_encode([
                    'users.view' => true,
                    'content.manage' => true,
                    'content.view' => true,
                    'content.delete' => true,
                    'reports.view' => true,
                    'support.view' => true,
                    'community.moderate' => true,
                ]),
            ],
        ];

        foreach ($roles as $role) {
            $existing = DB::table('roles')->where('name', $role['name'])->first();
            if (!$existing) {
                DB::table('roles')->insert([
                    'name' => $role['name'],
                    'permissions' => $role['permissions'],
                    'created_at' => date('Y-m-d H:i:s'),
                    'updated_at' => date('Y-m-d H:i:s'),
                ]);
            }
        }

        $adminUserId = DB::table('users')->where('email', 'admin@gmail.com')->value('id');
        $adminRoleId = DB::table('roles')->where('name', 'admin')->value('id');

        if ($adminUserId && $adminRoleId) {
            $exists = DB::table('user_roles')->where('user_id', $adminUserId)->where('role_id', $adminRoleId)->exists();
            if (!$exists) {
                DB::table('user_roles')->insert([
                    'user_id' => $adminUserId,
                    'role_id' => $adminRoleId,
                ]);
            }
        }

        $settings = [
            ['key' => 'maintenance_mode', 'value' => 'false'],
            ['key' => 'registration_open', 'value' => 'true'],
            ['key' => 'require_approval', 'value' => 'true'],
            ['key' => 'site_name', 'value' => 'Guru To Globe'],
            ['key' => 'max_upload_size', 'value' => '10485760'],
        ];

        foreach ($settings as $setting) {
            DB::table('system_settings')->insert([
                'key' => $setting['key'],
                'value' => $setting['value'],
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ]);
        }

        echo "  Seeded admin data: 2 roles, system settings\n";
    }
};
