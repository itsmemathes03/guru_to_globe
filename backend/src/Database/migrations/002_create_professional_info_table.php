<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('professional_info', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('designation');
            $table->string('institution');
            $table->string('department')->nullable();
            $table->integer('total_teaching_experience');
            $table->integer('industry_experience')->nullable();
            $table->json('areas_of_expertise');
            $table->json('subjects_taught');
            $table->json('grades_levels');
            $table->string('employment_status');
            $table->timestamps();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('professional_info');
    }
};
