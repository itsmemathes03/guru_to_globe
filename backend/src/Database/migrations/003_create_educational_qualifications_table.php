<?php

declare(strict_types=1);

use Illuminate\Database\Capsule\Manager as DB;
use Illuminate\Database\Schema\Blueprint;

return new class
{
    public function up()
    {
        DB::schema()->create('educational_qualifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('degree');
            $table->string('specialization');
            $table->string('institution');
            $table->string('university');
            $table->string('year_of_completion');
            $table->string('grade')->nullable();
            $table->timestamps();
        });
    }

    public function down()
    {
        DB::schema()->dropIfExists('educational_qualifications');
    }
};
