<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('teaching_methodology', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->text('teaching_philosophy')->nullable();
            $table->json('methodologies_used');
            $table->json('digital_tools');
            $table->json('ai_tools');
            $table->json('lms_platforms');
            $table->text('online_teaching_experience')->nullable();
            $table->json('classroom_management_techniques');
            $table->json('assessment_methods');
            $table->timestamps();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('teaching_methodology');
    }
};
