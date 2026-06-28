<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        if (DB::schema()->hasTable('certifications') && DB::schema()->hasColumn('certifications', 'certificate_file') && !DB::schema()->hasColumn('certifications', 'certificate_file_url')) {
            DB::schema()->table('certifications', function (Blueprint $table) {
                $table->renameColumn('certificate_file', 'certificate_file_url');
            });
        }
    }

    public function down()
    {
        if (DB::schema()->hasTable('certifications') && DB::schema()->hasColumn('certifications', 'certificate_file_url') && !DB::schema()->hasColumn('certifications', 'certificate_file')) {
            DB::schema()->table('certifications', function (Blueprint $table) {
                $table->renameColumn('certificate_file_url', 'certificate_file');
            });
        }
    }
};
