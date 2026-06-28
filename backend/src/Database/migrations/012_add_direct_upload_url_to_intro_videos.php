<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        if (DB::schema()->hasTable('intro_videos') && !DB::schema()->hasColumn('intro_videos', 'direct_upload_url')) {
            DB::schema()->table('intro_videos', function (Blueprint $table) {
                $table->string('direct_upload_url')->nullable()->after('vimeo_url');
            });
        }
    }

    public function down()
    {
        if (DB::schema()->hasTable('intro_videos') && DB::schema()->hasColumn('intro_videos', 'direct_upload_url')) {
            DB::schema()->table('intro_videos', function (Blueprint $table) {
                $table->dropColumn('direct_upload_url');
            });
        }
    }
};
